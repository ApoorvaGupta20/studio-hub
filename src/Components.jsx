import { useState } from "react";
import { Button, Input, Tag, Card, Row, Tabs, Empty, Alert, Stamp, Slate,TextArea } from "./ui";

export default function Components() {
  const [tab, setTab] = useState("Projects");

  return (
    <div style={{ display: "grid", gap: "var(--space-5)", maxWidth: 560, marginTop: "var(--space-6)" }}>
      <h2>Components</h2>
      <div style={{ display: "flex", gap: "var(--space-3)" }}>
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
      </div>
      <Input label="Search" placeholder="Type here" />
            <TextArea label="Message" rows={3} placeholder="Write here" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
        <Tag>Draft</Tag>
        <Tag tone="accent">Waiting on client</Tag>
        <Tag tone="danger">Waiting on us</Tag>
        <Tag tone="success">Done</Tag>
      </div>
      <Card title="Card title">
        <Row title="Script draft" meta="Kestrel Motors · due today">
          <Tag tone="danger">Waiting on us</Tag>
        </Row>
      </Card>
      <Tabs items={["Projects", "Clients", "Finance"]} active={tab} onChange={setTab} />
      <Empty>Nothing needs attention here.</Empty>
      <Alert tone="danger">Invoice is 12 days overdue.</Alert>
            <Slate title="Today" facts={[["Date", "20 Nov"], ["Calls", 1], ["Urgent", 3]]} />
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Stamp>Late</Stamp>
        <Stamp tone="accent">Today</Stamp>
        <Stamp tone="success">Wrapped</Stamp>
      </div>
    </div>
  );
}