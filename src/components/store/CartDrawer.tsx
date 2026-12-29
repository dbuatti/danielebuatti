import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Trash2, Loader2, AlertCircle } from 'lucide-react';
import { useCart } from './cart-context';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { getErrorMessage } from '@/utils/error';

export const CartDrawer: React.FC = () => {
  const { items, removeFromCart, total, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const isBelowMinimum = total > 0 && total < 0.5;

  const handleCheckout = async () => {
    if (items.length === 0 || isBelowMinimum) return;
    setIsCheckingOut(true);
    try {
      const { data, error } = await supabase.functions.invoke('create-checkout-session', {
        body: { items },
      });

      if (error) throw error;
      if (data?.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Checkout failed: ' + getErrorMessage(error));
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" aria-label={`Open cart, ${items.length} item${items.length === 1 ? '' : 's'}`} className="relative h-12 min-w-12 rounded-full border-brand-dark/20 bg-card px-4 text-brand-dark hover:border-brand-dark/50 hover:bg-card hover:text-brand-dark">
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          <AnimatePresence>
            {items.length > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-2 -right-2 bg-brand-primary text-white text-xs font-medium h-5 min-w-5 px-1 rounded-full flex items-center justify-center shadow-sm"
              >
                {items.length}
                <motion.span 
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 rounded-full bg-brand-primary -z-10"
                />
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md flex flex-col border-l border-border bg-brand-light">
        <SheetHeader className="pb-4 border-b border-border">
          <SheetTitle className="text-left text-3xl font-light text-brand-dark">
            Your cart
          </SheetTitle>
        </SheetHeader>
        
        <div className="flex-grow overflow-y-auto py-6 space-y-4">
          {items.length === 0 ? (
            <p className="py-10 text-lg text-muted-foreground">Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-start justify-between border-b border-border pb-4">
                <div className="flex-grow">
                  <h3 className="text-xl font-normal leading-tight text-brand-dark">{item.title}</h3>
                  <p className="mt-1 text-[15px] text-muted-foreground">{item.composer}</p>
                  <p className="mt-2 text-brand-dark">A${item.price.toFixed(2)}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.title} from cart`}
                  className="text-muted-foreground hover:bg-secondary hover:text-brand-dark ml-4 min-h-11 min-w-11"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border pt-6 pb-8 space-y-6">
            <div className="flex items-center justify-between w-full px-1">
              <span className="text-lg text-muted-foreground">Total</span>
              <span className="font-serif text-3xl font-light text-brand-dark">A${total.toFixed(2)}</span>
            </div>
            
            {isBelowMinimum && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-brand-dark text-sm">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>Minimum checkout amount is A$0.50. Please add more items.</span>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <Button 
                className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white h-14 text-base font-medium shadow-soft rounded-full" 
                onClick={handleCheckout}
                disabled={isCheckingOut || isBelowMinimum}
              >
                {isCheckingOut ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : 'Checkout with Stripe'}
              </Button>
              
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={clearCart} 
                className="h-11 w-full text-muted-foreground hover:bg-secondary hover:text-brand-dark"
              >
                Clear cart
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};