import type { Pastry } from "../pastries";
import { boxItemToPastry } from "../boxes";
import skatulaMediterana from "./skatula-mediterana";
import zlatnaSkatula from "./zlatna-skatula";

const sm = (slug: string) =>
  skatulaMediterana.items.find((i) => i.slug === slug)!;
const zs = (slug: string) => zlatnaSkatula.items.find((i) => i.slug === slug)!;

const kolaci: Pastry[] = [
  {
    slug: "golden-globe",
    category: "kolaci",
    nameHr: "Golden Globe",
    nameEn: "Golden Globe",
    compositionHr:
      "Pâte à choux · Craquelin · Burnt butter whipped ganache · Confit od marelice · Filo tuile · Sablé podloga",
    compositionEn:
      "Pâte à choux · Craquelin · Burnt butter whipped ganache · Apricot confit · Filo tuile · Sablé base",
    ingredientsHr:
      "Brašno, slatko vrhnje 35%mm, marelica, jaja, bijela čokolada, šećer, casssonade šećer, bademi, mlijeko, kakao, glukoza, želatina, pektin, vanilija, sol, limun",
    ingredientsEn:
      "Flour, 35% whipping cream, apricot, eggs, white chocolate, sugar, cassonade, almonds, milk, cocoa, glucose, gelatine, pectin, vanilla, salt, lemon",
    allergensHr: "Gluten, mlijeko i mliječni proizvodi, jaja, orašasti plodovi, soja",
    allergensEn: "Gluten, milk and dairy products, eggs, nuts, soy",
    price: 5.2,
    coverImage: "/pastries/kolaci/golden-globe/image4.jpeg",
    objectPosition: "center 45%",
    images: [
      "/pastries/kolaci/golden-globe/image1.jpeg",
      "/pastries/kolaci/golden-globe/image2.jpeg",
      "/pastries/kolaci/golden-globe/image3.jpeg",
      "/pastries/kolaci/golden-globe/image4.jpeg",
    ],
  },
  {
    slug: "kiss",
    category: "kolaci",
    nameHr: "Kiss",
    nameEn: "Kiss",
    compositionHr:
      "Pâte à choux · Craquelin · Confit od jagode · Krema od pistacije",
    compositionEn:
      "Pâte à choux · Craquelin · Strawberry confit · Pistachio cream",
    ingredientsHr:
      "Jaja, mlijeko, maslac, brašno, pire od jagode, šećer, invertni sirup, pektin, želatina, limun, bijela čokolada, pasta od pistacije, vrhnje 35%mm",
    ingredientsEn:
      "Eggs, milk, butter, flour, strawberry purée, sugar, invert syrup, pectin, gelatine, lemon, white chocolate, pistachio paste, 35% whipping cream",
    allergensHr: "Mlijeko i mliječni proizvodi, gluten, jaja. Može sadržavati orašaste plodove u tragovima",
    allergensEn: "Milk and dairy products, gluten, eggs. May contain traces of nuts",
    price: 5.2,
    coverImage: "/pastries/kolaci/kiss/image1.jpeg",
    images: [
      "/pastries/kolaci/kiss/image1.jpeg",
      "/pastries/kolaci/kiss/image2.jpeg",
    ],
  },
  // ── Škatula Mediterana items (single source of truth: skatula-mediterana.ts) ──
  boxItemToPastry(sm("azure-bloom")),
  boxItemToPastry(sm("limone-di-dalmacija")),
  boxItemToPastry(sm("oro-verde")),

  // ── Zlatna Škatula items (single source of truth: zlatna-skatula.ts) ─────────
  boxItemToPastry(zs("cloud-nine"), {
    coverImage: "/pastries/zlatna-skatula/cloud-nine/image2.jpeg",
    objectPosition: "center 52%",
  }),
  boxItemToPastry(zs("bracki-hrap")),
  boxItemToPastry(zs("noisette-royal")),
];

export default kolaci;
