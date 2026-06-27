import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { Button } from '../ui/Button';

interface ReviewFormProps {
  onSubmit: (rating: number, comment: string) => void;
  isLoading?: boolean;
}

export const ReviewForm: React.FC<ReviewFormProps> = ({ onSubmit, isLoading = false }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      alert('Veuillez entrer un commentaire.');
      return;
    }
    onSubmit(rating, comment);
    setComment('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5 font-display">
          Votre Note
        </label>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => {
            const isFilled = hoveredRating !== null ? star <= hoveredRating : star <= rating;
            return (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(null)}
                className="p-1 text-accent-sun hover:scale-110 transition-transform cursor-pointer"
              >
                <Star className={`h-8 w-8 ${isFilled ? 'fill-current' : 'text-gray-200'}`} />
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5 font-display">
          Votre avis détaillé
        </label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          placeholder="Qu'avez-vous pensé de ce produit digital ? Qualité, utilité, etc."
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
          required
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="sm"
        loading={isLoading}
        className="w-full h-11"
      >
        Soumettre l'avis
      </Button>
    </form>
  );
};
