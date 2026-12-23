'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Superscript from '@tiptap/extension-superscript';
import Subscript from '@tiptap/extension-subscript';
import { TextStyle, Color, FontFamily, FontSize } from '@tiptap/extension-text-style';
import TextAlign from '@tiptap/extension-text-align';
import LinkExtension from '@tiptap/extension-link';
import ImageExtension from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Code,
  Superscript as SuperscriptIcon,
  Subscript as SubscriptIcon,
  List,
  ListOrdered,
  IndentIncrease,
  IndentDecrease,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link2,
  Unlink,
  ImagePlus,
  Video,
  Smile,
  RemoveFormatting,
  Undo2,
  Redo2,
  Palette,
} from 'lucide-react';
import { IndentExtension, VideoEmbedExtension, parseVideoEmbedUrl } from '@/lib/tiptap-extensions';
import { extractPlainTextFromHtml } from '@/lib/blog-sanitize';
import { uploadAdminFile } from '@/lib/admin/uploadFile';

interface BlogRichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  hasError?: boolean;
}

const FONT_FAMILIES = [
  { label: 'Default Font', value: '' },
  { label: 'Plus Jakarta Sans', value: '"Plus Jakarta Sans", sans-serif' },
  { label: 'Fraunces Serif', value: '"Fraunces", Georgia, serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Courier Mono', value: '"Courier New", monospace' },
];

const FONT_SIZES = [
  { label: 'Size', value: '' },
  { label: '12px', value: '12px' },
  { label: '14px', value: '14px' },
  { label: '16px', value: '16px' },
  { label: '18px', value: '18px' },
  { label: '20px', value: '20px' },
  { label: '24px', value: '24px' },
  { label: '30px', value: '30px' },
  { label: '36px', value: '36px' },
];

const TEXT_COLORS = [
  '#191817',
  '#585550',
  '#0066FF',
  '#00C2CB',
  '#00D084',
  '#DC2626',
  '#EA580C',
  '#CA8A04',
  '#7C3AED',
  '#DB2777',
  '#FFFFFF',
];

const EMOJI_LIST = [
  '🚀', '✨', '💡', '🔥', '⚡', '🎯', '📈', '💻', '🧠', '🛠️',
  '📱', '🌐', '🎨', '🎬', '📸', '🎧', '📝', '📚', '✅', '🏆',
  '🤝', '💬', '🔍', '🔒', '⚙️', '📊', '💎', '🌟', '🎉', '👏',
  '🙌', '👍', '❤️', '☕', '🧭', '📌', '🧪', '🧩', '📣', '🏁',
];

type ActivePopover = 'color' | 'link' | 'image' | 'video' | 'emoji' | null;

function normalizeLegacyPlainTextToHtml(raw: string): string {
  if (!raw || !raw.trim()) return '';
  if (/<(p|h[1-6]|ul|ol|blockquote|pre|div|img|iframe|video)\b/i.test(raw)) {
    return raw;
  }
  return raw
    .trim()
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br />')}</p>`)
    .join('');
}

export default function BlogRichTextEditor({
  value,
  onChange,
  placeholder = 'Start writing your story... Use the toolbar above for headings, media, embeds, links, and formatting.',
  hasError = false,
}: BlogRichTextEditorProps) {
  const [activePopover, setActivePopover] = useState<ActivePopover>(null);
  const [linkUrl, setLinkUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [mediaError, setMediaError] = useState('');
  const toolbarRef = useRef<HTMLDivElement>(null);

  const normalizedInitial = normalizeLegacyPlainTextToHtml(value);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        link: false,
        underline: false,
        heading: { levels: [1, 2, 3, 4] },
      }),
      Underline,
      Superscript,
      Subscript,
      TextStyle,
      Color,
      FontFamily,
      FontSize,
      IndentExtension,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      LinkExtension.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          target: '_blank',
        },
      }),
      ImageExtension.configure({
        allowBase64: true,
        HTMLAttributes: {
          class: 'blog-inline-image',
        },
      }),
      VideoEmbedExtension,
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: normalizedInitial,
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'eli-tiptap-prosemirror',
      },
    },
  });

  // Sync external initial value changes cleanly when switching posts
  useEffect(() => {
    if (!editor) return;
    const nextHtml = normalizeLegacyPlainTextToHtml(value);
    const currentHtml = editor.getHTML();
    if (nextHtml !== currentHtml && (value === '' || !editor.isFocused)) {
      editor.commands.setContent(nextHtml, { emitUpdate: false });
    }
  }, [value, editor]);

  // Close popovers on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setActivePopover(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!editor) {
    return (
      <div style={styles.loadingShell}>
        Loading rich text editor...
      </div>
    );
  }

  const togglePopover = (pop: ActivePopover) => {
    setMediaError('');
    if (pop === 'link') {
      const existing = editor.getAttributes('link').href || '';
      setLinkUrl(existing);
    }
    setActivePopover((prev) => (prev === pop ? null : pop));
  };

  const getCurrentBlockValue = (): string => {
    if (editor.isActive('heading', { level: 1 })) return 'h1';
    if (editor.isActive('heading', { level: 2 })) return 'h2';
    if (editor.isActive('heading', { level: 3 })) return 'h3';
    if (editor.isActive('heading', { level: 4 })) return 'h4';
    if (editor.isActive('blockquote')) return 'blockquote';
    if (editor.isActive('codeBlock')) return 'codeBlock';
    return 'paragraph';
  };

  const handleBlockChange = (block: string) => {
    const chain = editor.chain().focus();
    if (block === 'paragraph') chain.setParagraph().run();
    else if (block === 'h1') chain.toggleHeading({ level: 1 }).run();
    else if (block === 'h2') chain.toggleHeading({ level: 2 }).run();
    else if (block === 'h3') chain.toggleHeading({ level: 3 }).run();
    else if (block === 'h4') chain.toggleHeading({ level: 4 }).run();
    else if (block === 'blockquote') chain.toggleBlockquote().run();
    else if (block === 'codeBlock') chain.toggleCodeBlock().run();
  };

  const currentTextStyle = editor.getAttributes('textStyle') || {};
  const activeFontFamily = typeof currentTextStyle.fontFamily === 'string' ? currentTextStyle.fontFamily : '';
  const activeFontSize = typeof currentTextStyle.fontSize === 'string' ? currentTextStyle.fontSize : '';
  const activeColor = typeof currentTextStyle.color === 'string' ? currentTextStyle.color : '#191817';

  const handleApplyLink = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = linkUrl.trim();
    if (!cleaned) {
      editor.chain().focus().unsetLink().run();
      setActivePopover(null);
      return;
    }
    const safeUrl = /^(https?:\/\/|mailto:|tel:|\/)/i.test(cleaned) ? cleaned : `https://${cleaned}`;
    editor.chain().focus().extendMarkRange('link').setLink({ href: safeUrl }).run();
    setActivePopover(null);
  };

  const handleImageFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingImage(true);
    setMediaError('');
    try {
      const uploadedUrl = await uploadAdminFile(file);
      editor.chain().focus().setImage({ src: uploadedUrl, alt: imageAlt.trim() || file.name }).run();
      setImageUrl('');
      setImageAlt('');
      setActivePopover(null);
    } catch (err: unknown) {
      setMediaError(err instanceof Error ? err.message : 'Failed to upload image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleInsertImageUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = imageUrl.trim();
    if (!cleaned) {
      setMediaError('Enter an image URL or upload a file.');
      return;
    }
    editor.chain().focus().setImage({ src: cleaned, alt: imageAlt.trim() || 'Article image' }).run();
    setImageUrl('');
    setImageAlt('');
    setActivePopover(null);
  };

  const handleInsertVideoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = videoUrl.trim();
    const parsed = parseVideoEmbedUrl(cleaned);
    if (!parsed) {
      setMediaError('Enter a valid YouTube, Vimeo, or direct MP4/WebM URL.');
      return;
    }
    editor.chain().focus().setVideoEmbed({ src: cleaned, title: 'Embedded Video' }).run();
    setVideoUrl('');
    setActivePopover(null);
  };

  const handleVideoFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingVideo(true);
    setMediaError('');
    try {
      const uploadedUrl = await uploadAdminFile(file);
      editor.chain().focus().setVideoEmbed({ src: uploadedUrl, title: file.name }).run();
      setVideoUrl('');
      setActivePopover(null);
    } catch (err: unknown) {
      setMediaError(err instanceof Error ? err.message : 'Failed to upload video');
    } finally {
      setUploadingVideo(false);
    }
  };

  const plainText = extractPlainTextFromHtml(editor.getHTML());
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;

  return (
    <div
      style={{
        ...styles.wrapper,
        borderColor: hasError ? '#ef4444' : '#2a2a2a',
      }}
    >
      {/* Toolbar */}
      <div ref={toolbarRef} style={styles.toolbarWrap}>
        <div style={styles.toolbarRow}>
          {/* History */}
          <div style={styles.group}>
            <button
              type="button"
              onClick={() => editor.chain().focus().undo().run()}
              disabled={!editor.can().undo()}
              title="Undo"
              aria-label="Undo"
              style={{ ...styles.iconBtn, opacity: editor.can().undo() ? 1 : 0.4 }}
            >
              <Undo2 size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().redo().run()}
              disabled={!editor.can().redo()}
              title="Redo"
              aria-label="Redo"
              style={{ ...styles.iconBtn, opacity: editor.can().redo() ? 1 : 0.4 }}
            >
              <Redo2 size={15} />
            </button>
          </div>

          <span style={styles.divider} />

          {/* Headings, Font Family, Font Size */}
          <div style={styles.group}>
            <select
              value={getCurrentBlockValue()}
              onChange={(e) => handleBlockChange(e.target.value)}
              aria-label="Heading or block style"
              title="Text style / Heading"
              style={styles.select}
            >
              <option value="paragraph">Normal Text</option>
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
              <option value="h4">Heading 4</option>
              <option value="blockquote">Quote</option>
              <option value="codeBlock">Code Block</option>
            </select>

            <select
              value={activeFontFamily}
              onChange={(e) => {
                const fam = e.target.value;
                if (!fam) editor.chain().focus().unsetFontFamily().run();
                else editor.chain().focus().setFontFamily(fam).run();
              }}
              aria-label="Font family"
              title="Font Family"
              style={styles.select}
            >
              {FONT_FAMILIES.map((f) => (
                <option key={f.label} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>

            <select
              value={activeFontSize}
              onChange={(e) => {
                const size = e.target.value;
                if (!size) editor.chain().focus().unsetFontSize().run();
                else editor.chain().focus().setFontSize(size).run();
              }}
              aria-label="Font size"
              title="Font Size"
              style={{ ...styles.select, minWidth: '76px' }}
            >
              {FONT_SIZES.map((s) => (
                <option key={s.label} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <span style={styles.divider} />

          {/* Inline formatting */}
          <div style={styles.group}>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBold().run()}
              title="Bold"
              aria-label="Bold"
              style={{ ...styles.iconBtn, ...(editor.isActive('bold') ? styles.activeBtn : {}) }}
            >
              <Bold size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleItalic().run()}
              title="Italic"
              aria-label="Italic"
              style={{ ...styles.iconBtn, ...(editor.isActive('italic') ? styles.activeBtn : {}) }}
            >
              <Italic size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleUnderline().run()}
              title="Underline"
              aria-label="Underline"
              style={{ ...styles.iconBtn, ...(editor.isActive('underline') ? styles.activeBtn : {}) }}
            >
              <UnderlineIcon size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleStrike().run()}
              title="Strikethrough"
              aria-label="Strikethrough"
              style={{ ...styles.iconBtn, ...(editor.isActive('strike') ? styles.activeBtn : {}) }}
            >
              <Strikethrough size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleCode().run()}
              title="Inline Code"
              aria-label="Inline Code"
              style={{ ...styles.iconBtn, ...(editor.isActive('code') ? styles.activeBtn : {}) }}
            >
              <Code size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleSuperscript().run()}
              title="Superscript"
              aria-label="Superscript"
              style={{ ...styles.iconBtn, ...(editor.isActive('superscript') ? styles.activeBtn : {}) }}
            >
              <SuperscriptIcon size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleSubscript().run()}
              title="Subscript"
              aria-label="Subscript"
              style={{ ...styles.iconBtn, ...(editor.isActive('subscript') ? styles.activeBtn : {}) }}
            >
              <SubscriptIcon size={15} />
            </button>

            {/* Text Color */}
            <button
              type="button"
              onClick={() => togglePopover('color')}
              title="Text Color"
              aria-label="Text Color"
              style={{
                ...styles.iconBtn,
                ...(activePopover === 'color' ? styles.activeBtn : {}),
                gap: '4px',
                padding: '0 8px',
              }}
            >
              <Palette size={15} />
              <span
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '3px',
                  background: activeColor,
                  border: '1px solid #555',
                }}
              />
            </button>
          </div>

          <span style={styles.divider} />

          {/* Lists, Indent, Alignment */}
          <div style={styles.group}>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              title="Bullet List"
              aria-label="Bullet List"
              style={{ ...styles.iconBtn, ...(editor.isActive('bulletList') ? styles.activeBtn : {}) }}
            >
              <List size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              title="Numbered List"
              aria-label="Numbered List"
              style={{ ...styles.iconBtn, ...(editor.isActive('orderedList') ? styles.activeBtn : {}) }}
            >
              <ListOrdered size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().outdent().run()}
              title="Decrease Indent"
              aria-label="Decrease Indent"
              style={styles.iconBtn}
            >
              <IndentDecrease size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().indent().run()}
              title="Increase Indent"
              aria-label="Increase Indent"
              style={styles.iconBtn}
            >
              <IndentIncrease size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().setTextAlign('left').run()}
              title="Align Left"
              aria-label="Align Left"
              style={{ ...styles.iconBtn, ...(editor.isActive({ textAlign: 'left' }) ? styles.activeBtn : {}) }}
            >
              <AlignLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().setTextAlign('center').run()}
              title="Align Center"
              aria-label="Align Center"
              style={{ ...styles.iconBtn, ...(editor.isActive({ textAlign: 'center' }) ? styles.activeBtn : {}) }}
            >
              <AlignCenter size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().setTextAlign('right').run()}
              title="Align Right"
              aria-label="Align Right"
              style={{ ...styles.iconBtn, ...(editor.isActive({ textAlign: 'right' }) ? styles.activeBtn : {}) }}
            >
              <AlignRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().setTextAlign('justify').run()}
              title="Justify"
              aria-label="Justify"
              style={{ ...styles.iconBtn, ...(editor.isActive({ textAlign: 'justify' }) ? styles.activeBtn : {}) }}
            >
              <AlignJustify size={15} />
            </button>
          </div>

          <span style={styles.divider} />

          {/* Links, Media, Emoji, Clear */}
          <div style={styles.group}>
            <button
              type="button"
              onClick={() => togglePopover('link')}
              title="Add / Edit Link"
              aria-label="Add or edit link"
              style={{
                ...styles.iconBtn,
                ...(editor.isActive('link') || activePopover === 'link' ? styles.activeBtn : {}),
              }}
            >
              <Link2 size={15} />
            </button>
            {editor.isActive('link') && (
              <button
                type="button"
                onClick={() => editor.chain().focus().unsetLink().run()}
                title="Remove Link"
                aria-label="Remove Link"
                style={styles.iconBtn}
              >
                <Unlink size={15} />
              </button>
            )}
            <button
              type="button"
              onClick={() => togglePopover('image')}
              title="Upload or Insert Image"
              aria-label="Insert Image"
              style={{ ...styles.iconBtn, ...(activePopover === 'image' ? styles.activeBtn : {}) }}
            >
              <ImagePlus size={15} />
            </button>
            <button
              type="button"
              onClick={() => togglePopover('video')}
              title="Embed YouTube / Vimeo / Video"
              aria-label="Embed Video"
              style={{ ...styles.iconBtn, ...(activePopover === 'video' ? styles.activeBtn : {}) }}
            >
              <Video size={15} />
            </button>
            <button
              type="button"
              onClick={() => togglePopover('emoji')}
              title="Insert Emoji"
              aria-label="Insert Emoji"
              style={{ ...styles.iconBtn, ...(activePopover === 'emoji' ? styles.activeBtn : {}) }}
            >
              <Smile size={15} />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
              title="Clear Formatting"
              aria-label="Clear Formatting"
              style={styles.iconBtn}
            >
              <RemoveFormatting size={15} />
            </button>
          </div>
        </div>

        {/* Interactive Popovers */}
        {activePopover === 'color' && (
          <div style={styles.popoverPanel}>
            <div style={styles.popoverHeader}>Text Color</div>
            <div style={styles.swatchGrid}>
              {TEXT_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    editor.chain().focus().setColor(c).run();
                    setActivePopover(null);
                  }}
                  title={c}
                  aria-label={`Color ${c}`}
                  style={{
                    ...styles.colorSwatch,
                    background: c,
                    outline: activeColor.toLowerCase() === c.toLowerCase() ? '2px solid #00C2CB' : 'none',
                  }}
                />
              ))}
              <label style={styles.customColorLabel} title="Custom color">
                Custom
                <input
                  type="color"
                  value={/^#[0-9a-fA-F]{6}$/.test(activeColor) ? activeColor : '#0066FF'}
                  onChange={(e) => editor.chain().focus().setColor(e.target.value).run()}
                  style={styles.nativeColorInput}
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  editor.chain().focus().unsetColor().run();
                  setActivePopover(null);
                }}
                style={styles.popoverGhostBtn}
              >
                Reset
              </button>
            </div>
          </div>
        )}

        {activePopover === 'link' && (
          <form onSubmit={handleApplyLink} style={styles.popoverPanel}>
            <div style={styles.popoverHeader}>Insert or Edit Link</div>
            <div style={styles.popoverRow}>
              <input
                type="text"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://eliweb.in/services"
                style={styles.popoverInput}
                autoFocus
              />
              <button type="submit" style={styles.popoverPrimaryBtn}>
                Apply
              </button>
              {editor.isActive('link') && (
                <button
                  type="button"
                  onClick={() => {
                    editor.chain().focus().unsetLink().run();
                    setActivePopover(null);
                  }}
                  style={styles.popoverDangerBtn}
                >
                  Remove
                </button>
              )}
            </div>
          </form>
        )}

        {activePopover === 'image' && (
          <div style={styles.popoverPanel}>
            <div style={styles.popoverHeader}>Upload or Embed Image</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={styles.popoverRow}>
                <label style={styles.uploadLabelBtn}>
                  {uploadingImage ? 'Uploading & Optimizing WebP...' : 'Choose Image File'}
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploadingImage}
                    style={{ display: 'none' }}
                    onChange={handleImageFileSelect}
                  />
                </label>
                <input
                  type="text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Optional alt text..."
                  style={{ ...styles.popoverInput, flex: 1 }}
                />
              </div>
              <form onSubmit={handleInsertImageUrl} style={styles.popoverRow}>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Or paste image URL (https://...)"
                  style={styles.popoverInput}
                />
                <button type="submit" style={styles.popoverPrimaryBtn}>
                  Insert URL
                </button>
              </form>
              {mediaError && <span style={styles.errorText}>{mediaError}</span>}
            </div>
          </div>
        )}

        {activePopover === 'video' && (
          <div style={styles.popoverPanel}>
            <div style={styles.popoverHeader}>Embed Video (YouTube, Vimeo, or MP4)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <form onSubmit={handleInsertVideoUrl} style={styles.popoverRow}>
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... or .mp4 URL"
                  style={styles.popoverInput}
                  autoFocus
                />
                <button type="submit" style={styles.popoverPrimaryBtn}>
                  Embed
                </button>
              </form>
              <div style={styles.popoverRow}>
                <label style={styles.uploadLabelBtn}>
                  {uploadingVideo ? 'Uploading Video...' : 'Or Upload MP4 File'}
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/ogg"
                    disabled={uploadingVideo}
                    style={{ display: 'none' }}
                    onChange={handleVideoFileSelect}
                  />
                </label>
              </div>
              {mediaError && <span style={styles.errorText}>{mediaError}</span>}
            </div>
          </div>
        )}

        {activePopover === 'emoji' && (
          <div style={styles.popoverPanel}>
            <div style={styles.popoverHeader}>Insert Emoji</div>
            <div style={styles.emojiGrid}>
              {EMOJI_LIST.map((em) => (
                <button
                  key={em}
                  type="button"
                  onClick={() => {
                    editor.chain().focus().insertContent(em).run();
                    setActivePopover(null);
                  }}
                  style={styles.emojiBtn}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Document Canvas (light editorial surface matching live blog page) */}
      <div
        style={styles.editorSurface}
        onClick={() => editor.chain().focus().run()}
      >
        <EditorContent editor={editor} />
      </div>

      {/* Footer status bar */}
      <div style={styles.statusBar}>
        <span>{wordCount} {wordCount === 1 ? 'word' : 'words'} &bull; {plainText.length} characters</span>
        <span style={{ color: '#6b7280' }}>Rich HTML sanitized automatically</span>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    borderRadius: '12px',
    border: '1px solid #2a2a2a',
    background: '#121212',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  loadingShell: {
    minHeight: '420px',
    borderRadius: '12px',
    border: '1px solid #2a2a2a',
    background: '#141414',
    color: '#888',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.9rem',
  },
  toolbarWrap: {
    position: 'relative',
    background: '#181818',
    borderBottom: '1px solid #262626',
    padding: '10px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  toolbarRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '6px',
  },
  group: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '4px',
  },
  divider: {
    width: '1px',
    height: '20px',
    background: '#2d2d2d',
    margin: '0 2px',
  },
  iconBtn: {
    minWidth: '32px',
    height: '32px',
    padding: '0 7px',
    borderRadius: '6px',
    border: '1px solid transparent',
    background: 'transparent',
    color: '#d4d4d8',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  activeBtn: {
    background: 'rgba(0, 102, 255, 0.22)',
    border: '1px solid rgba(0, 194, 203, 0.5)',
    color: '#ffffff',
  },
  select: {
    height: '32px',
    padding: '0 8px',
    borderRadius: '6px',
    border: '1px solid #2d2d2d',
    background: '#101010',
    color: '#e4e4e7',
    fontSize: '0.78rem',
    fontWeight: 600,
    cursor: 'pointer',
    outline: 'none',
  },
  popoverPanel: {
    background: '#111111',
    border: '1px solid #2e2e2e',
    borderRadius: '8px',
    padding: '12px',
    marginTop: '4px',
  },
  popoverHeader: {
    fontSize: '0.75rem',
    fontWeight: 700,
    color: '#a1a1aa',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '8px',
  },
  popoverRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    alignItems: 'center',
  },
  popoverInput: {
    flex: 1,
    minWidth: '180px',
    padding: '8px 10px',
    borderRadius: '6px',
    border: '1px solid #333',
    background: '#09090b',
    color: '#fff',
    fontSize: '0.84rem',
    outline: 'none',
  },
  popoverPrimaryBtn: {
    padding: '8px 14px',
    borderRadius: '6px',
    border: 'none',
    background: '#0066FF',
    color: '#fff',
    fontSize: '0.82rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  popoverDangerBtn: {
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #7f1d1d',
    background: '#2b1212',
    color: '#fca5a5',
    fontSize: '0.82rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  popoverGhostBtn: {
    padding: '5px 10px',
    borderRadius: '6px',
    border: '1px solid #333',
    background: '#18181b',
    color: '#d4d4d8',
    fontSize: '0.75rem',
    cursor: 'pointer',
  },
  uploadLabelBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 12px',
    borderRadius: '6px',
    background: 'rgba(0, 194, 203, 0.14)',
    border: '1px solid rgba(0, 194, 203, 0.4)',
    color: '#00C2CB',
    fontSize: '0.82rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  swatchGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    alignItems: 'center',
  },
  colorSwatch: {
    width: '24px',
    height: '24px',
    borderRadius: '6px',
    border: '1px solid #444',
    cursor: 'pointer',
  },
  customColorLabel: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.78rem',
    color: '#d4d4d8',
    background: '#18181b',
    border: '1px solid #333',
    borderRadius: '6px',
    padding: '3px 8px',
    cursor: 'pointer',
  },
  nativeColorInput: {
    width: '22px',
    height: '22px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    padding: 0,
  },
  emojiGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  emojiBtn: {
    width: '34px',
    height: '34px',
    borderRadius: '6px',
    border: '1px solid #262626',
    background: '#18181b',
    fontSize: '1.1rem',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editorSurface: {
    background: '#ffffff',
    color: '#191817',
    minHeight: '420px',
    padding: '22px 26px',
    cursor: 'text',
  },
  statusBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    padding: '8px 14px',
    background: '#151515',
    borderTop: '1px solid #262626',
    fontSize: '0.75rem',
    color: '#a1a1aa',
  },
  errorText: {
    color: '#f87171',
    fontSize: '0.78rem',
    fontWeight: 500,
  },
};
