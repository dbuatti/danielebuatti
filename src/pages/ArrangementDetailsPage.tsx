"use client";

import type { Arrangement } from '@/types/arrangement';
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { ArrowLeft, Music, ShoppingCart } from 'lucide-react';
import { useCart } from '@/components/store/cart-context';
import { CartDrawer } from '@/components/store/CartDrawer';
import SeoMetadata from '@/components/SeoMetadata';
import { ArrowLink } from '@/components/editorial';
import { outlineButton, primaryButton } from '@/lib/button-styles';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Countries listed in the Product schema's shipping and return policy.
const SALES_COUNTRIES = ['AU', 'US', 'GB', 'NZ', 'CA', 'IE'];

const ArrangementDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, items } = useCart();
  const [arrangement, setArrangement] = useState<Arrangement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  useEffect(() => {
    const fetchArrangement = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('arrangements')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error || !data) {
        console.error('Error fetching arrangement:', error);
        toast.error('Arrangement not found');
        navigate('/store');
      } else {
        setArrangement(data);
        setSelectedKeys([data.key].filter(Boolean));
      }
      setIsLoading(false);
    };

    if (slug) fetchArrangement();
  }, [slug, navigate]);

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
      </div>
    );
  }

  if (!arrangement) return null;

  const isInCart = items.some(i => i.id === arrangement.id);
  const previewUrl = arrangement.preview_image_path 
    ? supabase.storage.from('arrangement-previews').getPublicUrl(arrangement.preview_image_path).data.publicUrl 
    : null;

  const basePrice = arrangement.price || 0;
  const additionalPrice = arrangement.additional_key_price || 0;
  const currentPrice = selectedKeys.length > 0 
    ? basePrice + (Math.max(0, selectedKeys.length - 1) * additionalPrice)
    : basePrice;

  const allAvailableKeys = [
    { key: arrangement.key, isDefault: true },
    ...(arrangement.key_variants || []).map((v) => ({ key: v.key, isDefault: false }))
  ].filter((k): k is { key: string; isDefault: boolean } => Boolean(k.key));

  const facts = [
    { label: 'For', value: arrangement.instrumentation },
    { label: 'Length', value: arrangement.duration },
    { label: 'Level', value: arrangement.difficulty },
    { label: 'Format', value: 'PDF' },
  ].filter((f) => f.value);

  const toggleKey = (keyName: string) => {
    setSelectedKeys(prev => 
      prev.includes(keyName) 
        ? prev.filter(k => k !== keyName) 
        : [...prev, keyName]
    );
  };

  const handleAddToCart = () => {
    addToCart({
      id: arrangement.id,
      title: arrangement.title,
      price: currentPrice,
      composer: arrangement.composer || 'Unknown',
      selectedKeys: selectedKeys,
    });
    toast.success('Added to cart!');
  };

  // SEO Title & Description
  const seoTitle = `${arrangement.title} - ${arrangement.composer} - Sheet Music Arrangement | Daniele Buatti`;
  const seoDescription = `Professional ${arrangement.instrumentation || 'piano'} arrangement of ${arrangement.title} by ${arrangement.composer}. Available in ${allAvailableKeys.map(k => k.key).join(', ')}. Instant digital download.`;

  // Structured Data for Google Product Search.
  // No review/aggregateRating: there are no genuine product reviews to cite,
  // and Google penalises fabricated ones. Search Console flags their absence
  // as a non-critical suggestion only.
  const productUrl = `${window.location.origin}/store/arrangements/${arrangement.slug || arrangement.id}`;
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": arrangement.title,
    "url": productUrl,
    "sku": arrangement.id,
    ...(previewUrl && { "image": previewUrl }),
    "description": arrangement.description || seoDescription,
    "brand": {
      "@type": "Brand",
      "name": "Daniele Buatti"
    },
    "offers": {
      "@type": "Offer",
      "url": productUrl,
      "priceCurrency": "AUD",
      "price": basePrice,
      "availability": "https://schema.org/InStock",
      // Digital PDF download: free, instant delivery by email, no returns.
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": { "@type": "MonetaryAmount", "value": 0, "currency": "AUD" },
        "shippingDestination": SALES_COUNTRIES.map(country => ({
          "@type": "DefinedRegion",
          "addressCountry": country
        })),
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 0, "unitCode": "DAY" },
          "transitTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 0, "unitCode": "DAY" }
        }
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": SALES_COUNTRIES,
        "returnPolicyCategory": "https://schema.org/MerchantReturnNotPermitted"
      }
    }
  };

  return (
    <div>
      <SeoMetadata 
        title={seoTitle}
        description={seoDescription}
        image={previewUrl || undefined}
        url={window.location.href}
      />
      <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      <div className="container pb-24 pt-8 lg:pb-32">
        <div className="flex items-center justify-between gap-6">
          <Link to="/store" className="group inline-flex min-h-11 items-center gap-2 font-medium text-brand-dark">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" /> All sheet music
          </Link>
          <CartDrawer />
        </div>

        <div className="mt-8 grid items-start gap-12 md:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-2xl border border-border bg-card shadow-lifted">
            {previewUrl ? (
              <img src={previewUrl} alt={`${arrangement.title} score preview`} className="h-full w-full object-cover object-top" />
            ) : (
              <Music className="h-20 w-20 text-brand-dark/15" aria-hidden="true" />
            )}
          </div>

          <div>
            <h1 className="text-[44px] font-light leading-[1.05] text-brand-dark lg:text-6xl">{arrangement.title}</h1>
            <p className="mt-3 font-serif text-2xl font-light italic text-brand-primary">
              {arrangement.composer || 'Unknown'}
            </p>
            {arrangement.description && (
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{arrangement.description}</p>
            )}

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 sm:grid-cols-4">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-[17px] text-brand-dark">{value}</dd>
                </div>
              ))}
            </dl>

            <fieldset className="mt-8">
              <legend className="text-xl text-brand-dark">Choose your key</legend>
              {additionalPrice > 0 && (
                <p className="mt-1 text-[15px] text-muted-foreground">Extra keys are A${additionalPrice.toFixed(2)} each.</p>
              )}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {allAvailableKeys.map((k) => (
                  <label
                    key={k.key}
                    className={cn(
                      "flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors",
                      selectedKeys.includes(k.key)
                        ? "border-brand-primary bg-brand-primary/5"
                        : "border-border bg-card hover:border-brand-dark/40"
                    )}
                  >
                    <Checkbox
                      checked={selectedKeys.includes(k.key)}
                      onCheckedChange={() => toggleKey(k.key)}
                      className="data-[state=checked]:bg-brand-primary"
                    />
                    <span className="text-brand-dark">
                      {k.key}
                      {k.isDefault && <span className="block text-sm text-muted-foreground">Original</span>}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-8 rounded-2xl bg-secondary/60 p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4" aria-live="polite">
                <span className="text-muted-foreground">
                  Total{selectedKeys.length > 1 && ` for ${selectedKeys.length} keys`}
                </span>
                <span className="font-serif text-4xl font-light text-brand-dark">A${currentPrice.toFixed(2)}</span>
              </div>

              {arrangement.is_purchasable ? (
                <button
                  type="button"
                  className={cn(primaryButton, "mt-6 w-full disabled:pointer-events-none disabled:opacity-50")}
                  onClick={handleAddToCart}
                  disabled={selectedKeys.length === 0}
                >
                  <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                  {isInCart ? 'Add another set' : 'Add to cart'}
                </button>
              ) : (
                <Link
                  to={`/contact?subject=Inquiry: ${encodeURIComponent(arrangement.title)}`}
                  className={cn(outlineButton, "mt-6 w-full")}
                >
                  Ask about this score
                </Link>
              )}

              <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
                You pay through Stripe, and the PDF comes to you by email straight away. Digital downloads can't be returned. If your file is faulty or not as described,{' '}
                <Link to="/contact" className="text-brand-primary underline underline-offset-4">get in touch</Link>{' '}
                and I'll make it right.
              </p>
            </div>

            {arrangement.lyrics && (
              <figure className="mt-8 border-t border-border pt-6">
                <figcaption className="text-sm text-muted-foreground">From the lyrics</figcaption>
                <blockquote className="mt-2 whitespace-pre-line font-serif text-xl font-light italic leading-snug text-brand-dark">
                  "{arrangement.lyrics}"
                </blockquote>
              </figure>
            )}
          </div>
        </div>

        <section className="mt-20 border-t border-border pt-12 lg:mt-28">
          <h2 className="text-3xl font-light text-brand-dark">Need a different key or instruments?</h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
            Get in touch and tell me the key or instruments you need.
          </p>
          <ArrowLink to="/contact" className="mt-6">Ask about a custom version</ArrowLink>
        </section>
      </div>
    </div>
  );
};

export default ArrangementDetailsPage;
