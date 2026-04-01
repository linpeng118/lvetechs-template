'use client';

import Link from 'next/link';
import type { Category } from '@/lib/ecommerce';

interface CategoryGridProps {
  categories: Category[];
  title?: string;
}

export function CategoryGrid({ categories, title }: CategoryGridProps) {
  const mainCategories = categories.filter(c => c.children && c.children.length > 0);

  return (
    <section className="py-8 md:py-12">
      {title && (
        <h2 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-gray-800">{title}</h2>
      )}

      {/* Main Categories - Scrollable on mobile */}
      <div className="flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 overflow-x-auto pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory scrollbar-hide">
        {mainCategories.slice(0, 12).map((category) => (
          <Link
            key={category.id}
            href={`/${category.slug}`}
            className="group flex flex-col items-center p-3 md:p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all snap-start shrink-0 w-24 md:w-auto"
          >
            <span className="text-3xl md:text-4xl mb-2 md:mb-3 group-hover:scale-110 transition-transform">
              {category.icon}
            </span>
            <span className="text-xs md:text-sm font-medium text-gray-700 text-center group-hover:text-orange-500 transition-colors leading-tight">
              {category.name}
            </span>
          </Link>
        ))}
      </div>

      {/* Subcategory Links - Hidden on small mobile */}
      <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {mainCategories.slice(0, 4).map((category) => (
          <div key={category.id} className="bg-white rounded-xl p-4 md:p-4 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2 text-sm md:text-base">
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </h3>
            <div className="space-y-2">
              {category.children?.slice(0, 5).map((child) => (
                <Link
                  key={child.id}
                  href={`/${child.slug}`}
                  className="block text-sm text-gray-600 hover:text-orange-500 transition-colors"
                >
                  {child.name}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
