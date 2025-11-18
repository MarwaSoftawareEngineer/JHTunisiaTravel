import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Header } from '../components/Header';
import { TourCard } from '../components/TourCard';
import { tours } from '../data/tours';
import { Landmark, Mountain, Waves, UtensilsCrossed, ArrowLeft } from 'lucide-react';

const categoryIcons = {
  cultural: Landmark,
  desert: Mountain,
  coastal: Waves,
  food: UtensilsCrossed,
};

const CategoryDestinations = () => {
  const { category } = useParams<{ category: string }>();
  const { t } = useLanguage();

  const filteredTours = tours.filter(tour =>
    tour.category === category
  );

  const getCategoryTitle = () => {
    switch(category) {
      case 'cultural': return t('culturalTours');
      case 'desert': return t('desertAdventures');
      case 'coastal': return t('coastalActivities');
      case 'food': return t('foodWine');
      default: return 'Destinations';
    }
  };

  const getCategoryDescription = () => {
    switch(category) {
      case 'cultural': return t('culturalDesc');
      case 'desert': return t('desertDesc');
      case 'coastal': return t('coastalDesc');
      case 'food': return t('foodDesc');
      default: return 'Explore our curated selection of tours';
    }
  };

  const CategoryIcon = categoryIcons[category as keyof typeof categoryIcons] || Landmark;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container px-4 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="font-semibold">{t('backToHome')}</span>
        </Link>

        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 mb-4 animate-scale-in">
            <CategoryIcon className="w-10 h-10 text-primary" />
          </div>

          <h1 className="text-4xl md:text-5xl font-playfair font-black text-foreground">
            {getCategoryTitle()}
          </h1>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {getCategoryDescription()}
          </p>

          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
            <span className="text-sm font-semibold text-primary">
              {filteredTours.length} {filteredTours.length === 1 ? t('tour') : t('tours')} Available
            </span>
          </div>
        </div>

        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredTours.map((tour, index) => (
              <div key={tour.id} style={{ animationDelay: `${index * 100}ms` }}>
                <TourCard {...tour} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              {t('noFavoriteTours')}
            </p>
          </div>
        )}
      </main>

      <footer className="border-t bg-muted/30 mt-24">
        <div className="container px-4 py-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-3xl">🇹🇳</span>
            <h3 className="text-xl font-playfair font-bold text-primary">{t('appName')}</h3>
          </div>
          <p className="text-muted-foreground text-sm">
            {t('copyright')}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default CategoryDestinations;
