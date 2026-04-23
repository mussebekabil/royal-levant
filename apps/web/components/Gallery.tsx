import GalleryCard from "./GalleryCard";

const products = [
  {
    src: "/images/black-olives.jpeg",
    name: "Black Olives",
    excerpt:
      "Black olives from the hills of Afrin, packed with rich, earthy flavor.",
  },
  {
    src: "/images/red-pepper-paste.jpg",
    name: "Red Pepper Paste",
    excerpt:
      "Sun-dried red peppers blended into a bold, aromatic paste. 100% natural.",
  },
  {
    src: "/images/olive-oil-tins.jpg",
    name: "Natural Virgin Olive Oil",
    excerpt:
      "Cold-pressed from hand-picked olives — pure, unfiltered, and deeply golden.",
  },
  {
    src: "/images/extra-virgin-olive-oil.jpg",
    name: "Extra Virgin Olive Oil",
    excerpt:
      "Al-Dhahab Al-Akhdar — green gold from ancient Levantine olive groves.",
  },
  {
    src: "/images/pomegranate-molasses.jpg",
    name: "Pomegranate Molasses",
    excerpt:
      "A rich, tangy syrup made by pressing fresh pomegranates into juice, then slowly reducing it to a thick, deeply flavored concentrate",
  },
  {
    src: "/images/marinated-olives.jpg",
    name: "Tomato Paste",
    excerpt:
      "Natural tomato paste from the mountains of Afrin — thick texture and rich flavor.",
  },
  {
    src: "/images/product-range.jpg",
    name: "Product Range",
    excerpt:
      "Za'atar, ground sumac, pomegranate molasses, and olive oil — the heart of Levantine cuisine.",
  },
  {
    src: "/images/stuffed-green-olives.jpg",
    name: "Freekeh",
    excerpt:
      "Traditional fire-roasted freekeh — rich, smoky flavor.",
  },
  {
    src: "/images/green-olives.jpg",
    name: "Green Olives",
    excerpt:
      "Fresh-picked from centuries-old olive trees at the Hanin Jibal Afrin stone press.",
  },
];

export default function Gallery() {
  return (
    <section className="flex-1 w-full max-w-6xl mx-auto px-6 pb-16">
      {/* Section title */}
      <div className="flex flex-col items-center mb-10">
        <h2
          className="text-gradient-title font-pinyon leading-tight"
          style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
        >
          Our Products
        </h2>
        <div className="w-48 h-px bg-gradient-to-r from-transparent via-gold to-transparent mt-3" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <GalleryCard key={product.src} {...product} />
        ))}
      </div>
    </section>
  );
}
