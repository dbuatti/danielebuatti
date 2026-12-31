// @ts-nocheck
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from 'https://esm.sh/stripe@16.2.0?target=deno';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { items } = await req.json();

    if (!items || !Array.isArray(items) || items.length === 0) {
      return new Response(JSON.stringify({ error: 'No items provided' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY_VOICE');
    if (!stripeSecretKey) {
      throw new Error('STRIPE_SECRET_KEY_VOICE is not set');
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: '2024-06-20',
      httpClient: Stripe.createFetchHttpClient(),
    });

    let totalCents = 0;
    const lineItems = items.map((item: any) => {
      const unitAmount = Math.round(parseFloat(item.price) * 100);
      totalCents += unitAmount;
      
      const keysDescription = item.selectedKeys && item.selectedKeys.length > 0 
        ? ` (Keys: ${item.selectedKeys.join(', ')})` 
        : '';

      return {
        price_data: {
          currency: 'aud',
          product_data: {
            name: item.title + keysDescription,
            description: `Arrangement by ${item.composer || 'Unknown'}`,
            metadata: {
              arrangement_id: item.id,
              selected_keys: item.selectedKeys ? item.selectedKeys.join(',') : '',
            },
          },
          unit_amount: unitAmount,
        },
        quantity: 1,
      };
    });

    // Stripe minimum for AUD is 50 cents
    if (totalCents < 50) {
      return new Response(JSON.stringify({ error: 'The total amount must be at least $0.50 AUD to process a payment.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${req.headers.get('origin')}/store/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.get('origin')}/store?canceled=true`,
      metadata: {
        // Store detailed purchase info in session metadata for the webhook
        purchase_data: JSON.stringify(items.map(i => ({
          id: i.id,
          keys: i.selectedKeys || []
        }))),
        type: 'arrangement_purchase'
      },
    });

    console.log(`[create-checkout-session] Created session: ${session.id}`);

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error: any) {
    console.error(`[create-checkout-session] Error: ${error.message}`);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});