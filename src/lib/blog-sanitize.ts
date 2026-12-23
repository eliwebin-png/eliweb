import sanitizeHtml from 'sanitize-html';

const ALLOWED_IFRAME_HOSTS = [
  'www.youtube.com',
  'youtube.com',
  'www.youtube-nocookie.com',
  'player.vimeo.com',
];

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    'p',
    'br',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'strong',
    'b',
    'em',
    'i',
    'u',
    's',
    'del',
    'code',
    'pre',
    'sup',
    'sub',
    'span',
    'blockquote',
    'ul',
    'ol',
    'li',
    'a',
    'img',
    'hr',
    'div',
    'figure',
    'figcaption',
    'iframe',
    'video',
    'source',
  ],
  allowedAttributes: {
    '*': ['style', 'data-indent'],
    a: ['href', 'target', 'rel'],
    img: ['src', 'alt', 'width', 'height', 'class'],
    div: ['class', 'data-video-embed', 'data-video-type'],
    iframe: [
      'src',
      'title',
      'width',
      'height',
      'allow',
      'allowfullscreen',
      'frameborder',
      'class',
    ],
    video: ['src', 'controls', 'preload', 'playsinline', 'poster', 'class'],
    source: ['src', 'type'],
  },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowedSchemesByTag: {
    img: ['http', 'https', 'data'],
    iframe: ['https'],
    video: ['http', 'https'],
    source: ['http', 'https'],
  },
  allowProtocolRelative: false,
  allowedIframeHostnames: ALLOWED_IFRAME_HOSTS,
  allowedStyles: {
    '*': {
      color: [
        /^#[0-9a-fA-F]{3,8}$/,
        /^rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)$/,
        /^rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(0|1|0?\.\d+)\s*\)$/,
      ],
      'font-size': [/^\d{1,3}(?:\.\d+)?(px|rem|em)$/],
      'font-family': [/^[a-zA-Z0-9\s,'"-]+$/],
      'text-align': [/^(left|center|right|justify)$/],
      'margin-left': [/^\d{1,3}(?:\.\d+)?(px|rem|em)$/],
      'padding-left': [/^\d{1,3}(?:\.\d+)?(px|rem|em)$/],
    },
  },
  transformTags: {
    a: (tagName, attribs) => {
      const href = (attribs.href || '').trim();
      const isExternal = /^https?:\/\//i.test(href);
      return {
        tagName,
        attribs: {
          ...attribs,
          href,
          ...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
        },
      };
    },
    video: (tagName, attribs) => ({
      tagName,
      attribs: {
        ...attribs,
        controls: 'controls',
        playsinline: 'playsinline',
        preload: attribs.preload || 'metadata',
      },
    }),
  },
};

/**
 * Sanitizes rich text HTML produced by the editor before saving or rendering.
 */
export function sanitizeBlogHtml(rawHtml: string): string {
  if (!rawHtml) return '';
  return sanitizeHtml(rawHtml, SANITIZE_OPTIONS).trim();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const HAS_HTML_BLOCK_REGEX = /<(p|h[1-6]|ul|ol|blockquote|pre|div|figure|iframe|video|img)\b/i;

/**
 * Converts legacy plain-text articles into HTML paragraphs and sanitizes all HTML safely.
 */
export function normalizeBlogContentForDisplay(rawContent: string): string {
  if (!rawContent || !rawContent.trim()) return '';
  const trimmed = rawContent.trim();

  if (HAS_HTML_BLOCK_REGEX.test(trimmed)) {
    return sanitizeBlogHtml(trimmed);
  }

  const htmlParagraphs = trimmed
    .split(/\n{2,}/)
    .map((block) => `<p>${escapeHtml(block.trim()).replace(/\n/g, '<br />')}</p>`)
    .join('');

  return sanitizeBlogHtml(htmlParagraphs);
}

/**
 * Extracts readable plain text from rich HTML (used for validation, read time, and auto-excerpts).
 */
export function extractPlainTextFromHtml(rawHtml: string): string {
  if (!rawHtml) return '';
  const stripped = sanitizeHtml(rawHtml, {
    allowedTags: [],
    allowedAttributes: {},
  });
  return stripped
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Checks if editor HTML has meaningful text or embedded media (image/video/iframe).
 */
export function hasMeaningfulBlogContent(rawHtml: string): boolean {
  if (!rawHtml) return false;
  if (extractPlainTextFromHtml(rawHtml).length > 0) return true;
  return /<(img|iframe|video)\b/i.test(rawHtml);
}
