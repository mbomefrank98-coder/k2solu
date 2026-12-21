import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST() {
  return NextResponse.json(
    { message: 'Payment processing is handled manually (Bitcoin only). Please contact info@k2solutionstore.com.' },
    { status: 410 }
  );
}
