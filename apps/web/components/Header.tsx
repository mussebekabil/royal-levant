import CategoryNav from "@/components/CategoryNav";

export default function Header() {
  return (
    <header className="w-full bg-brand-green pt-6 pb-4">
      {/* Decorative top border */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent mb-1" />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-light/40 to-transparent mb-5" />

      {/* Brand row */}
      <div className="flex items-center justify-center px-8 md:px-16 max-w-6xl mx-auto relative">
        {/* Cart button — top-right */}
        <a
          href="/cart"
          aria-label="Shopping cart"
          className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-gold/70 hover:text-gold transition-colors"
        >
          <CartIcon />
          <span className="relative">
            <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-black text-[10px] font-bold leading-none">
              0
            </span>
          </span>
        </a>
          <div className="flex flex-col items-center gap-1 text-center">
            <h1
              className="text-gradient-title font-pinyon tracking-wide"
              style={{ fontSize: "clamp(2.8rem, 8vw, 6rem)", lineHeight: 1.3, padding: "0.5em 0.5em" }}
            >
              Royal Levant
            </h1>
            <p className="text-gold/70 text-xs md:text-sm tracking-[0.25em] uppercase mt-1">
              Authentic Levantine Flavours
            </p>
        </div>
      </div>

      {/* Contact row */}
      <div className="flex flex-wrap items-center justify-center gap-6 mt-4 px-4 text-sm text-gold/80">
        <a
          href="tel:7147225930"
          className="flex items-center gap-2 hover:text-gold transition-colors"
        >
          <PhoneIcon />
          714-722-5930
        </a>
        <span className="text-gold/30 hidden sm:inline">|</span>
        <a
          href="mailto:info@royallevant.com"
          className="flex items-center gap-2 hover:text-gold transition-colors"
        >
          <MailIcon />
          INFO@ROYALLEVANT.COM
        </a>
      </div>

      {/* Decorative bottom border */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-light/40 to-transparent mt-5 mb-1" />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <CategoryNav />
    </header>
  );
}

function CartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.34 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.24 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.03z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
