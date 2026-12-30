import { createHash, timingSafeEqual } from "node:crypto";

/**
 * 管理画面の「手前の鍵」（Basic 認証）。ログイン画面より前で、共通の ID・パスワードを求める。
 *
 * - 入口: proxy.ts が管理系の全パスと /api/auth/* で確認する
 * - 処理側: Server Action は公開ページ宛ての POST でも呼び出せるため、admin-gate-server.ts の
 *   requireAdminGate() と auth.ts の authorize() でも同じ確認をする（proxy だけに頼らない）
 *
 * ADMIN_GATE_USER / ADMIN_GATE_PASSWORD が未設定・短すぎる場合、本番ビルドでは管理画面を開けない（安全側に倒す）。
 * 開発サーバー（next dev）でだけ、未設定なら鍵なしで通す。
 */
export type GateResult = "ok" | "unauthorized" | "closed";

export const ADMIN_GATE_MIN_PASSWORD_LENGTH = 20;

const digest = (value: string) => createHash("sha256").update(value, "utf8").digest();
const safeEqual = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export function checkAdminGate(authorization: string | null | undefined): GateResult {
  const user = process.env.ADMIN_GATE_USER;
  const password = process.env.ADMIN_GATE_PASSWORD;

  if (!user && !password && process.env.NODE_ENV === "development") return "ok";
  // ID に ":" があると Basic 認証では区切りと見分けられない
  if (!user || user.includes(":") || !password || password.length < ADMIN_GATE_MIN_PASSWORD_LENGTH) return "closed";

  const encoded = /^Basic ([A-Za-z0-9+/=]+)$/i.exec(authorization ?? "")?.[1];
  if (!encoded) return "unauthorized";
  return safeEqual(Buffer.from(encoded, "base64").toString("utf8"), `${user}:${password}`) ? "ok" : "unauthorized";
}
