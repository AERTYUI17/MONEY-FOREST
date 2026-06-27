import React from 'react';
import { useAppStore } from '../../lib/store';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Receipt, 
  BarChart3, 
  Palette, 
  Wallet, 
  ExternalLink 
} from 'lucide-react';

export const DashboardSidebar: React.FC = () => {
  const { currentRoute, setRoute, user } = useAppStore();

  const menuItems = [
    { id: 'dashboard', label: 'Vue d’ensemble', icon: LayoutDashboard },
    { id: 'dashboard/products', label: 'Mes Produits', icon: ShoppingBag },
    { id: 'dashboard/orders', label: 'Ventes / Commandes', icon: Receipt },
    { id: 'dashboard/analytics', label: 'Analyses & Graphiques', icon: BarChart3 },
    { id: 'dashboard/page-builder', label: 'Boutique Builder', icon: Palette },
    { id: 'dashboard/payouts', label: 'Retraits CCP / Baridi', icon: Wallet },
  ];

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-gray-100 p-6 flex flex-col justify-between h-[calc(100vh-73px)] sticky top-[73px] hidden md:flex">
      {/* Nav Link list */}
      <div className="flex flex-col gap-2">
        <p className="text-[10px] font-extrabold text-gray-400 font-mono uppercase tracking-wider mb-2">
          Menu Créateur
        </p>
        
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentRoute === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setRoute(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-display font-bold transition-all cursor-pointer ${
                isActive 
                  ? 'bg-brand-mint text-brand-forest shadow-sm' 
                  : 'text-gray-600 hover:text-black hover:bg-gray-50'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-brand-green' : 'text-gray-400'}`} />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* External link to live store */}
      {user && user.store_slug && (
        <div className="border-t border-gray-100 pt-6">
          <button
            onClick={() => setRoute(`store/${user.store_slug}`)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-xs font-semibold text-gray-700 font-display transition-all cursor-pointer"
          >
            <span>Voir ma boutique</span>
            <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
          </button>
        </div>
      )}
    </aside>
  );
};
