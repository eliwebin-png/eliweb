import { prisma } from '@/lib/prisma';

export interface BlogPostMetaEntry {
  category?: string;
  tags?: string[];
  author?: string;
}

export type BlogPostMetaMap = Record<string, BlogPostMetaEntry>;

const BLOG_META_SETTING_KEY = 'blog_posts_meta';

const DEFAULT_META_BY_SLUG: Record<string, BlogPostMetaEntry> = {
  'architecting-for-speed': {
    category: 'Software Architecture',
    tags: ['Next.js', 'PostgreSQL', 'Performance'],
    author: 'Elena Rostova',
  },
  'editorial-web-design': {
    category: 'Design & UI/UX',
    tags: ['Design Systems', 'Typography', 'UI/UX'],
    author: 'Marcus Vance',
  },
  'psychology-of-video-conversion': {
    category: 'Video & Content',
    tags: ['Video Production', 'Conversion', 'Storytelling'],
    author: 'David Chen',
  },
  'prisma-orm-best-practices': {
    category: 'Database Engineering',
    tags: ['Prisma', 'PostgreSQL', 'Migrations'],
    author: 'Kavita Sharma',
  },
};

export function parseBlogMetaFromSettingsValue(raw?: string | null): BlogPostMetaMap {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as BlogPostMetaMap;
    }
  } catch {
    // Ignore malformed JSON
  }
  return {};
}

export function resolveBlogPostMeta(
  metaMap: BlogPostMetaMap,
  postId: string,
  slug: string
): Required<BlogPostMetaEntry> {
  const fromDb = metaMap[postId] || metaMap[slug];
  const fallback = DEFAULT_META_BY_SLUG[slug];
  return {
    category: fromDb?.category?.trim() || fallback?.category || 'Digital Engineering',
    tags: Array.isArray(fromDb?.tags)
      ? fromDb.tags
      : Array.isArray(fallback?.tags)
        ? fallback.tags
        : [],
    author: fromDb?.author?.trim() || fallback?.author || 'EliWeb Editorial',
  };
}

export async function readBlogPostMetaMap(): Promise<BlogPostMetaMap> {
  try {
    const row = await prisma.siteSettings.findUnique({
      where: { key: BLOG_META_SETTING_KEY },
    });
    return parseBlogMetaFromSettingsValue(row?.value);
  } catch {
    return {};
  }
}

export async function upsertBlogPostMetaEntry(
  postId: string,
  slug: string,
  entry: BlogPostMetaEntry
): Promise<void> {
  const map = await readBlogPostMetaMap();
  const cleanTags = Array.isArray(entry.tags)
    ? entry.tags.map((t) => t.trim()).filter(Boolean)
    : [];

  map[postId] = {
    category: entry.category?.trim() || 'Digital Engineering',
    tags: cleanTags,
    ...(entry.author?.trim() ? { author: entry.author.trim() } : {}),
  };

  if (slug && map[slug] && slug !== postId) {
    delete map[slug];
  }

  await prisma.siteSettings.upsert({
    where: { key: BLOG_META_SETTING_KEY },
    update: { value: JSON.stringify(map) },
    create: { key: BLOG_META_SETTING_KEY, value: JSON.stringify(map) },
  });
}

export async function deleteBlogPostMetaEntry(postId: string): Promise<void> {
  const map = await readBlogPostMetaMap();
  if (!(postId in map)) return;
  delete map[postId];
  await prisma.siteSettings.upsert({
    where: { key: BLOG_META_SETTING_KEY },
    update: { value: JSON.stringify(map) },
    create: { key: BLOG_META_SETTING_KEY, value: JSON.stringify(map) },
  });
}
