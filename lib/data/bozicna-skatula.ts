// Seasonal Christmas collection — remove the "bozicna-skatula" entry from
// lib/categories.ts after the holidays to hide it from the site.

const DIR = "/pastries/bozicna-skatula";

export const bozicnaSkatula = {
  slug: "bozicna-skatula",
  price: 45,
  weightLabel: "1 kg",
  introHr:
    "Mirisi blagdana, poznati okusi i male slatke radosti koje Božić čine posebnim. Za ovogodišnje blagdane pripremili smo pažljivo odabranu kolekciju suhih kolačića, okupljenih u našoj božićnoj Škatuli.",
  introEn:
    "The scents of the holidays, familiar flavours and the small sweet joys that make Christmas special. For this year's holidays we have prepared a carefully selected collection of biscuits and cookies, gathered together in our Christmas Box.",
  limitedHr:
    "Broj Škatula je ograničen. Narudžbe primamo putem DM-a i WhatsAppa.",
  limitedEn:
    "The number of boxes is limited. We take orders via Instagram DM and WhatsApp.",
  contents: [
    { hr: "Gingerbread – mirisni medenjaci", en: "Gingerbread – fragrant honey biscuits" },
    { hr: "Keksići s orasima", en: "Walnut cookies" },
    { hr: "Kuglice od naranče i badema", en: "Orange and almond balls" },
    { hr: "Amaretti – božićni keksi", en: "Amaretti – Christmas biscuits" },
    { hr: "Praline inspirirane Ferrerom", en: "Ferrero-inspired pralines" },
    { hr: "Prhki keksići s džemom od višanja", en: "Shortbread cookies with sour cherry jam" },
    { hr: "Kuglice od pistacija", en: "Pistachio balls" },
    { hr: "Keksići od maka i limuna", en: "Poppy seed and lemon cookies" },
    { hr: "Gingerbread kuglice", en: "Gingerbread balls" },
    { hr: "Čokoladna salama", en: "Chocolate salami" },
    { hr: "Medene kocke", en: "Honey squares" },
    { hr: "Prstenovi s royal icingom", en: "Ring cookies with royal icing" },
  ],
  extraHr: "Poseban dodatak: karamel u zasebnoj posudici, uključen u kutiju.",
  extraEn: "A special extra: caramel in a separate little pot, included in the box.",
  boxImages: [
    `${DIR}/box1.jpg`,
    `${DIR}/box2.jpg`,
    `${DIR}/box3.jpg`,
    `${DIR}/box-closed.jpg`,
  ],
  petitFours: {
    titleHr: "Božić u malim zalogajima",
    titleEn: "Christmas in little bites",
    textHr: [
      "Poznati okusi Škatule slatkog, ovog puta odjeveni u blagdansko ruho.",
      "Naša kolekcija petit fours slastica dobila je posebno božićno izdanje – uz poneko novo kremasto iznenađenje, osvježene detalje i dekoracije inspirirane najljepšim dijelom godine. 🤍",
      "Male slastice, pažljivo izrađene, namijenjene blagdanskim druženjima, svečanim stolovima i trenucima koje želimo učiniti posebnima.",
    ],
    textEn: [
      "The familiar flavours of Škatula slatkog, this time dressed up for the holidays.",
      "Our petit fours collection has a special Christmas edition – with the occasional new creamy surprise, refreshed details and decorations inspired by the most beautiful time of the year. 🤍",
      "Small sweets, carefully crafted for holiday gatherings, festive tables and the moments we want to make special.",
    ],
    availableHr: "🎄 Božićna ponuda petit fours dostupna je za narudžbe.",
    availableEn: "🎄 The Christmas petit fours selection is available to order.",
    images: [
      `${DIR}/petit-fours1.jpg`,
      `${DIR}/petit-fours2.jpg`,
      `${DIR}/petit-fours3.jpg`,
    ],
  },
  workshopImages: [
    `${DIR}/kucica1.jpg`,
    `${DIR}/radionica.jpg`,
    `${DIR}/ukrasi1.jpg`,
    `${DIR}/kucica2.jpg`,
    `${DIR}/ukrasi2.jpg`,
    `${DIR}/ukrasi3.jpg`,
  ],
};

export const WHATSAPP_URL = "https://wa.me/385913463368";
