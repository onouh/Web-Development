# CineLog - Movie Watch List React App

A modern, sleek, obsidian slate-themed React movie watchlist application built with Tailwind CSS.

## Features
- **Add & Remove Movies**: Easily add movies with titles, directors, release years, posters, genres, and watch statuses.
- **Star Ratings (⭐️)**: Interactive star rating component using ⭐️ emojis.
- **Comment Reviews**: Add and edit custom reviews and thoughts for each movie.
- **Watch Status Tracking**: Toggle between `Watched` and `Plan to Watch` statuses.
- **Favorites System**: Heart ❤️ items to quickly aggregate top favorites.
- **Filtering & Search**: Instant filtering by status tabs, genre dropdowns, and text search.
- **Sorting Options**: Sort by newest, highest star rating, release year, or title.
- **Analytics Dashboard**: Live overview of collection counts, completion percentage, average ⭐️ rating, and favorites count.
- **LocalStorage Persistence**: Keeps your custom movie collection intact across page reloads.

## Project Structure
```
movie-watchlist-app/
├── package.json
├── index.html
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/
    │   └── initialMovies.js
    └── components/
        ├── MovieCard.jsx
        ├── MovieFormModal.jsx
        ├── StarRating.jsx
        ├── FilterBar.jsx
        └── StatsHeader.jsx
```

## How to Run
1. Unzip `movie-watchlist-app.zip`.
2. Open terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start development server:
   ```bash
   npm run dev
   ```
5. Open the displayed local URL in your browser!
