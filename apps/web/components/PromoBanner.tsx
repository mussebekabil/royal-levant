export default function PromoBanner() {
  return (
    <section
      aria-label="Promotion"
      className="w-full bg-foreground text-background text-center px-6 md:px-10 py-6 md:py-8 overflow-hidden"
    >
      <p className="font-mono text-xs md:text-sm uppercase tracking-[0.3em]">
        Black Friday &amp; Thanksgiving
      </p>
      <p className="animate-pulse-soft font-display italic text-5xl md:text-7xl py-2">
        <span className="animate-shimmer bg-linear-to-r from-gold-deep via-[#fff3c4] to-gold-deep bg-clip-text text-transparent">
          30% off on everything
        </span>
      </p>
      <p className="font-mono text-xs md:text-sm uppercase tracking-[0.3em]">
        November 23 – November 30
      </p>
    </section>
  );
}
