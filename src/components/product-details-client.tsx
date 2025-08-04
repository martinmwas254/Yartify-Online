
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, Share2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/context/wishlist-context';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/context/cart-context';

export default function ProductDetailsClient({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out this yarn: ${product.name}`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({ title: 'Link Copied!', description: 'Product link copied to your clipboard.' });
    }
  };

  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
      <div>
        <div className="aspect-square w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={selectedImage}
            alt={product.name}
            width={800}
            height={800}
            className="h-full w-full object-cover transition-opacity duration-300"
            data-ai-hint={product.data_ai_hint}
          />
        </div>
        <div className="mt-4 grid grid-cols-4 gap-4">
          {product.images.map((img, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(img)}
              className={cn(
                'aspect-square w-full overflow-hidden rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
                selectedImage === img ? 'ring-2 ring-primary ring-offset-2' : ''
              )}
            >
              <Image
                src={img}
                alt={`${product.name} thumbnail ${index + 1}`}
                width={200}
                height={200}
                className="h-full w-full object-cover"
                data-ai-hint={product.data_ai_hint}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col">
        <h1 className="mb-2 text-4xl font-headline lg:text-5xl">{product.name}</h1>
        <p className="mb-4 text-xl text-muted-foreground">{product.brand}</p>
        <p className="mb-6 text-3xl font-headline text-primary">${product.price.toFixed(2)}</p>
        
        <p className="mb-8 leading-relaxed text-foreground/80">{product.description}</p>

        <div className="mb-8 rounded-lg border bg-secondary/30 p-4">
          <h3 className="mb-4 text-lg font-semibold font-headline">Specifications</h3>
          <ul className="grid grid-cols-2 gap-4 text-sm">
            <li><strong>Weight:</strong> <span className="text-muted-foreground">{product.specifications.weight}</span></li>
            <li><strong>Material:</strong> <span className="text-muted-foreground">{product.specifications.material}</span></li>
            <li><strong>Yardage:</strong> <span className="text-muted-foreground">{product.specifications.yardage}m</span></li>
            <li><strong>Color:</strong> <span className="text-muted-foreground">{product.specifications.color}</span></li>
          </ul>
        </div>
        
        <div className="mt-auto grid grid-cols-2 gap-4">
          <Button size="lg" className="flex-1" onClick={() => addToCart(product)}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
          <Button size="lg" variant="outline" className="flex-1" onClick={handleWishlistToggle}>
            <Heart className="mr-2 h-5 w-5" />
            {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          </Button>
        </div>
        <div className="mt-4">
           <Button size="lg" variant="outline" className="w-full" onClick={handleShare}>
            <Share2 className="mr-2 h-5 w-5" />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
}
