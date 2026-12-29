"use client";

import React, { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLink, PageHeader } from "@/components/editorial";
import { primaryButton } from "@/lib/button-styles";
import { useCart } from '@/components/store/cart-context';
import { usePageMeta } from "@/hooks/use-page-meta";

const StoreSuccessPage: React.FC = () => {
  usePageMeta(
    "Order Complete | Daniele Buatti",
    "Thanks for your purchase. Your download links are on their way to your inbox.",
    { noindex: true },
  );

  const { clearCart } = useCart();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    // Clear the cart on successful purchase
    clearCart();
  }, [clearCart]);

  return (
    <PageHeader
      eyebrow="Order complete"
      title={<>Thank you. <em className="italic text-brand-primary">Your music is on its way.</em></>}
      lede="I've sent download links to your email address. If they're not there in a few minutes, check your spam folder."
      actions={
        <>
          <Link to="/store" className={primaryButton}>Back to the store</Link>
          <ArrowLink to="/contact">Something's not right</ArrowLink>
        </>
      }
    >
      {sessionId && (
        <p className="mt-10 text-sm text-muted-foreground">Order reference: {sessionId.substring(0, 12)}...</p>
      )}
    </PageHeader>
  );
};

export default StoreSuccessPage;
