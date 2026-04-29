export default function Hero() {
  return (
    <section className="flex flex-col items-center text-center px-6 py-14">
      {/* Decorative ornament */}
      <div className="flex items-center gap-3 text-gold/50 mb-8 text-lg">
        <span>✦</span>
        <div className="w-20 h-px bg-gold/30" />
        <span className="text-gold text-2xl">❧</span>
        <div className="w-20 h-px bg-gold/30" />
        <span>✦</span>
      </div>

      <h2
        className="text-gradient-title font-pinyon leading-tight mb-4"
        style={{ padding: "0 1em", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
      >
        Authentic Flavours of the Levant
      </h2>

      <p className="text-gold/75 max-w-xl text-base md:text-lg leading-relaxed">
        Handcrafted with tradition, sourced from the ancient olive groves and
        fertile valleys of the Levant. Every product tells the story of a land
        rich in flavor and heritage.
      </p>

      {/* Bottom ornament */}
      <div className="flex items-center gap-3 text-gold/50 mt-8 text-lg">
        <span>✦</span>
        <div className="w-20 h-px bg-gold/30" />
        <span className="text-gold text-2xl">☙</span>
        <div className="w-20 h-px bg-gold/30" />
        <span>✦</span>
      </div>
    </section>
  );
}
