import { useState } from "react";
import "./Login.css";
import avatar from "./assets/login.png";

function Login() {
  const [email, setEmail] = useState("");
  const [emailFeedback, setEmailFeedback] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  function handleEmailChange(e) {
    const value = e.target.value;
    setEmail(value);

    const isValid = value.includes("@");
    setEmailFeedback(isValid ? "Email válido" : "Digite um email válido");
  }

  function togglePassword() {
    setShowPassword(!showPassword);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (email === "admin@portfolio.com" && password === "123456") {
        alert("Login realizado com sucesso 🚀");
        setError(false);
      } else {
        setError(true);
      }
      setLoading(false);
    }, 1500);
  }

  return (
    <main className="container">
      <header className="header">
        <div className="avatar">
          <img src={avatar} alt="Imagem de perfil" />
        </div>
        <h1>Bem-vindo de volta</h1>
        <p>Faça login para acessar meus projetos</p>
      </header>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={handleEmailChange}
          />
          <small className="feedback">{emailFeedback}</small>
        </div>

        <div className="input-group">
          <label>Senha</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button" onClick={togglePassword}>
              👁️
            </button>
          </div>
        </div>

        <div className="options">
          <label className="remember">
            <input type="checkbox" /> Lembrar-me
          </label>
          <a href="#">Esqueci a senha</a>
        </div>

        <button
          type="submit"
          className={`btn ${loading ? "loading" : ""}`}
        >
          <span className="btn-text">Entrar</span>
          <span className="loader"></span>
        </button>

        {error && (
          <span className="error">
            Credenciais inválidas
          </span>
        )}
      </form>

      <footer className="footer">
        Projeto demonstrativo para portfólio front-end
      </footer>
    </main>
  );
}

export default Login;
