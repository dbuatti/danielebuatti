-- January 2027 gift voucher prices.
-- Voice: 45 min $80, 60 min $100. Piano follows the same rise.
-- 30-minute packs are hidden until a 2027 30-minute rate is set.
-- Kinesiology stays at $285 (3 x $95) and the custom minimum stays at $50.

UPDATE public.voucher_packs
   SET next_price_cents = 24000,
       next_price_from = DATE '2027-01-01'
 WHERE key IN ('PIANO_45', 'VOICE_45');

UPDATE public.voucher_packs
   SET next_price_cents = 30000,
       next_price_from = DATE '2027-01-01'
 WHERE key IN ('PIANO_60', 'VOICE_60');

UPDATE public.voucher_packs
   SET is_active = FALSE,
       next_price_cents = NULL,
       next_price_from = NULL
 WHERE key IN ('PIANO_30', 'VOICE_30');
