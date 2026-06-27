import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../../types';
import { Skeleton } from '../ui/Skeleton';
import { Inbox } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="rounded-[24px] border border-gray-100 p-5 bg-white space-y-4">
            <Skeleton className="aspect-video w-full rounded-[20px]" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-10 w-24 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center rounded-[24px] border border-dashed border-gray-200 bg-white">
        <div className="h-14 w-14 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 mb-4">
          <Inbox className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-display font-bold text-gray-900 mb-1">
          Aucun produit trouvé
        </h3>
        <p className="text-sm text-gray-500 max-w-sm">
          Essayez d’ajuster vos filtres ou d’utiliser un autre mot-clé pour trouver le produit idéal.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
