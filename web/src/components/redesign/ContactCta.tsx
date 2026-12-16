import Link from "next/link";
import type { ContactType } from "@/lib/contact-schema";
import ArrowIcon from "./ArrowIcon";

type Props = {
  title: string;
  desc: string;
  /** お問い合わせフォームの「ご相談の種類」にあらかじめ選んでおく値 */
  type: ContactType;
  buttonLabel?: string;
};

/**
 * サービス詳細ページ末尾の相談への案内。フッターのボタンと同じく別タブで開く。
 */
export default function ContactCta({ title, desc, type, buttonLabel = "相談してみる" }: Props) {
  return (
    <section className="w-full bg-gradient-to-r from-on-background via-primary to-secondary py-space-2xl text-on-primary">
      <div className="wrap">
        <div className="flex flex-col gap-space-lg lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif-jp text-[22px] leading-snug font-bold lg:text-[28px]">{title}</h2>
            <p className="mt-space-sm text-sm leading-relaxed text-primary-fixed lg:text-base">{desc}</p>
          </div>
          <Link
            href={`/contact?type=${type}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center justify-center gap-space-sm rounded-full bg-surface-container-lowest px-space-xl py-space-md text-sm font-bold text-primary transition-colors hover:bg-primary-fixed"
          >
            <span>{buttonLabel}</span>
            <ArrowIcon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
