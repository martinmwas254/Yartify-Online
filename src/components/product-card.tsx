'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/types';
import { useWishlist } from '@/context/wishlist-context';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="group relative">
      <Link href={`/product/${product.id}`}>
        <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-h-8 xl:aspect-w-7">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={600}
            height={600}
            className="h-full w-full object-cover object-center transition-transform duration-300 ease-in-out group-hover:scale-105"
            data-ai-hint={product.data_ai_hint}
          />
        </div>
        <div className="mt-4 flex items-start justify-between">
          <div>
            <h3 className="text-sm text-foreground">{product.name}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{product.brand}</p>
          </div>
          <p className="text-sm font-medium text-foreground">${product.price.toFixed(2)}</p>
        </div>
      </Link>
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 h-8 w-8 rounded-full bg-background/60 backdrop-blur-sm transition-all hover:bg-background"
        onClick={handleWishlistClick}
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart className={cn('h-5 w-5', isWishlisted ? 'fill-primary text-primary' : 'text-foreground/70')} />
      </Button>
    </div>
  );
}
