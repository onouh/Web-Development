import React from 'react';
import StarRating from './StarRating';

export const MovieCard = ({
  movie,
  onToggleStatus,
  onToggleFavorite,
  onEdit,
  onDelete,
  onRate
}) => {
  const isWatched = movie.status === 'watched';

  return (
    <div className="group relative bg-slate-900 border border-slate-800/90 rounded-2xl overflow-hidden hover:border-slate-700 transition-all duration-300 flex flex-col shadow-lg">
      <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-950">
        <img
          src={movie.posterUrl || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80'}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>

        <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
          <span className="px-2.5 py-1 text-xs font-semibold tracking-wide rounded-md bg-slate-950/80 text-teal-400 border border-slate-800/80 backdrop-blur-md">
            {movie.genre || 'Uncategorized'}
          </span>

          <button
            onClick={() => onToggleFavorite(movie.id)}
            className={`p-2 rounded-full transition-all duration-200 ${
              movie.isFavorite
                ? 'bg-rose-500/20 text-rose-500 border border-rose-500/30'
                : 'bg-slate-950/60 text-slate-400 hover:text-rose-400 hover:bg-slate-900'
            }`}
            title={movie.isFavorite ? 'Remove from favorites' : 'Mark as favorite'}
          >
            ❤️
          </button>
        </div>

        <div className="absolute bottom-3 left-3">
          <button
            onClick={() => onToggleStatus(movie.id)}
            className={`px-3 py-1 text-xs font-medium rounded-full border transition-all duration-200 flex items-center gap-1.5 ${
              isWatched
                ? 'bg-teal-950/80 border-teal-500/40 text-teal-300'
                : 'bg-amber-950/80 border-amber-500/40 text-amber-300'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isWatched ? 'bg-teal-400' : 'bg-amber-400'}`}></span>
            {isWatched ? 'Watched' : 'Plan to Watch'}
          </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start gap-2 mb-1">
            <h3 className="font-bold text-lg text-slate-100 group-hover:text-teal-300 transition-colors line-clamp-1">
              {movie.title}
            </h3>
            {movie.year && (
              <span className="text-xs font-medium text-slate-400 px-1.5 py-0.5 rounded bg-slate-800">
                {movie.year}
              </span>
            )}
          </div>

          {movie.director && (
            <p className="text-xs text-slate-400 mb-3">
              Dir: <span className="text-slate-300">{movie.director}</span>
            </p>
          )}

          <div className="my-3 p-2 bg-slate-950/60 rounded-xl border border-slate-800/60 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Rating:</span>
            <StarRating
              rating={movie.rating || 0}
              onRate={(newRating) => onRate(movie.id, newRating)}
              size="md"
            />
          </div>

          {movie.review ? (
            <div className="mt-2 text-xs text-slate-300 italic bg-slate-950/40 p-2.5 rounded-lg border border-slate-800/40 line-clamp-3">
              "{movie.review}"
            </div>
          ) : (
            <p className="mt-2 text-xs text-slate-500 italic">No review written yet.</p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-end gap-2">
          <button
            onClick={() => onEdit(movie)}
            className="px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          >
            Edit Review
          </button>
          <button
            onClick={() => onDelete(movie.id)}
            className="px-3 py-1.5 text-xs font-medium text-rose-400 hover:text-rose-300 bg-rose-950/30 hover:bg-rose-950/60 border border-rose-900/40 rounded-lg transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
