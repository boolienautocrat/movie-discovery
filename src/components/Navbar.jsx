import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaMoon, FaSun } from 'react-icons/fa'

export default function Navbar() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  )

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [dark])

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm mb-6">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">MovieDB</Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">Home</Link>
          <Link to="/search" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">Search</Link>
          <Link to="/favorites" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">Favorites</Link>
          <button
            onClick={() => setDark(prev => !prev)}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>
    </nav>
  )
}
