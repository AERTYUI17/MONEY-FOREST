import React from 'react';
import { Product } from '../../types';
import { Badge } from '../ui/Badge';
import { formatDZD } from '../../lib/utils';
import { Edit3, Trash2, Eye, Star } from 'lucide-react';

interface ProductsTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onPreview: (slug: string) => void;
}

export const ProductsTable: React.FC<ProductsTableProps> = ({
  products,
  onEdit,
  onDelete,
  onPreview
}) => {
  return (
    <div className="bg-white rounded-[24px] border border-gray-100 p-6 shadow-soft overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-display font-bold text-gray-900 leading-none">
          Gérer les Produits ({products.length})
        </h3>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-14 text-gray-400">
          Vous n’avez pas encore créé de produits. Cliquez sur "Nouveau produit" pour commencer !
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">Aperçu</th>
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">Titre / Catégorie</th>
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">Status</th>
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">Prix</th>
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">Ventes</th>
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">Note</th>
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50/50 transition-all group">
                  <td className="py-3">
                    <img
                      src={product.cover_url}
                      alt={product.title}
                      className="h-10 w-16 object-cover rounded-lg border border-gray-100"
                    />
                  </td>
                  <td className="py-3 max-w-[200px]">
                    <p className="text-sm font-bold text-gray-900 truncate leading-snug">{product.title}</p>
                    <span className="text-[10px] font-semibold text-gray-400 font-mono uppercase tracking-wider mt-0.5 block">
                      {product.category_name || 'Général'}
                    </span>
                  </td>
                  <td className="py-3">
                    <Badge variant={product.status === 'active' ? 'success' : 'gray'}>
                      {product.status === 'active' ? 'Actif' : 'Brouillon'}
                    </Badge>
                  </td>
                  <td className="py-3 text-sm font-extrabold text-gray-800 font-display">{formatDZD(product.price_dzd)}</td>
                  <td className="py-3 text-sm text-gray-500 font-mono">{product.sales_count}</td>
                  <td className="py-3 text-sm font-mono flex items-center gap-1 mt-3">
                    <Star className="h-3.5 w-3.5 text-accent-sun fill-current shrink-0" />
                    <span>{product.rating_avg}</span>
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => onPreview(product.slug)}
                        title="Voir la page produit"
                        className="p-1.5 text-gray-400 hover:text-brand-green hover:bg-brand-mint/25 rounded-lg transition-colors cursor-pointer"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onEdit(product)}
                        title="Modifier"
                        className="p-1.5 text-gray-400 hover:text-accent-purple hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(product.id)}
                        title="Supprimer"
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
