-- Activate the January 2027 voucher prices now (28 Dec 2026) and add a
-- two-session voice and piano pack at $200 for gifting.

UPDATE public.voucher_packs
   SET price_cents = 24000,
       next_price_cents = NULL,
       next_price_from = NULL
 WHERE key IN ('PIANO_45', 'VOICE_45');

UPDATE public.voucher_packs
   SET price_cents = 30000,
       next_price_cents = NULL,
       next_price_from = NULL
 WHERE key IN ('PIANO_60', 'VOICE_60');

INSERT INTO public.voucher_packs
  (key, label, discipline, description, sessions_total, session_length_minutes,
   price_cents, is_custom_amount, is_active, sort_order)
VALUES
  ('VOICE_PIANO_60_X2', 'Voice & piano · 2 × 60 min', 'voice_piano',
   'Two 60-minute voice and piano sessions.', 2, 60, 20000, FALSE, TRUE, 65)
ON CONFLICT (key) DO UPDATE
   SET label = EXCLUDED.label,
       discipline = EXCLUDED.discipline,
       description = EXCLUDED.description,
       sessions_total = EXCLUDED.sessions_total,
       session_length_minutes = EXCLUDED.session_length_minutes,
       price_cents = EXCLUDED.price_cents,
       next_price_cents = NULL,
       next_price_from = NULL,
       is_custom_amount = EXCLUDED.is_custom_amount,
       is_active = EXCLUDED.is_active,
       sort_order = EXCLUDED.sort_order;
