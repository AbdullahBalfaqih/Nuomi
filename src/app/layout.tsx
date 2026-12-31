'use client';
import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { MotionProvider } from '@/components/motion/motion-provider';
import type { ReactNode } from 'react';
import { AuthProvider } from '@/auth/context';
import { CartProvider } from '@/cart/context';
import { Cart } from '@/cart/cart';

export { CartProvider, useCart } from '@/cart/context';
export type { CartItem } from '@/cart/context';

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <title>Wood Craft</title>
        <meta name="description" content="كل ما يخص اكسسوارات دواليب المطابخ والخزائن" />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          <CartProvider>
            <MotionProvider>
              {children}
            </MotionProvider>
            <Cart />
            <Toaster />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
