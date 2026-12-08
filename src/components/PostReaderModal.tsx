import { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Heart,
  MapPin,
  MessageSquare,
  Trash2,
  X,
} from 'lucide-react';
import { BlogPost, ReaderComment } from '../types';
import { ResilientImage } from './ResilientImage';

interface PostReaderModalProps {
  post: BlogPost | null;
  isBookmarked: boolean;
  claps: number;
  comments: ReaderComment[];
  onClose: () => void;
  onToggleBookmark: (id: string) => void;
  onAddClap: (id: string) => void;
  onAddComment: (postId: string, author: string, text: string) => void;
  onDeletePost?: (id: string) => void;
}

export function PostReaderModal({
  post,
  isBookmarked,
  claps,
  comments,
  onClose,
  onToggleBookmark,
  onAddClap,
  onAddComment,
  onDeletePost,
}: PostReaderModalProps) {
  const [copied, setCopied] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    if (!post) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [post, onClose]);

  if (!post) return null;

  const handleCopyCode = async () => {
    if (!post.codeSnippet) return;
    try {
      await navigator.clipboard.writeText(post.codeSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanText = noteText.trim();
    if (!cleanText) return;
    onAddComment(post.id, authorName.trim() || 'Reader', cleanText);
    setNoteText('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        {/* Top Sticky Reader Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 truncate">
            <span className="font-medium text-[#2563EB]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.date}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleBookmark(post.id)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark article'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[#2563EB]/10 text-[#2563EB]'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>

            {post.isUserCreated && onDeletePost && (
              <button
                type="button"
                onClick={() => {
                  onDeletePost(post.id);
                  onClose();
                }}
                aria-label="Delete custom post"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close article reader"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cover Image */}
        <div className="aspect-[16/9] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <ResilientImage
            src={post.coverImage}
            alt={post.coverAlt}
            fallbackTitle={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Editorial Body */}
        <div className="px-6 sm:px-10 py-8 max-w-[68ch] mx-auto">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>{post.location}</span>
            {post.coordinates && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-code tabular-nums">{post.coordinates}</span>
              </>
            )}
            {post.cameraNote && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-code tabular-nums">{post.cameraNote}</span>
              </>
            )}
          </div>

          <h2 className="font-editorial text-2xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 leading-tight [text-wrap:balance]">
            {post.title}
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {post.subtitle}
          </p>

          <div className="my-6 border-t border-slate-200 dark:border-slate-800" />

          <div className="space-y-5 text-[16px] leading-[1.7] text-slate-700 dark:text-slate-200">
            {post.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          {post.codeSnippet && (
            <div className="my-8 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#0F172A]">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-slate-950/60">
                <span className="font-code text-xs text-slate-300">
                  {post.codeSnippet.title}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 overflow-x-auto text-[13px] leading-relaxed font-code text-slate-100">
                <code>{post.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          {/* Appreciation Bar */}
          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onAddClap(post.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#2563EB] text-sm font-medium text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${
                  claps > 0 ? 'fill-[#2563EB] text-[#2563EB]' : 'text-slate-500'
                }`}
                aria-hidden="true"
              />
              <span>Appreciate Essay</span>
              <span className="font-code tabular-nums text-slate-500 dark:text-slate-400">
                {claps}
              </span>
            </button>

            <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">{comments.length} reader notes</span>
            </span>
          </div>

          {/* Reader Notes Section */}
          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Reader Notes
            </h3>

            <form onSubmit={handleSubmitNote} className="space-y-3 mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Your name (optional)"
                  aria-label="Your name"
                  className="px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                />
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Leave a question or travel tip for Bonnhi..."
                  aria-label="Leave a reader note"
                  required
                  className="sm:col-span-2 px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
                >
                  Post Note
                </button>
              </div>
            </form>

            {comments.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No reader notes yet. Start the conversation above.
              </p>
            ) : (
              <div className="space-y-3">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {comment.author}
                      </span>
                      <span>{comment.createdAt}</span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {comment.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
