import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../api/tmdb.js';

export default function MovieCard({ movie }) {
  const { title, release_date, vote_average, poster_path } = movie;
  const year = release_date ? release_date.slice(0, 4) : 'N/A';

  return (
    <Link to={`/movie/${movie.id}`} className="block border rounded-lg p-4 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow">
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
  );
}