/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useAppStore } from './lib/store';
import { User, Category, Product, Order, Payout, CreatorPage, Review } from './types';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { DashboardSidebar } from './components/layout/DashboardSidebar';
import { ToastContainer } from './components/ui/Toast';
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';
import { Badge } from './components/ui/Badge';
import { Input } from './components/ui/Input';
import { Modal } from './components/ui/Modal';
import { ProductGrid } from './components/marketplace/ProductGrid';
import { FilterSidebar } from './components/marketplace/FilterSidebar';
import { StatsCard } from './components/dashboard/StatsCard';
import { RevenueChart } from './components/dashboard/RevenueChart';
import { OrdersTable } from './components/dashboard/OrdersTable';
import { ProductsTable } from './components/dashboard/ProductsTable';
import { ProductForm } from './components/forms/ProductForm';
import { ReviewForm } from './components/forms/ReviewForm';
import { PageBuilderForm } from './components/forms/PageBuilderForm';
import { 
  Trees, Star, Download, ExternalLink, ArrowRight, Wallet, 
  CreditCard, Sparkles, ShoppingBag, ShieldCheck, CheckCircle, 
  XCircle, Copy, Send, ChevronRight, Inbox, RefreshCw 
} from 'lucide-react';
import { formatDZD, formatDate } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { 
    user, token, toasts, currentRoute, routeParams, 
    setUser, addToast, removeToast, setRoute, logout 
  } = useAppStore();

  // Core App states
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isProductsLoading, setIsProductsLoading] = useState(false);

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  // Auth States
  const [authEmail, setAuthEmail] = useState('');
  const [authRole, setAuthRole] = useState<'creator' | 'buyer'>('buyer');
  const [authStoreName, setAuthStoreName] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  // Dashboard / Analytics States
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [isAnalyticsLoading, setIsAnalyticsLoading] = useState(false);

  // Creator Products States
  const [creatorProducts, setCreatorProducts] = useState<Product[]>([]);
  const [activeFormProduct, setActiveFormProduct] = useState<Product | null>(null);
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);

  // Payout States
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [payoutAmount, setPayoutAmount] = useState('');
  const [payoutMethod, setPayoutMethod] = useState<'ccp' | 'baridimob'>('ccp');
  const [ccpNum, setCcpNum] = useState('');
  const [ccpKey, setCcpKey] = useState('');
  const [baridiRip, setBaridiRip] = useState('');
  const [payoutLoading, setPayoutLoading] = useState(false);

  // Page Builder state
  const [creatorPageConfig, setCreatorPageConfig] = useState<CreatorPage | null>(null);
  const [isPageBuilderLoading, setIsPageBuilderLoading] = useState(false);

  // Buyer Purchases states
  const [purchases, setPurchases] = useState<any[]>([]);
  const [isPurchasesLoading, setIsPurchasesLoading] = useState(false);
  const [activeReviewProduct, setActiveReviewProduct] = useState<string | null>(null);
  const [reviewLoading, setReviewLoading] = useState(false);

  // Active Product Detail Page states
  const [activeProductDetail, setActiveProductDetail] = useState<any>(null);
  const [isProductDetailLoading, setIsProductDetailLoading] = useState(false);
  const [checkoutEmail, setCheckoutEmail] = useState(user?.email || '');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  // Public Store View state
  const [publicStoreData, setPublicStoreData] = useState<any>(null);
  const [isPublicStoreLoading, setIsPublicStoreLoading] = useState(false);

  // Download page view state
  const [downloadPageData, setDownloadPageData] = useState<any>(null);
  const [isDownloadPageLoading, setIsDownloadPageLoading] = useState(false);

  // Initialize App (categories & products)
  useEffect(() => {
    fetchCategories();
    fetchMarketplaceProducts();
  }, [selectedCategory, searchQuery, sortBy]);

  // Sync auth session if token exists
  useEffect(() => {
    const checkSession = async () => {
      if (token) {
        try {
          const res = await fetch('/api/auth/me', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          const data = await res.json();
          if (res.ok) {
            setUser(data.user, token);
          } else {
            logout();
          }
        } catch (err) {
          console.error(err);
        }
      }
    };
    checkSession();
  }, [token]);

  // Fetch Category/Product metadata from server API
  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      // Generate standard categories if not fetched
      const uniqueCats = [
        { id: 'cat-1', name: 'E-Books & Writing', slug: 'ebooks-writing', color: 'purple', icon: 'BookOpen' },
        { id: 'cat-2', name: 'Development & Code', slug: 'development-code', color: 'sky', icon: 'Code' },
        { id: 'cat-3', name: 'Design & Creative', slug: 'design-creative', color: 'pink', icon: 'Palette' },
        { id: 'cat-4', name: 'Courses & Tutorials', slug: 'courses-tutorials', color: 'orange', icon: 'Video' },
        { id: 'cat-5', name: '3D & Game Assets', slug: '3d-game-assets', color: 'sun', icon: 'Layers' },
        { id: 'cat-6', name: 'Photography & Video', slug: 'photography-video', color: 'sky', icon: 'Camera' },
        { id: 'cat-7', name: 'Music & Audio', slug: 'music-audio', color: 'purple', icon: 'Music' },
        { id: 'cat-8', name: 'Business & Planners', slug: 'business-planners', color: 'lime', icon: 'Briefcase' }
      ];
      setCategories(uniqueCats);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMarketplaceProducts = async () => {
    setIsProductsLoading(true);
    try {
      let url = `/api/products?`;
      if (selectedCategory) url += `category=${selectedCategory}&`;
      if (searchQuery) url += `search=${encodeURIComponent(searchQuery)}&`;
      
      const res = await fetch(url);
      let data: Product[] = await res.json();

      // Client-side sorting
      if (sortBy === 'newest') {
        data.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      } else if (sortBy === 'price-asc') {
        data.sort((a, b) => a.price_dzd - b.price_dzd);
      } else if (sortBy === 'price-desc') {
        data.sort((a, b) => b.price_dzd - a.price_dzd);
      } else {
        // popular
        data.sort((a, b) => b.sales_count - a.sales_count);
      }

      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProductsLoading(false);
    }
  };

  // Route-Specific Watchers/Loaders
  useEffect(() => {
    if (currentRoute === 'dashboard') {
      fetchCreatorAnalytics();
    } else if (currentRoute === 'dashboard/products') {
      fetchCreatorProducts();
    } else if (currentRoute === 'dashboard/payouts') {
      fetchCreatorPayouts();
      fetchCreatorAnalytics(); // for balance checking
    } else if (currentRoute === 'dashboard/page-builder') {
      fetchCreatorPageBuilder();
    } else if (currentRoute === 'buyer/purchases') {
      fetchBuyerPurchases();
    } else if (currentRoute.startsWith('product/')) {
      const slug = currentRoute.substring(8);
      fetchProductDetail(slug);
    } else if (currentRoute.startsWith('store/')) {
      const slug = currentRoute.substring(6);
      fetchPublicStore(slug);
    } else if (currentRoute.startsWith('download/')) {
      const tokenVal = currentRoute.substring(9);
      fetchDownloadPage(tokenVal);
    }
  }, [currentRoute, user]);

  // Auth Functions
  const handleAuthSubmit = async (e: React.FormEvent, isSignup: boolean) => {
    e.preventDefault();
    if (!authEmail) {
      addToast('Veuillez saisir votre adresse email.', 'error');
      return;
    }

    setIsAuthLoading(true);
    try {
      const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login';
      const body = isSignup 
        ? { email: authEmail, role: authRole, store_name: authStoreName }
        : { email: authEmail };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();

      if (res.ok) {
        setUser(data.user, data.session.token);
        addToast(isSignup ? 'Compte créé avec succès !' : 'Connexion réussie !', 'success');
        
        // Redirect based on role
        if (data.user.role === 'creator') {
          setRoute('dashboard');
        } else {
          setRoute('marketplace');
        }
      } else {
        addToast(data.message || 'Une erreur est survenue.', 'error');
      }
    } catch (err) {
      addToast('Impossible de contacter le serveur.', 'error');
    } finally {
      setIsAuthLoading(false);
    }
  };

  // Creator Actions
  const fetchCreatorAnalytics = async () => {
    if (!user || !token) return;
    setIsAnalyticsLoading(true);
    try {
      const res = await fetch('/api/analytics', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setAnalyticsData(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyticsLoading(false);
    }
  };

  const fetchCreatorProducts = async () => {
    if (!user || !token) return;
    try {
      const res = await fetch(`/api/products?creator_id=${user.id}`);
      const data = await res.json();
      if (res.ok) {
        setCreatorProducts(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleProductDelete = async (id: string) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce produit ?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        addToast('Produit supprimé avec succès.', 'success');
        fetchCreatorProducts();
      } else {
        addToast('Impossible de supprimer le produit.', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleProductFormSubmit = async (formData: any) => {
    const isEdit = !!activeFormProduct;
    const url = isEdit ? `/api/products/${activeFormProduct.id}` : '/api/products';
    const method = isEdit ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok) {
        addToast(isEdit ? 'Produit mis à jour !' : 'Produit créé avec succès !', 'success');
        setIsProductFormOpen(false);
        setActiveFormProduct(null);
        fetchCreatorProducts();
      } else {
        addToast(data.message || 'Une erreur est survenue.', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Payout / Withdrawal Actions
  const fetchCreatorPayouts = async () => {
    if (!user || !token) return;
    try {
      const res = await fetch('/api/payouts', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setPayouts(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePayoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payoutAmount) return;

    setPayoutLoading(true);
    try {
      const res = await fetch('/api/payouts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          amount_dzd: parseFloat(payoutAmount),
          method: payoutMethod,
          ccp_number: payoutMethod === 'ccp' ? ccpNum : undefined,
          ccp_key: payoutMethod === 'ccp' ? ccpKey : undefined,
          baridimob_rip: payoutMethod === 'baridimob' ? baridiRip : undefined,
          name: user?.store_name
        })
      });
      const data = await res.json();

      if (res.ok) {
        addToast('Demande de retrait enregistrée !', 'success');
        setPayoutAmount('');
        fetchCreatorPayouts();
        fetchCreatorAnalytics(); // refresh balance
      } else {
        addToast(data.message || 'Solde insuffisant.', 'error');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPayoutLoading(false);
    }
  };

  // Creator Page Customizer Actions
  const fetchCreatorPageBuilder = async () => {
    if (!user || !token) return;
    try {
      const res = await fetch(`/api/creator/page/${user.store_slug}`);
      const data = await res.json();
      if (res.ok) {
        setCreatorPageConfig(data.page);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePageBuilderSubmit = async (builderData: any) => {
    setIsPageBuilderLoading(true);
    try {
      const res = await fetch('/api/creator/page', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(builderData)
      });
      const data = await res.json();
      if (res.ok) {
        addToast('Paramètres de la boutique enregistrés !', 'success');
        setCreatorPageConfig(data);
        
        // Update local user record stores status
        if (user) {
          const updatedUser = { ...user, store_slug: data.store_slug, store_name: data.store_name, bio: data.bio };
          setUser(updatedUser, token);
        }
      } else {
        addToast('Erreur d’enregistrement.', 'error');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPageBuilderLoading(false);
    }
  };

  // Public Store View Loader
  const fetchPublicStore = async (slug: string) => {
    setIsPublicStoreLoading(true);
    try {
      const res = await fetch(`/api/creator/page/${slug}`);
      const data = await res.json();
      if (res.ok) {
        setPublicStoreData(data);
      } else {
        setPublicStoreData(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPublicStoreLoading(false);
    }
  };

  // Product detail view
  const fetchProductDetail = async (slug: string) => {
    setIsProductDetailLoading(true);
    try {
      const res = await fetch(`/api/products/${slug}`);
      const data = await res.json();
      if (res.ok) {
        setActiveProductDetail(data);
      } else {
        setActiveProductDetail(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsProductDetailLoading(false);
    }
  };

  const handleCheckoutInit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutEmail) {
      addToast('Email requis pour recevoir votre produit digital.', 'error');
      return;
    }

    setCheckoutLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          product_id: activeProductDetail.id,
          buyer_email: checkoutEmail
        })
      });
      const data = await res.json();

      if (res.ok) {
        addToast('Redirection vers la passerelle de paiement...', 'success');
        setIsCheckoutModalOpen(false);
        
        // Wait briefly then open the checkout URL
        setTimeout(() => {
          window.location.href = data.checkout_url;
        }, 800);
      } else {
        addToast(data.message || 'Le paiement a échoué.', 'error');
      }
    } catch (err) {
      addToast('Erreur de communication.', 'error');
    } finally {
      setCheckoutLoading(false);
    }
  };

  // Simulated Webhook trigger for checkout preview testing
  const triggerSimulatedSuccessWebhook = async (orderId: string) => {
    try {
      const res = await fetch(`/api/orders/simulate-success/${orderId}`, {
        method: 'POST'
      });
      if (res.ok) {
        addToast('Simulation de paiement réussie !', 'success');
        // Refresh details
        const orderRes = await fetch(`/api/orders/my-purchases`, {
          headers: token ? { 'Authorization': `Bearer ${token}` } : {}
        });
        if (orderRes.ok) {
          const ords = await orderRes.json();
          setPurchases(ords);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Buyer purchases loading
  const fetchBuyerPurchases = async () => {
    if (!user || !token) return;
    setIsPurchasesLoading(true);
    try {
      const res = await fetch('/api/orders/my-purchases', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setPurchases(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPurchasesLoading(false);
    }
  };

  const handleReviewSubmit = async (rating: number, comment: string) => {
    if (!token || !activeReviewProduct) return;
    setReviewLoading(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          product_id: activeReviewProduct,
          rating,
          comment
        })
      });
      const data = await res.json();
      if (res.ok) {
        addToast('Avis publié avec succès. Merci !', 'success');
        setActiveReviewProduct(null);
        fetchBuyerPurchases(); // refresh
      } else {
        addToast(data.message || 'Une erreur est survenue.', 'error');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setReviewLoading(false);
    }
  };

  // Download page loader
  const fetchDownloadPage = async (tokenVal: string) => {
    setIsDownloadPageLoading(true);
    try {
      const res = await fetch(`/api/downloads/${tokenVal}`);
      const data = await res.json();
      if (res.ok) {
        setDownloadPageData(data);
      } else {
        setDownloadPageData(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsDownloadPageLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Global Toaster Messages */}
        <ToastContainer toasts={toasts} removeToast={removeToast} />

        <main className="max-w-7xl mx-auto px-6 py-8 w-full">
          {/* Animated Route Container */}
          <AnimatePresence mode="wait">
            {/* 1. HOMEPAGE VIEW */}
            {currentRoute === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-16 py-6"
              >
                {/* Hero Section */}
                <div className="relative text-center max-w-3xl mx-auto space-y-6 pt-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-mint border border-brand-green/20 text-brand-forest text-xs font-bold font-display uppercase tracking-wider mb-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    Boutique Digitale Pour Créateurs Algériens
                  </div>
                  
                  <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-2">
                    Vendez vos produits digitaux en <span className="text-brand-green">Algérie</span>
                  </h1>

                  <p className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                    E-books, codes, formations, graphiques et créations 3D. Hébergez vos fichiers en toute sécurité, et encaissez vos ventes localement avec <span className="font-bold text-gray-900">Chargily Pay</span> (CIB, Edahabia, Baridimob).
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4.5 pt-4">
                    <Button 
                      variant="primary" 
                      onClick={() => setRoute('marketplace')}
                      className="w-full sm:w-auto flex items-center gap-2 group cursor-pointer h-14"
                    >
                      <span>Explorer le Marketplace</span>
                      <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
                    </Button>
                    <Button 
                      variant="secondary"
                      onClick={() => user ? setRoute('dashboard') : setRoute('auth/signup')}
                      className="w-full sm:w-auto h-14 cursor-pointer"
                    >
                      Commencer à Vendre
                    </Button>
                  </div>
                </div>

                {/* Categories Highlights */}
                <div className="space-y-6 pt-6">
                  <div className="text-center">
                    <h2 className="text-2xl font-display font-extrabold text-gray-900">
                      Découvrez nos catégories populaires
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Des ressources conçues par des experts du digital en Algérie
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.slug);
                          setRoute('marketplace');
                        }}
                        className="p-6 bg-white border border-gray-100 rounded-[24px] shadow-soft hover:shadow-[0_8px_32px_rgba(0,207,49,0.08)] hover:border-brand-green/10 transition-all text-center cursor-pointer flex flex-col items-center justify-center gap-3.5"
                      >
                        <div className="h-12 w-12 rounded-2xl bg-brand-mint text-brand-green flex items-center justify-center">
                          <ShoppingBag className="h-6 w-6" />
                        </div>
                        <h3 className="font-display font-bold text-sm text-gray-900">
                          {cat.name}
                        </h3>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features banner / values */}
                <div className="bg-gradient-to-br from-brand-forest to-brand-green rounded-[32px] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-10 shadow-brand">
                  <div className="space-y-4 max-w-xl">
                    <h2 className="text-3xl sm:text-4xl font-display font-extrabold leading-tight">
                      La passerelle de paiement simplifiée pour les Algériens 🇩🇿
                    </h2>
                    <p className="text-sm opacity-90 leading-relaxed">
                      L’acheteur paie directement par Carte Edahabia ou CIB. Notre système valide instantanément la transaction et déverrouille le téléchargement de vos e-books, cours, codes de manière 100% automatisée.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 shrink-0 w-full lg:w-auto">
                    <div className="p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15">
                      <ShieldCheck className="h-6 w-6 text-brand-lime mb-2.5" />
                      <h4 className="font-display font-bold text-sm">Paiements Sécurisés</h4>
                      <p className="text-xs text-white/70 mt-1">Conforme Chargily API v2</p>
                    </div>
                    <div className="p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15">
                      <Wallet className="h-6 w-6 text-brand-lime mb-2.5" />
                      <h4 className="font-display font-bold text-sm">Solde CCP / Baridi</h4>
                      <p className="text-xs text-white/70 mt-1">Retraits rapides en 24h</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. MARKETPLACE VIEW */}
            {currentRoute === 'marketplace' && (
              <motion.div
                key="marketplace"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6 py-4"
              >
                {/* Header info banner */}
                <div>
                  <h1 className="text-3xl font-display font-extrabold text-gray-900 tracking-tight leading-none">
                    Explorer le Marketplace
                  </h1>
                  <p className="text-sm text-gray-500 mt-1.5">
                    Trouvez des ressources numériques professionnelles créées localement.
                  </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Left filter side rail */}
                  <div className="w-full lg:w-1/4 shrink-0">
                    <FilterSidebar
                      categories={categories}
                      selectedCategory={selectedCategory}
                      onSelectCategory={(slug) => {
                        setSelectedCategory(slug);
                        fetchMarketplaceProducts();
                      }}
                      searchQuery={searchQuery}
                      onSearchChange={(q) => {
                        setSearchQuery(q);
                        fetchMarketplaceProducts();
                      }}
                      sortBy={sortBy}
                      onSortChange={(sort) => {
                        setSortBy(sort);
                        fetchMarketplaceProducts();
                      }}
                    />
                  </div>

                  {/* Product card grid */}
                  <div className="flex-1">
                    <ProductGrid products={products} isLoading={isProductsLoading} />
                  </div>
                </div>
              </motion.div>
            )}

            {/* 3. PRODUCT DETAIL VIEW */}
            {currentRoute.startsWith('product/') && activeProductDetail && (
              <motion.div
                key="product-detail"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8 py-6"
              >
                {/* Back button */}
                <button 
                  onClick={() => setRoute('marketplace')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-black font-display tracking-wide uppercase transition-colors cursor-pointer"
                >
                  &larr; Retour au marketplace
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  {/* Left side details */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="aspect-video w-full rounded-[32px] overflow-hidden bg-gray-150 border border-gray-100">
                      <img 
                        src={activeProductDetail.cover_url} 
                        alt={activeProductDetail.title} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Badge variant="brand">{activeProductDetail.category_name}</Badge>
                        <div className="flex items-center text-accent-sun font-semibold text-sm gap-1 ml-2">
                          <Star className="h-4 w-4 fill-current" />
                          <span>{activeProductDetail.rating_avg}</span>
                          <span className="text-gray-400 font-normal">({activeProductDetail.review_count} avis)</span>
                        </div>
                      </div>

                      <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-gray-900 leading-tight">
                        {activeProductDetail.title}
                      </h1>

                      <div className="flex items-center gap-3 py-3 border-y border-gray-100">
                        <img 
                          src={activeProductDetail.creator_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'} 
                          alt={activeProductDetail.creator_name} 
                          className="h-10 w-10 rounded-full border border-gray-100"
                        />
                        <div>
                          <p className="text-xs text-gray-400 font-mono uppercase tracking-wide">Créateur</p>
                          <button 
                            onClick={() => setRoute(`store/${activeProductDetail.store_slug || 'amine-dev'}`)}
                            className="text-sm font-bold text-gray-900 hover:text-brand-green transition-colors cursor-pointer"
                          >
                            {activeProductDetail.creator_name} &rarr;
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-display font-bold text-lg text-gray-900">Description du produit</h3>
                        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">
                          {activeProductDetail.description}
                        </p>
                      </div>
                    </div>

                    {/* Reviews list */}
                    <div className="space-y-4 pt-6">
                      <h3 className="font-display font-bold text-lg text-gray-900">Avis clients ({activeProductDetail.reviews?.length || 0})</h3>
                      {activeProductDetail.reviews?.length === 0 ? (
                        <p className="text-xs text-gray-400 italic">Aucun avis disponible pour le moment.</p>
                      ) : (
                        <div className="space-y-3.5">
                          {activeProductDetail.reviews?.map((rev: any) => (
                            <Card key={rev.id} className="p-4 bg-gray-50/50">
                              <div className="flex justify-between items-start mb-1.5">
                                <span className="text-xs font-bold text-gray-800">{rev.buyer_email}</span>
                                <div className="flex items-center text-accent-sun text-xs font-bold gap-1">
                                  <Star className="h-3.5 w-3.5 fill-current" />
                                  <span>{rev.rating}</span>
                                </div>
                              </div>
                              <p className="text-xs text-gray-600 italic leading-relaxed">"{rev.comment}"</p>
                            </Card>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Buy Box details */}
                  <div className="lg:col-span-5">
                    <Card className="sticky top-24 border-2 border-brand-green/10 shadow-xl p-8 space-y-6 bg-white rounded-[32px]">
                      <div className="text-center pb-5 border-b border-gray-150">
                        <p className="text-xs font-bold text-gray-400 font-mono uppercase tracking-widest mb-1.5">Tarif de production</p>
                        <h2 className="text-4xl sm:text-5xl font-display font-extrabold text-brand-green tracking-tight">
                          {formatDZD(activeProductDetail.price_dzd)}
                        </h2>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-3.5 text-xs text-gray-600 font-semibold leading-relaxed">
                          <CheckCircle className="h-5 w-5 text-brand-green shrink-0" />
                          <span>Accès instantané après validation du versement</span>
                        </div>
                        <div className="flex items-center gap-3.5 text-xs text-gray-600 font-semibold leading-relaxed">
                          <CheckCircle className="h-5 w-5 text-brand-green shrink-0" />
                          <span>Fichier stocké de façon sécurisée</span>
                        </div>
                        <div className="flex items-center gap-3.5 text-xs text-gray-600 font-semibold leading-relaxed">
                          <ShieldCheck className="h-5 w-5 text-brand-green shrink-0" />
                          <span>Passerelle cryptée agréée par la banque nationale</span>
                        </div>
                      </div>

                      <Button
                        variant="primary"
                        onClick={() => {
                          setCheckoutEmail(user?.email || '');
                          setIsCheckoutModalOpen(true);
                        }}
                        className="w-full text-base cursor-pointer shadow-lg"
                      >
                        Acheter maintenant
                      </Button>

                      <div className="text-center">
                        <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Accepté localement :</p>
                        <div className="flex justify-center gap-3.5 items-center mt-2 opacity-75">
                          <span className="text-xs font-extrabold text-blue-900 border border-blue-200 px-2 py-1 rounded bg-blue-50">CIB</span>
                          <span className="text-xs font-extrabold text-green-900 border border-green-200 px-2 py-1 rounded bg-green-50">EDAHABIA</span>
                          <span className="text-xs font-extrabold text-amber-900 border border-amber-200 px-2 py-1 rounded bg-amber-50">Baridimob</span>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>

                {/* Checkout Modal */}
                <Modal
                  isOpen={isCheckoutModalOpen}
                  onClose={() => setIsCheckoutModalOpen(false)}
                  title="Finaliser l’achat"
                >
                  <form onSubmit={handleCheckoutInit} className="space-y-5">
                    <div>
                      <p className="text-xs text-gray-500 mb-3.5">
                        Saisissez l’adresse email sur laquelle vous souhaitez recevoir le lien de téléchargement immédiat de votre produit digital.
                      </p>
                      <Input
                        label="Adresse e-mail *"
                        type="email"
                        value={checkoutEmail}
                        onChange={(e) => setCheckoutEmail(e.target.value)}
                        placeholder="Ex: mon-email@gmail.com"
                        required
                      />
                    </div>

                    <div className="bg-brand-mint/30 p-4 rounded-xl border border-brand-green/10 flex items-start gap-3">
                      <Trees className="h-5 w-5 text-brand-green shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-brand-forest">Soutien aux créateurs</h4>
                        <p className="text-[11px] text-gray-600 mt-0.5 leading-snug">
                          95% du montant de cet achat est versé directement sur le compte CCP du créateur.
                        </p>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      variant="primary"
                      loading={checkoutLoading}
                      className="w-full h-12"
                    >
                      Payer {formatDZD(activeProductDetail.price_dzd)}
                    </Button>
                  </form>
                </Modal>
              </motion.div>
            )}

            {/* 4. AUTH: LOGIN VIEW */}
            {currentRoute === 'auth/login' && (
              <motion.div
                key="login"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="max-w-md mx-auto py-12"
              >
                <Card className="p-8 shadow-2xl rounded-[32px] border border-gray-150 space-y-6">
                  <div className="text-center space-y-2">
                    <div className="inline-flex h-12 w-12 rounded-2xl bg-brand-mint text-brand-green items-center justify-center mx-auto mb-1">
                      <Trees className="h-6 w-6" />
                    </div>
                    <h2 className="text-2xl font-display font-extrabold text-gray-900 tracking-tight leading-none">
                      Connexion Créateur & Acheteur
                    </h2>
                    <p className="text-xs text-gray-500">
                      Entrez votre email pour accéder à votre espace personnel.
                    </p>
                  </div>

                  <form onSubmit={(e) => handleAuthSubmit(e, false)} className="space-y-4">
                    <Input
                      label="Adresse email *"
                      type="email"
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="Ex: amine@gmail.com"
                      required
                    />

                    <Button
                      type="submit"
                      variant="primary"
                      loading={isAuthLoading}
                      className="w-full h-12"
                    >
                      Se connecter / Continuer &rarr;
                    </Button>
                  </form>

                  <div className="text-center pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-500">
                      Nouveau sur Money Forest ?{' '}
                      <button 
                        onClick={() => setRoute('auth/signup')}
                        className="text-brand-green font-bold hover:underline cursor-pointer"
                      >
                        Créer un compte
                      </button>
                    </p>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* 5. AUTH: SIGNUP VIEW */}
            {currentRoute === 'auth/signup' && (
              <motion.div
                key="signup"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="max-w-md mx-auto py-12"
              >
                <Card className="p-8 shadow-2xl rounded-[32px] border border-gray-150 space-y-6">
                  <div className="text-center space-y-2">
                    <div className="inline-flex h-12 w-12 rounded-2xl bg-brand-mint text-brand-green items-center justify-center mx-auto mb-1">
                      <Trees className="h-6 w-6" />
                    </div>
                    <h2 className="text-2xl font-display font-extrabold text-gray-900 tracking-tight leading-none">
                      Rejoindre la Money Forest 🌳
                    </h2>
                    <p className="text-xs text-gray-500">
                      Ouvrez votre boutique ou achetez des biens digitaux.
                    </p>
                  </div>

                  <form onSubmit={(e) => handleAuthSubmit(e, true)} className="space-y-4">
                    <Input
                      label="Adresse email *"
                      type="email"
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="Ex: lina@gmail.com"
                      required
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 font-display">
                        Que souhaitez-vous faire ? *
                      </label>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setAuthRole('buyer')}
                          className={`flex-1 h-11 rounded-xl text-xs font-display font-bold transition-all border cursor-pointer ${
                            authRole === 'buyer'
                              ? 'bg-brand-mint text-brand-forest border-brand-green/30 shadow-xs'
                              : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          Acheter uniquement
                        </button>
                        <button
                          type="button"
                          onClick={() => setAuthRole('creator')}
                          className={`flex-1 h-11 rounded-xl text-xs font-display font-bold transition-all border cursor-pointer ${
                            authRole === 'creator'
                              ? 'bg-brand-mint text-brand-forest border-brand-green/30 shadow-xs'
                              : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                          }`}
                        >
                          Vendre mes créations
                        </button>
                      </div>
                    </div>

                    {authRole === 'creator' && (
                      <Input
                        label="Nom de votre boutique créateur *"
                        value={authStoreName}
                        onChange={(e) => setAuthStoreName(e.target.value)}
                        placeholder="Ex: Lina Pixels"
                        required
                      />
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      loading={isAuthLoading}
                      className="w-full h-12 mt-2"
                    >
                      Créer mon compte &rarr;
                    </Button>
                  </form>

                  <div className="text-center pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-500">
                      Vous possédez déjà un compte ?{' '}
                      <button 
                        onClick={() => setRoute('auth/login')}
                        className="text-brand-green font-bold hover:underline cursor-pointer"
                      >
                        Se connecter
                      </button>
                    </p>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* 6. PAYMENT SUCCESS VIEW */}
            {currentRoute === 'payment/success' && (
              <motion.div
                key="payment-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto text-center py-12 space-y-6"
              >
                <div className="h-20 w-20 bg-brand-mint border-4 border-white shadow-lg text-brand-green rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-10 w-10 fill-current" />
                </div>

                <div className="space-y-2">
                  <h1 className="text-3xl font-display font-extrabold text-gray-900 tracking-tight leading-none">
                    Paiement Réussi !
                  </h1>
                  <p className="text-sm text-gray-500">
                    Merci pour votre achat. Votre paiement a été validé avec succès par la passerelle de paiement algérienne Chargily Pay.
                  </p>
                </div>

                {routeParams.simulated === 'true' && (
                  <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-amber-800 text-xs font-medium space-y-2.5">
                    <p>💡 Ceci est un achat simulé pour l'évaluation de Money Forest ! Cliquez ci-dessous pour forcer la validation immédiate de la commande.</p>
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="h-9 px-4 text-xs bg-amber-600 border-0 text-white"
                      onClick={() => triggerSimulatedSuccessWebhook(routeParams.order_id)}
                    >
                      Forcer le statut Payé
                    </Button>
                  </div>
                )}

                <div className="space-y-3 pt-4">
                  <Button
                    variant="primary"
                    onClick={() => setRoute('buyer/purchases')}
                    className="w-full h-12 cursor-pointer"
                  >
                    Accéder à mes téléchargements
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setRoute('marketplace')}
                    className="w-full h-11 cursor-pointer"
                  >
                    Continuer mes achats
                  </Button>
                </div>
              </motion.div>
            )}

            {/* 7. PAYMENT FAILED VIEW */}
            {currentRoute === 'payment/failed' && (
              <motion.div
                key="payment-failed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto text-center py-12 space-y-6"
              >
                <div className="h-20 w-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
                  <XCircle className="h-10 w-10 fill-current" />
                </div>

                <div className="space-y-2">
                  <h1 className="text-3xl font-display font-extrabold text-gray-900 tracking-tight leading-none">
                    Paiement Échoué
                  </h1>
                  <p className="text-sm text-gray-500">
                    La transaction a été annulée ou rejetée par votre banque. Aucun montant n’a été prélevé sur votre carte CCP / CIB.
                  </p>
                </div>

                <div className="space-y-3 pt-4">
                  <Button
                    variant="primary"
                    onClick={() => setRoute('marketplace')}
                    className="w-full h-12 cursor-pointer"
                  >
                    Réessayer
                  </Button>
                </div>
              </motion.div>
            )}

            {/* 8. DOWNLOADS ACCESS PAGE */}
            {currentRoute.startsWith('download/') && (
              <motion.div
                key="download-page"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-lg mx-auto py-12 space-y-6 text-center"
              >
                {isDownloadPageLoading ? (
                  <p className="text-sm text-gray-400">Génération du lien de téléchargement crypté...</p>
                ) : downloadPageData ? (
                  <Card className="p-8 space-y-6 rounded-[32px] border border-gray-150">
                    <div className="h-16 w-16 bg-brand-mint text-brand-green rounded-full flex items-center justify-center mx-auto">
                      <Download className="h-8 w-8" />
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-gray-400 font-mono uppercase tracking-wider">Téléchargement Prêt</p>
                      <h2 className="text-2xl font-display font-bold text-gray-900 leading-tight">
                        {downloadPageData.product_title}
                      </h2>
                      <p className="text-xs text-gray-500">
                        Votre fichier digital est prêt. Vous pouvez le télécharger via le lien sécurisé ci-dessous.
                      </p>
                    </div>

                    <div className="border border-dashed border-gray-200 p-4 rounded-xl bg-gray-50/50 flex justify-between items-center">
                      <div className="text-left">
                        <p className="text-[10px] font-semibold text-gray-400 font-mono uppercase tracking-wide">Type de produit</p>
                        <p className="text-xs font-bold text-gray-800">Fichier de livraison (PDF/ZIP)</p>
                      </div>
                      <Badge variant="success">{downloadPageData.download?.download_count} téléchargements</Badge>
                    </div>

                    <a 
                      href={downloadPageData.file_url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full h-12 rounded-full bg-brand-green hover:bg-brand-forest text-white flex items-center justify-center gap-2 font-display font-bold text-sm shadow-brand hover:scale-[1.02] transition-all"
                    >
                      <Download className="h-4.5 w-4.5" />
                      Télécharger le Fichier Digital (PDF/ZIP)
                    </a>
                  </Card>
                ) : (
                  <Card className="p-8 text-center text-gray-400">
                    Jeton de téléchargement expiré ou invalide.
                  </Card>
                )}
              </motion.div>
            )}

            {/* 9. PUBLIC CREATOR STORE PUBLIC VIEW */}
            {currentRoute.startsWith('store/') && publicStoreData && (
              <motion.div
                key="store-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-10 py-4"
              >
                {/* Store Header Banner */}
                <div 
                  className="h-48 sm:h-64 rounded-[32px] p-8 flex items-end relative overflow-hidden"
                  style={{ backgroundColor: publicStoreData.page?.banner_color || '#00CF31' }}
                >
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="flex flex-col sm:flex-row items-center gap-5 z-10">
                    <img 
                      src={publicStoreData.page?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'} 
                      alt={publicStoreData.page?.store_name} 
                      className="h-20 w-20 sm:h-24 sm:w-24 rounded-full border-4 border-white/40 object-cover shadow-lg"
                    />
                    <div className="text-center sm:text-left text-white space-y-1">
                      <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
                        {publicStoreData.page?.store_name}
                      </h1>
                      <p className="text-xs sm:text-sm font-medium text-white/90 max-w-xl">
                        {publicStoreData.page?.bio}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Grid list of creative products */}
                <div className="space-y-4">
                  <h2 className="text-2xl font-display font-extrabold text-gray-900 leading-none">
                    Produits de {publicStoreData.page?.store_name} ({publicStoreData.products?.length || 0})
                  </h2>
                  <ProductGrid products={publicStoreData.products || []} isLoading={isPublicStoreLoading} />
                </div>
              </motion.div>
            )}

            {/* 10. CREATOR SPACE DASHBOARD MAIN MODULES */}
            {currentRoute.startsWith('dashboard') && user && user.role === 'creator' && (
              <motion.div
                key="dashboard-root"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-8"
              >
                {/* Sidebar */}
                <DashboardSidebar />

                {/* Dashboard Core Screens */}
                <div className="flex-1 space-y-8">
                  
                  {/* SCREEN 1: OVERVIEW */}
                  {currentRoute === 'dashboard' && analyticsData && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-display font-extrabold text-gray-900">
                          Bonjour, {user.store_name} 👋
                        </h2>
                        <p className="text-xs text-gray-500 mt-1">
                          Voici les performances de votre boutique d'Alger en temps réel.
                        </p>
                      </div>

                      {/* Stat grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatsCard
                          title="Revenus Totaux (DA)"
                          value={formatDZD(analyticsData.stats?.totalRevenue)}
                          subtitle="Fonds totaux générés"
                          trend="+14%"
                          accentColor="#00CF31"
                        />
                        <StatsCard
                          title="Ventes Totales"
                          value={analyticsData.stats?.totalSales}
                          subtitle="Produits vendus"
                          trend="+8%"
                          accentColor="#8A6CFF"
                        />
                        <StatsCard
                          title="Visites Boutique"
                          value={analyticsData.stats?.totalViews}
                          subtitle="Visiteurs uniques"
                          trend="+22%"
                          accentColor="#6BD8FF"
                        />
                        <StatsCard
                          title="Note Globale"
                          value={`${analyticsData.stats?.avgRating || '5.0'} / 5`}
                          subtitle="Avis clients"
                          trend="+0.2"
                          accentColor="#FFD84D"
                        />
                      </div>

                      {/* Revenue Chart */}
                      <RevenueChart data={analyticsData.lineChartData} />

                      {/* Orders table grid */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-8">
                          <OrdersTable orders={analyticsData.recentOrders} />
                        </div>
                        <div className="lg:col-span-4 bg-white rounded-[24px] border border-gray-100 p-6 shadow-soft space-y-4">
                          <h3 className="text-base font-display font-bold text-gray-900 leading-none">
                            Meilleurs Produits
                          </h3>
                          <div className="divide-y divide-gray-50">
                            {analyticsData.topProducts?.map((p: any) => (
                              <div key={p.id} className="py-3 flex items-center justify-between">
                                <div className="flex items-center gap-3 max-w-[150px]">
                                  <img src={p.cover_url} alt="" className="h-8 w-12 object-cover rounded" />
                                  <span className="text-xs font-bold text-gray-800 truncate">{p.title}</span>
                                </div>
                                <span className="text-xs font-semibold text-gray-500 font-mono">{p.sales_count} ventes</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 2: PRODUCTS MANAGER */}
                  {currentRoute === 'dashboard/products' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="text-2xl font-display font-extrabold text-gray-900">
                            Mes Produits Digitaux
                          </h2>
                          <p className="text-xs text-gray-500 mt-1">
                            Créez, éditez ou archivez vos fichiers de livraison.
                          </p>
                        </div>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setActiveFormProduct(null);
                            setIsProductFormOpen(true);
                          }}
                          className="h-11 cursor-pointer"
                        >
                          + Nouveau produit
                        </Button>
                      </div>

                      <ProductsTable
                        products={creatorProducts}
                        onEdit={(prod) => {
                          setActiveFormProduct(prod);
                          setIsProductFormOpen(true);
                        }}
                        onDelete={handleProductDelete}
                        onPreview={(slug) => setRoute(`product/${slug}`)}
                      />

                      {/* Product Creator/Edit Modal */}
                      <Modal
                        isOpen={isProductFormOpen}
                        onClose={() => {
                          setIsProductFormOpen(false);
                          setActiveFormProduct(null);
                        }}
                        title={activeFormProduct ? 'Modifier le produit' : 'Créer un produit digital'}
                      >
                        <ProductForm
                          initialData={activeFormProduct}
                          categories={categories}
                          onSubmit={handleProductFormSubmit}
                          onCancel={() => {
                            setIsProductFormOpen(false);
                            setActiveFormProduct(null);
                          }}
                        />
                      </Modal>
                    </div>
                  )}

                  {/* SCREEN 3: CREATOR SALES / ORDERS LOG */}
                  {currentRoute === 'dashboard/orders' && analyticsData && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-display font-extrabold text-gray-900">
                          Journal des Ventes
                        </h2>
                        <p className="text-xs text-gray-500 mt-1">
                          Liste complète des transactions validées par Carte Edahabia / CIB.
                        </p>
                      </div>

                      <OrdersTable orders={analyticsData.recentOrders} />
                    </div>
                  )}

                  {/* SCREEN 4: ADVANCED ANALYTICS */}
                  {currentRoute === 'dashboard/analytics' && analyticsData && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-display font-extrabold text-gray-900">
                          Analyses & Statistiques
                        </h2>
                        <p className="text-xs text-gray-500 mt-1">
                          Gains par catégorie et répartition des performances.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <RevenueChart data={analyticsData.lineChartData} />
                        
                        <Card className="p-6">
                          <h3 className="text-base font-display font-bold text-gray-900 mb-4">Gains par catégorie</h3>
                          {analyticsData.categoryData?.length === 0 ? (
                            <p className="text-xs text-gray-400 italic">Aucune donnée disponible.</p>
                          ) : (
                            <div className="space-y-4">
                              {analyticsData.categoryData?.map((c: any) => (
                                <div key={c.name} className="space-y-1">
                                  <div className="flex justify-between text-xs font-semibold">
                                    <span>{c.name}</span>
                                    <span className="font-mono text-brand-green">{formatDZD(c.value)}</span>
                                  </div>
                                  <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                                    <div className="h-full bg-brand-green" style={{ width: `${(c.value / (analyticsData.stats?.totalRevenue || 1)) * 100}%` }} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </Card>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 5: PUBLIC PAGE DESIGN BUILDER */}
                  {currentRoute === 'dashboard/page-builder' && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-display font-extrabold text-gray-900">
                          Configuration de votre Boutique Public
                        </h2>
                        <p className="text-xs text-gray-500 mt-1">
                          Personnalisez vos descriptions de marque, avatars, bannières et réseaux sociaux.
                        </p>
                      </div>

                      <Card className="p-8 max-w-3xl">
                        <PageBuilderForm
                          initialData={creatorPageConfig}
                          onSubmit={handlePageBuilderSubmit}
                          isLoading={isPageBuilderLoading}
                        />
                      </Card>
                    </div>
                  )}

                  {/* SCREEN 6: RETRAITS CCP / BARIDIMOB */}
                  {currentRoute === 'dashboard/payouts' && analyticsData && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-display font-extrabold text-gray-900">
                          Retraits CCP & Baridimob
                        </h2>
                        <p className="text-xs text-gray-500 mt-1">
                          Transférez vos gains de la Money Forest directement sur votre compte CCP (Algérie Poste) ou Baridimob.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Payout Form */}
                        <div className="lg:col-span-5">
                          <Card className="p-6 space-y-4">
                            <h3 className="text-base font-display font-bold text-gray-900 leading-none">Demander un retrait</h3>
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                              <span className="text-[10px] font-semibold text-gray-400 font-mono uppercase tracking-wide">Solde Disponible</span>
                              <h2 className="text-2xl font-display font-extrabold text-brand-green mt-1">
                                {formatDZD(analyticsData.stats?.totalRevenue)}
                              </h2>
                            </div>

                            <form onSubmit={handlePayoutSubmit} className="space-y-4">
                              <Input
                                label="Montant à retirer (DA) *"
                                type="number"
                                min="1000"
                                value={payoutAmount}
                                onChange={(e) => setPayoutAmount(e.target.value)}
                                placeholder="Min: 1000 DA"
                                required
                              />

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5 font-display">Mode de paiement *</label>
                                <div className="flex gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setPayoutMethod('ccp')}
                                    className={`flex-1 h-11 rounded-xl text-xs font-display font-bold transition-all border cursor-pointer ${
                                      payoutMethod === 'ccp' 
                                        ? 'bg-brand-mint text-brand-forest border-brand-green/30 shadow-xs' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                    }`}
                                  >
                                    Virement CCP
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPayoutMethod('baridimob')}
                                    className={`flex-1 h-11 rounded-xl text-xs font-display font-bold transition-all border cursor-pointer ${
                                      payoutMethod === 'baridimob' 
                                        ? 'bg-brand-mint text-brand-forest border-brand-green/30 shadow-xs' 
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                    }`}
                                  >
                                    Baridimob (RIP)
                                  </button>
                                </div>
                              </div>

                              {payoutMethod === 'ccp' ? (
                                <div className="grid grid-cols-4 gap-2">
                                  <div className="col-span-3">
                                    <Input
                                      label="Numéro de compte CCP *"
                                      value={ccpNum}
                                      onChange={(e) => setCcpNum(e.target.value)}
                                      placeholder="Ex: 0012345678"
                                      required
                                    />
                                  </div>
                                  <div>
                                    <Input
                                      label="Clé *"
                                      value={ccpKey}
                                      onChange={(e) => setCcpKey(e.target.value)}
                                      placeholder="92"
                                      required
                                    />
                                  </div>
                                </div>
                              ) : (
                                <Input
                                  label="Numéro RIP Baridimob *"
                                  value={baridiRip}
                                  onChange={(e) => setBaridiRip(e.target.value)}
                                  placeholder="0079999900..."
                                  required
                                />
                              )}

                              <Button
                                type="submit"
                                variant="primary"
                                loading={payoutLoading}
                                className="w-full h-11 text-sm mt-3"
                              >
                                Envoyer la demande de retrait
                              </Button>
                            </form>
                          </Card>
                        </div>

                        {/* Payout History logs */}
                        <div className="lg:col-span-7">
                          <Card className="p-6">
                            <h3 className="text-base font-display font-bold text-gray-900 mb-4">Historique de vos retraits</h3>
                            {payouts.length === 0 ? (
                              <p className="text-xs text-gray-400 italic">Aucune demande de retrait effectuée.</p>
                            ) : (
                              <div className="divide-y divide-gray-50">
                                {payouts.map((p) => (
                                  <div key={p.id} className="py-3 flex justify-between items-center text-xs">
                                    <div>
                                      <p className="font-bold text-gray-800">Retrait par {p.method.toUpperCase()}</p>
                                      <p className="text-gray-400 mt-0.5">{formatDate(p.created_at)}</p>
                                    </div>
                                    <div className="text-right">
                                      <p className="font-bold font-mono text-gray-800">{formatDZD(p.amount_dzd)}</p>
                                      <Badge variant={p.status === 'approved' ? 'success' : 'gray'} className="mt-1">
                                        {p.status === 'approved' ? 'Validé' : 'En attente'}
                                      </Badge>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </Card>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            )}

            {/* 11. BUYER PURCHASES LIST VIEW */}
            {currentRoute === 'buyer/purchases' && user && user.role === 'buyer' && (
              <motion.div
                key="buyer-purchases"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6 py-4"
              >
                <div>
                  <h1 className="text-3xl font-display font-extrabold text-gray-900 tracking-tight leading-none">
                    Mes Téléchargements
                  </h1>
                  <p className="text-sm text-gray-500 mt-1.5">
                    Accédez aux fichiers de livraison de vos produits digitaux achetés.
                  </p>
                </div>

                {isPurchasesLoading ? (
                  <p className="text-sm text-gray-400">Chargement de vos achats...</p>
                ) : purchases.length === 0 ? (
                  <Card className="p-12 text-center text-gray-400 space-y-4">
                    <Inbox className="h-10 w-10 mx-auto text-gray-300" />
                    <p>Vous n’avez aucun achat enregistré sous l’adresse email {user.email}.</p>
                    <Button 
                      variant="primary" 
                      onClick={() => setRoute('marketplace')}
                      className="h-11 text-xs"
                    >
                      Explorer les produits
                    </Button>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {purchases.map((pur) => (
                      <Card key={pur.id} className="p-5 flex gap-4.5 bg-white shadow-soft hover:shadow-md transition-all">
                        <img 
                          src={pur.product_cover} 
                          alt="" 
                          className="h-20 w-32 object-cover rounded-xl border border-gray-100 shrink-0" 
                        />
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-display font-bold text-base text-gray-900 line-clamp-1">{pur.product_title}</h3>
                            <p className="text-[10px] text-gray-400 font-mono mt-0.5">Acheté le {formatDate(pur.created_at)}</p>
                          </div>
                          
                          <div className="flex items-center gap-2 mt-3.5">
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => setRoute(`download/${pur.download_token}`)}
                              className="h-9 px-4 text-xs flex items-center gap-1 cursor-pointer"
                            >
                              <Download className="h-3.5 w-3.5" />
                              Télécharger
                            </Button>
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => setActiveReviewProduct(pur.product_id)}
                              className="h-9 px-4 text-xs cursor-pointer"
                            >
                              Avis
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Review Writer modal */}
                <Modal
                  isOpen={!!activeReviewProduct}
                  onClose={() => setActiveReviewProduct(null)}
                  title="Laisser un avis"
                >
                  <ReviewForm
                    onSubmit={handleReviewSubmit}
                    isLoading={reviewLoading}
                  />
                </Modal>
              </motion.div>
            )}

          </AnimatePresence>
        </main>
      </div>

      <Footer />
    </div>
  );
}
