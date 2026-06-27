import React, { useState, useEffect } from 'react';
import { CreatorPage } from '../../types';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

interface PageBuilderFormProps {
  initialData?: CreatorPage | null;
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

const COLOR_PRESETS = [
  { name: 'Forest Green', value: '#00CF31' },
  { name: 'Cosmic Purple', value: '#8A6CFF' },
  { name: 'Sunset Orange', value: '#FF8A3D' },
  { name: 'Sky Blue', value: '#6BD8FF' },
  { name: 'Baridi Dark Blue', value: '#0A3B5C' },
  { name: 'Hot Pink', value: '#FF6BB5' }
];

export const PageBuilderForm: React.FC<PageBuilderFormProps> = ({
  initialData,
  onSubmit,
  isLoading = false
}) => {
  const [storeName, setStoreName] = useState('');
  const [storeSlug, setStoreSlug] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [bannerColor, setBannerColor] = useState('#00CF31');
  const [facebook, setFacebook] = useState('');
  const [instagram, setInstagram] = useState('');
  const [youtube, setYoutube] = useState('');
  const [twitter, setTwitter] = useState('');

  useEffect(() => {
    if (initialData) {
      setStoreName(initialData.store_name || '');
      setStoreSlug(initialData.store_slug || '');
      setBio(initialData.bio || '');
      setAvatarUrl(initialData.avatar_url || '');
      setBannerColor(initialData.banner_color || '#00CF31');
      setFacebook(initialData.social_links?.facebook || '');
      setInstagram(initialData.social_links?.instagram || '');
      setYoutube(initialData.social_links?.youtube || '');
      setTwitter(initialData.social_links?.twitter || '');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName || !storeSlug) {
      alert('Veuillez remplir le nom et le slug de la boutique.');
      return;
    }

    onSubmit({
      store_name: storeName,
      store_slug: storeSlug.toLowerCase().replace(/[^a-z0-9-]+/g, ''),
      bio,
      avatar_url: avatarUrl,
      banner_color: bannerColor,
      social_links: {
        facebook,
        instagram,
        youtube,
        twitter
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        {/* Name & Slug Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Nom de la boutique *"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            placeholder="Ex: Amine Codeur"
            required
          />

          <Input
            label="Lien de la boutique (Slug) *"
            value={storeSlug}
            onChange={(e) => setStoreSlug(e.target.value)}
            placeholder="Ex: amine-dev"
            required
          />
        </div>

        {/* Bio */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5 font-display">
            Biographie de la boutique
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            placeholder="Parlez de vos créations, votre expertise ou vos services aux visiteurs."
            className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
          />
        </div>

        {/* Avatar URL */}
        <Input
          label="Lien de votre Avatar (Image URL)"
          value={avatarUrl}
          onChange={(e) => setAvatarUrl(e.target.value)}
          placeholder="Ex: https://notresite.com/images/mon-avatar.jpg"
        />

        {/* Custom Brand Banner Color Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 font-display">
            Couleur de votre marque / bannière
          </label>
          <div className="flex flex-wrap gap-2.5 items-center">
            {COLOR_PRESETS.map((color) => (
              <button
                type="button"
                key={color.value}
                onClick={() => setBannerColor(color.value)}
                className={`h-9 px-3.5 rounded-full text-xs font-bold text-white transition-all scale-100 cursor-pointer ${
                  bannerColor === color.value ? 'ring-2 ring-black scale-105' : 'opacity-85'
                }`}
                style={{ backgroundColor: color.value }}
              >
                {color.name}
              </button>
            ))}
            <input
              type="color"
              value={bannerColor}
              onChange={(e) => setBannerColor(e.target.value)}
              className="h-9 w-9 p-0 border-0 rounded-full cursor-pointer overflow-hidden shrink-0"
            />
          </div>
        </div>

        {/* Social Network Section */}
        <div className="border-t border-gray-100 pt-5 space-y-4">
          <p className="text-[10px] font-extrabold text-gray-400 font-mono uppercase tracking-wider">
            Réseaux Sociaux
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Facebook"
              value={facebook}
              onChange={(e) => setFacebook(e.target.value)}
              placeholder="Ex: https://facebook.com/..."
            />
            <Input
              label="Instagram"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              placeholder="Ex: https://instagram.com/..."
            />
            <Input
              label="YouTube"
              value={youtube}
              onChange={(e) => setYoutube(e.target.value)}
              placeholder="Ex: https://youtube.com/c/..."
            />
            <Input
              label="Twitter / X"
              value={twitter}
              onChange={(e) => setTwitter(e.target.value)}
              placeholder="Ex: https://twitter.com/..."
            />
          </div>
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="sm"
        loading={isLoading}
        className="w-full h-12"
      >
        Enregistrer les modifications de la page
      </Button>
    </form>
  );
};
