
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import MovieDetails from "./pages/MovieDetails";

export default function App() {
  const [isAuth, setIsAuth] = useState(false);     
  const [favorites, setFavorites] = useState([]);   
  const [profileImg, setProfileImg] = useState(null); 

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((favId) => favId !== id)
        : [...prev, id] 
    );
  };

  return (
    <div data-theme="kawtar" className="min-h-screen bg-base-100 text-white">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AuthPage onLogin={() => setIsAuth(true)} />} />

          <Route
            path="/home"
            element={
              isAuth ? (
                <HomePage
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  profileImg={profileImg}
                  setProfileImg={setProfileImg}
                  onLogout={() => setIsAuth(false)}
                />
              ) : (
                <Navigate to="/" />
              )
            }
          />

          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}