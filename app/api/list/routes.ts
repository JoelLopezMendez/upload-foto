import { NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const res = await cloudinary.search
      .expression('folder=uploads AND resource_type=image')
      .sort_by('created_at', 'desc')
      .max_results(100)
      .execute();

    const files = (res.resources || []).map((r: any) => ({
      public_id: r.public_id,
      secure_url: r.secure_url,
      format: r.format,
      bytes: r.bytes,
    }));

    return NextResponse.json({ ok: true, files });
  } catch {
    return NextResponse.json({ ok: false, error: 'Error listando' }, { status: 500 });
  }
}