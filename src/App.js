import { useState, useMemo, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import './styles.css'
// Importa seus dados de filmes (ou API)
import moviesData from './data/movies.json';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [term, setTerm] = useState('');
  const [filterYear, setFilterYear] = useState('');
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const raw = localStorage.getItem('favorites');
    return raw ? JSON.parse(raw) : [];
  });

  useEffect(() => {
    setMovies(moviesData);
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const filtered = useMemo(() => {
    return movies.filter(movie => {
      const matchTitle = term ? movie.Title.toLowerCase().includes(term.toLowerCase()) : true;
      const matchYear = filterYear ? movie.Year === filterYear : true;
      return matchTitle && matchYear;
    });
  }, [term, filterYear, movies]);

  function handleSearch(term, year) {
    setTerm(term);
    setFilterYear(year);
  }

  function toggleFavorite(movie) {
    setFavorites(prev => {
      const exists = prev.some(f => f.imdbID === movie.imdbID);
      if (exists) return prev.filter(f => f.imdbID !== movie.imdbID);
      return [...prev, movie];
    });
  }

  const isFavorite = (movie) => favorites.some(f => f.imdbID === movie.imdbID);

  return (
    <div className="container">
      <h1>🎬 Catálogo de Filmes</h1>
      <SearchBar onSearch={handleSearch} />
      
      <div className="grid" style={{ marginTop: 20 }}>
        {filtered.length > 0 ? filtered.map(movie => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onDetails={setSelected}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite(movie)}
          />
        )) : <p>Nenhum filme encontrado.</p>}
      </div>

      {/* Se quiser, adiciona o modal aqui */}
    </div>
  );
}