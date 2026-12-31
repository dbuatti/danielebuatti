// @ts-nocheck
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';
import Stripe from 'https://esm.sh/stripe@16.2.0?target=deno';
import { generateGiftCardCode } from '../_shared/utils.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY_VOICE') ?? Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
      apiVersion: '2024-06-20',
      httpClient: Stripe.createFetchHttpClient(),
    });

    const signature = req.headers.get('stripe-signature');
    const webhookSecrets = [
      Deno.env.get('STRIPE_WEBHOOK_SECRET'),
      Deno.env.get('STRIPE_WEBHOOK_SECRET_VOICE'),
    ].filter((secret): secret is string => Boolean(secret));

    if (!signature || webhookSecrets.length === 0) {
      return new Response(JSON.stringify({ error: 'Missing Stripe-Signature header or webhook secret.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.text();
    let event: Stripe.Event | null = null;
    let lastError: any = null;

    for (const webhookSecret of webhookSecrets) {
      try {
        // constructEvent is synchronous and uses SubtleCrypto, which cannot run
        // synchronously in the Deno runtime. constructEventAsync is the
        // supported path.
        event = await stripe.webhooks.constructEventAsync(body, signature, webhookSecret);
        break;
      } catch (err: any) {
        lastError = err;
      }
    }

    if (!event) {
      console.error(`[stripe-webhook] Signature verification failed: ${lastError?.message ?? 'unknown error'}`);
      return new Response(JSON.stringify({ error: `Webhook Error: ${lastError?.message ?? 'Verification failed'}` }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      
      const supabaseClient = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
        { auth: { persistSession: false } }
      );

      const type = session.metadata?.type;
      const buyerEmail = session.customer_details?.email;

      console.log(`[stripe-webhook] Processing completed session ${session.id} of type: ${type || 'unspecified'}`);

      if (type === 'arrangement_purchase') {
        // --- Handle Sheet Music Store Purchase ---
        const arrangementIds = session.metadata?.arrangement_ids?.split(',') || [];
        const purchaseData = session.metadata?.purchase_data ? JSON.parse(session.metadata.purchase_data) : null;

        if (buyerEmail) {
          await supabaseClient.functions.invoke('send-arrangement-email', {
            body: {
              buyerEmail: buyerEmail,
              arrangementIds: arrangementIds,
              purchaseData: purchaseData,
            },
          });
        }
      } else if (type === 'gift_voucher') {
        // --- Handle Voucher Purchase ---
        // The pending voucher was already written by create-voucher-checkout.
        // This handler only flips it to paid. The unique index on
        // stripe_checkout_session_id means a Stripe retry updates the same row
        // instead of creating a second voucher.
        const voucherId = session.client_reference_id || null;

        const { data: voucher, error: lookupError } = await supabaseClient
          .from('gift_vouchers')
          .select('*')
          .eq('stripe_checkout_session_id', session.id)
          .maybeSingle();

        if (lookupError) {
          console.error(`[stripe-webhook] Error looking up voucher:`, lookupError);
          return new Response(JSON.stringify({ received: true, error: lookupError.message }), {
            status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        if (!voucher) {
          console.error(`[stripe-webhook] No voucher found for session ${session.id}`);
          return new Response(JSON.stringify({ received: true, unmatched: true }), {
            status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        if (voucher.status !== 'pending') {
          console.log(`[stripe-webhook] Voucher ${voucher.code} already ${voucher.status}; ignoring retry.`);
          return new Response(JSON.stringify({ received: true, alreadyProcessed: true }), {
            status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        // session.created is a Unix timestamp in seconds and is always present.
        // payment_intent is only an object when Stripe expands it, so using it
        // here produced an Invalid Date and a 500 on exactly the events that
        // matter. The checkout's created time is the honest "paid" date.
        const paidAt = new Date((session.created ?? Math.floor(Date.now() / 1000)) * 1000).toISOString();

        const { data: paid, error: payError } = await supabaseClient
          .from('gift_vouchers')
          .update({ status: 'paid', paid_at: paidAt })
          .eq('id', voucher.id)
          .eq('status', 'pending')
          .select('*')
          .maybeSingle();

        if (payError) {
          console.error(`[stripe-webhook] Error marking voucher paid:`, payError);
          return new Response(JSON.stringify({ received: true, error: payError.message }), {
            status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        // A mail failure must not make Stripe retry the whole webhook, which
        // would then find the voucher already paid. Log and carry on.
        const trySend = async (kind: string) => {
          try {
            const { error } = await supabaseClient.functions.invoke('send-voucher-email', {
              body: { voucherId: voucher.id, kind },
            });
            if (error) console.error(`[stripe-webhook] ${kind} email failed:`, error);
          } catch (e) {
            console.error(`[stripe-webhook] ${kind} email threw:`, (e as Error).message);
          }
        };

        // The buyer always gets a receipt. The recipient email is held back
        // until send_recipient_on, or sent now when no date was set.
        await trySend('receipt');
        if (paid && paid.recipient_email && !paid.send_recipient_on) {
          await trySend('recipient');
        }

        console.log(`[stripe-webhook] Voucher ${voucher.code} marked paid.`);
      } else if (type === 'gift_card' || !type) {
        // --- Handle Gift Card Purchase ---
        
        // GUARD: If there is no type (legacy Buy Link), verify this is actually a gift card 
        // by checking the line item description. This prevents this app from processing 
        // payments meant for your other apps (like Piano Backings).
        // Note: line_items are not included in webhook payload by default, so retrieve them.
        let firstItemName = session.line_items?.data[0]?.description || "";
        if (!firstItemName) {
          try {
            const retrievedSession = await stripe.checkout.sessions.retrieve(session.id, { expand: ['line_items'] });
            firstItemName = retrievedSession.line_items?.data[0]?.description || "";
          } catch (err) {
            console.warn(`[stripe-webhook] Could not retrieve line_items for session ${session.id}:`, err);
          }
        }
        const isLikelyGiftCard = type === 'gift_card' || 
                                 firstItemName.toLowerCase().includes('gift card') || 
                                 firstItemName.toLowerCase().includes('credit');

        if (!isLikelyGiftCard) {
          console.log(`[stripe-webhook] Ignoring session ${session.id} - does not appear to be a gift card for this app.`);
          return new Response(JSON.stringify({ received: true, ignored: true }), {
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const giftCardName = session.metadata?.giftCardName || firstItemName || "Gift Card";
        const value = (session.amount_total ?? 0) / 100;
        const stripeCheckoutSessionId = session.id;
        const giftCardType = session.metadata?.giftCardType || (giftCardName.toLowerCase().includes('credit') ? 'open_credit' : 'fixed_session');
        const expirationDate = session.metadata?.expirationDate || null;

        if (buyerEmail) {
          const redemptionCode = generateGiftCardCode();
          
          // 1. Record the gift card in the database
          const { error: dbError } = await supabaseClient.from('gift_cards').insert([{
            name: giftCardName,
            type: giftCardType,
            value: value,
            code: redemptionCode,
            email: buyerEmail,
            purchased_at: new Date().toISOString(),
            payment_status: 'paid',
            redemption_status: 'unused',
            amount_redeemed: 0,
            remaining_balance: value,
            stripe_checkout_session_id: stripeCheckoutSessionId,
            expiration_date: expirationDate,
            notes: `Purchased via Stripe Checkout Session ${stripeCheckoutSessionId}`,
            status: 'active',
          }]);

          if (dbError) {
            console.error(`[stripe-webhook] Error saving gift card to DB:`, dbError);
          }

          // 2. Send the confirmation email with the code
          await supabaseClient.functions.invoke('send-gift-card-email', {
            body: {
              buyerEmail: buyerEmail,
              giftCardName: giftCardName,
              value: value,
              redemptionCode: redemptionCode,
              expirationDate: expirationDate,
              type: giftCardType,
            },
          });
        }
      } else {
        // --- Unknown Payment Type ---
        console.warn(`[stripe-webhook] Received unknown payment type: "${type}". No automated action taken.`);
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('[stripe-webhook] Critical Error:', error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});