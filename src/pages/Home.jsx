import { TODAY, clients, projects, invoices, candidates, deals } from "../data";
import { Slate, Stack, Grid, Card, Row, Stamp, Tag, Button, Alert, Empty } from "../ui";

const days = (from) => Math.round((new Date(TODAY) - new Date(from)) / 86400000);
const date = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const money = (n) => "₹" + n.toLocaleString("en-IN");

function getActions() {
  const list = [];
  const add = (rank, section, what, next, due) => list.push({ rank, section, what, next, due });

  projects.filter((p) => !p.done && p.due <= TODAY).forEach((p) => {
    const ours = p.waitingOn === "us";
    add(ours ? (p.due < TODAY ? 1 : 2) : 4, "Projects", p.title,
      ours ? `${p.owner} to finish and send` : `Follow up with ${p.client}`, p.due);
  });
  clients.filter((c) => c.callDate === TODAY).forEach((c) =>
    add(3, "Clients", `Reply to ${c.lastMessage.from}`, `They asked: "${c.lastMessage.text}"`, TODAY));
  invoices.filter((i) => !i.paid && i.due < TODAY).forEach((i) =>
    add(5, "Finance", `Chase ${i.id}`, `${i.client} owes ${money(i.amount)}`, i.due));
  candidates.filter((c) => c.next <= TODAY).forEach((c) =>
    add(6, "Hiring", `${c.stage}: ${c.name}`, `${c.role} role`, c.next));
  deals.filter((d) => d.followUp <= TODAY).forEach((d) =>
    add(7, "Sales", `Follow up: ${d.title}`, `${d.client} · ${money(d.value)}`, d.followUp));

  return list.sort((a, b) => a.rank - b.rank || a.due.localeCompare(b.due));
}

const stamp = (due) => (due < TODAY ? <Stamp>Late</Stamp> : <Stamp tone="accent">Today</Stamp>);

export default function Home({ onOpen }) {
  const actions = getActions();
  const calls = clients.filter((c) => c.callDate === TODAY);
  const open = projects.filter((p) => !p.done);

  const action = (a, i) => (
    <Row key={a.what} title={`${i}. ${a.what}`} meta={`${a.section} · ${a.next}`}>
      {stamp(a.due)}
    </Row>
  );

  const court = (side, title) => {
    const list = open.filter((p) => p.waitingOn === side);
    return (
      <Card title={title}>
        {list.length === 0 && <Empty>All clear. That's a wrap.</Empty>}
        {list.map((p) => (
          <Row key={p.id} title={p.title} meta={`${p.client} · waiting ${days(p.since)} days`}>
            {p.due <= TODAY ? stamp(p.due) : <Tag>Due {date(p.due)}</Tag>}
          </Row>
        ))}
      </Card>
    );
  };

  return (
    <Stack>
      <Slate title="Today" facts={[["Date", date(TODAY)], ["Calls", calls.length], ["To do", actions.length]]} />

      {calls.map((c) => (
        <Alert key={c.name}>
          <Row title={`Client call today: ${c.name}`} meta={`Contact: ${c.contact}`}>
            <Button onClick={() => onOpen("Clients", c.name)}>Prepare for call</Button>
          </Row>
        </Alert>
      ))}

      <Card title="Do this first">
        {actions.length === 0 && <Empty>All clear. That's a wrap.</Empty>}
        {actions.slice(0, 3).map((a, i) => action(a, i + 1))}
      </Card>

      {actions.length > 3 && (
        <Card title="Then">{actions.slice(3).map((a, i) => action(a, i + 4))}</Card>
      )}

      <h2>Whose court?</h2>
      <Grid>
        {court("us", "With us")}
        {court("client", "With client")}
      </Grid>

      <h2>Sections</h2>
      <Grid>
        {["Projects", "Clients", "Finance", "Hiring", "Sales"].map((s) => (
          <Card key={s} title={s}>
            <Row title={`${actions.filter((a) => a.section === s).length} need attention`}>
              <Button variant="secondary" onClick={() => onOpen(s)}>Open</Button>
            </Row>
          </Card>
        ))}
      </Grid>
    </Stack>
  );
}