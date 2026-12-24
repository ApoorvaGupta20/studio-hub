import "./ui.css";

export const Button = ({ variant = "primary", ...props }) => (
  <button type="button" className={`btn btn-${variant}`} {...props} />
);

export const Input = ({ label, ...props }) => (
  <label className="field">
    <span>{label}</span>
    <input {...props} />
  </label>
);

export const Tag = ({ tone = "neutral", children }) => (
  <span className={`tag tone-${tone}`}>{children}</span>
);

export const Card = ({ title, children }) => (
  <section className="card">
    {title && <h2>{title}</h2>}
    {children}
  </section>
);

export const Row = ({ title, meta, children }) => (
  <div className="row">
    <div>
      <div>{title}</div>
      <small>{meta}</small>
    </div>
    {children}
  </div>
);

export const Tabs = ({ items, active, onChange }) => (
  <div className="tabs">
    {items.map((item) => (
      <button type="button" key={item} aria-pressed={item === active} onClick={() => onChange(item)}>
        {item}
      </button>
    ))}
  </div>
);

export const Empty = ({ children }) => <p className="empty">{children}</p>;

export const Alert = ({ tone = "accent", children }) => (
  <div className={`alert tone-${tone}`} role="status">{children}</div>
);
export const Stamp = ({ tone = "danger", children }) => (
  <span className={`stamp tone-${tone}`}>{children}</span>
);

export const Slate = ({ title, facts }) => (
  <header className="slate">
    <div className="slate-stripes" aria-hidden="true" />
    <div className="slate-body">
      <h1>{title}</h1>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </header>
);
export const Stack = ({ children }) => <div className="stack">{children}</div>;
export const Grid = ({ children }) => <div className="grid">{children}</div>;
export const TextArea = ({ label, ...props }) => (
  <label className="field field-wide">
    <span>{label}</span>
    <textarea {...props} />
  </label>
);