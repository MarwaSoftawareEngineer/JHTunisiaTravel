import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, MapPin, Check, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useLanguage } from '../contexts/LanguageContext';
import { Header } from '../components/Header';
import { BookingForm } from '../components/BookingForm';
import { tours, hotels } from '../data/tours';
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from 'react';

const TourDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const tour = tours.find(t => t.id === id) || hotels.find(h => h.id === id);

  if (!tour) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container px-4 py-16 text-center">
          <h1 className="text-4xl font-playfair font-bold mb-4">{t('tourNotFound')}</h1>
          <Button onClick={() => navigate('/')}>{t('returnHome')}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="relative h-[400px] overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="absolute inset-0 flex items-end">
          <div className="container px-4 pb-8">
            <Button
              variant="ghost"
              className="mb-4 text-white hover:bg-white/20"
              onClick={() => navigate('/')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('backToTours')}
            </Button>

            <div className="space-y-3">
              <Badge className="bg-secondary text-secondary-foreground">
                {tour.category}
              </Badge>

              <h1 className="text-4xl md:text-5xl font-playfair font-black text-white max-w-3xl">
                {tour.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-white">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-secondary text-secondary" />
                  <span className="font-bold">{tour.rating}</span>
                  <span className="text-white/80">({tour.reviews} {t('reviews')})</span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{tour.location}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>{tour.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h2 className="text-2xl font-playfair font-bold mb-4">{t('aboutThisTour')}</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {tour.description}
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h2 className="text-2xl font-playfair font-bold mb-4">{t('tourHighlights')}</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {tour.highlights.map((highlight: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-primary/10 p-1 rounded-full mt-0.5">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <Tabs defaultValue="itinerary" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="itinerary">{t('itinerary')}</TabsTrigger>
                    <TabsTrigger value="included">{t('included')}</TabsTrigger>
                    <TabsTrigger value="info">{t('info')}</TabsTrigger>
                  </TabsList>

                  <TabsContent value="itinerary" className="space-y-4 mt-6">
                    {tour.itinerary && tour.itinerary.length > 0 ? (
                      tour.itinerary.map((day: { day: number; title: string; description: string }, index: number) => (
                        <div key={index} className="border-l-2 border-primary pl-6 pb-6 relative">
                          <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                          <div className="inline-block bg-primary/10 px-3 py-1 rounded-full mb-2">
                            <span className="text-sm font-semibold text-primary">
                              {t('day')} {day.day}
                            </span>
                          </div>
                          <h3 className="font-playfair font-bold text-xl mb-2">{day.title}</h3>
                          <p className="text-muted-foreground">{day.description}</p>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground">{t('noItineraryAvailable')}</p>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="included" className="space-y-6 mt-6">
                    <div>
                      <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                        <Check className="h-5 w-5 text-primary" />
                        {t('whatsIncluded')}
                      </h3>
                      <ul className="space-y-2">
                        {tour.included.map((item: string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | null | undefined, index: Key | null | undefined) => (
                          <li key={index} className="flex items-start gap-2 text-muted-foreground">
                            <Check className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                        <X className="h-5 w-5 text-destructive" />
                        {t('whatsNotIncluded')}
                      </h3>
                      <ul className="space-y-2">
                        {tour.notIncluded.map((item: string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | null | undefined, index: Key | null | undefined) => (
                          <li key={index} className="flex items-start gap-2 text-muted-foreground">
                            <X className="h-4 w-4 text-destructive mt-1 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </TabsContent>

                  <TabsContent value="info" className="space-y-6 mt-6">
                    <div>
                      <h3 className="font-bold text-lg mb-2">{t('meetingPoint')}</h3>
                      <p className="text-muted-foreground flex items-start gap-2">
                        <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-primary" />
                        <span>{tour.meetingPoint}</span>
                      </p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-2">{t('cancellationPolicy')}</h3>
                      <p className="text-muted-foreground">{tour.cancellationPolicy}</p>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h3 className="font-bold mb-2">{t('importantInformation')}</h3>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• {t('arrive15Minutes')}</li>
                        <li>• {t('comfortableShoes')}</li>
                        <li>• {t('bringSunscreen')}</li>
                        <li>• {t('cameraAllowed')}</li>
                      </ul>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <BookingForm tourTitle={tour.title} price={tour.price} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetail;
