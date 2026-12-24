import { useState } from "react";
import { TODAY } from "../data";
import { Card, Row, Stack, TextArea, Button } from "../ui";
import { date, money, days } from "../format";

function draft(client, tell, ask, overdue) {
  const lines = [`Hi ${client.contact.split(" ")[0]},`, "", "A quick update from our side."];

  if (tell.length) {
    lines.push("", "From us:");
    tell.forEach((p) => {
      const state = p.done ? "delivered"
        : p.due < TODAY ? `was due ${date(p.due)}, we are working on it`
        : p.due === TODAY ? "due today"
        : `on track for ${date(p.due)}`;
      lines.push(`- ${p.title}: ${state}`);
    });
  }
  if (ask.length) {
    lines.push("", "We need your approval on:");
    ask.forEach((p) => lines.push(`- ${p.title} (waiting since ${date(p.since)})`));
  }
  if (overdue.length) {
    lines.push("", "A gentle payment reminder:");
    overdue.forEach((i) => lines.push(`- ${i.id}, ${money(i.amount)}, was due ${date(i.due)}`));
  }
  lines.push("", "Thank you!");
  return lines.join("\n");
}

export default function FollowUp({ client, tell, ask, overdue }) {
  const [text, setText] = useState(null);
  const [status, setStatus] = useState("Copy");

      if (text === null) {
    const who = client.contact.split(" ")[0];
    const oldest = [...ask].sort((a, b) => a.since.localeCompare(b.since))[0];
    const title = oldest
      ? `${who} hasn't approved ${oldest.title} (${days(oldest.since)} days)`
      : `Send ${who} an update after the call`;
    return (
      <Card>
        <Row title={title} meta="We'll write the message, with your update and any overdue payment.">
          <Button onClick={() => setText(draft(client, tell, ask, overdue))}>
            {oldest ? "Write reminder" : "Write update"}
          </Button>
        </Row>
      </Card>
    );
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Select the text and copy");
    }
  }

  return (
        <Card title={`Message to ${client.contact}`}>
      <Stack>
        <TextArea label="Edit before sending" rows={12} value={text}
          onChange={(e) => { setText(e.target.value); setStatus("Copy"); }} />
        <div>
          <Button onClick={copy}>{status}</Button>{" "}
          <Button variant="secondary" onClick={() => setText(null)}>Close</Button>
        </div>
      </Stack>
    </Card>
  );
}