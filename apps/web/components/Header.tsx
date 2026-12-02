import Link from "next/link";
import CartButton from "@/components/CartButton";
import CategoryNav from "@/components/CategoryNav";
import PromoBanner from "@/components/PromoBanner";

export default function Header() {
  return (
    <>
    <header className="sticky top-0 z-40 w-full bg-background/85 backdrop-blur-md border-b border-border">
      <div className="px-6 md:px-10 py-4 flex justify-between items-center relative">
        <div className="flex gap-6 md:gap-8 items-center text-[10px] font-medium uppercase tracking-[0.22em]">
          <a href="/#pantry" className="hover:text-gold transition-colors hidden sm:inline">
            Pantry
          </a>
          <a href="/#provenance" className="hover:text-gold transition-colors hidden sm:inline">
            Provenance
          </a>
        </div>
        <Link
          href="/"
          className="font-display text-xl md:text-2xl tracking-tight absolute left-1/2 -translate-x-1/2 italic text-gold whitespace-nowrap"
        >
          Royal Levant
        </Link>
        <CartButton />
      </div>
      <CategoryNav />
    </header>
    {/* <PromoBanner /> */}
    </>
  );
}
