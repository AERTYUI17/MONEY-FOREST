import React from 'react';
import { useAppStore } from '../../lib/store';
import { Product } from '../../types';
import { Star, ArrowRight } from 'lucide-react';
import { formatDZD } from '../../lib/utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setRoute } = useAppStore();

  const handleCardClick = () => {
    setRoute(`product/${product.slug}`);
  };

  // Map category to nice accent backgrounds
  const getCategoryColor = (catId: string) => {
    switch (catId) {
      case 'cat-1': return 'bg-accent-purple/10 text-accent-purple'; // E-books
      case 'cat-2': return 'bg-accent-sky/15 text-accent-purple'; // Dev
      case 'cat-3': return 'bg-accent-pink/10 text-accent-pink'; // Design
      case 'cat-4': return 'bg-accent-orange/10 text-accent-orange'; // Courses
      case 'cat-5': return 'bg-accent-sun/15 text-yellow-700'; // 3D
      default: return 'bg-brand-mint text-brand-forest';
    }
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group rounded-[24px] border border-gray-100 bg-white p-5 shadow-soft transition-all duration-300 hover:shadow-[0_8px_32px_rgba(0,207,49,0.12)] hover:border-brand-green/20 hover:scale-[1.01] cursor-pointer flex flex-col justify-between h-full"
    >
      <div>
        {/* Cover Image 16:9 */}
        <div className="aspect-video w-full rounded-[20px] overflow-hidden bg-gray-50 relative">
          <img
            src={product.cover_url}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Category Badge */}
          <span className={`absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold tracking-wider uppercase font-display ${getCategoryColor(product.category_id)}`}>
            {product.category_name || 'Général'}
          </span>
        </div>

        {/* Content details */}
        <div className="mt-4.5">
          {/* Creator Row */}
          <div className="flex items-center gap-2 mb-2.5">
            <img
              src={product.creator_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
              alt={product.creator_name}
              className="h-5.5 w-5.5 rounded-full object-cover border border-gray-100"
              referrerPolicy="no-referrer"
            />
            <span className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition-colors">
              {product.creator_name || 'Boutique'}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-lg text-gray-900 line-clamp-1 leading-snug group-hover:text-brand-green transition-colors">
            {product.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed h-8">
            {product.description}
          </p>

          {/* Stars + review count */}
          <div className="flex items-center gap-1.5 mt-3">
            <div className="flex items-center text-accent-sun">
              <Star className="h-4 w-4 fill-current" />
            </div>
            <span className="text-xs font-bold text-gray-800">
              {product.rating_avg || '5.0'}
            </span>
            <span className="text-xs text-gray-400">
              ({product.review_count || 0} {product.review_count > 1 ? 'avis' : 'avis'})
            </span>
            <span className="text-xs text-gray-300 mx-1">|</span>
            <span className="text-xs text-gray-500 font-mono">
              {product.sales_count || 0} ventes
            </span>
          </div>
        </div>
      </div>

      {/* Footer / Price & Button */}
      <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between gap-4">
        <div>
          <span className="text-2xl font-display font-extrabold text-brand-green tracking-tight">
            {formatDZD(product.price_dzd)}
          </span>
        </div>
        
        <button 
          className="h-10 px-4 rounded-full bg-brand-green hover:bg-brand-forest text-white text-xs font-bold font-display flex items-center gap-1.5 transition-all shadow-sm group-hover:scale-[1.03]"
        >
          <span>Acheter</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
};
