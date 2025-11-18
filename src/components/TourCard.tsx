import { Star, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useNavigate } from 'react-router-dom';

interface TourCardProps {
  id: string;
  image: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
}

export const TourCard = ({ id, image, title, location, price, rating, reviews, category }: TourCardProps) => {
  const { t } = useLanguage();
  const { toggleTourFavorite, isTourFavorited } = useFavorites();
  const navigate = useNavigate();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleTourFavorite(id);
  };

  return (
    <Card 
      className="group overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 cursor-pointer border-0 bg-card hover:-translate-y-2 animate-fade-in-up"
      onClick={() => navigate(`/tour/${id}`)}
    >
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
        />
        <Badge className="absolute top-4 left-4 z-20 bg-secondary/95 backdrop-blur-sm text-secondary-foreground border-0 shadow-lg px-3 py-1 font-semibold">
          {category}
        </Badge>
        <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur-sm p-2 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer" onClick={handleFavoriteClick}>
          <Heart className={`h-5 w-5 text-red-500 hover:fill-red-500 transition-all ${isTourFavorited(id) ? 'fill-red-500' : ''}`} />
        </div>
      </div>
      
      <CardContent className="p-5 space-y-3 relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
        
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className="font-playfair font-bold text-xl line-clamp-1 group-hover:text-primary transition-colors">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
              <span className="inline-block w-1 h-1 bg-primary rounded-full"></span>
              {location}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1 bg-secondary/10 px-2 py-1 rounded-full">
            <Star className="h-4 w-4 fill-secondary text-secondary" />
            <span className="font-bold text-foreground">{rating}</span>
          </div>
          <span className="text-muted-foreground">({reviews} {t('reviews')})</span>
        </div>
        
        <div className="pt-3 border-t border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">{t('from')}</span>
              <span className="text-3xl font-playfair font-black text-primary">${price}</span>
              <span className="text-xs text-muted-foreground">{t('perPerson')}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
              <span className="text-primary group-hover:text-white transition-colors">→</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
