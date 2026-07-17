import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * PKCE callback used by Supabase's *default* email templates (signup
 * confirmation and password recovery), which append `?code=...` to the
 * configured Site URL / redirectTo. We exchange that code for a session
 * cookie, then send the user on to the right place.
 *
 * We rely on the default templates (rather than custom `token_hash` links)
 * because custom email template content can't be pushed to a free-tier
 * hosted Supabase project without a custom SMTP provider.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL(next, origin));
    }
  }

  const errorUrl = new URL("/login", origin);
  errorUrl.searchParams.set(
    "error",
    "Your link is invalid or has expired. Please try again."
  );
  return NextResponse.redirect(errorUrl);
}
