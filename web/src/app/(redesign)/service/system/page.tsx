import type { Metadata } from "next";
import Header from "@/components/redesign/Header";
import Footer from "@/components/redesign/Footer";
import PageHero from "@/components/redesign/PageHero";
import Breadcrumb from "@/components/redesign/Breadcrumb";
import LeadStatement from "@/components/redesign/LeadStatement";
import SectionTitle from "@/components/redesign/SectionTitle";
import BleedWord from "@/components/redesign/BleedWord";
import ValueCard, { type ValueCardItem } from "@/components/redesign/ValueCard";
import PlanCard, { type PlanCardItem } from "@/components/redesign/PlanCard";
import StepFlow, { type StepItem } from "@/components/redesign/StepFlow";
import FaqList, { type FaqItem } from "@/components/redesign/FaqList";
import ContactCta from "@/components/redesign/ContactCta";

export const metadata: Metadata = {
  title: "業務システム構築（AWLL Studio） | OBFall Inc.",
  description:
    "Excelや紙、担当者の頭の中にある情報を、業務の形のままシステムに。OBFallはAWLL Studioの構築パートナーとして、ヒアリングから構築・定着まで伴走します。",
};

/** 文言の出典: サービス資料「AWLL Studioで進める業務効率化（OBFall）」2026年12月 */
const PROBLEMS = [
  { title: "Excel・スプレッドシートが乱立", desc: "同じような管理表が部署ごとに増え、最新版がどれか分からない。" },
  { title: "やり方が人ごとに違う", desc: "雛型もルールも人それぞれ。担当者が抜けると、誰も触れなくなる。" },
  { title: "二重入力と手作業が多い", desc: "業務ごとにシステムが違い、同じ数字を何度も入力し直している。" },
  { title: "結局「運用でカバー」", desc: "システムで足りない所を手作業とメモで補い、全体が見えない。" },
];

const LAYERS = ["顧客", "案件", "契約", "タスク", "請求"];
/** 1 段ごとの字下げ（Tailwind が拾えるようクラス名をそのまま書く） */
const INDENTS = ["ml-0", "ml-4 sm:ml-6", "ml-8 sm:ml-12", "ml-12 sm:ml-18", "ml-16 sm:ml-24"];

const FEATURES: ValueCardItem[] = [
  {
    num: "01",
    kicker: "Structure",
    title: "業務の意味を、そのまま持てる",
    desc: "5階層以上に対応した階層データベース。顧客・案件・契約・請求のつながりを、そのままデータにします。",
  },
  {
    num: "02",
    kicker: "Speed",
    title: "最短1ヶ月で運用開始",
    desc: "AIとの対話で、要件定義と実装を同時に進めます。実際の画面で確かめながら作るので、「作ったら違った」が起きにくくなります。",
  },
  {
    num: "03",
    kicker: "Evolve",
    title: "運用しながら、進化する",
    desc: "特許技術（特許第5901483号）により、運用を始めた後もデータ構造を追加・変更できます。",
  },
];

const ROLES: ValueCardItem[] = [
  {
    num: "01",
    kicker: "Listen",
    title: "業務を聞き取り、構造にする",
    desc: "現場へのヒアリングで業務のつながりと例外を洗い出し、データの持ち方を設計します。",
  },
  {
    num: "02",
    kicker: "Build",
    title: "画面を確かめながら、一緒に組む",
    desc: "実際の画面を見ながら構築します。現場が使い慣れた入力の形を残します。",
  },
  {
    num: "03",
    kicker: "Connect",
    title: "今ある仕組みとつなぐ",
    desc: "開発会社として、会計・給与などの既存システムとのCSV・API連携まで対応します。",
  },
  {
    num: "04",
    kicker: "Grow",
    title: "定着と拡張まで伴走する",
    desc: "使い始めてからの改善、他部署への展開まで支援します。ホワイトハッカーが在籍し、セキュリティも確認します。",
  },
];

const CHANGES = [
  { who: "現場", before: "同じ情報を、業務ごとに何度も入力している", after: "1回入力すれば、ほかの業務にもそのまま反映される" },
  { who: "管理", before: "集計と確認に手作業がかかり、担当者が抜けると止まる", after: "状況がリアルタイムに見え、誰が何をしたかも残る" },
  { who: "経営", before: "数字がそろうまで、判断を待つしかない", after: "「なぜその数字か」まで含めて、AIに聞いて確かめられる" },
];

const USES = [
  { title: "顧客・案件管理", desc: "顧客・商談・議事録・タスクを、案件ごとにつなげて管理。" },
  { title: "受発注・請求・入金", desc: "受注から請求書の発行、入金の消し込みまでを一続きに。" },
  { title: "勤怠・残業・申請", desc: "打刻データと申請を突き合わせて、集計を自動に。" },
  { title: "稟議・経費精算", desc: "申請から承認まで、誰がいつ判断したかを残して。" },
  { title: "在庫・人材管理", desc: "拠点や担当ごとにバラバラな台帳を、1つの基盤に。" },
  { title: "拠点別の収支・ダッシュボード", desc: "入力したデータから、経営が見たい数字をその場で。" },
];

const STEPS: StepItem[] = [
  { title: "ヒアリング", period: "約2週間", desc: "業務の課題とつながりを伺い、データ構造を設計します。" },
  { title: "構築・設置", period: "約2週間", desc: "実際に使える画面を用意し、現場で利用を始めます。" },
  { title: "定着・拡張", period: "使い始めてから", desc: "利用状況を見ながら、必要な機能を足していきます。" },
  { title: "全社展開", period: "必要に応じて", desc: "他部署・拠点に広げ、既存のシステムやデータとつなぎます。" },
];

/** AWLL Studio の料金（サービス資料 2026年12月 9p）。公開前に AWLL 社の掲載許可と、税別・税込の確認が必要 */
const PLANS: PlanCardItem[] = [
  { name: "エントリー", price: "5", unit: "万円/月", note: "ユーザー目安 1〜5名", features: ["画面・DB 各5", "ストレージ 5GB", "AIトークン 500万/月", "メールサポート"] },
  { name: "ライト", price: "15", unit: "万円/月", note: "ユーザー目安 6〜15名", features: ["画面・DB 各15", "ストレージ 10GB", "AIトークン 1,000万/月", "定例MTG＋メールサポート"] },
  { name: "スタンダード", price: "30", unit: "万円/月", note: "ユーザー目安 16〜100名", features: ["画面・DB 各100", "ストレージ 20GB", "AIトークン 2,000万/月", "定例MTG＋メールサポート"], recommended: true },
  { name: "エンタープライズ", priceText: "お見積り", note: "ユーザー目安 101名〜", features: ["画面・DBは都度お見積り", "ストレージ・AIトークンもご相談", "専任サポート"] },
];

const COSTS = [
  { label: "初期構築（OBFall）", value: "業務の範囲に合わせてお見積りします。" },
  { label: "保守（OBFall） 月7万円", value: "チャットでのお問い合わせに対応します。" },
  { label: "保守（OBFall） 月10万円", value: "上記に加えて、新しい画面のご相談と月1回のMTGを行います。" },
];

const FAQS: FaqItem[] = [
  { q: "今あるExcelのデータは移せますか？", a: "はい。CSVで取り込み、業務のつながりに合わせて整理します。" },
  { q: "会計や給与のシステムは、そのまま使えますか？", a: "残したまま、CSV・APIでつなげられます。連携の作り込みはOBFallが対応します。" },
  { q: "IT担当者がいなくても使えますか？", a: "構築はOBFallが行います。使い始めてからの変更も、画面のフォーム操作で行えます。" },
  { q: "まず小さく試したいのですが。", a: "1業務・1部署から始められます。30日間の無料お試しもあります。" },
  { q: "セキュリティは大丈夫ですか？", a: "テナント間のデータは完全に分離され、権限管理に対応しています。国内データセンターで運用しています。" },
  { q: "アカウントごとに料金はかかりますか？", a: "かかりません。プランごとにユーザー数の目安があります。" },
];

/**
 * 業務システム構築 GET /service/system（AWLL Studio の構築パートナー。2026-12 追加）
 */
export default function ServiceSystemPage() {
  const [r1, r2, r3, r4] = ROLES;
  return (
    <>
      <Header />
      <main className="w-full bg-surface pt-20">
        <PageHero label="SERVICE / BUSINESS SYSTEM" title="IT × Platform" />

        <LeadStatement
          statement="業務の形のまま、システムに。"
          bodyCard
          body={
            <p>
              Excelと頭の中の情報を、会社の資産に。OBFallは、特許技術の業務プラットフォーム「AWLL Studio」の構築パートナーとして、現場の業務の形を崩さず、つながりを保ったままシステムにします。
            </p>
          }
        />

        {/* よくある困りごと */}
        <section className="relative w-full overflow-clip border-y border-surface-container-high bg-surface-container-low py-space-2xl lg:py-space-3xl">
          <BleedWord className="top-8 right-4 text-[110px] font-bold text-on-surface opacity-[0.035] lg:text-[160px]">ISSUES</BleedWord>
          <div className="wrap relative z-10">
            <SectionTitle kicker="Issues" title="こんなこと、ありませんか" className="mb-space-2xl" />
            <ul className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
              {PROBLEMS.map((p) => (
                <li key={p.title} className="border-l-2 border-primary-container bg-surface-container-lowest p-space-lg shadow-sm">
                  <h3 className="font-serif-jp text-lg font-bold text-on-surface">{p.title}</h3>
                  <p className="mt-space-sm text-sm leading-relaxed text-on-surface-variant lg:text-base">{p.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 原因 */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-lowest py-space-2xl lg:py-space-3xl">
          <div className="wrap relative z-10">
            <SectionTitle kicker="Cause" title="原因は、業務をシステムの型に合わせていること" className="mb-space-2xl" />
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-2">
              <div className="border border-surface-container-high bg-surface-container-low p-space-lg lg:p-space-xl">
                <p className="text-xs font-medium text-outline">従来のシステム</p>
                <h3 className="mt-space-xs font-serif-jp text-xl font-bold text-on-surface">2階層で、つながりが途切れる</h3>
                <ul className="mt-space-lg space-y-space-sm text-sm">
                  {LAYERS.slice(0, 2).map((l, i) => (
                    <li key={l} className={`max-w-60 rounded bg-surface-container-lowest px-space-md py-space-sm text-on-surface shadow-sm ${INDENTS[i]}`}>
                      {l}
                    </li>
                  ))}
                  <li className={`rounded border border-dashed border-outline px-space-md py-space-sm text-on-surface-variant ${INDENTS[2]}`}>契約・タスク・請求は、Excelとチャットで別管理</li>
                </ul>
              </div>
              <div className="border-t-2 border-primary-container bg-surface-container p-space-lg lg:p-space-xl">
                <p className="text-xs font-medium text-primary">AWLL Studio</p>
                <h3 className="mt-space-xs font-serif-jp text-xl font-bold text-on-surface">5階層以上を、そのまま1つに</h3>
                <ul className="mt-space-lg space-y-space-sm text-sm">
                  {LAYERS.map((l, i) => (
                    <li key={l} className={`max-w-60 rounded bg-primary px-space-md py-space-sm font-medium text-on-primary shadow-sm ${INDENTS[i]}`}>
                      {l}
                    </li>
                  ))}
                </ul>
                <p className="mt-space-lg text-sm leading-relaxed text-on-surface-variant">「誰の契約か」「どの条件の入金か」まで、業務の意味でデータがつながります。</p>
              </div>
            </div>
          </div>
        </section>

        {/* AWLL Studio とは */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-low py-space-2xl lg:py-space-3xl">
          <BleedWord className="top-6 left-6 text-[110px] font-bold text-on-surface opacity-[0.03] lg:text-[160px]">PLATFORM</BleedWord>
          <div className="wrap relative z-10">
            <SectionTitle kicker="AWLL Studio" title="AWLL Studioとは" className="mb-space-lg" />
            <p className="mb-space-2xl max-w-3xl text-sm leading-loose text-on-surface-variant lg:text-base">
              株式会社AWLLの特許技術を用いた業務プラットフォームです。話すだけで業務の構造をデータベースにでき、顧客管理から経費精算までを1つの基盤にまとめます。
            </p>
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-3">
              {FEATURES.map((f) => (
                <ValueCard key={f.num} {...f} className="border-t-2 border-primary-container bg-surface-container-lowest" />
              ))}
            </div>
            <p className="mt-space-lg bg-on-background px-space-lg py-space-md text-sm leading-relaxed text-on-primary lg:text-base">
              たまったデータはAIで活用できます。「今週の営業状況は？」と聞くと、整理されたデータをもとにAIが答えます。
            </p>
          </div>
        </section>

        {/* OBFall の役割 */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-lowest py-space-2xl lg:py-space-3xl">
          <div className="wrap relative z-10">
            <SectionTitle kicker="Our Role" title="構築パートナーとしてのOBFallの役割" className="mb-space-2xl" />
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-2">
              <ValueCard {...r1} className="border-t-2 border-secondary bg-surface-container-low" />
              <ValueCard {...r2} className="border border-surface-container-high bg-surface-container-lowest" />
              <ValueCard {...r3} className="border border-surface-container-high bg-surface-container-lowest" />
              <ValueCard {...r4} className="border-t-2 border-secondary bg-surface-container-low" />
            </div>
          </div>
        </section>

        {/* 導入で変わること */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-low py-space-2xl lg:py-space-3xl">
          <div className="wrap relative z-10">
            <SectionTitle kicker="Before / After" title="現場・管理・経営が、同じデータを見られる" className="mb-space-2xl" />
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-3">
              {CHANGES.map((c) => (
                <article key={c.who} className="flex flex-col bg-surface-container-lowest p-space-lg shadow-sm lg:p-space-xl">
                  <h3 className="font-serif-jp text-xl font-bold text-on-surface">{c.who}</h3>
                  <p className="mt-space-md text-xs font-medium text-outline">いま</p>
                  <p className="mt-space-xs text-sm leading-relaxed text-on-surface-variant">{c.before}</p>
                  <p className="mt-space-lg border-t border-surface-container-high pt-space-md text-xs font-medium text-primary">これから</p>
                  <p className="mt-space-xs font-serif-jp text-base leading-relaxed font-bold text-on-surface">{c.after}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 向いている業務 */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-lowest py-space-2xl lg:py-space-3xl">
          <div className="wrap relative z-10">
            <SectionTitle kicker="Use Cases" title="紙・Excel・メールで回している業務に" className="mb-space-lg" />
            <p className="mb-space-2xl text-sm leading-loose text-on-surface-variant lg:text-base">1業務・1部署から始めて、つながる業務を少しずつ足していけます。</p>
            <ul className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-3">
              {USES.map((u) => (
                <li key={u.title} className="rounded-lg border border-surface-container-high bg-surface-container-low/60 p-space-lg">
                  <h3 className="font-serif-jp text-base font-bold text-on-surface lg:text-lg">{u.title}</h3>
                  <p className="mt-space-sm text-sm leading-relaxed text-on-surface-variant">{u.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 進め方 */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-low py-space-2xl lg:py-space-3xl">
          <BleedWord className="top-8 right-4 text-[120px] font-bold text-on-surface opacity-[0.03] lg:text-[180px]">FLOW</BleedWord>
          <div className="wrap relative z-10">
            <SectionTitle kicker="Flow" title="最短1ヶ月で、使い始められます" className="mb-space-2xl" />
            <StepFlow steps={STEPS} />
          </div>
        </section>

        {/* 料金 */}
        <section id="price" className="relative w-full scroll-mt-20 overflow-clip border-b border-surface-container-high bg-surface-container-lowest py-space-2xl lg:py-space-3xl">
          <div className="wrap relative z-10">
            <SectionTitle kicker="Price" title="料金" className="mb-space-2xl" />
            <h3 className="mb-space-md font-serif-jp text-xl font-bold text-on-surface">AWLL Studioの利用料</h3>
            <div className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-4">
              {PLANS.map((p) => (
                <PlanCard key={p.name} {...p} />
              ))}
            </div>
            <p className="mt-space-md text-xs leading-relaxed text-on-surface-variant">
              ※1年契約・自動更新です。アカウントごとの料金はかかりません。画面数・DB数・ストレージは追加枠で増やせます。
            </p>
            <h3 className="mt-space-2xl mb-space-md font-serif-jp text-xl font-bold text-on-surface">構築と保守の費用</h3>
            <dl className="border-t border-outline-variant/40">
              {COSTS.map((c) => (
                <div key={c.label} className="flex flex-col gap-space-xs border-b border-outline-variant/40 py-space-md md:flex-row md:gap-space-xl">
                  <dt className="text-sm font-medium text-on-surface md:w-52 md:shrink-0 lg:text-base">{c.label}</dt>
                  <dd className="text-sm leading-relaxed text-on-surface-variant md:flex-1 lg:text-base">{c.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-space-2xl flex flex-col gap-space-md border-t-2 border-primary-container bg-surface-container-low p-space-lg lg:flex-row lg:items-center lg:gap-space-2xl lg:p-space-xl">
              <p className="shrink-0 text-primary">
                <span className="block text-sm font-medium">AWLL Studio 無料お試し</span>
                <span className="font-latin text-4xl font-semibold">30</span>
                <span className="font-serif-jp text-lg font-bold">日間 </span>
                <span className="font-latin text-4xl font-semibold">0</span>
                <span className="font-serif-jp text-lg font-bold">円</span>
              </p>
              <p className="text-sm leading-relaxed text-on-surface-variant lg:text-base">
                実際の画面で使い勝手を確かめられます（画面5・データベース5まで）。終了から90日以内のご契約で、作ったデータを引き継げます。
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative w-full overflow-clip bg-surface py-space-2xl lg:py-space-3xl">
          <div className="wrap relative z-10">
            <SectionTitle kicker="FAQ" title="よくあるご質問" className="mb-space-2xl" />
            <FaqList items={FAQS} />
          </div>
        </section>

        <ContactCta
          title="まず1つの業務から、試してみませんか"
          desc="業務の棚卸し相談は無料です。いま紙・Excel・メールで回している業務を伺い、どこからシステムにすると効果が大きいかをご提案します。"
          type="system"
          buttonLabel="無料で相談する"
        />

        <Breadcrumb items={[{ label: "サービス", href: "/service" }, { label: "業務システム構築" }]} />
      </main>
      <Footer />
    </>
  );
}
