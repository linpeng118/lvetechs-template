'use client';

import Link from 'next/link';
import { Clock, TrendingUp, Zap } from 'lucide-react';
import { ProductCard } from './ProductCard';
import type { Product } from '@/lib/ecommerce';

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllLink?: string;
  variant?: 'default' | 'flash-sale' | 'new-arrivals';
  icon?: React.ReactNode;
}

export function ProductSection({
  title,
  subtitle,
  products,
  viewAllLink,
  variant = 'default',
  icon,
}: ProductSectionProps) {
  const variantStyles = {
    default: 'bg-white',
    'flash-sale': 'bg-linear-to-r from-red-500 to-orange-500 text-white',
    'new-arrivals': 'bg-linear-to-r from-blue-500 to-purple-500 text-white',
  };

  return (
    <section className={`py-8 md:py-12 ${variantStyles[variant]}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3">
            {icon && (
              <div className={`p-1.5 md:p-2 rounded-lg ${variant === 'default' ? 'bg-orange-100 text-orange-500' : 'bg-white/20 text-white'}`}>
                {icon}
              </div>
            )}
            <div>
              <h2 className={`text-lg md:text-2xl font-bold ${variant === 'default' ? 'text-gray-800' : 'text-white'}`}>
                {title}
              </h2>
              {subtitle && (
                <p className={`text-xs md:text-sm ${variant === 'default' ? 'text-gray-500' : 'text-white/80'}`}>
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {viewAllLink && (
            <Link
              href={viewAllLink}
              className={`flex items-center gap-1 font-medium transition-colors text-sm md:text-base ${
                variant === 'default'
                  ? 'text-orange-500 hover:text-orange-600'
                  : 'text-white hover:text-white/80'
              }`}
            >
              View All
              <span>→</span>
            </Link>
          )}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} size="medium" />
          ))}
        </div>
      </div>
    </section>
  );
}

// Flash Sale Section Component
export function FlashSaleSection({ products }: { products: Product[] }) {
  return (
    <section className="py-8 md:py-12 bg-linear-to-r from-red-500 to-orange-500">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="p-1.5 md:p-2 bg-white/20 rounded-lg">
              <Zap className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div className="text-white">
              <h2 className="text-lg md:text-2xl font-bold">Flash Sale</h2>
              <p className="text-white/80 text-xs md:text-sm">Limited time offers - Ends in 12:30:45</p>
            </div>
          </div>
          <Link
            href="/flash-sale"
            className="flex items-center gap-1 text-white hover:text-white/80 transition-colors text-sm md:text-base"
          >
            View All
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} size="small" />
          ))}
        </div>
      </div>
    </section>
  );
}

// Hot Products Section
export function HotProductsSection({ products }: { products: Product[] }) {
  return (
    <ProductSection
      title="Top Selling"
      subtitle="Most popular products this week"
      products={products}
      viewAllLink="/product?sort=sales"
      icon={<TrendingUp className="w-5 h-5" />}
    />
  );
}

// New Arrivals Section
export function NewArrivalsSection({ products }: { products: Product[] }) {
  return (
    <ProductSection
      title="New Arrivals"
      subtitle="Fresh products just for you"
      products={products}
      viewAllLink="/product?tag=new"
      icon={<Clock className="w-5 h-5" />}
    />
  );
}
