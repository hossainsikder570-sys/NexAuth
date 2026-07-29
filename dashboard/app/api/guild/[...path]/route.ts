import { NextRequest, NextResponse } from 'next/server';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

async function handleProxy(req: NextRequest, { params }: { params: { path?: string[] } }) {
  const pathArr = params.path || [];
  const targetPath = `/guild/${pathArr.join('/')}`;
  const search = req.nextUrl.search;
  const url = `${API_BASE}${targetPath}${search}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };

  const authHeader = req.headers.get('authorization');
  if (authHeader) headers['Authorization'] = authHeader;

  try {
    const body = req.method !== 'GET' && req.method !== 'HEAD' ? await req.text() : undefined;
    const res = await fetch(url, {
      method: req.method,
      headers,
      body: body || undefined
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Bot API unreachable' }, { status: 502 });
  }
}

export { handleProxy as GET, handleProxy as POST, handleProxy as PUT, handleProxy as DELETE };
