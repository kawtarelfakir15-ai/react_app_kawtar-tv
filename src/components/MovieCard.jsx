import { Link } from "react-router-dom";
import { IMG_URL } from "../services/api";

export default function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  return (
    <Link to={`/movie/${movie.id}`} className="block group">
      <div className="card bg-base-200 shadow-lg rounded-2xl overflow-hidden transition-transform group-hover:scale-[1.03]">
        <div className="relative">
          <img
            src={`${IMG_URL}${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-64 object-cover"
          />
          <button
            className="absolute top-2 right-2 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-xl"
            onClick={(e) => {
              e.preventDefault(); 
              e.stopPropagation();
              onToggleFavorite(movie.id); 
            }}
          >
            {isFavorite ? "❤️" : "🤍"}
          </button>
        </div>

        <div className="p-3">
          <h3 className="font-bold text-sm text-white line-clamp-2">
            {movie.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}