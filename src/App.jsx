import { useEffect, useState } from "react";
import site from "./config/site";
import "./App.css";

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Home">
          SM<span>.</span>
        </a>
        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
        </button>
      </header>

      <section className="intro" aria-labelledby="intro-title">
        <p className="eyebrow">
          <span className="status-dot" />
          {site.location}
        </p>
        <h1 id="intro-title">
          Hi, I’m <span className="name-highlight">Stanislav.</span>
        </h1>
        <p className="role">{site.role}</p>
        <p className="tagline">{site.tagline}</p>

        <div className="actions">
          <a className="button button-primary" href={`mailto:${site.email}`}>
            Get in touch <span aria-hidden="true">↗</span>
          </a>
          <a className="button button-secondary" href={site.cvPath}>
            View CV <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <footer className="footer">
        <a className="email-link" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <nav className="social-links" aria-label="Social links">
          {site.links.map((link) => (
            <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </footer>
    </main>
  );
}

export default App;
