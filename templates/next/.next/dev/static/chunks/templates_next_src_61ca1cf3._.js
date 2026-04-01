(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/templates/next/src/lib/ecommerce/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * 海外电商核心数据类型
 * 参考阿里巴巴海外站功能模块
 */ // 商品分类
__turbopack_context__.s([
    "DEFAULT_CURRENCY",
    ()=>DEFAULT_CURRENCY,
    "calculateDiscount",
    ()=>calculateDiscount,
    "currencySymbols",
    ()=>currencySymbols,
    "formatPrice",
    ()=>formatPrice,
    "getCurrencySymbol",
    ()=>getCurrencySymbol
]);
const currencySymbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    CNY: '¥',
    JPY: '¥',
    AUD: 'A$',
    CAD: 'C$',
    INR: '₹',
    BRL: 'R$',
    RUB: '₽'
};
const DEFAULT_CURRENCY = 'USD';
function getCurrencySymbol(currency) {
    return currencySymbols[currency] || currency;
}
function formatPrice(price, currency = DEFAULT_CURRENCY) {
    const symbol = getCurrencySymbol(currency);
    return `${symbol}${price.toFixed(2)}`;
}
function calculateDiscount(originalPrice, currentPrice) {
    if (originalPrice <= 0) return 0;
    return Math.round((1 - currentPrice / originalPrice) * 100);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/lib/ecommerce/store.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useEcommerceStore",
    ()=>useEcommerceStore
]);
/**
 * 电商状态管理
 * 使用 Zustand 管理购物车、用户、订单等状态
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$11_$40$types$2b$react$40$19$2e$2$2e$14_react$40$19$2e$2$2e$3$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/zustand@5.0.11_@types+react@19.2.14_react@19.2.3/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$11_$40$types$2b$react$40$19$2e$2$2e$14_react$40$19$2e$2$2e$3$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/zustand@5.0.11_@types+react@19.2.14_react@19.2.3/node_modules/zustand/esm/middleware.mjs [app-client] (ecmascript)");
;
;
// 优惠券数据
const AVAILABLE_COUPONS = {
    SAVE10: {
        code: 'SAVE10',
        discountType: 'percentage',
        discountValue: 10,
        minPurchase: 30,
        description: '10% off your order'
    },
    WELCOME20: {
        code: 'WELCOME20',
        discountType: 'fixed',
        discountValue: 20,
        minPurchase: 100,
        description: '$20 off orders over $100'
    },
    FREESHIP: {
        code: 'FREESHIP',
        discountType: 'fixed',
        discountValue: 9.99,
        minPurchase: 0,
        description: 'Free standard shipping'
    }
};
const useEcommerceStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$11_$40$types$2b$react$40$19$2e$2$2e$14_react$40$19$2e$2$2e$3$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])()((0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$11_$40$types$2b$react$40$19$2e$2$2e$14_react$40$19$2e$2$2e$3$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        // 购物车
        cart: [],
        addToCart: (product, quantity, specs)=>{
            const { cart } = get();
            const existingIndex = cart.findIndex((item)=>item.product.id === product.id && JSON.stringify(item.selectedSpecs) === JSON.stringify(specs));
            if (existingIndex >= 0) {
                const newCart = [
                    ...cart
                ];
                newCart[existingIndex].quantity += quantity;
                newCart[existingIndex].selected = true;
                set({
                    cart: newCart
                });
            } else {
                set({
                    cart: [
                        ...cart,
                        {
                            id: `${product.id}-${Date.now()}`,
                            product,
                            quantity,
                            selectedSpecs: specs,
                            selected: true
                        }
                    ]
                });
            }
        },
        removeFromCart: (itemId)=>{
            set({
                cart: get().cart.filter((item)=>item.id !== itemId)
            });
        },
        updateCartQuantity: (itemId, quantity)=>{
            if (quantity <= 0) {
                get().removeFromCart(itemId);
                return;
            }
            set({
                cart: get().cart.map((item)=>item.id === itemId ? {
                        ...item,
                        quantity
                    } : item)
            });
        },
        clearCart: ()=>set({
                cart: []
            }),
        toggleCartItemSelection: (itemId)=>{
            set({
                cart: get().cart.map((item)=>item.id === itemId ? {
                        ...item,
                        selected: !item.selected
                    } : item)
            });
        },
        selectAllCartItems: (selected)=>{
            set({
                cart: get().cart.map((item)=>({
                        ...item,
                        selected
                    }))
            });
        },
        getCartTotal: ()=>{
            return get().cart.reduce((total, item)=>total + item.product.price * item.quantity, 0);
        },
        getCartItemCount: ()=>{
            return get().cart.reduce((count, item)=>count + item.quantity, 0);
        },
        getSelectedCartTotal: ()=>{
            return get().cart.filter((item)=>item.selected).reduce((total, item)=>total + item.product.price * item.quantity, 0);
        },
        getSelectedCartItemCount: ()=>{
            return get().cart.filter((item)=>item.selected).reduce((count, item)=>count + item.quantity, 0);
        },
        // 优惠券
        couponCode: null,
        appliedCoupon: null,
        setCouponCode: (code)=>set({
                couponCode: code
            }),
        applyCoupon: (code)=>{
            const upperCode = code.toUpperCase();
            const coupon = AVAILABLE_COUPONS[upperCode];
            if (!coupon) {
                return {
                    success: false,
                    message: 'Invalid coupon code'
                };
            }
            const subtotal = get().getSelectedCartTotal();
            if (coupon.minPurchase && subtotal < coupon.minPurchase) {
                return {
                    success: false,
                    message: `Minimum purchase of $${coupon.minPurchase} required for this coupon`
                };
            }
            set({
                couponCode: upperCode,
                appliedCoupon: coupon
            });
            return {
                success: true,
                message: coupon.description
            };
        },
        removeCoupon: ()=>{
            set({
                couponCode: null,
                appliedCoupon: null
            });
        },
        // 收藏
        favorites: [],
        toggleFavorite: (productId)=>{
            const { favorites } = get();
            if (favorites.includes(productId)) {
                set({
                    favorites: favorites.filter((id)=>id !== productId)
                });
            } else {
                set({
                    favorites: [
                        ...favorites,
                        productId
                    ]
                });
            }
        },
        isFavorite: (productId)=>{
            return get().favorites.includes(productId);
        },
        // 最近浏览
        recentlyViewed: [],
        addToRecentlyViewed: (productId)=>{
            const { recentlyViewed } = get();
            const filtered = recentlyViewed.filter((id)=>id !== productId);
            set({
                recentlyViewed: [
                    productId,
                    ...filtered
                ].slice(0, 20)
            });
        },
        // 收货地址
        addresses: [],
        addAddress: (address)=>{
            const { addresses } = get();
            set({
                addresses: [
                    ...addresses,
                    {
                        ...address,
                        isDefault: addresses.length === 0
                    }
                ]
            });
        },
        updateAddress: (id, updates)=>{
            set({
                addresses: get().addresses.map((addr)=>addr.id === id ? {
                        ...addr,
                        ...updates
                    } : addr)
            });
        },
        deleteAddress: (id)=>{
            const { addresses } = get();
            const filtered = addresses.filter((addr)=>addr.id !== id);
            set({
                addresses: filtered.length > 0 && addresses.find((a)=>a.id === id)?.isDefault ? [
                    {
                        ...filtered[0],
                        isDefault: true
                    }
                ] : filtered
            });
        },
        setDefaultAddress: (id)=>{
            set({
                addresses: get().addresses.map((addr)=>({
                        ...addr,
                        isDefault: addr.id === id
                    }))
            });
        },
        // 货币偏好
        preferredCurrency: 'USD',
        setPreferredCurrency: (currency)=>set({
                preferredCurrency: currency
            })
    }), {
    name: 'ecommerce-storage'
}));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/lib/ecommerce/data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * 电商 Mock 数据
 * 模拟阿里巴巴海外站的商品和分类数据
 */ __turbopack_context__.s([
    "categories",
    ()=>categories,
    "getHotProducts",
    ()=>getHotProducts,
    "getNewProducts",
    ()=>getNewProducts,
    "getProductById",
    ()=>getProductById,
    "getProductBySlug",
    ()=>getProductBySlug,
    "getProductsByCategory",
    ()=>getProductsByCategory,
    "getRecommendedProducts",
    ()=>getRecommendedProducts,
    "homeBanners",
    ()=>homeBanners,
    "products",
    ()=>products,
    "promotions",
    ()=>promotions,
    "searchProducts",
    ()=>searchProducts
]);
const categories = [
    {
        id: 'electronics',
        slug: 'electronics',
        name: 'Consumer Electronics',
        icon: '📱',
        children: [
            {
                id: 'phones',
                slug: 'phones',
                name: 'Mobile Phones',
                icon: '📱'
            },
            {
                id: 'tablets',
                slug: 'tablets',
                name: 'Tablets',
                icon: '📟'
            },
            {
                id: 'laptops',
                slug: 'laptops',
                name: 'Laptops',
                icon: '💻'
            },
            {
                id: 'wearables',
                slug: 'wearables',
                name: 'Wearables',
                icon: '⌚'
            },
            {
                id: 'accessories',
                slug: 'phone-accessories',
                name: 'Accessories',
                icon: '🔌'
            }
        ]
    },
    {
        id: 'fashion',
        slug: 'fashion',
        name: 'Fashion',
        icon: '👗',
        children: [
            {
                id: 'womens',
                slug: 'womens-clothing',
                name: "Women's Clothing",
                icon: '👗'
            },
            {
                id: 'mens',
                slug: 'mens-clothing',
                name: "Men's Clothing",
                icon: '👔'
            },
            {
                id: 'shoes',
                slug: 'shoes',
                name: 'Shoes',
                icon: '👟'
            },
            {
                id: 'bags',
                slug: 'bags',
                name: 'Bags & Luggage',
                icon: '👜'
            },
            {
                id: 'jewelry',
                slug: 'jewelry',
                name: 'Jewelry',
                icon: '💍'
            }
        ]
    },
    {
        id: 'home',
        slug: 'home-garden',
        name: 'Home & Garden',
        icon: '🏠',
        children: [
            {
                id: 'furniture',
                slug: 'furniture',
                name: 'Furniture',
                icon: '🪑'
            },
            {
                id: 'kitchen',
                slug: 'kitchen',
                name: 'Kitchen',
                icon: '🍳'
            },
            {
                id: 'decor',
                slug: 'home-decor',
                name: 'Home Decor',
                icon: '🖼️'
            },
            {
                id: 'garden',
                slug: 'garden',
                name: 'Garden',
                icon: '🌿'
            }
        ]
    },
    {
        id: 'sports',
        slug: 'sports-outdoors',
        name: 'Sports & Outdoors',
        icon: '⚽',
        children: [
            {
                id: 'fitness',
                slug: 'fitness',
                name: 'Fitness',
                icon: '🏋️'
            },
            {
                id: 'camping',
                slug: 'camping',
                name: 'Camping',
                icon: '⛺'
            },
            {
                id: 'cycling',
                slug: 'cycling',
                name: 'Cycling',
                icon: '🚴'
            }
        ]
    },
    {
        id: 'beauty',
        slug: 'beauty-health',
        name: 'Beauty & Health',
        icon: '💄',
        children: [
            {
                id: 'makeup',
                slug: 'makeup',
                name: 'Makeup',
                icon: '💄'
            },
            {
                id: 'skincare',
                slug: 'skincare',
                name: 'Skincare',
                icon: '🧴'
            },
            {
                id: 'haircare',
                slug: 'haircare',
                name: 'Hair Care',
                icon: '💇'
            }
        ]
    },
    {
        id: 'toys',
        slug: 'toys-kids',
        name: 'Toys & Kids',
        icon: '🧸',
        children: [
            {
                id: 'kids-clothing',
                slug: 'kids-clothing',
                name: 'Kids Clothing',
                icon: '👶'
            },
            {
                id: 'toys-games',
                slug: 'toys-games',
                name: 'Toys & Games',
                icon: '🎮'
            }
        ]
    },
    {
        id: 'automotive',
        slug: 'automotive',
        name: 'Automotive',
        icon: '🚗'
    },
    {
        id: 'industrial',
        slug: 'industrial',
        name: 'Industrial',
        icon: '🏭'
    }
];
// 供应商数据
const suppliers = [
    {
        id: 'sup-001',
        name: 'TechMart Global',
        avatar: '/suppliers/techmart.jpg',
        verified: true,
        rating: 4.8,
        responseRate: 98,
        transactionVolume: '$1M+'
    },
    {
        id: 'sup-002',
        name: 'Fashion Hub Co.',
        avatar: '/suppliers/fashionhub.jpg',
        verified: true,
        rating: 4.6,
        responseRate: 95,
        transactionVolume: '$500K+'
    },
    {
        id: 'sup-003',
        name: 'HomeStyle Direct',
        avatar: '/suppliers/homestyle.jpg',
        verified: false,
        rating: 4.5,
        responseRate: 90,
        transactionVolume: '$200K+'
    }
];
const products = [
    {
        id: 'prod-001',
        slug: 'wireless-bluetooth-earbuds-pro',
        name: 'Wireless Bluetooth Earbuds Pro with Active Noise Cancellation',
        description: 'High-quality wireless earbuds with 40-hour battery life, ANC, transparency mode, and premium sound quality. Perfect for music lovers and professionals.',
        price: 79.99,
        originalPrice: 129.99,
        currency: 'USD',
        images: [
            'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
            'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800',
            'https://images.unsplash.com/photo-1598331668826-20cecc596b86?w=800'
        ],
        category: categories[0],
        tags: [
            'bestseller',
            'wireless',
            'noise-cancelling'
        ],
        rating: 4.7,
        reviewCount: 12543,
        soldCount: 89500,
        inStock: true,
        minOrder: 2,
        supplier: suppliers[0],
        specifications: [
            {
                name: 'Color',
                options: [
                    {
                        value: 'black',
                        label: 'Matte Black',
                        inStock: true
                    },
                    {
                        value: 'white',
                        label: 'Pearl White',
                        inStock: true
                    },
                    {
                        value: 'blue',
                        label: 'Ocean Blue',
                        inStock: true
                    }
                ]
            },
            {
                name: 'Storage',
                options: [
                    {
                        value: '32gb',
                        label: '32GB',
                        priceAdjustment: 0,
                        inStock: true
                    },
                    {
                        value: '64gb',
                        label: '64GB',
                        priceAdjustment: 20,
                        inStock: true
                    },
                    {
                        value: '128gb',
                        label: '128GB',
                        priceAdjustment: 40,
                        inStock: false
                    }
                ]
            }
        ]
    },
    {
        id: 'prod-002',
        slug: 'smart-watch-series-5',
        name: 'Smart Watch Series 5 - GPS & Cellular',
        description: 'Advanced smartwatch with health monitoring, GPS tracking, cellular connectivity, and water resistance up to 50 meters.',
        price: 299.99,
        originalPrice: 399.99,
        currency: 'USD',
        images: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
            'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800'
        ],
        category: categories[0],
        tags: [
            'smart',
            'health',
            'gps'
        ],
        rating: 4.9,
        reviewCount: 8721,
        soldCount: 45600,
        inStock: true,
        minOrder: 1,
        supplier: suppliers[0]
    },
    {
        id: 'prod-003',
        slug: 'womens-summer-dress',
        name: "Women's Summer Floral Maxi Dress",
        description: 'Elegant floral maxi dress perfect for summer occasions. Made from breathable, lightweight fabric with a flattering silhouette.',
        price: 45.99,
        originalPrice: 69.99,
        currency: 'USD',
        images: [
            'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800',
            'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800'
        ],
        category: categories[1].children[0],
        tags: [
            'summer',
            'floral',
            'casual'
        ],
        rating: 4.5,
        reviewCount: 3241,
        soldCount: 23100,
        inStock: true,
        minOrder: 1,
        supplier: suppliers[1]
    },
    {
        id: 'prod-004',
        slug: 'minimalist-desk-lamp',
        name: 'Minimalist LED Desk Lamp with Wireless Charging',
        description: 'Modern desk lamp with adjustable brightness, wireless phone charging base, and sleek minimalist design. Perfect for home office.',
        price: 59.99,
        originalPrice: 89.99,
        currency: 'USD',
        images: [
            'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
            'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800'
        ],
        category: categories[2],
        tags: [
            'office',
            'led',
            'wireless-charging'
        ],
        rating: 4.6,
        reviewCount: 4521,
        soldCount: 18900,
        inStock: true,
        minOrder: 1,
        supplier: suppliers[2]
    },
    {
        id: 'prod-005',
        slug: 'portable-blender-usb',
        name: 'Portable Blender USB Rechargeable 380ml',
        description: 'Compact and powerful portable blender perfect for smoothies, protein shakes, and baby food. BPA-free, dishwasher safe.',
        price: 29.99,
        originalPrice: 39.99,
        currency: 'USD',
        images: [
            'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=800',
            'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=800'
        ],
        category: categories[2].children[1],
        tags: [
            'kitchen',
            'portable',
            'eco-friendly'
        ],
        rating: 4.4,
        reviewCount: 9876,
        soldCount: 56700,
        inStock: true,
        minOrder: 5,
        supplier: suppliers[2]
    },
    {
        id: 'prod-006',
        slug: 'yoga-mat-premium',
        name: 'Premium Non-Slip Yoga Mat 6mm',
        description: 'High-quality yoga mat with excellent grip, cushioning, and durability. Eco-friendly TPE material. Perfect for yoga, pilates, and floor exercises.',
        price: 34.99,
        originalPrice: 49.99,
        currency: 'USD',
        images: [
            'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800'
        ],
        category: categories[3],
        tags: [
            'yoga',
            'fitness',
            'eco-friendly'
        ],
        rating: 4.8,
        reviewCount: 15632,
        soldCount: 78900,
        inStock: true,
        minOrder: 10,
        supplier: suppliers[2]
    },
    {
        id: 'prod-007',
        slug: 'gaming-laptop-15',
        name: 'Pro Gaming Laptop 15.6" RTX 4070',
        description: 'High-performance gaming laptop with RTX 4070, 16GB RAM, 1TB SSD, 144Hz display. Perfect for gaming and content creation.',
        price: 1299.99,
        originalPrice: 1599.99,
        currency: 'USD',
        images: [
            'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800',
            'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800'
        ],
        category: categories[0].children[2],
        tags: [
            'gaming',
            'laptop',
            'rtx'
        ],
        rating: 4.7,
        reviewCount: 2341,
        soldCount: 8900,
        inStock: true,
        minOrder: 1,
        supplier: suppliers[0]
    },
    {
        id: 'prod-008',
        slug: 'skincare-set-vitamin-c',
        name: 'Vitamin C Skincare Set - 5 Products',
        description: 'Complete vitamin C skincare routine including cleanser, toner, serum, moisturizer, and eye cream. Brightening and anti-aging formula.',
        price: 69.99,
        originalPrice: 99.99,
        currency: 'USD',
        images: [
            'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800'
        ],
        category: categories[4].children[1],
        tags: [
            'skincare',
            'vitamin-c',
            'anti-aging'
        ],
        rating: 4.6,
        reviewCount: 5432,
        soldCount: 34500,
        inStock: true,
        minOrder: 3,
        supplier: suppliers[1]
    }
];
const homeBanners = [
    {
        id: 'banner-001',
        image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1920',
        mobileImage: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600',
        link: '/product',
        title: 'Summer Sale Up to 50% OFF',
        subtitle: 'Discover amazing deals on electronics, fashion, and home goods'
    },
    {
        id: 'banner-002',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920',
        mobileImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
        link: '/category/fashion',
        title: 'New Season Fashion',
        subtitle: 'Fresh styles for the modern shopper'
    },
    {
        id: 'banner-003',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920',
        mobileImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600',
        link: '/product/prod-001',
        title: 'Tech Deals',
        subtitle: 'Premium electronics at unbeatable prices'
    }
];
const promotions = [
    {
        id: 'promo-001',
        type: 'flash_sale',
        title: 'Flash Sale',
        description: 'Limited time offers on selected items',
        discount: 30,
        startTime: '2024-01-01T00:00:00Z',
        endTime: '2024-12-31T23:59:59Z'
    },
    {
        id: 'promo-002',
        type: 'new_user',
        title: 'New User Coupon',
        description: 'Get $10 off your first order',
        discount: 10,
        minPurchase: 50,
        startTime: '2024-01-01T00:00:00Z',
        endTime: '2024-12-31T23:59:59Z'
    }
];
function getProductsByCategory(categorySlug) {
    return products.filter((p)=>p.category.slug === categorySlug);
}
function getProductById(id) {
    return products.find((p)=>p.id === id);
}
function getProductBySlug(slug) {
    return products.find((p)=>p.slug === slug);
}
function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return products.filter((p)=>p.name.toLowerCase().includes(lowerQuery) || p.description.toLowerCase().includes(lowerQuery) || p.tags.some((tag)=>tag.toLowerCase().includes(lowerQuery)));
}
function getHotProducts(limit = 8) {
    return [
        ...products
    ].sort((a, b)=>b.soldCount - a.soldCount).slice(0, limit);
}
function getRecommendedProducts(limit = 8) {
    return [
        ...products
    ].sort((a, b)=>b.rating - a.rating).slice(0, limit);
}
function getNewProducts(limit = 8) {
    return products.slice(0, limit);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/lib/ecommerce/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
/**
 * 电商模块入口文件
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/data.ts [app-client] (ecmascript)");
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/CartDrawer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartDrawer",
    ()=>CartDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$styled$2d$jsx$40$5$2e$1$2e$6_$40$babel$2b$core$40$7$2e$29$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/styled-jsx@5.1.6_@babel+core@7.29.0_react@19.2.3/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/use-intl@4.8.3_react@19.2.3/node_modules/use-intl/dist/esm/development/react.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next-intl@4.8.3_next@16.1.6_37ed9ee632065aec1187a1981ea3a294/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/truck.js [app-client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/types.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
function CartDrawer(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(38);
    if ($[0] !== "198094558787769279f6bd78435bb96b2a81cb845b4b43e5e3b488cb08fdb06b") {
        for(let $i = 0; $i < 38; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "198094558787769279f6bd78435bb96b2a81cb845b4b43e5e3b488cb08fdb06b";
    }
    const { isOpen, onClose } = t0;
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("Ecommerce.drawer");
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    const drawerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { cart, updateCartQuantity, removeFromCart, getCartTotal, getCartItemCount } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"])();
    const subtotal = getCartTotal();
    const shipping = subtotal >= 50 ? 0 : 9.99;
    const total = subtotal + shipping;
    const itemCount = getCartItemCount();
    let t1;
    let t2;
    if ($[1] !== isOpen || $[2] !== onClose) {
        t1 = ({
            "CartDrawer[useEffect()]": ()=>{
                const handleEsc = {
                    "CartDrawer[useEffect() > handleEsc]": (e)=>{
                        if (e.key === "Escape") {
                            onClose();
                        }
                    }
                }["CartDrawer[useEffect() > handleEsc]"];
                if (isOpen) {
                    document.addEventListener("keydown", handleEsc);
                    document.body.style.overflow = "hidden";
                }
                return ()=>{
                    document.removeEventListener("keydown", handleEsc);
                    document.body.style.overflow = "";
                };
            }
        })["CartDrawer[useEffect()]"];
        t2 = [
            isOpen,
            onClose
        ];
        $[1] = isOpen;
        $[2] = onClose;
        $[3] = t1;
        $[4] = t2;
    } else {
        t1 = $[3];
        t2 = $[4];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    if (!isOpen) {
        return null;
    }
    let t3;
    if ($[5] !== onClose) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 bg-black/50 z-50 transition-opacity animate-fadeIn",
            onClick: onClose,
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 78,
            columnNumber: 10
        }, this);
        $[5] = onClose;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const t4 = "fixed inset-y-0 right-0 z-50 flex flex-col bg-white shadow-2xl\r\n                   w-full max-w-md animate-slideInRight\r\n                   hidden-scrollbar";
    const t5 = "dialog";
    const t6 = "true";
    let t7;
    if ($[7] !== t) {
        t7 = t("title");
        $[7] = t;
        $[8] = t7;
    } else {
        t7 = $[8];
    }
    let t8;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
            className: "w-5 h-5 sm:w-6 sm:h-6 text-orange-500"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 97,
            columnNumber: 10
        }, this);
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    let t9;
    if ($[10] !== itemCount) {
        t9 = itemCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white text-[10px] sm:text-xs rounded-full flex items-center justify-center font-medium",
            children: itemCount > 99 ? "99+" : itemCount
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 104,
            columnNumber: 27
        }, this);
        $[10] = itemCount;
        $[11] = t9;
    } else {
        t9 = $[11];
    }
    let t10;
    if ($[12] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative",
            children: [
                t8,
                t9
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 112,
            columnNumber: 11
        }, this);
        $[12] = t9;
        $[13] = t10;
    } else {
        t10 = $[13];
    }
    let t11;
    if ($[14] !== t) {
        t11 = t("title");
        $[14] = t;
        $[15] = t11;
    } else {
        t11 = $[15];
    }
    let t12;
    if ($[16] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-base sm:text-lg font-bold text-gray-900",
            children: t11
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 128,
            columnNumber: 11
        }, this);
        $[16] = t11;
        $[17] = t12;
    } else {
        t12 = $[17];
    }
    let t13;
    if ($[18] !== itemCount) {
        t13 = itemCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs sm:text-sm text-gray-500",
            children: [
                "(",
                itemCount,
                " ",
                itemCount === 1 ? "item" : "items",
                ")"
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 136,
            columnNumber: 28
        }, this);
        $[18] = itemCount;
        $[19] = t13;
    } else {
        t13 = $[19];
    }
    let t14;
    if ($[20] !== t10 || $[21] !== t12 || $[22] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 sm:gap-3",
            children: [
                t10,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 144,
            columnNumber: 11
        }, this);
        $[20] = t10;
        $[21] = t12;
        $[22] = t13;
        $[23] = t14;
    } else {
        t14 = $[23];
    }
    let t15;
    if ($[24] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "w-5 h-5 sm:w-6 sm:h-6 text-gray-500"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 154,
            columnNumber: 11
        }, this);
        $[24] = t15;
    } else {
        t15 = $[24];
    }
    let t16;
    if ($[25] !== onClose) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClose,
            className: "p-2 hover:bg-gray-100 rounded-full transition-colors",
            "aria-label": "Close cart",
            children: t15
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 161,
            columnNumber: 11
        }, this);
        $[25] = onClose;
        $[26] = t16;
    } else {
        t16 = $[26];
    }
    let t17;
    if ($[27] !== t14 || $[28] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-100 bg-white",
            children: [
                t14,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 169,
            columnNumber: 11
        }, this);
        $[27] = t14;
        $[28] = t16;
        $[29] = t17;
    } else {
        t17 = $[29];
    }
    const t18 = cart.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 flex flex-col items-center justify-center px-6 sm:px-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-24 h-24 sm:w-28 sm:h-28 bg-orange-50 rounded-full flex items-center justify-center mb-4 sm:mb-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                    className: "w-12 h-12 sm:w-14 sm:h-14 text-orange-300"
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                    lineNumber: 176,
                    columnNumber: 229
                }, this)
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                lineNumber: 176,
                columnNumber: 114
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-lg sm:text-xl font-semibold text-gray-800 mb-2",
                children: t("empty")
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                lineNumber: 176,
                columnNumber: 304
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm sm:text-base text-gray-500 text-center mb-6 sm:mb-8 max-w-xs",
                children: t("emptyDesc")
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                lineNumber: 176,
                columnNumber: 389
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: `/${locale}`,
                onClick: onClose,
                className: "px-6 sm:px-8 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors",
                children: t("continueShopping")
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                lineNumber: 176,
                columnNumber: 493
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
        lineNumber: 176,
        columnNumber: 35
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-3 sm:space-y-4",
                children: cart.map({
                    "CartDrawer[cart.map()]": (item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-3 sm:gap-4 bg-gray-50 rounded-xl p-3 sm:p-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/${locale}/product/${item.product.slug}`,
                                    onClick: onClose,
                                    className: "relative shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-white shadow-sm",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                src: item.product.images[0],
                                                alt: item.product.name,
                                                fill: true,
                                                className: "object-cover",
                                                sizes: "80px"
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                lineNumber: 177,
                                                columnNumber: 319
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                            lineNumber: 177,
                                            columnNumber: 230
                                        }, this),
                                        item.quantity > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-gray-800 text-white text-[10px] sm:text-xs rounded-full flex items-center justify-center font-medium",
                                            children: item.quantity
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                            lineNumber: 177,
                                            columnNumber: 459
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                    lineNumber: 177,
                                    columnNumber: 127
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/${locale}/product/${item.product.slug}`,
                                            onClick: onClose,
                                            className: "text-sm sm:text-base font-medium text-gray-800 line-clamp-2 hover:text-orange-500 transition-colors block",
                                            children: item.product.name
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                            lineNumber: 177,
                                            columnNumber: 690
                                        }, this),
                                        Object.keys(item.selectedSpecs).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs text-gray-400 mt-1 truncate",
                                            children: Object.entries(item.selectedSpecs).map(_CartDrawerCartMapAnonymous).join(", ")
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                            lineNumber: 177,
                                            columnNumber: 954
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between mt-2 sm:mt-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm sm:text-base font-bold text-orange-500",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(item.product.price, item.product.currency)
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                    lineNumber: 177,
                                                    columnNumber: 1154
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2 sm:gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center border border-gray-200 rounded-lg bg-white shadow-sm",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: {
                                                                        "CartDrawer[cart.map() > <button>.onClick]": ()=>updateCartQuantity(item.id, Math.max(1, item.quantity - 1))
                                                                    }["CartDrawer[cart.map() > <button>.onClick]"],
                                                                    className: "p-1.5 sm:p-2 hover:bg-gray-100 rounded-l-lg transition-colors",
                                                                    disabled: item.quantity <= 1,
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                                                        className: "w-3 h-3 sm:w-4 sm:h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                                        lineNumber: 179,
                                                                        columnNumber: 171
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                                    lineNumber: 177,
                                                                    columnNumber: 1420
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "w-6 sm:w-8 text-center text-xs sm:text-sm font-medium",
                                                                    children: item.quantity
                                                                }, void 0, false, {
                                                                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                                    lineNumber: 179,
                                                                    columnNumber: 223
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: {
                                                                        "CartDrawer[cart.map() > <button>.onClick]": ()=>updateCartQuantity(item.id, item.quantity + 1)
                                                                    }["CartDrawer[cart.map() > <button>.onClick]"],
                                                                    className: "p-1.5 sm:p-2 hover:bg-gray-100 rounded-r-lg transition-colors",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                        className: "w-3 h-3 sm:w-4 sm:h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                                        lineNumber: 181,
                                                                        columnNumber: 141
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                                    lineNumber: 179,
                                                                    columnNumber: 317
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                            lineNumber: 177,
                                                            columnNumber: 1332
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: {
                                                                "CartDrawer[cart.map() > <button>.onClick]": ()=>removeFromCart(item.id)
                                                            }["CartDrawer[cart.map() > <button>.onClick]"],
                                                            className: "p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                className: "w-4 h-4 sm:w-5 sm:h-5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                                lineNumber: 183,
                                                                columnNumber: 168
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                            lineNumber: 181,
                                                            columnNumber: 198
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                                    lineNumber: 177,
                                                    columnNumber: 1282
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                            lineNumber: 177,
                                            columnNumber: 1090
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                    lineNumber: 177,
                                    columnNumber: 658
                                }, this)
                            ]
                        }, item.id, true, {
                            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                            lineNumber: 177,
                            columnNumber: 43
                        }, this)
                }["CartDrawer[cart.map()]"])
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                lineNumber: 176,
                columnNumber: 696
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-gray-100 px-4 sm:px-6 py-4 sm:py-5 space-y-4 bg-white",
                children: [
                    shipping > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-linear-to-r from-orange-50 to-yellow-50 rounded-xl p-3 sm:p-4 border border-orange-100",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"], {
                                        className: "w-4 h-4 sm:w-5 sm:h-5 text-orange-500 shrink-0"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 184,
                                        columnNumber: 299
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs sm:text-sm font-medium text-gray-700",
                                        children: t("addMoreForFree", {
                                            amount: (50 - subtotal).toFixed(2)
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 184,
                                        columnNumber: 367
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                lineNumber: 184,
                                columnNumber: 253
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-full bg-gray-200 rounded-full h-2 sm:h-2.5 overflow-hidden",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-linear-to-r from-orange-400 to-orange-500 h-full rounded-full transition-all duration-500",
                                    style: {
                                        width: `${Math.min(subtotal / 50 * 100, 100)}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                    lineNumber: 186,
                                    columnNumber: 107
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                lineNumber: 186,
                                columnNumber: 29
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                        lineNumber: 184,
                        columnNumber: 146
                    }, this),
                    shipping === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-green-50 rounded-xl p-3 sm:p-4 border border-green-100 flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-white text-xs font-bold",
                                    children: "✓"
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                    lineNumber: 188,
                                    columnNumber: 245
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                lineNumber: 188,
                                columnNumber: 147
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs sm:text-sm font-medium text-green-700",
                                children: t("freeShippingEarned")
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                lineNumber: 188,
                                columnNumber: 306
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                        lineNumber: 188,
                        columnNumber: 48
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2 sm:space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-sm text-gray-600",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Subtotal"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 188,
                                        columnNumber: 509
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(subtotal, "USD")
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 188,
                                        columnNumber: 530
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                lineNumber: 188,
                                columnNumber: 449
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-sm text-gray-600",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Shipping"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 188,
                                        columnNumber: 639
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: shipping === 0 ? "text-green-600 font-semibold" : "",
                                        children: shipping === 0 ? "Free" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(shipping, "USD")
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 188,
                                        columnNumber: 660
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                lineNumber: 188,
                                columnNumber: 579
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between text-base sm:text-lg font-bold pt-3 border-t border-gray-100",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Total"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 188,
                                        columnNumber: 899
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-orange-500",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(total, "USD")
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 188,
                                        columnNumber: 917
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                lineNumber: 188,
                                columnNumber: 800
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                        lineNumber: 188,
                        columnNumber: 409
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2 sm:space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: `/${locale}/checkout`,
                                onClick: onClose,
                                className: "flex items-center justify-center gap-2 w-full py-3 sm:py-4 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Checkout"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 188,
                                        columnNumber: 1276
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        className: "w-4 h-4 sm:w-5 sm:h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                        lineNumber: 188,
                                        columnNumber: 1297
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                lineNumber: 188,
                                columnNumber: 1037
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: `/${locale}`,
                                onClick: onClose,
                                className: "flex items-center justify-center w-full py-2.5 sm:py-3 text-gray-600 hover:text-orange-500 hover:bg-gray-50 rounded-xl transition-colors text-sm sm:text-base font-medium border border-gray-200",
                                children: t("continueShopping")
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                                lineNumber: 188,
                                columnNumber: 1352
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                        lineNumber: 188,
                        columnNumber: 997
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
                lineNumber: 184,
                columnNumber: 42
            }, this)
        ]
    }, void 0, true);
    let t19;
    if ($[30] !== t17 || $[31] !== t18 || $[32] !== t7) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: drawerRef,
            className: t4,
            role: t5,
            "aria-modal": t6,
            "aria-label": t7,
            children: [
                t17,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/CartDrawer.tsx",
            lineNumber: 191,
            columnNumber: 11
        }, this);
        $[30] = t17;
        $[31] = t18;
        $[32] = t7;
        $[33] = t19;
    } else {
        t19 = $[33];
    }
    let t20;
    if ($[34] === Symbol.for("react.memo_cache_sentinel")) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$styled$2d$jsx$40$5$2e$1$2e$6_$40$babel$2b$core$40$7$2e$29$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            id: "b44bd1ad573592b4",
            children: "@keyframes slideInRight{0%{transform:translate(100%)}to{transform:translate(0)}}@keyframes fadeIn{0%{opacity:0}to{opacity:1}}.animate-slideInRight{animation:.3s ease-out slideInRight}.animate-fadeIn{animation:.2s ease-out fadeIn}.hidden-scrollbar::-webkit-scrollbar{display:none}.hidden-scrollbar{-ms-overflow-style:none;scrollbar-width:none}"
        }, void 0, false, void 0, this);
        $[34] = t20;
    } else {
        t20 = $[34];
    }
    let t21;
    if ($[35] !== t19 || $[36] !== t3) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t3,
                t19,
                t20
            ]
        }, void 0, true);
        $[35] = t19;
        $[36] = t3;
        $[37] = t21;
    } else {
        t21 = $[37];
    }
    return t21;
}
_s(CartDrawer, "jlQ44Elh7m7NkmDhY6w1qEGEONo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"]
    ];
});
_c = CartDrawer;
function _CartDrawerCartMapAnonymous(t0) {
    const [k, v] = t0;
    return `${k}: ${v}`;
}
var _c;
__turbopack_context__.k.register(_c, "CartDrawer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EcommerceHeader",
    ()=>EcommerceHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/use-intl@4.8.3_react@19.2.3/node_modules/use-intl/dist/esm/development/react.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next-intl@4.8.3_next@16.1.6_37ed9ee632065aec1187a1981ea3a294/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-client] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/menu.js [app-client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/house.js [app-client] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$CartDrawer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/CartDrawer.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
function EcommerceHeader() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(160);
    if ($[0] !== "880d559c12c48dd1ab38cd9eb52ddad2f6ad54db34f76cc1e289ff8567d1f739") {
        for(let $i = 0; $i < 160; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "880d559c12c48dd1ab38cd9eb52ddad2f6ad54db34f76cc1e289ff8567d1f739";
    }
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("Ecommerce");
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    const cartCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"])(_EcommerceHeaderUseEcommerceStore);
    const favorites = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"])(_EcommerceHeaderUseEcommerceStore2);
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [isCartOpen, setIsCartOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isMobileSearchOpen, setIsMobileSearchOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t0;
    if ($[1] !== locale || $[2] !== searchQuery) {
        t0 = ({
            "EcommerceHeader[handleSearch]": (e)=>{
                e.preventDefault();
                if (searchQuery.trim()) {
                    window.location.href = `/${locale}/product?search=${encodeURIComponent(searchQuery)}`;
                }
            }
        })["EcommerceHeader[handleSearch]"];
        $[1] = locale;
        $[2] = searchQuery;
        $[3] = t0;
    } else {
        t0 = $[3];
    }
    const handleSearch = t0;
    let t1;
    let t2;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "EcommerceHeader[useEffect()]": ()=>{
                const handleResize = {
                    "EcommerceHeader[useEffect() > handleResize]": ()=>{
                        if (window.innerWidth >= 1024) {
                            setIsMobileMenuOpen(false);
                        }
                    }
                }["EcommerceHeader[useEffect() > handleResize]"];
                window.addEventListener("resize", handleResize);
                return ()=>window.removeEventListener("resize", handleResize);
            }
        })["EcommerceHeader[useEffect()]"];
        t2 = [];
        $[4] = t1;
        $[5] = t2;
    } else {
        t1 = $[4];
        t2 = $[5];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t1, t2);
    let t3;
    if ($[6] !== t) {
        t3 = t("topBar.shipping");
        $[6] = t;
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: t3
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 77,
            columnNumber: 10
        }, this);
        $[8] = t3;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    const t5 = `/${locale}/user?type=orders`;
    let t6;
    if ($[10] !== t) {
        t6 = t("topBar.trackOrder");
        $[10] = t;
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    let t7;
    if ($[12] !== t5 || $[13] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t5,
            className: "hover:text-gray-300",
            children: t6
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 94,
            columnNumber: 10
        }, this);
        $[12] = t5;
        $[13] = t6;
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    const t8 = `/${locale}/user`;
    let t9;
    if ($[15] !== t) {
        t9 = t("topBar.myAccount");
        $[15] = t;
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    let t10;
    if ($[17] !== t8 || $[18] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t8,
            className: "hover:text-gray-300",
            children: t9
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 112,
            columnNumber: 11
        }, this);
        $[17] = t8;
        $[18] = t9;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    if ($[20] !== t10 || $[21] !== t7) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex gap-4",
            children: [
                t7,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 121,
            columnNumber: 11
        }, this);
        $[20] = t10;
        $[21] = t7;
        $[22] = t11;
    } else {
        t11 = $[22];
    }
    let t12;
    if ($[23] !== t11 || $[24] !== t4) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gray-900 text-white text-xs py-2 hidden md:block",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container mx-auto px-4 flex justify-between items-center",
                children: [
                    t4,
                    t11
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                lineNumber: 130,
                columnNumber: 80
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 130,
            columnNumber: 11
        }, this);
        $[23] = t11;
        $[24] = t4;
        $[25] = t12;
    } else {
        t12 = $[25];
    }
    let t13;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t13 = ({
            "EcommerceHeader[<button>.onClick]": ()=>setIsMobileMenuOpen(true)
        })["EcommerceHeader[<button>.onClick]"];
        $[26] = t13;
    } else {
        t13 = $[26];
    }
    let t14;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t13,
            className: "lg:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg transition-colors",
            "aria-label": "Open menu",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                className: "w-6 h-6 text-gray-700"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                lineNumber: 148,
                columnNumber: 135
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 148,
            columnNumber: 11
        }, this);
        $[27] = t14;
    } else {
        t14 = $[27];
    }
    const t15 = `/${locale}`;
    let t16;
    let t17;
    if ($[28] === Symbol.for("react.memo_cache_sentinel")) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xl md:text-2xl font-bold text-orange-500",
            children: "LveTech"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 157,
            columnNumber: 11
        }, this);
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs md:text-sm text-gray-500 hidden sm:inline",
            children: "Mall"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 158,
            columnNumber: 11
        }, this);
        $[28] = t16;
        $[29] = t17;
    } else {
        t16 = $[28];
        t17 = $[29];
    }
    let t18;
    if ($[30] !== t15) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t15,
            className: "flex items-center gap-1 md:gap-2",
            children: [
                t16,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 167,
            columnNumber: 11
        }, this);
        $[30] = t15;
        $[31] = t18;
    } else {
        t18 = $[31];
    }
    let t19;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = ({
            "EcommerceHeader[<input>.onChange]": (e_0)=>setSearchQuery(e_0.target.value)
        })["EcommerceHeader[<input>.onChange]"];
        $[32] = t19;
    } else {
        t19 = $[32];
    }
    let t20;
    if ($[33] !== t) {
        t20 = t("search.placeholder");
        $[33] = t;
        $[34] = t20;
    } else {
        t20 = $[34];
    }
    let t21;
    if ($[35] !== searchQuery || $[36] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            value: searchQuery,
            onChange: t19,
            placeholder: t20,
            className: "flex-1 px-4 py-2 border-2 border-orange-500 rounded-l-lg focus:outline-none"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 192,
            columnNumber: 11
        }, this);
        $[35] = searchQuery;
        $[36] = t20;
        $[37] = t21;
    } else {
        t21 = $[37];
    }
    let t22;
    if ($[38] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "submit",
            className: "px-6 py-2 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600 transition-colors",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                className: "w-5 h-5"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                lineNumber: 201,
                columnNumber: 131
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 201,
            columnNumber: 11
        }, this);
        $[38] = t22;
    } else {
        t22 = $[38];
    }
    let t23;
    if ($[39] !== t21) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex w-full",
            children: [
                t21,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 208,
            columnNumber: 11
        }, this);
        $[39] = t21;
        $[40] = t23;
    } else {
        t23 = $[40];
    }
    let t24;
    if ($[41] !== handleSearch || $[42] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSearch,
            className: "hidden lg:flex flex-1 max-w-2xl",
            children: t23
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 216,
            columnNumber: 11
        }, this);
        $[41] = handleSearch;
        $[42] = t23;
        $[43] = t24;
    } else {
        t24 = $[43];
    }
    let t25;
    if ($[44] === Symbol.for("react.memo_cache_sentinel")) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 lg:hidden"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 225,
            columnNumber: 11
        }, this);
        $[44] = t25;
    } else {
        t25 = $[44];
    }
    let t26;
    if ($[45] === Symbol.for("react.memo_cache_sentinel")) {
        t26 = ({
            "EcommerceHeader[<button>.onClick]": ()=>setIsCartOpen(true)
        })["EcommerceHeader[<button>.onClick]"];
        $[45] = t26;
    } else {
        t26 = $[45];
    }
    let t27;
    if ($[46] === Symbol.for("react.memo_cache_sentinel")) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
            className: "w-6 h-6"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 241,
            columnNumber: 11
        }, this);
        $[46] = t27;
    } else {
        t27 = $[46];
    }
    let t28;
    if ($[47] !== t) {
        t28 = t("nav.cart");
        $[47] = t;
        $[48] = t28;
    } else {
        t28 = $[48];
    }
    let t29;
    if ($[49] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs mt-1",
            children: t28
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 256,
            columnNumber: 11
        }, this);
        $[49] = t28;
        $[50] = t29;
    } else {
        t29 = $[50];
    }
    let t30;
    if ($[51] !== cartCount) {
        t30 = cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center",
            children: cartCount > 99 ? "99+" : cartCount
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 264,
            columnNumber: 28
        }, this);
        $[51] = cartCount;
        $[52] = t30;
    } else {
        t30 = $[52];
    }
    let t31;
    if ($[53] !== t29 || $[54] !== t30) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t26,
            className: "relative flex flex-col items-center hover:text-orange-500 cursor-pointer",
            children: [
                t27,
                t29,
                t30
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 272,
            columnNumber: 11
        }, this);
        $[53] = t29;
        $[54] = t30;
        $[55] = t31;
    } else {
        t31 = $[55];
    }
    const t32 = `/${locale}/user?type=favorites`;
    let t33;
    if ($[56] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
            className: "w-6 h-6"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 282,
            columnNumber: 11
        }, this);
        $[56] = t33;
    } else {
        t33 = $[56];
    }
    let t34;
    if ($[57] !== t) {
        t34 = t("nav.favorites");
        $[57] = t;
        $[58] = t34;
    } else {
        t34 = $[58];
    }
    let t35;
    if ($[59] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs mt-1",
            children: t34
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 297,
            columnNumber: 11
        }, this);
        $[59] = t34;
        $[60] = t35;
    } else {
        t35 = $[60];
    }
    let t36;
    if ($[61] !== favorites.length) {
        t36 = favorites.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center",
            children: favorites.length
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 305,
            columnNumber: 35
        }, this);
        $[61] = favorites.length;
        $[62] = t36;
    } else {
        t36 = $[62];
    }
    let t37;
    if ($[63] !== t32 || $[64] !== t35 || $[65] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t32,
            className: "relative flex flex-col items-center hover:text-orange-500",
            children: [
                t33,
                t35,
                t36
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 313,
            columnNumber: 11
        }, this);
        $[63] = t32;
        $[64] = t35;
        $[65] = t36;
        $[66] = t37;
    } else {
        t37 = $[66];
    }
    const t38 = `/${locale}/user`;
    let t39;
    if ($[67] === Symbol.for("react.memo_cache_sentinel")) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
            className: "w-6 h-6"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 324,
            columnNumber: 11
        }, this);
        $[67] = t39;
    } else {
        t39 = $[67];
    }
    let t40;
    if ($[68] !== t) {
        t40 = t("nav.account");
        $[68] = t;
        $[69] = t40;
    } else {
        t40 = $[69];
    }
    let t41;
    if ($[70] !== t40) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs mt-1",
            children: t40
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 339,
            columnNumber: 11
        }, this);
        $[70] = t40;
        $[71] = t41;
    } else {
        t41 = $[71];
    }
    let t42;
    if ($[72] !== t38 || $[73] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t38,
            className: "flex flex-col items-center hover:text-orange-500",
            children: [
                t39,
                t41
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 347,
            columnNumber: 11
        }, this);
        $[72] = t38;
        $[73] = t41;
        $[74] = t42;
    } else {
        t42 = $[74];
    }
    let t43;
    if ($[75] !== t31 || $[76] !== t37 || $[77] !== t42) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "hidden lg:flex items-center gap-6",
            children: [
                t31,
                t37,
                t42
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 356,
            columnNumber: 11
        }, this);
        $[75] = t31;
        $[76] = t37;
        $[77] = t42;
        $[78] = t43;
    } else {
        t43 = $[78];
    }
    let t44;
    if ($[79] === Symbol.for("react.memo_cache_sentinel")) {
        t44 = ({
            "EcommerceHeader[<button>.onClick]": ()=>setIsMobileSearchOpen(true)
        })["EcommerceHeader[<button>.onClick]"];
        $[79] = t44;
    } else {
        t44 = $[79];
    }
    let t45;
    let t46;
    if ($[80] === Symbol.for("react.memo_cache_sentinel")) {
        t45 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t44,
            className: "lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors",
            "aria-label": "Search",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                className: "w-6 h-6 text-gray-700"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                lineNumber: 376,
                columnNumber: 126
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 376,
            columnNumber: 11
        }, this);
        t46 = ({
            "EcommerceHeader[<button>.onClick]": ()=>setIsCartOpen(true)
        })["EcommerceHeader[<button>.onClick]"];
        $[80] = t45;
        $[81] = t46;
    } else {
        t45 = $[80];
        t46 = $[81];
    }
    let t47;
    if ($[82] === Symbol.for("react.memo_cache_sentinel")) {
        t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
            className: "w-6 h-6 text-gray-700"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 388,
            columnNumber: 11
        }, this);
        $[82] = t47;
    } else {
        t47 = $[82];
    }
    let t48;
    if ($[83] !== cartCount) {
        t48 = cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center",
            children: cartCount > 99 ? "99+" : cartCount
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 395,
            columnNumber: 28
        }, this);
        $[83] = cartCount;
        $[84] = t48;
    } else {
        t48 = $[84];
    }
    let t49;
    if ($[85] !== t48) {
        t49 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t46,
            className: "lg:hidden relative p-2 hover:bg-gray-100 rounded-lg transition-colors",
            "aria-label": "Cart",
            children: [
                t47,
                t48
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 403,
            columnNumber: 11
        }, this);
        $[85] = t48;
        $[86] = t49;
    } else {
        t49 = $[86];
    }
    let t50;
    if ($[87] !== t18 || $[88] !== t24 || $[89] !== t43 || $[90] !== t49) {
        t50 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 md:gap-8",
            children: [
                t14,
                t18,
                t24,
                t25,
                t43,
                t45,
                t49
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 411,
            columnNumber: 11
        }, this);
        $[87] = t18;
        $[88] = t24;
        $[89] = t43;
        $[90] = t49;
        $[91] = t50;
    } else {
        t50 = $[91];
    }
    let t51;
    if ($[92] !== handleSearch || $[93] !== isMobileSearchOpen || $[94] !== searchQuery || $[95] !== t) {
        t51 = isMobileSearchOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:hidden mt-3 pb-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleSearch,
                className: "flex",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "text",
                        value: searchQuery,
                        onChange: {
                            "EcommerceHeader[<input>.onChange]": (e_1)=>setSearchQuery(e_1.target.value)
                        }["EcommerceHeader[<input>.onChange]"],
                        placeholder: t("search.placeholder"),
                        className: "flex-1 px-4 py-2.5 border-2 border-orange-500 rounded-l-lg focus:outline-none text-sm",
                        autoFocus: true
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                        lineNumber: 422,
                        columnNumber: 117
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        className: "px-5 py-2.5 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600 transition-colors",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                            className: "w-5 h-5"
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                            lineNumber: 424,
                            columnNumber: 326
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                        lineNumber: 424,
                        columnNumber: 204
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                lineNumber: 422,
                columnNumber: 70
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 422,
            columnNumber: 33
        }, this);
        $[92] = handleSearch;
        $[93] = isMobileSearchOpen;
        $[94] = searchQuery;
        $[95] = t;
        $[96] = t51;
    } else {
        t51 = $[96];
    }
    let t52;
    if ($[97] !== t50 || $[98] !== t51) {
        t52 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container mx-auto px-4 py-3 md:py-4",
            children: [
                t50,
                t51
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 435,
            columnNumber: 11
        }, this);
        $[97] = t50;
        $[98] = t51;
        $[99] = t52;
    } else {
        t52 = $[99];
    }
    let t53;
    if ($[100] !== t12 || $[101] !== t52) {
        t53 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
            className: "sticky top-0 z-40 bg-white shadow-sm",
            children: [
                t12,
                t52
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 444,
            columnNumber: 11
        }, this);
        $[100] = t12;
        $[101] = t52;
        $[102] = t53;
    } else {
        t53 = $[102];
    }
    let t54;
    if ($[103] !== cartCount || $[104] !== favorites.length || $[105] !== isMobileMenuOpen || $[106] !== locale || $[107] !== t) {
        t54 = isMobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 z-50 lg:hidden",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 bg-black/50",
                    onClick: {
                        "EcommerceHeader[<div>.onClick]": ()=>setIsMobileMenuOpen(false)
                    }["EcommerceHeader[<div>.onClick]"]
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                    lineNumber: 453,
                    columnNumber: 77
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-2xl overflow-y-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between p-4 border-b border-gray-100",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-2xl font-bold text-orange-500",
                                            children: "LveTech"
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                            lineNumber: 455,
                                            columnNumber: 269
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-gray-500",
                                            children: "Mall"
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                            lineNumber: 455,
                                            columnNumber: 336
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                    lineNumber: 455,
                                    columnNumber: 228
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: {
                                        "EcommerceHeader[<button>.onClick]": ()=>setIsMobileMenuOpen(false)
                                    }["EcommerceHeader[<button>.onClick]"],
                                    className: "p-2 hover:bg-gray-100 rounded-full transition-colors",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "w-6 h-6 text-gray-500"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                        lineNumber: 457,
                                        columnNumber: 116
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                    lineNumber: 455,
                                    columnNumber: 393
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                            lineNumber: 455,
                            columnNumber: 148
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 bg-gray-50",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-12 h-12 bg-linear-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-xl font-bold text-white",
                                        children: "J"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                        lineNumber: 457,
                                        columnNumber: 243
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "font-semibold text-gray-800",
                                                children: "John Doe"
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                lineNumber: 457,
                                                columnNumber: 400
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-500",
                                                children: "john.doe@example.com"
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                lineNumber: 457,
                                                columnNumber: 455
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                        lineNumber: 457,
                                        columnNumber: 395
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                lineNumber: 457,
                                columnNumber: 202
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                            lineNumber: 457,
                            columnNumber: 170
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "p-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/${locale}`,
                                            onClick: {
                                                "EcommerceHeader[<Link>.onClick]": ()=>setIsMobileMenuOpen(false)
                                            }["EcommerceHeader[<Link>.onClick]"],
                                            className: "flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"], {
                                                    className: "w-5 h-5 text-gray-500"
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 459,
                                                    columnNumber: 145
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium text-gray-700",
                                                    children: t("nav.home")
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 459,
                                                    columnNumber: 187
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                            lineNumber: 457,
                                            columnNumber: 585
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                        lineNumber: 457,
                                        columnNumber: 581
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/${locale}/user`,
                                            onClick: {
                                                "EcommerceHeader[<Link>.onClick]": ()=>setIsMobileMenuOpen(false)
                                            }["EcommerceHeader[<Link>.onClick]"],
                                            className: "flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                    className: "w-5 h-5 text-gray-500"
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 461,
                                                    columnNumber: 145
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium text-gray-700",
                                                    children: t("nav.account")
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 461,
                                                    columnNumber: 187
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                            lineNumber: 459,
                                            columnNumber: 269
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                        lineNumber: 459,
                                        columnNumber: 265
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/${locale}/user?type=orders`,
                                            onClick: {
                                                "EcommerceHeader[<Link>.onClick]": ()=>setIsMobileMenuOpen(false)
                                            }["EcommerceHeader[<Link>.onClick]"],
                                            className: "flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                                                    className: "w-5 h-5 text-gray-500"
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 463,
                                                    columnNumber: 145
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium text-gray-700",
                                                    children: t("nav.cart")
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 463,
                                                    columnNumber: 195
                                                }, this),
                                                cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-auto bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full",
                                                    children: cartCount
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 463,
                                                    columnNumber: 279
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                            lineNumber: 461,
                                            columnNumber: 272
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                        lineNumber: 461,
                                        columnNumber: 268
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/${locale}/user?type=favorites`,
                                            onClick: {
                                                "EcommerceHeader[<Link>.onClick]": ()=>setIsMobileMenuOpen(false)
                                            }["EcommerceHeader[<Link>.onClick]"],
                                            className: "flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                    className: "w-5 h-5 text-gray-500"
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 465,
                                                    columnNumber: 145
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium text-gray-700",
                                                    children: t("nav.favorites")
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 465,
                                                    columnNumber: 188
                                                }, this),
                                                favorites.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full",
                                                    children: favorites.length
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                    lineNumber: 465,
                                                    columnNumber: 284
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                            lineNumber: 463,
                                            columnNumber: 398
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                        lineNumber: 463,
                                        columnNumber: 394
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                lineNumber: 457,
                                columnNumber: 555
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                            lineNumber: 457,
                            columnNumber: 534
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 border-t border-gray-100",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3",
                                    children: "Quick Links"
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                    lineNumber: 465,
                                    columnNumber: 460
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: `/${locale}/user?type=orders`,
                                                onClick: {
                                                    "EcommerceHeader[<Link>.onClick]": ()=>setIsMobileMenuOpen(false)
                                                }["EcommerceHeader[<Link>.onClick]"],
                                                className: "block px-4 py-2 text-gray-600 hover:text-orange-500 text-sm",
                                                children: "My Orders"
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                lineNumber: 465,
                                                columnNumber: 588
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                            lineNumber: 465,
                                            columnNumber: 584
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: `/${locale}/user?type=addresses`,
                                                onClick: {
                                                    "EcommerceHeader[<Link>.onClick]": ()=>setIsMobileMenuOpen(false)
                                                }["EcommerceHeader[<Link>.onClick]"],
                                                className: "block px-4 py-2 text-gray-600 hover:text-orange-500 text-sm",
                                                children: "Addresses"
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                lineNumber: 467,
                                                columnNumber: 150
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                            lineNumber: 467,
                                            columnNumber: 146
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: `/${locale}/user?type=settings`,
                                                onClick: {
                                                    "EcommerceHeader[<Link>.onClick]": ()=>setIsMobileMenuOpen(false)
                                                }["EcommerceHeader[<Link>.onClick]"],
                                                className: "block px-4 py-2 text-gray-600 hover:text-orange-500 text-sm",
                                                children: "Settings"
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                                lineNumber: 469,
                                                columnNumber: 150
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                            lineNumber: 469,
                                            columnNumber: 146
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                                    lineNumber: 465,
                                    columnNumber: 558
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                            lineNumber: 465,
                            columnNumber: 414
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                    lineNumber: 455,
                    columnNumber: 46
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 453,
            columnNumber: 31
        }, this);
        $[103] = cartCount;
        $[104] = favorites.length;
        $[105] = isMobileMenuOpen;
        $[106] = locale;
        $[107] = t;
        $[108] = t54;
    } else {
        t54 = $[108];
    }
    const t55 = `/${locale}`;
    let t56;
    if ($[109] === Symbol.for("react.memo_cache_sentinel")) {
        t56 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"], {
            className: "w-5 h-5"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 484,
            columnNumber: 11
        }, this);
        $[109] = t56;
    } else {
        t56 = $[109];
    }
    let t57;
    if ($[110] !== t) {
        t57 = t("nav.home");
        $[110] = t;
        $[111] = t57;
    } else {
        t57 = $[111];
    }
    let t58;
    if ($[112] !== t57) {
        t58 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs",
            children: t57
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 499,
            columnNumber: 11
        }, this);
        $[112] = t57;
        $[113] = t58;
    } else {
        t58 = $[113];
    }
    let t59;
    if ($[114] !== t55 || $[115] !== t58) {
        t59 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t55,
            className: "flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors",
            children: [
                t56,
                t58
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 507,
            columnNumber: 11
        }, this);
        $[114] = t55;
        $[115] = t58;
        $[116] = t59;
    } else {
        t59 = $[116];
    }
    const t60 = `/${locale}/user?type=favorites`;
    let t61;
    if ($[117] === Symbol.for("react.memo_cache_sentinel")) {
        t61 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
            className: "w-5 h-5"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 517,
            columnNumber: 11
        }, this);
        $[117] = t61;
    } else {
        t61 = $[117];
    }
    let t62;
    if ($[118] !== t) {
        t62 = t("nav.favorites");
        $[118] = t;
        $[119] = t62;
    } else {
        t62 = $[119];
    }
    let t63;
    if ($[120] !== t62) {
        t63 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs",
            children: t62
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 532,
            columnNumber: 11
        }, this);
        $[120] = t62;
        $[121] = t63;
    } else {
        t63 = $[121];
    }
    let t64;
    if ($[122] !== favorites.length) {
        t64 = favorites.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute top-1 right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center",
            children: favorites.length > 9 ? "9+" : favorites.length
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 540,
            columnNumber: 35
        }, this);
        $[122] = favorites.length;
        $[123] = t64;
    } else {
        t64 = $[123];
    }
    let t65;
    if ($[124] !== t60 || $[125] !== t63 || $[126] !== t64) {
        t65 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t60,
            className: "flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors",
            children: [
                t61,
                t63,
                t64
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 548,
            columnNumber: 11
        }, this);
        $[124] = t60;
        $[125] = t63;
        $[126] = t64;
        $[127] = t65;
    } else {
        t65 = $[127];
    }
    let t66;
    if ($[128] === Symbol.for("react.memo_cache_sentinel")) {
        t66 = ({
            "EcommerceHeader[<button>.onClick]": ()=>setIsCartOpen(true)
        })["EcommerceHeader[<button>.onClick]"];
        $[128] = t66;
    } else {
        t66 = $[128];
    }
    let t67;
    if ($[129] === Symbol.for("react.memo_cache_sentinel")) {
        t67 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
            className: "w-5 h-5"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 567,
            columnNumber: 11
        }, this);
        $[129] = t67;
    } else {
        t67 = $[129];
    }
    let t68;
    if ($[130] !== t) {
        t68 = t("nav.cart");
        $[130] = t;
        $[131] = t68;
    } else {
        t68 = $[131];
    }
    let t69;
    if ($[132] !== t68) {
        t69 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs",
            children: t68
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 582,
            columnNumber: 11
        }, this);
        $[132] = t68;
        $[133] = t69;
    } else {
        t69 = $[133];
    }
    let t70;
    if ($[134] !== cartCount) {
        t70 = cartCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute top-1 right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center",
            children: cartCount > 99 ? "99+" : cartCount
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 590,
            columnNumber: 28
        }, this);
        $[134] = cartCount;
        $[135] = t70;
    } else {
        t70 = $[135];
    }
    let t71;
    if ($[136] !== t69 || $[137] !== t70) {
        t71 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: t66,
            className: "relative flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors",
            children: [
                t67,
                t69,
                t70
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 598,
            columnNumber: 11
        }, this);
        $[136] = t69;
        $[137] = t70;
        $[138] = t71;
    } else {
        t71 = $[138];
    }
    const t72 = `/${locale}/user`;
    let t73;
    if ($[139] === Symbol.for("react.memo_cache_sentinel")) {
        t73 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
            className: "w-5 h-5"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 608,
            columnNumber: 11
        }, this);
        $[139] = t73;
    } else {
        t73 = $[139];
    }
    let t74;
    if ($[140] !== t) {
        t74 = t("nav.account");
        $[140] = t;
        $[141] = t74;
    } else {
        t74 = $[141];
    }
    let t75;
    if ($[142] !== t74) {
        t75 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs",
            children: t74
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 623,
            columnNumber: 11
        }, this);
        $[142] = t74;
        $[143] = t75;
    } else {
        t75 = $[143];
    }
    let t76;
    if ($[144] !== t72 || $[145] !== t75) {
        t76 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t72,
            className: "flex flex-col items-center gap-1 px-4 py-2 text-gray-500 hover:text-orange-500 transition-colors",
            children: [
                t73,
                t75
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 631,
            columnNumber: 11
        }, this);
        $[144] = t72;
        $[145] = t75;
        $[146] = t76;
    } else {
        t76 = $[146];
    }
    let t77;
    if ($[147] !== t59 || $[148] !== t65 || $[149] !== t71 || $[150] !== t76) {
        t77 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            className: "lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-area-inset-bottom",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-around py-2",
                children: [
                    t59,
                    t65,
                    t71,
                    t76
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
                lineNumber: 640,
                columnNumber: 130
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 640,
            columnNumber: 11
        }, this);
        $[147] = t59;
        $[148] = t65;
        $[149] = t71;
        $[150] = t76;
        $[151] = t77;
    } else {
        t77 = $[151];
    }
    let t78;
    if ($[152] === Symbol.for("react.memo_cache_sentinel")) {
        t78 = ({
            "EcommerceHeader[<CartDrawer>.onClose]": ()=>setIsCartOpen(false)
        })["EcommerceHeader[<CartDrawer>.onClose]"];
        $[152] = t78;
    } else {
        t78 = $[152];
    }
    let t79;
    if ($[153] !== isCartOpen) {
        t79 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$CartDrawer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartDrawer"], {
            isOpen: isCartOpen,
            onClose: t78
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx",
            lineNumber: 660,
            columnNumber: 11
        }, this);
        $[153] = isCartOpen;
        $[154] = t79;
    } else {
        t79 = $[154];
    }
    let t80;
    if ($[155] !== t53 || $[156] !== t54 || $[157] !== t77 || $[158] !== t79) {
        t80 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t53,
                t54,
                t77,
                t79
            ]
        }, void 0, true);
        $[155] = t53;
        $[156] = t54;
        $[157] = t77;
        $[158] = t79;
        $[159] = t80;
    } else {
        t80 = $[159];
    }
    return t80;
}
_s(EcommerceHeader, "WwS/h8Qj8uXX/2p4RLcCp0WtoLo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"]
    ];
});
_c = EcommerceHeader;
function _EcommerceHeaderUseEcommerceStore2(state_0) {
    return state_0.favorites;
}
function _EcommerceHeaderUseEcommerceStore(state) {
    return state.getCartItemCount();
}
var _c;
__turbopack_context__.k.register(_c, "EcommerceHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/ProductCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductCard",
    ()=>ProductCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/use-intl@4.8.3_react@19.2.3/node_modules/use-intl/dist/esm/development/react.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/shopping-cart.js [app-client] (ecmascript) <export default as ShoppingCart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
function ProductCard(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(79);
    if ($[0] !== "759346b7eb05a481f6b6d5bf3ad29b3f64571bf30b518202c03f7b66d75edf02") {
        for(let $i = 0; $i < 79; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "759346b7eb05a481f6b6d5bf3ad29b3f64571bf30b518202c03f7b66d75edf02";
    }
    const { product, showActions: t1, size: t2 } = t0;
    const showActions = t1 === undefined ? true : t1;
    const size = t2 === undefined ? "medium" : t2;
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    const { addToCart, toggleFavorite, isFavorite } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"])();
    let t3;
    if ($[1] !== isFavorite || $[2] !== product.id) {
        t3 = isFavorite(product.id);
        $[1] = isFavorite;
        $[2] = product.id;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const isFav = t3;
    let t4;
    if ($[4] !== product.originalPrice || $[5] !== product.price) {
        t4 = product.originalPrice ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateDiscount"])(product.originalPrice, product.price) : 0;
        $[4] = product.originalPrice;
        $[5] = product.price;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    const discount = t4;
    const [showAddedToast, setShowAddedToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t5;
    if ($[7] !== addToCart || $[8] !== product) {
        t5 = ({
            "ProductCard[handleAddToCart]": (e)=>{
                e.preventDefault();
                e.stopPropagation();
                addToCart(product, product.minOrder, {});
                setShowAddedToast(true);
                setTimeout({
                    "ProductCard[handleAddToCart > setTimeout()]": ()=>setShowAddedToast(false)
                }["ProductCard[handleAddToCart > setTimeout()]"], 2000);
            }
        })["ProductCard[handleAddToCart]"];
        $[7] = addToCart;
        $[8] = product;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    const handleAddToCart = t5;
    let t6;
    if ($[10] !== product.id || $[11] !== toggleFavorite) {
        t6 = ({
            "ProductCard[handleToggleFavorite]": (e_0)=>{
                e_0.preventDefault();
                e_0.stopPropagation();
                toggleFavorite(product.id);
            }
        })["ProductCard[handleToggleFavorite]"];
        $[10] = product.id;
        $[11] = toggleFavorite;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    const handleToggleFavorite = t6;
    let t7;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = {
            small: {
                image: 140,
                title: "text-xs",
                price: "text-sm"
            },
            medium: {
                image: 180,
                title: "text-sm",
                price: "text-base"
            },
            large: {
                image: 280,
                title: "text-base",
                price: "text-lg"
            }
        };
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    const cardSizes = t7;
    const { image, title, price } = cardSizes[size];
    const t8 = `/${locale}/product/${product.slug}`;
    let t9;
    if ($[14] !== image) {
        t9 = {
            height: image
        };
        $[14] = image;
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    let t10;
    if ($[16] !== product.images[0] || $[17] !== product.name) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: product.images[0],
            alt: product.name,
            fill: true,
            className: "object-cover group-hover:scale-110 transition-transform duration-500",
            sizes: "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 137,
            columnNumber: 11
        }, this);
        $[16] = product.images[0];
        $[17] = product.name;
        $[18] = t10;
    } else {
        t10 = $[18];
    }
    let t11;
    if ($[19] !== discount) {
        t11 = discount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 md:px-2 md:py-1 rounded",
            children: [
                "-",
                discount,
                "%"
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 146,
            columnNumber: 27
        }, this);
        $[19] = discount;
        $[20] = t11;
    } else {
        t11 = $[20];
    }
    let t12;
    if ($[21] !== product.tags) {
        t12 = product.tags.includes("bestseller") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 md:px-2 md:py-1 rounded",
            children: "Best Seller"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 154,
            columnNumber: 50
        }, this);
        $[21] = product.tags;
        $[22] = t12;
    } else {
        t12 = $[22];
    }
    let t13;
    if ($[23] !== handleAddToCart || $[24] !== handleToggleFavorite || $[25] !== isFav || $[26] !== showActions || $[27] !== showAddedToast) {
        t13 = showActions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 md:gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: handleToggleFavorite,
                    className: `p-2 md:p-3 rounded-full transition-colors touch-manipulation ${isFav ? "bg-red-500 text-white" : "bg-white text-gray-800 hover:bg-orange-500 hover:text-white"}`,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                        className: `w-4 h-4 md:w-5 md:h-5 ${isFav ? "fill-current" : ""}`
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
                        lineNumber: 162,
                        columnNumber: 386
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
                    lineNumber: 162,
                    columnNumber: 173
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: handleAddToCart,
                    className: `p-2 md:p-3 rounded-full transition-colors touch-manipulation ${showAddedToast ? "bg-green-500 text-white" : "bg-orange-500 text-white hover:bg-orange-600"}`,
                    children: showAddedToast ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        className: "w-4 h-4 md:w-5 md:h-5"
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
                        lineNumber: 162,
                        columnNumber: 693
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$cart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingCart$3e$__["ShoppingCart"], {
                        className: "w-4 h-4 md:w-5 md:h-5"
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
                        lineNumber: 162,
                        columnNumber: 739
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
                    lineNumber: 162,
                    columnNumber: 471
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 162,
            columnNumber: 26
        }, this);
        $[23] = handleAddToCart;
        $[24] = handleToggleFavorite;
        $[25] = isFav;
        $[26] = showActions;
        $[27] = showAddedToast;
        $[28] = t13;
    } else {
        t13 = $[28];
    }
    let t14;
    if ($[29] !== t10 || $[30] !== t11 || $[31] !== t12 || $[32] !== t13 || $[33] !== t9) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative overflow-hidden",
            style: t9,
            children: [
                t10,
                t11,
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 174,
            columnNumber: 11
        }, this);
        $[29] = t10;
        $[30] = t11;
        $[31] = t12;
        $[32] = t13;
        $[33] = t9;
        $[34] = t14;
    } else {
        t14 = $[34];
    }
    let t15;
    if ($[35] !== product.category.name) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-gray-500 mb-1 truncate",
            children: product.category.name
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 186,
            columnNumber: 11
        }, this);
        $[35] = product.category.name;
        $[36] = t15;
    } else {
        t15 = $[36];
    }
    const t16 = `${title} font-medium text-gray-800 line-clamp-2 mb-2 min-h-8 md:min-h-10`;
    let t17;
    if ($[37] !== product.name || $[38] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: t16,
            children: product.name
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 195,
            columnNumber: 11
        }, this);
        $[37] = product.name;
        $[38] = t16;
        $[39] = t17;
    } else {
        t17 = $[39];
    }
    let t18;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t18 = Array.from({
            length: 5
        });
        $[40] = t18;
    } else {
        t18 = $[40];
    }
    let t19;
    if ($[41] !== product.rating) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center",
            children: t18.map({
                "ProductCard[(anonymous)()]": (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                        className: `w-3 h-3 md:w-4 md:h-4 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`
                    }, i, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
                        lineNumber: 214,
                        columnNumber: 49
                    }, this)
            }["ProductCard[(anonymous)()]"])
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 213,
            columnNumber: 11
        }, this);
        $[41] = product.rating;
        $[42] = t19;
    } else {
        t19 = $[42];
    }
    let t20;
    if ($[43] !== product.reviewCount) {
        t20 = product.reviewCount.toLocaleString();
        $[43] = product.reviewCount;
        $[44] = t20;
    } else {
        t20 = $[44];
    }
    let t21;
    if ($[45] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs md:text-sm text-gray-500",
            children: [
                "(",
                t20,
                ")"
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 231,
            columnNumber: 11
        }, this);
        $[45] = t20;
        $[46] = t21;
    } else {
        t21 = $[46];
    }
    let t22;
    if ($[47] !== t19 || $[48] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1 md:gap-2 mb-2",
            children: [
                t19,
                t21
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 239,
            columnNumber: 11
        }, this);
        $[47] = t19;
        $[48] = t21;
        $[49] = t22;
    } else {
        t22 = $[49];
    }
    const t23 = `${price} font-bold text-orange-500`;
    let t24;
    if ($[50] !== product.currency || $[51] !== product.price) {
        t24 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(product.price, product.currency);
        $[50] = product.currency;
        $[51] = product.price;
        $[52] = t24;
    } else {
        t24 = $[52];
    }
    let t25;
    if ($[53] !== t23 || $[54] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: t23,
            children: t24
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 258,
            columnNumber: 11
        }, this);
        $[53] = t23;
        $[54] = t24;
        $[55] = t25;
    } else {
        t25 = $[55];
    }
    let t26;
    if ($[56] !== product.currency || $[57] !== product.originalPrice) {
        t26 = product.originalPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xs md:text-sm text-gray-400 line-through",
            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(product.originalPrice, product.currency)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 267,
            columnNumber: 36
        }, this);
        $[56] = product.currency;
        $[57] = product.originalPrice;
        $[58] = t26;
    } else {
        t26 = $[58];
    }
    let t27;
    if ($[59] !== t25 || $[60] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-baseline gap-1 md:gap-2",
            children: [
                t25,
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 276,
            columnNumber: 11
        }, this);
        $[59] = t25;
        $[60] = t26;
        $[61] = t27;
    } else {
        t27 = $[61];
    }
    let t28;
    if ($[62] !== product.minOrder || $[63] !== size) {
        t28 = size !== "small" && product.minOrder > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-xs text-gray-500 mt-2 hidden sm:block",
            children: [
                "MOQ: ",
                product.minOrder,
                " pcs"
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 285,
            columnNumber: 55
        }, this);
        $[62] = product.minOrder;
        $[63] = size;
        $[64] = t28;
    } else {
        t28 = $[64];
    }
    let t29;
    if ($[65] !== product.supplier || $[66] !== size) {
        t29 = size !== "small" && product.supplier && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "hidden md:flex items-center gap-2 mt-2 pt-2 border-t",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs text-gray-600",
                    children: product.supplier.name
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
                    lineNumber: 294,
                    columnNumber: 121
                }, this),
                product.supplier.verified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xs bg-blue-100 text-blue-600 px-1 rounded",
                    children: "Verified"
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
                    lineNumber: 294,
                    columnNumber: 221
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 294,
            columnNumber: 51
        }, this);
        $[65] = product.supplier;
        $[66] = size;
        $[67] = t29;
    } else {
        t29 = $[67];
    }
    let t30;
    if ($[68] !== t15 || $[69] !== t17 || $[70] !== t22 || $[71] !== t27 || $[72] !== t28 || $[73] !== t29) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-2 md:p-4",
            children: [
                t15,
                t17,
                t22,
                t27,
                t28,
                t29
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 303,
            columnNumber: 11
        }, this);
        $[68] = t15;
        $[69] = t17;
        $[70] = t22;
        $[71] = t27;
        $[72] = t28;
        $[73] = t29;
        $[74] = t30;
    } else {
        t30 = $[74];
    }
    let t31;
    if ($[75] !== t14 || $[76] !== t30 || $[77] !== t8) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: t8,
            className: "group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300",
            children: [
                t14,
                t30
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductCard.tsx",
            lineNumber: 316,
            columnNumber: 11
        }, this);
        $[75] = t14;
        $[76] = t30;
        $[77] = t8;
        $[78] = t31;
    } else {
        t31 = $[78];
    }
    return t31;
}
_s(ProductCard, "VW93vdTJW/GVBlbq8NgDI0TDB4o=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"]
    ];
});
_c = ProductCard;
var _c;
__turbopack_context__.k.register(_c, "ProductCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BannerCarousel",
    ()=>BannerCarousel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/use-intl@4.8.3_react@19.2.3/node_modules/use-intl/dist/esm/development/react.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function BannerCarousel(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(44);
    if ($[0] !== "83e0466dca1f9fc7ac8c4a09d0d8eac86ad866e0de9f085fd4b97b68d0f1f3cf") {
        for(let $i = 0; $i < 44; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "83e0466dca1f9fc7ac8c4a09d0d8eac86ad866e0de9f085fd4b97b68d0f1f3cf";
    }
    const { banners, autoPlay: t1, interval: t2 } = t0;
    const autoPlay = t1 === undefined ? true : t1;
    const interval = t2 === undefined ? 5000 : t2;
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    const [currentIndex, setCurrentIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isPaused, setIsPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    let t3;
    if ($[1] !== banners.length) {
        t3 = ({
            "BannerCarousel[nextSlide]": ()=>{
                setCurrentIndex({
                    "BannerCarousel[nextSlide > setCurrentIndex()]": (prev)=>(prev + 1) % banners.length
                }["BannerCarousel[nextSlide > setCurrentIndex()]"]);
            }
        })["BannerCarousel[nextSlide]"];
        $[1] = banners.length;
        $[2] = t3;
    } else {
        t3 = $[2];
    }
    const nextSlide = t3;
    let t4;
    if ($[3] !== banners.length) {
        t4 = ({
            "BannerCarousel[prevSlide]": ()=>{
                setCurrentIndex({
                    "BannerCarousel[prevSlide > setCurrentIndex()]": (prev_0)=>(prev_0 - 1 + banners.length) % banners.length
                }["BannerCarousel[prevSlide > setCurrentIndex()]"]);
            }
        })["BannerCarousel[prevSlide]"];
        $[3] = banners.length;
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    const prevSlide = t4;
    let t5;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = ({
            "BannerCarousel[goToSlide]": (index)=>{
                setCurrentIndex(index);
            }
        })["BannerCarousel[goToSlide]"];
        $[5] = t5;
    } else {
        t5 = $[5];
    }
    const goToSlide = t5;
    let t6;
    let t7;
    if ($[6] !== autoPlay || $[7] !== banners.length || $[8] !== interval || $[9] !== isPaused || $[10] !== nextSlide) {
        t6 = ({
            "BannerCarousel[useEffect()]": ()=>{
                if (!autoPlay || isPaused || banners.length <= 1) {
                    return;
                }
                const timer = setInterval(nextSlide, interval);
                return ()=>clearInterval(timer);
            }
        })["BannerCarousel[useEffect()]"];
        t7 = [
            autoPlay,
            isPaused,
            interval,
            nextSlide,
            banners.length
        ];
        $[6] = autoPlay;
        $[7] = banners.length;
        $[8] = interval;
        $[9] = isPaused;
        $[10] = nextSlide;
        $[11] = t6;
        $[12] = t7;
    } else {
        t6 = $[11];
        t7 = $[12];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t6, t7);
    const [touchStart, setTouchStart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [touchEnd, setTouchEnd] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t8;
    if ($[13] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = ({
            "BannerCarousel[onTouchStart]": (e)=>{
                setTouchEnd(null);
                setTouchStart(e.targetTouches[0].clientX);
            }
        })["BannerCarousel[onTouchStart]"];
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    const onTouchStart = t8;
    let t9;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = ({
            "BannerCarousel[onTouchMove]": (e_0)=>{
                setTouchEnd(e_0.targetTouches[0].clientX);
            }
        })["BannerCarousel[onTouchMove]"];
        $[14] = t9;
    } else {
        t9 = $[14];
    }
    const onTouchMove = t9;
    let t10;
    if ($[15] !== nextSlide || $[16] !== prevSlide || $[17] !== touchEnd || $[18] !== touchStart) {
        t10 = ({
            "BannerCarousel[onTouchEnd]": ()=>{
                if (!touchStart || !touchEnd) {
                    return;
                }
                const distance = touchStart - touchEnd;
                const isLeftSwipe = distance > 50;
                const isRightSwipe = distance < -50;
                if (isLeftSwipe) {
                    nextSlide();
                } else {
                    if (isRightSwipe) {
                        prevSlide();
                    }
                }
            }
        })["BannerCarousel[onTouchEnd]"];
        $[15] = nextSlide;
        $[16] = prevSlide;
        $[17] = touchEnd;
        $[18] = touchStart;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    const onTouchEnd = t10;
    if (banners.length === 0) {
        return null;
    }
    let t11;
    let t12;
    if ($[20] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = ({
            "BannerCarousel[<div>.onMouseEnter]": ()=>setIsPaused(true)
        })["BannerCarousel[<div>.onMouseEnter]"];
        t12 = ({
            "BannerCarousel[<div>.onMouseLeave]": ()=>setIsPaused(false)
        })["BannerCarousel[<div>.onMouseLeave]"];
        $[20] = t11;
        $[21] = t12;
    } else {
        t11 = $[20];
        t12 = $[21];
    }
    const t13 = `translateX(-${currentIndex * 100}%)`;
    let t14;
    if ($[22] !== t13) {
        t14 = {
            transform: t13
        };
        $[22] = t13;
        $[23] = t14;
    } else {
        t14 = $[23];
    }
    let t15;
    if ($[24] !== banners || $[25] !== locale) {
        let t16;
        if ($[27] !== locale) {
            t16 = ({
                "BannerCarousel[banners.map()]": (banner, index_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: banner.link ? `/${locale}${banner.link}` : "#",
                        className: "relative w-full h-full shrink-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                src: banner.image,
                                alt: banner.alt || banner.title || `Banner ${index_0 + 1}`,
                                fill: true,
                                className: "object-cover",
                                priority: index_0 === 0,
                                sizes: "100vw"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                                lineNumber: 189,
                                columnNumber: 183
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-linear-to-r from-black/60 to-transparent"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                                lineNumber: 189,
                                columnNumber: 347
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 flex items-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "container mx-auto px-6 sm:px-8 md:px-16",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "max-w-lg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3 md:mb-4",
                                                children: banner.title
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                                                lineNumber: 189,
                                                columnNumber: 562
                                            }, this),
                                            banner.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm sm:text-base md:text-lg text-gray-200 mb-4 sm:mb-5 md:mb-6 line-clamp-2 sm:line-clamp-none",
                                                children: banner.subtitle
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                                                lineNumber: 189,
                                                columnNumber: 703
                                            }, this),
                                            banner.link && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-block px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 bg-orange-500 text-white text-sm sm:text-base font-semibold rounded-lg hover:bg-orange-600 transition-colors",
                                                children: "Shop Now"
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                                                lineNumber: 189,
                                                columnNumber: 855
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                                        lineNumber: 189,
                                        columnNumber: 536
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                                    lineNumber: 189,
                                    columnNumber: 479
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                                lineNumber: 189,
                                columnNumber: 427
                            }, this)
                        ]
                    }, banner.id, true, {
                        fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                        lineNumber: 189,
                        columnNumber: 63
                    }, this)
            })["BannerCarousel[banners.map()]"];
            $[27] = locale;
            $[28] = t16;
        } else {
            t16 = $[28];
        }
        t15 = banners.map(t16);
        $[24] = banners;
        $[25] = locale;
        $[26] = t15;
    } else {
        t15 = $[26];
    }
    let t16;
    if ($[29] !== t14 || $[30] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex transition-transform duration-500 ease-out h-full",
            style: t14,
            children: t15
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
            lineNumber: 205,
            columnNumber: 11
        }, this);
        $[29] = t14;
        $[30] = t15;
        $[31] = t16;
    } else {
        t16 = $[31];
    }
    let t17;
    if ($[32] !== banners.length || $[33] !== nextSlide || $[34] !== prevSlide) {
        t17 = banners.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: prevSlide,
                    className: "hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/80 hover:bg-white rounded-full shadow-lg transition-colors",
                    "aria-label": "Previous slide",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                        className: "w-5 h-5 md:w-6 md:h-6 text-gray-800"
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                        lineNumber: 214,
                        columnNumber: 238
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                    lineNumber: 214,
                    columnNumber: 35
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: nextSlide,
                    className: "hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/80 hover:bg-white rounded-full shadow-lg transition-colors",
                    "aria-label": "Next slide",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                        className: "w-5 h-5 md:w-6 md:h-6 text-gray-800"
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                        lineNumber: 214,
                        columnNumber: 510
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                    lineNumber: 214,
                    columnNumber: 310
                }, this)
            ]
        }, void 0, true);
        $[32] = banners.length;
        $[33] = nextSlide;
        $[34] = prevSlide;
        $[35] = t17;
    } else {
        t17 = $[35];
    }
    let t18;
    if ($[36] !== banners || $[37] !== currentIndex) {
        t18 = banners.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2",
            children: banners.map({
                "BannerCarousel[banners.map()]": (_, index_1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "BannerCarousel[banners.map() > <button>.onClick]": ()=>goToSlide(index_1)
                        }["BannerCarousel[banners.map() > <button>.onClick]"],
                        className: `w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${index_1 === currentIndex ? "bg-orange-500 w-6 sm:w-8" : "bg-white/60 hover:bg-white"}`,
                        "aria-label": `Go to slide ${index_1 + 1}`
                    }, index_1, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
                        lineNumber: 225,
                        columnNumber: 58
                    }, this)
            }["BannerCarousel[banners.map()]"])
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
            lineNumber: 224,
            columnNumber: 33
        }, this);
        $[36] = banners;
        $[37] = currentIndex;
        $[38] = t18;
    } else {
        t18 = $[38];
    }
    let t19;
    if ($[39] !== onTouchEnd || $[40] !== t16 || $[41] !== t17 || $[42] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full h-[280px] sm:h-[350px] md:h-[400px] lg:h-[500px] overflow-hidden rounded-lg",
            onMouseEnter: t11,
            onMouseLeave: t12,
            onTouchStart: onTouchStart,
            onTouchMove: onTouchMove,
            onTouchEnd: onTouchEnd,
            children: [
                t16,
                t17,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx",
            lineNumber: 237,
            columnNumber: 11
        }, this);
        $[39] = onTouchEnd;
        $[40] = t16;
        $[41] = t17;
        $[42] = t18;
        $[43] = t19;
    } else {
        t19 = $[43];
    }
    return t19;
}
_s(BannerCarousel, "29zjLSB7hjaPrIFoF7XEwoRgPHM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"]
    ];
});
_c = BannerCarousel;
var _c;
__turbopack_context__.k.register(_c, "BannerCarousel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CategoryGrid",
    ()=>CategoryGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
'use client';
;
;
;
function CategoryGrid(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(18);
    if ($[0] !== "429a9b41116266c87e882911b0537591550ea1e203ad15622aba3e306a4977d1") {
        for(let $i = 0; $i < 18; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "429a9b41116266c87e882911b0537591550ea1e203ad15622aba3e306a4977d1";
    }
    const { categories, title } = t0;
    let t1;
    let t2;
    let t3;
    let t4;
    let t5;
    if ($[1] !== categories || $[2] !== title) {
        const mainCategories = categories.filter(_CategoryGridCategoriesFilter);
        t3 = "py-8 md:py-12";
        if ($[8] !== title) {
            t4 = title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-xl md:text-2xl font-bold mb-6 md:mb-8 text-gray-800",
                children: title
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
                lineNumber: 31,
                columnNumber: 21
            }, this);
            $[8] = title;
            $[9] = t4;
        } else {
            t4 = $[9];
        }
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 overflow-x-auto pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory scrollbar-hide",
            children: mainCategories.slice(0, 12).map(_CategoryGridAnonymous)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
            lineNumber: 37,
            columnNumber: 10
        }, this);
        t1 = "mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6";
        t2 = mainCategories.slice(0, 4).map(_CategoryGridAnonymous2);
        $[1] = categories;
        $[2] = title;
        $[3] = t1;
        $[4] = t2;
        $[5] = t3;
        $[6] = t4;
        $[7] = t5;
    } else {
        t1 = $[3];
        t2 = $[4];
        t3 = $[5];
        t4 = $[6];
        t5 = $[7];
    }
    let t6;
    if ($[10] !== t1 || $[11] !== t2) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            children: t2
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
            lineNumber: 56,
            columnNumber: 10
        }, this);
        $[10] = t1;
        $[11] = t2;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    let t7;
    if ($[13] !== t3 || $[14] !== t4 || $[15] !== t5 || $[16] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: t3,
            children: [
                t4,
                t5,
                t6
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
            lineNumber: 65,
            columnNumber: 10
        }, this);
        $[13] = t3;
        $[14] = t4;
        $[15] = t5;
        $[16] = t6;
        $[17] = t7;
    } else {
        t7 = $[17];
    }
    return t7;
}
_c = CategoryGrid;
function _CategoryGridAnonymous2(category_0) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-white rounded-xl p-4 md:p-4 shadow-sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "font-semibold text-gray-800 mb-3 flex items-center gap-2 text-sm md:text-base",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: category_0.icon
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
                        lineNumber: 77,
                        columnNumber: 182
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: category_0.name
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
                        lineNumber: 77,
                        columnNumber: 212
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
                lineNumber: 77,
                columnNumber: 88
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: category_0.children?.slice(0, 5).map(_CategoryGridAnonymousAnonymous)
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
                lineNumber: 77,
                columnNumber: 247
            }, this)
        ]
    }, category_0.id, true, {
        fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
        lineNumber: 77,
        columnNumber: 10
    }, this);
}
function _CategoryGridAnonymousAnonymous(child) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: `/${child.slug}`,
        className: "block text-sm text-gray-600 hover:text-orange-500 transition-colors",
        children: child.name
    }, child.id, false, {
        fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
        lineNumber: 80,
        columnNumber: 10
    }, this);
}
function _CategoryGridAnonymous(category) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: `/${category.slug}`,
        className: "group flex flex-col items-center p-3 md:p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all snap-start shrink-0 w-24 md:w-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-3xl md:text-4xl mb-2 md:mb-3 group-hover:scale-110 transition-transform",
                children: category.icon
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
                lineNumber: 83,
                columnNumber: 213
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-xs md:text-sm font-medium text-gray-700 text-center group-hover:text-orange-500 transition-colors leading-tight",
                children: category.name
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
                lineNumber: 83,
                columnNumber: 330
            }, this)
        ]
    }, category.id, true, {
        fileName: "[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx",
        lineNumber: 83,
        columnNumber: 10
    }, this);
}
function _CategoryGridCategoriesFilter(c) {
    return c.children && c.children.length > 0;
}
var _c;
__turbopack_context__.k.register(_c, "CategoryGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/ProductSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FlashSaleSection",
    ()=>FlashSaleSection,
    "HotProductsSection",
    ()=>HotProductsSection,
    "NewArrivalsSection",
    ()=>NewArrivalsSection,
    "ProductSection",
    ()=>ProductSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductCard.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
function ProductSection(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(33);
    if ($[0] !== "1c5d58e1975af63f9bb6b7f14b1a2cb8eb6caead061f04a49e30d7feebcca4b6") {
        for(let $i = 0; $i < 33; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1c5d58e1975af63f9bb6b7f14b1a2cb8eb6caead061f04a49e30d7feebcca4b6";
    }
    const { title, subtitle, products, viewAllLink, variant: t1, icon } = t0;
    const variant = t1 === undefined ? "default" : t1;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {
            default: "bg-white",
            "flash-sale": "bg-linear-to-r from-red-500 to-orange-500 text-white",
            "new-arrivals": "bg-linear-to-r from-blue-500 to-purple-500 text-white"
        };
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    const variantStyles = t2;
    const t3 = `py-8 md:py-12 ${variantStyles[variant]}`;
    let t4;
    if ($[2] !== icon || $[3] !== variant) {
        t4 = icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `p-1.5 md:p-2 rounded-lg ${variant === "default" ? "bg-orange-100 text-orange-500" : "bg-white/20 text-white"}`,
            children: icon
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 48,
            columnNumber: 18
        }, this);
        $[2] = icon;
        $[3] = variant;
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    const t5 = `text-lg md:text-2xl font-bold ${variant === "default" ? "text-gray-800" : "text-white"}`;
    let t6;
    if ($[5] !== t5 || $[6] !== title) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: t5,
            children: title
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 58,
            columnNumber: 10
        }, this);
        $[5] = t5;
        $[6] = title;
        $[7] = t6;
    } else {
        t6 = $[7];
    }
    let t7;
    if ($[8] !== subtitle || $[9] !== variant) {
        t7 = subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: `text-xs md:text-sm ${variant === "default" ? "text-gray-500" : "text-white/80"}`,
            children: subtitle
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 67,
            columnNumber: 22
        }, this);
        $[8] = subtitle;
        $[9] = variant;
        $[10] = t7;
    } else {
        t7 = $[10];
    }
    let t8;
    if ($[11] !== t6 || $[12] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t6,
                t7
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 76,
            columnNumber: 10
        }, this);
        $[11] = t6;
        $[12] = t7;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== t4 || $[15] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 md:gap-3",
            children: [
                t4,
                t8
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 85,
            columnNumber: 10
        }, this);
        $[14] = t4;
        $[15] = t8;
        $[16] = t9;
    } else {
        t9 = $[16];
    }
    let t10;
    if ($[17] !== variant || $[18] !== viewAllLink) {
        t10 = viewAllLink && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            href: viewAllLink,
            className: `flex items-center gap-1 font-medium transition-colors text-sm md:text-base ${variant === "default" ? "text-orange-500 hover:text-orange-600" : "text-white hover:text-white/80"}`,
            children: [
                "View All",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "→"
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
                    lineNumber: 94,
                    columnNumber: 250
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 94,
            columnNumber: 26
        }, this);
        $[17] = variant;
        $[18] = viewAllLink;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    if ($[20] !== t10 || $[21] !== t9) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between mb-6 md:mb-8",
            children: [
                t9,
                t10
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 103,
            columnNumber: 11
        }, this);
        $[20] = t10;
        $[21] = t9;
        $[22] = t11;
    } else {
        t11 = $[22];
    }
    let t12;
    if ($[23] !== products) {
        t12 = products.map(_ProductSectionProductsMap);
        $[23] = products;
        $[24] = t12;
    } else {
        t12 = $[24];
    }
    let t13;
    if ($[25] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4",
            children: t12
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 120,
            columnNumber: 11
        }, this);
        $[25] = t12;
        $[26] = t13;
    } else {
        t13 = $[26];
    }
    let t14;
    if ($[27] !== t11 || $[28] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container mx-auto px-4",
            children: [
                t11,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 128,
            columnNumber: 11
        }, this);
        $[27] = t11;
        $[28] = t13;
        $[29] = t14;
    } else {
        t14 = $[29];
    }
    let t15;
    if ($[30] !== t14 || $[31] !== t3) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: t3,
            children: t14
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 137,
            columnNumber: 11
        }, this);
        $[30] = t14;
        $[31] = t3;
        $[32] = t15;
    } else {
        t15 = $[32];
    }
    return t15;
}
_c = ProductSection;
// Flash Sale Section Component
function _ProductSectionProductsMap(product) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductCard"], {
        product: product,
        size: "medium"
    }, product.id, false, {
        fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
        lineNumber: 149,
        columnNumber: 10
    }, this);
}
function FlashSaleSection(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(8);
    if ($[0] !== "1c5d58e1975af63f9bb6b7f14b1a2cb8eb6caead061f04a49e30d7feebcca4b6") {
        for(let $i = 0; $i < 8; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1c5d58e1975af63f9bb6b7f14b1a2cb8eb6caead061f04a49e30d7feebcca4b6";
    }
    const { products } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-1.5 md:p-2 bg-white/20 rounded-lg",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                className: "w-5 h-5 md:w-6 md:h-6 text-white"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
                lineNumber: 164,
                columnNumber: 63
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 164,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 md:gap-3",
            children: [
                t1,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-white",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-lg md:text-2xl font-bold",
                            children: "Flash Sale"
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
                            lineNumber: 171,
                            columnNumber: 92
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-white/80 text-xs md:text-sm",
                            children: "Limited time offers - Ends in 12:30:45"
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
                            lineNumber: 171,
                            columnNumber: 153
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
                    lineNumber: 171,
                    columnNumber: 64
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 171,
            columnNumber: 10
        }, this);
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between mb-6 md:mb-8",
            children: [
                t2,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: "/flash-sale",
                    className: "flex items-center gap-1 text-white hover:text-white/80 transition-colors text-sm md:text-base",
                    children: [
                        "View All",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "→"
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
                            lineNumber: 178,
                            columnNumber: 217
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
                    lineNumber: 178,
                    columnNumber: 78
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 178,
            columnNumber: 10
        }, this);
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    let t4;
    if ($[4] !== products) {
        t4 = products.map(_FlashSaleSectionProductsMap);
        $[4] = products;
        $[5] = t4;
    } else {
        t4 = $[5];
    }
    let t5;
    if ($[6] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "py-8 md:py-12 bg-linear-to-r from-red-500 to-orange-500",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container mx-auto px-4",
                children: [
                    t3,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4",
                        children: t4
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
                        lineNumber: 193,
                        columnNumber: 131
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
                lineNumber: 193,
                columnNumber: 87
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 193,
            columnNumber: 10
        }, this);
        $[6] = t4;
        $[7] = t5;
    } else {
        t5 = $[7];
    }
    return t5;
}
_c1 = FlashSaleSection;
// Hot Products Section
function _FlashSaleSectionProductsMap(product) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductCard"], {
        product: product,
        size: "small"
    }, product.id, false, {
        fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
        lineNumber: 204,
        columnNumber: 10
    }, this);
}
function HotProductsSection(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "1c5d58e1975af63f9bb6b7f14b1a2cb8eb6caead061f04a49e30d7feebcca4b6") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1c5d58e1975af63f9bb6b7f14b1a2cb8eb6caead061f04a49e30d7feebcca4b6";
    }
    const { products } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
            className: "w-5 h-5"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 219,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== products) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProductSection, {
            title: "Top Selling",
            subtitle: "Most popular products this week",
            products: products,
            viewAllLink: "/product?sort=sales",
            icon: t1
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 226,
            columnNumber: 10
        }, this);
        $[2] = products;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c2 = HotProductsSection;
function NewArrivalsSection(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(4);
    if ($[0] !== "1c5d58e1975af63f9bb6b7f14b1a2cb8eb6caead061f04a49e30d7feebcca4b6") {
        for(let $i = 0; $i < 4; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1c5d58e1975af63f9bb6b7f14b1a2cb8eb6caead061f04a49e30d7feebcca4b6";
    }
    const { products } = t0;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
            className: "w-5 h-5"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 249,
            columnNumber: 10
        }, this);
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== products) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProductSection, {
            title: "New Arrivals",
            subtitle: "Fresh products just for you",
            products: products,
            viewAllLink: "/product?tag=new",
            icon: t1
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSection.tsx",
            lineNumber: 256,
            columnNumber: 10
        }, this);
        $[2] = products;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    return t2;
}
_c3 = NewArrivalsSection;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "ProductSection");
__turbopack_context__.k.register(_c1, "FlashSaleSection");
__turbopack_context__.k.register(_c2, "HotProductsSection");
__turbopack_context__.k.register(_c3, "NewArrivalsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/ProductGallery.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductGallery",
    ()=>ProductGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$in$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomIn$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/zoom-in.js [app-client] (ecmascript) <export default as ZoomIn>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function ProductGallery(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(52);
    if ($[0] !== "305eca2e28ac6e4bf951876a7584510d7d3cfc1e71bc41c4e9a9e33b02b247c2") {
        for(let $i = 0; $i < 52; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "305eca2e28ac6e4bf951876a7584510d7d3cfc1e71bc41c4e9a9e33b02b247c2";
    }
    const { product } = t0;
    const [selectedIndex, setSelectedIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isZoomed, setIsZoomed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [touchStart, setTouchStart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [touchEnd, setTouchEnd] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = ({
            "ProductGallery[onTouchStart]": (e)=>{
                setTouchEnd(null);
                setTouchStart(e.targetTouches[0].clientX);
            }
        })["ProductGallery[onTouchStart]"];
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const onTouchStart = t1;
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = ({
            "ProductGallery[onTouchMove]": (e_0)=>{
                setTouchEnd(e_0.targetTouches[0].clientX);
            }
        })["ProductGallery[onTouchMove]"];
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const onTouchMove = t2;
    let t3;
    if ($[3] !== product.images.length || $[4] !== touchEnd || $[5] !== touchStart) {
        t3 = ({
            "ProductGallery[onTouchEnd]": ()=>{
                if (!touchStart || !touchEnd) {
                    return;
                }
                const distance = touchStart - touchEnd;
                if (distance > 50) {
                    setSelectedIndex({
                        "ProductGallery[onTouchEnd > setSelectedIndex()]": (prev)=>prev === product.images.length - 1 ? 0 : prev + 1
                    }["ProductGallery[onTouchEnd > setSelectedIndex()]"]);
                } else {
                    if (distance < -50) {
                        setSelectedIndex({
                            "ProductGallery[onTouchEnd > setSelectedIndex()]": (prev_0)=>prev_0 === 0 ? product.images.length - 1 : prev_0 - 1
                        }["ProductGallery[onTouchEnd > setSelectedIndex()]"]);
                    }
                }
            }
        })["ProductGallery[onTouchEnd]"];
        $[3] = product.images.length;
        $[4] = touchEnd;
        $[5] = touchStart;
        $[6] = t3;
    } else {
        t3 = $[6];
    }
    const onTouchEnd = t3;
    let t4;
    if ($[7] !== product.images.length) {
        t4 = ({
            "ProductGallery[handlePrev]": ()=>{
                setSelectedIndex({
                    "ProductGallery[handlePrev > setSelectedIndex()]": (prev_1)=>prev_1 === 0 ? product.images.length - 1 : prev_1 - 1
                }["ProductGallery[handlePrev > setSelectedIndex()]"]);
            }
        })["ProductGallery[handlePrev]"];
        $[7] = product.images.length;
        $[8] = t4;
    } else {
        t4 = $[8];
    }
    const handlePrev = t4;
    let t5;
    if ($[9] !== product.images.length) {
        t5 = ({
            "ProductGallery[handleNext]": ()=>{
                setSelectedIndex({
                    "ProductGallery[handleNext > setSelectedIndex()]": (prev_2)=>prev_2 === product.images.length - 1 ? 0 : prev_2 + 1
                }["ProductGallery[handleNext > setSelectedIndex()]"]);
            }
        })["ProductGallery[handleNext]"];
        $[9] = product.images.length;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    const handleNext = t5;
    let t6;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "ProductGallery[<div>.onClick]": ()=>setIsZoomed(true)
        })["ProductGallery[<div>.onClick]"];
        $[11] = t6;
    } else {
        t6 = $[11];
    }
    const t7 = product.images[selectedIndex];
    let t8;
    if ($[12] !== product.name || $[13] !== t7) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: t7,
            alt: product.name,
            fill: true,
            className: "object-cover transition-transform duration-500 group-hover:scale-105",
            priority: true,
            sizes: "(max-width: 768px) 100vw, 50vw"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
            lineNumber: 122,
            columnNumber: 10
        }, this);
        $[12] = product.name;
        $[13] = t7;
        $[14] = t8;
    } else {
        t8 = $[14];
    }
    let t9;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-3 right-3 md:top-4 md:right-4 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zoom$2d$in$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ZoomIn$3e$__["ZoomIn"], {
                className: "w-5 h-5 text-gray-700"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                lineNumber: 131,
                columnNumber: 168
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
            lineNumber: 131,
            columnNumber: 10
        }, this);
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    let t10;
    if ($[16] !== handleNext || $[17] !== handlePrev || $[18] !== product.images.length) {
        t10 = product.images.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "ProductGallery[<button>.onClick]": (e_1)=>{
                            e_1.stopPropagation();
                            handlePrev();
                        }
                    }["ProductGallery[<button>.onClick]"],
                    className: "absolute left-2 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/90 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white hidden sm:flex",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                        className: "w-5 h-5 md:w-6 md:h-6 text-gray-700"
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                        lineNumber: 143,
                        columnNumber: 228
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                    lineNumber: 138,
                    columnNumber: 42
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "ProductGallery[<button>.onClick]": (e_2)=>{
                            e_2.stopPropagation();
                            handleNext();
                        }
                    }["ProductGallery[<button>.onClick]"],
                    className: "absolute right-2 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/90 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white hidden sm:flex",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                        className: "w-5 h-5 md:w-6 md:h-6 text-gray-700"
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                        lineNumber: 148,
                        columnNumber: 229
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                    lineNumber: 143,
                    columnNumber: 300
                }, this)
            ]
        }, void 0, true);
        $[16] = handleNext;
        $[17] = handlePrev;
        $[18] = product.images.length;
        $[19] = t10;
    } else {
        t10 = $[19];
    }
    let t11;
    if ($[20] !== handleNext || $[21] !== handlePrev || $[22] !== product.images.length) {
        t11 = product.images.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "ProductGallery[<button>.onClick]": (e_3)=>{
                            e_3.stopPropagation();
                            handlePrev();
                        }
                    }["ProductGallery[<button>.onClick]"],
                    className: "absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg sm:hidden touch-manipulation",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                        className: "w-5 h-5 text-gray-700"
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                        lineNumber: 163,
                        columnNumber: 167
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                    lineNumber: 158,
                    columnNumber: 42
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "ProductGallery[<button>.onClick]": (e_4)=>{
                            e_4.stopPropagation();
                            handleNext();
                        }
                    }["ProductGallery[<button>.onClick]"],
                    className: "absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg sm:hidden touch-manipulation",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                        className: "w-5 h-5 text-gray-700"
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                        lineNumber: 168,
                        columnNumber: 168
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                    lineNumber: 163,
                    columnNumber: 225
                }, this)
            ]
        }, void 0, true);
        $[20] = handleNext;
        $[21] = handlePrev;
        $[22] = product.images.length;
        $[23] = t11;
    } else {
        t11 = $[23];
    }
    let t12;
    if ($[24] !== product.originalPrice || $[25] !== product.price) {
        t12 = product.originalPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute top-3 left-3 md:top-4 md:left-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "bg-red-500 text-white text-xs md:text-sm font-bold px-2 md:px-3 py-1 md:py-1.5 rounded-lg",
                children: [
                    "-",
                    Math.round((1 - product.price / product.originalPrice) * 100),
                    "% OFF"
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                lineNumber: 178,
                columnNumber: 94
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
            lineNumber: 178,
            columnNumber: 36
        }, this);
        $[24] = product.originalPrice;
        $[25] = product.price;
        $[26] = t12;
    } else {
        t12 = $[26];
    }
    const t13 = selectedIndex + 1;
    let t14;
    if ($[27] !== product.images.length || $[28] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute bottom-3 left-1/2 -translate-x-1/2 sm:hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "bg-black/50 text-white text-xs px-3 py-1 rounded-full",
                children: [
                    t13,
                    " / ",
                    product.images.length
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                lineNumber: 188,
                columnNumber: 82
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
            lineNumber: 188,
            columnNumber: 11
        }, this);
        $[27] = product.images.length;
        $[28] = t13;
        $[29] = t14;
    } else {
        t14 = $[29];
    }
    let t15;
    if ($[30] !== onTouchEnd || $[31] !== t10 || $[32] !== t11 || $[33] !== t12 || $[34] !== t14 || $[35] !== t8) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative aspect-square bg-gray-100 rounded-xl overflow-hidden group cursor-zoom-in",
            onClick: t6,
            onTouchStart: onTouchStart,
            onTouchMove: onTouchMove,
            onTouchEnd: onTouchEnd,
            children: [
                t8,
                t9,
                t10,
                t11,
                t12,
                t14
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
            lineNumber: 197,
            columnNumber: 11
        }, this);
        $[30] = onTouchEnd;
        $[31] = t10;
        $[32] = t11;
        $[33] = t12;
        $[34] = t14;
        $[35] = t8;
        $[36] = t15;
    } else {
        t15 = $[36];
    }
    let t16;
    if ($[37] !== product.images || $[38] !== product.name || $[39] !== selectedIndex) {
        t16 = product.images.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex gap-2 md:gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide",
            children: product.images.map({
                "ProductGallery[product.images.map()]": (image, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "ProductGallery[product.images.map() > <button>.onClick]": ()=>setSelectedIndex(index)
                        }["ProductGallery[product.images.map() > <button>.onClick]"],
                        className: `relative w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all snap-start ${index === selectedIndex ? "border-orange-500 ring-2 ring-orange-200" : "border-gray-200 hover:border-gray-300"}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: image,
                            alt: `${product.name} - ${index + 1}`,
                            fill: true,
                            className: "object-cover",
                            sizes: "80px"
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                            lineNumber: 213,
                            columnNumber: 305
                        }, this)
                    }, index, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                        lineNumber: 211,
                        columnNumber: 67
                    }, this)
            }["ProductGallery[product.images.map()]"])
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
            lineNumber: 210,
            columnNumber: 40
        }, this);
        $[37] = product.images;
        $[38] = product.name;
        $[39] = selectedIndex;
        $[40] = t16;
    } else {
        t16 = $[40];
    }
    let t17;
    if ($[41] !== handleNext || $[42] !== handlePrev || $[43] !== isZoomed || $[44] !== product.images || $[45] !== product.name || $[46] !== selectedIndex) {
        t17 = isZoomed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 z-50 bg-black/90 flex items-center justify-center cursor-zoom-out p-4",
            onClick: {
                "ProductGallery[<div>.onClick]": ()=>setIsZoomed(false)
            }["ProductGallery[<div>.onClick]"],
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: {
                        "ProductGallery[<button>.onClick]": ()=>setIsZoomed(false)
                    }["ProductGallery[<button>.onClick]"],
                    className: "absolute top-4 right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10",
                    children: "✕"
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                    lineNumber: 226,
                    columnNumber: 41
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative w-full max-w-lg md:max-w-2xl aspect-square",
                    onClick: _ProductGalleryDivOnClick,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: product.images[selectedIndex],
                        alt: product.name,
                        fill: true,
                        className: "object-contain",
                        sizes: "(max-width: 768px) 100vw, 50vw"
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                        lineNumber: 228,
                        columnNumber: 277
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                    lineNumber: 228,
                    columnNumber: 172
                }, this),
                product.images.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: {
                                "ProductGallery[<button>.onClick]": (e_6)=>{
                                    e_6.stopPropagation();
                                    handlePrev();
                                }
                            }["ProductGallery[<button>.onClick]"],
                            className: "absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                className: "w-6 h-6 md:w-8 md:h-8"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                                lineNumber: 233,
                                columnNumber: 152
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                            lineNumber: 228,
                            columnNumber: 457
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: {
                                "ProductGallery[<button>.onClick]": (e_7)=>{
                                    e_7.stopPropagation();
                                    handleNext();
                                }
                            }["ProductGallery[<button>.onClick]"],
                            className: "absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                className: "w-6 h-6 md:w-8 md:h-8"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                                lineNumber: 238,
                                columnNumber: 153
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                            lineNumber: 233,
                            columnNumber: 210
                        }, this)
                    ]
                }, void 0, true),
                product.images.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2",
                    children: product.images.map({
                        "ProductGallery[product.images.map()]": (image_0, index_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: {
                                    "ProductGallery[product.images.map() > <button>.onClick]": (e_8)=>{
                                        e_8.stopPropagation();
                                        setSelectedIndex(index_0);
                                    }
                                }["ProductGallery[product.images.map() > <button>.onClick]"],
                                className: `relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${index_0 === selectedIndex ? "border-orange-500" : "border-white/30 hover:border-white/60"}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: image_0,
                                    alt: `${product.name} - ${index_0 + 1}`,
                                    fill: true,
                                    className: "object-cover",
                                    sizes: "48px"
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                                    lineNumber: 244,
                                    columnNumber: 250
                                }, this)
                            }, index_0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                                lineNumber: 239,
                                columnNumber: 73
                            }, this)
                    }["ProductGallery[product.images.map()]"])
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
                    lineNumber: 238,
                    columnNumber: 246
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
            lineNumber: 224,
            columnNumber: 23
        }, this);
        $[41] = handleNext;
        $[42] = handlePrev;
        $[43] = isZoomed;
        $[44] = product.images;
        $[45] = product.name;
        $[46] = selectedIndex;
        $[47] = t17;
    } else {
        t17 = $[47];
    }
    let t18;
    if ($[48] !== t15 || $[49] !== t16 || $[50] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-3 md:space-y-4",
            children: [
                t15,
                t16,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductGallery.tsx",
            lineNumber: 258,
            columnNumber: 11
        }, this);
        $[48] = t15;
        $[49] = t16;
        $[50] = t17;
        $[51] = t18;
    } else {
        t18 = $[51];
    }
    return t18;
}
_s(ProductGallery, "86ol8lyjLeRypWUZHWVLDqDJK68=");
_c = ProductGallery;
function _ProductGalleryDivOnClick(e_5) {
    return e_5.stopPropagation();
}
var _c;
__turbopack_context__.k.register(_c, "ProductGallery");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/ProductInfo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductInfo",
    ()=>ProductInfo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next-intl@4.8.3_next@16.1.6_37ed9ee632065aec1187a1981ea3a294/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/use-intl@4.8.3_react@19.2.3/node_modules/use-intl/dist/esm/development/react.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/share-2.js [app-client] (ecmascript) <export default as Share2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/shield.js [app-client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/truck.js [app-client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/message-circle.js [app-client] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/types.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function ProductInfo(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(162);
    if ($[0] !== "1acadfffd0081f61e11e0ec4e442b07965a263219e8b082113b29abb0fa5ad89") {
        for(let $i = 0; $i < 162; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "1acadfffd0081f61e11e0ec4e442b07965a263219e8b082113b29abb0fa5ad89";
    }
    const { product, selectedSpecs, finalPrice, quantity, onQuantityChange, onAddToCart, onBuyNow } = t0;
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("Ecommerce.product");
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    const { toggleFavorite, isFavorite } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"])();
    const [showAddedToast, setShowAddedToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isFav = isFavorite(product.id);
    let t1;
    if ($[1] !== product.originalPrice || $[2] !== product.price) {
        t1 = product.originalPrice ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateDiscount"])(product.originalPrice, product.price) : 0;
        $[1] = product.originalPrice;
        $[2] = product.price;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const discount = t1;
    let t2;
    if ($[4] !== product.id || $[5] !== toggleFavorite) {
        t2 = ({
            "ProductInfo[handleToggleFavorite]": ()=>{
                toggleFavorite(product.id);
            }
        })["ProductInfo[handleToggleFavorite]"];
        $[4] = product.id;
        $[5] = toggleFavorite;
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    const handleToggleFavorite = t2;
    let t3;
    if ($[7] !== product.description || $[8] !== product.name) {
        t3 = ({
            "ProductInfo[handleShare]": async ()=>{
                if (navigator.share) {
                    await navigator.share({
                        title: product.name,
                        text: product.description,
                        url: window.location.href
                    });
                } else {
                    await navigator.clipboard.writeText(window.location.href);
                    alert("Link copied to clipboard!");
                }
            }
        })["ProductInfo[handleShare]"];
        $[7] = product.description;
        $[8] = product.name;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    const handleShare = t3;
    let t4;
    if ($[10] !== onAddToCart) {
        t4 = ({
            "ProductInfo[handleAddToCart]": ()=>{
                onAddToCart();
                setShowAddedToast(true);
                setTimeout({
                    "ProductInfo[handleAddToCart > setTimeout()]": ()=>setShowAddedToast(false)
                }["ProductInfo[handleAddToCart > setTimeout()]"], 2000);
            }
        })["ProductInfo[handleAddToCart]"];
        $[10] = onAddToCart;
        $[11] = t4;
    } else {
        t4 = $[11];
    }
    const handleAddToCart = t4;
    [
        5,
        4,
        3,
        2,
        1
    ].map(_ProductInfoAnonymous);
    const t5 = `/${locale}`;
    let t6;
    if ($[12] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: t5,
            className: "hover:text-orange-500",
            children: "Home"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 112,
            columnNumber: 10
        }, this);
        $[12] = t5;
        $[13] = t6;
    } else {
        t6 = $[13];
    }
    let t7;
    if ($[14] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "mx-2",
            children: "/"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 120,
            columnNumber: 10
        }, this);
        $[14] = t7;
    } else {
        t7 = $[14];
    }
    const t8 = `/${locale}`;
    let t9;
    if ($[15] !== product.category.name || $[16] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: t8,
            className: "hover:text-orange-500",
            children: product.category.name
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 128,
            columnNumber: 10
        }, this);
        $[15] = product.category.name;
        $[16] = t8;
        $[17] = t9;
    } else {
        t9 = $[17];
    }
    let t10;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "mx-2",
            children: "/"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 137,
            columnNumber: 11
        }, this);
        $[18] = t10;
    } else {
        t10 = $[18];
    }
    let t11;
    if ($[19] !== product.name) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-gray-800",
            children: product.name
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 144,
            columnNumber: 11
        }, this);
        $[19] = product.name;
        $[20] = t11;
    } else {
        t11 = $[20];
    }
    let t12;
    if ($[21] !== t11 || $[22] !== t6 || $[23] !== t9) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            className: "text-sm text-gray-500",
            children: [
                t6,
                t7,
                t9,
                t10,
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 152,
            columnNumber: 11
        }, this);
        $[21] = t11;
        $[22] = t6;
        $[23] = t9;
        $[24] = t12;
    } else {
        t12 = $[24];
    }
    let t13;
    if ($[25] !== product.name) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-2xl md:text-3xl font-bold text-gray-900 leading-tight",
            children: product.name
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 162,
            columnNumber: 11
        }, this);
        $[25] = product.name;
        $[26] = t13;
    } else {
        t13 = $[26];
    }
    let t14;
    if ($[27] !== product.tags) {
        t14 = product.tags.includes("bestseller") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-1 rounded",
            children: "Best Seller"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 170,
            columnNumber: 50
        }, this);
        $[27] = product.tags;
        $[28] = t14;
    } else {
        t14 = $[28];
    }
    let t15;
    if ($[29] !== product.tags) {
        t15 = product.tags.includes("new") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "bg-green-100 text-green-600 text-xs font-semibold px-2 py-1 rounded",
            children: "New Arrival"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 178,
            columnNumber: 43
        }, this);
        $[29] = product.tags;
        $[30] = t15;
    } else {
        t15 = $[30];
    }
    let t16;
    if ($[31] !== product.tags) {
        t16 = product.tags.includes("hot") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded",
            children: "Hot Sale"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 186,
            columnNumber: 43
        }, this);
        $[31] = product.tags;
        $[32] = t16;
    } else {
        t16 = $[32];
    }
    let t17;
    if ($[33] !== t14 || $[34] !== t15 || $[35] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap gap-2 mt-3",
            children: [
                t14,
                t15,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 194,
            columnNumber: 11
        }, this);
        $[33] = t14;
        $[34] = t15;
        $[35] = t16;
        $[36] = t17;
    } else {
        t17 = $[36];
    }
    let t18;
    if ($[37] !== t13 || $[38] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t13,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 204,
            columnNumber: 11
        }, this);
        $[37] = t13;
        $[38] = t17;
        $[39] = t18;
    } else {
        t18 = $[39];
    }
    let t19;
    if ($[40] === Symbol.for("react.memo_cache_sentinel")) {
        t19 = Array.from({
            length: 5
        });
        $[40] = t19;
    } else {
        t19 = $[40];
    }
    let t20;
    if ($[41] !== product.rating) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1",
            children: [
                t19.map({
                    "ProductInfo[(anonymous)()]": (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                            className: `w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`
                        }, i, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                            lineNumber: 223,
                            columnNumber: 49
                        }, this)
                }["ProductInfo[(anonymous)()]"]),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "ml-1 font-semibold text-gray-900",
                    children: product.rating
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 224,
                    columnNumber: 40
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 222,
            columnNumber: 11
        }, this);
        $[41] = product.rating;
        $[42] = t20;
    } else {
        t20 = $[42];
    }
    let t21;
    if ($[43] !== product.reviewCount) {
        t21 = product.reviewCount.toLocaleString();
        $[43] = product.reviewCount;
        $[44] = t21;
    } else {
        t21 = $[44];
    }
    let t22;
    if ($[45] !== product.reviewCount || $[46] !== t) {
        t22 = t("reviews", {
            count: product.reviewCount
        });
        $[45] = product.reviewCount;
        $[46] = t;
        $[47] = t22;
    } else {
        t22 = $[47];
    }
    let t23;
    if ($[48] !== t21 || $[49] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: "#reviews",
            className: "text-gray-500 hover:text-orange-500",
            children: [
                t21,
                " ",
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 251,
            columnNumber: 11
        }, this);
        $[48] = t21;
        $[49] = t22;
        $[50] = t23;
    } else {
        t23 = $[50];
    }
    let t24;
    if ($[51] === Symbol.for("react.memo_cache_sentinel")) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-gray-300",
            children: "|"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 260,
            columnNumber: 11
        }, this);
        $[51] = t24;
    } else {
        t24 = $[51];
    }
    let t25;
    if ($[52] !== product.soldCount) {
        t25 = product.soldCount.toLocaleString();
        $[52] = product.soldCount;
        $[53] = t25;
    } else {
        t25 = $[53];
    }
    let t26;
    if ($[54] !== product.soldCount || $[55] !== t) {
        t26 = t("soldCount", {
            count: product.soldCount
        });
        $[54] = product.soldCount;
        $[55] = t;
        $[56] = t26;
    } else {
        t26 = $[56];
    }
    let t27;
    if ($[57] !== t25 || $[58] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-gray-600",
            children: [
                t25,
                " ",
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 286,
            columnNumber: 11
        }, this);
        $[57] = t25;
        $[58] = t26;
        $[59] = t27;
    } else {
        t27 = $[59];
    }
    let t28;
    if ($[60] !== t20 || $[61] !== t23 || $[62] !== t27) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap items-center gap-4 text-sm",
            children: [
                t20,
                t23,
                t24,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 295,
            columnNumber: 11
        }, this);
        $[60] = t20;
        $[61] = t23;
        $[62] = t27;
        $[63] = t28;
    } else {
        t28 = $[63];
    }
    let t29;
    if ($[64] !== finalPrice || $[65] !== product.currency) {
        t29 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(finalPrice, product.currency);
        $[64] = finalPrice;
        $[65] = product.currency;
        $[66] = t29;
    } else {
        t29 = $[66];
    }
    let t30;
    if ($[67] !== t29) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-4xl font-bold text-red-500",
            children: t29
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 314,
            columnNumber: 11
        }, this);
        $[67] = t29;
        $[68] = t30;
    } else {
        t30 = $[68];
    }
    let t31;
    if ($[69] !== discount || $[70] !== product.currency || $[71] !== product.originalPrice) {
        t31 = product.originalPrice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xl text-gray-400 line-through",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatPrice"])(product.originalPrice, product.currency)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 322,
                    columnNumber: 38
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "bg-red-500 text-white text-sm font-bold px-2 py-0.5 rounded",
                    children: [
                        "Save ",
                        discount,
                        "%"
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 322,
                    columnNumber: 152
                }, this)
            ]
        }, void 0, true);
        $[69] = discount;
        $[70] = product.currency;
        $[71] = product.originalPrice;
        $[72] = t31;
    } else {
        t31 = $[72];
    }
    let t32;
    if ($[73] !== t30 || $[74] !== t31) {
        t32 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-baseline gap-3",
            children: [
                t30,
                t31
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 332,
            columnNumber: 11
        }, this);
        $[73] = t30;
        $[74] = t31;
        $[75] = t32;
    } else {
        t32 = $[75];
    }
    let t33;
    if ($[76] === Symbol.for("react.memo_cache_sentinel")) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-gray-500",
            children: "Tax included. Free shipping on orders over $50"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 341,
            columnNumber: 11
        }, this);
        $[76] = t33;
    } else {
        t33 = $[76];
    }
    let t34;
    if ($[77] !== t32) {
        t34 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-5 space-y-2",
            children: [
                t32,
                t33
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 348,
            columnNumber: 11
        }, this);
        $[77] = t32;
        $[78] = t34;
    } else {
        t34 = $[78];
    }
    let t35;
    if ($[79] !== selectedSpecs) {
        t35 = Object.keys(selectedSpecs).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gray-50 rounded-lg p-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-gray-600 mb-2",
                    children: "Selected Options:"
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 356,
                    columnNumber: 95
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap gap-2",
                    children: Object.entries(selectedSpecs).map(_ProductInfoAnonymous2)
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 356,
                    columnNumber: 158
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 356,
            columnNumber: 52
        }, this);
        $[79] = selectedSpecs;
        $[80] = t35;
    } else {
        t35 = $[80];
    }
    let t36;
    if ($[81] === Symbol.for("react.memo_cache_sentinel")) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            className: "block text-sm font-medium text-gray-700 mb-2",
            children: "Quantity"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 364,
            columnNumber: 11
        }, this);
        $[81] = t36;
    } else {
        t36 = $[81];
    }
    let t37;
    if ($[82] !== onQuantityChange || $[83] !== quantity) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "ProductInfo[<button>.onClick]": ()=>onQuantityChange(Math.max(1, quantity - 1))
            }["ProductInfo[<button>.onClick]"],
            className: "px-4 py-2 border border-gray-300 rounded-l-lg hover:bg-gray-100 transition-colors",
            children: "-"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 371,
            columnNumber: 11
        }, this);
        $[82] = onQuantityChange;
        $[83] = quantity;
        $[84] = t37;
    } else {
        t37 = $[84];
    }
    let t38;
    if ($[85] !== onQuantityChange) {
        t38 = ({
            "ProductInfo[<input>.onChange]": (e)=>onQuantityChange(Math.max(1, parseInt(e.target.value) || 1))
        })["ProductInfo[<input>.onChange]"];
        $[85] = onQuantityChange;
        $[86] = t38;
    } else {
        t38 = $[86];
    }
    let t39;
    if ($[87] !== quantity || $[88] !== t38) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "number",
            value: quantity,
            onChange: t38,
            className: "w-20 py-2 border-y border-gray-300 text-center focus:outline-none focus:ring-2 focus:ring-orange-500",
            min: 1
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 392,
            columnNumber: 11
        }, this);
        $[87] = quantity;
        $[88] = t38;
        $[89] = t39;
    } else {
        t39 = $[89];
    }
    let t40;
    if ($[90] !== onQuantityChange || $[91] !== quantity) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "ProductInfo[<button>.onClick]": ()=>onQuantityChange(quantity + 1)
            }["ProductInfo[<button>.onClick]"],
            className: "px-4 py-2 border border-gray-300 rounded-r-lg hover:bg-gray-100 transition-colors",
            children: "+"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 401,
            columnNumber: 11
        }, this);
        $[90] = onQuantityChange;
        $[91] = quantity;
        $[92] = t40;
    } else {
        t40 = $[92];
    }
    const t41 = product.minOrder > 1 && `MOQ: ${product.minOrder} pcs`;
    let t42;
    if ($[93] !== t41) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "ml-4 text-sm text-gray-500",
            children: t41
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 413,
            columnNumber: 11
        }, this);
        $[93] = t41;
        $[94] = t42;
    } else {
        t42 = $[94];
    }
    let t43;
    if ($[95] !== t37 || $[96] !== t39 || $[97] !== t40 || $[98] !== t42) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t36,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center",
                    children: [
                        t37,
                        t39,
                        t40,
                        t42
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 421,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 421,
            columnNumber: 11
        }, this);
        $[95] = t37;
        $[96] = t39;
        $[97] = t40;
        $[98] = t42;
        $[99] = t43;
    } else {
        t43 = $[99];
    }
    let t44;
    if ($[100] === Symbol.for("react.memo_cache_sentinel")) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "w-5 h-5",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: 2,
                d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                lineNumber: 432,
                columnNumber: 90
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 432,
            columnNumber: 11
        }, this);
        $[100] = t44;
    } else {
        t44 = $[100];
    }
    let t45;
    if ($[101] !== t) {
        t45 = t("addToCart");
        $[101] = t;
        $[102] = t45;
    } else {
        t45 = $[102];
    }
    let t46;
    if ($[103] !== handleAddToCart || $[104] !== t45) {
        t46 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleAddToCart,
            className: "flex-1 min-w-[160px] py-4 px-8 border-2 border-orange-500 text-orange-500 font-semibold rounded-xl hover:bg-orange-50 transition-colors flex items-center justify-center gap-2",
            children: [
                t44,
                t45
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 447,
            columnNumber: 11
        }, this);
        $[103] = handleAddToCart;
        $[104] = t45;
        $[105] = t46;
    } else {
        t46 = $[105];
    }
    let t47;
    if ($[106] === Symbol.for("react.memo_cache_sentinel")) {
        t47 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "w-5 h-5",
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: 2,
                d: "M13 10V3L4 14h7v7l9-11h-7z"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                lineNumber: 456,
                columnNumber: 90
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 456,
            columnNumber: 11
        }, this);
        $[106] = t47;
    } else {
        t47 = $[106];
    }
    let t48;
    if ($[107] !== t) {
        t48 = t("buyNow");
        $[107] = t;
        $[108] = t48;
    } else {
        t48 = $[108];
    }
    let t49;
    if ($[109] !== onBuyNow || $[110] !== t48) {
        t49 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onBuyNow,
            className: "flex-1 min-w-[160px] py-4 px-8 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-red-600 transition-all shadow-lg shadow-orange-200 flex items-center justify-center gap-2",
            children: [
                t47,
                t48
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 471,
            columnNumber: 11
        }, this);
        $[109] = onBuyNow;
        $[110] = t48;
        $[111] = t49;
    } else {
        t49 = $[111];
    }
    const t50 = `p-4 rounded-xl border-2 transition-colors ${isFav ? "border-red-500 bg-red-50 text-red-500" : "border-gray-300 hover:border-red-300 hover:bg-red-50"}`;
    const t51 = `w-6 h-6 ${isFav ? "fill-current" : ""}`;
    let t52;
    if ($[112] !== t51) {
        t52 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
            className: t51
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 482,
            columnNumber: 11
        }, this);
        $[112] = t51;
        $[113] = t52;
    } else {
        t52 = $[113];
    }
    let t53;
    if ($[114] !== handleToggleFavorite || $[115] !== t50 || $[116] !== t52) {
        t53 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleToggleFavorite,
            className: t50,
            children: t52
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 490,
            columnNumber: 11
        }, this);
        $[114] = handleToggleFavorite;
        $[115] = t50;
        $[116] = t52;
        $[117] = t53;
    } else {
        t53 = $[117];
    }
    let t54;
    if ($[118] === Symbol.for("react.memo_cache_sentinel")) {
        t54 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"], {
            className: "w-6 h-6"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 500,
            columnNumber: 11
        }, this);
        $[118] = t54;
    } else {
        t54 = $[118];
    }
    let t55;
    if ($[119] !== handleShare) {
        t55 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleShare,
            className: "p-4 rounded-xl border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors",
            children: t54
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 507,
            columnNumber: 11
        }, this);
        $[119] = handleShare;
        $[120] = t55;
    } else {
        t55 = $[120];
    }
    let t56;
    if ($[121] !== t46 || $[122] !== t49 || $[123] !== t53 || $[124] !== t55) {
        t56 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap gap-4",
            children: [
                t46,
                t49,
                t53,
                t55
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 515,
            columnNumber: 11
        }, this);
        $[121] = t46;
        $[122] = t49;
        $[123] = t53;
        $[124] = t55;
        $[125] = t56;
    } else {
        t56 = $[125];
    }
    let t57;
    if ($[126] !== showAddedToast || $[127] !== t) {
        t57 = showAddedToast && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce z-50",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                    className: "w-5 h-5 text-green-400"
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 526,
                    columnNumber: 186
                }, this),
                t("addedToCart")
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 526,
            columnNumber: 29
        }, this);
        $[126] = showAddedToast;
        $[127] = t;
        $[128] = t57;
    } else {
        t57 = $[128];
    }
    let t58;
    if ($[129] === Symbol.for("react.memo_cache_sentinel")) {
        t58 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
            className: "w-5 h-5 text-green-500"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 535,
            columnNumber: 11
        }, this);
        $[129] = t58;
    } else {
        t58 = $[129];
    }
    let t59;
    if ($[130] !== t) {
        t59 = t("securePayment");
        $[130] = t;
        $[131] = t59;
    } else {
        t59 = $[131];
    }
    let t60;
    if ($[132] !== t59) {
        t60 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 text-sm text-gray-600",
            children: [
                t58,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: t59
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 550,
                    columnNumber: 79
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 550,
            columnNumber: 11
        }, this);
        $[132] = t59;
        $[133] = t60;
    } else {
        t60 = $[133];
    }
    let t61;
    if ($[134] === Symbol.for("react.memo_cache_sentinel")) {
        t61 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"], {
            className: "w-5 h-5 text-blue-500"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 558,
            columnNumber: 11
        }, this);
        $[134] = t61;
    } else {
        t61 = $[134];
    }
    let t62;
    if ($[135] !== t) {
        t62 = t("fastShipping");
        $[135] = t;
        $[136] = t62;
    } else {
        t62 = $[136];
    }
    let t63;
    if ($[137] !== t62) {
        t63 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 text-sm text-gray-600",
            children: [
                t61,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: t62
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 573,
                    columnNumber: 79
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 573,
            columnNumber: 11
        }, this);
        $[137] = t62;
        $[138] = t63;
    } else {
        t63 = $[138];
    }
    let t64;
    if ($[139] === Symbol.for("react.memo_cache_sentinel")) {
        t64 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
            className: "w-5 h-5 text-orange-500"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 581,
            columnNumber: 11
        }, this);
        $[139] = t64;
    } else {
        t64 = $[139];
    }
    let t65;
    if ($[140] !== t) {
        t65 = t("easyReturns");
        $[140] = t;
        $[141] = t65;
    } else {
        t65 = $[141];
    }
    let t66;
    if ($[142] !== t65) {
        t66 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 text-sm text-gray-600",
            children: [
                t64,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: t65
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                    lineNumber: 596,
                    columnNumber: 79
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 596,
            columnNumber: 11
        }, this);
        $[142] = t65;
        $[143] = t66;
    } else {
        t66 = $[143];
    }
    let t67;
    if ($[144] !== t60 || $[145] !== t63 || $[146] !== t66) {
        t67 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t",
            children: [
                t60,
                t63,
                t66
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 604,
            columnNumber: 11
        }, this);
        $[144] = t60;
        $[145] = t63;
        $[146] = t66;
        $[147] = t67;
    } else {
        t67 = $[147];
    }
    let t68;
    if ($[148] !== product.supplier || $[149] !== t) {
        t68 = product.supplier && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gray-50 rounded-xl p-5",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-14 h-14 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center text-white font-bold text-xl",
                        children: product.supplier.name.charAt(0)
                    }, void 0, false, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                        lineNumber: 614,
                        columnNumber: 114
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "font-semibold text-gray-900",
                                        children: product.supplier.name
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                        lineNumber: 614,
                                        columnNumber: 363
                                    }, this),
                                    product.supplier.verified && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "bg-blue-100 text-blue-600 text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                className: "w-3 h-3"
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                                lineNumber: 614,
                                                columnNumber: 578
                                            }, this),
                                            t("verified")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                        lineNumber: 614,
                                        columnNumber: 465
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                lineNumber: 614,
                                columnNumber: 322
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4 mt-2 text-sm text-gray-600",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "flex items-center gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                className: "w-4 h-4 text-yellow-400 fill-current"
                                            }, void 0, false, {
                                                fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                                lineNumber: 614,
                                                columnNumber: 752
                                            }, this),
                                            product.supplier.rating
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                        lineNumber: 614,
                                        columnNumber: 710
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "|"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                        lineNumber: 614,
                                        columnNumber: 841
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            product.supplier.responseRate,
                                            "% ",
                                            t("responseRate")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                        lineNumber: 614,
                                        columnNumber: 855
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "|"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                        lineNumber: 614,
                                        columnNumber: 920
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            product.supplier.transactionVolume,
                                            " ",
                                            t("transactions")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                        lineNumber: 614,
                                        columnNumber: 934
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                lineNumber: 614,
                                columnNumber: 642
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                        lineNumber: 614,
                        columnNumber: 298
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "px-4 py-2 border border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 transition-colors text-sm font-medium",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                className: "w-4 h-4 inline mr-1"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                                lineNumber: 614,
                                columnNumber: 1154
                            }, this),
                            t("contact")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                        lineNumber: 614,
                        columnNumber: 1015
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                lineNumber: 614,
                columnNumber: 74
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 614,
            columnNumber: 31
        }, this);
        $[148] = product.supplier;
        $[149] = t;
        $[150] = t68;
    } else {
        t68 = $[150];
    }
    let t69;
    if ($[151] !== t12 || $[152] !== t18 || $[153] !== t28 || $[154] !== t34 || $[155] !== t35 || $[156] !== t43 || $[157] !== t56 || $[158] !== t57 || $[159] !== t67 || $[160] !== t68) {
        t69 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-6",
            children: [
                t12,
                t18,
                t28,
                t34,
                t35,
                t43,
                t56,
                t57,
                t67,
                t68
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
            lineNumber: 623,
            columnNumber: 11
        }, this);
        $[151] = t12;
        $[152] = t18;
        $[153] = t28;
        $[154] = t34;
        $[155] = t35;
        $[156] = t43;
        $[157] = t56;
        $[158] = t57;
        $[159] = t67;
        $[160] = t68;
        $[161] = t69;
    } else {
        t69 = $[161];
    }
    return t69;
}
_s(ProductInfo, "4SuCqUiy2jL4PquHg0caKqh6rZk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"]
    ];
});
_c = ProductInfo;
function _ProductInfoAnonymous2(t0) {
    const [key, value] = t0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "bg-white border border-gray-200 text-sm px-3 py-1 rounded-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-gray-500",
                children: [
                    key,
                    ":"
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
                lineNumber: 642,
                columnNumber: 101
            }, this),
            " ",
            value
        ]
    }, key, true, {
        fileName: "[project]/templates/next/src/components/ecommerce/ProductInfo.tsx",
        lineNumber: 642,
        columnNumber: 10
    }, this);
}
function _ProductInfoAnonymous(star) {
    const percent = star === 5 ? 75 : star === 4 ? 15 : star === 3 ? 6 : star === 2 ? 2 : 2;
    return {
        star,
        percent
    };
}
var _c;
__turbopack_context__.k.register(_c, "ProductInfo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductSpecs",
    ()=>ProductSpecs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next-intl@4.8.3_next@16.1.6_37ed9ee632065aec1187a1981ea3a294/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function ProductSpecs(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(20);
    if ($[0] !== "5bdc22b3498ba33a2dc5776a8dbb969e62987f3f166623c727a1d16376d515dc") {
        for(let $i = 0; $i < 20; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "5bdc22b3498ba33a2dc5776a8dbb969e62987f3f166623c727a1d16376d515dc";
    }
    const { product, selectedSpecs, onSpecChange } = t0;
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("Ecommerce.product");
    if (!product.specifications || product.specifications.length === 0) {
        return null;
    }
    let t1;
    if ($[1] !== t) {
        t1 = t("specifications");
        $[1] = t;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    if ($[3] !== t1) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-lg font-semibold text-gray-900",
            children: t1
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
            lineNumber: 39,
            columnNumber: 10
        }, this);
        $[3] = t1;
        $[4] = t2;
    } else {
        t2 = $[4];
    }
    let t3;
    if ($[5] !== onSpecChange || $[6] !== product.specifications || $[7] !== selectedSpecs || $[8] !== t) {
        let t4;
        if ($[10] !== onSpecChange || $[11] !== selectedSpecs || $[12] !== t) {
            t4 = ({
                "ProductSpecs[product.specifications.map()]": (spec)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-sm font-medium text-gray-700",
                                        children: spec.name
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                                        lineNumber: 50,
                                        columnNumber: 157
                                    }, this),
                                    selectedSpecs[spec.name] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-orange-500",
                                        children: [
                                            t("selectedOptions"),
                                            ": ",
                                            selectedSpecs[spec.name]
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                                        lineNumber: 50,
                                        columnNumber: 258
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                                lineNumber: 50,
                                columnNumber: 106
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-2",
                                children: spec.options.map({
                                    "ProductSpecs[product.specifications.map() > spec.options.map()]": (option)=>{
                                        const isSelected = selectedSpecs[spec.name] === option.value;
                                        const isDisabled = option.inStock === false;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: {
                                                "ProductSpecs[product.specifications.map() > spec.options.map() > <button>.onClick]": ()=>!isDisabled && onSpecChange(spec.name, option.value)
                                            }["ProductSpecs[product.specifications.map() > spec.options.map() > <button>.onClick]"],
                                            disabled: isDisabled,
                                            className: `
                    relative px-4 py-2.5 rounded-lg border-2 text-sm font-medium transition-all
                    ${isDisabled ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed" : isSelected ? "border-orange-500 bg-orange-50 text-orange-700" : "border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:bg-orange-50"}
                  `,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        option.label,
                                                        option.priceAdjustment !== undefined && option.priceAdjustment !== 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-orange-500",
                                                            children: [
                                                                option.priceAdjustment > 0 ? "+" : "",
                                                                "$",
                                                                option.priceAdjustment
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                                                            lineNumber: 59,
                                                            columnNumber: 151
                                                        }, this),
                                                        isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                            className: "w-4 h-4 text-orange-500"
                                                        }, void 0, false, {
                                                            fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                                                            lineNumber: 59,
                                                            columnNumber: 280
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                                                    lineNumber: 59,
                                                    columnNumber: 22
                                                }, this),
                                                isDisabled && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute inset-0 flex items-center justify-center bg-gray-200/60 rounded-lg text-xs font-medium text-gray-500",
                                                    children: t("outOfStockOption")
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                                                    lineNumber: 59,
                                                    columnNumber: 348
                                                }, this)
                                            ]
                                        }, option.value, true, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                                            lineNumber: 54,
                                            columnNumber: 24
                                        }, this);
                                    }
                                }["ProductSpecs[product.specifications.map() > spec.options.map()]"])
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                                lineNumber: 50,
                                columnNumber: 364
                            }, this)
                        ]
                    }, spec.name, true, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
                        lineNumber: 50,
                        columnNumber: 63
                    }, this)
            })["ProductSpecs[product.specifications.map()]"];
            $[10] = onSpecChange;
            $[11] = selectedSpecs;
            $[12] = t;
            $[13] = t4;
        } else {
            t4 = $[13];
        }
        t3 = product.specifications.map(t4);
        $[5] = onSpecChange;
        $[6] = product.specifications;
        $[7] = selectedSpecs;
        $[8] = t;
        $[9] = t3;
    } else {
        t3 = $[9];
    }
    let t4;
    if ($[14] !== product.specifications) {
        t4 = product.specifications.some(_ProductSpecsProductSpecificationsSome) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-gray-500",
            children: "Some options may have limited availability or be out of stock."
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
            lineNumber: 81,
            columnNumber: 81
        }, this);
        $[14] = product.specifications;
        $[15] = t4;
    } else {
        t4 = $[15];
    }
    let t5;
    if ($[16] !== t2 || $[17] !== t3 || $[18] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-6",
            children: [
                t2,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx",
            lineNumber: 89,
            columnNumber: 10
        }, this);
        $[16] = t2;
        $[17] = t3;
        $[18] = t4;
        $[19] = t5;
    } else {
        t5 = $[19];
    }
    return t5;
}
_s(ProductSpecs, "h6+q2O3NJKPY5uL0BIJGLIanww8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c = ProductSpecs;
function _ProductSpecsProductSpecificationsSome(spec_0) {
    return spec_0.options.some(_ProductSpecsProductSpecificationsSomeSpec_0OptionsSome);
}
function _ProductSpecsProductSpecificationsSomeSpec_0OptionsSome(opt) {
    return opt.inStock === false;
}
var _c;
__turbopack_context__.k.register(_c, "ProductSpecs");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/ProductReviews.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductReviews",
    ()=>ProductReviews
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next-intl@4.8.3_next@16.1.6_37ed9ee632065aec1187a1981ea3a294/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/thumbs-up.js [app-client] (ecmascript) <export default as ThumbsUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$images$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Images$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/images.js [app-client] (ecmascript) <export default as Images>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/lucide-react@0.468.0_react@19.2.3/node_modules/lucide-react/dist/esm/icons/chevron-up.js [app-client] (ecmascript) <export default as ChevronUp>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function ProductReviews(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(66);
    if ($[0] !== "eb2c638dddaa2ef012dd7c1ea3416be3e34e09addf69810f6108752c52ef8071") {
        for(let $i = 0; $i < 66; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "eb2c638dddaa2ef012dd7c1ea3416be3e34e09addf69810f6108752c52ef8071";
    }
    const { reviews, productRating, totalReviews } = t0;
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"])("Ecommerce.product");
    const [filterRating, setFilterRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = {};
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    const [showAllImages, setShowAllImages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t1);
    let t2;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = {};
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    const [expandedReviews, setExpandedReviews] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t2);
    let t3;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = [
            5,
            4,
            3,
            2,
            1
        ];
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    let t4;
    if ($[4] !== reviews || $[5] !== totalReviews) {
        t4 = t3.map({
            "ProductReviews[(anonymous)()]": (star)=>{
                const count = reviews.filter({
                    "ProductReviews[(anonymous)() > reviews.filter()]": (r)=>Math.floor(r.rating) === star
                }["ProductReviews[(anonymous)() > reviews.filter()]"]).length;
                const percent = totalReviews > 0 ? Math.round(count / totalReviews * 100) : 0;
                return {
                    star,
                    count,
                    percent
                };
            }
        }["ProductReviews[(anonymous)()]"]);
        $[4] = reviews;
        $[5] = totalReviews;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    const ratingCounts = t4;
    let t5;
    if ($[7] !== filterRating || $[8] !== reviews) {
        t5 = filterRating ? reviews.filter({
            "ProductReviews[reviews.filter()]": (r_0)=>Math.floor(r_0.rating) === filterRating
        }["ProductReviews[reviews.filter()]"]) : reviews;
        $[7] = filterRating;
        $[8] = reviews;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    const filteredReviews = t5;
    let t6;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "ProductReviews[toggleShowImages]": (reviewId)=>{
                setShowAllImages({
                    "ProductReviews[toggleShowImages > setShowAllImages()]": (prev)=>({
                            ...prev,
                            [reviewId]: !prev[reviewId]
                        })
                }["ProductReviews[toggleShowImages > setShowAllImages()]"]);
            }
        })["ProductReviews[toggleShowImages]"];
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    const toggleShowImages = t6;
    let t7;
    if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = ({
            "ProductReviews[toggleExpand]": (reviewId_0)=>{
                setExpandedReviews({
                    "ProductReviews[toggleExpand > setExpandedReviews()]": (prev_0)=>({
                            ...prev_0,
                            [reviewId_0]: !prev_0[reviewId_0]
                        })
                }["ProductReviews[toggleExpand > setExpandedReviews()]"]);
            }
        })["ProductReviews[toggleExpand]"];
        $[11] = t7;
    } else {
        t7 = $[11];
    }
    const toggleExpand = t7;
    const renderStars = _ProductReviewsRenderStars;
    const formatDate = _ProductReviewsFormatDate;
    let t8;
    if ($[12] !== t) {
        t8 = t("customerReviews");
        $[12] = t;
        $[13] = t8;
    } else {
        t8 = $[13];
    }
    let t9;
    if ($[14] !== t8) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-xl font-bold text-gray-900",
            children: t8
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 132,
            columnNumber: 10
        }, this);
        $[14] = t8;
        $[15] = t9;
    } else {
        t9 = $[15];
    }
    let t10;
    if ($[16] !== totalReviews) {
        t10 = totalReviews.toLocaleString();
        $[16] = totalReviews;
        $[17] = t10;
    } else {
        t10 = $[17];
    }
    let t11;
    if ($[18] !== t || $[19] !== totalReviews) {
        t11 = t("reviews", {
            count: totalReviews
        });
        $[18] = t;
        $[19] = totalReviews;
        $[20] = t11;
    } else {
        t11 = $[20];
    }
    let t12;
    if ($[21] !== t10 || $[22] !== t11) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-gray-500",
            children: [
                t10,
                " ",
                t11
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 159,
            columnNumber: 11
        }, this);
        $[21] = t10;
        $[22] = t11;
        $[23] = t12;
    } else {
        t12 = $[23];
    }
    let t13;
    if ($[24] !== t12 || $[25] !== t9) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between",
            children: [
                t9,
                t12
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 168,
            columnNumber: 11
        }, this);
        $[24] = t12;
        $[25] = t9;
        $[26] = t13;
    } else {
        t13 = $[26];
    }
    let t14;
    if ($[27] !== productRating) {
        t14 = productRating.toFixed(1);
        $[27] = productRating;
        $[28] = t14;
    } else {
        t14 = $[28];
    }
    let t15;
    if ($[29] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-5xl font-bold text-gray-900 mb-2",
            children: t14
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 185,
            columnNumber: 11
        }, this);
        $[29] = t14;
        $[30] = t15;
    } else {
        t15 = $[30];
    }
    let t16;
    if ($[31] !== productRating) {
        t16 = renderStars(productRating, "md");
        $[31] = productRating;
        $[32] = t16;
    } else {
        t16 = $[32];
    }
    let t17;
    if ($[33] !== t || $[34] !== totalReviews) {
        t17 = t("reviews", {
            count: totalReviews
        });
        $[33] = t;
        $[34] = totalReviews;
        $[35] = t17;
    } else {
        t17 = $[35];
    }
    let t18;
    if ($[36] !== t17 || $[37] !== totalReviews) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-500 mt-2",
            children: [
                totalReviews,
                " ",
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 212,
            columnNumber: 11
        }, this);
        $[36] = t17;
        $[37] = totalReviews;
        $[38] = t18;
    } else {
        t18 = $[38];
    }
    let t19;
    if ($[39] !== t15 || $[40] !== t16 || $[41] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center",
            children: [
                t15,
                t16,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 221,
            columnNumber: 11
        }, this);
        $[39] = t15;
        $[40] = t16;
        $[41] = t18;
        $[42] = t19;
    } else {
        t19 = $[42];
    }
    let t20;
    if ($[43] !== filterRating || $[44] !== ratingCounts) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-2",
            children: ratingCounts.map({
                "ProductReviews[ratingCounts.map()]": (t21)=>{
                    const { star: star_0, count: count_0, percent: percent_0 } = t21;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: {
                            "ProductReviews[ratingCounts.map() > <button>.onClick]": ()=>setFilterRating(filterRating === star_0 ? null : star_0)
                        }["ProductReviews[ratingCounts.map() > <button>.onClick]"],
                        className: `w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${filterRating === star_0 ? "bg-orange-100 text-orange-700" : "hover:bg-white"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex items-center gap-1 w-16",
                                children: [
                                    star_0,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                        className: "w-4 h-4 text-yellow-400 fill-current"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                        lineNumber: 240,
                                        columnNumber: 290
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                lineNumber: 240,
                                columnNumber: 235
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 h-2 bg-gray-200 rounded-full overflow-hidden",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full bg-yellow-400 rounded-full transition-all",
                                    style: {
                                        width: `${percent_0}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                    lineNumber: 240,
                                    columnNumber: 423
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                lineNumber: 240,
                                columnNumber: 354
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-gray-500 w-12 text-right",
                                children: count_0
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                lineNumber: 242,
                                columnNumber: 26
                            }, this)
                        ]
                    }, star_0, true, {
                        fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                        lineNumber: 238,
                        columnNumber: 18
                    }, this);
                }
            }["ProductReviews[ratingCounts.map()]"])
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 231,
            columnNumber: 11
        }, this);
        $[43] = filterRating;
        $[44] = ratingCounts;
        $[45] = t20;
    } else {
        t20 = $[45];
    }
    let t21;
    if ($[46] !== filterRating || $[47] !== t) {
        t21 = filterRating && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: {
                "ProductReviews[<button>.onClick]": ()=>setFilterRating(null)
            }["ProductReviews[<button>.onClick]"],
            className: "w-full py-2 text-sm text-orange-500 hover:underline",
            children: t("clearFilter")
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 253,
            columnNumber: 27
        }, this);
        $[46] = filterRating;
        $[47] = t;
        $[48] = t21;
    } else {
        t21 = $[48];
    }
    let t22;
    if ($[49] !== t19 || $[50] !== t20 || $[51] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-6 space-y-4",
            children: [
                t19,
                t20,
                t21
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 264,
            columnNumber: 11
        }, this);
        $[49] = t19;
        $[50] = t20;
        $[51] = t21;
        $[52] = t22;
    } else {
        t22 = $[52];
    }
    let t23;
    if ($[53] !== expandedReviews || $[54] !== filteredReviews || $[55] !== showAllImages || $[56] !== t) {
        t23 = filteredReviews.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center py-12 bg-gray-50 rounded-2xl",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-gray-500",
                children: t("noReviews")
            }, void 0, false, {
                fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                lineNumber: 274,
                columnNumber: 100
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 274,
            columnNumber: 42
        }, this) : filteredReviews.map({
            "ProductReviews[filteredReviews.map()]": (review)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white border border-gray-100 rounded-2xl p-6 space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold",
                                            children: review.userName.charAt(0).toUpperCase()
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                            lineNumber: 275,
                                            columnNumber: 240
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-medium text-gray-900",
                                                    children: review.userName
                                                }, void 0, false, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                                    lineNumber: 275,
                                                    columnNumber: 431
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2 text-sm text-gray-500",
                                                    children: [
                                                        renderStars(review.rating),
                                                        review.variant && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: "|"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                                                    lineNumber: 275,
                                                                    columnNumber: 605
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: [
                                                                        "Variant: ",
                                                                        review.variant
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                                                    lineNumber: 275,
                                                                    columnNumber: 619
                                                                }, this)
                                                            ]
                                                        }, void 0, true)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                                    lineNumber: 275,
                                                    columnNumber: 493
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                            lineNumber: 275,
                                            columnNumber: 426
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                    lineNumber: 275,
                                    columnNumber: 199
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm text-gray-400",
                                    children: formatDate(review.date)
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                    lineNumber: 275,
                                    columnNumber: 679
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                            lineNumber: 275,
                            columnNumber: 149
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: `text-gray-700 leading-relaxed ${expandedReviews[review.id] ? "" : "line-clamp-3"}`,
                            children: review.content
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                            lineNumber: 275,
                            columnNumber: 757
                        }, this),
                        review.content.length > 200 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: {
                                "ProductReviews[filteredReviews.map() > <button>.onClick]": ()=>toggleExpand(review.id)
                            }["ProductReviews[filteredReviews.map() > <button>.onClick]"],
                            className: "text-orange-500 text-sm hover:underline flex items-center gap-1",
                            children: expandedReviews[review.id] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    t("showLess"),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                        lineNumber: 277,
                                        columnNumber: 196
                                    }, this)
                                ]
                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    t("showMore"),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                        lineNumber: 277,
                                        columnNumber: 253
                                    }, this)
                                ]
                            }, void 0, true)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                            lineNumber: 275,
                            columnNumber: 908
                        }, this),
                        review.images && review.images.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: {
                                        "ProductReviews[filteredReviews.map() > <button>.onClick]": ()=>toggleShowImages(review.id)
                                    }["ProductReviews[filteredReviews.map() > <button>.onClick]"],
                                    className: "flex items-center gap-2 text-sm text-gray-500 hover:text-orange-500",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$images$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Images$3e$__["Images"], {
                                            className: "w-4 h-4"
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                            lineNumber: 279,
                                            columnNumber: 154
                                        }, this),
                                        review.images.length,
                                        " ",
                                        t("photos"),
                                        showAllImages[review.id] ? " (hide)" : " (show)"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                    lineNumber: 277,
                                    columnNumber: 375
                                }, this),
                                (showAllImages[review.id] || review.images.length <= 4) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-2",
                                    children: [
                                        review.images.slice(0, showAllImages[review.id] ? undefined : 4).map(_ProductReviewsFilteredReviewsMapAnonymous),
                                        !showAllImages[review.id] && review.images.length > 4 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-20 h-20 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 text-sm",
                                            children: [
                                                "+",
                                                review.images.length - 4
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                            lineNumber: 279,
                                            columnNumber: 549
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                    lineNumber: 279,
                                    columnNumber: 339
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                            lineNumber: 277,
                            columnNumber: 348
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4 pt-4 border-t border-gray-100",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "flex items-center gap-1.5 text-sm text-gray-500 hover:text-orange-500 transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$thumbs$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThumbsUp$3e$__["ThumbsUp"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                        lineNumber: 279,
                                        columnNumber: 881
                                    }, this),
                                    t("helpful"),
                                    " (",
                                    review.helpful,
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                                lineNumber: 279,
                                columnNumber: 773
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                            lineNumber: 279,
                            columnNumber: 702
                        }, this)
                    ]
                }, review.id, true, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                    lineNumber: 275,
                    columnNumber: 58
                }, this)
        }["ProductReviews[filteredReviews.map()]"]);
        $[53] = expandedReviews;
        $[54] = filteredReviews;
        $[55] = showAllImages;
        $[56] = t;
        $[57] = t23;
    } else {
        t23 = $[57];
    }
    let t24;
    if ($[58] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "md:col-span-2 space-y-6",
            children: t23
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 291,
            columnNumber: 11
        }, this);
        $[58] = t23;
        $[59] = t24;
    } else {
        t24 = $[59];
    }
    let t25;
    if ($[60] !== t22 || $[61] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid md:grid-cols-3 gap-8",
            children: [
                t22,
                t24
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 299,
            columnNumber: 11
        }, this);
        $[60] = t22;
        $[61] = t24;
        $[62] = t25;
    } else {
        t25 = $[62];
    }
    let t26;
    if ($[63] !== t13 || $[64] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            id: "reviews",
            className: "space-y-8",
            children: [
                t13,
                t25
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 308,
            columnNumber: 11
        }, this);
        $[63] = t13;
        $[64] = t25;
        $[65] = t26;
    } else {
        t26 = $[65];
    }
    return t26;
}
_s(ProductReviews, "W0iMlZc5ZWyJAjtSEjfVLTc9R7w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$2d$intl$40$4$2e$8$2e$3_next$40$16$2e$1$2e$6_37ed9ee632065aec1187a1981ea3a294$2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTranslations"]
    ];
});
_c = ProductReviews;
function _ProductReviewsFilteredReviewsMapAnonymous(img, idx) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-20 h-20 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-orange-500 transition-all",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: img,
            alt: `Review image ${idx + 1}`,
            fill: true,
            className: "object-cover",
            sizes: "80px"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
            lineNumber: 318,
            columnNumber: 148
        }, this)
    }, idx, false, {
        fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
        lineNumber: 318,
        columnNumber: 10
    }, this);
}
function _ProductReviewsFormatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}
function _ProductReviewsRenderStars(rating, t0) {
    const size = t0 === undefined ? "sm" : t0;
    const sizeClass = size === "sm" ? "w-4 h-4" : "w-5 h-5";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center",
        children: Array.from({
            length: 5
        }).map({
            "ProductReviews[renderStars > (anonymous)()]": (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$468$2e$0_react$40$19$2e$2$2e$3$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                    className: `${sizeClass} ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : i < rating ? "text-yellow-400 fill-current opacity-50" : "text-gray-300"}`
                }, i, false, {
                    fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
                    lineNumber: 333,
                    columnNumber: 64
                }, this)
        }["ProductReviews[renderStars > (anonymous)()]"])
    }, void 0, false, {
        fileName: "[project]/templates/next/src/components/ecommerce/ProductReviews.tsx",
        lineNumber: 330,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "ProductReviews");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/ProductRelated.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductRelated",
    ()=>ProductRelated
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductCard.tsx [app-client] (ecmascript)");
'use client';
;
;
;
function ProductRelated(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "d1d777d93cd0c7c70f3a6266cd6c41f4d3b7263e09cf38b90f795de1658e7c2b") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d1d777d93cd0c7c70f3a6266cd6c41f4d3b7263e09cf38b90f795de1658e7c2b";
    }
    const { products, title: t1 } = t0;
    const title = t1 === undefined ? "You May Also Like" : t1;
    if (!products || products.length === 0) {
        return null;
    }
    let t2;
    if ($[1] !== title) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-xl font-bold text-gray-900",
            children: title
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductRelated.tsx",
            lineNumber: 28,
            columnNumber: 10
        }, this);
        $[1] = title;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== products) {
        t3 = products.map(_ProductRelatedProductsMap);
        $[3] = products;
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    let t4;
    if ($[5] !== t3) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4",
            children: t3
        }, void 0, false, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductRelated.tsx",
            lineNumber: 44,
            columnNumber: 10
        }, this);
        $[5] = t3;
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== t2 || $[8] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-6",
            children: [
                t2,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/components/ecommerce/ProductRelated.tsx",
            lineNumber: 52,
            columnNumber: 10
        }, this);
        $[7] = t2;
        $[8] = t4;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    return t5;
}
_c = ProductRelated;
function _ProductRelatedProductsMap(product) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductCard"], {
        product: product,
        showActions: true,
        size: "small"
    }, product.id, false, {
        fileName: "[project]/templates/next/src/components/ecommerce/ProductRelated.tsx",
        lineNumber: 62,
        columnNumber: 10
    }, this);
}
var _c;
__turbopack_context__.k.register(_c, "ProductRelated");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/components/ecommerce/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
/**
 * 电商组件导出
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$EcommerceHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$BannerCarousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/BannerCarousel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$CategoryGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/CategoryGrid.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductGallery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductGallery.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductInfo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductInfo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductSpecs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductReviews$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductReviews.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductRelated$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductRelated.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$CartDrawer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/CartDrawer.tsx [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/next@16.1.6_@babel+core@7.2_64d5eeabc3e5d7da937e2327328eb8d4/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$EcommerceHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/EcommerceHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductGallery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductGallery.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductInfo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductInfo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductSpecs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductSpecs.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductReviews$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductReviews.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductRelated$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/components/ecommerce/ProductRelated.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/src/lib/ecommerce/store.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/templates/next/node_modules/.pnpm/use-intl@4.8.3_react@19.2.3/node_modules/use-intl/dist/esm/development/react.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
;
function ProductDetailPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(111);
    if ($[0] !== "d9cc3283f12466cc2be90c371f02e683d08374f59e795ca58177bd6f3f4a399b") {
        for(let $i = 0; $i < 111; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d9cc3283f12466cc2be90c371f02e683d08374f59e795ca58177bd6f3f4a399b";
    }
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    const slug = params?.slug;
    const { addToCart, addToRecentlyViewed } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"])();
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = {};
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    const [selectedSpecs, setSelectedSpecs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t0);
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [selectedTab, setSelectedTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("description");
    let t1;
    if ($[2] !== slug) {
        t1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductBySlug"])(slug);
        $[2] = slug;
        $[3] = t1;
    } else {
        t1 = $[3];
    }
    const product = t1;
    let t2;
    bb0: {
        if (!product) {
            let t3;
            if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
                t3 = [];
                $[4] = t3;
            } else {
                t3 = $[4];
            }
            t2 = t3;
            break bb0;
        }
        let t3;
        if ($[5] !== product) {
            t3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRecommendedProducts"])(6).filter({
                "ProductDetailPage[(anonymous)()]": (p)=>p.id !== product.id
            }["ProductDetailPage[(anonymous)()]"]);
            $[5] = product;
            $[6] = t3;
        } else {
            t3 = $[6];
        }
        t2 = t3;
    }
    const relatedProducts = t2;
    let t3;
    bb1: {
        if (!product) {
            t3 = 0;
            break bb1;
        }
        let price;
        if ($[7] !== product.price || $[8] !== product.specifications || $[9] !== selectedSpecs) {
            price = product.price;
            if (product.specifications) {
                product.specifications.forEach({
                    "ProductDetailPage[product.specifications.forEach()]": (spec)=>{
                        const selectedOption = spec.options.find({
                            "ProductDetailPage[product.specifications.forEach() > spec.options.find()]": (opt)=>opt.value === selectedSpecs[spec.name]
                        }["ProductDetailPage[product.specifications.forEach() > spec.options.find()]"]);
                        if (selectedOption?.priceAdjustment) {
                            price = price + selectedOption.priceAdjustment;
                            price;
                        }
                    }
                }["ProductDetailPage[product.specifications.forEach()]"]);
            }
            $[7] = product.price;
            $[8] = product.specifications;
            $[9] = selectedSpecs;
            $[10] = price;
        } else {
            price = $[10];
        }
        t3 = price;
    }
    const finalPrice = t3;
    let t4;
    let t5;
    if ($[11] !== addToRecentlyViewed || $[12] !== product) {
        t4 = ({
            "ProductDetailPage[useEffect()]": ()=>{
                if (product) {
                    addToRecentlyViewed(product.id);
                }
            }
        })["ProductDetailPage[useEffect()]"];
        t5 = [
            product,
            addToRecentlyViewed
        ];
        $[11] = addToRecentlyViewed;
        $[12] = product;
        $[13] = t4;
        $[14] = t5;
    } else {
        t4 = $[13];
        t5 = $[14];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t4, t5);
    let t6;
    if ($[15] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = ({
            "ProductDetailPage[handleSpecChange]": (specName, value)=>{
                setSelectedSpecs({
                    "ProductDetailPage[handleSpecChange > setSelectedSpecs()]": (prev)=>({
                            ...prev,
                            [specName]: value
                        })
                }["ProductDetailPage[handleSpecChange > setSelectedSpecs()]"]);
            }
        })["ProductDetailPage[handleSpecChange]"];
        $[15] = t6;
    } else {
        t6 = $[15];
    }
    const handleSpecChange = t6;
    let t7;
    if ($[16] !== addToCart || $[17] !== product || $[18] !== quantity || $[19] !== selectedSpecs) {
        t7 = ({
            "ProductDetailPage[handleAddToCart]": ()=>{
                if (!product) {
                    return;
                }
                const qty = Math.max(quantity, product.minOrder);
                addToCart(product, qty, selectedSpecs);
            }
        })["ProductDetailPage[handleAddToCart]"];
        $[16] = addToCart;
        $[17] = product;
        $[18] = quantity;
        $[19] = selectedSpecs;
        $[20] = t7;
    } else {
        t7 = $[20];
    }
    const handleAddToCart = t7;
    let t8;
    if ($[21] !== handleAddToCart || $[22] !== locale || $[23] !== router) {
        t8 = ({
            "ProductDetailPage[handleBuyNow]": ()=>{
                handleAddToCart();
                router.push(`/${locale}/cart`);
            }
        })["ProductDetailPage[handleBuyNow]"];
        $[21] = handleAddToCart;
        $[22] = locale;
        $[23] = router;
        $[24] = t8;
    } else {
        t8 = $[24];
    }
    const handleBuyNow = t8;
    if (!product) {
        let t9;
        if ($[25] === Symbol.for("react.memo_cache_sentinel")) {
            t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$EcommerceHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EcommerceHeader"], {}, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 186,
                columnNumber: 12
            }, this);
            $[25] = t9;
        } else {
            t9 = $[25];
        }
        let t10;
        let t11;
        if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
            t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-xl md:text-2xl font-bold text-gray-900 mb-4",
                children: "Product Not Found"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 194,
                columnNumber: 13
            }, this);
            t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-gray-500 mb-6 md:mb-8 text-sm md:text-base",
                children: "Sorry, we could not find the product you are looking for."
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 195,
                columnNumber: 13
            }, this);
            $[26] = t10;
            $[27] = t11;
        } else {
            t10 = $[26];
            t11 = $[27];
        }
        const t12 = `/${locale}`;
        let t13;
        if ($[28] !== t12) {
            t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-h-screen bg-gray-50 pb-20 md:pb-0",
                children: [
                    t9,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "container mx-auto px-4 py-16 md:py-20 text-center",
                        children: [
                            t10,
                            t11,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: t12,
                                className: "inline-block px-5 md:px-6 py-2.5 md:py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm md:text-base",
                                children: "Back to Shop"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                lineNumber: 205,
                                columnNumber: 149
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                        lineNumber: 205,
                        columnNumber: 72
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 205,
                columnNumber: 13
            }, this);
            $[28] = t12;
            $[29] = t13;
        } else {
            t13 = $[29];
        }
        return t13;
    }
    let t9;
    if ($[30] !== product.reviews) {
        t9 = product.reviews || [
            {
                id: "rev-1",
                userId: "user-001",
                userName: "Sarah Johnson",
                rating: 5,
                content: "Absolutely love this product! The quality exceeded my expectations.",
                images: [
                    "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400"
                ],
                date: "2024-12-15",
                variant: "Matte Black / 64GB",
                helpful: 42
            },
            {
                id: "rev-2",
                userId: "user-002",
                userName: "Michael Chen",
                rating: 5,
                content: "Great value for money. Works perfectly and the build quality is top-notch.",
                images: [],
                date: "2024-12-10",
                helpful: 28
            },
            {
                id: "rev-3",
                userId: "user-003",
                userName: "Emma Wilson",
                rating: 4,
                content: "Good product overall. The only minor issue is that the setup took a bit longer than expected.",
                images: [
                    "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
                    "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400"
                ],
                date: "2024-12-05",
                variant: "Pearl White / 32GB",
                helpful: 15
            },
            {
                id: "rev-4",
                userId: "user-004",
                userName: "David Kim",
                rating: 5,
                content: "Perfect for my needs. The design is sleek and modern.",
                images: [],
                date: "2024-11-28",
                helpful: 35
            },
            {
                id: "rev-5",
                userId: "user-005",
                userName: "Lisa Anderson",
                rating: 4,
                content: "Solid product with good features. A bit pricey but worth it.",
                images: [],
                date: "2024-11-20",
                helpful: 22
            }
        ];
        $[30] = product.reviews;
        $[31] = t9;
    } else {
        t9 = $[31];
    }
    const mockReviews = t9;
    let t10;
    if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$EcommerceHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EcommerceHeader"], {}, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 271,
            columnNumber: 11
        }, this);
        $[32] = t10;
    } else {
        t10 = $[32];
    }
    let t11;
    if ($[33] !== product) {
        t11 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lg:sticky lg:top-20 lg:self-start",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductGallery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductGallery"], {
                product: product
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 278,
                columnNumber: 62
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 278,
            columnNumber: 11
        }, this);
        $[33] = product;
        $[34] = t11;
    } else {
        t11 = $[34];
    }
    let t12;
    if ($[35] !== finalPrice || $[36] !== handleAddToCart || $[37] !== handleBuyNow || $[38] !== product || $[39] !== quantity || $[40] !== selectedSpecs) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductInfo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductInfo"], {
                product: product,
                selectedSpecs: selectedSpecs,
                finalPrice: finalPrice,
                quantity: quantity,
                onQuantityChange: setQuantity,
                onAddToCart: handleAddToCart,
                onBuyNow: handleBuyNow
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 286,
                columnNumber: 16
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 286,
            columnNumber: 11
        }, this);
        $[35] = finalPrice;
        $[36] = handleAddToCart;
        $[37] = handleBuyNow;
        $[38] = product;
        $[39] = quantity;
        $[40] = selectedSpecs;
        $[41] = t12;
    } else {
        t12 = $[41];
    }
    let t13;
    if ($[42] !== t11 || $[43] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-xl md:rounded-2xl shadow-sm overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 p-4 md:p-6 lg:p-10",
                children: [
                    t11,
                    t12
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 299,
                columnNumber: 89
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 299,
            columnNumber: 11
        }, this);
        $[42] = t11;
        $[43] = t12;
        $[44] = t13;
    } else {
        t13 = $[44];
    }
    let t14;
    if ($[45] !== product || $[46] !== selectedSpecs) {
        t14 = product.specifications && product.specifications.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-6 md:mt-8 bg-white rounded-xl md:rounded-2xl shadow-sm p-4 md:p-6 lg:p-10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6",
                    children: "Select Options"
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 308,
                    columnNumber: 168
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductSpecs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductSpecs"], {
                    product: product,
                    selectedSpecs: selectedSpecs,
                    onSpecChange: handleSpecChange
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 308,
                    columnNumber: 259
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 308,
            columnNumber: 74
        }, this);
        $[45] = product;
        $[46] = selectedSpecs;
        $[47] = t14;
    } else {
        t14 = $[47];
    }
    let t15;
    if ($[48] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = [
            "description",
            "specs",
            "reviews"
        ];
        $[48] = t15;
    } else {
        t15 = $[48];
    }
    let t16;
    if ($[49] !== mockReviews || $[50] !== selectedTab) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "border-b border-gray-200",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-4 md:gap-8 px-4 md:px-6 overflow-x-auto",
                children: t15.map({
                    "ProductDetailPage[(anonymous)()]": (tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: {
                                "ProductDetailPage[(anonymous)() > <button>.onClick]": ()=>setSelectedTab(tab)
                            }["ProductDetailPage[(anonymous)() > <button>.onClick]"],
                            className: "py-3 md:py-4 text-sm md:text-base font-semibold border-b-2 transition-colors whitespace-nowrap " + (selectedTab === tab ? "border-orange-500 text-orange-500" : "border-transparent text-gray-500 hover:text-gray-700"),
                            children: tab === "description" ? "Description" : tab === "specs" ? "Specifications" : `Reviews (${mockReviews.length})`
                        }, tab, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 325,
                            columnNumber: 54
                        }, this)
                }["ProductDetailPage[(anonymous)()]"])
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 324,
                columnNumber: 53
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 324,
            columnNumber: 11
        }, this);
        $[49] = mockReviews;
        $[50] = selectedTab;
        $[51] = t16;
    } else {
        t16 = $[51];
    }
    let t17;
    if ($[52] !== product.description || $[53] !== selectedTab) {
        t17 = selectedTab === "description" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "prose max-w-none",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-gray-700 leading-relaxed text-sm md:text-lg",
                    children: product.description
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 337,
                    columnNumber: 78
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gray-50 rounded-xl p-4 md:p-5 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-orange-100 rounded-full flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xl md:text-2xl",
                                        children: "V"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                        lineNumber: 337,
                                        columnNumber: 445
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 321
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "font-semibold text-gray-900 mb-1 text-sm md:text-base",
                                    children: "Premium Quality"
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 497
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs md:text-sm text-gray-500",
                                    children: "Made with high-grade materials for durability"
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 587
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 337,
                            columnNumber: 259
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gray-50 rounded-xl p-4 md:p-5 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-blue-100 rounded-full flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xl md:text-2xl",
                                        children: "*"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                        lineNumber: 337,
                                        columnNumber: 874
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 752
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "font-semibold text-gray-900 mb-1 text-sm md:text-base",
                                    children: "Fast Shipping"
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 926
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs md:text-sm text-gray-500",
                                    children: "Express delivery available worldwide"
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 1014
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 337,
                            columnNumber: 690
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gray-50 rounded-xl p-4 md:p-5 text-center hidden md:block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 md:mb-3 bg-green-100 rounded-full flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xl md:text-2xl",
                                        children: "R"
                                    }, void 0, false, {
                                        fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                        lineNumber: 337,
                                        columnNumber: 1309
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 1186
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "font-semibold text-gray-900 mb-1 text-sm md:text-base",
                                    children: "Easy Returns"
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 1361
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs md:text-sm text-gray-500",
                                    children: "30-day hassle-free return policy"
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 337,
                                    columnNumber: 1448
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 337,
                            columnNumber: 1108
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 337,
                    columnNumber: 167
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 337,
            columnNumber: 44
        }, this);
        $[52] = product.description;
        $[53] = selectedTab;
        $[54] = t17;
    } else {
        t17 = $[54];
    }
    let t18;
    if ($[55] !== product.category || $[56] !== product.inStock || $[57] !== product.minOrder || $[58] !== product.rating || $[59] !== product.specifications || $[60] !== selectedSpecs || $[61] !== selectedTab) {
        t18 = selectedTab === "specs" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "space-y-4 md:space-y-6",
            children: [
                product.specifications?.map({
                    "ProductDetailPage[(anonymous)()]": (spec_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "text-sm md:text-base font-semibold text-gray-900 mb-2 md:mb-3 uppercase tracking-wide",
                                    children: spec_0.name
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 347,
                                    columnNumber: 78
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-2",
                                    children: spec_0.options.map({
                                        "ProductDetailPage[(anonymous)() > spec_0.options.map()]": (option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-sm " + (selectedSpecs[spec_0.name] === option.value ? "bg-orange-100 text-orange-700 border border-orange-300" : "bg-gray-50 text-gray-700 border border-gray-200"),
                                                children: [
                                                    option.label,
                                                    option.priceAdjustment !== undefined && option.priceAdjustment !== 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-orange-500 ml-1",
                                                        children: [
                                                            "(+$",
                                                            option.priceAdjustment,
                                                            ")"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                                        lineNumber: 348,
                                                        columnNumber: 417
                                                    }, this)
                                                ]
                                            }, option.value, true, {
                                                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                                lineNumber: 348,
                                                columnNumber: 84
                                            }, this)
                                    }["ProductDetailPage[(anonymous)() > spec_0.options.map()]"])
                                }, void 0, false, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 347,
                                    columnNumber: 198
                                }, this)
                            ]
                        }, spec_0.name, true, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 347,
                            columnNumber: 55
                        }, this)
                }["ProductDetailPage[(anonymous)()]"]),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 md:pt-6 border-t",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            className: "text-sm md:text-base font-semibold text-gray-900 mb-3 uppercase tracking-wide",
                            children: "Additional Information"
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 350,
                            columnNumber: 85
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                            className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-3 md:gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between py-2 border-b border-gray-100 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "text-gray-500",
                                            children: "Category"
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 360
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: "font-medium text-gray-900",
                                            children: product.category.name
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 403
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 350,
                                    columnNumber: 284
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between py-2 border-b border-gray-100 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "text-gray-500",
                                            children: "Rating"
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 555
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: "font-medium text-gray-900",
                                            children: [
                                                product.rating,
                                                " / 5"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 596
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 350,
                                    columnNumber: 479
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between py-2 border-b border-gray-100 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "text-gray-500",
                                            children: "Min. Order"
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 745
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: "font-medium text-gray-900",
                                            children: [
                                                product.minOrder,
                                                " pieces"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 790
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 350,
                                    columnNumber: 669
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between py-2 border-b border-gray-100 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "text-gray-500",
                                            children: "In Stock"
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 944
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: "font-medium " + (product.inStock ? "text-green-600" : "text-red-500"),
                                            children: product.inStock ? "Yes" : "No"
                                        }, void 0, false, {
                                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 987
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                    lineNumber: 350,
                                    columnNumber: 868
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 350,
                            columnNumber: 206
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 350,
                    columnNumber: 46
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 346,
            columnNumber: 38
        }, this);
        $[55] = product.category;
        $[56] = product.inStock;
        $[57] = product.minOrder;
        $[58] = product.rating;
        $[59] = product.specifications;
        $[60] = selectedSpecs;
        $[61] = selectedTab;
        $[62] = t18;
    } else {
        t18 = $[62];
    }
    let t19;
    if ($[63] !== mockReviews || $[64] !== product.rating || $[65] !== product.reviewCount || $[66] !== selectedTab) {
        t19 = selectedTab === "reviews" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductReviews$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductReviews"], {
            reviews: mockReviews,
            productRating: product.rating,
            totalReviews: product.reviewCount
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 364,
            columnNumber: 40
        }, this);
        $[63] = mockReviews;
        $[64] = product.rating;
        $[65] = product.reviewCount;
        $[66] = selectedTab;
        $[67] = t19;
    } else {
        t19 = $[67];
    }
    let t20;
    if ($[68] !== t17 || $[69] !== t18 || $[70] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "p-4 md:p-6 lg:p-10",
            children: [
                t17,
                t18,
                t19
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 375,
            columnNumber: 11
        }, this);
        $[68] = t17;
        $[69] = t18;
        $[70] = t19;
        $[71] = t20;
    } else {
        t20 = $[71];
    }
    let t21;
    if ($[72] !== t16 || $[73] !== t20) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-6 md:mt-8 bg-white rounded-xl md:rounded-2xl shadow-sm overflow-hidden",
            children: [
                t16,
                t20
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 385,
            columnNumber: 11
        }, this);
        $[72] = t16;
        $[73] = t20;
        $[74] = t21;
    } else {
        t21 = $[74];
    }
    let t22;
    if ($[75] !== relatedProducts) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-8 md:mt-12",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$components$2f$ecommerce$2f$ProductRelated$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductRelated"], {
                products: relatedProducts
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 394,
                columnNumber: 42
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 394,
            columnNumber: 11
        }, this);
        $[75] = relatedProducts;
        $[76] = t22;
    } else {
        t22 = $[76];
    }
    let t23;
    if ($[77] === Symbol.for("react.memo_cache_sentinel")) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-gray-400 text-sm",
            children: "Keep exploring our store to discover more amazing products"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 402,
            columnNumber: 11
        }, this);
        $[77] = t23;
    } else {
        t23 = $[77];
    }
    const t24 = `/${locale}`;
    let t25;
    if ($[78] !== t24) {
        t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mt-8 md:mt-12 text-center py-8 md:py-12",
            children: [
                t23,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: t24,
                    className: "inline-block mt-3 md:mt-4 px-5 md:px-6 py-2.5 md:py-3 border-2 border-orange-500 text-orange-500 rounded-lg font-medium hover:bg-orange-50 transition-colors text-sm md:text-base",
                    children: "Continue Shopping"
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 410,
                    columnNumber: 73
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 410,
            columnNumber: 11
        }, this);
        $[78] = t24;
        $[79] = t25;
    } else {
        t25 = $[79];
    }
    let t26;
    if ($[80] !== t13 || $[81] !== t14 || $[82] !== t21 || $[83] !== t22 || $[84] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "container mx-auto px-4 py-4 md:py-6",
            children: [
                t13,
                t14,
                t21,
                t22,
                t25
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 418,
            columnNumber: 11
        }, this);
        $[80] = t13;
        $[81] = t14;
        $[82] = t21;
        $[83] = t22;
        $[84] = t25;
        $[85] = t26;
    } else {
        t26 = $[85];
    }
    let t27;
    if ($[86] === Symbol.for("react.memo_cache_sentinel")) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
            className: "font-semibold mb-3 md:mb-4 text-sm md:text-base",
            children: "Customer Service"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 430,
            columnNumber: 11
        }, this);
        $[86] = t27;
    } else {
        t27 = $[86];
    }
    let t28;
    let t29;
    if ($[87] === Symbol.for("react.memo_cache_sentinel")) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t27,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#",
                                className: "hover:text-white transition-colors",
                                children: "Help Center"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                lineNumber: 438,
                                columnNumber: 99
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 438,
                            columnNumber: 95
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#",
                                className: "hover:text-white transition-colors",
                                children: "Track Your Order"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                lineNumber: 438,
                                columnNumber: 182
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 438,
                            columnNumber: 178
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#",
                                className: "hover:text-white transition-colors",
                                children: "Returns and Refunds"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                lineNumber: 438,
                                columnNumber: 270
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 438,
                            columnNumber: 266
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#",
                                className: "hover:text-white transition-colors",
                                children: "Contact Us"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                lineNumber: 438,
                                columnNumber: 361
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 438,
                            columnNumber: 357
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 438,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 438,
            columnNumber: 11
        }, this);
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
            className: "font-semibold mb-3 md:mb-4 text-sm md:text-base",
            children: "About Us"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 439,
            columnNumber: 11
        }, this);
        $[87] = t28;
        $[88] = t29;
    } else {
        t28 = $[87];
        t29 = $[88];
    }
    let t30;
    let t31;
    if ($[89] === Symbol.for("react.memo_cache_sentinel")) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t29,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#",
                                className: "hover:text-white transition-colors",
                                children: "Our Story"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                lineNumber: 449,
                                columnNumber: 99
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 449,
                            columnNumber: 95
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#",
                                className: "hover:text-white transition-colors",
                                children: "Careers"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                lineNumber: 449,
                                columnNumber: 180
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 449,
                            columnNumber: 176
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#",
                                className: "hover:text-white transition-colors",
                                children: "Press"
                            }, void 0, false, {
                                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                                lineNumber: 449,
                                columnNumber: 259
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 449,
                            columnNumber: 255
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 449,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 449,
            columnNumber: 11
        }, this);
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
            className: "font-semibold mb-3 md:mb-4 text-sm md:text-base",
            children: "Shop"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 450,
            columnNumber: 11
        }, this);
        $[89] = t30;
        $[90] = t31;
    } else {
        t30 = $[89];
        t31 = $[90];
    }
    const t32 = `/${locale}`;
    let t33;
    if ($[91] !== t32) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: t32,
                className: "hover:text-white transition-colors",
                children: "All Products"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 460,
                columnNumber: 15
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 460,
            columnNumber: 11
        }, this);
        $[91] = t32;
        $[92] = t33;
    } else {
        t33 = $[92];
    }
    const t34 = `/${locale}`;
    let t35;
    if ($[93] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: t34,
                className: "hover:text-white transition-colors",
                children: "Flash Sale"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 469,
                columnNumber: 15
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 469,
            columnNumber: 11
        }, this);
        $[93] = t34;
        $[94] = t35;
    } else {
        t35 = $[94];
    }
    const t36 = `/${locale}`;
    let t37;
    if ($[95] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: t36,
                className: "hover:text-white transition-colors",
                children: "Categories"
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 478,
                columnNumber: 15
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 478,
            columnNumber: 11
        }, this);
        $[95] = t36;
        $[96] = t37;
    } else {
        t37 = $[96];
    }
    let t38;
    if ($[97] !== t33 || $[98] !== t35 || $[99] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t31,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "space-y-1.5 md:space-y-2 text-xs md:text-sm text-gray-400",
                    children: [
                        t33,
                        t35,
                        t37
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 486,
                    columnNumber: 21
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 486,
            columnNumber: 11
        }, this);
        $[97] = t33;
        $[98] = t35;
        $[99] = t37;
        $[100] = t38;
    } else {
        t38 = $[100];
    }
    let t39;
    if ($[101] === Symbol.for("react.memo_cache_sentinel")) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
            className: "font-semibold mb-3 md:mb-4 text-sm md:text-base",
            children: "Stay Connected"
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 496,
            columnNumber: 11
        }, this);
        $[101] = t39;
    } else {
        t39 = $[101];
    }
    let t40;
    if ($[102] === Symbol.for("react.memo_cache_sentinel")) {
        t40 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t39,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-2 md:gap-4 mb-3 md:mb-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#",
                            className: "w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors",
                            children: "FB"
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 503,
                            columnNumber: 71
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#",
                            className: "w-8 h-8 md:w-10 md:h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors",
                            children: "IG"
                        }, void 0, false, {
                            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                            lineNumber: 503,
                            columnNumber: 221
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 503,
                    columnNumber: 21
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs md:text-sm text-gray-400",
                    children: "Subscribe to our newsletter"
                }, void 0, false, {
                    fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                    lineNumber: 503,
                    columnNumber: 377
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 503,
            columnNumber: 11
        }, this);
        $[102] = t40;
    } else {
        t40 = $[102];
    }
    let t41;
    if ($[103] !== t38) {
        t41 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8",
            children: [
                t28,
                t30,
                t38,
                t40
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 510,
            columnNumber: 11
        }, this);
        $[103] = t38;
        $[104] = t41;
    } else {
        t41 = $[104];
    }
    let t42;
    if ($[105] === Symbol.for("react.memo_cache_sentinel")) {
        t42 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "border-t border-gray-800 pt-6 md:pt-8 text-center text-xs md:text-sm text-gray-400",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "2024 LveTech Mall. All rights reserved."
            }, void 0, false, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 518,
                columnNumber: 111
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 518,
            columnNumber: 11
        }, this);
        $[105] = t42;
    } else {
        t42 = $[105];
    }
    let t43;
    if ($[106] !== t41) {
        t43 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
            className: "bg-gray-900 text-white py-8 md:py-12",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container mx-auto px-4",
                children: [
                    t41,
                    t42
                ]
            }, void 0, true, {
                fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
                lineNumber: 525,
                columnNumber: 68
            }, this)
        }, void 0, false, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 525,
            columnNumber: 11
        }, this);
        $[106] = t41;
        $[107] = t43;
    } else {
        t43 = $[107];
    }
    let t44;
    if ($[108] !== t26 || $[109] !== t43) {
        t44 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-gray-50 pb-20 md:pb-0",
            children: [
                t10,
                t26,
                t43
            ]
        }, void 0, true, {
            fileName: "[project]/templates/next/src/app/[locale]/product/[slug]/page.tsx",
            lineNumber: 533,
            columnNumber: 11
        }, this);
        $[108] = t26;
        $[109] = t43;
        $[110] = t44;
    } else {
        t44 = $[110];
    }
    return t44;
}
_s(ProductDetailPage, "H0wXz3rY61Le35xCKNEcMrHeMkE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$6_$40$babel$2b$core$40$7$2e$2_64d5eeabc3e5d7da937e2327328eb8d4$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$node_modules$2f2e$pnpm$2f$use$2d$intl$40$4$2e$8$2e$3_react$40$19$2e$2$2e$3$2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"],
        __TURBOPACK__imported__module__$5b$project$5d2f$templates$2f$next$2f$src$2f$lib$2f$ecommerce$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEcommerceStore"]
    ];
});
_c = ProductDetailPage;
var _c;
__turbopack_context__.k.register(_c, "ProductDetailPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=templates_next_src_61ca1cf3._.js.map