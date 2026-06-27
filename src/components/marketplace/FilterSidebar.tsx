import React from 'react';
import { Category } from '../../types';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface FilterSidebarProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange
}) => {
  return (
    <div className="bg-white rounded-[24px] border border-gray-100 p-6 shadow-soft flex flex-col gap-6 sticky top-24">
      {/* Search Field */}
      <div>
        <h4 className="text-xs font-extrabold text-gray-400 font-mono uppercase tracking-wider mb-2.5">
          Recherche
        </h4>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Ex: template backend, guide..."
          className="w-full h-11 px-4 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
        />
      </div>

      {/* Categories */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <SlidersHorizontal className="h-4 w-4 text-gray-400" />
          <h4 className="text-xs font-extrabold text-gray-400 font-mono uppercase tracking-wider">
            Catégories
          </h4>
        </div>

        <div className="flex flex-col gap-1.5">
          <button
            onClick={() => onSelectCategory('')}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-display font-bold transition-all cursor-pointer ${
              selectedCategory === '' 
                ? 'bg-brand-mint text-brand-forest' 
                : 'text-gray-600 hover:text-black hover:bg-gray-50'
            }`}
          >
            Tous les Produits
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.slug)}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-display font-bold transition-all cursor-pointer ${
                selectedCategory === cat.slug 
                  ? 'bg-brand-mint text-brand-forest' 
                  : 'text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sorting */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <ArrowUpDown className="h-4 w-4 text-gray-400" />
          <h4 className="text-xs font-extrabold text-gray-400 font-mono uppercase tracking-wider">
            Trier Par
          </h4>
        </div>

        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full h-11 px-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green bg-white transition-all cursor-pointer"
        >
          <option value="popular">Les plus populaires</option>
          <option value="newest">Les plus récents</option>
          <option value="price-asc">Prix : croissant</option>
          <option value="price-desc">Prix : décroissant</option>
        </select>
      </div>
    </div>
  );
};
