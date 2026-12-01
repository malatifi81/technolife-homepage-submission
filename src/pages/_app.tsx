import type { AppProps } from 'next/app';
import '@/styles/globals.css';
import { ClockProvider } from '@/contexts/ClockContext';
import { CartProvider } from '@/contexts/CartContext';
import { WishlistProvider } from '@/contexts/WishlistContext';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ClockProvider serverNow={pageProps.serverNow}>
      <CartProvider>
        <WishlistProvider>
          <Component {...pageProps} />
        </WishlistProvider>
      </CartProvider>
    </ClockProvider>
  );
}
