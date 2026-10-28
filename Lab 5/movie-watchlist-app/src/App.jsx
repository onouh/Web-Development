import React, { useState, useEffect, useMemo } from 'react';
import { initialMovies } from './data/initialMovies';
import MovieCard from './components/MovieCard';
import MovieFormModal from './components/MovieFormModal';
import FilterBar from './components/FilterBar';
import StatsHeader from './components/StatsHeader';

export default function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem('cinelog_movies');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return initialMovies;
  });

  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  useEffect(() => {
    localStorage.setItem('cinelog_movies', JSON.stringify(movies));
  }, [movies]);

  const genres = useMemo(() => {
    const genreSet = new Set(movies.map(m => m.genre).filter(Boolean));
    return Array.from(genreSet).sort();
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      if (activeTab === 'watched' && movie.status !== 'watched') return false;
      if (activeTab === 'plan_to_watch' && movie.status !== 'plan_to_watch') return false;
      if (activeTab === 'favorites' && !movie.isFavorite) return false;

      if (selectedGenre !== 'All' && movie.genre !== selectedGenre) return false;

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = movie.title.toLowerCase().includes(query);
        const matchesDirector = movie.director?.toLowerCase().includes(query);
        return matchesTitle || matchesDirector;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
      if (sortBy === 'rating_desc') {
        return (b.rating || 0) - (a.rating || 0);
      }
      if (sortBy === 'rating_asc') {
        return (a.rating || 0) - (b.rating || 0);
      }
      if (sortBy === 'title_asc') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'year_desc') {
        return (b.year || 0) - (a.year || 0);
      }
      return 0;
    });
  }, [movies, activeTab, selectedGenre, searchQuery, sortBy]);

  const handleAddMovie = () => {
    setEditingMovie(null);
    setIsModalOpen(true);
  };

  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setIsModalOpen(true);
  };

  const handleSaveMovie = (movieData) => {
    if (editingMovie) {
      setMovies(movies.map(m => m.id === movieData.id ? movieData : m));
    } else {
      setMovies([movieData, ...movies]);
    }
  };

  const handleDeleteMovie = (id) => {
    if (window.confirm('Are you sure you want to remove this movie from your watchlist?')) {
      setMovies(movies.filter(m => m.id !== id));
    }
  };

  const handleToggleStatus = (id) => {
    setMovies(movies.map(m => {
      if (m.id === id) {
        const nextStatus = m.status === 'watched' ? 'plan_to_watch' : 'watched';
        return { ...m, status: nextStatus };
      }
      return m;
    }));
  };

  const handleToggleFavorite = (id) => {
    setMovies(movies.map(m => {
      if (m.id === id) {
        return { ...m, isFavorite: !m.isFavorite };
      }
      return m;
    }));
  };

  const handleRateMovie = (id, rating) => {
    setMovies(movies.map(m => {
      if (m.id === id) {
        return { ...m, rating };
      }
      return m;
    }));
  };

  const handleResetSampleData = () => {
    if (window.confirm('Reset watchlist to sample movies? This will overwrite your custom entries.')) {
      setMovies(initialMovies);
      localStorage.setItem('cinelog_movies', JSON.stringify(initialMovies));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">🎬</span>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                CineLog <span className="text-teal-400 font-medium text-lg">Watch List</span>
              </h1>
            </div>
            <p className="text-xs md:text-sm text-slate-400 mt-1">
              Track movies you've watched, rate with ⭐️ emojis, and write comment reviews.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleResetSampleData}
              className="text-xs text-slate-400 hover:text-slate-200 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 transition-colors"
            >
              Reset Samples
            </button>

            <button
              onClick={handleAddMovie}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <span>+</span> Add Movie
            </button>
          </div>
        </header>

        <StatsHeader movies={movies} />

        <FilterBar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedGenre={selectedGenre}
          setSelectedGenre={setSelectedGenre}
          sortBy={sortBy}
          setSortBy={setSortBy}
          genres={genres}
        />

        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMovies.map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onToggleStatus={handleToggleStatus}
                onToggleFavorite={handleToggleFavorite}
                onEdit={handleEditMovie}
                onDelete={handleDeleteMovie}
                onRate={handleRateMovie}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 bg-slate-900/40 border border-slate-800/60 rounded-2xl">
            <span className="text-4xl block mb-3">🍿</span>
            <h3 className="text-lg font-bold text-slate-200 mb-1">No movies found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mb-6">
              {searchQuery || selectedGenre !== 'All'
                ? "Try adjusting your search terms or filters."
                : "Your movie list is empty for this tab. Click below to add a new movie!"}
            </p>
            <button
              onClick={handleAddMovie}
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all"
            >
              <span>+</span> Add Movie
            </button>
          </div>
        )}

        <MovieFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveMovie}
          editingMovie={editingMovie}
        />
      </div>
    </div>
  );
}
