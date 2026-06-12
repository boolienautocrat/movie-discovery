import { useState, useEffect } from 'react'
import MovieCard from '../components/MovieCard.jsx'
import { fetchTrendingMovies } from '../api/tmdb.js'

export default function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadMovies() {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchTrendingMovies()
        setMovies(data)
      } catch (err) {
        setError('Failed to load movies.')
      } finally {
        setLoading(false)
      }
    }
    loadMovies()
  }, [])

  if (loading) return <p className="text-gray-600 dark:text-gray-400">Loading movies...</p>
  if (error) return <p className="text-red-500">{error}</p>

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}
