'use server'

import { cookies } from 'next/headers';
import { Cart, createCart, addCartLine, updateCartLine, removeCartLine, getCart } from '@/lib/shopify';

const CART_COOKIE = 'royal-levant-cart-id';

export async function addToCart(variantId: string): Promise<Cart | null> {
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE)?.value;

  let cart: Cart | null;
  if (cartId) {
    cart = await addCartLine(cartId, variantId, 1);
  } else {
    cart = await createCart(variantId, 1);
    if (cart) {
      cookieStore.set(CART_COOKIE, cart.id, {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
      });
    }
  }
  return cart ?? null;
}

export async function updateCartItemQuantity(lineId: string, quantity: number): Promise<Cart | null> {
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE)?.value;
  if (!cartId) return null;
  return updateCartLine(cartId, lineId, quantity);
}

export async function removeCartItem(lineId: string): Promise<Cart | null> {
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE)?.value;
  if (!cartId) return null;
  return removeCartLine(cartId, lineId);
}

export async function getCartAction(): Promise<Cart | null> {
  const cookieStore = await cookies();
  const cartId = cookieStore.get(CART_COOKIE)?.value;
  if (!cartId) return null;
  return getCart(cartId);
}
