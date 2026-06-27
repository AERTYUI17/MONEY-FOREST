import React from 'react';
import { useAppStore } from '../../lib/store';
import { Button } from '../ui/Button';
import { Trees, ShoppingBag, LayoutDashboard, UserCheck, LogOut, LogIn } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, setRoute, logout, currentRoute } = useAppStore();

  const handleLogoClick = () => {
    setRoute('home');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="h-10 w-10 rounded-xl bg-brand-green flex items-center justify-center text-white transition-all group-hover:rotate-6">
            <Trees className="h-5.5 w-5.5" />
          </div>
          <span className="font-display font-extrabold text-2xl tracking-tight text-gray-900">
            Money<span className="text-brand-green">Forest</span>
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <button
            onClick={() => setRoute('marketplace')}
            className={`font-display font-bold text-sm transition-colors cursor-pointer flex items-center gap-1.5 ${
              currentRoute === 'marketplace' ? 'text-brand-green' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Marketplace
          </button>

          {user && user.role === 'creator' && (
            <button
              onClick={() => setRoute('dashboard')}
              className={`font-display font-bold text-sm transition-colors cursor-pointer flex items-center gap-1.5 ${
                currentRoute.startsWith('dashboard') ? 'text-brand-green' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Creator Space
            </button>
          )}

          {user && user.role === 'buyer' && (
            <button
              onClick={() => setRoute('buyer/purchases')}
              className={`font-display font-bold text-sm transition-colors cursor-pointer flex items-center gap-1.5 ${
                currentRoute === 'buyer/purchases' ? 'text-brand-green' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <UserCheck className="h-4 w-4" />
              My Purchases
            </button>
          )}
        </nav>

        {/* Right Side Buttons (Auth / Actions) */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3.5 pl-4 border-l border-gray-100">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-semibold text-gray-400 font-mono uppercase tracking-wide">
                  {user.role === 'creator' ? 'Créateur' : 'Acheteur'}
                </p>
                <p className="text-sm font-bold text-gray-900 truncate max-w-[120px]">
                  {user.store_name || user.email.split('@')[0]}
                </p>
              </div>
              <img
                src={user.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                alt="Avatar"
                onClick={() => user.role === 'creator' ? setRoute(`store/${user.store_slug}`) : setRoute('buyer/purchases')}
                className="h-10 w-10 rounded-full border border-gray-200 cursor-pointer hover:border-brand-green transition-all"
              />
              <button
                onClick={logout}
                title="Déconnexion"
                className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50 transition-all cursor-pointer"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setRoute('auth/login')}
                className="font-display font-bold text-sm cursor-pointer"
              >
                Connexion
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setRoute('auth/signup')}
                className="h-10 px-5 text-sm cursor-pointer"
              >
                Créer un compte
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
