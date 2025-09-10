import { useState, useEffect } from "react";
import Navbar from "./components/NavBar";
import SearchBox from "./components/SearchBox";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import Watchlist from "./components/Watchlist";
import { type MovieSummary } from "./types";

const API_KEY = "b5738340";


function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<MovieSummary[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [watchlist, setWatchlist] = useState<MovieSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"search" | "watchlist">("search");

  useEffect(() => {
    if (!query || activeTab !== "search") return;

    const controller = new AbortController();

    async function fetchMovies() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`,
          { signal: controller.signal }
        );
        const data = await res.json();

        if (data.Response === "False") {
          setError(data.Error);
          setMovies([]);
        } else {
          setMovies(data.Search);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();

    return () => controller.abort();
  }, [query, activeTab]);

  return (
    <div className="app-bg">
      <Navbar active={activeTab} onNav={setActiveTab} />
      <div className="main-content">
        {activeTab === "search" && (
          <>
            <SearchBox query={query} setQuery={setQuery} />
            {error && <p className="error-text">{error}</p>}
            {loading && <p className="loading-text">Loading movies...</p>}
            <div className="movie-grid">
              <MovieList movies={movies} onSelect={setSelectedId} />
              <div>
                {selectedId ? (
                  <MovieDetail
                    id={selectedId}
                    onAdd={(movie) => setWatchlist([...watchlist, movie])}
                    onClose={() => setSelectedId(null)}
                  />
                ) : (
                  <div className="placeholder">Select a movie to see details</div>
                )}
              </div>
            </div>
          </>
        )}
        {activeTab === "watchlist" && (
          <div className="watchlist-section">
            <h2 className="section-title">My Watchlist</h2>
            <Watchlist
              watchlist={watchlist}
              onRemove={(id) =>
                setWatchlist(watchlist.filter((m) => m.imdbID !== id))
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;