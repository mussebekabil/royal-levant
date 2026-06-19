import Link from "next/link";

const categories = [
  { label: "All Products", href: "/?showAll=1#pantry" },
  { label: "Olives", href: "/search/olives" },
  { label: "Olive Oil", href: "/search/olive-oil" },
  { label: "Condiments & Pastes", href: "/search/condiments-pastes" },
];

export default function CategoryNav() {
  return (
    <nav className="w-full border-t border-border">
      <ul className="flex items-center justify-center gap-1 flex-wrap px-4 py-2 max-w-6xl mx-auto">
        {categories.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-foreground-soft hover:text-gold transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
