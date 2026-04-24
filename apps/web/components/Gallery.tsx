import GalleryCard from "./GalleryCard";

const products = [
  {
    src: "/images/black-olives.jpeg",
    name: "Black Olives 2KG",
    excerpt:
      "Black olives from the hills of Afrin, packed with rich, earthy flavor.",
  },
  {
    src: "/images/tomato-paste.jpg",
    name: "Tomato Paste 1KG",
    excerpt:
    "Natural tomato paste from the mountains of Afrin — thick texture and rich flavor.",
  },
  {
    src: "/images/pomegranate-molasses.jpg",
    name: "Pomegranate Molasses 750G",
    excerpt:
    "A rich, tangy syrup made by pressing fresh pomegranates into juice, then slowly reducing it to a thick, deeply flavored concentrate",
  },
  {
    src: "/images/extra-virgin-olive-oil.jpg",
    name: "Olive Oil 3L",
    excerpt:
    "Al-Dhahab Al-Akhdar — green gold from ancient Levantine olive groves.",
  },
  {
    src: "/images/freekeh.jpg",
    name: "Freekeh 900G",
    excerpt:
    "Traditional fire-roasted freekeh — rich, smoky flavor.",
  },
  {
    src: "/images/green-olives.jpg",
    name: "Green Olives",
    excerpt:
      "Fresh-picked from centuries-old olive trees at the Hanin Jibal Afrin stone press.",
  },
  {
    src: "/images/olive-oil-tins.jpg",
    name: "Olive Oil 5L",
    excerpt:
      "Olive oil from the ancient groves of Afrin, pressed with care to preserve its rich, fruity flavor and vibrant green color.",
  },
  {
    src: "/images/red-pepper-paste.jpg",
    name: "Red Pepper Paste 1KG",
    excerpt:
      "Sun-dried red peppers blended into a bold, aromatic paste. 100% natural.",
  }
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
