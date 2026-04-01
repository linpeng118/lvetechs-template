'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Star, ThumbsUp, Images, ChevronDown, ChevronUp } from 'lucide-react';
import type { Review } from '@/lib/ecommerce';

interface ProductReviewsProps {
  reviews: Review[];
  productRating: number;
  totalReviews: number;
}

export function ProductReviews({
  reviews,
  productRating,
  totalReviews,
}: ProductReviewsProps) {
  const t = useTranslations('Ecommerce.product');
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [showAllImages, setShowAllImages] = useState<Record<string, boolean>>({});
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => Math.floor(r.rating) === star).length;
    const percent = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
    return { star, count, percent };
  });

  const filteredReviews = filterRating
    ? reviews.filter((r) => Math.floor(r.rating) === filterRating)
    : reviews;

  const toggleShowImages = (reviewId: string) => {
    setShowAllImages((prev) => ({ ...prev, [reviewId]: !prev[reviewId] }));
  };

  const toggleExpand = (reviewId: string) => {
    setExpandedReviews((prev) => ({ ...prev, [reviewId]: !prev[reviewId] }));
  };

  const renderStars = (rating: number, size: 'sm' | 'md' = 'sm') => {
    const sizeClass = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
    return (
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`${sizeClass} ${
              i < Math.floor(rating)
                ? 'text-yellow-400 fill-current'
                : i < rating
                  ? 'text-yellow-400 fill-current opacity-50'
                  : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div id="reviews" className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">{t('customerReviews')}</h3>
        <span className="text-gray-500">{totalReviews.toLocaleString()} {t('reviews', { count: totalReviews })}</span>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Rating Summary */}
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-6 space-y-4">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">
              {productRating.toFixed(1)}
            </div>
            {renderStars(productRating, 'md')}
            <p className="text-gray-500 mt-2">{totalReviews} {t('reviews', { count: totalReviews })}</p>
          </div>

          <div className="space-y-2">
            {ratingCounts.map(({ star, count, percent }) => (
              <button
                key={star}
                onClick={() => setFilterRating(filterRating === star ? null : star)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  filterRating === star
                    ? 'bg-orange-100 text-orange-700'
                    : 'hover:bg-white'
                }`}
              >
                <span className="flex items-center gap-1 w-16">
                  {star}
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                </span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400 rounded-full transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="text-sm text-gray-500 w-12 text-right">
                  {count}
                </span>
              </button>
            ))}
          </div>

          {filterRating && (
            <button
              onClick={() => setFilterRating(null)}
              className="w-full py-2 text-sm text-orange-500 hover:underline"
            >
              {t('clearFilter')}
            </button>
          )}
        </div>

        {/* Reviews List */}
        <div className="md:col-span-2 space-y-6">
          {filteredReviews.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <p className="text-gray-500">{t('noReviews')}</p>
            </div>
          ) : (
            filteredReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white border border-gray-100 rounded-2xl p-6 space-y-4"
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold">
                      {review.userName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{review.userName}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        {renderStars(review.rating)}
                        {review.variant && (
                          <>
                            <span>|</span>
                            <span>Variant: {review.variant}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-sm text-gray-400">
                    {formatDate(review.date)}
                  </span>
                </div>

                {/* Content */}
                <p className={`text-gray-700 leading-relaxed ${
                  expandedReviews[review.id] ? '' : 'line-clamp-3'
                }`}>
                  {review.content}
                </p>

                {review.content.length > 200 && (
                  <button
                    onClick={() => toggleExpand(review.id)}
                    className="text-orange-500 text-sm hover:underline flex items-center gap-1"
                  >
                    {expandedReviews[review.id] ? (
                      <>{t('showLess')} <ChevronUp className="w-4 h-4" /></>
                    ) : (
                      <>{t('showMore')} <ChevronDown className="w-4 h-4" /></>
                    )}
                  </button>
                )}

                {/* Review Images */}
                {review.images && review.images.length > 0 && (
                  <div className="space-y-2">
                    <button
                      onClick={() => toggleShowImages(review.id)}
                      className="flex items-center gap-2 text-sm text-gray-500 hover:text-orange-500"
                    >
                      <Images className="w-4 h-4" />
                      {review.images.length} {t('photos')}
                      {showAllImages[review.id] ? ' (hide)' : ' (show)'}
                    </button>

                    {(showAllImages[review.id] || review.images.length <= 4) && (
                      <div className="flex flex-wrap gap-2">
                        {review.images.slice(0, showAllImages[review.id] ? undefined : 4).map((img, idx) => (
                          <div
                            key={idx}
                            className="relative w-20 h-20 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-orange-500 transition-all"
                          >
                            <Image
                              src={img}
                              alt={`Review image ${idx + 1}`}
                              fill
                              className="object-cover"
                              sizes="80px"
                            />
                          </div>
                        ))}
                        {!showAllImages[review.id] && review.images.length > 4 && (
                          <div className="w-20 h-20 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 text-sm">
                            +{review.images.length - 4}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Helpful */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-orange-500 transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                    {t('helpful')} ({review.helpful})
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
