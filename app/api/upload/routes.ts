import { NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary';
import { Readable } from 'stream';

export const runtime = 'nodejs';

function bufferToStream(buffer: Buffer) {
  const readable = new Readable();
  readable.push(buffer);
  readable.push(null);
  return readable;
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const files = formData.getAll('photos') as File[];
    if (!files.length) {
      return NextResponse.json({ ok: false, error: 'No hay archivos' }, { status: 400 });
    }

    const uploads = await Promise.all(
      files.map(async (file) => {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const result = await new Promise<any>((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: 'uploads',
              resource_type: 'image',
              transformation: [{ quality: 'auto', fetch_format: 'auto' }],
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          bufferToStream(buffer).pipe(stream);
        });

        return result;
      })
    );

    return NextResponse.json({ ok: true, files: uploads });
  } catch {
    return NextResponse.json({ ok: false, error: 'Error subiendo archivo' }, { status: 500 });
  }
}