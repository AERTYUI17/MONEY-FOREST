import React, { useState, useEffect } from 'react';
import { Product, Category } from '../../types';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface ProductFormProps {
  initialData?: Product | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
  categories: Category[];
}

const PRESET_COVERS = [
  { id: 'pres-1', name: 'Dev & SaaS', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80' },
  { id: 'pres-2', name: 'E-Book / Writing', url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80' },
  { id: 'pres-3', name: 'Design Assets', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=600&q=80' },
  { id: 'pres-4', name: 'Course Cover', url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80' }
];

export const ProductForm: React.FC<ProductFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  categories
}) => {
  const [title, setTitle] = useState('');
  const [priceDzd, setPriceDzd] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [status, setStatus] = useState<'active' | 'draft'>('active');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setPriceDzd(initialData.price_dzd.toString());
      setDescription(initialData.description);
      setCategoryId(initialData.category_id);
      setCoverUrl(initialData.cover_url);
      setFileUrl(initialData.file_url);
      setStatus(initialData.status);
    } else {
      // Defaults
      setTitle('');
      setPriceDzd('');
      setDescription('');
      setCategoryId(categories[0]?.id || '');
      setCoverUrl(PRESET_COVERS[0].url);
      setFileUrl('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf');
      setStatus('active');
    }
  }, [initialData, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !priceDzd || !description || !categoryId) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    setIsLoading(true);
    onSubmit({
      title,
      price_dzd: parseFloat(priceDzd),
      description,
      category_id: categoryId,
      cover_url: coverUrl,
      file_url: fileUrl,
      status
    });
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        {/* Title */}
        <Input
          label="Titre du produit *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex: Template React d’E-Commerce Algérien"
          required
        />

        {/* Price & Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Prix (DZD) *"
            type="number"
            min="0"
            value={priceDzd}
            onChange={(e) => setPriceDzd(e.target.value)}
            placeholder="Ex: 2500"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5 font-display">
              Catégorie *
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="flex h-12 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 focus-visible:border-brand-green bg-white transition-all cursor-pointer"
              required
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5 font-display">
            Description détaillée *
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Décrivez ce que contient votre produit digital, comment l'utiliser, etc."
            className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
            required
          />
        </div>

        {/* Cover Image URL Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 font-display">
            Image de couverture (URL)
          </label>
          <Input
            value={coverUrl}
            onChange={(e) => setCoverUrl(e.target.value)}
            placeholder="URL de l'image de couverture"
            className="mb-3"
          />
          <div className="space-y-1.5">
            <span className="text-xs text-gray-400 font-mono uppercase tracking-wider block">Presets recommandés</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PRESET_COVERS.map((pres) => (
                <div
                  key={pres.id}
                  onClick={() => setCoverUrl(pres.url)}
                  className={`border-2 rounded-xl overflow-hidden cursor-pointer transition-all aspect-video relative ${
                    coverUrl === pres.url ? 'border-brand-green shadow-sm' : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <img src={pres.url} alt={pres.name} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/30 flex items-end p-1.5">
                    <span className="text-[10px] font-bold text-white leading-none truncate">{pres.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Digital Product File Destination (URL mock / Real files bucket placeholder) */}
        <Input
          label="Fichier à télécharger (URL) *"
          value={fileUrl}
          onChange={(e) => setFileUrl(e.target.value)}
          placeholder="Ex: https://notresite.com/fichiers/nom-du-pack.zip"
          required
        />

        {/* Draft / Active */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 font-display">
            Status du produit
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStatus('active')}
              className={`flex-1 h-12 rounded-xl font-display font-bold text-sm transition-all border cursor-pointer ${
                status === 'active' 
                  ? 'bg-brand-mint text-brand-forest border-brand-green/30 shadow-xs' 
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              Publier Immédiatement
            </button>
            <button
              type="button"
              onClick={() => setStatus('draft')}
              className={`flex-1 h-12 rounded-xl font-display font-bold text-sm transition-all border cursor-pointer ${
                status === 'draft' 
                  ? 'bg-gray-100 text-gray-800 border-gray-300 shadow-xs' 
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              Enregistrer en Brouillon
            </button>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onCancel}
          className="h-12 cursor-pointer"
        >
          Annuler
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="sm"
          loading={isLoading}
          className="h-12 cursor-pointer"
        >
          {initialData ? 'Sauvegarder les modifications' : 'Créer et publier'}
        </Button>
      </div>
    </form>
  );
};
