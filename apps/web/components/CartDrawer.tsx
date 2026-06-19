'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTransition } from 'react';
import { useCart } from '@/components/CartContext';
import { updateCartItemQuantity, removeCartItem } from '@/app/actions/cart';
import type { CartLineItem } from '@/lib/shopify';

export default function CartDrawer() {
  const { cart, setCart, isOpen, closeCart } = useCart();
  const [isPending, startTransition] = useTransition();

  const lines = cart?.lines.edges.map((e) => e.node) ?? [];
  const subtotal = cart?.cost.subtotalAmount
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: cart.cost.subtotalAmount.currencyCode,
      }).format(Number(cart.cost.subtotalAmount.amount))
    : null;

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={closeCart}
          className="fixed inset-0 bg-foreground/30 backdrop-blur-sm z-40"
        />
      )}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        aria-modal="true"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-background flex flex-col shadow-2xl border-l border-border z-50 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0 animate-reveal' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center p-8 border-b border-border">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground-soft mb-1">
              ── Your Pantry
            </p>
            <h2 className="font-display text-2xl italic text-gold">Your Selection</h2>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="text-[10px] uppercase tracking-[0.25em] hover:text-gold transition-colors"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
          {lines.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-foreground-soft text-sm mb-4">Your pantry is empty.</p>
              <Link
                href="/"
                onClick={closeCart}
                className="text-[10px] uppercase tracking-[0.25em] hover:text-gold transition-colors underline underline-offset-4"
              >
                Continue shopping
              </Link>
            </div>
          ) : (
            lines.map((line) => (
              <CartItem
                key={line.id}
                line={line}
                isPending={isPending}
                onUpdate={(quantity) => {
                  startTransition(async () => {
                    const updated = await updateCartItemQuantity(line.id, quantity);
                    setCart(updated);
                  });
                }}
                onRemove={() => {
                  startTransition(async () => {
                    const updated = await removeCartItem(line.id);
                    setCart(updated);
                  });
                }}
              />
            ))
          )}
        </div>

        {lines.length > 0 && (
          <div className="p-8 border-t border-border bg-background-soft">
            <div className="flex justify-between items-baseline mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground-soft">
              <span>Subtotal</span>
              <span>{subtotal ?? '—'}</span>
            </div>
            <div className="flex justify-between items-baseline mb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground-soft">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            {cart?.checkoutUrl && (
              <a
                href={cart.checkoutUrl}
                className="block w-full bg-foreground text-background text-center py-5 text-[10px] uppercase tracking-[0.3em] hover:bg-gold hover:text-foreground transition-colors"
              >
                Proceed to Checkout
              </a>
            )}
            <p className="text-[10px] text-center font-mono uppercase tracking-[0.2em] text-foreground-soft mt-4">
              Complimentary shipping on orders over $80
            </p>
          </div>
        )}
      </aside>
    </>
  );
}

function CartItem({
  line,
  isPending,
  onUpdate,
  onRemove,
}: {
  line: CartLineItem;
  isPending: boolean;
  onUpdate: (quantity: number) => void;
  onRemove: () => void;
}) {
  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: line.cost.totalAmount.currencyCode,
  }).format(Number(line.cost.totalAmount.amount));

  return (
    <div className="flex gap-4">
      <div className="size-24 shrink-0 overflow-hidden bg-background-soft">
        {line.merchandise.image ? (
          <Image
            src={line.merchandise.image.url}
            alt={line.merchandise.image.altText ?? line.merchandise.product.title}
            width={200}
            height={200}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-background-soft" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-3">
          <h4 className="font-display text-base text-gold leading-tight">{line.merchandise.product.title}</h4>
          <p className="font-mono text-xs whitespace-nowrap">{price}</p>
        </div>
        {line.merchandise.title !== 'Default Title' && (
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-foreground-soft mt-1">
            {line.merchandise.title}
          </p>
        )}
        <div className="flex gap-5 mt-3 text-[10px] uppercase tracking-[0.2em]">
          <button
            aria-label="Remove item"
            onClick={onRemove}
            disabled={isPending}
            className="underline underline-offset-4 hover:text-gold disabled:opacity-50"
          >
            Remove
          </button>
          <div className="flex items-center gap-2">
            <button
              aria-label="Decrease quantity"
              onClick={() => line.quantity > 1 && onUpdate(line.quantity - 1)}
              disabled={isPending || line.quantity <= 1}
              className="hover:text-gold disabled:opacity-50"
            >
              −
            </button>
            <span>{line.quantity}</span>
            <button
              aria-label="Increase quantity"
              onClick={() => onUpdate(line.quantity + 1)}
              disabled={isPending}
              className="hover:text-gold disabled:opacity-50"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
