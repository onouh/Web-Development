import React from 'react';

export const StarRating = ({ 
  rating = 0, 
  maxRating = 5, 
  onRate, 
  readOnly = false, 
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'text-sm gap-0.5',
    md: 'text-base gap-1',
    lg: 'text-2xl gap-1.5'
  };

  const handleStarClick = (index) => {
    if (!readOnly && onRate) {
      onRate(index + 1);
    }
  };

  return (
    <div className={`inline-flex items-center ${sizeClasses[size] || sizeClasses.md}`}>
      {[...Array(maxRating)].map((_, index) => {
        const isFilled = index < rating;
        return (
          <button
            key={index}
            type="button"
            disabled={readOnly}
            onClick={() => handleStarClick(index)}
            className={`transition-transform duration-150 ${
              readOnly 
                ? 'cursor-default' 
                : 'cursor-pointer hover:scale-125 focus:outline-none'
            } ${isFilled ? 'opacity-100 scale-100' : 'opacity-25 grayscale hover:opacity-75 hover:grayscale-0'}`}
            title={readOnly ? `${rating} of ${maxRating} stars` : `Rate ${index + 1} star${index + 1 > 1 ? 's' : ''}`}
          >
            ⭐️
          </button>
        );
      })}
      {rating > 0 && (
        <span className="ml-1.5 text-xs font-medium text-slate-400">
          ({rating}/{maxRating})
        </span>
      )}
    </div>
  );
};

export default StarRating;
