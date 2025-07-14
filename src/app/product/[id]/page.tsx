import { notFound } from 'next/navigation';
import { products } from '@/lib/mock-data';
import ProductDetailsClient from '@/components/product-details-client';
import { Product } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { ProductCard } from '@/components/product-card';

export async function generateStaticParams() {
  return products.map(product => ({
    id: product.id.toString(),
  }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id.toString() === params.id);

  if (!product) {
    notFound();
  }
  
  const relatedProducts = products.filter(p => p.id !== product.id && p.specifications.material === product.specifications.material).slice(0, 4);

  return (
    <div className="container mx-auto max-w-screen-xl px-4 py-12">
      <ProductDetailsClient product={product} />
      
      {relatedProducts.length > 0 && (
          <>
            <Separator className="my-16" />
            <section>
              <h2 className="mb-8 text-center text-3xl font-headline">You Might Also Like</h2>
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                {relatedProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          </>
      )}
    </div>
  );
}
