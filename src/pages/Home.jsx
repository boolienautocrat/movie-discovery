import { useState, useEffect, useRef } from 'react'
import MovieCard from '../components/MovieCard.jsx'
import SkeletonCard from '../components/SkeletonCard.jsx'
import GenreFilter from '../components/GenreFilter.jsx'
import { fetchTrendingMovies, fetchGenres } from '../api/tmdb.js'

export default function Home() {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState(null)
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState(null)

  // Refs for tracking current state in scroll handler
  const loadingRef = useRef(loading)
  loadingRef.current = loading
  const loadingMoreRef = useRef(loadingMore)
  loadingMoreRef.current = loadingMore
  const pageRef = useRef(page)
  pageRef.current = page
  const totalPagesRef = useRef(totalPages)
  totalPagesRef.current = totalPages

  // Fetch genres on mount
  useEffect(() => {
    fetchGenres().then(setGenres).catch(() => {})
  }, [])

  // Fetch movies when page changes
  useEffect(() => {
    async function loadMovies() {
      try {
        if (page === 1) setLoading(true)
        else setLoadingMore(true)
        setError(null)
        const data = await fetchTrendingMovies(page)
        setMovies(prev => page === 1 ? data.movies : [...prev, ...data.movies])
        setTotalPages(data.totalPages)
      } catch (err) {
        setError('Failed to load movies.')
      } finally {
        setLoading(false)
        setLoadingMore(false)
      }
    }
    loadMovies()
  }, [page])

  // Scroll-based infinite scroll
  useEffect(() => {
    function handleScroll() {
      if (loadingRef.current || loadingMoreRef.current || pageRef.current >= totalPagesRef.current) return

      const scrollHeight = document.documentElement.scrollHeight
      const scrollTop = document.documentElement.scrollTop
      const clientHeight = document.documentElement.clientHeight

      if (scrollHeight - scrollTop - clientHeight < 300) {
        setPage(prev => prev + 1)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Filter movies by selected genre
  const filteredMovies = selectedGenre
    ? movies.filter(movie => movie.genre_ids?.includes(selectedGenre))
    : movies

  if (error && movies.length === 0) return <p className="text-red-500">{error}</p>

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Trending Movies</h2>
        {loadingMore && (
          <p className="text-sm text-gray-500 dark:text-gray-400">Loading more...</p>
        )}
      </div>

      {genres.length > 0 && (
        <GenreFilter
          genres={genres}
          selectedGenre={selectedGenre}
          onSelectGenre={setSelectedGenre}
        />
      )}

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filteredMovies.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">No movies found for this genre.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

    </div>
  )
}
