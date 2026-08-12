import { NextResponse } from 'next/server';

export async function GET() {
  const delay = 0;
  console.log(`[${new Date().toISOString()}] Received request for /api/slow, no artificial delay applied.`);

  await new Promise((resolve) => setTimeout(resolve, delay));

  return NextResponse.json({
    success: true,
    message: 'This data was delayed due to high latency implementation.',
    latency: delay,
  });
}