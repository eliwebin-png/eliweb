import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { authOptions } from '@/lib/auth';
import { modelConfigs } from '@/lib/admin/config';
import { schemaMap } from '@/lib/admin/schemas';
import { sanitizeBlogHtml, extractPlainTextFromHtml } from '@/lib/blog-sanitize';
import {
  readBlogPostMetaMap,
  resolveBlogPostMeta,
  upsertBlogPostMetaEntry,
  deleteBlogPostMetaEntry,
} from '@/lib/blog-meta';

function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || `post-${Date.now()}`;
}

type RouteParams = { params: Promise<{ model: string; id: string }> };

// GET /api/admin/[model]/[id] → single record
export async function GET(request: Request, { params }: RouteParams) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { model, id } = await params;
  const config = modelConfigs[model];
  if (!config) {
    return NextResponse.json({ error: `Unknown model: ${model}` }, { status: 404 });
  }

  try {
    const record = await config.delegate.findUnique({ where: { id } });
    if (!record) {
      return NextResponse.json({ error: 'Record not found' }, { status: 404 });
    }
    if (model === 'post') {
      const metaMap = await readBlogPostMetaMap();
      const rec = record as { id: string; slug: string };
      const meta = resolveBlogPostMeta(metaMap, rec.id, rec.slug);
      return NextResponse.json({ ...rec, category: meta.category, tags: meta.tags });
    }
    return NextResponse.json(record);
  } catch (err) {
    console.error(`Admin GET ${model}/${id}:`, err);
    return NextResponse.json({ error: 'Failed to fetch record' }, { status: 500 });
  }
}

// PUT /api/admin/[model]/[id] → update record
export async function PUT(request: Request, { params }: RouteParams) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { model, id } = await params;
  const config = modelConfigs[model];
  const schema = schemaMap[model];
  if (!config || !schema) {
    return NextResponse.json({ error: `Unknown model: ${model}` }, { status: 404 });
  }

  try {
    const body = await request.json();

    // Strip fields the client shouldn't set
    delete body.id;
    delete body.createdAt;
    delete body.updatedAt;

    const result = schema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.flatten() },
        { status: 400 }
      );
    }

    let record: unknown;
    if (model === 'post') {
      const { category, tags, ...rawPost } = result.data as Record<string, any>;
      const sanitizedContent = sanitizeBlogHtml(String(rawPost.content || ''));
      const plain = extractPlainTextFromHtml(sanitizedContent);
      const nextSlug = rawPost.slug ? slugifyTitle(String(rawPost.slug)) : slugifyTitle(String(rawPost.title || ''));
      const finalExcerpt =
        String(rawPost.excerpt || '').trim() ||
        (plain.length > 160 ? `${plain.slice(0, 157)}...` : plain) ||
        String(rawPost.title || '');

      const prismaClient = (await import('@/lib/prisma')).prisma;
      const updated = await prismaClient.post.update({
        where: { id },
        data: {
          title: String(rawPost.title || '').trim(),
          slug: nextSlug,
          excerpt: finalExcerpt,
          content: sanitizedContent,
          coverImageUrl: String(rawPost.coverImageUrl || '').trim(),
          published: Boolean(rawPost.published),
        },
      });
      await upsertBlogPostMetaEntry(updated.id, updated.slug, { category, tags });
      revalidatePath(`/blog/${updated.slug}`);
      record = { ...updated, category: category || 'Digital Engineering', tags: tags || [] };
    } else {
      record = await config.delegate.update({
        where: { id },
        data: result.data,
      });
    }

    for (const path of config.revalidate) {
      revalidatePath(path);
    }

    return NextResponse.json(record);
  } catch (err) {
    console.error(`Admin PUT ${model}/${id}:`, err);
    return NextResponse.json({ error: 'Failed to update record' }, { status: 500 });
  }
}

// DELETE /api/admin/[model]/[id] → delete record
export async function DELETE(request: Request, { params }: RouteParams) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { model, id } = await params;
  const config = modelConfigs[model];
  if (!config) {
    return NextResponse.json({ error: `Unknown model: ${model}` }, { status: 404 });
  }

  try {
    const deleted = await config.delegate.delete({ where: { id } });
    if (model === 'post') {
      await deleteBlogPostMetaEntry(id);
      const slug = (deleted as { slug?: string })?.slug;
      if (slug) revalidatePath(`/blog/${slug}`);
    }

    for (const path of config.revalidate) {
      revalidatePath(path);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(`Admin DELETE ${model}/${id}:`, err);
    return NextResponse.json({ error: 'Failed to delete record' }, { status: 500 });
  }
}

