import { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { loadFavorites, saveFavorites } from '../utils/localStorage.js'

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites)

  useEffect(() => {
    saveFavorites(favorites)
  }, [favorites])

  function addFavorite(movie) {
    setFavorites(prev => {
      if (prev.some(fav => fav.id === movie.id)) {
        toast.info(`${movie.title} is already in favorites`)
        return prev
      }
      toast.success(`${movie.title} added to favorites!`)
      return [...prev, movie]
    })
  }

  function removeFavorite(movieId) {
    const movie = favorites.find(fav => fav.id === movieId)
    setFavorites(prev => prev.filter(m => m.id !== movieId))
    if (movie) toast.error(`${movie.title} removed from favorites`)
  }

  function isFavorite(movieId) {
    return favorites.some(movie => movie.id === movieId)
  }

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites must be used within a FavoritesProvider')
  return context
}