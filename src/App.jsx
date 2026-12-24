import { useState, useEffect } from "react";
import Design from "./pages/Design";
import { Tabs, Button } from "./ui";
import "./app.css";
import Home from "./pages/Home";
import Client from "./pages/Client";
import Section from "./pages/Section";

const VIEWS = {
  Producer: ["Home", "Projects", "Clients", "Finance", "Hiring", "Sales", "Design system"],
  Editor: ["Projects", "Clients"],
};

export default function App() {
  const [view, setView] = useState("Producer");
  const [page, setPage] = useState("Home");
  const [client, setClient] = useState("Sunrise Foods");
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved;
    } catch {}
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  function open(section, name) {
    if (name) setClient(name);
    setPage(section);
  }

  function changeView(next) {
    setView(next);
    setPage(VIEWS[next][0]);
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>Studio Hub</h2>
        <nav>
          {VIEWS[view].map((name) => (
            <button type="button" key={name} aria-current={name === page ? "page" : undefined} onClick={() => setPage(name)}>
              {name}
            </button>
          ))}
        </nav>
        <small>View as</small>
        <Tabs items={Object.keys(VIEWS)} active={view} onChange={changeView} />
      </aside>
      <div className="page">
        <div className="topbar">
          <Button variant="secondary" aria-label="Switch light or dark theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "☾ Dark" : "☀ Light"}
          </Button>
        </div>
        {page === "Design system" ? (
        <Design />
      ) : (
        <main className="content">
                    {page === "Home" ? (
            <Home onOpen={open} />
          ) : page === "Clients" ? (
            <Client name={client} onPick={setClient} full={view === "Producer"} />
          ) : (
                       <Section key={page} name={page} />
          )}
        </main>
      )}
    </div>
    </div>
  );
}