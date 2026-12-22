import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

const CONVERTIBLE_IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.avif', '.webp', '.tiff', '.bmp']);

function isReadOnlyFsError(err: unknown): boolean {
  const code = (err as NodeJS.ErrnoException)?.code;
  return code === 'EROFS' || code === 'EACCES' || code === 'EPERM';
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Check size limit (max 50MB for video/image uploads)
    if (file.size > 50 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size exceeds 50MB limit' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const rawBuffer = Buffer.from(bytes);

    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const parsed = path.parse(sanitizedName);
    const extLower = parsed.ext.toLowerCase();
    const isSvg = extLower === '.svg' || file.type === 'image/svg+xml';
    const isImage = CONVERTIBLE_IMAGE_EXTS.has(extLower) || file.type.startsWith('image/');

    let filename = `${Date.now()}-${sanitizedName}`;
    let outputBuffer: Buffer = rawBuffer;
    let outputMime = file.type || 'application/octet-stream';

    if (isImage && !isSvg && !extLower.includes('gif')) {
      try {
        const sharp = (await import('sharp')).default;
        outputBuffer = await sharp(rawBuffer)
          .rotate()
          .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 80, effort: 5 })
          .toBuffer();
        filename = `${Date.now()}-${parsed.name || 'image'}.webp`;
        outputMime = 'image/webp';
      } catch {
        // Fallback to raw buffer if sharp is unavailable or cannot decode format
      }
    }

    // On serverless/read-only platforms (e.g. Vercel), persist images directly as compact WebP data URLs
    if (process.env.VERCEL === '1' && isImage) {
      const dataUrl = `data:${outputMime};base64,${outputBuffer.toString('base64')}`;
      return NextResponse.json({ url: dataUrl, success: true, storage: 'inline' });
    }

    try {
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await mkdir(uploadDir, { recursive: true });
      const filepath = path.join(uploadDir, filename);
      await writeFile(filepath, outputBuffer);
      const publicUrl = `/uploads/${filename}`;
      return NextResponse.json({ url: publicUrl, success: true, storage: 'disk' });
    } catch (fsErr) {
      if (isImage && isReadOnlyFsError(fsErr)) {
        const dataUrl = `data:${outputMime};base64,${outputBuffer.toString('base64')}`;
        return NextResponse.json({ url: dataUrl, success: true, storage: 'inline' });
      }
      if (isReadOnlyFsError(fsErr)) {
        return NextResponse.json(
          { error: 'Direct video/binary file uploads are disabled on read-only serverless storage. Paste an external video URL instead.' },
          { status: 400 }
        );
      }
      throw fsErr;
    }
  } catch (err) {
    console.error('File upload error:', err);
    return NextResponse.json({ error: 'Failed to upload image file' }, { status: 500 });
  }
}
