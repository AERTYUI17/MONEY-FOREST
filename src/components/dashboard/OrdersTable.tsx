import React from 'react';
import { formatDate, formatDZD } from '../../lib/utils';

interface OrderItem {
  id: string;
  buyer_email: string;
  product_title?: string;
  amount_dzd: number;
  created_at: string;
}

interface OrdersTableProps {
  orders: OrderItem[];
}

export const OrdersTable: React.FC<OrdersTableProps> = ({ orders }) => {
  return (
    <div className="bg-white rounded-[24px] border border-gray-100 p-6 shadow-soft overflow-hidden">
      <h3 className="text-lg font-display font-bold text-gray-900 mb-5 leading-none">
        Ventes Récentes
      </h3>

      {orders.length === 0 ? (
        <div className="text-center py-10 text-gray-400">
          Aucune vente enregistrée pour le moment.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">Acheteur</th>
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">Produit</th>
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">Date</th>
                <th className="pb-3 text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider text-right">Montant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-all">
                  <td className="py-3.5 text-sm font-semibold text-gray-800">{order.buyer_email}</td>
                  <td className="py-3.5 text-sm text-gray-600 font-medium max-w-xs truncate">{order.product_title || 'Produit supprimé'}</td>
                  <td className="py-3.5 text-xs text-gray-400 font-mono">{formatDate(order.created_at)}</td>
                  <td className="py-3.5 text-sm font-extrabold text-brand-green text-right font-display">{formatDZD(order.amount_dzd)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
