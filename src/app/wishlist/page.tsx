'use client';

import Link from 'next/link';
import { HeartOff, ShoppingCart } from 'lucide-react';
import { useWishlist } from '@/context/wishlist-context';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-5xl font-headline text-primary">Your Wishlist</h1>
        <p className="mx-auto max-w-2xl text-lg text-foreground/80">
          A collection of your favorite finds. Ready to start your next project?
        </p>
      </div>

      <Separator className="my-8" />

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <HeartOff className="mx-auto h-16 w-16 text-muted-foreground/50" />
          <h2 className="mt-4 text-2xl font-semibold">Your wishlist is empty</h2>
          <p className="mt-2 text-muted-foreground">
            Explore our collection and add your favorite yarns!
          </p>
          <Button asChild className="mt-6">
            <Link href="/">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Start Shopping
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
