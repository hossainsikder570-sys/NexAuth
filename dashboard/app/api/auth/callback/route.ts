import { NextRequest, NextResponse } from 'next/server';

function sanitizeError(err: string | null): string {
  if (!err) return 'no_code';
  return encodeURIComponent(err.replace(/[^a-zA-Z0-9_-]/g, ''));
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');
  const errorRaw = request.nextUrl.searchParams.get('error');
  const safeError = sanitizeError(errorRaw);

  if (errorRaw || !code) {
    return new Response(
      `<html><body><script>localStorage.removeItem('nexauth_token');window.location.href='/login?error=${safeError}';</script></body></html>`,
      { headers: { 'Content-Type': 'text/html' } }
    );
  }

  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  const redirectUri = process.env.NEXT_PUBLIC_REDIRECT_URI;

  if (!clientId || !clientSecret) {
    return new Response(
      `<html><body><script>localStorage.removeItem('nexauth_token');window.location.href='/login?error=config_error';</script></body></html>`,
      { headers: { 'Content-Type': 'text/html' } }
    );
  }

  try {
    const body = new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri!,
    });

    const tokenResponse = await fetch('https://discord.com/api/v10/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.access_token) {
      return new Response(
        `<html><body><script>localStorage.removeItem('nexauth_token');window.location.href='/login?error=token_exchange_failed';</script></body></html>`,
        { headers: { 'Content-Type': 'text/html' } }
      );
    }

    const safeToken = encodeURIComponent(tokenData.access_token);

    return new Response(
      `<html><body><script>localStorage.setItem('nexauth_token','${safeToken}');window.location.href='/servers';</script></body></html>`,
      { headers: { 'Content-Type': 'text/html' } }
    );
  } catch {
    return new Response(
      `<html><body><script>localStorage.removeItem('nexauth_token');window.location.href='/login?error=server_error';</script></body></html>`,
      { headers: { 'Content-Type': 'text/html' } }
    );
  }
}
