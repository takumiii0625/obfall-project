export type FaqItem = { q: string; a: string };

/** よくあるご質問。開閉はブラウザ標準の <details>（JS 不要） */
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-outline-variant/40">
      {items.map((f) => (
        <details key={f.q} className="case-details group border-b border-outline-variant/40">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-space-md py-space-lg [&::-webkit-details-marker]:hidden">
            <span className="flex min-w-0 gap-space-md">
              <span className="font-latin text-lg text-primary" aria-hidden="true">
                Q
              </span>
              <span className="min-w-0 font-serif-jp text-base font-bold text-on-surface lg:text-lg">{f.q}</span>
            </span>
            <svg className="mt-1 h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <p className="case-details__body pb-space-lg pl-[calc(1rem+0.9em)] text-sm leading-loose text-on-surface-variant lg:text-base">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
