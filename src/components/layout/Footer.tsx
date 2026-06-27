import React from 'react';
import { Trees } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-brand-green flex items-center justify-center text-white">
            <Trees className="h-4.5 w-4.5" />
          </div>
          <span className="font-display font-extrabold text-xl tracking-tight text-gray-900">
            Money<span className="text-brand-green">Forest</span>
          </span>
        </div>

        {/* Text info */}
        <div className="text-center md:text-right">
          <p className="text-sm text-gray-500 font-display">
            Fait avec amour en <span className="font-bold text-gray-900">Algérie 🇩🇿</span> pour les créateurs de contenu des 58 Wilayas.
          </p>
          <p className="text-xs text-gray-400 mt-1.5">
            &copy; {new Date().getFullYear()} Money Forest. Tous droits réservés. Intégration Sécurisée par Chargily Pay v2.
          </p>
        </div>
      </div>
    </footer>
  );
};
