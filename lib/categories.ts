export type CategoryType =
  | "box"
  | "individual"
  | "collection"
  | "showcase"
  | "seasonal";

export interface CategoryInfo {
  slug: string;
  type: CategoryType;
  nameHr: string;
  nameEn: string;
  descriptionHr: string;
  descriptionEn: string;
  gradient: string;
  coverImage: string;
  coverImagePosition?: string;
}

export const categories: CategoryInfo[] = [
  {
    slug: "bozicna-skatula",
    type: "seasonal",
    nameHr: "Božićna Škatula",
    nameEn: "Christmas Box",
    descriptionHr: "12 vrsta suhih slastica + dodatak · 1 kg · 45 €",
    descriptionEn: "12 kinds of biscuits and cookies + a special extra · 1 kg · €45",
    gradient: "linear-gradient(135deg, #7A1F1F 0%, #3B0D0D 100%)",
    coverImage: "/pastries/bozicna-skatula/box1.jpg",
    coverImagePosition: "center 60%",
  },
  {
    slug: "skatula-mediterana",
    type: "box",
    nameHr: "Škatula Mediterana",
    nameEn: "Mediterranean Box",
    descriptionHr: "Pet mediteranskih slastica u elegantnoj škatuli",
    descriptionEn: "Five Mediterranean pastries in an elegant box",
    gradient: "linear-gradient(135deg, #E8C87A 0%, #C9973A 100%)",
    coverImage: "/pastries/skatula-mediterana/azure-bloom/image1.jpeg",
    coverImagePosition: "center 55%",
  },
  {
    slug: "kolaci",
    type: "individual",
    nameHr: "Kolači",
    nameEn: "Pastries",
    descriptionHr: "Ručno rađeni kolači od najfinijih sastojaka",
    descriptionEn: "Handcrafted pastries from the finest ingredients",
    gradient: "linear-gradient(135deg, #F5E6D3 0%, #DFB05C 100%)",
    coverImage: "/pastries/kolaci/golden-globe/image1.jpeg",
  },
  {
    slug: "torte",
    type: "individual",
    nameHr: "Standardne torte",
    nameEn: "Cakes",
    descriptionHr: "Raskošne torte za svaku posebnu prigodu",
    descriptionEn: "Luxurious cakes for every special occasion",
    gradient: "linear-gradient(135deg, #4A3728 0%, #1C1008 100%)",
    coverImage: "/pastries/torte/cheesecake/image1.jpeg",
  },
  {
    slug: "petit-fours",
    type: "collection",
    nameHr: "Petit fours",
    nameEn: "Petit fours",
    descriptionHr: "Elegantni mali zalogaji savršenog okusa",
    descriptionEn: "Elegant little bites of perfect flavour",
    gradient: "linear-gradient(135deg, #FBF0E0 0%, #C9973A 80%)",
    coverImage: "/pastries/petit-fours/image1.jpeg",
  },
  {
    slug: "gluten-free",
    type: "individual",
    nameHr: "Bez glutena",
    nameEn: "Gluten Free",
    descriptionHr: "Ručno rađene slastice bez glutena",
    descriptionEn: "Handcrafted gluten-free pastries",
    gradient: "linear-gradient(135deg, #C8E6C9 0%, #4CAF50 100%)",
    coverImage: "/pastries/skatula-mediterana/green-harmony/image1.jpeg",
  },
  {
    slug: "prigodne-torte",
    type: "showcase",
    nameHr: "Prigodne torte",
    nameEn: "Occasion Cakes",
    descriptionHr:
      "Torte po narudžbi za rođendane, vjenčanja i svaku posebnu prigodu",
    descriptionEn:
      "Custom cakes for birthdays, weddings and every special occasion",
    gradient: "linear-gradient(135deg, #E8D5C4 0%, #8B5E3C 100%)",
    coverImage: "/pastries/prigodne-torte/image1.jpg",
    coverImagePosition: "center 70%",
  },
  {
    slug: "zlatna-skatula",
    type: "box",
    nameHr: "Zlatna škatula",
    nameEn: "Golden Box",
    descriptionHr:
      "Šest premium slastica — bezvremenski klasici u suvremenoj formi",
    descriptionEn:
      "Six premium pastries — timeless classics in a contemporary form",
    gradient: "linear-gradient(135deg, #C9973A 0%, #7A5010 100%)",
    coverImage: "/pastries/zlatna-skatula/heritage/image1.jpeg",
    coverImagePosition: "center 65%",
  },
];

/** Regular categories shown in the homepage grid (seasonal ones get a banner). */
export const gridCategories = categories.filter((c) => c.type !== "seasonal");
export const seasonalCategories = categories.filter((c) => c.type === "seasonal");
