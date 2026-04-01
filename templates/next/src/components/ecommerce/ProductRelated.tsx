'use client';

import { ProductCard } from './ProductCard';
import type { Product } from '@/lib/ecommerce';

interface ProductRelatedProps {
  products: Product[];
  title?: string;
}

export function ProductRelated({ products, title = 'You May Also Like' }: ProductRelatedProps) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            showActions={true}
            size="small"
          />
        ))}
      </div>
    </div>
  );
}
