import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { cmsAuthHtml } from "@/lib/cms-auth";

export const runtime = "nodejs";

function fail(message: string) {
  return new NextResponse(
    cmsAuthHtml("error", { provider: "github", error: message }, "GitHub login failed. You can close this window."),
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    },
  );
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const provider = searchParams.get("provider");
  const siteId = searchParams.get("site_id");
  const scope = searchParams.get("scope") || "repo";
  const clientId = process.env.GITHUB_CLIENT_ID;

  const allowedSiteIds = [request.nextUrl.hostname, "demo.decapcms.org"];
  if (provider !== "github" || !siteId || !allowedSiteIds.includes(siteId)) {
    return fail("Invalid CMS authorization request.");
  }

  if (!clientId) {
    return fail("GITHUB_CLIENT_ID is not configured.");
  }

  const state = randomBytes(16).toString("hex");
  const redirectUri = `${request.nextUrl.origin}/callback`;

  const authUrl = new URL("https://github.com/login/oauth/authorize");
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("scope", scope);
  authUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authUrl);
  response.cookies.set("cms_oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/callback",
    maxAge: 600,
  });

  return response;
}
