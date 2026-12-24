import { useState } from "react";
import { TODAY, projects, invoices, candidates, deals } from "../data";
import { Stack, Card, Row, Stamp, Tag, Tabs, Input, Empty } from "../ui";
import { date, money } from "../format";

const late = (due) => (due < TODAY ? <Stamp>Late</Stamp> : <Stamp tone="accent">Today</Stamp>);

const PAGES = {
  Projects: projects.map((p) => ({
    id: p.id,
    title: p.title,
    meta: `${p.client} · ${p.owner} · due ${date(p.due)}`,
    urgent: !p.done && p.due <= TODAY,
    tag: p.done ? <Tag tone="success">Done</Tag>
      : p.due <= TODAY ? late(p.due)
      : <Tag tone={p.waitingOn === "us" ? "danger" : "accent"}>With {p.waitingOn}</Tag>,
  })),
  Finance: invoices.map((i) => ({
    id: i.id,
    title: `${i.id} · ${money(i.amount)}`,
    meta: `${i.client} · due ${date(i.due)}`,
    urgent: !i.paid && i.due < TODAY,
    tag: i.paid ? <Tag tone="success">Paid</Tag>
      : i.due < TODAY ? <Stamp>Overdue</Stamp>
      : <Tag tone="accent">Pending</Tag>,
  })),
  Hiring: candidates.map((c) => ({
    id: c.id,
    title: `${c.name} · ${c.role}`,
        meta: `Studio hire · ${c.stage} · next step ${date(c.next)}${c.client ? ` · will support ${c.client}` : ""}`,
    urgent: c.next <= TODAY,
    tag: c.next <= TODAY ? late(c.next) : <Tag>{c.stage}</Tag>,
  })),
  Sales: deals.map((d) => ({
    id: d.id,
    title: d.title,
    meta: `${d.client} · ${money(d.value)} · ${d.stage}`,
    urgent: d.followUp <= TODAY,
    tag: d.followUp <= TODAY ? late(d.followUp) : <Tag>Follow up {date(d.followUp)}</Tag>,
  })),
};

export default function Section({ name }) {
  const [filter, setFilter] = useState("Needs attention");
  const [search, setSearch] = useState("");

  const items = PAGES[name].filter((item) =>
    (filter === "All" || item.urgent) &&
    `${item.title} ${item.meta}`.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <Stack>
      <h1>{name}</h1>
      <Tabs items={["Needs attention", "All"]} active={filter} onChange={setFilter} />
      <Input label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      <Card>
        {items.length === 0 && (
          <Empty>{search ? "No matches. Try another search." : "All clear. That's a wrap."}</Empty>
        )}
        {items.map((item) => (
          <Row key={item.id} title={item.title} meta={item.meta}>{item.tag}</Row>
        ))}
      </Card>
    </Stack>
  );
}