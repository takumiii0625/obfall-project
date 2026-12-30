import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import { checkAdminGate } from "@/lib/admin-gate";
import { findActiveAdminByEmail, findInitialAdminByEmail, reserveLoginAttempt, resetLoginFailures } from "@/lib/admins";
import { verifyPassword } from "@/lib/password";

/** ログイン失敗の種類（現行 loginExecute の各分岐に対応。メッセージは actions.ts 側で付ける） */
export type LoginFailureCode = "locked" | "failed";

class LoginFailure extends CredentialsSignin {
  constructor(code: LoginFailureCode) {
    super();
    this.code = code;
  }
}

/**
 * Auth.js（Credentials）。認証ロジックは現行 OfficeAuthController@loginExecute を移植:
 *
 * 1. 手前の鍵（Basic 認証）を通っていなければ失敗
 * 2. 初期管理者（activated_at NULL）→ 有効中の管理者 の順にメールで検索
 * 3. 試行の枠を確保（失敗回数を先に +1。6回でロック、1時間後に解除）。ロック中なら「locked」
 * 4. パスワード一致 → 失敗回数をリセットしてログイン。初期管理者は needsInit 付き（proxy が /init/input へ誘導）
 * 5. 不一致 →「failed」
 *
 * ※ 現行との差分: 失敗回数を照合前に数える（同時送信でロックをすり抜けるのを防ぐ）。初期管理者にもロックを適用する
 * ※ 5秒間の再試行ブロック（現行はセッション）は Cookie で actions.ts 側が行う
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials, request) {
        if (checkAdminGate(request.headers.get("authorization")) !== "ok") throw new LoginFailure("failed");

        const email = typeof credentials?.email === "string" ? credentials.email.trim() : "";
        const password = typeof credentials?.password === "string" ? credentials.password : "";
        if (!email || !password) throw new LoginFailure("failed");

        const candidates = [
          { admin: await findInitialAdminByEmail(email), needsInit: true },
          { admin: await findActiveAdminByEmail(email), needsInit: false },
        ];
        for (const { admin, needsInit } of candidates) {
          if (!admin) continue;
          if (!(await reserveLoginAttempt(admin.id))) throw new LoginFailure("locked");
          if (await verifyPassword(password, admin.password)) {
            await resetLoginFailures(admin.id);
            return { id: String(admin.id), email: admin.email, name: admin.name, needsInit };
          }
        }
        throw new LoginFailure("failed");
      },
    }),
  ],
});
