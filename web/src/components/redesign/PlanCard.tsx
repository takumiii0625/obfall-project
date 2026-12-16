export type PlanCardItem = {
  name: string;
  /** 料金の数字部分（例: "20"）。数字で出さない場合は priceText を使う */
  price?: string;
  /** 数字の後ろに付ける単位（例: "万円〜"） */
  unit?: string;
  /** 数字の代わりに出す文（例: "お問い合わせください"） */
  priceText?: string;
  /** 料金の下の短い説明（例: "最大10リクエスト"） */
  note: string;
  features: string[];
  recommended?: boolean;
};

/**
 * 料金プランのカード（セキュリティ対策・継続的ペネトレーションテスト・YUEN で共用）。
 * おすすめのプランだけ上の線を太くし、右上の角にラベルを付ける（幅の狭い 4 列でも段がずれないよう、見出しとは別に置く）。
 */
export default function PlanCard({ name, price, unit, priceText, note, features, recommended = false }: PlanCardItem) {
  return (
    <article
      className={`relative flex h-full flex-col bg-surface-container-lowest p-space-lg shadow-sm lg:p-space-xl ${
        recommended ? "border-t-4 border-primary-container" : "border border-surface-container-high"
      }`}
    >
      <div className="flex min-h-7 flex-wrap items-center justify-between gap-space-sm">
        <h3 className="font-serif-jp text-lg font-bold text-on-surface">{name}</h3>
        {recommended ? <span className="absolute top-0 right-0 rounded-bl-lg bg-primary px-3 py-1 text-[11px] font-bold tracking-wider text-on-primary">おすすめ</span> : null}
      </div>
      <p className="mt-space-md flex min-h-12 items-baseline gap-1 text-primary">
        {price ? (
          <>
            <span className="font-latin text-5xl leading-none font-semibold">{price}</span>
            <span className="font-serif-jp text-lg font-bold">{unit}</span>
          </>
        ) : (
          <span className="font-serif-jp text-xl font-bold">{priceText}</span>
        )}
      </p>
      <p className="mt-space-sm border-b border-surface-container-high pb-space-md text-sm text-on-surface-variant">{note}</p>
      <ul className="mt-space-md space-y-space-sm">
        {features.map((f) => (
          <li key={f} className="flex gap-space-sm text-sm leading-relaxed text-on-surface">
            <svg className="mt-1 h-4 w-4 shrink-0 text-primary-container" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="min-w-0">{f}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
