import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Compass,
  MapPin,
  Moon,
  PenLine,
  Search,
  Send,
  Sun,
} from 'lucide-react';
import { Header } from './components/Header';
import { InteractiveClassroom } from './components/InteractiveClassroom';
import { PostComposerModal } from './components/PostComposerModal';
import { PostReaderModal } from './components/PostReaderModal';
import { ResilientImage } from './components/ResilientImage';
import { TravelAtlas } from './components/TravelAtlas';
import { HERO_WORKSPACE_IMAGE, INITIAL_POSTS, STUDENT_NOTES } from './data/content';
import { BlogPost, PostCategory, ReaderComment } from './types';

type FilterTab = 'All Posts' | PostCategory | 'Bookmarked';

const STORAGE_KEYS = {
  customPosts: 'bonnhi_custom_posts_v1',
  bookmarks: 'bonnhi_bookmarks_v1',
  claps: 'bonnhi_claps_v1',
  comments: 'bonnhi_comments_v1',
  theme: 'bonnhi_theme_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.theme, false)
  );
  const [customPosts, setCustomPosts] = useState<BlogPost[]>(() =>
    readStorage<BlogPost[]>(STORAGE_KEYS.customPosts, [])
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, ['kyoto-dawn-recursion'])
  );
  const [clapsByPost, setClapsByPost] = useState<Record<string, number>>(() =>
    readStorage<Record<string, number>>(STORAGE_KEYS.claps, {
      'kyoto-dawn-recursion': 24,
      'ella-train-offline-first': 18,
      'lisbon-state-machines': 31,
    })
  );
  const [commentsByPost, setCommentsByPost] = useState<
    Record<string, ReaderComment[]>
  >(() =>
    readStorage<Record<string, ReaderComment[]>>(STORAGE_KEYS.comments, {
      'kyoto-dawn-recursion': [
        {
          id: 'seed-c1',
          postId: 'kyoto-dawn-recursion',
          author: 'Nadia K.',
          text: 'Writing the garden wall base case first finally made tree recursion click for my study group.',
          createdAt: 'October 16, 2026',
        },
      ],
    })
  );

  const [activeFilter, setActiveFilter] = useState<FilterTab>('All Posts');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);

  // Interactive Say Hello / Dispatch subscription state
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(darkMode));
    } catch {
      // Storage unavailable
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customPosts, JSON.stringify(customPosts));
    } catch {
      // Storage unavailable
    }
  }, [customPosts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {
      // Storage unavailable
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.claps, JSON.stringify(clapsByPost));
    } catch {
      // Storage unavailable
    }
  }, [clapsByPost]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(commentsByPost));
    } catch {
      // Storage unavailable
    }
  }, [commentsByPost]);

  const allPosts = useMemo(
    () => [...customPosts, ...INITIAL_POSTS],
    [customPosts]
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allPosts.filter((post) => {
      if (activeFilter === 'Bookmarked' && !bookmarks.includes(post.id)) {
        return false;
      }
      if (
        (activeFilter === 'Coding & Pedagogy' ||
          activeFilter === 'Travel Dispatches') &&
        post.category !== activeFilter
      ) {
        return false;
      }
      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.subtitle.toLowerCase().includes(query) ||
        post.location.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query)
      );
    });
  }, [allPosts, activeFilter, bookmarks, searchQuery]);

  const activePost = useMemo(
    () => allPosts.find((p) => p.id === activePostId) ?? null,
    [allPosts, activePostId]
  );

  const handleToggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddClap = (id: string) => {
    setClapsByPost((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  };

  const handleAddComment = (postId: string, author: string, text: string) => {
    const newComment: ReaderComment = {
      id: `c-${Date.now()}`,
      postId,
      author,
      text,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric',
      }),
    };
    setCommentsByPost((prev) => ({
      ...prev,
      [postId]: [newComment, ...(prev[postId] ?? [])],
    }));
  };

  const handlePublishPost = (newPost: BlogPost) => {
    setCustomPosts((prev) => [newPost, ...prev]);
    setActiveFilter('All Posts');
    setActivePostId(newPost.id);
  };

  const handleDeleteCustomPost = (id: string) => {
    setCustomPosts((prev) => prev.filter((p) => p.id !== id));
    setBookmarks((prev) => prev.filter((b) => b !== id));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim()) return;
    setContactSent(true);
    setContactEmail('');
    setContactMessage('');
  };

  const filterTabs: FilterTab[] = [
    'All Posts',
    'Coding & Pedagogy',
    'Travel Dispatches',
    'Bookmarked',
  ];

  const marqueeItems = [
    'algorithms & trees',
    'kyoto field notes',
    'typescript state machines',
    'highland train routes',
    'pair programming',
    'lisbon mornings',
    'offline-first tools',
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100 transition-colors">
      <Header onOpenComposer={() => setComposerOpen(true)} />

      <main>
        {/* Split-Screen Editorial Hero */}
        <section className="pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="max-w-[1200px] mx-auto px-6">
            {/* Subtle Hero Utility Strip: Location & Theme Toggle (placed outside header per contract) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>Currently writing from Kyoto &amp; Colombo</span>
                <span aria-hidden="true">·</span>
                <span>Coding Instructor &amp; Traveler</span>
              </div>

              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label={darkMode ? 'Switch to light paper theme' : 'Switch to dark slate theme'}
                className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {darkMode ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                    <span>Light Paper</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                    <span>Dark Slate</span>
                  </>
                )}
              </button>
            </div>

            {/* Two-Column Split with Equal-Height Stretch */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#2563EB] tracking-wide mb-4">
                  Bonnhi · Personal Journal &amp; Studio
                </p>

                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight leading-[1.08] text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                  Teaching code across time zones and train platforms.
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[54ch]">
                  I am Bonnhi—a software engineering instructor, curriculum builder, and slow traveler. This is my living notebook of JavaScript lessons, system design essays, and field dispatches from the road.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#journal"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] rounded-lg transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Read the Journal</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#teaching"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Try Interactive Lesson</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[320px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                  <ResilientImage
                    src={HERO_WORKSPACE_IMAGE}
                    alt="Bonnhi coding at a sunlit coastal window desk with coffee and notebook"
                    fallbackTitle="Bonnhi — Coastal Workspace"
                    className="w-full h-full lg:h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Proof Strip Directly Below Split Hero */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-200 dark:border-slate-800">
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  1,400+
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Students mentored across 14 cohorts
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  18
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Countries taught &amp; coded from
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {allPosts.length}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Published technical &amp; travel essays
                </p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  6 yrs
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Teaching full-stack engineering
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 py-3 overflow-hidden select-none"
        >
          <div className="animate-marquee text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={index} className="inline-flex items-center">
                <span className="px-5">{item}</span>
                <span className="text-slate-300 dark:text-slate-700">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Section 1: Editorial Blog & Field Journal */}
        <section id="journal" className="py-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-[#2563EB] tracking-wide mb-2">
                  The Blog Journal
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                  Essays on teaching software and traveling slow.
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Search Input */}
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search topic or city..."
                    aria-label="Search blog posts"
                    className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setComposerOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PenLine className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>New Entry</span>
                </button>
              </div>
            </div>

            {/* Interactive Segmented Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div
                role="tablist"
                aria-label="Filter journal posts"
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800/80 rounded-lg"
              >
                {filterTabs.map((tab) => {
                  const isActive = activeFilter === tab;
                  const count =
                    tab === 'All Posts'
                      ? allPosts.length
                      : tab === 'Bookmarked'
                      ? bookmarks.length
                      : allPosts.filter((p) => p.category === tab).length;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {tab} <span className="tabular-nums opacity-70">({count})</span>
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Showing {filteredPosts.length} of {allPosts.length} dispatches
              </span>
            </div>

            {/* Asymmetric Editorial Bento Grid */}
            {filteredPosts.length === 0 ? (
              <div className="p-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center">
                <Compass
                  className="w-8 h-8 text-slate-400 mx-auto mb-3"
                  aria-hidden="true"
                />
                <h3 className="font-editorial text-xl font-semibold text-slate-900 dark:text-slate-100">
                  No matching entries found
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  Try clearing your search or switching back to all posts.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('All Posts');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post, idx) => {
                  const isFeatured =
                    idx === 0 &&
                    activeFilter === 'All Posts' &&
                    !searchQuery.trim() &&
                    filteredPosts.length > 2;
                  const isBookmarked = bookmarks.includes(post.id);

                  return (
                    <article
                      key={post.id}
                      className={`group flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden transition-all hover:border-slate-300 dark:hover:border-slate-700 ${
                        isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActivePostId(post.id)}
                        className="text-left flex-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                      >
                        <div
                          className={`w-full overflow-hidden bg-slate-100 dark:bg-slate-800 ${
                            isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                          }`}
                        >
                          <ResilientImage
                            src={post.coverImage}
                            alt={post.coverAlt}
                            fallbackTitle={post.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>

                        <div className="p-6 flex-1 flex flex-col">
                          {/* Zero-Pill Unboxed Metadata */}
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2.5">
                            <span className="font-medium text-[#2563EB]">
                              {post.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{post.location}</span>
                            <span aria-hidden="true">·</span>
                            <span>{post.readTime}</span>
                          </div>

                          <h3
                            className={`font-editorial font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] transition-colors [text-wrap:balance] ${
                              isFeatured
                                ? 'text-2xl sm:text-3xl leading-snug'
                                : 'text-xl leading-snug'
                            }`}
                          >
                            {post.title}
                          </h3>

                          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                            {post.subtitle}
                          </p>
                        </div>
                      </button>

                      {/* Card Footer Action Row */}
                      <div className="px-6 py-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                        <span>{post.date}</span>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleToggleBookmark(post.id)}
                            aria-label={
                              isBookmarked
                                ? `Remove ${post.title} from saved`
                                : `Save ${post.title}`
                            }
                            className={`inline-flex items-center gap-1 py-1 px-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer ${
                              isBookmarked
                                ? 'text-[#2563EB] font-medium'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            <Bookmark
                              className={`w-3.5 h-3.5 ${
                                isBookmarked ? 'fill-current' : ''
                              }`}
                              aria-hidden="true"
                            />
                            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setActivePostId(post.id)}
                            className="font-medium text-slate-900 dark:text-slate-100 hover:text-[#2563EB] transition-colors cursor-pointer"
                          >
                            Read Essay
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Interactive Coding Classroom */}
        <InteractiveClassroom />

        {/* Section 3: Travel Atlas & Photography Lightbox */}
        <TravelAtlas />

        {/* Section 4: About Bonnhi & Student Outcomes */}
        <section
          id="about"
          className="py-20 border-t border-slate-200 dark:border-slate-800"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#2563EB] tracking-wide mb-2">
                  About Bonnhi
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                  Clear mental models, one backpack, zero fluff.
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
                <p>
                  After six years building frontend architecture and teaching intensive engineering cohorts, I traded a permanent desk for a lightweight carry-on and a 14-inch laptop.
                </p>
                <p>
                  Whether I am helping a student trace their first recursive function from a Kyoto coffee counter or reviewing pull requests on a highland railway in Sri Lanka, my rule stays the same: strip away intimidating jargon until the underlying idea feels obvious.
                </p>
                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                  <span>01. TypeScript &amp; React Architecture</span>
                  <span>02. Data Structures on Paper</span>
                  <span>03. Asynchronous Mentorship</span>
                </div>
              </div>
            </div>

            {/* 3-Column Student Notes Grid */}
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
                Notes from Past Cohorts
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {STUDENT_NOTES.map((note) => (
                  <blockquote
                    key={note.id}
                    className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-6"
                  >
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      &ldquo;{note.quote}&rdquo;
                    </p>
                    <footer className="pt-4 border-t border-slate-100 dark:border-slate-800">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {note.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {note.role}
                      </p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                        {note.cohort}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Editorial Footer with Working Dispatch / Coffee Note Form */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="font-editorial text-2xl font-semibold text-slate-900 dark:text-slate-100">
                Bonnhi
              </span>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
                Monthly dispatches on teaching code, travel routes, and new interactive lessons—never spam.
              </p>
              <div className="mt-6 flex flex-wrap gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
                <a href="#journal" className="hover:text-slate-900 dark:hover:text-white">
                  Journal
                </a>
                <a href="#teaching" className="hover:text-slate-900 dark:hover:text-white">
                  Classroom
                </a>
                <a href="#travels" className="hover:text-slate-900 dark:hover:text-white">
                  Travel Atlas
                </a>
                <a href="#about" className="hover:text-slate-900 dark:hover:text-white">
                  About
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              {contactSent ? (
                <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Note received—thank you for writing!
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      You are subscribed to the next monthly field dispatch, and Bonnhi will reply as soon as the next train pulls in.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSent(false)}
                      className="mt-3 text-xs font-medium text-[#2563EB] hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Join the field notes list or say hello
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-label="Email address"
                      className="px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                    />
                    <input
                      type="text"
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Question, cohort inquiry, or city tip..."
                      aria-label="Short message"
                      className="px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send Note</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>© {new Date().getFullYear()} Bonnhi. All essays and photography.</span>
            <span>Built for curious learners &amp; fellow travelers.</span>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <PostReaderModal
        post={activePost}
        isBookmarked={activePost ? bookmarks.includes(activePost.id) : false}
        claps={activePost ? clapsByPost[activePost.id] ?? 0 : 0}
        comments={activePost ? commentsByPost[activePost.id] ?? [] : []}
        onClose={() => setActivePostId(null)}
        onToggleBookmark={handleToggleBookmark}
        onAddClap={handleAddClap}
        onAddComment={handleAddComment}
        onDeletePost={handleDeleteCustomPost}
      />

      <PostComposerModal
        isOpen={composerOpen}
        onClose={() => setComposerOpen(false)}
        onPublish={handlePublishPost}
      />
    </div>
  );
}
