import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import Home from './pages/Home.jsx'
import MovieDetails from './pages/MovieDetails.jsx'
import Search from './pages/Search.jsx'
import Favorites from './pages/Favorites.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <FavoritesProvider>
      <Navbar />
      <div className="p-4 max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/search" element={<Search />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </div>
      <ToastContainer position="bottom-right" />
    </FavoritesProvider>
  )
}

export default App