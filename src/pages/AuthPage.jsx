
import { useState } from "react";
import { useNavigate } from "react-router-dom"; 

export default function AuthPage({ onLogin }) {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!isLogin && name.trim() === "") {
      newErrors.name = "Entrez votre nom";
    }

    if (email === "") {
      newErrors.email = "Entrez votre email";
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      newErrors.email = "Email invalide";
    }

    if (password === "") {
      newErrors.password = "Entrez votre mot de passe";
    } else if (password.length < 6) {
      newErrors.password = "Minimum 6 caractères";
    }

    if (!isLogin && confirm !== password) {
      newErrors.confirm = "Les mots de passe ne correspondent pas";
    }

    if (Object.keys(newErrors).length === 0) {
      onLogin();
      navigate("/home");  
    } else {
      setErrors(newErrors);
    }
  };
  const inputClass = "input w-full bg-base-300 border-white/10 text-white placeholder-white/40 focus:border-primary outline-none";

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/10" />
      <div className="absolute -bottom-32 -left-24 w-72 h-72 rounded-full bg-secondary/10" />

      <div className="card w-full max-w-md bg-base-200 border border-primary/25 shadow-2xl relative z-10 rounded-3xl">
        <div className="card-body p-8">
          <h2 className="text-2xl font-bold text-white">
            {isLogin ? "Welcome Back!" : "Join Kawtar_TV!"}
          </h2>
          <p className="text-white/50 text-sm">
            {isLogin
              ? "Connectez-vous pour découvrir vos films préférés."
              : "Créez votre compte et profitez du divertissement."}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
            {!isLogin && (
              <div>
                <input
                  type="text"
                  placeholder="Nom complet"
                  className={inputClass}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.name}</span>
                  </label>
                )}
              </div>
            )}

            <div>
              <input
                type="email"
                placeholder="Adresse Email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.email}</span>
                </label>
              )}
            </div>

            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Mot de passe"
                  className={inputClass}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ):(
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.password}</span>
                </label>
              )}
            </div>

            {!isLogin && (
              <div>
                <input
                  type="password"
                  placeholder="Confirmer le mot de passe"
                  className={inputClass}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                />
                {errors.confirm && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.confirm}</span>
                  </label>
                )}
              </div>
            )}

            {isLogin && (
              <p className="text-right text-xs text-secondary cursor-pointer">
                Mot de passe oublié ?
              </p>
            )}

            <button
              type="submit"
              className="btn w-full text-white font-bold border-0 outline-none rounded-2xl h-14"
              style={{ background: "linear-gradient(to right, #9D4EDD, #FF3CAC)" }}
            >
              {isLogin ? "SE CONNECTER →" : "CRÉER MON COMPTE →"}
            </button>
          </form>

          <div className="divider text-white/30 text-xs">OU</div>

          <p className="text-center text-white/60 text-sm">
            {isLogin ? "Pas encore de compte ?" : "Déjà un compte ?"}{" "}
            <button
              className="text-secondary font-bold"
              onClick={() => {
                setIsLogin(!isLogin);
                setErrors({});
              }}
            >
              {isLogin ? "S'inscrire" : "Se connecter"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}