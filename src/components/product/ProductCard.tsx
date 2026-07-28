import React from 'react';
import { Product } from '../../types';
import { useMarketplace } from '../../context/MarketplaceContext';
import { formatPKR } from '../../utils/format';
import { StarRating } from '../common/StarRating';
import { Badge } from '../common/Badge';
import { Heart, ShoppingBag, Sparkles, CheckCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onNavigate: (view: string, param?: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onNavigate }) => {
  const { toggleWishlist, isInWishlist, addToCart } = useMarketplace();
  const inWishlist = isInWishlist(product.id);

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <div className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col relative">
      {/* Product Image Area */}
      <div className="relative aspect-square bg-stone-100 overflow-hidden cursor-pointer" onClick={() => onNavigate('product', product.slug)}>
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 items-start">
          {product.isBestseller && (
            <Badge variant="gold" className="shadow-xs">
              ★ Bestseller
            </Badge>
          )}
          {product.isNew && (
            <Badge variant="emerald" className="shadow-xs">
              New Arrival
            </Badge>
          )}
          {product.isCustomizable && (
            <Badge variant="stone" className="bg-white/90 backdrop-blur-xs text-amber-950 border-amber-300 shadow-xs flex items-center gap-1">
              <Sparkles size={11} className="text-amber-600" /> Custom
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all z-10 shadow-sm ${
            inWishlist
              ? 'bg-rose-50 text-rose-600 border border-rose-200'
              : 'bg-white/90 hover:bg-white text-stone-600 hover:text-stone-900 border border-stone-200'
          }`}
          title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart size={18} className={inWishlist ? 'fill-rose-600' : ''} />
        </button>
      </div>

      {/* Card Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          {/* Seller Shop Link */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('shopfront', product.sellerId);
            }}
            className="flex items-center gap-1 text-[11px] font-semibold text-stone-500 hover:text-amber-900 cursor-pointer transition-colors"
          >
            <span className="truncate">{product.sellerShopName}</span>
            <CheckCircle size={12} className="text-amber-600 shrink-0" />
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onNavigate('product', product.slug)}
            className="font-serif text-sm font-semibold text-stone-900 group-hover:text-amber-950 transition-colors line-clamp-2 cursor-pointer leading-tight"
          >
            {product.title}
          </h3>

          {/* Category & Material Subtag */}
          <p className="text-[11px] text-stone-400 truncate">
            {product.material}
          </p>
        </div>

        <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
          {/* Ratings */}
          <StarRating rating={product.rating} count={product.reviewCount} size={13} />

          {/* Stock state */}
          {product.stock <= 0 && (
            <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">
              Out of Stock
            </span>
          )}
        </div>

        {/* Pricing & Add to Cart Button */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-sans text-base font-bold text-stone-900">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-stone-400 line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>
            {discountPercent && (
              <span className="text-[10px] font-bold text-emerald-700">
                Save {discountPercent}%
              </span>
            )}
          </div>

          <button
            onClick={() => {
              if (product.isCustomizable || (product.variants && product.variants.length > 0)) {
                onNavigate('product', product.slug);
              } else {
                addToCart(product, 1);
              }
            }}
            disabled={product.stock <= 0}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-2xs ${
              product.stock <= 0
                ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                : 'bg-stone-900 hover:bg-amber-950 text-white active:scale-95'
            }`}
          >
            <ShoppingBag size={14} />
            <span className="hidden sm:inline">
              {product.isCustomizable ? 'Customize' : 'Add'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
