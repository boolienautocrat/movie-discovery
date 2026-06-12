import { useState, useEffect } from 'react'
import MovieCard from './components/MovieCard.jsx'
import { fetchTrendingMovies } from './api/tmdb.js'

function App() {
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
        setError('Failed to load movies. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    loadMovies()
  }, [])

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <button
        onClick={() => {
          document.documentElement.classList.toggle('dark');
        }}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Toggle Dark Mode
      </button>
      <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Trending Movies</h1>

      {loading && (
        <p className="text-gray-600 dark:text-gray-400">Loading movies...</p>
      )}

      {error && (
        <p className="text-red-500">{error}</p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}

export default App