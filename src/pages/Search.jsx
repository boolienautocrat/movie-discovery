import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import MovieCard from '../components/MovieCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { searchMovies } from '../api/tmdb.js'

export default function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!query) return

    async function doSearch() {
      try {
        setLoading(true)
        setError(null)
        const data = await searchMovies(query)
        setMovies(data)
      } catch (err) {
        setError('Search failed. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    doSearch()
  }, [query])

  return (
    <div>
      <SearchBar />
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        {query ? `Results for "${query}"` : 'Search Movies'}
      </h2>

      {!query && (
        <p className="text-gray-600 dark:text-gray-400">Type a movie name and press Enter to search.</p>
      )}

      {loading && <p className="text-gray-600 dark:text-gray-400">Searching...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && movies.length === 0 && query && (
        <p className="text-gray-600 dark:text-gray-400">No movies found for "{query}".</p>
      )}

      {!loading && !error && movies.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}