export default function GenreFilter({ genres, selectedGenre, onSelectGenre }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      <button
        onClick={() => onSelectGenre(null)}
        className={`px-3 py-1 rounded-full text-sm transition ${
          selectedGenre === null
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
        }`}
      >
        All
      </button>
      {genres.map(genre => (
        <button
          key={genre.id}
          onClick={() => onSelectGenre(genre.id)}
          className={`px-3 py-1 rounded-full text-sm transition ${
            selectedGenre === genre.id
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  )
}
