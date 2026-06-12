import { useState } from 'react'
import MovieCard from './components/MovieCard.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <MovieCard title="Inception" year="2010" rating={8.8} />
        <MovieCard title="The Dark Knight" year="2008" rating={9.0} />
        <MovieCard title="Parasite" year="2019" rating={8.6} />
      </div>
    </div>
  )
}

export default App
