export default function MovieCard({ title, year, rating }) {
  return (
    <div className="border rounded-lg p-4 bg-white dark:bg-gray-800 shadow-sm">
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">
        {year} • ⭐ {rating}/10
      </p>
    </div>
  );
}