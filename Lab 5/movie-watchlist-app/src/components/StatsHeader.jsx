import React from 'react';

export const StatsHeader = ({ movies }) => {
  const totalMovies = movies.length;
  const watchedMovies = movies.filter(m => m.status === 'watched');
  const watchedCount = watchedMovies.length;
  const planCount = movies.filter(m => m.status === 'plan_to_watch').length;
  const favoritesCount = movies.filter(m => m.isFavorite).length;

  const ratedMovies = movies.filter(m => m.rating > 0);
  const avgRating = ratedMovies.length > 0
    ? (ratedMovies.reduce((acc, m) => acc + m.rating, 0) / ratedMovies.length).toFixed(1)
    : '0.0';

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-4 shadow-sm backdrop-blur-sm">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
          Total Collection
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl md:text-3xl font-extrabold text-slate-100">
            {totalMovies}
          </span>
          <span className="text-xs text-slate-400">titles saved</span>
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-4 shadow-sm backdrop-blur-sm">
        <div className="text-xs font-semibold uppercase tracking-wider text-teal-400 mb-1">
          Movies Watched
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl md:text-3xl font-extrabold text-teal-300">
            {watchedCount}
          </span>
          <span className="text-xs text-slate-400">
            ({totalMovies > 0 ? Math.round((watchedCount / totalMovies) * 100) : 0}%)
          </span>
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-4 shadow-sm backdrop-blur-sm">
        <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">
          Average Rating
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-2xl md:text-3xl font-extrabold text-amber-300">
            {avgRating}
          </span>
          <span className="text-lg">⭐️</span>
        </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-4 shadow-sm backdrop-blur-sm">
        <div className="text-xs font-semibold uppercase tracking-wider text-rose-400 mb-1">
          Favorites
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl md:text-3xl font-extrabold text-rose-400">
            {favoritesCount}
          </span>
          <span className="text-xs text-slate-400">starred titles</span>
        </div>
      </div>
    </div>
  );
};

export default StatsHeader;
