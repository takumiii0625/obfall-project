import { CONTACT_TYPES, type ContactInput } from "@/lib/contact-schema";

/**
 * 問い合わせメール2通の本文・件名・ヘッダー（現行 App\Mail\ContactMail + resources/views/mails/*.blade.php の移植）。
 * どちらもテキストメール。React Email は使わない（docs/移行方針.md）。
 *
 * 現行との差分:
 *   - Blade の {{ }} はテキストメールでも HTML エスケープするため、本文に & < > " ' を含むと
 *     &amp; 等に化けていた。移行後はエスケープしない（確認事項として報告）。
 *   - 差出人・宛先アドレスは環境変数（CONTACT_MAIL_FROM / CONTACT_MAIL_TO）。現行は h.katono@obfall.co.jp 固定。
 */

export type MailMessage = {
  /** "表示名 <addr>" 形式 */
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  /** HTML 版（管理者向けメールのみ。問い合わせメールはテキストのみ） */
  html?: string;
};

/** 現行の送信元表示名（送信者向け） */
export const COMPANY_NAME = "OBFall株式会社";
/** 会社宛て通知の差出人表示名（2026-11-01 から固定） */
export const COMPANY_NOTICE_SENDER_NAME = "OBFall お問い合わせ";

/** メールヘッダーの表示名に使えない改行・山括弧・引用符を除く */
export function sanitizeDisplayName(name: string): string {
  return name.replace(/[\r\n<>"]/g, " ").replace(/\s+/g, " ").trim();
}

/** 件名などヘッダー1行に使う値から改行を除く（ヘッダーインジェクション対策） */
export function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function formatAddress(displayName: string, address: string): string {
  const name = sanitizeDisplayName(displayName);
  return name ? `${name} <${address}>` : address;
}

/** mails/contact.blade.php と mails/contact_to_company.blade.php で共通の明細ブロック */
function detailBlock(data: ContactInput): string {
  return [
    "=================",
    `ご相談の種類： ${data.type ? CONTACT_TYPES[data.type] : "未選択"}`,
    "",
    `お名前： ${data.name}`,
    "",
    `メールアドレス： ${data.email}`,
    "",
    `会社名： ${data.company}`,
    "",
    `電話番号： ${data.tel}`,
    "",
    `お問い合わせ内容： ${data.contents}`,
    "=================",
  ].join("\n");
}

/**
 * 送信者向け自動返信（mails.contact）
 * From: OBFall株式会社 <FROM> / To: 入力メール
 * 本文は 2026-11-01 の会社の要望で「お問い合わせありがとうございました。」のみに簡略化
 * （現行の入力内容の控えは載せない。宛名・返信不可の注意書き・署名は残す）
 */
export function buildContactMailToUser(data: ContactInput, fromAddress: string): MailMessage {
  const text = [
    `${data.name} 様`,
    "",
    "お問い合わせありがとうございました。",
    "",
    "※このメールへの返信にはお答えできませんので、あらかじめご了承ください。",
    "",
    COMPANY_NAME,
    "https://obfall.com",
  ].join("\n");

  return {
    from: formatAddress(COMPANY_NAME, fromAddress),
    to: data.email,
    subject: "【OBFall株式会社】お問い合わせありがとうございます",
    text,
  };
}

/**
 * 会社向け通知（mails.contact_to_company）
 * From: OBFall お問い合わせ <FROM> / Reply-To: <入力会社名> <入力メール> / To: CONTACT_MAIL_TO
 * ※ 現行は From の表示名に入力された会社名を使っていたが、表示名とアドレスの組織が食い違い、
 *   入力内容がそのまま差出人名になるため、2026-11-01 の指示で固定値に変更（会社名は件名に残る）
 */
export function buildContactMailToCompany(data: ContactInput, fromAddress: string, toAddress: string): MailMessage {
  return {
    from: formatAddress(COMPANY_NOTICE_SENDER_NAME, fromAddress),
    to: toAddress,
    replyTo: formatAddress(data.company, data.email),
    subject: sanitizeHeaderLine(`【${data.company}】新しいお問い合わせがありました`),
    text: detailBlock(data),
  };
}
