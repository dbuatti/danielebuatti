import React from 'react';
import { Music, ShoppingCart, Check } from 'lucide-react';
import { useCart } from './cart-context';
import { supabase } from '@/integrations/supabase/client';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

import type { Arrangement } from '@/types/arrangement';

interface ArrangementCardProps {
  arrangement: Arrangement;
}

export const ArrangementCard: React.FC<ArrangementCardProps> = ({ arrangement }) => {
  const { items, addToCart, removeFromCart } = useCart();
  const isInCart = items.some(i => i.id === arrangement.id);

  const previewUrl = arrangement.preview_image_path 
    ? supabase.storage.from('arrangement-previews').getPublicUrl(arrangement.preview_image_path).data.publicUrl 
    : null;

  const detailUrl = `/store/arrangements/${arrangement.slug || arrangement.id}`;

  const toggleCart = () => {
    if (isInCart) {
      removeFromCart(arrangement.id);
      return;
    }
    addToCart({
      id: arrangement.id,
      title: arrangement.title,
      price: arrangement.price ?? 0,
      composer: arrangement.composer || "Unknown Composer",
    });
  };

  const details = [
    arrangement.instrumentation || 'Piano/Vocal',
    arrangement.key && `Key of ${arrangement.key}`,
    arrangement.difficulty,
  ].filter(Boolean).join(' · ');

  return (
    <article className="group relative flex h-full flex-col">
      <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow duration-500 group-hover:shadow-lifted">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt={`${arrangement.title} sheet music preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <Music className="h-14 w-14 text-brand-dark/15" aria-hidden="true" />
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <h2 className="text-2xl font-light leading-tight text-brand-dark transition-colors group-hover:text-brand-primary">
          {/* The link covers the whole card. The cart button sits above it. */}
          <Link to={detailUrl} className="after:absolute after:inset-0 after:rounded-2xl">
            {arrangement.title}
          </Link>
        </h2>
        <p className="mt-1 font-serif text-lg italic text-muted-foreground">
          {arrangement.composer || 'Unknown Composer'}
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{details}</p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-5">
          <span className="font-serif text-2xl font-light text-brand-dark">A${(arrangement.price ?? 0).toFixed(2)}</span>
          <button
            type="button"
            onClick={toggleCart}
            aria-label={isInCart ? `Remove ${arrangement.title} from cart` : `Add ${arrangement.title} to cart`}
            className={cn(
              "relative z-10 inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
              isInCart
                ? "border border-brand-dark/20 text-brand-dark hover:border-brand-dark/50"
                : "bg-brand-primary text-white hover:bg-brand-primary/90",
            )}
          >
            {isInCart ? <Check className="h-4 w-4" aria-hidden="true" /> : <ShoppingCart className="h-4 w-4" aria-hidden="true" />}
            {isInCart ? 'In cart' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ArrangementCard;
