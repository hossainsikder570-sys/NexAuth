import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');
  const error = request.nextUrl.searchParams.get('error');

  if (error || !code) {
    return new Response(
      `<html><body><script>localStorage.removeItem('nexauth_token');window.location.href='/login?error=${error || 'no_code'}';</script></body></html>`,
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

    const tokenResponse = await fetch('https://discord.com/api/oauth2/token', {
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

    return new Response(
      `<html><body><script>localStorage.setItem('nexauth_token','${tokenData.access_token}');window.location.href='/servers';</script></body></html>`,
      { headers: { 'Content-Type': 'text/html' } }
    );
  } catch {
    return new Response(
      `<html><body><script>localStorage.removeItem('nexauth_token');window.location.href='/login?error=server_error';</script></body></html>`,
      { headers: { 'Content-Type': 'text/html' } }
    );
  }
}
