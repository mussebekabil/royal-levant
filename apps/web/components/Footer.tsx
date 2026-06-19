export default function Footer() {
  const storeDomain = process.env.SHOPIFY_STORE_DOMAIN;
  const accountUrl = storeDomain ? `https://${storeDomain}/account` : null;

  return (
    <footer id="archive" className="py-24 px-6 md:px-10 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
        <div className="mb-4 md:mb-0 max-w-sm">
          <h2 className="font-display text-4xl mb-4 italic text-gold">Royal Levant</h2>
          <p className="text-xs text-foreground-soft leading-relaxed uppercase tracking-[0.18em]">
            Every product tells the story of a land rich in flavour and heritage.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-16 font-mono text-[10px] uppercase tracking-[0.2em]">
          <div className="space-y-4">
            <p className="text-gold">Pantry</p>
            <a href="/search/olive-oil" className="block hover:text-gold transition-colors">Olive Oil</a>
            <a href="/search/olives" className="block hover:text-gold transition-colors">Olives</a>
            <a href="/search/condiments-pastes" className="block hover:text-gold transition-colors">Condiments</a>
          </div>
          <div className="space-y-4">
            <p className="text-gold">Archive</p>
            <p>Journal</p>
            <p>Press</p>
            <p>Legal</p>
          </div>
          <div className="space-y-4">
            <p className="text-gold">Studio</p>
            <a href="tel:7147225930" className="block hover:text-gold transition-colors">714-722-5930</a>
            <a href="mailto:info@royallevant.com" className="block hover:text-gold transition-colors">info@royallevant.com</a>
            {accountUrl && (
              <a href={accountUrl} className="block hover:text-gold transition-colors">My Account</a>
            )}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-6 border-t border-border flex flex-col sm:flex-row justify-between text-[10px] uppercase tracking-[0.25em] text-foreground-soft gap-2">
        <span>© 2026 Royal Levant Ltd.</span>
        <span>Sourced in the Levant · Bottled with care</span>
      </div>
    </footer>
  );
}
