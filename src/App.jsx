import Components from "./Components";
const colours = ["page", "surface", "rule", "ink", "muted", "accent", "danger", "success"];
const sizes = ["sm", "md", "lg", "xl", "2xl"];
const spaces = [1, 2, 3, 4, 5, 6];

export default function App() {
  return (
    <main style={{ padding: "var(--space-6)" }}>
      <h1>Design system</h1>

      <h2>Colours</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", marginBottom: "var(--space-5)" }}>
        {colours.map((c) => (
          <div key={c}>
            <div style={{ width: 80, height: 56, background: `var(--${c})`, border: "1px solid var(--muted)", borderRadius: "var(--radius)" }} />
            {c}
          </div>
        ))}
      </div>

      <h2>Type sizes</h2>
      {sizes.map((s) => (
        <p key={s} style={{ fontSize: `var(--text-${s})`, margin: "var(--space-2) 0" }}>text-{s}: Sample text</p>
      ))}

      <h2>Spacing</h2>
      {spaces.map((n) => (
        <div key={n} style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", marginBottom: "var(--space-2)" }}>
          <span style={{ width: 70 }}>space-{n}</span>
          <div style={{ width: `var(--space-${n})`, height: 16, background: "var(--accent)" }} />
        </div>
      ))}
      <Components />
    </main>
  );
}