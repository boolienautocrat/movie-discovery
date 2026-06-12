import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fetchMovieById } from '../api/tmdb.js'

export default function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadMovie() {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchMovieById(id)
        setMovie(data)
      } catch (err) {
        setError('Failed to load movie details.')
      } finally {
        setLoading(false)
      }
    }
    loadMovie()
  }, [id])

  if (loading) return <p className="text-gray-600 dark:text-gray-400">Loading details...</p>
  if (error) return <p className="text-red-500">{error}</p>
  if (!movie) return null

  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A'
  const genres = movie.genres?.map(g => g.name).join(', ') || 'N/A'
  const runtime = movie.runtime ? `${movie.runtime} min` : 'N/A'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto p-4"
    >
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">← Back to Home</Link>
      <div className="flex flex-col md:flex-row gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex-shrink-0"
        >
          {movie.poster_path ? (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-64 rounded-lg shadow-lg"
            />
          ) : (
            <div className="w-64 h-96 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center text-gray-500">
              No Image
            </div>
          )}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold mb-2 dark:text-white">{movie.title}</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-2">{year} • ⭐ {movie.vote_average}/10</p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{runtime} • {genres}</p>
          <h2 className="text-xl font-semibold mb-2 dark:text-white">Overview</h2>
          <p className="text-gray-700 dark:text-gray-300">{movie.overview || 'No overview available.'}</p>
        </motion.div>
      </div>
    </motion.div>
  )
}
