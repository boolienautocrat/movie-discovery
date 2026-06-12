import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import MovieDetails from './pages/MovieDetails.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <>
      <Navbar />
      <div className="p-4 max-w-6xl mx-auto">
        <button
          onClick={() => document.documentElement.classList.toggle('dark')}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Toggle Dark Mode
        </button>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </div>
    </>
  )
}

export default App