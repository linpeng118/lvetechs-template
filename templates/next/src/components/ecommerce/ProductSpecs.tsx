'use client';

import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import type { Product, Specification } from '@/lib/ecommerce';

interface ProductSpecsProps {
  product: Product;
  selectedSpecs: Record<string, string>;
  onSpecChange: (specName: string, value: string) => void;
}

export function ProductSpecs({
  product,
  selectedSpecs,
  onSpecChange,
}: ProductSpecsProps) {
  const t = useTranslations('Ecommerce.product');

  if (!product.specifications || product.specifications.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">{t('specifications')}</h3>

      {product.specifications.map((spec: Specification) => (
        <div key={spec.name} className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              {spec.name}
            </label>
            {selectedSpecs[spec.name] && (
              <span className="text-sm text-orange-500">
                {t('selectedOptions')}: {selectedSpecs[spec.name]}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {spec.options.map((option) => {
              const isSelected = selectedSpecs[spec.name] === option.value;
              const isDisabled = option.inStock === false;

              return (
                <button
                  key={option.value}
                  onClick={() => !isDisabled && onSpecChange(spec.name, option.value)}
                  disabled={isDisabled}
                  className={`
                    relative px-4 py-2.5 rounded-lg border-2 text-sm font-medium transition-all
                    ${
                      isDisabled
                        ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                        : isSelected
                          ? 'border-orange-500 bg-orange-50 text-orange-700'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:bg-orange-50'
                    }
                  `}
                >
                  <span className="flex items-center gap-2">
                    {option.label}
                    {option.priceAdjustment !== undefined && option.priceAdjustment !== 0 && (
                      <span className="text-xs text-orange-500">
                        {option.priceAdjustment > 0 ? '+' : ''}
                        ${option.priceAdjustment}
                      </span>
                    )}
                    {isSelected && (
                      <Check className="w-4 h-4 text-orange-500" />
                    )}
                  </span>
                  {isDisabled && (
                    <span className="absolute inset-0 flex items-center justify-center bg-gray-200/60 rounded-lg text-xs font-medium text-gray-500">
                      {t('outOfStockOption')}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Selection Summary */}
      {product.specifications.some((spec) => spec.options.some((opt) => opt.inStock === false)) && (
        <p className="text-sm text-gray-500">
          Some options may have limited availability or be out of stock.
        </p>
      )}
    </div>
  );
}
