'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Eye,
  FilePlus2,
  ImagePlus,
  Pencil,
  RefreshCw,
  Save,
  Send,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useToast } from '@/components/admin/ToastContext';
import BlogRichTextEditor from '@/components/admin/BlogRichTextEditor';
import { uploadAdminFile } from '@/lib/admin/uploadFile';
import { hasMeaningfulBlogContent, extractPlainTextFromHtml } from '@/lib/blog-sanitize';

interface BlogPostRecord {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  category?: string;
  tags?: string[];
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const CATEGORY_PRESETS = [
  'Digital Engineering',
  'Software Architecture',
  'Design & UI/UX',
  'Video & Content',
  'Digital Marketing',
  'Database Engineering',
  'Case Study',
];

function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function AdminBlogPageEditor() {
  const { showToast } = useToast();
  const [posts, setPosts] = useState<BlogPostRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  // View mode: 'list' or 'editor'
  const [viewMode, setViewMode] = useState<'list' | 'editor'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Editor form state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [uploadingCover, setUploadingCover] = useState(false);
  const [category, setCategory] = useState('Digital Engineering');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [isPublished, setIsPublished] = useState(false);

  const [savingAction, setSavingAction] = useState<'draft' | 'publish' | null>(null);
  const [errors, setErrors] = useState<{ title?: string; content?: string; cover?: string }>({});

  useEffect(() => {
    fetchPosts();
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'new') {
        openCreateEditor();
      }
    }
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/post');
      if (res.ok) {
        const list = await res.json();
        setPosts(Array.isArray(list) ? list : []);
      }
    } catch {
      showToast('Failed to load blog posts', 'error');
    } finally {
      setLoading(false);
    }
  };

  const openCreateEditor = () => {
    setEditingId(null);
    setTitle('');
    setSlug('');
    setSlugManuallyEdited(false);
    setCoverImageUrl('');
    setCategory('Digital Engineering');
    setTags([]);
    setTagInput('');
    setExcerpt('');
    setContent('');
    setIsPublished(false);
    setErrors({});
    setViewMode('editor');
  };

  const openEditEditor = (post: BlogPostRecord) => {
    setEditingId(post.id);
    setTitle(post.title || '');
    setSlug(post.slug || '');
    setSlugManuallyEdited(true);
    setCoverImageUrl(post.coverImageUrl || '');
    setCategory(post.category || 'Digital Engineering');
    setTags(Array.isArray(post.tags) ? post.tags : []);
    setTagInput('');
    setExcerpt(post.excerpt || '');
    setContent(post.content || '');
    setIsPublished(Boolean(post.published));
    setErrors({});
    setViewMode('editor');
  };

  const handleTitleChange = (nextTitle: string) => {
    setTitle(nextTitle);
    if (!slugManuallyEdited) {
      setSlug(slugifyTitle(nextTitle));
    }
    if (errors.title && nextTitle.trim()) {
      setErrors((prev) => ({ ...prev, title: undefined }));
    }
  };

  const handleContentChange = (nextHtml: string) => {
    setContent(nextHtml);
    if (errors.content && hasMeaningfulBlogContent(nextHtml)) {
      setErrors((prev) => ({ ...prev, content: undefined }));
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploadingCover(true);
    setErrors((prev) => ({ ...prev, cover: undefined }));
    try {
      const uploadedUrl = await uploadAdminFile(file);
      setCoverImageUrl(uploadedUrl);
      showToast('Cover image uploaded and optimized to WebP!', 'success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Cover upload failed';
      setErrors((prev) => ({ ...prev, cover: msg }));
      showToast(msg, 'error');
    } finally {
      setUploadingCover(false);
    }
  };

  const handleAddTag = (rawTag?: string) => {
    const candidate = (rawTag ?? tagInput).trim().replace(/^#/, '');
    if (!candidate) return;
    if (!tags.some((t) => t.toLowerCase() === candidate.toLowerCase())) {
      setTags((prev) => [...prev, candidate]);
    }
    setTagInput('');
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    } else if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = async (publishTarget: boolean) => {
    const trimmedTitle = title.trim();
    const validContent = hasMeaningfulBlogContent(content);

    const nextErrors: { title?: string; content?: string } = {};
    if (!trimmedTitle) nextErrors.title = 'Blog title is required.';
    if (!validContent) nextErrors.content = 'Blog content cannot be empty.';

    if (nextErrors.title || nextErrors.content) {
      setErrors(nextErrors);
      showToast(nextErrors.title || nextErrors.content || 'Please complete required fields.', 'error');
      return;
    }

    setSavingAction(publishTarget ? 'publish' : 'draft');
    try {
      const finalSlug = slugifyTitle(slug || trimmedTitle) || `post-${Date.now()}`;
      const plain = extractPlainTextFromHtml(content);
      const finalExcerpt =
        excerpt.trim() ||
        (plain.length > 160 ? `${plain.slice(0, 157)}...` : plain) ||
        trimmedTitle;

      const payload = {
        title: trimmedTitle,
        slug: finalSlug,
        excerpt: finalExcerpt,
        content,
        coverImageUrl: coverImageUrl.trim(),
        category: category.trim() || 'Digital Engineering',
        tags,
        published: publishTarget,
      };

      const isUpdate = Boolean(editingId);
      const url = isUpdate ? `/api/admin/post/${editingId}` : '/api/admin/post';
      const method = isUpdate ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save blog post');
      }

      setEditingId(data.id || editingId);
      setSlug(data.slug || finalSlug);
      setIsPublished(Boolean(data.published));
      showToast(
        publishTarget
          ? 'Blog post published live!'
          : 'Draft saved successfully!',
        'success'
      );
      await fetchPosts();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to save article', 'error');
    } finally {
      setSavingAction(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/post/${deleteId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      showToast('Article deleted successfully', 'success');
      setDeleteId(null);
      await fetchPosts();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to delete article', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleSeedDefaults = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/seed-posts', { method: 'POST' });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Failed to import starter articles');
      showToast(`Successfully imported ${result.count} starter articles!`, 'success');
      await fetchPosts();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to import articles', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredPosts = posts.filter((p) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.slug.toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      (Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase().includes(q)))
    );
  });

  if (viewMode === 'editor') {
    return (
      <div className="admin-blog-editor-shell" style={styles.container}>
        {/* Sticky Top Bar */}
        <div className="admin-blog-topbar" style={styles.editorTopBar}>
          <div style={styles.topLeftGroup}>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              style={styles.backBtn}
            >
              <ArrowLeft size={16} />
              <span>All Blogs</span>
            </button>
            <div style={styles.statusGroup}>
              <span
                style={{
                  ...styles.statusBadge,
                  background: isPublished ? 'rgba(0, 208, 132, 0.14)' : 'rgba(250, 204, 21, 0.14)',
                  color: isPublished ? '#4ade80' : '#facc15',
                  borderColor: isPublished ? 'rgba(74, 222, 128, 0.35)' : 'rgba(250, 204, 21, 0.35)',
                }}
              >
                {isPublished ? 'Published' : 'Draft'}
              </span>
              <span style={styles.modeCaption}>
                {editingId ? 'Editing Article' : 'New Blog Post'}
              </span>
            </div>
          </div>

          <div className="admin-blog-actions" style={styles.topActionGroup}>
            {editingId && slug && (
              <Link
                href={`/blog/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.previewBtn}
              >
                <Eye size={15} />
                <span>Preview</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => handleSubmit(false)}
              disabled={savingAction !== null}
              style={styles.draftBtn}
            >
              <Save size={15} />
              <span>{savingAction === 'draft' ? 'Saving Draft...' : 'Save Draft'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleSubmit(true)}
              disabled={savingAction !== null}
              style={styles.publishBtn}
            >
              <Send size={15} />
              <span>{savingAction === 'publish' ? 'Publishing...' : 'Publish'}</span>
            </button>
          </div>
        </div>

        {/* Clean Single-Flow Composer Card */}
        <div style={styles.composerCard}>
          {/* 1. Title Input at the Top */}
          <div style={styles.sectionBlock}>
            <label htmlFor="blog-title-input" style={styles.fieldLabel}>
              Blog Title <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              id="blog-title-input"
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Write a compelling headline for your article..."
              style={{
                ...styles.titleInput,
                borderColor: errors.title ? '#ef4444' : '#2b2b2b',
              }}
            />
            {errors.title && <span style={styles.errorText}>{errors.title}</span>}

            <div style={styles.slugRow}>
              <span style={styles.slugPrefix}>URL: /blog/</span>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlugManuallyEdited(true);
                  setSlug(e.target.value);
                }}
                placeholder="auto-generated-from-title"
                style={styles.slugInput}
                aria-label="Blog URL slug"
              />
            </div>
          </div>

          {/* 2. Cover Image Upload with Preview */}
          <div style={styles.sectionBlock}>
            <div style={styles.labelRow}>
              <label style={styles.fieldLabel}>Cover Image</label>
              <label style={styles.uploadChip}>
                <ImagePlus size={14} />
                <span>{uploadingCover ? 'Uploading WebP...' : 'Upload Cover Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={uploadingCover}
                  style={{ display: 'none' }}
                  onChange={handleCoverUpload}
                />
              </label>
            </div>

            <div className="admin-blog-cover-grid" style={styles.coverGrid}>
              <div style={styles.coverPreviewBox}>
                {coverImageUrl ? (
                  <div style={styles.coverPreviewInner}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverImageUrl}
                      alt="Cover preview"
                      style={styles.coverPreviewImg}
                    />
                    <button
                      type="button"
                      onClick={() => setCoverImageUrl('')}
                      style={styles.removeCoverBtn}
                      title="Remove cover image"
                      aria-label="Remove cover image"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label style={styles.coverPlaceholder}>
                    <ImagePlus size={24} color="#00C2CB" />
                    <span style={{ fontSize: '0.84rem', color: '#ccc', fontWeight: 600 }}>
                      {uploadingCover ? 'Optimizing image to WebP...' : 'Click to upload cover image (16:9 recommended)'}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#71717a' }}>
                      PNG, JPG, or WebP &bull; Automatically converted to WebP
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingCover}
                      style={{ display: 'none' }}
                      onChange={handleCoverUpload}
                    />
                  </label>
                )}
              </div>

              <div style={styles.coverInputCol}>
                <label htmlFor="blog-cover-url" style={styles.subLabel}>
                  Or paste image URL
                </label>
                <input
                  id="blog-cover-url"
                  type="text"
                  value={coverImageUrl}
                  onChange={(e) => setCoverImageUrl(e.target.value)}
                  placeholder="https://... or /uploads/cover.webp"
                  style={styles.input}
                />
                <label htmlFor="blog-excerpt-input" style={{ ...styles.subLabel, marginTop: '10px' }}>
                  Short Excerpt (optional — auto-generated if left blank)
                </label>
                <textarea
                  id="blog-excerpt-input"
                  rows={3}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Brief 1-2 sentence summary shown on blog cards and SEO previews..."
                  style={styles.textarea}
                />
              </div>
            </div>
            {errors.cover && <span style={styles.errorText}>{errors.cover}</span>}
          </div>

          {/* 3. Category & Tags Fields */}
          <div className="admin-blog-meta-grid" style={styles.metaGrid}>
            <div style={styles.sectionBlock}>
              <label htmlFor="blog-category-select" style={styles.fieldLabel}>
                Category
              </label>
              <input
                id="blog-category-select"
                list="blog-category-presets"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Choose or type a category..."
                style={styles.input}
              />
              <datalist id="blog-category-presets">
                {CATEGORY_PRESETS.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>

            <div style={styles.sectionBlock}>
              <label htmlFor="blog-tags-input" style={styles.fieldLabel}>
                Tags
              </label>
              <div style={styles.tagsBox}>
                {tags.map((tag) => (
                  <span key={tag} style={styles.tagChip}>
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      style={styles.tagRemoveBtn}
                      aria-label={`Remove ${tag}`}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
                <input
                  id="blog-tags-input"
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  onBlur={() => handleAddTag()}
                  placeholder={tags.length === 0 ? 'Type tag & press Enter (e.g. Next.js, SEO)...' : 'Add tag...'}
                  style={styles.tagInlineInput}
                />
              </div>
            </div>
          </div>

          {/* 4. Large Rich Text Editor */}
          <div style={styles.sectionBlock}>
            <label style={styles.fieldLabel}>
              Blog Content <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <BlogRichTextEditor
              value={content}
              onChange={handleContentChange}
              hasError={Boolean(errors.content)}
            />
            {errors.content && <span style={styles.errorText}>{errors.content}</span>}
          </div>

          {/* Bottom Action Footer (convenient on mobile and long articles) */}
          <div style={styles.bottomActionsRow}>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              style={styles.cancelBtn}
            >
              Cancel
            </button>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => handleSubmit(false)}
                disabled={savingAction !== null}
                style={styles.draftBtn}
              >
                <Save size={15} />
                <span>{savingAction === 'draft' ? 'Saving Draft...' : 'Save Draft'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleSubmit(true)}
                disabled={savingAction !== null}
                style={styles.publishBtn}
              >
                <Send size={15} />
                <span>{savingAction === 'publish' ? 'Publishing...' : 'Publish'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Page Header */}
      <div style={styles.header}>
        <div>
          <div style={styles.badge}>BLOG MANAGEMENT</div>
          <h1 style={styles.title}>Blog &amp; Insights Journal</h1>
          <p style={styles.subtitle}>
            Create rich formatted articles with headings, images, video embeds, and custom typography. Published articles go live immediately.
          </p>
        </div>
        <div style={styles.headerActions}>
          <Link href="/blog" target="_blank" rel="noopener noreferrer" style={styles.viewLiveBtn}>
            <Eye size={15} />
            <span>View Live Blog</span>
          </Link>
          <button
            type="button"
            onClick={openCreateEditor}
            style={styles.publishBtn}
          >
            <FilePlus2 size={16} />
            <span>Add New Blog</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div style={styles.listToolbar}>
        <div style={styles.searchWrap}>
          <Search size={15} color="#71717a" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search articles by title, category, or tag..."
            style={styles.searchInput}
          />
        </div>
        <div style={styles.toolbarBtns}>
          <button type="button" onClick={fetchPosts} style={styles.ghostBtn}>
            <RefreshCw size={14} />
            <span>Refresh</span>
          </button>
          <button type="button" onClick={handleSeedDefaults} style={styles.seedBtn}>
            <Sparkles size={14} />
            <span>Seed Starter Posts</span>
          </button>
        </div>
      </div>

      {/* Articles List */}
      <div style={styles.postsCard}>
        {loading ? (
          <div style={styles.emptyBox}>Loading blog articles...</div>
        ) : filteredPosts.length === 0 ? (
          <div style={styles.emptyBox}>
            <p style={{ margin: '0 0 14px', color: '#a1a1aa' }}>
              {searchTerm ? 'No articles match your search.' : 'No blog articles yet. Write your first post!'}
            </p>
            <button type="button" onClick={openCreateEditor} style={styles.publishBtn}>
              <FilePlus2 size={15} />
              <span>Write First Blog</span>
            </button>
          </div>
        ) : (
          <div style={styles.postList}>
            {filteredPosts.map((post) => (
              <div key={post.id} className="admin-blog-list-row" style={styles.postRow}>
                <div style={styles.postThumbWrap}>
                  {post.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.coverImageUrl}
                      alt={post.title}
                      style={styles.postThumb}
                    />
                  ) : (
                    <div style={styles.postThumbFallback}>No Cover</div>
                  )}
                </div>

                <div style={styles.postInfo}>
                  <div style={styles.postMetaTop}>
                    <span
                      style={{
                        ...styles.statusBadge,
                        background: post.published ? 'rgba(0, 208, 132, 0.14)' : 'rgba(250, 204, 21, 0.14)',
                        color: post.published ? '#4ade80' : '#facc15',
                        borderColor: post.published ? 'rgba(74, 222, 128, 0.35)' : 'rgba(250, 204, 21, 0.35)',
                      }}
                    >
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                    {post.category && (
                      <span style={styles.categoryTag}>{post.category}</span>
                    )}
                    <span style={styles.slugBadge}>/{post.slug}</span>
                  </div>

                  <h3 style={styles.postTitle}>{post.title}</h3>

                  {Array.isArray(post.tags) && post.tags.length > 0 && (
                    <div style={styles.rowTags}>
                      {post.tags.slice(0, 4).map((t) => (
                        <span key={t} style={styles.smallTag}>
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div style={styles.rowActions}>
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.rowIconBtn}
                    title="Preview article"
                  >
                    <Eye size={14} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openEditEditor(post)}
                    style={styles.editBtn}
                  >
                    <Pencil size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteId(post.id)}
                    style={styles.deleteBtn}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div style={styles.modalBackdrop} onClick={() => setDeleteId(null)}>
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 8px', color: '#fff', fontSize: '1.1rem' }}>
              Delete Article?
            </h3>
            <p style={{ margin: '0 0 20px', color: '#a1a1aa', fontSize: '0.88rem', lineHeight: 1.5 }}>
              This will permanently remove the article from the database and live blog.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                style={styles.cancelBtn}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                style={styles.confirmDeleteBtn}
              >
                {deleting ? 'Deleting...' : 'Delete Article'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '16px',
    flexWrap: 'wrap',
  },
  badge: {
    fontSize: '0.7rem',
    fontWeight: 800,
    color: '#00C2CB',
    letterSpacing: '0.08em',
    marginBottom: '6px',
  },
  title: {
    fontSize: '1.85rem',
    fontWeight: 800,
    color: '#fff',
    margin: '0 0 6px',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '0.875rem',
    color: '#9ca3af',
    margin: 0,
    maxWidth: '640px',
    lineHeight: 1.5,
  },
  headerActions: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  viewLiveBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '10px 16px',
    borderRadius: '8px',
    background: 'rgba(0, 194, 203, 0.1)',
    border: '1px solid rgba(0, 194, 203, 0.3)',
    color: '#00C2CB',
    textDecoration: 'none',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  editorTopBar: {
    position: 'sticky',
    top: '0',
    zIndex: 20,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    padding: '14px 18px',
    background: '#111111',
    border: '1px solid #262626',
    borderRadius: '12px',
  },
  topLeftGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  backBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 12px',
    borderRadius: '8px',
    border: '1px solid #2d2d2d',
    background: '#18181b',
    color: '#e4e4e7',
    fontSize: '0.84rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  statusGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusBadge: {
    fontSize: '0.72rem',
    fontWeight: 700,
    padding: '3px 9px',
    borderRadius: '999px',
    border: '1px solid transparent',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  modeCaption: {
    fontSize: '0.84rem',
    color: '#9ca3af',
    fontWeight: 500,
  },
  topActionGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
  },
  previewBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '9px 14px',
    borderRadius: '8px',
    border: '1px solid #2d2d2d',
    background: '#18181b',
    color: '#d4d4d8',
    textDecoration: 'none',
    fontSize: '0.84rem',
    fontWeight: 600,
  },
  draftBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '9px 16px',
    borderRadius: '8px',
    border: '1px solid #3f3f46',
    background: '#1f1f23',
    color: '#f4f4f5',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  publishBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '9px 18px',
    borderRadius: '8px',
    border: 'none',
    background: '#0066FF',
    color: '#ffffff',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  composerCard: {
    background: '#111111',
    border: '1px solid #222222',
    borderRadius: '14px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '22px',
  },
  sectionBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  labelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap',
  },
  fieldLabel: {
    fontSize: '0.85rem',
    fontWeight: 700,
    color: '#e4e4e7',
  },
  subLabel: {
    fontSize: '0.78rem',
    fontWeight: 600,
    color: '#9ca3af',
  },
  titleInput: {
    padding: '14px 16px',
    borderRadius: '10px',
    background: '#0a0a0a',
    border: '1px solid #2b2b2b',
    color: '#ffffff',
    fontSize: '1.25rem',
    fontWeight: 700,
    outline: 'none',
    width: '100%',
  },
  slugRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: '#0c0c0d',
    border: '1px solid #222',
    borderRadius: '8px',
    padding: '6px 10px',
  },
  slugPrefix: {
    fontSize: '0.78rem',
    color: '#71717a',
    fontFamily: 'monospace',
    whiteSpace: 'nowrap',
  },
  slugInput: {
    flex: 1,
    minWidth: '120px',
    background: 'transparent',
    border: 'none',
    color: '#00C2CB',
    fontSize: '0.8rem',
    fontFamily: 'monospace',
    outline: 'none',
  },
  uploadChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '7px',
    background: 'rgba(0, 194, 203, 0.12)',
    border: '1px solid rgba(0, 194, 203, 0.35)',
    color: '#00C2CB',
    fontSize: '0.78rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  coverGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(240px, 1.1fr) 1fr',
    gap: '16px',
    alignItems: 'stretch',
  },
  coverPreviewBox: {
    borderRadius: '10px',
    border: '1px dashed #2e2e2e',
    background: '#0a0a0a',
    minHeight: '175px',
    overflow: 'hidden',
    display: 'flex',
  },
  coverPreviewInner: {
    position: 'relative',
    width: '100%',
    height: '100%',
    minHeight: '175px',
  },
  coverPreviewImg: {
    width: '100%',
    height: '100%',
    maxHeight: '230px',
    objectFit: 'cover',
    display: 'block',
  },
  removeCoverBtn: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: 'none',
    background: 'rgba(0,0,0,0.75)',
    color: '#fff',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  coverPlaceholder: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '20px',
    textAlign: 'center',
    cursor: 'pointer',
  },
  coverInputCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '16px',
  },
  input: {
    padding: '10px 14px',
    borderRadius: '8px',
    background: '#0a0a0a',
    border: '1px solid #2b2b2b',
    color: '#fff',
    fontSize: '0.9rem',
    outline: 'none',
    width: '100%',
  },
  textarea: {
    padding: '10px 14px',
    borderRadius: '8px',
    background: '#0a0a0a',
    border: '1px solid #2b2b2b',
    color: '#fff',
    fontSize: '0.88rem',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'inherit',
    width: '100%',
  },
  tagsBox: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '6px',
    padding: '7px 10px',
    borderRadius: '8px',
    background: '#0a0a0a',
    border: '1px solid #2b2b2b',
    minHeight: '42px',
  },
  tagChip: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '3px 8px',
    borderRadius: '6px',
    background: 'rgba(0, 102, 255, 0.16)',
    border: '1px solid rgba(0, 102, 255, 0.35)',
    color: '#93c5fd',
    fontSize: '0.78rem',
    fontWeight: 600,
  },
  tagRemoveBtn: {
    background: 'transparent',
    border: 'none',
    color: '#93c5fd',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    padding: 0,
  },
  tagInlineInput: {
    flex: 1,
    minWidth: '140px',
    background: 'transparent',
    border: 'none',
    color: '#fff',
    fontSize: '0.85rem',
    outline: 'none',
  },
  bottomActionsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    paddingTop: '14px',
    borderTop: '1px solid #222',
  },
  cancelBtn: {
    padding: '9px 16px',
    borderRadius: '8px',
    border: '1px solid #333',
    background: 'transparent',
    color: '#a1a1aa',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  errorText: {
    color: '#f87171',
    fontSize: '0.8rem',
    fontWeight: 500,
  },
  listToolbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  searchWrap: {
    flex: 1,
    minWidth: '220px',
    maxWidth: '420px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '0 12px',
    borderRadius: '8px',
    background: '#111111',
    border: '1px solid #262626',
  },
  searchInput: {
    flex: 1,
    padding: '10px 0',
    background: 'transparent',
    border: 'none',
    color: '#fff',
    fontSize: '0.86rem',
    outline: 'none',
  },
  toolbarBtns: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  ghostBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '9px 14px',
    borderRadius: '8px',
    border: '1px solid #2c2c2c',
    background: '#151515',
    color: '#d4d4d8',
    fontSize: '0.83rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  seedBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '9px 14px',
    borderRadius: '8px',
    border: '1px solid rgba(0, 194, 203, 0.3)',
    background: 'rgba(0, 194, 203, 0.08)',
    color: '#00C2CB',
    fontSize: '0.83rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  postsCard: {
    background: '#111111',
    border: '1px solid #222222',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  emptyBox: {
    padding: '48px 20px',
    textAlign: 'center',
    color: '#888',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  postList: {
    display: 'flex',
    flexDirection: 'column',
  },
  postRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px 18px',
    borderBottom: '1px solid #1e1e1e',
    flexWrap: 'wrap',
  },
  postThumbWrap: {
    width: '96px',
    height: '62px',
    borderRadius: '8px',
    overflow: 'hidden',
    background: '#18181b',
    border: '1px solid #27272a',
    flexShrink: 0,
  },
  postThumb: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  postThumbFallback: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    color: '#71717a',
  },
  postInfo: {
    flex: 1,
    minWidth: '200px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  postMetaTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  categoryTag: {
    fontSize: '0.74rem',
    color: '#00C2CB',
    fontWeight: 600,
  },
  slugBadge: {
    fontSize: '0.72rem',
    color: '#71717a',
    fontFamily: 'monospace',
  },
  postTitle: {
    margin: 0,
    fontSize: '1rem',
    fontWeight: 700,
    color: '#f4f4f5',
    lineHeight: 1.35,
  },
  rowTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  smallTag: {
    fontSize: '0.72rem',
    color: '#9ca3af',
    background: '#18181b',
    padding: '2px 7px',
    borderRadius: '5px',
    border: '1px solid #27272a',
  },
  rowActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  rowIconBtn: {
    width: '34px',
    height: '34px',
    borderRadius: '8px',
    border: '1px solid #2c2c2c',
    background: '#18181b',
    color: '#d4d4d8',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
  },
  editBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '7px 12px',
    borderRadius: '8px',
    border: '1px solid rgba(0, 102, 255, 0.35)',
    background: 'rgba(0, 102, 255, 0.14)',
    color: '#60a5fa',
    fontSize: '0.82rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  deleteBtn: {
    width: '34px',
    height: '34px',
    borderRadius: '8px',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#f87171',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  modalBackdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.72)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    zIndex: 100,
  },
  modalCard: {
    width: '100%',
    maxWidth: '400px',
    background: '#141414',
    border: '1px solid #2c2c2c',
    borderRadius: '12px',
    padding: '22px',
  },
  confirmDeleteBtn: {
    padding: '9px 16px',
    borderRadius: '8px',
    border: 'none',
    background: '#dc2626',
    color: '#fff',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
};
