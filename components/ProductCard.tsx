import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Star, Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

export const ProductCard = ({ product }: { product: Product }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link to={`/products/${product.slug}`} className="group block h-full">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100 mb-4">
        {/* Primary Image */}
        <img 
          src={product.images[0]} 
          alt={product.title}
          className="h-full w-full object-cover object-center transition-opacity duration-500 group-hover:opacity-0"
          loading="lazy"
        />
        {/* Secondary Image on Hover */}
        <img 
          src={product.images[1] || product.images[0]} 
          alt={product.title}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
           <span className="bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md shadow-sm">
            {product.category}
          </span>
          {product.price < 100 && (
             <span className="bg-red-500 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-md shadow-sm">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur hover:bg-white transition-all shadow-sm transform hover:scale-110 active:scale-95"
        >
          <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
        </button>
      </div>

      <div className="flex justify-between items-start">
        <div className="flex-1 pr-4">
          <h3 className="text-base font-semibold text-gray-900 group-hover:text-accent-600 transition-colors line-clamp-1">
            {product.title}
          </h3>
          <p className="mt-1 text-sm text-gray-500 line-clamp-1">{product.shortDescription}</p>
        </div>
        <p className="text-base font-bold text-gray-900">${product.price}</p>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <div className="flex items-center">
          <Star className="w-3.5 h-3.5 text-black fill-current" />
          <span className="ml-1 text-xs font-medium text-gray-900">4.8</span>
        </div>
        <span className="text-gray-300 text-xs">•</span>
        <span className="text-xs text-gray-500">{product.reviews.length} reviews</span>
      </div>
    </Link>
  );
};