import type { Pastry } from "../pastries";
import { boxItemToPastry } from "../boxes";
import skatulaMediterana from "./skatula-mediterana";
import zlatnaSkatula from "./zlatna-skatula";

const sm = (slug: string) =>
  skatulaMediterana.items.find((i) => i.slug === slug)!;
const zs = (slug: string) => zlatnaSkatula.items.find((i) => i.slug === slug)!;

const glutenFree: Pastry[] = [
  // ── Škatula Mediterana (GF items) ────────────────────────────────────────────
  boxItemToPastry(sm("carob-noir"), { category: "gluten-free" }),
  boxItemToPastry(sm("green-harmony"), { category: "gluten-free" }),

  // ── Zlatna Škatula (GF items) ─────────────────────────────────────────────────
  boxItemToPastry(zs("dalmatian-jewel"), { category: "gluten-free" }),
  boxItemToPastry(zs("priska"), { category: "gluten-free" }),
];

export default glutenFree;
