'use client';

import { useTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/components/CartContext';
import { updateCartItemQuantity, removeCartItem } from '@/app/actions/cart';

export default function CartDrawer() {
  const { cart, setCart, isOpen, closeCart } = useCart();
  const [isPending, startTransition] = useTransition();

  const lineItems = cart?.lines.edges.map(({ node }) => node) ?? [];
  const subtotal = cart?.cost.subtotalAmount;
  const currencyCode = subtotal?.currencyCode ?? 'USD';

  function formatPrice(amount: string, currency: string) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(parseFloat(amount));
  }

  function handleQuantityChange(lineId: string, quantity: number) {
    if (quantity < 1) return;
    startTransition(async () => {
      const updated = await updateCartItemQuantity(lineId, quantity);
      setCart(updated);
    });
  }

  function handleRemove(lineId: string) {
    startTransition(async () => {
      const updated = await removeCartItem(lineId);
      setCart(updated);
    });
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40"
          onClick={closeCart}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        role="dialog"
        aria-label="Shopping cart"
        aria-modal="true"
        className={`fixed top-0 right-0 h-full w-full max-w-md z-50 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ background: '#111', borderLeft: '1px solid rgba(180,131,43,0.2)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(180,131,43,0.2)' }}>
          <h2 className="text-gradient-title font-semibold tracking-wide text-lg">Your Cart</h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="text-gold/60 hover:text-gold transition-colors p-1"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lineItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <p className="text-gold/60 text-sm">Your cart is empty.</p>
              <Link
                href="/"
                onClick={closeCart}
                className="text-gold underline underline-offset-4 text-sm hover:text-gold-light transition-colors"
              >
                Continue shopping
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-6">
              {lineItems.map((item) => (
                <li key={item.id} className="flex gap-4">
                  {/* Image */}
                  <div className="relative w-20 h-20 shrink-0 rounded-sm overflow-hidden bg-black/40">
                    {item.merchandise.image ? (
                      <Image
                        src={item.merchandise.image.url}
                        alt={item.merchandise.image.altText ?? item.merchandise.product.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    ) : (
                      <div className="w-full h-full bg-black/40" />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col gap-1 min-w-0">
                    <p className="text-gold text-sm font-medium leading-tight truncate">
                      {item.merchandise.product.title}
                    </p>
                    {item.merchandise.title !== 'Default Title' && (
                      <p className="text-gold/50 text-xs">{item.merchandise.title}</p>
                    )}
                    <p className="text-gold/70 text-xs">
                      {formatPrice(item.merchandise.price.amount, currencyCode)}
                    </p>

                    {/* Quantity controls + remove */}
                    <div className="flex items-center gap-3 mt-1">
                      <div className="flex items-center gap-1">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          disabled={isPending || item.quantity <= 1}
                          className="w-6 h-6 flex items-center justify-center text-gold/70 hover:text-gold border border-gold/30 hover:border-gold/60 rounded-sm transition-colors disabled:opacity-40"
                        >
                          −
                        </button>
                        <span className="text-gold text-sm w-5 text-center">{item.quantity}</span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          disabled={isPending}
                          className="w-6 h-6 flex items-center justify-center text-gold/70 hover:text-gold border border-gold/30 hover:border-gold/60 rounded-sm transition-colors disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>
                      <button
                        aria-label="Remove item"
                        onClick={() => handleRemove(item.id)}
                        disabled={isPending}
                        className="text-gold/40 hover:text-gold/80 text-xs transition-colors disabled:opacity-40"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Line total */}
                  <p className="text-gold text-sm font-medium shrink-0">
                    {formatPrice(item.cost.totalAmount.amount, currencyCode)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {lineItems.length > 0 && (
          <div className="px-6 py-4 flex flex-col gap-3" style={{ borderTop: '1px solid rgba(180,131,43,0.2)' }}>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gold/70 uppercase tracking-wide text-xs">Subtotal</span>
              <span className="text-gold font-semibold">
                {subtotal ? formatPrice(subtotal.amount, currencyCode) : '—'}
              </span>
            </div>
            <a
              href={cart?.checkoutUrl}
              className="block w-full text-center py-3 font-semibold tracking-wide rounded-sm transition-all duration-200 text-black"
              style={{ background: 'linear-gradient(135deg, #e7aa51, #b4832b)' }}
            >
              Proceed to Checkout
            </a>
          </div>
        )}
      </div>
    </>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
