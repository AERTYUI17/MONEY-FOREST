import { create } from 'zustand';
import { User, ToastMessage } from '../types';

interface AppStore {
  user: User | null;
  token: string | null;
  toasts: ToastMessage[];
  currentRoute: string; // e.g. 'home', 'marketplace', 'product/slug', 'dashboard', 'auth/login' etc.
  routeParams: Record<string, string>;
  
  // Actions
  setUser: (user: User | null, token: string | null) => void;
  addToast: (text: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  setRoute: (route: string, params?: Record<string, string>) => void;
  logout: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  user: JSON.parse(localStorage.getItem('mf_user') || 'null'),
  token: localStorage.getItem('mf_session_token'),
  toasts: [],
  currentRoute: window.location.hash ? window.location.hash.substring(1).split('?')[0] : 'home',
  routeParams: {},

  setUser: (user, token) => {
    if (user && token) {
      localStorage.setItem('mf_user', JSON.stringify(user));
      localStorage.setItem('mf_session_token', token);
    } else {
      localStorage.removeItem('mf_user');
      localStorage.removeItem('mf_session_token');
    }
    set({ user, token });
  },

  addToast: (text, type = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({
      toasts: [...state.toasts, { id, type, text }]
    }));
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id)
    }));
  },

  setRoute: (route, params = {}) => {
    window.location.hash = route; // keep URL hash updated
    set({ currentRoute: route, routeParams: params });
  },

  logout: () => {
    localStorage.removeItem('mf_user');
    localStorage.removeItem('mf_session_token');
    set({ user: null, token: null, currentRoute: 'home' });
    window.location.hash = 'home';
  }
}));

// Listen to hash change for seamless back/forward navigation support
if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.substring(1) || 'home';
    const cleanRoute = hash.split('?')[0];
    
    // Parse query params from hash e.g. #payment/success?order_id=123
    const params: Record<string, string> = {};
    const queryIndex = hash.indexOf('?');
    if (queryIndex !== -1) {
      const searchParams = new URLSearchParams(hash.substring(queryIndex + 1));
      searchParams.forEach((value, key) => {
        params[key] = value;
      });
    }

    useAppStore.setState({ currentRoute: cleanRoute, routeParams: params });
  });
}
