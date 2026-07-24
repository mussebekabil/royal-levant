'use client';

import { useState } from 'react';

type Section = { label: string; body: string | null };

export default function ProvenanceAccordion({ sections }: { sections: Section[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="mt-16 pt-12 border-t border-background/10">
      {sections.map(({ label, body }) => (
        <div key={label} className="border-b border-background/5">
          <button
            onClick={() => setOpen(open === label ? null : label)}
            className="w-full flex justify-between items-center py-4 hover:text-gold transition-colors"
          >
            <span className="text-xs uppercase tracking-[0.2em]">{label}</span>
            <span className="font-mono text-base text-gold">{open === label ? '−' : '+'}</span>
          </button>
          {open === label && body && (
            <p className="pb-6 text-sm text-background/60 leading-relaxed max-w-md">{body}</p>
          )}
        </div>
      ))}
    </div>
  );
}
