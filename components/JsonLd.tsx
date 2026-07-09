export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: "Škatula slatkog",
    url: "https://www.skatulaslatkog.com",
    telephone: "+385913463368",
    email: "skatulaslatkog@gmail.com",
    image: "https://www.skatulaslatkog.com/pastries/skatula-mediterana/limone-di-dalmacija/image3.jpeg",
    priceRange: "€€",
    servesCuisine: ["Pastry", "Cakes", "Desserts"],
    description:
      "Ručno rađene slastice iz Splita — entremeti, torte, petit fours i prigodne torte po narudžbi. Inspirirani Mediteranom i dalmatinskom tradicijom.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kroz Smrdečac 43",
      addressLocality: "Split",
      postalCode: "21000",
      addressCountry: "HR",
    },
    sameAs: [
      "https://www.instagram.com/skatulaslatkog",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
