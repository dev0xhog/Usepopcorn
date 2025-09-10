import { type MovieSummary } from "../types";

interface Props {
  movies: MovieSummary[];
  onSelect: (id: string) => void;
}

export default function MovieList({ movies, onSelect }: Props) {
  return (
    <ul style={{ padding: 0, listStyle: "none" }}>
      {movies.map((movie) => (
        <li
          key={movie.imdbID}
          className="movie-card"
          onClick={() => onSelect(movie.imdbID)}
        >
          <img src={movie.Poster} alt={movie.Title} className="movie-card-poster" />
          <div className="movie-card-info">
            <h3 className="movie-card-title">{movie.Title}</h3>
            <p className="movie-card-year">{movie.Year}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}