import { TODAY, clients, projects, invoices, candidates, deals } from "../data";
import { Slate, Stack, Grid, Card, Row, Stamp, Tag, Tabs, Alert, Empty } from "../ui";
import { days, date, money } from "../format";
import FollowUp from "./FollowUp";

export default function Client({ name, onPick, full }) {
  const client = clients.find((c) => c.name === name);
  const mine = (list) => list.filter((x) => x.client === name);
  const work = mine(projects);
  const tell = work.filter((p) => p.done || p.waitingOn === "us");
  const ask = work.filter((p) => !p.done && p.waitingOn === "client");
  const msg = client.lastMessage;
  const age = days(msg.date);

  const list = (items, render, empty) => (items.length ? items.map(render) : <Empty>{empty}</Empty>);

  const dueTag = (p) => {
    if (p.done) return <Tag tone="success">Done</Tag>;
    if (p.due < TODAY) return <Stamp>Late</Stamp>;
    if (p.due === TODAY) return <Stamp tone="accent">Today</Stamp>;
    return <Tag>Due {date(p.due)}</Tag>;
  };

  return (
    <Stack>
      <Tabs items={clients.map((c) => c.name)} active={name} onChange={onPick} />
        <Alert>
        <strong>{msg.from}</strong> · {age === 0 ? "today" : `${age} day${age > 1 ? "s" : ""} ago`}
        <div>"{msg.text}"</div>
      </Alert>

      <Slate title={name} facts={[["Contact", client.contact], ["Call", date(client.callDate)]]} />
            <FollowUp key={`${name}-${full}`} client={client} tell={tell} ask={ask}
        overdue={full ? mine(invoices).filter((i) => !i.paid && i.due < TODAY) : []} />

      <Grid>
        <Card title="Tell them">
          {list(tell, (p) => (
            <Row key={p.id} title={p.title} meta={p.done ? "Delivered" : `With us · ${p.owner}`}>{dueTag(p)}</Row>
          ), "No updates from our side.")}
        </Card>

        <Card title="Ask them">
          {list(ask, (p) => (
            <Row key={p.id} title={p.title} meta={`Waiting on their approval for ${days(p.since)} days`}>{dueTag(p)}</Row>
          ), "Nothing pending from them.")}
        </Card>

        {full && (
          <Card title="Money">
            {list(mine(invoices), (i) => (
              <Row key={i.id} title={`${i.id} · ${money(i.amount)}`} meta={`Due ${date(i.due)}`}>
                {i.paid ? <Tag tone="success">Paid</Tag> : i.due < TODAY ? <Stamp>Overdue</Stamp> : <Tag tone="accent">Pending</Tag>}
              </Row>
            ), "No invoices.")}
          </Card>
        )}
      </Grid>

      {full && (
        <Grid>
         <Card title="Extra help coming for their work">
            {list(mine(candidates), (c) => (
              <Row key={c.id} title={`${c.name} · ${c.role}`} meta={`Next step ${date(c.next)}`}>
                <Tag>{c.stage}</Tag>
              </Row>
            ), "No open roles.(Current Team is covering their work")}
          </Card>

          <Card title="Sales">
            {list(mine(deals), (d) => (
              <Row key={d.id} title={d.title} meta={`${money(d.value)} · follow up ${date(d.followUp)}`}>
                <Tag tone="accent">{d.stage}</Tag>
              </Row>
            ), "No open deals.")}
          </Card>
        </Grid>
      )}
    </Stack>
  );
}