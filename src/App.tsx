import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ChapterNavigator } from './components/ChapterNavigator';
import { TributeCover } from './components/TributeCover';
import {
  getChapterMeta,
  parseViewFromSearch,
  type AppView,
} from './utils/chapters';

const LoveLanguageApp = lazy(() => import('../Lovelanguage/src/App'));
const EyesApp = lazy(() => import('../eyes/src/App'));
const TogetherApp = lazy(() => import('../togetherr/src/App'));
const SoulsApp = lazy(() => import('../Soullss/src/App'));

function ChapterLoadingFallback() {
  return (
    <div className="flex h-dvh w-full items-center justify-center bg-black text-[#C8C0B4]">
      <span className="font-editorial italic text-xl tracking-wide">
        Opening chapter…
      </span>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<AppView>(() => {
    if (typeof window === 'undefined') return 'cover';
    return parseViewFromSearch(window.location.search);
  });

  // Sync browser document classes, title, and scroll behavior per active experience
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    html.classList.remove('viewport-locked', 'chapter-together');
    body.classList.remove(
      'viewport-locked',
      'chapter-lovelanguage',
      'chapter-eyes',
      'chapter-together',
      'chapter-souls',
    );

    if (view === 'cover') {
      document.title = 'FOR AMMA — Four Interactive Experiences';
    } else {
      const meta = getChapterMeta(view);
      document.title = `${meta.title} — FOR AMMA`;
      body.classList.add(`chapter-${view}`);
      if (meta.viewportLocked) {
        html.classList.add('viewport-locked');
        body.classList.add('viewport-locked');
      } else if (view === 'together') {
        html.classList.add('chapter-together');
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  const handleNavigate = useCallback((nextView: AppView) => {
    setView(nextView);
    const url = new URL(window.location.href);
    if (nextView === 'cover') {
      url.searchParams.delete('chapter');
      url.searchParams.delete('autostart');
    } else {
      url.searchParams.set('chapter', nextView);
      url.searchParams.delete('autostart');
    }
    // Clear chapter-specific query params when switching chapters cleanly
    url.searchParams.delete('t');
    url.searchParams.delete('paused');
    url.searchParams.delete('controls');
    url.searchParams.delete('compare');
    url.searchParams.delete('p');
    url.searchParams.delete('progress');
    url.searchParams.delete('phase');
    window.history.replaceState({}, '', url.pathname + url.search);
  }, []);

  if (view === 'cover') {
    return (
      <div data-active-view="cover">
        <TributeCover onSelectChapter={handleNavigate} />
      </div>
    );
  }

  return (
    <div data-active-view={view} className="relative min-h-dvh w-full">
      <ChapterNavigator currentChapter={view} onNavigate={handleNavigate} />

      <Suspense fallback={<ChapterLoadingFallback />}>
        {view === 'lovelanguage' && <LoveLanguageApp />}
        {view === 'eyes' && <EyesApp />}
        {view === 'together' && <TogetherApp />}
        {view === 'souls' && <SoulsApp />}
      </Suspense>
    </div>
  );
}
