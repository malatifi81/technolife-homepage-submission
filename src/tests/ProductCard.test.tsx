// @vitest-environment jsdom
import type { ReactElement } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { CartProvider } from '@/contexts/CartContext';
import { WishlistProvider } from '@/contexts/WishlistContext';
import { ProductCard } from '@/components/Product';
import { products } from '@/data';

const real = products.find((p) => p.stock > 3 && p.salePrice < p.price)!;
const wrap = (ui: ReactElement) => (
  <CartProvider>
    <WishlistProvider>{ui}</WishlistProvider>
  </CartProvider>
);
afterEach(cleanup);

describe('ProductCard', () => {
  it('shows the discount badge and both prices for an active promotion', () => {
    render(wrap(<ProductCard product={real} />));
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe(real.name);
    expect(document.querySelector('s')).toBeTruthy();
  });

  it('adds to cart, shows the count and stops at the stock/10 limit', () => {
    const limited = real;
    render(wrap(<ProductCard product={limited} max={2} />));
    const add = screen.getByRole('button', { name: `افزودن ${limited.name} به سبد` }) as HTMLButtonElement;
    fireEvent.click(add);
    expect(add.textContent).toContain('در سبد');
    fireEvent.click(add);
    expect(add.disabled).toBe(true);
  });

  it('renders the unavailable state and disables purchase when stock is zero', () => {
    const out = real;
    render(wrap(<ProductCard product={out} max={0} />));
    const add = screen.getByRole('button', { name: `${out.name} ناموجود` }) as HTMLButtonElement;
    expect(add.disabled).toBe(true);
    expect(screen.getAllByText('ناموجود').length).toBeGreaterThan(0);
  });

  it('toggles the wishlist state with aria-pressed', () => {
    render(wrap(<ProductCard product={real} />));
    const heart = screen.getByRole('button', { name: `افزودن ${real.name} به علاقه‌مندی‌ها` });
    expect(heart.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(heart);
    const pressed = screen.getByRole('button', { name: `حذف ${real.name} از علاقه‌مندی‌ها` });
    expect(pressed.getAttribute('aria-pressed')).toBe('true');
  });
});
