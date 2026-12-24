import { useState } from "react";
import Design from "./pages/Design";
import { Tabs, Empty } from "./ui";
import "./app.css";
import Home from "./pages/Home";
import Client from "./pages/Client";

const VIEWS = {
  Producer: ["Home", "Projects", "Clients", "Finance", "Hiring", "Sales", "Design system"],
  Editor: ["Projects", "Clients"],
};

export default function App() {
  const [view, setView] = useState("Producer");
  const [page, setPage] = useState("Home");
    const [client, setClient] = useState("Sunrise Foods");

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

        {page === "Design system" ? (
        <Design />
      ) : (
        <main className="content">
                    {page === "Home" ? (
            <Home onOpen={open} />
          ) : page === "Clients" ? (
            <Client name={client} onPick={setClient} full={view === "Producer"} />
          ) : (
            <>
              <h1>{page}</h1>
              <Empty>This page is coming next.</Empty>
            </>
          )}
        </main>
      )}
    </div>
  );
}