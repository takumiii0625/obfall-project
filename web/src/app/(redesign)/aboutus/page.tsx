import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/redesign/Header";
import Footer from "@/components/redesign/Footer";
import PageHero from "@/components/redesign/PageHero";
import Breadcrumb from "@/components/redesign/Breadcrumb";
import ArrowIcon from "@/components/redesign/ArrowIcon";

export const metadata: Metadata = {
  title: "About US | OBFall Inc.",
};

/**
 * Google マップの URL（現行 Blade のエンコード済み文字列）。
 * 現行はビル名が「汐染芝離宮」だったが、2026-10-02 の指示で「汐留芝離宮」に修正。
 */
const MAP_QUERY = encodeURIComponent("東京都港区海岸1-2-3 汐留芝離宮ビルディング");
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&hl=ja&z=16&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

/**
 * 会社概要 GET /aboutus（リデザイン版。design/stitch/aboutus.html を参考）
 * 文言は既存ページのもの。HTML の地図はプレースホルダーだが、既存の Google マップ埋め込みをそのまま使う。
 * 英字タイトルは既存の「About US」を踏襲（HTML は「About Us」。確認事項）。
 */
export default function AboutUsPage() {
  return (
    <>
      <Header />
      <main className="w-full bg-surface pt-20">
        <PageHero title="About US" />

        <div className="wrap pt-space-2xl pb-space-3xl">
          <div className="flex flex-col">
            <div className="mb-space-2xl flex items-center border-l-[3px] border-primary-container pl-space-md">
              <h2 className="font-serif-jp text-[22px] font-bold tracking-tight text-on-surface lg:text-[26px]">私たちOBFall株式会社について</h2>
            </div>

            <div className="mb-space-lg">
              <h3 className="inline-block border-b-2 border-primary-container pb-space-sm font-serif-jp text-lg font-bold tracking-tight text-on-surface">会社情報</h3>
            </div>

            <dl className="flex w-full flex-col border-t border-outline-variant/40">
              <Row label="会社名">OBFall株式会社</Row>
              <Row label="代表取締役">上遠野　博紀</Row>
              <Row label="所在地">
                <div className="flex flex-col gap-space-md">
                  <span className="leading-relaxed">
                    〒105-0022
                    <br />
                    東京都港区海岸1-2-3
                    <br />
                    汐留芝離宮ビルディング 21F
                  </span>
                  <div className="relative w-full overflow-clip rounded border border-outline-variant/40 bg-surface-container-low">
                    <div className="aspect-video w-full lg:aspect-[21/9]">
                      <iframe
                        src={MAP_EMBED_URL}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                        title="OBFall株式会社 所在地の地図"
                        className="h-full w-full"
                      ></iframe>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <a
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-tertiary"
                      target="_blank"
                      rel="noopener"
                      href={MAP_DIRECTIONS_URL}
                    >
                      <span>ルートを検索</span>
                      <ArrowIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </Row>
              <Row label="電話番号">
                <span className="font-latin text-[17px] tracking-wide">03-5403-5904</span>
              </Row>
              <Row label="設立">
                <span className="font-latin text-[17px]">2022</span>年<span className="font-latin text-[17px]">8</span>月
                <span className="font-latin text-[17px]">2</span>日
              </Row>
              <Row label="資本金">
                <span className="font-latin text-[17px]">1,000,000</span>円
              </Row>
              <Row label="事業内容">
                <ul className="space-y-space-xs leading-relaxed">
                  <li>自社開発事業</li>
                  <li>受託開発事業</li>
                  <li>業務システム構築（AWLL Studio 構築パートナー）</li>
                  <li>SES事業</li>
                  <li>セキュリティ対策（脆弱性診断・継続的ペネトレーションテスト）</li>
                </ul>
              </Row>
              <Row label="取引先銀行">みずほ銀行</Row>
            </dl>

            {/* 代表メッセージ（文言の出典: 会社紹介資料 2026年12月 6p） */}
            <section className="mt-space-3xl">
              <h3 className="inline-block border-b-2 border-primary-container pb-space-sm font-serif-jp text-lg font-bold tracking-tight text-on-surface">代表メッセージ</h3>
              <div className="mt-space-xl grid grid-cols-1 gap-space-xl lg:grid-cols-12 lg:gap-space-2xl">
                <p className="font-serif-jp text-[22px] leading-relaxed font-bold text-on-surface lg:col-span-5 lg:text-[28px]">
                  働くすべての人に、
                  <br />
                  自分の人生の主人公で
                  <br className="hidden lg:inline" />
                  あってほしい。
                </p>
                <div className="space-y-space-md text-sm leading-loose text-on-surface-variant lg:col-span-7 lg:text-base">
                  <p>
                    教育学部で教員を目指していましたが、社会を知らないまま教壇に立つことに怖さを感じました。プログラミング教育が必修化された年、技術を学んで学校現場に還元しようとエンジニアの道へ進みました。
                  </p>
                  <p>
                    給料日の2日後には貯金がゼロになる生活。自分の人生を後回しにして働く人の多さも知りました。だからこそ、働く人が自分の人生の主人公になれる社会をつくろうと、OBFallを創業しました。
                  </p>
                  <p className="font-medium text-on-surface">お客様にも、社員にも、不義理をしない。それが、私たちがいちばん大切にしている約束です。</p>
                  <div className="border-t border-outline-variant/40 pt-space-md">
                    <p className="text-sm text-on-surface">
                      代表取締役 <span className="ml-space-sm font-serif-jp text-lg font-bold">上遠野 博紀</span>
                    </p>
                    <p className="mt-space-sm text-sm leading-relaxed">
                      1997年生まれ、群馬県出身。大学は教育学部で、教員免許を保有。IT業界で開発エンジニアとして従事したのち、2022年にOBFall株式会社を創業。
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <Breadcrumb items={[{ label: "会社概要" }]} />
      </main>
      <Footer />
    </>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col border-b border-outline-variant/40 py-space-md md:flex-row md:gap-space-xl">
      <dt className="pb-space-xs text-sm font-medium text-on-surface md:w-40 md:shrink-0 md:pb-0">{label}</dt>
      <dd className="text-sm text-on-surface md:flex-1">{children}</dd>
    </div>
  );
}
