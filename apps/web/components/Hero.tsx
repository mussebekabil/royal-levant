import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] grid grid-cols-1 lg:grid-cols-2 items-stretch border-b border-border w-full">
      <div className="z-10 flex items-center px-6 md:px-12 py-20 lg:py-0 animate-reveal">
        <div className="max-w-xl">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold mb-6 block">
            ── Harvest 2026
          </span>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mb-10 text-balance uppercase text-gold">
            Authentic Flavours
            <br />
            <span className="italic font-normal lowercase pl-10 md:pl-16 text-foreground">of the</span>{" "}
            <span className="text-gold">Levant</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <Link
              href="#pantry"
              className="bg-foreground text-background px-10 py-4 text-[10px] uppercase tracking-[0.25em] font-medium hover:bg-gold hover:text-foreground transition-colors"
            >
              Shop the harvest
            </Link>
            <p className="text-sm max-w-xs text-foreground-soft italic font-display">
              Handcrafted with tradition, sourced from ancient olive groves and fertile valleys.
            </p>
          </div>
        </div>
      </div>
      <div className="relative lg:py-10 lg:pr-10 px-6 pb-12 lg:px-0">
        <div className="relative w-full h-[60vh] lg:h-full overflow-hidden">
          <Image
            src="/images/hero-lantern.jpg"
            alt="Bottle of Levantine extra virgin olive oil in an ancient olive grove at golden hour"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
