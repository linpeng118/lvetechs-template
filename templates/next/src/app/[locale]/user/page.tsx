'use client';

import { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { EcommerceHeader } from '@/components/ecommerce';
import { useEcommerceStore } from '@/lib/ecommerce';
import { formatPrice, products } from '@/lib/ecommerce';
import type { Order, OrderStatus, Address } from '@/lib/ecommerce';
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  ChevronRight,
  LogOut,
  Clock,
  Check,
  Truck,
  X,
  Plus,
  Edit2,
  Trash2,
  Bell,
  Lock,
  Star,
  ChevronDown,
  ChevronUp,
  FileText,
  Globe,
  CheckCheck,
} from 'lucide-react';
import {
  Select
} from '@lvetechs/ui-lib';
type TabType = 'overview' | 'orders' | 'favorites' | 'addresses' | 'settings';

const ALL_TABS: TabType[] = ['overview', 'orders', 'favorites', 'addresses', 'settings'];

// Extended mock orders
const mockOrders: Order[] = [
  {
    id: 'order-001',
    orderNumber: 'LV20240315001',
    status: 'delivered',
    items: [
      {
        id: 'item-1',
        product: {
          id: 'prod-001',
          slug: 'wireless-bluetooth-earbuds-pro',
          name: 'Wireless Bluetooth Earbuds Pro with Active Noise Cancellation',
          description: '',
          price: 79.99,
          currency: 'USD',
          images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200'],
          category: { id: '1', slug: 'electronics', name: 'Electronics', icon: '📱' },
          tags: ['bestseller'],
          rating: 4.7,
          reviewCount: 12543,
          soldCount: 89500,
          inStock: true,
          minOrder: 1,
        },
        quantity: 2,
        selectedSpecs: { Color: 'Matte Black' },
      },
      {
        id: 'item-1b',
        product: {
          id: 'prod-006',
          slug: 'yoga-mat-premium',
          name: 'Premium Non-Slip Yoga Mat 6mm',
          description: '',
          price: 34.99,
          currency: 'USD',
          images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=200'],
          category: { id: 'sports', slug: 'sports-outdoors', name: 'Sports & Outdoors', icon: '⚽' },
          tags: ['yoga'],
          rating: 4.8,
          reviewCount: 15632,
          soldCount: 78900,
          inStock: true,
          minOrder: 1,
        },
        quantity: 1,
        selectedSpecs: {},
      },
    ],
    subtotal: 194.97,
    shipping: 0,
    tax: 15.60,
    discount: 10,
    total: 200.57,
    currency: 'USD',
    shippingAddress: {
      id: 'addr-1',
      name: 'John Doe',
      phone: '+1 234 567 8900',
      street: '123 Main Street, Apt 4B',
      city: 'New York',
      province: 'NY',
      district: 'Manhattan',
      postalCode: '10001',
      country: 'United States',
      countryCode: 'US',
      isDefault: true,
    },
    paymentMethod: { id: 'card', name: 'Credit Card', icon: '💳', enabled: true },
    createdAt: '2024-03-15T10:30:00Z',
    updatedAt: '2024-03-20T14:00:00Z',
  },
  {
    id: 'order-002',
    orderNumber: 'LV20240320002',
    status: 'shipped',
    items: [
      {
        id: 'item-2',
        product: {
          id: 'prod-002',
          slug: 'smart-watch-series-5',
          name: 'Smart Watch Series 5 - GPS & Cellular',
          description: '',
          price: 299.99,
          currency: 'USD',
          images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'],
          category: { id: '1', slug: 'electronics', name: 'Electronics', icon: '📱' },
          tags: ['smart'],
          rating: 4.9,
          reviewCount: 8721,
          soldCount: 45600,
          inStock: true,
          minOrder: 1,
        },
        quantity: 1,
        selectedSpecs: { Color: 'Space Gray' },
      },
    ],
    subtotal: 299.99,
    shipping: 9.99,
    tax: 24.00,
    discount: 0,
    total: 333.98,
    currency: 'USD',
    shippingAddress: {
      id: 'addr-1',
      name: 'John Doe',
      phone: '+1 234 567 8900',
      street: '123 Main Street, Apt 4B',
      city: 'New York',
      province: 'NY',
      district: 'Manhattan',
      postalCode: '10001',
      country: 'United States',
      countryCode: 'US',
      isDefault: true,
    },
    paymentMethod: { id: 'paypal', name: 'PayPal', icon: '🅿️', enabled: true },
    createdAt: '2024-03-20T15:45:00Z',
    updatedAt: '2024-03-21T09:00:00Z',
  },
  {
    id: 'order-003',
    orderNumber: 'LV20240325003',
    status: 'processing',
    items: [
      {
        id: 'item-3',
        product: {
          id: 'prod-004',
          slug: 'minimalist-desk-lamp',
          name: 'Minimalist LED Desk Lamp with Wireless Charging',
          description: '',
          price: 59.99,
          currency: 'USD',
          images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200'],
          category: { id: 'home', slug: 'home-garden', name: 'Home & Garden', icon: '🏠' },
          tags: ['office'],
          rating: 4.6,
          reviewCount: 4521,
          soldCount: 18900,
          inStock: true,
          minOrder: 1,
        },
        quantity: 1,
        selectedSpecs: {},
      },
    ],
    subtotal: 59.99,
    shipping: 0,
    tax: 4.80,
    discount: 5,
    total: 59.79,
    currency: 'USD',
    shippingAddress: {
      id: 'addr-2',
      name: 'John Doe',
      phone: '+1 234 567 8900',
      street: '456 Oak Avenue',
      city: 'Los Angeles',
      province: 'CA',
      district: 'Downtown',
      postalCode: '90001',
      country: 'United States',
      countryCode: 'US',
      isDefault: false,
    },
    paymentMethod: { id: 'apple', name: 'Apple Pay', icon: '🍎', enabled: true },
    createdAt: '2024-03-25T08:20:00Z',
    updatedAt: '2024-03-25T08:20:00Z',
  },
  {
    id: 'order-004',
    orderNumber: 'LV20240328004',
    status: 'pending',
    items: [
      {
        id: 'item-4a',
        product: {
          id: 'prod-008',
          slug: 'skincare-set-vitamin-c',
          name: 'Vitamin C Skincare Set - 5 Products',
          description: '',
          price: 69.99,
          currency: 'USD',
          images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200'],
          category: { id: 'beauty', slug: 'beauty-health', name: 'Beauty & Health', icon: '💄' },
          tags: ['skincare'],
          rating: 4.6,
          reviewCount: 5432,
          soldCount: 34500,
          inStock: true,
          minOrder: 1,
        },
        quantity: 1,
        selectedSpecs: {},
      },
      {
        id: 'item-4b',
        product: {
          id: 'prod-003',
          slug: 'womens-summer-dress',
          name: "Women's Summer Floral Maxi Dress",
          description: '',
          price: 45.99,
          currency: 'USD',
          images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=200'],
          category: { id: 'fashion', slug: 'fashion', name: 'Fashion', icon: '👗' },
          tags: ['summer'],
          rating: 4.5,
          reviewCount: 3241,
          soldCount: 23100,
          inStock: true,
          minOrder: 1,
        },
        quantity: 2,
        selectedSpecs: { Size: 'M' },
      },
    ],
    subtotal: 161.97,
    shipping: 9.99,
    tax: 12.96,
    discount: 0,
    total: 184.92,
    currency: 'USD',
    shippingAddress: {
      id: 'addr-1',
      name: 'John Doe',
      phone: '+1 234 567 8900',
      street: '123 Main Street, Apt 4B',
      city: 'New York',
      province: 'NY',
      district: 'Manhattan',
      postalCode: '10001',
      country: 'United States',
      countryCode: 'US',
      isDefault: true,
    },
    paymentMethod: { id: 'card', name: 'Credit Card', icon: '💳', enabled: true },
    createdAt: '2024-03-28T11:15:00Z',
    updatedAt: '2024-03-28T11:15:00Z',
  },
];

const statusConfig: Record<OrderStatus, { label: string; color: string; bgColor: string; icon: React.ReactNode }> = {
  pending: { label: 'Pending', color: 'text-yellow-700', bgColor: 'bg-yellow-50', icon: <Clock className="w-4 h-4" /> },
  paid: { label: 'Paid', color: 'text-blue-700', bgColor: 'bg-blue-50', icon: <Check className="w-4 h-4" /> },
  processing: { label: 'Processing', color: 'text-purple-700', bgColor: 'bg-purple-50', icon: <Package className="w-4 h-4" /> },
  shipped: { label: 'Shipped', color: 'text-indigo-700', bgColor: 'bg-indigo-50', icon: <Truck className="w-4 h-4" /> },
  delivered: { label: 'Delivered', color: 'text-green-700', bgColor: 'bg-green-50', icon: <Check className="w-4 h-4" /> },
  cancelled: { label: 'Cancelled', color: 'text-red-700', bgColor: 'bg-red-50', icon: <X className="w-4 h-4" /> },
  refunded: { label: 'Refunded', color: 'text-gray-700', bgColor: 'bg-gray-100', icon: <CreditCard className="w-4 h-4" /> },
};

const ORDER_FILTERS: { value: OrderStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Orders' },
  { value: 'pending', label: 'Pending' },
  { value: 'paid', label: 'Paid' },
  { value: 'processing', label: 'Processing' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

function OrderDetailModal({ order, onClose, locale }: { order: Order; onClose: () => void; locale: string }) {
  const status = statusConfig[order.status];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Order #{order.orderNumber}</h2>
            <p className="text-sm text-gray-500">Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          <div className="flex items-center justify-between">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${status.bgColor} ${status.color}`}>
              {status.icon}
              {status.label}
            </span>
            <span className="text-2xl font-bold text-orange-500">{formatPrice(order.total, order.currency)}</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Items ({order.items.length})</h3>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 bg-gray-50 rounded-xl p-3">
                  <Link href={`/${locale}/product/${item.product.slug}`} onClick={onClose} className="shrink-0">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden">
                      <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="80px" />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/${locale}/product/${item.product.slug}`} onClick={onClose} className="font-medium text-gray-800 hover:text-orange-500 line-clamp-2">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">
                      {item.quantity} x {formatPrice(item.product.price, item.product.currency)}
                    </p>
                    {Object.keys(item.selectedSpecs).length > 0 && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        {Object.entries(item.selectedSpecs).map(([k, v]) => `${k}: ${v}`).join(', ')}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-gray-900">{formatPrice(item.product.price * item.quantity, item.product.currency)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>{formatPrice(order.subtotal, order.currency)}</span></div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span className={order.shipping === 0 ? 'text-green-600' : ''}>{order.shipping === 0 ? 'FREE' : formatPrice(order.shipping, order.currency)}</span>
            </div>
            {order.discount > 0 && <div className="flex justify-between text-sm text-green-600"><span>Discount</span><span>-{formatPrice(order.discount, order.currency)}</span></div>}
            <div className="flex justify-between text-sm text-gray-600"><span>Tax</span><span>{formatPrice(order.tax, order.currency)}</span></div>
            <div className="flex justify-between font-bold text-gray-900 pt-2 border-t border-gray-200"><span>Total</span><span className="text-orange-500">{formatPrice(order.total, order.currency)}</span></div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2"><MapPin className="w-4 h-4 text-orange-500" />Shipping Address</h3>
            <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600">
              <p className="font-medium text-gray-900">{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.phone}</p>
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.province} {order.shippingAddress.postalCode}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2"><CreditCard className="w-4 h-4 text-orange-500" />Payment Method</h3>
            <div className="bg-gray-50 rounded-xl p-4 text-sm">
              <p className="font-medium text-gray-900"><span className="mr-2">{order.paymentMethod.icon}</span>{order.paymentMethod.name}</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Order Timeline</h3>
            <div className="space-y-4">
              {[
                { date: order.createdAt, label: 'Order Placed', icon: <FileText className="w-4 h-4" />, active: true },
                { date: order.updatedAt, label: order.status === 'pending' ? 'Awaiting Payment' : 'Payment Confirmed', icon: <CreditCard className="w-4 h-4" />, active: order.status !== 'pending' },
                { date: order.updatedAt, label: 'Processing', icon: <Package className="w-4 h-4" />, active: ['processing', 'shipped', 'delivered'].includes(order.status) },
                { date: order.updatedAt, label: 'Shipped', icon: <Truck className="w-4 h-4" />, active: ['shipped', 'delivered'].includes(order.status) },
                { date: order.updatedAt, label: 'Delivered', icon: <Check className="w-4 h-4" />, active: order.status === 'delivered' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.active ? 'bg-orange-100 text-orange-500' : 'bg-gray-100 text-gray-400'}`}>
                    {item.icon}
                  </div>
                  <div className="flex-1 pt-1">
                    <p className={`text-sm font-medium ${item.active ? 'text-gray-900' : 'text-gray-400'}`}>{item.label}</p>
                    {item.active && <p className="text-xs text-gray-500">{new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
          {order.status === 'delivered' && (
            <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-sm font-medium"><Star className="w-4 h-4 inline mr-1" />Write Review</button>
          )}
          {(order.status === 'shipped' || order.status === 'delivered') && (
            <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-sm font-medium"><Truck className="w-4 h-4 inline mr-1" />Track Package</button>
          )}
          <button className="px-4 py-2 border border-orange-500 text-orange-500 rounded-xl hover:bg-orange-50 text-sm font-medium ml-auto">Buy Again</button>
        </div>
      </div>
    </div>
  );
}

function AddressFormModal({ address, onSave, onClose }: { address?: Address; onSave: (addr: Address) => void; onClose: () => void }) {
  const [form, setForm] = useState<Partial<Address>>(
    address || { name: '', phone: '', street: '', city: '', province: '', district: '', postalCode: '', country: 'United States', countryCode: 'US' }
  );
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.street) return;
    onSave({
      id: address?.id || `addr-${Date.now()}`,
      name: form.name || '',
      phone: form.phone || '',
      street: form.street || '',
      city: form.city || '',
      province: form.province || '',
      district: form.district || '',
      postalCode: form.postalCode || '',
      country: form.country || 'United States',
      countryCode: form.countryCode || 'US',
      isDefault: address?.isDefault || false,
    });
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">{address ? 'Edit Address' : 'Add New Address'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-5 h-5 text-gray-500" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="John Doe" required />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
              <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="+1 234 567 8900" required />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
              <input type="text" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="123 Main Street, Apt 4B" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input type="text" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="New York" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State/Province</label>
              <input type="text" value={form.province} onChange={(e) => setForm({ ...form, province: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="NY" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ZIP/Postal Code</label>
              <input type="text" value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" placeholder="10001" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white">
                <option>United States</option>
                <option>Canada</option>
                <option>United Kingdom</option>
                <option>Australia</option>
                <option>Germany</option>
                <option>France</option>
                <option>China</option>
                <option>Japan</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 font-medium">Cancel</button>
            <button type="submit" className="flex-1 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium">{address ? 'Save Changes' : 'Add Address'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function UserAccountContent() {
  const t = useTranslations('Ecommerce.user');
  const locale = useLocale();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');
  const activeTab: TabType = ALL_TABS.includes(typeParam as TabType) ? (typeParam as TabType) : 'overview';
  const [mobileTabOpen, setMobileTabOpen] = useState(false);

  const { favorites, addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress, toggleFavorite } = useEcommerceStore();

  const [profile] = useState({ name: 'John Doe', email: 'john.doe@example.com', phone: '+1 234 567 8900', avatar: '' });
  const [notifications, setNotifications] = useState({ orderUpdates: true, promotions: true, newsletter: false });
  const [orderFilter, setOrderFilter] = useState<OrderStatus | 'all'>('all');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | undefined>();
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const tabs: { id: TabType; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: 'overview', label: t('overview') || 'Overview', icon: <User className="w-5 h-5" /> },
    { id: 'orders', label: t('myOrders'), icon: <Package className="w-5 h-5" />, count: mockOrders.length },
    { id: 'favorites', label: t('wishlist'), icon: <Heart className="w-5 h-5" />, count: favorites.length },
    { id: 'addresses', label: t('addresses'), icon: <MapPin className="w-5 h-5" />, count: addresses.length },
    { id: 'settings', label: t('settings'), icon: <Settings className="w-5 h-5" /> },
  ];

  const favoriteProducts = useMemo(() => products.filter((p) => favorites.includes(p.id)), [favorites]);
  const filteredOrders = useMemo(() => orderFilter === 'all' ? mockOrders : mockOrders.filter((o) => o.status === orderFilter), [orderFilter]);
  const stats = useMemo(() => ({
    totalOrders: mockOrders.length,
    pendingOrders: mockOrders.filter((o) => ['pending', 'paid', 'processing'].includes(o.status)).length,
    wishlistItems: favorites.length,
  }), [favorites.length]);

  const selectedOrder = expandedOrder ? mockOrders.find((o) => o.id === expandedOrder) || null : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <EcommerceHeader />
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="relative">
                  {avatarPreview || profile.avatar ? (
                    <div className="w-16 h-16 rounded-full overflow-hidden">
                      <Image src={avatarPreview || profile.avatar} alt={profile.name} width={64} height={64} className="object-cover" />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-linear-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                      {profile.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <label className="absolute bottom-0 right-0 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer border-2 border-white">
                    <Edit2 className="w-2.5 h-2.5 text-white" />
                    <input type="file" accept="image/*" onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) { const r = new FileReader(); r.onloadend = () => setAvatarPreview(r.result as string); r.readAsDataURL(file); }
                    }} className="hidden" />
                  </label>
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-800 truncate">{profile.name}</p>
                  <p className="text-sm text-gray-500 truncate">{profile.email}</p>
                </div>
              </div>
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <Link
                    key={tab.id}
                    href={`/${locale}/user?type=${tab.id}`}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                      activeTab === tab.id ? 'bg-orange-50 text-orange-500' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {tab.icon}
                    <span className="flex-1 text-left font-medium">{tab.label}</span>
                    {tab.count !== undefined && tab.count > 0 && (
                      <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full min-w-[20px] text-center">{tab.count}</span>
                    )}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">{t('signOut')}</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Mobile Tab Selector */}
            <div className="lg:hidden mb-6">
              <button onClick={() => setMobileTabOpen(!mobileTabOpen)} className="w-full flex items-center justify-between bg-white rounded-xl shadow-sm px-4 py-3">
                <div className="flex items-center gap-3">
                  {tabs.find((t) => t.id === activeTab)?.icon}
                  <span className="font-semibold text-gray-800">{tabs.find((t) => t.id === activeTab)?.label}</span>
                </div>
                {mobileTabOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
              </button>
              {mobileTabOpen && (
                <div className="mt-2 bg-white rounded-xl shadow-sm overflow-hidden">
                  {tabs.map((tab) => (
                    <Link
                      key={tab.id}
                      href={`/${locale}/user?type=${tab.id}`}
                      onClick={() => setMobileTabOpen(false)}
                      className={`w-full flex items-center gap-3 px-4 py-3 border-b border-gray-50 last:border-0 ${
                        activeTab === tab.id ? 'bg-orange-50 text-orange-500' : 'text-gray-600'
                      }`}
                    >
                      {tab.icon}
                      <span className="flex-1 text-left font-medium">{tab.label}</span>
                      {tab.count !== undefined && tab.count > 0 && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">{tab.count}</span>}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-800">{t('overview') || 'Account Overview'}</h1>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Orders', value: stats.totalOrders, icon: <Package className="w-6 h-6" />, color: 'from-orange-400 to-red-500' },
                    { label: 'Pending', value: stats.pendingOrders, icon: <Clock className="w-6 h-6" />, color: 'from-yellow-400 to-orange-500' },
                    { label: 'Wishlist', value: stats.wishlistItems, icon: <Heart className="w-6 h-6" />, color: 'from-red-400 to-pink-500' },
                    { label: 'Addresses', value: addresses.length, icon: <MapPin className="w-6 h-6" />, color: 'from-blue-400 to-indigo-500' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-2xl shadow-sm p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${stat.color} flex items-center justify-center text-white`}>{stat.icon}</div>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
                    <Link href={`/${locale}/user?type=orders`} className="text-sm text-orange-500 hover:text-orange-600 font-medium">View All</Link>
                  </div>
                  <div className="space-y-3">
                    {mockOrders.slice(0, 3).map((order) => {
                      const status = statusConfig[order.status];
                      return (
                        <div key={order.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                            <Image src={order.items[0].product.images[0]} alt={order.items[0].product.name} fill className="object-cover" sizes="48px" />
                            {order.items.length > 1 && <span className="absolute -bottom-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">+{order.items.length - 1}</span>}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 truncate">#{order.orderNumber}</p>
                            <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                          <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${status.bgColor} ${status.color}">{status.icon}{status.label}</span>
                          <span className="font-semibold text-gray-900">{formatPrice(order.total, order.currency)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { label: 'Browse Products', href: `/${locale}`, icon: <Package className="w-5 h-5" />, color: 'text-orange-500', bg: 'bg-orange-50' },
                    { label: 'My Wishlist', href: `/${locale}/user?type=favorites`, icon: <Heart className="w-5 h-5" />, color: 'text-red-500', bg: 'bg-red-50' },
                    { label: 'Cart Items', href: `/${locale}/cart`, icon: <CreditCard className="w-5 h-5" />, color: 'text-blue-500', bg: 'bg-blue-50' },
                  ].map((link, i) => (
                    <Link key={i} href={link.href} className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
                      <div className={`w-10 h-10 ${link.bg} rounded-xl flex items-center justify-center ${link.color}`}>{link.icon}</div>
                      <span className="font-medium text-gray-700">{link.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-gray-800">{t('myOrders')}</h1></div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {ORDER_FILTERS.map((filter) => {
                    const count = filter.value === 'all' ? mockOrders.length : mockOrders.filter((o) => o.status === filter.value).length;
                    return (
                      <button key={filter.value} onClick={() => setOrderFilter(filter.value)} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${orderFilter === filter.value ? 'bg-orange-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
                        {filter.label}{count > 0 && <span className="ml-1.5 opacity-70">({count})</span>}
                      </button>
                    );
                  })}
                </div>
                {filteredOrders.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">No orders found</h3>
                    <p className="text-gray-500 mb-6">Start shopping to see your orders here</p>
                    <Link href={`/${locale}`} className="inline-block px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium">Start Shopping</Link>
                  </div>
                ) : (
                  filteredOrders.map((order) => {
                    const status = statusConfig[order.status];
                    const isExpanded = expandedOrder === order.id;
                    return (
                      <div key={order.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                        <div className="p-4 md:p-6 cursor-pointer" onClick={() => setExpandedOrder(isExpanded ? null : order.id)}>
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                              <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 hidden md:block">
                                <Image src={order.items[0].product.images[0]} alt={order.items[0].product.name} fill className="object-cover" sizes="64px" />
                                {order.items.length > 1 && <span className="absolute -bottom-1 -right-1 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">+{order.items.length - 1}</span>}
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800">Order #{order.orderNumber}</p>
                                <p className="text-sm text-gray-500">{order.items.length} item{order.items.length > 1 ? 's' : ''} &bull; Placed {new Date(order.createdAt).toLocaleDateString()}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${status.bgColor} ${status.color}`}>{status.icon}{status.label}</span>
                              <span className="text-xl font-bold text-orange-500">{formatPrice(order.total, order.currency)}</span>
                              {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                            </div>
                          </div>
                        </div>
                        {isExpanded && (
                          <div className="px-4 md:px-6 pb-4 md:pb-6 border-t border-gray-100 pt-4 space-y-4">
                            <div className="flex gap-3 overflow-x-auto">
                              {order.items.slice(0, 4).map((item) => (
                                <Link key={item.id} href={`/${locale}/product/${item.product.slug}`} className="shrink-0">
                                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-100 hover:border-orange-300 transition-colors">
                                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="64px" />
                                  </div>
                                </Link>
                              ))}
                              {order.items.length > 4 && <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 text-sm font-medium shrink-0">+{order.items.length - 4}</div>}
                            </div>
                            <div className="flex flex-wrap gap-2 pt-2">
                              {order.status === 'delivered' && <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-sm font-medium"><Star className="w-4 h-4 inline mr-1" />Write Review</button>}
                              {(order.status === 'shipped' || order.status === 'delivered') && <button className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-sm font-medium"><Truck className="w-4 h-4 inline mr-1" />Track Package</button>}
                              <button onClick={() => setExpandedOrder(order.id)} className="px-4 py-2 border border-orange-500 text-orange-500 rounded-xl hover:bg-orange-50 text-sm font-medium">View Details</button>
                              <button className="px-4 py-2 text-gray-500 hover:text-gray-700 text-sm font-medium ml-auto">Buy Again</button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* Favorites Tab */}
            {activeTab === 'favorites' && (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold text-gray-800">{t('wishlist')}</h1>
                {favoriteProducts.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                    <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Your wishlist is empty</h3>
                    <p className="text-gray-500 mb-6">Save items you like by clicking the heart icon on products</p>
                    <Link href={`/${locale}`} className="inline-block px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium">Browse Products</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {favoriteProducts.map((product) => (
                      <div key={product.id} className="bg-white rounded-2xl shadow-sm overflow-hidden group">
                        <Link href={`/${locale}/product/${product.slug}`} className="block">
                          <div className="relative h-40 overflow-hidden">
                            <Image src={product.images[0]} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 768px) 50vw, 25vw" />
                            <button onClick={(e) => { e.preventDefault(); toggleFavorite(product.id); }} className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                              <Heart className="w-4 h-4 text-red-500 fill-current" />
                            </button>
                          </div>
                          <div className="p-3">
                            <p className="text-xs text-gray-500 mb-0.5 truncate">{product.category.name}</p>
                            <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2 min-h-10">{product.name}</h3>
                            <p className="text-base font-bold text-orange-500">{formatPrice(product.price, product.currency)}</p>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-bold text-gray-800">{t('addresses')}</h1>
                  <button onClick={() => { setEditingAddress(undefined); setShowAddressModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium text-sm">
                    <Plus className="w-4 h-4" />{t('addNewAddress') || 'Add New'}
                  </button>
                </div>
                {addresses.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
                    <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">No saved addresses</h3>
                    <p className="text-gray-500 mb-6">Add addresses for faster checkout</p>
                    <button onClick={() => { setEditingAddress(undefined); setShowAddressModal(true); }} className="inline-block px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium">Add New Address</button>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {addresses.map((addr) => (
                      <div key={addr.id} className={`bg-white rounded-2xl shadow-sm p-5 relative ${addr.isDefault ? 'ring-2 ring-orange-300' : ''}`}>
                        {addr.isDefault && <span className="absolute top-3 right-3 bg-orange-100 text-orange-600 text-xs font-medium px-2 py-1 rounded-full">Default</span>}
                        <div className="flex items-start gap-3 mb-3">
                          <MapPin className="w-5 h-5 text-orange-500 mt-0.5" />
                          <div>
                            <p className="font-semibold text-gray-800">{addr.name}</p>
                            <p className="text-sm text-gray-600">{addr.phone}</p>
                            <p className="text-sm text-gray-500 mt-1">{addr.street}<br />{addr.city}{addr.district ? `, ${addr.district}` : ''}, {addr.province} {addr.postalCode}<br />{addr.country}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {!addr.isDefault && <button onClick={() => setDefaultAddress(addr.id)} className="text-sm text-gray-500 hover:text-orange-500 font-medium">Set as Default</button>}
                          <button onClick={() => { setEditingAddress(addr); setShowAddressModal(true); }} className="flex items-center gap-1 text-sm text-gray-500 hover:text-orange-500 font-medium ml-auto"><Edit2 className="w-3.5 h-3.5" />Edit</button>
                          <button onClick={() => { if (confirm('Are you sure?')) deleteAddress(addr.id); }} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 font-medium"><Trash2 className="w-3.5 h-3.5" />Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h1 className="text-2xl font-bold text-gray-800">{t('settings')}</h1>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2"><User className="w-5 h-5 text-orange-500" />Profile Information</h2>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      {avatarPreview || profile.avatar ? (
                        <div className="w-20 h-20 rounded-full overflow-hidden"><Image src={avatarPreview || profile.avatar} alt={profile.name} width={80} height={80} className="object-cover" /></div>
                      ) : (
                        <div className="w-20 h-20 bg-linear-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">{profile.name.charAt(0).toUpperCase()}</div>
                      )}
                      <label className="absolute bottom-0 right-0 w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer border-3 border-white">
                        <Edit2 className="w-3 h-3 text-white" />
                        <input type="file" accept="image/*" onChange={(e) => { const file = e.target.files?.[0]; if (file) { const r = new FileReader(); r.onloadend = () => setAvatarPreview(r.result as string); r.readAsDataURL(file); } }} className="hidden" />
                      </label>
                    </div>
                    <div><p className="font-semibold text-gray-800">{profile.name}</p><p className="text-sm text-gray-500">{profile.email}</p></div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[{ label: 'Full Name', value: profile.name, type: 'text' }, { label: 'Email', value: profile.email, type: 'email' }, { label: 'Phone', value: profile.phone, type: 'tel' }].map((field) => (
                      <div key={field.label}>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
                        <input type={field.type} value={field.value} readOnly className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed" />
                      </div>
                    ))}
                    <div className="flex items-end"><button className="px-6 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 font-medium">Save Changes</button></div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2"><Globe className="w-5 h-5 text-orange-500" />{t('language')}</h2>
                  <div className="flex items-center gap-4">
                    <Select
                      value={locale}
                      options={[
                        { value: 'en', label: '🇺🇸  English' },
                        { value: 'zh', label: '🇨🇳  中文' },
                      ]}
                      onChange={(value) => {
                        const newPathname = window.location.pathname.replace(`/${locale}`, `/${value}`);
                        window.location.href = newPathname + window.location.search;
                      }}
                      className="w-48"
                    />
                    <span className="text-sm text-gray-500">{t('languageDesc')}</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2"><Lock className="w-5 h-5 text-orange-500" />Password</h2>
                  <button className="px-5 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 font-medium text-gray-700">Change Password</button>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2"><Bell className="w-5 h-5 text-orange-500" />Notifications</h2>
                  <div className="space-y-4">
                    {[
                      { key: 'orderUpdates', label: 'Order updates and shipping notifications', desc: 'Get notified about order status changes' },
                      { key: 'promotions', label: 'Promotions and special offers', desc: 'Receive deals, discounts and exclusive offers' },
                      { key: 'newsletter', label: 'Newsletter', desc: 'Weekly curated content and updates' },
                    ].map((item) => (
                      <label key={item.key} className="flex items-start gap-3 cursor-pointer group">
                        <div className="relative mt-0.5">
                          <input type="checkbox" checked={notifications[item.key as keyof typeof notifications]} onChange={(e) => setNotifications({ ...notifications, [item.key]: e.target.checked })} className="sr-only peer" />
                          <div className="w-10 h-6 bg-gray-200 peer-checked:bg-orange-500 rounded-full transition-colors" />
                          <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow peer-checked:translate-x-4 transition-transform" />
                        </div>
                        <div><p className="font-medium text-gray-800 group-hover:text-orange-500 transition-colors">{item.label}</p><p className="text-sm text-gray-500">{item.desc}</p></div>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">Account</h2>
                  <div className="space-y-3">
                    <button className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors text-left">
                      <span className="font-medium text-gray-700">Download Account Data</span><ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                    <button className="w-full flex items-center justify-between px-4 py-3 bg-red-50 rounded-xl hover:bg-red-100 transition-colors text-left">
                      <span className="font-medium text-red-600">Delete Account</span><ChevronRight className="w-5 h-5 text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {selectedOrder && <OrderDetailModal order={selectedOrder} onClose={() => setExpandedOrder(null)} locale={locale} />}
      {showAddressModal && <AddressFormModal address={editingAddress} onSave={(addr) => { if (editingAddress) { updateAddress(addr.id, addr); } else { addAddress(addr); } }} onClose={() => { setShowAddressModal(false); setEditingAddress(undefined); }} />}
    </div>
  );
}

export default function UserAccountPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-gray-500">Loading...</div></div>}>
      <UserAccountContent />
    </Suspense>
  );
}
