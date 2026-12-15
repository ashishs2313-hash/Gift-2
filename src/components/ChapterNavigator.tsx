import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import {
  CHAPTERS,
  getAdjacentChapter,
  getChapterMeta,
  type AppView,
  type ChapterId,
} from '../utils/chapters';

interface ChapterNavigatorProps {
  currentChapter: ChapterId;
  onNavigate: (view: AppView) => void;
}

export function ChapterNavigator({
  currentChapter,
  onNavigate,
}: ChapterNavigatorProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const meta = getChapterMeta(currentChapter);
  const prevChapter = getAdjacentChapter(currentChapter, -1);
  const nextChapter = getAdjacentChapter(currentChapter, 1);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentChapter]);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed top-3 right-3 sm:top-4 sm:right-5 z-50 flex flex-col items-end"
    >
      {/* Solid dark backing — intentionally no backdrop-filter over WebGL canvases */}
      <nav
        aria-label="FOR AMMA chapter navigation"
        className="flex items-center gap-0.5 rounded-lg border border-white/15 bg-[#0a0a0c]/95 p-1 text-xs text-[#F4EDE2] shadow-lg"
      >
        <button
          type="button"
          onClick={() => onNavigate('cover')}
          aria-label="Back to For Amma overview"
          title="Back to For Amma overview"
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[#C8C0B4] transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B784]"
        >
          <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Overview</span>
        </button>

        <span className="h-4 w-px bg-white/12" aria-hidden="true" />

        <button
          type="button"
          disabled={!prevChapter}
          onClick={() => prevChapter && onNavigate(prevChapter)}
          aria-label="Previous chapter"
          title="Previous chapter"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#C8C0B4] transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B784]"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-haspopup="menu"
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium text-[#FBF7F0] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B784]"
        >
          <span className="font-mono-tabular text-[#D8B784]">
            {meta.indexLabel}/04
          </span>
          <span className="hidden xs:inline sm:inline">{meta.title}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[#9C9488] transition-transform duration-150 ${
              menuOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          disabled={!nextChapter}
          onClick={() => nextChapter && onNavigate(nextChapter)}
          aria-label="Next chapter"
          title="Next chapter"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#C8C0B4] transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B784]"
        >
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </nav>

      {menuOpen && (
        <div
          role="menu"
          aria-label="Select chapter"
          className="mt-2 w-64 rounded-xl border border-white/15 bg-[#0c0c0f] p-1.5 shadow-2xl"
        >
          {CHAPTERS.map((chapter) => {
            const active = chapter.id === currentChapter;
            return (
              <button
                key={chapter.id}
                role="menuitem"
                type="button"
                onClick={() => onNavigate(chapter.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B784] ${
                  active
                    ? 'bg-[#D8B784]/15 text-[#FBF7F0]'
                    : 'text-[#C8C0B4] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono-tabular text-[#D8B784] shrink-0">
                    {chapter.indexLabel}
                  </span>
                  <span className="truncate font-medium">{chapter.title}</span>
                </span>
                <span className="text-[11px] text-[#8D857A] whitespace-nowrap shrink-0">
                  {chapter.shortTitle === chapter.title ? chapter.medium.split(' ')[0] : chapter.medium.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
