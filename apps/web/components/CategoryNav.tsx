import Link from "next/link";

const categories = [
  { label: "All Products", href: "/" },
  { label: "Olives", href: "/search/olives" },
  { label: "Olive Oil", href: "/search/olive-oil" },
  { label: "Condiments & Pastes", href: "/search/condiments-pastes" },
];

export default function CategoryNav() {
  return (
    <nav className="w-full bg-brand-green border-b border-gold/20">
      <ul className="flex items-center justify-center gap-1 flex-wrap px-4 py-2 max-w-6xl mx-auto">
        {categories.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="px-6 py-1.5 text-sm tracking-wide text-gold/70 hover:text-gold transition-colors rounded-sm hover:bg-gold/5"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
