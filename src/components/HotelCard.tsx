import { Hotel } from '../types/hotel';
import { Card } from './ui/card';
import { Star, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const HotelCard = ({ name, location, image, rating, reviews, price, stars, amenities }: Hotel) => {
  const { t } = useLanguage();

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer border-border/50 bg-card">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <div className="flex items-center gap-1">
            {[...Array(stars)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-primary text-primary" />
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-5 space-y-3">
        <div>
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {name}
          </h3>
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-1">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {amenities.slice(0, 3).map((amenity, index) => (
            <span key={index} className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground">
              {amenity}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="font-semibold text-foreground">{rating}</span>
            <span className="text-sm text-muted-foreground">({reviews} reviews)</span>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">${price}</div>
            <div className="text-xs text-muted-foreground">per night</div>
          </div>
        </div>
      </div>
    </Card>
  );
};
