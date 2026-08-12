import { NextResponse } from 'next/server';

export async function GET() {
  const delay = 0;
  console.log(`[${new Date().toISOString()}] Received request for /api/slow, delaying for ${delay}ms...`);

  // No artificial latency – respond immediately
  return NextResponse.json({
    success: true,
    message: 'Response provided without artificial delay.',
    latency: delay,
  });
}