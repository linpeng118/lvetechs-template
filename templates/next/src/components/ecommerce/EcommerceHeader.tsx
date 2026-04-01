'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { useEcommerceStore } from '@/lib/ecommerce';
import { Search, ShoppingCart, Heart, User, Menu, X, Home } from 'lucide-react';
import { useState, useEffect } from 'react';
import { CartDrawer } from './CartDrawer';

export function EcommerceHeader() {
  const t = useTranslations('Ecommerce');
  const locale = useLocale();
  const cartCount = useEcommerceStore(state => state.getCartItemCount());
  const favorites = useEcommerceStore(state => state.favorites);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/${locale}/product?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        {/* Top Bar - Hide on mobile */}
        <div className="bg-gray-900 text-white text-xs py-2 hidden md:block">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <span>{t('topBar.shipping')}</span>
            <div className="flex gap-4">
              <Link href={`/${locale}/user?type=orders`} className="hover:text-gray-300">
                {t('topBar.trackOrder')}
              </Link>
              <Link href={`/${locale}/user`} className="hover:text-gray-300">
                {t('topBar.myAccount')}
              </Link>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center gap-2 md:gap-8">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>

            {/* Logo */}
            <Link href={`/${locale}`} className="flex items-center gap-1 md:gap-2">
              <span className="text-xl md:text-2xl font-bold text-orange-500">LveTech</span>
              <span className="text-xs md:text-sm text-gray-500 hidden sm:inline">Mall</span>
            </Link>

            {/* Desktop Search Bar */}
            <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-2xl">
              <div className="flex w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('search.placeholder')}
                  className="flex-1 px-4 py-2 border-2 border-orange-500 rounded-l-lg focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600 transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </form>

            {/* Spacer */}
            <div className="flex-1 lg:hidden" />

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-6">
              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex flex-col items-center hover:text-orange-500 cursor-pointer"
              >
                <ShoppingCart className="w-6 h-6" />
                <span className="text-xs mt-1">{t('nav.cart')}</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </button>

              {/* Favorites */}
              <Link href={`/${locale}/user?type=favorites`} className="relative flex flex-col items-center hover:text-orange-500">
                <Heart className="w-6 h-6" />
                <span className="text-xs mt-1">{t('nav.favorites')}</span>
                {favorites.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* User */}
              <Link href={`/${locale}/user`} className="flex flex-col items-center hover:text-orange-500">
                <User className="w-6 h-6" />
                <span className="text-xs mt-1">{t('nav.account')}</span>
              </Link>
            </div>

            {/* Mobile Search Button */}
            <button
              onClick={() => setIsMobileSearchOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Search"
            >
              <Search className="w-6 h-6 text-gray-700" />
            </button>

            {/* Mobile Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="lg:hidden relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Search Bar */}
          {isMobileSearchOpen && (
            <div className="lg:hidden mt-3 pb-2">
              <form onSubmit={handleSearch} className="flex">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('search.placeholder')}
                  className="flex-1 px-4 py-2.5 border-2 border-orange-500 rounded-l-lg focus:outline-none text-sm"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600 transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-orange-500">LveTech</span>
                <span className="text-sm text-gray-500">Mall</span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            {/* User Info */}
            <div className="p-4 bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-linear-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-xl font-bold text-white">
                  J
                </div>
                <div>
                  <p className="font-semibold text-gray-800">John Doe</p>
                  <p className="text-sm text-gray-500">john.doe@example.com</p>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="p-4">
              <ul className="space-y-1">
                <li>
                  <Link
                    href={`/${locale}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <Home className="w-5 h-5 text-gray-500" />
                    <span className="font-medium text-gray-700">{t('nav.home')}</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/user`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <User className="w-5 h-5 text-gray-500" />
                    <span className="font-medium text-gray-700">{t('nav.account')}</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/user?type=orders`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <ShoppingCart className="w-5 h-5 text-gray-500" />
                    <span className="font-medium text-gray-700">{t('nav.cart')}</span>
                    {cartCount > 0 && (
                      <span className="ml-auto bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/user?type=favorites`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <Heart className="w-5 h-5 text-gray-500" />
                    <span className="font-medium text-gray-700">{t('nav.favorites')}</span>
                    {favorites.length > 0 && (
                      <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                        {favorites.length}
                      </span>
                    )}
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Quick Links */}
            <div className="p-4 border-t border-gray-100">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Quick Links</h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    href={`/${locale}/user?type=orders`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-2 text-gray-600 hover:text-orange-500 text-sm"
                  >
                    My Orders
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/user?type=addresses`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-2 text-gray-600 hover:text-orange-500 text-sm"
                  >
                    Addresses
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/user?type=settings`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-4 py-2 text-gray-600 hover:text-orange-500 text-sm"
                  >
                    Settings
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-area-inset-bottom">
        <div className="flex items-center justify-around py-2">
          <Link
            href={`/${locale}`}
            className="flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span className="text-xs">{t('nav.home')}</span>
          </Link>
          <Link
            href={`/${locale}/user?type=favorites`}
            className="flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors"
          >
            <Heart className="w-5 h-5" />
            <span className="text-xs">{t('nav.favorites')}</span>
            {favorites.length > 0 && (
              <span className="absolute top-1 right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {favorites.length > 9 ? '9+' : favorites.length}
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="text-xs">{t('nav.cart')}</span>
            {cartCount > 0 && (
              <span className="absolute top-1 right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>
          <Link
            href={`/${locale}/user`}
            className="flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors"
          >
            <User className="w-5 h-5" />
            <span className="text-xs">{t('nav.account')}</span>
          </Link>
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
