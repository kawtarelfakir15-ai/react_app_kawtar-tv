
import { useState, useEffect } from "react";
import { getPopularMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

export default function HomePage({
  favorites,
  toggleFavorite,
  profileImg,
  setProfileImg,
  onLogout,
}) {
  const [movies, setMovies] = useState([]);       
  const [page, setPage] = useState(1);         
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true); 
  const [showFavorites, setShowFavorites] = useState(false); 
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    loadMovies(1);
  }, []);

  const loadMovies = async (pageNum) => {
    setLoading(true);
    try {
      const data = await getPopularMovies(pageNum);
      if (data.length === 0) {
        setHasMore(false); 
      } else {
        setMovies((prev) => (pageNum === 1 ? data : [...prev, ...data]));
        setPage(pageNum);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 300;

      if (nearBottom && !loading && hasMore && !showFavorites) {
        loadMovies(page + 1); 
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore, page, showFavorites]);

  const handleProfileImg = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImg(URL.createObjectURL(file));
    }
  };

  const displayed = showFavorites
    ? movies.filter((m) => favorites.includes(m.id)) 
    : movies;

  return (
    <div className="drawer min-h-screen">
      <input
        id="my-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={drawerOpen}
        onChange={(e) => setDrawerOpen(e.target.checked)}
      />

      <div className="drawer-content flex flex-col">
        <div className="navbar bg-base-100 border-b border-primary/20">
          <div className="flex-none">
            <label htmlFor="my-drawer" className="btn btn-ghost btn-square">
              ☰
            </label>
          </div>
          <div className="flex-1">
            <span className="text-xl font-bold">
              {showFavorites ? "Mes Favoris ❤️" : "Kawtar_TV"}
            </span>
          </div>
        </div>

        <div className="p-4">
          {displayed.length === 0 && !loading ? (
            <div className="text-center text-white/40 py-20">
              {showFavorites
                ? "il n'y a pas film dans les favoris 😢"
                : "il n'y a aucun film"}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {displayed.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isFavorite={favorites.includes(movie.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}

          {loading && (
            <div className="flex justify-center py-8">
              <span className="loading loading-spinner loading-lg text-primary" />
            </div>
          )}
        </div>
      </div>

      <div className="drawer-side z-50">
        <label htmlFor="my-drawer" className="drawer-overlay" />

        <ul className="menu p-4 w-72 bg-base-200 min-h-full gap-2">
          <li className="mb-4">
            <div className="flex items-center gap-3 p-3 bg-base-300 rounded-2xl">
              <label htmlFor="profile-upload" className="cursor-pointer">
                {profileImg ? (
                  <img
                    src={profileImg}
                    alt="Profil"
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-2xl">
                    
                  </div>
                )}
              </label>
              <input
                id="profile-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleProfileImg}
              />
              <div>
                <p className="font-bold text-white">Utilisateur Kawtar</p>
                <p className="text-xs text-white/50">user@kawtar.tv</p>
                <p className="text-xs text-secondary mt-1"></p>
              </div>
            </div>
          </li>

          <li>
            <button
              className={showFavorites ? "" : "bg-primary text-white"}
              onClick={() => {
                setShowFavorites(false);
                setDrawerOpen(false);
              }}
            >
               Accueil
            </button>
          </li>
          <li>
            <button
              className={showFavorites ? "bg-primary text-white" : ""}
              onClick={() => {
                setShowFavorites(true);
                setDrawerOpen(false);
              }}
            >
               Mes Favoris❤ ({favorites.length})
            </button>
          </li>

          <div className="divider my-2" />
          <li>
            <button className="text-error" onClick={onLogout}>
              Déconnexion
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}