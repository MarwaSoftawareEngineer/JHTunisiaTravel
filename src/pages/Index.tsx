import { LanguageProvider } from '../contexts/LanguageContext';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { TourCard } from '../components/TourCard';
import { HotelCard } from '../components/HotelCard';
import { CategoryCard } from '../components/CategoryCard';
import { ContactSection } from '../components/ContactSection';
import { useLanguage } from '../contexts/LanguageContext';
import { Landmark, Mountain, Waves, UtensilsCrossed } from 'lucide-react';
import { tours } from '../data/tours';
import { hotels } from '../data/hotels';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

import culturalTour from '../assets/cultural-tour.jpg';
import desertTour from '../assets/desert-tour.jpg';
import beachTour from '../assets/beach-tour.jpg';
import foodTour from '../assets/food-tour.jpg';
import Footer from '../components/Footer';

const IndexContent = () => {
  const { t } = useLanguage();

  const categories = [
    {
      icon: Landmark,
      title: t('culturalTours'),
      description: t('culturalDesc'),
      image: culturalTour,
      category: 'cultural',
    },
    {
      icon: Mountain,
      title: t('desertAdventures'),
      description: t('desertDesc'),
      image: desertTour,
      category: 'desert',
    },
    {
      icon: Waves,
      title: t('coastalActivities'),
      description: t('coastalDesc'),
      image: beachTour,
      category: 'coastal',
    },
    {
      icon: UtensilsCrossed,
      title: t('foodWine'),
      description: t('foodDesc'),
      image: foodTour,
      category: 'food',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      <main className="container px-4 py-16 space-y-24">
        <section className="relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
          
          <div className="text-center mb-12 space-y-3">
            <div className="inline-block mb-2">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Popular Choices</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-playfair font-black text-foreground">
              {t('featuredTours')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Handpicked adventures that showcase the best of Tunisia
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tours.map((tour, index) => (
              <div key={tour.id} style={{ animationDelay: `${index * 100}ms` }}>
                <TourCard {...tour} />
              </div>
            ))}
          </div>
        </section>

        <section className="relative">
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10" />
          
          <div className="text-center mb-12 space-y-3">
            <div className="inline-block mb-2">
              <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Explore by Theme</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-playfair font-black text-foreground">
              {t('categories')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find your perfect adventure based on your interests
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div key={index} style={{ animationDelay: `${index * 100}ms` }}>
                <CategoryCard {...category} />
              </div>
            ))}
          </div>
        </section>

        <section className="relative">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
          
          <div className="text-center mb-12 space-y-3">
            <div className="inline-block mb-2">
              <span className="text-sm font-semibold text-accent uppercase tracking-wider">Where to Stay</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-playfair font-black text-foreground">
              Featured Hotels
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Carefully selected accommodations across Tunisia for your comfort
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3000,
              }) as unknown as any,
            ]}
            className="w-full max-w-7xl mx-auto animate-scale-in"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {hotels.map((hotel) => (
                <CarouselItem key={hotel.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="animate-fade-in">
                    <HotelCard {...hotel} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 -translate-x-1/2" />
            <CarouselNext className="right-0 translate-x-1/2" />
          </Carousel>
          
          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hotels.map((hotel, index) => (
              <div key={hotel.id} style={{ animationDelay: `${index * 100}ms` }}>
                <HotelCard {...hotel} />
              </div>
            ))}
          </div> */}
        </section>
        
        <ContactSection />
      </main>
      
      <Footer />
    </div>
  );
};

const Index = () => {
  return (
    <LanguageProvider>
      <IndexContent />
    </LanguageProvider>
  );
};

export default Index;
