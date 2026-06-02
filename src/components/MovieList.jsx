import { Link } from "react-router-dom";

const movies = [
  { id: 1, name: "Interstellar", color: "#0ea5e9", icon: "🌌" },
  { id: 2, name: "The Batman", color: "#1d4ed8", icon: "🦇" },
  { id: 3, name: "Oppenheimer", color: "#c2410c", icon: "☢️" },
  { id: 4, name: "Avatar 2", color: "#059669", icon: "🌊" },
  { id: 5, name: "Spider-Man NWH", color: "#b91c1c", icon: "🕷️" },
  { id: 6, name: "Dune Part Two", color: "#ca8a04", icon: "🏜️" },
  { id: 7, name: "Top Gun Maverick", color: "#2563eb", icon: "✈️" },
  { id: 8, name: "Inception", color: "#312e81", icon: "💤" },
  { id: 9, name: "Jawan", color: "#dc2626", icon: "🔥" },
  { id: 10, name: "Pathaan", color: "#9333ea", icon: "🕶️" },
  { id: 11, name: "Animal", color: "#ea580c", icon: "🐺" },
  { id: 12, name: "Dunki", color: "#0891b2", icon: "🚂" },
  { id: 13, name: "RRR", color: "#15803d", icon: "⚔️" },
  { id: 14, name: "KGF 2", color: "#7c2d12", icon: "⛏️" },
  { id: 15, name: "Pushpa", color: "#be123c", icon: "🌺" },
  { id: 16, name: "War", color: "#1e40af", icon: "💣" },
  { id: 17, name: "Tiger 3", color: "#166534", icon: "🐯" },
  { id: 18, name: "Doctor Strange", color: "#9333ea", icon: "🪄" },
  { id: 19, name: "Thor", color: "#0284c7", icon: "⚡" },
  { id: 20, name: "Iron Man", color: "#b45309", icon: "🤖" },
];

function MovieList() {
  return (
    <div className="container">
      <h1 className="title">🎬 BookMyShow</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div className="card" key={movie.id}>

            <div
              className="movie-poster"
              style={{
                background: movie.color,
              }}
            >
              <div className="mini-poster">
                {movie.icon}
              </div>
            </div>

            <div className="card-content">
              <h3>{movie.name}</h3>

              <Link to={`/movie/${movie.id}`}>
                <button>Book Seat</button>
              </Link>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;