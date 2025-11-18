import { Card, CardContent } from '../components/ui/card';
import { LucideIcon, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useFavorites } from '../contexts/FavoritesContext';

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  category: string;
}

export const CategoryCard = ({ icon: Icon, title, description, image, category }: CategoryCardProps) => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { toggleCategoryFavorite, isCategoryFavorited } = useFavorites();

  const handleClick = () => {
    navigate(`/category/${category}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleCategoryFavorite(category);
  };
  
  return (
    <Card 
      onClick={handleClick}
      className="group overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 cursor-pointer border-0 bg-card hover:-translate-y-1 animate-fade-in-up"
    >
      <div className="relative h-40 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-2"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-primary/90 transition-all duration-500" />
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute top-4 right-4 z-20 bg-white/95 backdrop-blur-sm p-2 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer" onClick={handleFavoriteClick}>
          <Heart className={`h-5 w-5 text-red-500 hover:fill-red-500 transition-all ${isCategoryFavorited(category) ? 'fill-red-500' : ''}`} />
        </div>

        <div className="absolute bottom-4 left-4 right-4 z-10 transform transition-all duration-500">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-md p-3 rounded-xl group-hover:bg-white group-hover:scale-110 transition-all duration-500">
              <Icon className="h-6 w-6 text-white group-hover:text-primary transition-colors" />
            </div>
            <div className="flex-1">
              <h3 className="font-playfair font-bold text-lg text-white group-hover:text-secondary transition-colors">{title}</h3>
            </div>
          </div>
        </div>
      </div>
      
      <CardContent className="p-5 relative">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        <div className="mt-3 flex items-center gap-2 text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <span>{t('explore')}</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </CardContent>
    </Card>
  );
};
