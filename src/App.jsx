import { useEffect, useState } from "react";
import site from "./config/site";
import "./App.css";

const translations = {
  en: {
    langName: "English",
    greeting: <>Hi, I’m <span className="name-highlight">Stanislav.</span></>,
    role: "Backend Developer",
    tagline: "Just another developer in Tokyo.",
    contact: "Get in touch",
    cv: "View CV",
    terminalLabel: "Interactive developer terminal",
    terminalStatus: "● interactive",
    terminalPlaceholder: "type 'help' and press Enter",
    runCommand: "Run command",
    terminal: {
      whoami: "Stanislav Maiorov / Backend Developer",
      stack: "Erlang · C++ · Elixir · MySQL",
      location: "Tokyo, Japan",
      help: "Available commands: whoami, stack, location, help, clear",
      notFound: (command) => `command not found: ${command}. Try 'help'.`,
    },
    switchTheme: (theme) => `Switch to ${theme} theme`,
    github: "GitHub profile",
    social: "Social links",
  },
  jp: {
    langName: "日本語",
    greeting: <>こんにちは、<span className="name-highlight">Stanislav</span>です。</>,
    role: "バックエンドエンジニア",
    tagline: "東京で開発を続ける、ひとりのエンジニア。",
    contact: "お問い合わせ",
    cv: "履歴書を見る",
    terminalLabel: "開発者ターミナル（デモ）",
    terminalStatus: "● interactive",
    terminalPlaceholder: "'help' と入力して Enter",
    runCommand: "コマンドを実行",
    terminal: {
      whoami: "Stanislav Maiorov / バックエンドエンジニア",
      stack: "Erlang · C++ · Elixir · MySQL",
      location: "東京都、日本",
      help: "使用できるコマンド: whoami, stack, location, help, clear",
      notFound: (command) => `コマンドが見つかりません: ${command}。'help' をお試しください。`,
    },
    switchTheme: (theme) => `${theme === "dark" ? "ライト" : "ダーク"}テーマに切り替え`,
    github: "GitHubプロフィール",
    social: "ソーシャルリンク",
  },
  ru: {
    langName: "Русский",
    greeting: <>Привет, я <span className="name-highlight">Станислав.</span></>,
    role: "Backend-разработчик",
    tagline: "Просто разработчик в Токио.",
    contact: "Написать",
    cv: "Открыть резюме",
    terminalLabel: "Интерактивный терминал разработчика",
    terminalStatus: "● интерактивный",
    terminalPlaceholder: "введите 'help' и нажмите Enter",
    runCommand: "Выполнить команду",
    terminal: {
      whoami: "Stanislav Maiorov / Backend-разработчик",
      stack: "Erlang · C++ · Elixir · MySQL",
      location: "Токио, Япония",
      help: "Команды: whoami, stack, location, help, clear",
      notFound: (command) => `Команда не найдена: ${command}. Попробуйте 'help'.`,
    },
    switchTheme: (theme) => `Переключить на ${theme === "dark" ? "светлую" : "тёмную"} тему`,
    github: "Профиль GitHub",
    social: "Ссылки на соцсети",
  },
};

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  } catch {
    // Storage may be unavailable in private or restricted browsing contexts.
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getInitialLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem("language");
    if (savedLanguage in translations) return savedLanguage;
  } catch {
    // Language selection still works for this session if storage is unavailable.
  }
  return "en";
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.74H4.96V9.18h2.97v9.56ZM6.45 7.87a1.72 1.72 0 1 1 .02-3.44 1.72 1.72 0 0 1-.02 3.44Zm12.29 10.87h-2.97v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.46V9.18h2.85v1.31h.04c.4-.75 1.37-1.55 2.82-1.55 3.01 0 3.57 1.98 3.57 4.55v5.25Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.6" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  );
}

function TerminalCard({ t }) {
  const [history, setHistory] = useState([
    { command: "whoami", outputKey: "whoami" },
    { command: "stack", outputKey: "stack" },
    { command: "location", outputKey: "location" },
  ]);
  const [input, setInput] = useState("");

  const runCommand = (rawCommand) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setHistory([]);
    } else {
      setHistory((items) => [
        ...items,
        {
          command: rawCommand.trim(),
          outputKey: translations.en.terminal[command] ? command : "notFound",
          unknownCommand: command,
        },
      ].slice(-100));
    }
    setInput("");
  };

  return (
    <section className="terminal-card" aria-label={t.terminalLabel}>
      <div className="terminal-topbar">
        <div className="terminal-lights" aria-hidden="true"><span /><span /><span /></div>
        <span className="terminal-caption">stanislav@tokyo — zsh</span>
        <span className="terminal-status">{t.terminalStatus}</span>
      </div>
      <div className="terminal-body">
        <div className="terminal-log" role="log" aria-label={t.terminalLabel} aria-live="polite" aria-relevant="additions" aria-atomic="false">
          {history.map((entry, index) => (
            <div className="terminal-entry" key={`${index}-${entry.command}`}>
              <p className="terminal-line"><span className="terminal-prompt">$</span><span className="terminal-command">{entry.command}</span></p>
              <p className="terminal-output">{entry.outputKey === "notFound" ? t.terminal.notFound(entry.unknownCommand) : t.terminal[entry.outputKey]}</p>
            </div>
          ))}
        </div>
        <form className="terminal-input-line" onSubmit={(event) => { event.preventDefault(); runCommand(input); }}>
          <label className="terminal-prompt" htmlFor="terminal-command-input">$</label>
          <input
            id="terminal-command-input"
            aria-label={t.runCommand}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={t.terminalPlaceholder}
          />
          <button type="submit" aria-label={t.runCommand}>↵</button>
        </form>
      </div>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [language, setLanguage] = useState(getInitialLanguage);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;

    try {
      window.localStorage.setItem("theme", theme);
      window.localStorage.setItem("language", language);
    } catch {
      // Preferences still work for this session if storage is unavailable.
    }

    const themeColor = theme === "dark" ? "#151a2b" : "#f5f8ff";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor);
    document.title = language === "jp"
      ? "Stanislav Maiorov — バックエンドエンジニア"
      : language === "ru"
        ? "Stanislav Maiorov — Backend-разработчик"
        : "Stanislav Maiorov — Backend Developer";
  }, [theme, language]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="topbar-actions">
          <a className="icon-link github-link" href={site.github} target="_blank" rel="noreferrer" aria-label={t.github} title="GitHub">
            <GithubIcon />
          </a>
          <nav className="language-switch" aria-label="Language">
            {["en", "jp", "ru"].map((code) => (
              <button key={code} type="button" className={language === code ? "language-button active" : "language-button"} onClick={() => setLanguage(code)} aria-pressed={language === code}>
                {code.toUpperCase()}
              </button>
            ))}
          </nav>
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={t.switchTheme(theme)} title={t.switchTheme(theme)} aria-pressed={theme === "dark"}>
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
          </button>
        </div>
      </header>

      <section className="intro" aria-labelledby="intro-title">
        <div className="intro-copy">
          <p className="eyebrow">
            <LocationIcon />
            {site.location}
          </p>
          <h1 id="intro-title">{t.greeting}</h1>
          <p className="role">{t.role}</p>
          <p className="tagline">{t.tagline}</p>
          <div className="actions">
            <a className="button button-primary" href={`mailto:${site.email}`}>{t.contact} <span aria-hidden="true">↗</span></a>
            <a className="button button-secondary" href={site.cvPath} target="_blank" rel="noreferrer">{t.cv} ({site.cvLabel}) <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <TerminalCard t={t} />
      </section>

      <footer className="footer">
        <nav className="social-links" aria-label={t.social}>
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon /></a>
          <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><InstagramIcon /></a>
        </nav>
      </footer>
    </main>
  );
}

export default App;
