/**
 * Client-side helper to upload images and media via `/api/upload`.
 * Automatically downscales/converts large raster images to WebP before upload
 * so large camera/PNG files stay well under serverless payload limits.
 */

const MAX_DIMENSION = 1600;
const PRECOMPRESS_THRESHOLD_BYTES = 1.5 * 1024 * 1024; // 1.5 MB

async function maybeCompressImageForUpload(file: File): Promise<File> {
  if (
    !file.type.startsWith('image/') ||
    file.type === 'image/svg+xml' ||
    file.type === 'image/gif' ||
    file.size <= PRECOMPRESS_THRESHOLD_BYTES ||
    typeof window === 'undefined' ||
    typeof document === 'undefined'
  ) {
    return file;
  }

  try {
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Image decode failed'));
        el.src = objectUrl;
      });

      const scale = Math.min(1, MAX_DIMENSION / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      const targetWidth = Math.max(1, Math.round(img.naturalWidth * scale));
      const targetHeight = Math.max(1, Math.round(img.naturalHeight * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return file;

      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      const webpBlob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((blob) => resolve(blob), 'image/webp', 0.82)
      );

      if (!webpBlob || webpBlob.size >= file.size) {
        return file;
      }

      const baseName = file.name.replace(/\.[^.]+$/, '') || 'upload';
      return new File([webpBlob], `${baseName}.webp`, { type: 'image/webp' });
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    return file;
  }
}

export async function uploadAdminFile(rawFile: File): Promise<string> {
  const fileToUpload = await maybeCompressImageForUpload(rawFile);

  const formData = new FormData();
  formData.append('file', fileToUpload);

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  const rawText = await res.text();
  let data: { url?: string; error?: string } = {};
  try {
    data = JSON.parse(rawText);
  } catch {
    if (res.status === 413) {
      throw new Error('File is too large for upload (max 4MB on serverless hosting). Try a smaller file.');
    }
    throw new Error(`Upload failed (HTTP ${res.status})`);
  }

  if (!res.ok || !data.url) {
    throw new Error(data.error || `Upload failed (HTTP ${res.status})`);
  }

  return data.url;
}
