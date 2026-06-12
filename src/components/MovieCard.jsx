import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { IMAGE_BASE_URL } from '../api/tmdb.js'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { FaHeart, FaRegHeart } from 'react-icons/fa'

export default function MovieCard({ movie }) {
  const { title, release_date, vote_average, poster_path, id } = movie;
  const year = release_date ? release_date.slice(0, 4) : 'N/A';
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(id);

  function handleFavoriteClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (favorited) {
      removeFavorite(id);
    } else {
      addFavorite(movie);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/movie/${id}`} className="relative block border rounded-lg p-4 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
        <button
          onClick={handleFavoriteClick}
          className="absolute top-2 right-2 p-2 bg-white dark:bg-gray-700 rounded-full shadow-md z-10"
        >
          {favorited ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-gray-400" />}
        </button>
        {poster_path ? (
          <img
            src={`${IMAGE_BASE_URL}${poster_path}`}
            alt={title}
            className="w-full h-64 object-cover rounded-md mb-3"
          />
        ) : (
          <div className="w-full h-64 bg-gray-200 dark:bg-gray-700 rounded-md mb-3 flex items-center justify-center text-gray-500">
            No Image
          </div>
        )}
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          {year} • ⭐ {vote_average}/10
        </p>
      </Link>
    </motion.div>
  )
}
