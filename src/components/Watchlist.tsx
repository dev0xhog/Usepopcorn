import { type MovieSummary } from "../types";

interface Props {
  watchlist: MovieSummary[];
  onRemove: (id: string) => void;
}

export default function Watchlist({ watchlist, onRemove }: Props) {
  if (watchlist.length === 0)
    return <p className="placeholder">No movies in watchlist.</p>;

  return (
    <ul style={{ padding: 0, listStyle: "none" }}>
      {watchlist.map((movie) => (
        <li key={movie.imdbID} className="watchlist-movie">
          <span className="watchlist-movie-title">
            {movie.Title} <span style={{ color: "#aaa", fontSize: ".95em" }}>({movie.Year})</span>
          </span>
          <button
            onClick={() => onRemove(movie.imdbID)}
            className="watchlist-remove-btn"
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}
