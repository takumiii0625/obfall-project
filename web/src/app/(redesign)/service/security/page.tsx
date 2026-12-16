import type { Metadata } from "next";
import Header from "@/components/redesign/Header";
import Footer from "@/components/redesign/Footer";
import PageHero from "@/components/redesign/PageHero";
import Breadcrumb from "@/components/redesign/Breadcrumb";
import LeadStatement from "@/components/redesign/LeadStatement";
import SectionTitle from "@/components/redesign/SectionTitle";
import BleedWord from "@/components/redesign/BleedWord";
import ValueCard, { type ValueCardItem } from "@/components/redesign/ValueCard";
import TextLink from "@/components/redesign/TextLink";
import CardLink from "@/components/redesign/CardLink";
import PlanCard, { type PlanCardItem } from "@/components/redesign/PlanCard";
import StepFlow, { type StepItem } from "@/components/redesign/StepFlow";
import ContactCta from "@/components/redesign/ContactCta";

export const metadata: Metadata = {
  title: "セキュリティ対策（脆弱性診断） | OBFall Inc.",
  description:
    "ホワイトハッカーが攻撃者の視点でWebサイト・システムを診断。小規模診断は20万円〜（税別）、お問い合わせから報告書まで約2週間。開発会社だから、見つかった後の改修まで相談できます。",
};

/** 文言は既存 (site)/service/security/_legacy/page.tsx の APPROACH / TARGETS / WHY_US */
const APPROACH: ValueCardItem[] = [
  {
    num: "01",
    kicker: "Integrity",
    title: "開発を知る診断チーム",
    desc: "私たちは自社でシステム開発も行うエンジニア集団です。実装の意図や設計思想を踏まえたうえで診断を行うため、「なぜその脆弱性が生まれたのか」「どう修正すべきか」まで踏み込んだ支援が可能です。",
  },
  {
    num: "02",
    kicker: "Tactics",
    title: "攻撃者の視点からの実践的アプローチ",
    desc: "ツール検査だけでなく、手動検証を中心とした実戦型診断を実施。入力値検証・認証認可・情報漏洩・セッション管理・設定不備など、実際の攻撃手法をシミュレーションし、ビジネスリスクを可視化します。",
  },
  {
    num: "03",
    kicker: "Integration",
    title: "開発と診断のワンストップ体制",
    desc: "開発フェーズからセキュリティを設計に組み込み、受託開発・SESチームと連携して脆弱性を未然に防止。診断結果は再発防止策や運用ガイドラインにまで落とし込みます。",
  },
  {
    num: "04",
    kicker: "Precision",
    title: "再現性と改善を重視したレポート",
    desc: "検出結果を「開発者が理解し、すぐ行動できる形」で提示。リスク説明と修正手順をセットで提供し、診断が\"一過性の報告\"で終わらないよう支援します。",
  },
];

/** 診断対象（2026-12 に診断資料 11p に合わせて更新。モバイルアプリとクラウド設定診断は資料に無いため外した。既存は Bootstrap Icons。アイコンフォントを読み込まないためインライン SVG に置き換え） */
const TARGETS = [
  { icon: "globe", label: "Webサイト（問い合わせフォームなど）" },
  { icon: "user", label: "会員サイト（ログイン・マイページ）" },
  { icon: "cart", label: "EC（カート・注文・決済）" },
  { icon: "calendar", label: "予約システム（申込・変更・キャンセル）" },
  { icon: "gear", label: "管理画面（権限・管理機能）" },
  { icon: "diagram", label: "API / SaaS（REST・GraphQLなど）" },
] as const;

const WHY_US: ValueCardItem[] = [
  {
    num: "01",
    kicker: "Integrate",
    title: "開発と診断を一社完結",
    desc: "開発と診断をOBFallがまとめてお引き受けします。窓口が1つなので、見つかった問題をすぐ開発者へ伝え、改修まで続けて進められます。",
  },
  {
    num: "02",
    kicker: "Validation",
    title: "実践経験に基づく検証",
    desc: "経験を積んだホワイトハッカー本人が診断します。脆弱性の発生要因をコード・構成レベルで分析し、修正コストを最小限に抑える提案を行います。",
  },
  {
    num: "03",
    kicker: "Partnership",
    title: "伴走型セキュリティ支援",
    desc: "診断後も改修支援・再診断・運用設計までサポート。「脆弱性をなくすこと」ではなく「安全に成長し続けること」を目指します。",
  },
  {
    num: "04",
    kicker: "Flexibility",
    title: "コストと柔軟性のバランス",
    desc: "大手セキュリティベンダーのような高額コストや硬直的な体制ではなく、「必要な範囲を、最適なコストで」診断する柔軟なプランをご提案します。中間コストを省き、開発者が直接対応することで、品質とスピードを両立させた現実的なセキュリティ対策を実現します。",
  },
];

/* ここから下の文言の出典: 「Webサイト・システム セキュリティ診断」2026年11月 */

const SELF_CHECKS = [
  "公開しているWebサイト・システムを把握している",
  "それぞれ誰が管理しているか分かる",
  "最後に脆弱性診断をした時期が分かる",
  "PHP・フレームワーク等が古くないか把握している",
  "個人情報・決済情報をどこで扱っているか分かる",
  "事故時に誰へ連絡し、何を止めるか決まっている",
];

const STEPS: StepItem[] = [
  { title: "お問い合わせ", desc: "何を診断すればいいか分からない段階でも、ご相談いただけます。" },
  { title: "問診票・テストアカウント", desc: "サービスの概要・機能・環境を伺い、実際の画面を確認します。" },
  { title: "URL一覧とお見積り", desc: "ホワイトハッカーが重要な機能を選び、診断するURLを一覧で提示します。ここまで無料です。" },
  { title: "診断実施", desc: "手動とツールを組み合わせ、攻撃者の視点で確認します。" },
  { title: "報告書", desc: "危険度、再現手順、対策案をまとめてお渡しします。" },
];

const REPORTS = [
  {
    who: "経営者の方へ",
    image: "/image/report_sample_1.jpg",
    alt: "報告書サンプル。総合評価とAからEの評価基準のページ",
    title: "「どれくらい危ないか」が分かる",
    items: ["A〜Eの総合評価とリスクレベル", "どこから対応するかの優先順位"],
  },
  {
    who: "開発者の方へ",
    image: "/image/report_sample_2.jpg",
    alt: "報告書サンプル。指摘事項の説明、確認手順、対策のページ",
    title: "「どこを、どう直すか」が分かる",
    items: ["そのまま確認できる再現手順", "何をどう直すかを明記した対策案", "問題箇所をURL単位で特定した対象リクエスト"],
  },
];

const PLANS: PlanCardItem[] = [
  { name: "無料簡易チェック", price: "0", unit: "円", note: "入口の確認", features: ["1機能を対象", "自動診断が中心", "本診断前の簡易確認"] },
  { name: "小規模診断", price: "20", unit: "万円〜", note: "最大10リクエスト", features: ["手動＋ツール", "報告書込み", "再診断は別途お見積り"] },
  { name: "標準診断", price: "60", unit: "万円〜", note: "30リクエスト程度", features: ["手動＋ツール", "報告書込み", "再診断1回込み"], recommended: true },
];

const OPTIONS = [
  { label: "診断結果レビュー会", price: "5万円〜", desc: "ホワイトハッカーが結果・優先順位・改修方針を直接説明します。" },
  { label: "改修対応", price: "別途お見積り", desc: "ご希望があれば、OBFallの開発チームがそのまま対応します。" },
  { label: "ネットワーク診断", price: "別途お見積り", desc: "ご要望に応じて対応します。事前にご相談ください。" },
  { label: "Web環境チェック", price: "0円", desc: "PHP・フレームワーク・ライブラリの既知の重大な脆弱性やサポート状況を確認します。" },
  { label: "アップデート・パッチ対応", price: "5万円〜", desc: "軽微な更新・パッチ適用を想定しています。互換性の確認やコード修正が必要な場合は、事前にお見積りします。" },
];

const CATEGORIES = [
  "SQLインジェクション",
  "クロスサイトスクリプティング",
  "認可制御の不備",
  "認証・セッション管理",
  "CSRF",
  "コマンドインジェクション",
  "ディレクトリトラバーサル",
  "オープンリダイレクト",
  "情報漏えい",
  "ファイルアップロード",
  "セキュリティ設定不備",
  "サービス運用妨害",
  "SSRF",
  "クリックジャッキング",
  "HSTS / HTTPヘッダ",
  "APIアクセス制御",
];

/** 診断担当者（診断資料 10p。匿名プロフィール） */
const ASSESSOR = [
  { label: "担当", value: "OBFall 外部役員／脆弱性診断担当" },
  { label: "経歴", value: "大手セキュリティ会社出身。大手インターネット企業向けのセキュリティ研修も担当" },
  { label: "実績", value: "3大メガバンクでの案件、大手ECカートSaaSの大規模案件など、100案件以上" },
  { label: "診断種別", value: "Webアプリケーション診断（REST API・GraphQL等のAPI診断を含む）" },
];

/**
 * セキュリティ対策 GET /service/security（リデザイン版。service/contract の構成を流用）
 * 2026-12: 名称を「脆弱性診断」から変更し、選び方・セルフチェック・流れ・報告書・料金を追加
 */
export default function ServiceSecurityPage() {
  const [a1, a2, a3, a4] = APPROACH;
  return (
    <>
      <Header />
      <main className="w-full bg-surface pt-20">
        <PageHero label="SERVICE / SECURITY" title="Security × Engineering" />

        <LeadStatement
          statement="安全は、後付けではなく、設計から。"
          bodyCard
          body={
            <p>
              私たちは、「開発を理解するセキュリティ専門チーム」として、
              <br className="hidden lg:inline" />
              Webアプリ・API・管理画面などの脆弱性診断を提供しています。
              <br className="hidden lg:inline" />
              開発現場の構造を理解したうえで&quot;攻撃者の視点&quot;からリスクを特定し、
              <br className="hidden lg:inline" />
              再現性のある改善提案を通じて、プロダクトを安全に前進させます。
            </p>
          }
        />

        {/* 2 つのメニューの選び方 */}
        <section className="relative w-full overflow-clip border-t border-surface-container-high bg-surface-container-lowest py-space-2xl lg:py-space-3xl">
          <div className="wrap relative z-10">
            <SectionTitle kicker="Menu" title="目的に合わせて選べる、2つの対策" className="mb-space-2xl" />
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-2">
              <article className="flex flex-col justify-between gap-space-lg border-t-2 border-primary-container bg-surface-container-low p-space-lg shadow-sm lg:p-space-xl">
                <div>
                  <p className="text-xs font-medium text-primary">まず、今の状態を確かめたい</p>
                  <h3 className="mt-space-xs font-serif-jp text-2xl font-bold text-on-surface">脆弱性診断</h3>
                  <p className="mt-space-md text-sm leading-relaxed text-on-surface-variant lg:text-base">
                    ホワイトハッカーが手動とツールで弱点を洗い出し、直し方まで報告します。はじめての診断や、公開前の確認に向いています。
                  </p>
                </div>
                <CardLink href="#price">料金を見る</CardLink>
              </article>
              <article className="flex flex-col justify-between gap-space-lg border-t-2 border-secondary bg-surface-container-low p-space-lg shadow-sm lg:p-space-xl">
                <div>
                  <p className="text-xs font-medium text-primary">更新が多く、確認を続けたい</p>
                  <h3 className="mt-space-xs font-serif-jp text-2xl font-bold text-on-surface">継続的ペネトレーションテスト</h3>
                  <p className="mt-space-md text-sm leading-relaxed text-on-surface-variant lg:text-base">
                    AIペネトレーションテスト「RidgeBot」で、実際に侵入できるかを年間を通じて何度でも確かめます。リリースの多いサービスに向いています。
                  </p>
                </div>
                <CardLink href="/service/security/pentest">詳しく見る</CardLink>
              </article>
            </div>
          </div>
        </section>

        {/* 大切にしていること */}
        <section className="relative w-full overflow-clip border-y border-surface-container-high bg-surface-container-low py-space-2xl lg:py-space-3xl">
          <BleedWord className="top-8 right-4 text-[110px] font-bold text-on-surface opacity-[0.035] lg:text-[160px]">APPROACH</BleedWord>
          <div className="wrap relative z-10">
            <SectionTitle kicker="Our Approach" title="脆弱性診断で大切にしていること" className="mb-space-2xl" />
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-12">
              <ValueCard {...a1} size="lg" className="border-t-2 border-primary-container bg-surface-container-lowest lg:col-span-7" />
              <ValueCard {...a2} className="border border-surface-container-high bg-surface-container-lowest/80 lg:col-span-5" />
              <ValueCard {...a3} className="border border-surface-container-high bg-surface-container-lowest/80 lg:col-span-5" />
              <ValueCard {...a4} size="lg" className="border-t-2 border-on-primary-container bg-surface-container-lowest lg:col-span-7" />
            </div>
          </div>
        </section>

        {/* 診断対象 */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-lowest py-space-2xl lg:py-space-3xl">
          <BleedWord className="top-6 left-6 text-[120px] font-bold text-on-surface opacity-[0.03] lg:text-[180px]">SCOPE</BleedWord>
          <div className="wrap relative z-10">
            <SectionTitle kicker="Scope" title="診断対象" className="mb-space-2xl" />
            <ul className="grid grid-cols-1 gap-space-md md:grid-cols-2 lg:grid-cols-3">
              {TARGETS.map((t) => (
                <li key={t.icon} className="flex items-center gap-space-md rounded-lg border border-surface-container-high bg-surface-container-low/60 px-space-md py-space-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-container-lowest text-primary shadow-sm">
                    <TargetIcon kind={t.icon} />
                  </span>
                  <span className="text-sm text-on-surface lg:text-base">{t.label}</span>
                </li>
              ))}
            </ul>

            {/* 無料のセルフチェック（外部サイト「サイト健康診断」） */}
            <div className="mt-space-xl flex flex-col gap-space-md rounded-lg border-t-2 border-primary-container bg-surface-container-low px-space-lg py-space-lg lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-latin text-xs tracking-[0.2em] text-primary uppercase">Free Check</p>
                <h3 className="mt-space-xs font-serif-jp text-lg text-on-surface lg:text-xl">Webサイト セキュリティ無料診断</h3>
                <p className="mt-space-sm text-sm leading-relaxed text-on-surface-variant">
                  URLを入力するだけで、HTTPS・SSL証明書・サーバーのバージョン露出・CMS・セキュリティヘッダなど全10項目を自動でチェックします。
                  <br className="hidden lg:inline" />
                  公開情報を1回取得するだけのパッシブ診断です（攻撃的なスキャンは行いません）。
                </p>
              </div>
              <TextLink href="https://hp-check.obfall-vulnerability-manager.com/" newTab className="shrink-0">
                無料で診断する
              </TextLink>
            </div>
          </div>
        </section>

        {/* セルフチェック */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-low py-space-2xl lg:py-space-3xl">
          <BleedWord className="top-8 right-4 text-[120px] font-bold text-on-surface opacity-[0.03] lg:text-[180px]">CHECK</BleedWord>
          <div className="wrap relative z-10">
            <SectionTitle kicker="Self Check" title="この6つに、答えられますか" className="mb-space-2xl" />
            <ol className="grid grid-cols-1 gap-space-md md:grid-cols-2">
              {SELF_CHECKS.map((c, i) => (
                <li key={c} className="flex items-center gap-space-md bg-surface-container-lowest px-space-lg py-space-md shadow-sm">
                  <span className="font-latin text-xl text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 text-sm text-on-surface lg:text-base">{c}</span>
                </li>
              ))}
            </ol>
            <p className="mt-space-lg text-sm leading-loose text-on-surface-variant lg:text-base">
              「分からない」が3つ以上あれば、一度確認することをおすすめします。「分からない」は、危険という意味ではありません。
            </p>
          </div>
        </section>

        {/* 流れ */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-lowest py-space-2xl lg:py-space-3xl">
          <BleedWord className="top-6 left-6 text-[120px] font-bold text-on-surface opacity-[0.03] lg:text-[180px]">FLOW</BleedWord>
          <div className="wrap relative z-10">
            <SectionTitle kicker="Flow" title="お問い合わせから報告書まで、約2週間" className="mb-space-2xl" />
            <StepFlow steps={STEPS} />
          </div>
        </section>

        {/* 報告書 */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-low py-space-2xl lg:py-space-3xl">
          <div className="wrap relative z-10">
            <SectionTitle kicker="Report" title="経営者にも、開発者にも伝わる報告書" className="mb-space-2xl" />
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-2">
              {REPORTS.map((r) => (
                <article key={r.who} className="border-l-2 border-primary-container bg-surface-container-lowest p-space-lg shadow-sm lg:p-space-xl">
                  <p className="text-xs font-medium text-primary">{r.who}</p>
                  <h3 className="mt-space-xs font-serif-jp text-xl font-bold text-on-surface">{r.title}</h3>
                  <ul className="mt-space-md list-disc space-y-space-xs pl-5 text-sm leading-relaxed text-on-surface-variant marker:text-primary-container lg:text-base">
                    {r.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <figure className="mt-space-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.image} alt={r.alt} width={1144} height={1440} loading="lazy" className="h-auto w-full border border-surface-container-high shadow-sm" />
                    <figcaption className="mt-space-sm text-xs text-on-surface-variant">報告書サンプル（一部）</figcaption>
                  </figure>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 料金 */}
        <section id="price" className="relative w-full scroll-mt-20 overflow-clip border-b border-surface-container-high bg-surface-container-lowest py-space-2xl lg:py-space-3xl">
          <BleedWord className="top-6 left-6 text-[120px] font-bold text-on-surface opacity-[0.03] lg:text-[180px]">PRICE</BleedWord>
          <div className="wrap relative z-10">
            <SectionTitle kicker="Price" title="脆弱性診断の料金" className="mb-space-lg" />
            <p className="mb-space-2xl text-sm leading-loose text-on-surface-variant lg:text-base">初期費用はかかりません。診断の品質は落とさず、対象の範囲で価格を調整します。</p>
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-3">
              {PLANS.map((p) => (
                <PlanCard key={p.name} {...p} />
              ))}
            </div>
            <h3 className="mt-space-2xl mb-space-md font-serif-jp text-xl font-bold text-on-surface">あわせて頼めること</h3>
            <dl className="border-t border-outline-variant/40">
              {OPTIONS.map((o) => (
                <div key={o.label} className="grid grid-cols-1 gap-space-xs border-b border-outline-variant/40 py-space-md md:grid-cols-12 md:gap-space-lg">
                  <dt className="text-sm font-medium text-on-surface md:col-span-3">{o.label}</dt>
                  <dd className="text-sm font-bold text-primary md:col-span-2">{o.price}</dd>
                  <dd className="text-sm leading-relaxed text-on-surface-variant md:col-span-7">{o.desc}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-space-md text-xs leading-relaxed text-on-surface-variant">
              ※料金はすべて税別です。具体的な料金とスケジュールは、対象のシステムと診断範囲を確認したうえでご提示します。
            </p>

            <details className="case-details group mt-space-xl border border-surface-container-high bg-surface-container-low">
              <summary className="cursor-pointer px-space-lg py-space-md text-sm font-medium text-primary">診断基準・診断方式・主な診断項目（技術担当の方へ）</summary>
              <div className="case-details__body space-y-space-md px-space-lg pb-space-lg text-sm leading-relaxed text-on-surface-variant">
                <p>
                  <strong className="text-on-surface">診断基準：</strong>OWASP Top 10、OWASP ASVS
                </p>
                <p>
                  <strong className="text-on-surface">診断方式：</strong>
                  Burp Suite Professionalによる自動診断の結果を手動で検証し、認可・業務ロジック・多段階フローはホワイトハッカーが手動で確認します。
                </p>
                <ul className="flex flex-wrap gap-space-sm">
                  {CATEGORIES.map((c) => (
                    <li key={c} className="rounded-full bg-surface-container-lowest px-3 py-1 text-xs text-on-surface">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </div>
        </section>

        {/* 選ばれる理由 */}
        <section className="relative w-full overflow-clip border-b border-surface-container-high bg-surface-container-low py-space-2xl lg:py-space-3xl">
          <BleedWord className="top-8 right-4 text-[120px] font-bold text-on-surface opacity-[0.03] lg:text-[180px]">WHY US</BleedWord>
          <div className="wrap relative z-10">
            <SectionTitle kicker="Why Us" title="選ばれる理由" className="mb-space-2xl" />
            <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-2">
              {WHY_US.map((v, i) => (
                <ValueCard
                  key={v.num}
                  {...v}
                  className={i % 3 === 0 ? "border-t-2 border-secondary bg-surface-container-lowest" : "border border-surface-container-high bg-surface-container-lowest"}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 診断担当者 */}
        <section className="relative w-full overflow-clip bg-surface-container-lowest py-space-2xl lg:py-space-3xl">
          <div className="wrap relative z-10">
            <SectionTitle kicker="Our Assessor" title="経験を積んだホワイトハッカー本人が診断します" className="mb-space-2xl" />
            <dl className="border-t border-outline-variant/40">
              {ASSESSOR.map((a) => (
                <div key={a.label} className="flex flex-col gap-space-xs border-b border-outline-variant/40 py-space-md md:flex-row md:gap-space-xl">
                  <dt className="text-sm font-medium text-on-surface md:w-40 md:shrink-0 lg:text-base">{a.label}</dt>
                  <dd className="text-sm leading-relaxed text-on-surface-variant md:flex-1 lg:text-base">{a.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-space-lg">
              <CardLink href="/achievements/security">診断の実績を見る</CardLink>
            </div>
          </div>
        </section>

        <ContactCta
          title="まずは、重要なところだけでも確認しませんか"
          desc="診断の範囲が決まっていなくても大丈夫です。お見積りの前に、ホワイトハッカーが無料で診断対象を整理します。"
          type="assessment"
          buttonLabel="診断を相談する"
        />

        <Breadcrumb items={[{ label: "サービス", href: "/service" }, { label: "セキュリティ対策" }]} />
      </main>
      <Footer />
    </>
  );
}

/** 診断対象のアイコン（線画の簡易 SVG。Bootstrap Icons の globe / person / cart / calendar / gear / diagram-3 に相当） */
function TargetIcon({ kind }: { kind: (typeof TARGETS)[number]["icon"] }) {
  const common = { className: "h-5 w-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (kind) {
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
        </svg>
      );
    case "cart":
      return (
        <svg {...common}>
          <path d="M2.5 4h2.6l2.4 11h10.2l2.1-8H6" />
          <circle cx="9" cy="19" r="1.4" />
          <circle cx="16.5" cy="19" r="1.4" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
          <path d="M3.5 10h17M8 2.8V7M16 2.8V7" />
        </svg>
      );
    case "diagram":
      return (
        <svg {...common}>
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <rect x="3" y="15" width="6" height="4" rx="1" />
          <rect x="15" y="15" width="6" height="4" rx="1" />
          <path d="M12 7v4M6 15v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case "gear":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
        </svg>
      );
  }
}
