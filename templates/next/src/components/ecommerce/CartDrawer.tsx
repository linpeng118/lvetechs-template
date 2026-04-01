'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useEcommerceStore } from '@/lib/ecommerce';
import { formatPrice } from '@/lib/ecommerce';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const t = useTranslations('Ecommerce.drawer');
  const locale = useLocale();
  const drawerRef = useRef<HTMLDivElement>(null);

  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    getCartTotal,
    getCartItemCount,
  } = useEcommerceStore();

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const total = subtotal + shipping;
  const itemCount = getCartItemCount();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed inset-y-0 right-0 z-50 flex flex-col bg-white shadow-2xl w-full max-w-md animate-slideInRight hidden-scrollbar"
        role="dialog"
        aria-modal="true"
        aria-label={t('title')}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white text-[10px] sm:text-xs rounded-full flex items-center justify-center font-medium">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              {t('title')}
            </h2>
            {itemCount > 0 && (
              <span className="text-xs sm:text-sm text-gray-500">({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 sm:px-8">
            <div className="w-24 h-24 sm:w-28 sm:h-28 bg-orange-50 rounded-full flex items-center justify-center mb-4 sm:mb-6">
              <ShoppingBag className="w-12 h-12 sm:w-14 sm:h-14 text-orange-300" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">{t('empty')}</h3>
            <p className="text-sm sm:text-base text-gray-500 text-center mb-6 sm:mb-8 max-w-xs">
              {t('emptyDesc')}
            </p>
            <Link
              href={`/${locale}`}
              onClick={onClose}
              className="px-6 sm:px-8 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors"
            >
              {t('continueShopping')}
            </Link>
          </div>
        ) : (
          <>
            {/* Items - Scrollable */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-3 sm:space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 sm:gap-4 bg-gray-50 rounded-xl p-3 sm:p-4"
                >
                  {/* Product Image */}
                  <Link
                    href={`/${locale}/product/${item.product.slug}`}
                    onClick={onClose}
                    className="relative shrink-0"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-white shadow-sm">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    {item.quantity > 1 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-gray-800 text-white text-[10px] sm:text-xs rounded-full flex items-center justify-center font-medium">
                        {item.quantity}
                      </span>
                    )}
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/${locale}/product/${item.product.slug}`}
                      onClick={onClose}
                      className="text-sm sm:text-base font-medium text-gray-800 line-clamp-2 hover:text-orange-500 transition-colors block"
                    >
                      {item.product.name}
                    </Link>

                    {Object.keys(item.selectedSpecs).length > 0 && (
                      <p className="text-xs text-gray-400 mt-1 truncate">
                        {Object.entries(item.selectedSpecs)
                          .map(([k, v]) => `${k}: ${v}`)
                          .join(', ')}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-2 sm:mt-3">
                      <span className="text-sm sm:text-base font-bold text-orange-500">
                        {formatPrice(item.product.price, item.product.currency)}
                      </span>

                      {/* Quantity & Actions */}
                      <div className="flex items-center gap-2 sm:gap-3">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-gray-200 rounded-lg bg-white shadow-sm">
                          <button
                            onClick={() => updateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-l-lg transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                          <span className="w-6 sm:w-8 text-center text-xs sm:text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 px-4 sm:px-6 py-4 sm:py-5 space-y-4 bg-white">
              {/* Free Shipping Progress */}
              {shipping > 0 && (
                <div className="bg-linear-to-r from-orange-50 to-yellow-50 rounded-xl p-3 sm:p-4 border border-orange-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-gray-700">
                      {t('addMoreForFree', { amount: (50 - subtotal).toFixed(2) })}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 sm:h-2.5 overflow-hidden">
                    <div
                      className="bg-linear-to-r from-orange-400 to-orange-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((subtotal / 50) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Free Shipping Badge */}
              {shipping === 0 && (
                <div className="bg-green-50 rounded-xl p-3 sm:p-4 border border-green-100 flex items-center gap-2">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-green-700">{t('freeShippingEarned')}</span>
                </div>
              )}

              {/* Summary */}
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal, 'USD')}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600 font-semibold' : ''}>
                    {shipping === 0 ? 'Free' : formatPrice(shipping, 'USD')}
                  </span>
                </div>
                <div className="flex justify-between text-base sm:text-lg font-bold pt-3 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-orange-500">{formatPrice(total, 'USD')}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 sm:space-y-3">
                <Link
                  href={`/${locale}/checkout`}
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 w-full py-3 sm:py-4 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30"
                >
                  <span>Checkout</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
                <Link
                  href={`/${locale}`}
                  onClick={onClose}
                  className="flex items-center justify-center w-full py-2.5 sm:py-3 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-xl transition-colors text-sm sm:text-base font-medium border border-gray-200"
                >
                  {t('continueShopping')}
                </Link>
              </div>
            </div>
          </>
        )}
      </div>

      <style jsx global>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-slideInRight {
          animation: slideInRight 0.3s ease-out;
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .hidden-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hidden-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
