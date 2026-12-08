import { useEffect, useState } from 'react';
import { Eye, PenLine, X } from 'lucide-react';
import { COVER_PRESETS } from '../data/content';
import { BlogPost, PostCategory } from '../types';
import { ResilientImage } from './ResilientImage';

interface PostComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (post: BlogPost) => void;
}

export function PostComposerModal({
  isOpen,
  onClose,
  onPublish,
}: PostComposerModalProps) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<PostCategory>('Travel Dispatches');
  const [location, setLocation] = useState('Kyoto, Japan');
  const [body, setBody] = useState('');
  const [codeBlock, setCodeBlock] = useState('');
  const [selectedCoverIndex, setSelectedCoverIndex] = useState(0);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedCover = COVER_PRESETS[selectedCoverIndex] ?? COVER_PRESETS[0];
  const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;
  const estimatedReadMin = Math.max(1, Math.ceil(wordCount / 180));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const paragraphs = body
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const today = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: '2-digit',
      year: 'numeric',
    });

    const newPost: BlogPost = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      subtitle:
        subtitle.trim() ||
        'Field notes written on the road between classes and train stations.',
      category,
      date: today,
      readTime: `${estimatedReadMin} min read`,
      location: location.trim() || 'On the road',
      coordinates: '',
      coverImage: selectedCover.url,
      coverAlt: selectedCover.alt,
      isUserCreated: true,
      paragraphs: paragraphs.length > 0 ? paragraphs : [body.trim()],
      ...(codeBlock.trim()
        ? {
            codeSnippet: {
              title: 'fieldNote.js',
              language: 'javascript',
              code: codeBlock.trim(),
            },
          }
        : {}),
    };

    onPublish(newPost);
    setTitle('');
    setSubtitle('');
    setBody('');
    setCodeBlock('');
    setPreviewMode(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Write a new blog post"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <h2 className="font-editorial text-xl font-semibold text-slate-900 dark:text-slate-100">
              New Journal Entry
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {wordCount} words · {estimatedReadMin} min read
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => setPreviewMode(false)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  !previewMode
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode(true)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  previewMode
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Preview</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close post composer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {previewMode ? (
          <div className="p-6 sm:p-8 max-w-[66ch] mx-auto">
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 mb-6">
              <ResilientImage
                src={selectedCover.url}
                alt={selectedCover.alt}
                fallbackTitle={title || 'Draft Cover'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">
              <span className="text-[#2563EB] font-medium">{category}</span>
              <span className="mx-2">·</span>
              <span>{location || 'On the road'}</span>
              <span className="mx-2">·</span>
              <span>{estimatedReadMin} min read</span>
            </div>
            <h3 className="font-editorial text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {title || 'Untitled Dispatch'}
            </h3>
            {subtitle && (
              <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
                {subtitle}
              </p>
            )}
            <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-200 leading-relaxed">
              {(body.trim()
                ? body.split(/\n\s*\n/).filter(Boolean)
                : ['Start writing in Edit mode to preview your essay here.']
              ).map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {codeBlock.trim() && (
              <pre className="mt-6 p-4 rounded-xl bg-[#0F172A] text-slate-100 font-code text-xs overflow-x-auto">
                <code>{codeBlock}</code>
              </pre>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="post-category"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Journal Section
                </label>
                <select
                  id="post-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PostCategory)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                >
                  <option value="Travel Dispatches">Travel Dispatches</option>
                  <option value="Coding & Pedagogy">Coding & Pedagogy</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="post-location"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  City / Location
                </label>
                <input
                  id="post-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Kyoto, Japan"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="post-title"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Headline
              </label>
              <input
                id="post-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Debugging Async Queues on the Night Train to Sapporo"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="post-subtitle"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Lead Summary
              </label>
              <input
                id="post-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="One crisp sentence summarizing the story or lesson"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
                Cover Photograph
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {COVER_PRESETS.map((preset, idx) => {
                  const active = idx === selectedCoverIndex;
                  return (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setSelectedCoverIndex(idx)}
                      className={`group rounded-lg overflow-hidden border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#2563EB] ring-2 ring-[#2563EB]/25'
                          : 'border-slate-200 dark:border-slate-700 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <ResilientImage
                          src={preset.url}
                          alt={preset.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="block px-2 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate">
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="post-body"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Essay Prose (separate paragraphs with a blank line)
              </label>
              <textarea
                id="post-body"
                required
                rows={6}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Share what you taught, where you traveled, or what broke in production..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 leading-relaxed focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="post-code"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Optional Code Snippet
              </label>
              <textarea
                id="post-code"
                rows={4}
                value={codeBlock}
                onChange={(e) => setCodeBlock(e.target.value)}
                placeholder="function example() { return 'Optional snippet'; }"
                spellCheck={false}
                className="w-full px-3.5 py-2.5 font-code text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-[#0F172A] text-slate-100 focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
              >
                Publish Post
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
