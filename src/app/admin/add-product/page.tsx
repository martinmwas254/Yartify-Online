import { ProductEntryForm } from '@/components/product-entry-form';

export default function AddProductPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="text-center">
        <h1 className="mb-4 text-5xl font-headline text-primary">
          Admin: Add Product
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-foreground/80">
          Use this form to add a new product to the store catalog.
        </p>
      </div>
      <div className="mt-12">
        <ProductEntryForm />
      </div>
    </div>
  );
}
