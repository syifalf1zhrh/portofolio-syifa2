import { NextResponse, type NextRequest } from "next/server";
import { cmsAuthHtml } from "@/lib/cms-auth";

export const runtime = "nodejs";

function htmlResponse(html: string) {
  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const storedState = request.cookies.get("cms_oauth_state")?.value;
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;

  const fail = (message: string) => {
    const response = htmlResponse(
      cmsAuthHtml("error", { provider: "github", error: message }, "GitHub login failed. You can close this window."),
    );
    response.cookies.set("cms_oauth_state", "", { path: "/callback", maxAge: 0 });
    return response;
  };

  if (searchParams.get("error")) {
    return fail("GitHub authorization was denied or cancelled.");
  }

  if (!code || !state || !storedState || state !== storedState) {
    return fail("Invalid authorization state. Please try again.");
  }

  if (!clientId || !clientSecret) {
    return fail("CMS GitHub credentials are not configured.");
  }

  let tokenData: { access_token?: string; error_description?: string } = {};

  try {
    const response = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: `${request.nextUrl.origin}/callback`,
      }),
    });
    tokenData = (await response.json()) as typeof tokenData;
  } catch {
    return fail("Could not contact GitHub. Please try again.");
  }

  if (!tokenData.access_token) {
    return fail(tokenData.error_description || "GitHub did not return an access token.");
  }

  const response = htmlResponse(
    cmsAuthHtml(
      "success",
      { provider: "github", token: tokenData.access_token },
      "GitHub login successful. You can close this window.",
    ),
  );
  response.cookies.set("cms_oauth_state", "", { path: "/callback", maxAge: 0 });
  return response;
}
