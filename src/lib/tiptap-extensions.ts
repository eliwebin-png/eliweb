import { Extension, Node, mergeAttributes } from '@tiptap/core';

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    indent: {
      indent: () => ReturnType;
      outdent: () => ReturnType;
    };
    videoEmbed: {
      setVideoEmbed: (options: { src: string; title?: string }) => ReturnType;
    };
  }
}

const MAX_INDENT_LEVEL = 6;
const INDENT_STEP_REM = 2;
const INDENTABLE_TYPES = ['paragraph', 'heading', 'blockquote'];

/**
 * Custom Indent / Outdent extension for paragraphs, headings, blockquotes, and list items.
 */
export const IndentExtension = Extension.create({
  name: 'indent',

  addGlobalAttributes() {
    return [
      {
        types: INDENTABLE_TYPES,
        attributes: {
          indent: {
            default: 0,
            parseHTML: (element) => {
              const attrVal = element.getAttribute('data-indent');
              if (attrVal) {
                const parsed = parseInt(attrVal, 10);
                return Number.isFinite(parsed) ? Math.min(MAX_INDENT_LEVEL, Math.max(0, parsed)) : 0;
              }
              const ml = element.style.marginLeft;
              if (ml && ml.endsWith('rem')) {
                const level = Math.round(parseFloat(ml) / INDENT_STEP_REM);
                return Number.isFinite(level) ? Math.min(MAX_INDENT_LEVEL, Math.max(0, level)) : 0;
              }
              return 0;
            },
            renderHTML: (attributes) => {
              const level = Number(attributes.indent) || 0;
              if (level <= 0) return {};
              return {
                'data-indent': String(level),
                style: `margin-left: ${level * INDENT_STEP_REM}rem`,
              };
            },
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      indent:
        () =>
        ({ editor, tr, state, dispatch }) => {
          if (editor.isActive('listItem')) {
            return editor.commands.sinkListItem('listItem');
          }
          const { selection } = state;
          let updated = false;
          state.doc.nodesBetween(selection.from, selection.to, (node, pos) => {
            if (INDENTABLE_TYPES.includes(node.type.name)) {
              const current = Number(node.attrs.indent) || 0;
              if (current < MAX_INDENT_LEVEL) {
                tr.setNodeMarkup(pos, undefined, { ...node.attrs, indent: current + 1 });
                updated = true;
              }
            }
          });
          if (updated && dispatch) dispatch(tr);
          return updated;
        },

      outdent:
        () =>
        ({ editor, tr, state, dispatch }) => {
          if (editor.isActive('listItem')) {
            return editor.commands.liftListItem('listItem');
          }
          const { selection } = state;
          let updated = false;
          state.doc.nodesBetween(selection.from, selection.to, (node, pos) => {
            if (INDENTABLE_TYPES.includes(node.type.name)) {
              const current = Number(node.attrs.indent) || 0;
              if (current > 0) {
                tr.setNodeMarkup(pos, undefined, { ...node.attrs, indent: current - 1 });
                updated = true;
              }
            }
          });
          if (updated && dispatch) dispatch(tr);
          return updated;
        },
    };
  },
});

export interface ParsedVideoSource {
  kind: 'iframe' | 'video';
  src: string;
}

/**
 * Normalizes YouTube, Vimeo, or direct MP4/WebM video URLs for safe embedding.
 */
export function parseVideoEmbedUrl(rawUrl: string): ParsedVideoSource | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Local uploaded video path (must start with /)
  if (trimmed.startsWith('/')) {
    return { kind: 'video', src: trimmed };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

  // YouTube watch / shorts / share / embed links
  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    if (parsed.pathname.startsWith('/embed/')) {
      return { kind: 'iframe', src: `https://www.youtube-nocookie.com${parsed.pathname}` };
    }
    if (parsed.pathname.startsWith('/shorts/')) {
      const id = parsed.pathname.split('/')[2];
      if (id) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` };
    }
    const videoId = parsed.searchParams.get('v');
    if (videoId) {
      return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${videoId}` };
    }
  }

  if (host === 'youtu.be') {
    const id = parsed.pathname.replace(/^\//, '').split('/')[0];
    if (id) {
      return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}` };
    }
  }

  // Vimeo links
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const segments = parsed.pathname.split('/').filter(Boolean);
    const id = segments[segments.length - 1];
    if (id && /^\d+$/.test(id)) {
      return { kind: 'iframe', src: `https://player.vimeo.com/video/${id}` };
    }
  }

  // Direct video files (.mp4, .webm, .ogg, .mov)
  if (/\.(mp4|webm|ogg|mov)($|\?)/i.test(trimmed)) {
    return { kind: 'video', src: trimmed };
  }

  return null;
}

/**
 * Custom TipTap block node supporting embedded YouTube/Vimeo iframes and MP4 HTML5 videos.
 */
export const VideoEmbedExtension = Node.create({
  name: 'videoEmbed',
  group: 'block',
  atom: true,
  selectable: true,
  draggable: true,

  addAttributes() {
    return {
      src: { default: null },
      kind: { default: 'iframe' },
      title: { default: 'Embedded video' },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-video-embed]',
        getAttrs: (el) => {
          if (typeof el === 'string') return false;
          const iframe = el.querySelector('iframe');
          if (iframe?.getAttribute('src')) {
            return {
              src: iframe.getAttribute('src'),
              kind: 'iframe',
              title: iframe.getAttribute('title') || 'Embedded video',
            };
          }
          const video = el.querySelector('video');
          if (video?.getAttribute('src')) {
            return {
              src: video.getAttribute('src'),
              kind: 'video',
              title: 'Embedded video',
            };
          }
          return false;
        },
      },
      {
        tag: 'iframe[src]',
        getAttrs: (el) => {
          if (typeof el === 'string') return false;
          const src = el.getAttribute('src') || '';
          const parsed = parseVideoEmbedUrl(src);
          if (!parsed || parsed.kind !== 'iframe') return false;
          return { src: parsed.src, kind: 'iframe', title: el.getAttribute('title') || 'Embedded video' };
        },
      },
      {
        tag: 'video[src]',
        getAttrs: (el) => {
          if (typeof el === 'string') return false;
          const src = el.getAttribute('src') || '';
          return src ? { src, kind: 'video', title: 'Embedded video' } : false;
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const src = String(HTMLAttributes.src || '');
    const kind = HTMLAttributes.kind === 'video' ? 'video' : 'iframe';
    const title = String(HTMLAttributes.title || 'Embedded video');

    if (kind === 'video') {
      return [
        'div',
        mergeAttributes({ class: 'blog-video-embed', 'data-video-embed': 'true', 'data-video-type': 'video' }),
        [
          'video',
          {
            src,
            controls: 'controls',
            playsinline: 'playsinline',
            preload: 'metadata',
          },
        ],
      ];
    }

    return [
      'div',
      mergeAttributes({ class: 'blog-video-embed', 'data-video-embed': 'true', 'data-video-type': 'iframe' }),
      [
        'iframe',
        {
          src,
          title,
          frameborder: '0',
          allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
          allowfullscreen: 'true',
        },
      ],
    ];
  },

  addCommands() {
    return {
      setVideoEmbed:
        ({ src, title }) =>
        ({ commands }) => {
          const parsed = parseVideoEmbedUrl(src);
          if (!parsed) return false;
          return commands.insertContent({
            type: this.name,
            attrs: {
              src: parsed.src,
              kind: parsed.kind,
              title: title || 'Embedded video',
            },
          });
        },
    };
  },
});
