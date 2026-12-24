import { useState } from "react";
import Design from "./pages/Design";
import { Tabs, Empty } from "./ui";
import "./app.css";

const VIEWS = {
  Producer: ["Home", "Projects", "Clients", "Finance", "Hiring", "Sales", "Design system"],
  Editor: ["Projects", "Clients"],
};

export default function App() {
  const [view, setView] = useState("Producer");
  const [page, setPage] = useState("Home");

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
          <h1>{page}</h1>
          <Empty>Ye page abhi banega.</Empty>
        </main>
      )}
    </div>
  );
}