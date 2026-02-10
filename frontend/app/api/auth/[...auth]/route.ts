import { NextRequest, NextResponse } from 'next/server';

// Proxy API routes to the FastAPI backend
export async function POST(request: NextRequest, { params }: { params: { auth: string[] } }) {
  const { auth } = params;
  const path = auth.join('/');
  
  try {
    // Forward the request to the FastAPI backend
    const backendUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/${path}`;
    
    const body = await request.json();
    
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...request.headers,
      },
      body: JSON.stringify(body),
    });
    
    const data = await response.json();
    
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Auth API proxy error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest, { params }: { params: { auth: string[] } }) {
  const { auth } = params;
  const path = auth.join('/');
  
  try {
    // Forward the request to the FastAPI backend
    const backendUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/${path}`;
    
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        ...request.headers,
      },
    });
    
    const data = await response.json();
    
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Auth API proxy error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}