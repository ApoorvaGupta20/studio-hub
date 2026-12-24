import { TODAY } from "./data";

export const days = (from) => Math.round((new Date(TODAY) - new Date(from)) / 86400000);
export const date = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
export const money = (n) => "₹" + n.toLocaleString("en-IN");