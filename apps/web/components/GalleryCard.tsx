import Image from "next/image";

interface GalleryCardProps {
  src: string;
  name: string;
  excerpt: string;
  onClick?: () => void;
}

export default function GalleryCard({ src, name, excerpt, onClick }: GalleryCardProps) {
  return (
    <article
      onClick={onClick}
      className="group flex flex-col overflow-hidden rounded-sm border border-gold/25 bg-card-bg transition-all duration-300 hover:border-gold/70 hover:scale-[1.02] hover:shadow-lg hover:shadow-black/40 cursor-pointer"
    >
      <div className="relative aspect-[4/4] overflow-hidden">
        <Image
          src={src}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gradient overlay at bottom of image */}
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-card-bg to-transparent" />
      </div>
      <div className="flex flex-col gap-2 px-4 py-4">
        <h3 className="font-semibold text-gold tracking-wide">{name}</h3>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(180,131,43,0.65)" }}>
          {excerpt}
        </p>
      </div>
      {/* Bottom accent line */}
      <div className="mt-auto h-px mx-4 mb-4 bg-gradient-to-r from-transparent via-gold/30 to-transparent transition-all duration-300 group-hover:via-gold/60" />
    </article>
  );
}
