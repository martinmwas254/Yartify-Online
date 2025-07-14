'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { products as allProducts } from '@/lib/mock-data';
import { ProductCard } from '@/components/product-card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [filters, setFilters] = useState({
    weight: 'all',
    material: 'all',
  });

  const uniqueWeights = useMemo(() => ['all', ...Array.from(new Set(allProducts.map(p => p.specifications.weight)))], []);
  const uniqueMaterials = useMemo(() => ['all', ...Array.from(new Set(allProducts.map(p => p.specifications.material)))], []);

  const filteredAndSortedProducts = useMemo(() => {
    let products = allProducts
      .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .filter(p => filters.weight === 'all' || p.specifications.weight === filters.weight)
      .filter(p => filters.material === 'all' || p.specifications.material === filters.material);

    const [sortKey, sortDirection] = sortBy.split('-');
    
    products.sort((a, b) => {
      let valA, valB;
      if (sortKey === 'price') {
        valA = a.price;
        valB = b.price;
      } else {
        valA = a.name.toLowerCase();
        valB = b.name.toLowerCase();
      }

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return products;
  }, [searchTerm, sortBy, filters]);

  const handleFilterChange = (type: 'weight' | 'material') => (value: string) => {
    setFilters(prev => ({ ...prev, [type]: value }));
  };
  
  const collections = [
    { name: "Sweater Weather Wools", image: "https://placehold.co/600x400.png", data_ai_hint: "knitting sweater" },
    { name: "Summer Shawl Selections", image: "https://placehold.co/600x400.png", data_ai_hint: "summer shawl" },
    { name: "Amigurumi Dreams", image: "https://placehold.co/600x400.png", data_ai_hint: "crochet toy" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-headline text-primary">Discover Your Next Creation</h1>
        <p className="mx-auto max-w-2xl text-lg text-foreground/80">
          From cozy merinos to vibrant silks, find the perfect yarn to bring your vision to life.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="mb-6 text-center text-3xl font-headline">Curated Collections</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {collections.map(collection => (
            <div key={collection.name} className="group relative overflow-hidden rounded-lg shadow-lg">
              <Image 
                src={collection.image} 
                alt={collection.name}
                width={600}
                height={400} 
                className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                data-ai-hint={collection.data_ai_hint}
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
                <h3 className="mb-2 text-2xl font-headline">{collection.name}</h3>
                <Button variant="secondary">Explore</Button>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <Separator className="my-12" />

      <section>
        <h2 className="mb-6 text-center text-3xl font-headline">All Yarn</h2>
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Input
            placeholder="Search by name..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full"
          />
          <Select onValueChange={handleFilterChange('weight')} defaultValue="all">
            <SelectTrigger><SelectValue placeholder="Filter by weight" /></SelectTrigger>
            <SelectContent>
              {uniqueWeights.map(w => <SelectItem key={w} value={w}>{w.charAt(0).toUpperCase() + w.slice(1)}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select onValueChange={handleFilterChange('material')} defaultValue="all">
            <SelectTrigger><SelectValue placeholder="Filter by material" /></SelectTrigger>
            <SelectContent>
              {uniqueMaterials.map(m => <SelectItem key={m} value={m}>{m.charAt(0).toUpperCase() + m.slice(1)}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select onValueChange={setSortBy} defaultValue="name-asc">
            <SelectTrigger><SelectValue placeholder="Sort by" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="name-asc">Name (A-Z)</SelectItem>
              <SelectItem value="name-desc">Name (Z-A)</SelectItem>
              <SelectItem value="price-asc">Price (Low-High)</SelectItem>
              <SelectItem value="price-desc">Price (High-Low)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {filteredAndSortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {filteredAndSortedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg text-muted-foreground">No yarn found matching your criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
}
