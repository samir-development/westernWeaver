'use client';

import { useState, useMemo } from 'react';
import type { Product, Category } from '@/lib/types';
import ProductCard from './product-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { formatPrice } from '@/lib/utils';
import { Button } from './ui/button';

interface ProductGridProps {
  products: Product[];
  categories: Category[];
}

export default function ProductGrid({ products, categories }: ProductGridProps) {
  const [filters, setFilters] = useState({
    category: 'all',
    price: [0, 300],
    sort: 'featured',
  });

  const handlePriceChange = (value: number[]) => {
    setFilters((prev) => ({ ...prev, price: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: 'all',
      price: [0, 300],
      sort: 'featured',
    });
  }

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const categoryMatch =
        filters.category === 'all' || product.category === filters.category;
      const priceMatch =
        product.price >= filters.price[0] && product.price <= filters.price[1];
      return categoryMatch && priceMatch;
    });

    switch (filters.sort) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        filtered.sort((a, b) => b.reviews.rating - a.reviews.rating);
        break;
      case 'featured':
      default:
        // Default order or can be based on a featured flag
        break;
    }

    return filtered;
  }, [products, filters]);

  return (
    <div className="container mx-auto">
      <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">
        Our Collection
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-4">
        {/* Filters */}
        <aside className="md:col-span-1">
          <div className="sticky top-24 rounded-lg border bg-card p-4 shadow-sm">
            <h3 className="font-headline text-xl font-semibold">Filters</h3>
            <div className="mt-4 space-y-6">
              <div>
                <label className="text-sm font-medium">Category</label>
                <Select
                  value={filters.category}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, category: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.name}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium">Price Range</label>
                <Slider
                  min={0}
                  max={300}
                  step={10}
                  value={filters.price}
                  onValueChange={handlePriceChange}
                  className="mt-2"
                />
                <div className="mt-2 flex justify-between text-sm text-muted-foreground">
                  <span>{formatPrice(filters.price[0])}</span>
                  <span>{formatPrice(filters.price[1])}</span>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium">Sort By</label>
                <Select
                  value={filters.sort}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, sort: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sort products" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="rating-desc">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="ghost" onClick={clearFilters} className="w-full">Clear Filters</Button>
            </div>
          </div>
        </aside>

        {/* Product List */}
        <main className="md:col-span-3">
          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-20 text-center">
              <h3 className="font-headline text-xl font-semibold">No Products Found</h3>
              <p className="mt-2 text-muted-foreground">Try adjusting your filters.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
