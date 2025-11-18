import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { useFavorites } from "../contexts/FavoritesContext";
import { useLanguage } from "../contexts/LanguageContext";
import { Header } from "../components/Header";
import { tours, hotels } from "../data/tours";
import { ArrowLeft, Heart } from "lucide-react";

const Favorites = () => {
  const navigate = useNavigate();
  const { favoriteTours, favoriteCategories, toggleTourFavorite, toggleCategoryFavorite } = useFavorites();
  const { t } = useLanguage();

  const favoritedTours = tours.filter(tour => favoriteTours.includes(tour.id));
  const favoritedHotels = hotels.filter(hotel => favoriteTours.includes(hotel.id));

  const categories = [
    { id: 'cultural', name: t('culturalTours'), icon: '🏛️' },
    { id: 'desert', name: t('desertAdventures'), icon: '🏜️' },
    { id: 'coastal', name: t('coastalActivities'), icon: '🏖️' },
    { id: 'food', name: t('foodWine'), icon: '🍽️' },
  ];

  const favoritedCategories = categories.filter(cat => favoriteCategories.includes(cat.id));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={() => navigate('/')} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            {t('backToHome') || 'Back to Home'}
          </Button>
          <h1 className="text-4xl font-bold">{t('favorites') || 'Favorites'}</h1>
        </div>

        <Tabs defaultValue="tours" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tours">{t('tours') || 'Tours'} ({favoritedTours.length})</TabsTrigger>
            <TabsTrigger value="hotels">{t('hotels') || 'Hotels'} ({favoritedHotels.length})</TabsTrigger>
            <TabsTrigger value="categories">{t('favoriteCategories') || 'Categories'} ({favoriteCategories.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="tours" className="mt-6">
            {favoritedTours.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Heart className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground text-center">
                    {t('noFavoriteTours') || 'No favorite tours yet. Start exploring and add some to your favorites!'}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoritedTours.map((tour) => (
                  <Card key={tour.id} className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate(`/tour/${tour.id}`)}>
                    <div className="relative h-48">
                      <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 bg-white/90 hover:bg-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleTourFavorite(tour.id);
                        }}
                      >
                        <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      </Button>
                      <Badge className="absolute top-2 left-2 bg-secondary/95 backdrop-blur-sm">
                        {tour.category}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{t(tour.id + 'Title') || tour.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{tour.location}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">${tour.price}</span>
                        <div className="flex items-center gap-1">
                          <span className="text-sm">⭐ {tour.rating}</span>
                          <span className="text-sm text-muted-foreground">({tour.reviews})</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="hotels" className="mt-6">
            {favoritedHotels.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Heart className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground text-center">
                    {t('noFavoriteHotels') || 'No favorite hotels yet. Start exploring and add some to your favorites!'}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoritedHotels.map((hotel) => (
                  <Card key={hotel.id} className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate(`/tour/${hotel.id}`)}>
                    <div className="relative h-48">
                      <img src={hotel.image} alt={hotel.title} className="w-full h-full object-cover" />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 bg-white/90 hover:bg-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleTourFavorite(hotel.id);
                        }}
                      >
                        <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      </Button>
                      <Badge className="absolute top-2 left-2 bg-secondary/95 backdrop-blur-sm">
                        Hotel
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{t(hotel.id + 'Title') || hotel.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{hotel.location}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">{t('from')} ${hotel.price}</span>
                        <div className="flex items-center gap-1">
                          <span className="text-sm">⭐ {hotel.rating}</span>
                          <span className="text-sm text-muted-foreground">({hotel.reviews})</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="categories" className="mt-6">
            {favoritedCategories.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Heart className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground text-center">
                    {t('noFavoriteCategories') || 'No favorite categories yet. Start exploring and add some to your favorites!'}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {favoritedCategories.map((category) => (
                  <Card key={category.id} className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate(`/category/${category.id}`)}>
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-4">{category.icon}</div>
                      <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCategoryFavorite(category.id);
                        }}
                      >
                        <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Favorites;
