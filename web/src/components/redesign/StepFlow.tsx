export type StepItem = {
  title: string;
  desc: string;
  /** 期間の目安（例: "約2週間"） */
  period?: string;
};

/** 列数は段数に合わせる（Tailwind が拾えるようクラス名をそのまま書く） */
const COLUMNS: Record<number, string> = { 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

/**
 * 導入・ご依頼の流れ。PC は横並び、狭い幅では縦に積む。
 */
export default function StepFlow({ steps }: { steps: StepItem[] }) {
  return (
    <ol className={`grid grid-cols-1 gap-space-lg ${COLUMNS[steps.length] ?? "lg:grid-cols-4"}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="relative border-t-2 border-primary-container/40 pt-space-md">
          <span className="absolute -top-[5px] left-0 h-2 w-2 rounded-full bg-primary-container" aria-hidden="true" />
          <p className="font-latin text-sm tracking-widest text-primary uppercase">Step {String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-space-xs font-serif-jp text-lg font-bold text-on-surface">{s.title}</h3>
          {s.period ? <p className="mt-space-xs text-xs font-medium text-secondary">{s.period}</p> : null}
          <p className="mt-space-sm text-sm leading-relaxed text-on-surface-variant">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}
