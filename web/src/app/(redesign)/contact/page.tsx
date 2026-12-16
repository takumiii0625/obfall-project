import type { Metadata } from "next";
import Header from "@/components/redesign/Header";
import Footer from "@/components/redesign/Footer";
import PageHero from "@/components/redesign/PageHero";
import Breadcrumb from "@/components/redesign/Breadcrumb";
import { isContactType } from "@/lib/contact-schema";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact | OBFall Inc.",
};

/**
 * お問い合わせ 入力 GET /contact + 確認（リデザイン版。design/stitch/contact.html を参考）
 * Server Action は既存の (site)/contact/actions.ts をそのまま使う。
 * フッターは既存どおり問い合わせ系の画面では「お問い合わせはこちら」ボタンを出さない。
 * 各サービスページからは /contact?type=<種類> で来て、「ご相談の種類」が選ばれた状態になる（2026-12）。
 */
export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { type } = await searchParams;
  return (
    <>
      <Header />
      <main className="w-full bg-surface pt-20">
        <ContactForm
          initialType={isContactType(type) ? type : ""}
          heroInput={<PageHero title="Contact" />}
          breadcrumbInput={<Breadcrumb items={[{ label: "お問い合わせ" }]} />}
          heroConfirm={<PageHero label="CONTACT" title="Confirm" />}
          breadcrumbConfirm={<Breadcrumb items={[{ label: "お問い合わせ", href: "/contact" }, { label: "確認" }]} />}
          turnstileSiteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
        />
      </main>
      <Footer showContactButton={false} />
    </>
  );
}
