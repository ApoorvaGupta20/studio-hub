export const TODAY = "2026-11-20";

export const clients = [
  { name: "Sunrise Foods", contact: "Isha Rao", callDate: "2026-11-20",
    lastMessage: { from: "Isha Rao", date: "2026-11-19", text: "Can we see the Chai reel before our call?" } },
  { name: "Kestrel Motors", contact: "Kabir Sen", callDate: "2026-11-23",
    lastMessage: { from: "Kabir Sen", date: "2026-11-17", text: "Invoice received. Checking with accounts." } },
  { name: "Bloom Skincare", contact: "Tara Iyer", callDate: "2026-11-27",
    lastMessage: { from: "Tara Iyer", date: "2026-11-14", text: "We are still reviewing the script." } },
];

export const projects = [
  { id: "WRD-201", client: "Sunrise Foods", title: "Sunrise Chai launch reel", due: "2026-11-20", owner: "Pranav Shah", waitingOn: "us", since: "2026-11-18", done: false },
  { id: "WRD-202", client: "Sunrise Foods", title: "Sunrise Oats storyboard", due: "2026-11-18", owner: "Sana Dutt", waitingOn: "client", since: "2026-11-16", done: false },
  { id: "WRD-203", client: "Kestrel Motors", title: "Kestrel EV 30s film", due: "2026-11-17", owner: "Jia Tan", waitingOn: "us", since: "2026-11-13", done: false },
  { id: "WRD-204", client: "Bloom Skincare", title: "Bloom Glow script", due: "2026-11-25", owner: "Mihir Kapoor", waitingOn: "client", since: "2026-11-14", done: false },
  { id: "WRD-205", client: "Kestrel Motors", title: "Kestrel EV thumbnails", due: "2026-11-12", owner: "Neha Verma", waitingOn: null, done: true },
];

export const invoices = [
  { id: "INV-21", client: "Sunrise Foods", amount: 45000, due: "2026-11-28", paid: false },
  { id: "INV-18", client: "Kestrel Motors", amount: 120000, due: "2026-11-08", paid: false },
  { id: "INV-15", client: "Bloom Skincare", amount: 80000, due: "2026-11-05", paid: true },
];

export const candidates = [
  { id: "H1", name: "Nikhil Das", role: "Video editor", client: "Kestrel Motors", stage: "Interview", next: "2026-11-20" },
  { id: "H2", name: "Priya Nair", role: "Designer", client: "Sunrise Foods", stage: "Task sent", next: "2026-11-24" },
  { id: "H3", name: "Aman Gill", role: "Copywriter", client: null, stage: "Screening", next: "2026-11-27" },
];

export const deals = [
  { id: "S1", client: "Bloom Skincare", title: "Yearly content retainer", value: 600000, stage: "Proposal sent", followUp: "2026-11-19" },
  { id: "S2", client: "Sunrise Foods", title: "Festive campaign", value: 150000, stage: "Talking", followUp: "2026-11-23" },
  { id: "S3", client: "Northwind Telecom", title: "5G product shoot", value: 90000, stage: "New lead", followUp: "2026-11-20" },
];