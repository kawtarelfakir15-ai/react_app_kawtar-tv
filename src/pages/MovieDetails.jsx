
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieById, IMG_URL, BIG_IMG_URL } from "../services/api";

export default function MovieDetails() {
  
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovieById(id)
      .then((data) => setMovie(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }
  if (!movie) {
    return <div className="text-white p-10">Film introuvable</div>;
  }

  return (
    <div className="min-h-screen bg-base-100">
      <div className="relative">
        <img
          src={
            movie.backdrop_path
              ? `${BIG_IMG_URL}${movie.backdrop_path}`
              : `${IMG_URL}${movie.poster_path}`
          }
          alt={movie.title}
          className="w-full h-72 md:h-96 object-cover"
          onError={(e) => (e.target.src = `${IMG_URL}${movie.poster_path}`)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base-100 to-transparent" />

        <Link
          to="/home"
          className="absolute top-4 left-4 btn btn-circle bg-black/50 border-0 text-white"
        >
          ←
        </Link>
      </div>

      <div className="p-6 max-w-4xl mx-auto -mt-20 relative z-10 flex flex-col md:flex-row gap-6">
        <img
          src={`${IMG_URL}${movie.poster_path}`}
          alt={movie.title}
          className="w-40 rounded-2xl shadow-2xl mx-auto md:mx-0"
        />

        {/* Détails */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">{movie.title}</h1>

          {/* Date + Note */}
          <div className="flex items-center gap-4 mt-3 text-white/60">
            <span>📅 {movie.release_date || "N/A"}</span>
            <span>⭐ {movie.vote_average?.toFixed(1)}/10</span>
          </div>

          {movie.genres && (
            <div className="flex flex-wrap gap-2 mt-4">
              {movie.genres.map((g) => (
                <span key={g.id} className="badge badge-outline badge-primary">
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <h2 className="text-lg font-bold text-primary mt-6">Synopsis</h2>
          <p className="text-white/70 mt-2 leading-relaxed">
            {movie.overview || "Ma kaynach description dyal had l'film."}
          </p>
        </div>
      </div>
    </div>
  );
}