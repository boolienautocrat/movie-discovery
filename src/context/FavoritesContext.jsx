import { createContext, useContext, useState, useEffect } from 'react';
import { loadFavorites, saveFavorites } from '../utils/localStorage.js';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  function addFavorite(movie) {
    setFavorites(prev => {
      if (prev.some(fav => fav.id === movie.id)) return prev;
      return [...prev, movie];
    });
  }

  function removeFavorite(movieId) {
    setFavorites(prev => prev.filter(movie => movie.id !== movieId));
  }

  function isFavorite(movieId) {
    return favorites.some(movie => movie.id === movieId);
  }

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within a FavoritesProvider');
  return context;
}