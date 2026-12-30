import { makeRandomStr } from "./random";

/** PW 再設定メールを同じ管理者へ続けて送らない間隔 */
export const RESET_MAIL_INTERVAL_MS = 5 * 60 * 1000;

/** 再設定トークン。列を増やさずに送信間隔を判定できるよう、先頭に発行時刻（ミリ秒）を付ける */
export function createResetToken(now = Date.now()): string {
  return `${now}-${makeRandomStr(48, 64)}`;
}

/** 直近の発行から間隔が空いていなければ true。時刻の無い旧形式のトークンは対象外 */
export function isResetTokenRecent(token: string | null, now = Date.now()): boolean {
  const issuedAt = Number(/^(\d{13})-/.exec(token ?? "")?.[1]);
  return Number.isFinite(issuedAt) && now - issuedAt < RESET_MAIL_INTERVAL_MS;
}
