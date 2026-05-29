export default function Footer() {
  const storeDomain = process.env.SHOPIFY_STORE_DOMAIN;
  const accountUrl = storeDomain ? `https://${storeDomain}/account` : null;

  return (
    <footer className="w-full bg-card-bg border-t border-gold/20">
      {/* Decorative border */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col items-center gap-4 text-center">
        <span
          className="text-gradient-title font-pinyon"
          style={{ fontSize: "1.8rem" }}
        >
          Royal Levant
        </span>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gold/70">
          <a
            href="tel:7147225930"
            className="hover:text-gold transition-colors"
          >
            714-722-5930
          </a>
          <span className="text-gold/30">•</span>
          <a
            href="mailto:info@royallevant.com"
            className="hover:text-gold transition-colors"
          >
            info@royallevant.com
          </a>
          {accountUrl && (
            <>
              <span className="text-gold/30">•</span>
              <a
                href={accountUrl}
                className="hover:text-gold transition-colors"
              >
                My Account
              </a>
            </>
          )}
        </div>

        <p className="text-gold/40 text-xs tracking-widest uppercase">
          © {new Date().getFullYear()} Royal Levant. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
