import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface FavoritesContextType {
  favoriteTours: string[];
  favoriteCategories: string[];
  toggleTourFavorite: (tourId: string) => void;
  toggleCategoryFavorite: (category: string) => void;
  isTourFavorited: (tourId: string) => boolean;
  isCategoryFavorited: (category: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favoriteTours, setFavoriteTours] = useState<string[]>([]);
  const [favoriteCategories, setFavoriteCategories] = useState<string[]>([]);

  useEffect(() => {
    const storedTours = localStorage.getItem('favoriteTours');
    const storedCategories = localStorage.getItem('favoriteCategories');
    if (storedTours) setFavoriteTours(JSON.parse(storedTours));
    if (storedCategories) setFavoriteCategories(JSON.parse(storedCategories));
  }, []);

  useEffect(() => {
    localStorage.setItem('favoriteTours', JSON.stringify(favoriteTours));
  }, [favoriteTours]);

  useEffect(() => {
    localStorage.setItem('favoriteCategories', JSON.stringify(favoriteCategories));
  }, [favoriteCategories]);

  const toggleTourFavorite = (tourId: string) => {
    setFavoriteTours(prev =>
      prev.includes(tourId)
        ? prev.filter(id => id !== tourId)
        : [...prev, tourId]
    );
  };

  const toggleCategoryFavorite = (category: string) => {
    setFavoriteCategories(prev =>
      prev.includes(category)
        ? prev.filter(cat => cat !== category)
        : [...prev, category]
    );
  };

  const isTourFavorited = (tourId: string) => favoriteTours.includes(tourId);
  const isCategoryFavorited = (category: string) => favoriteCategories.includes(category);

  return (
    <FavoritesContext.Provider value={{
      favoriteTours,
      favoriteCategories,
      toggleTourFavorite,
      toggleCategoryFavorite,
      isTourFavorited,
      isCategoryFavorited,
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
