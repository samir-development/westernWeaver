"use client";

import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetClose } from '@/components/ui/sheet';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { Logo } from './icons';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import { ScrollArea } from './ui/scroll-area';

export default function Header() {
  const { cartItems, cartCount, removeFromCart, updateQuantity, clearCart } = useCart();
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/#products" className="transition-colors hover:text-primary">Shop</Link>
            <Link href="/#products" className="transition-colors hover:text-primary">Categories</Link>
            <Link href="#" className="transition-colors hover:text-primary">About</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                    {cartCount}
                  </span>
                )}
                <span className="sr-only">Open cart</span>
              </Button>
            </SheetTrigger>
            <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
              <SheetHeader className="px-6">
                <SheetTitle>Shopping Cart ({cartCount})</SheetTitle>
              </SheetHeader>
              {cartItems.length > 0 ? (
                <>
                  <ScrollArea className="flex-1 px-6">
                    <div className="flex flex-col gap-4 py-4">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-4">
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={80}
                            height={80}
                            className="rounded-md object-cover"
                            data-ai-hint="western product"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {item.size} / {item.color}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                               <input type="number" value={item.quantity} onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))} className="w-16 rounded-md border p-1 text-center" />
                               <span className="w-20 text-right font-medium">{formatPrice(item.price * item.quantity)}</span>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Remove item</span>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                  <SheetFooter className="p-6 pt-4 border-t">
                    <div className="w-full space-y-4">
                        <div className="flex justify-between font-semibold">
                            <span>Subtotal</span>
                            <span>{formatPrice(subtotal)}</span>
                        </div>
                        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" size="lg">Proceed to Checkout</Button>
                        <Button variant="outline" className="w-full" onClick={clearCart}>Clear Cart</Button>
                    </div>
                  </SheetFooter>
                </>
              ) : (
                <div className="flex flex-1 items-center justify-center">
                  <p className="text-muted-foreground">Your cart is empty.</p>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
