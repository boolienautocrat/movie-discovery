import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm mb-6">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">MovieDB</Link>
        <div className="flex gap-6">
          <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">Home</Link>
          <Link to="/favorites" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">Favorites</Link>
        </div>
      </div>
    </nav>
  )
}
