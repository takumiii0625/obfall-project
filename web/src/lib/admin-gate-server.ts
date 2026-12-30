import "server-only";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { checkAdminGate } from "@/lib/admin-gate";

/** Server Action・ログイン後ページ用。手前の鍵を通っていないリクエストは 404 にする */
export async function requireAdminGate(): Promise<void> {
  if (checkAdminGate((await headers()).get("authorization")) !== "ok") notFound();
}
