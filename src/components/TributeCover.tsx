import { ArrowRight } from 'lucide-react';
import { CHAPTERS, type ChapterId } from '../utils/chapters';

interface TributeCoverProps {
  onSelectChapter: (id: ChapterId) => void;
}

function ChapterArtwork({ id }: { id: ChapterId }) {
  if (id === 'lovelanguage') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0809] px-6">
        <svg
          viewBox="0 0 360 190"
          className="h-full max-h-44 w-full max-w-[340px] text-rose-300/75 transition-transform duration-500 group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="180" cy="82" r="56" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.8" />
          <ellipse cx="180" cy="80" rx="23" ry="44" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.95" transform="rotate(-38 180 80)" />
          <ellipse cx="180" cy="80" rx="23" ry="44" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.95" transform="rotate(38 180 80)" />
          <ellipse cx="180" cy="80" rx="19" ry="40" stroke="currentColor" strokeOpacity="0.65" strokeWidth="0.95" transform="rotate(-14 180 80)" />
          <ellipse cx="180" cy="80" rx="19" ry="40" stroke="currentColor" strokeOpacity="0.65" strokeWidth="0.95" transform="rotate(14 180 80)" />
          <ellipse cx="180" cy="80" rx="12.5" ry="27" stroke="#F8D2DC" strokeOpacity="0.85" strokeWidth="1" />
          <path d="M180 120 C180 135 177 146 172 156" stroke="#9FC3A5" strokeOpacity="0.58" strokeWidth="1.05" />
          <path d="M178 139 C165 136 159 129 155 122 C165 123 172 129 178 139 Z" stroke="#9FC3A5" strokeOpacity="0.52" strokeWidth="0.95" />
          <text
            x="180"
            y="176"
            textAnchor="middle"
            fill="#F4EDE2"
            fillOpacity="0.58"
            fontSize="11"
            letterSpacing="1.8"
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontStyle="italic"
          >
            I love you · Je t’aime · 愛してる · నేను నిన్ను ప్రేమిస్తున్నాను
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#07070b] px-6">
      <svg
        viewBox="0 0 360 190"
        className="h-full max-h-44 w-full max-w-[340px] text-[#D8B784]/80 transition-transform duration-500 group-hover:scale-105"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="180" cy="95" rx="108" ry="44" stroke="currentColor" strokeOpacity="0.22" strokeWidth="0.85" transform="rotate(-10 180 95)" />
        <ellipse cx="180" cy="95" rx="108" ry="44" stroke="#F4A8B8" strokeOpacity="0.24" strokeWidth="0.85" transform="rotate(12 180 95)" />
        <circle cx="122" cy="100" r="18" fill="#F4A8B8" fillOpacity="0.18" />
        <circle cx="122" cy="100" r="5" fill="#FDE4EA" />
        <circle cx="238" cy="90" r="18" fill="#D8B784" fillOpacity="0.2" />
        <circle cx="238" cy="90" r="5" fill="#FFF3DC" />
        <path d="M128 99 C162 85 198 104 232 91" stroke="#F4EDE2" strokeOpacity="0.35" strokeWidth="0.9" strokeDasharray="3 4" />
        <circle cx="64" cy="46" r="1.2" fill="#F4EDE2" fillOpacity="0.55" />
        <circle cx="294" cy="54" r="1.4" fill="#F4EDE2" fillOpacity="0.45" />
        <circle cx="268" cy="152" r="1.2" fill="#F4EDE2" fillOpacity="0.5" />
        <circle cx="94" cy="146" r="1.4" fill="#F4EDE2" fillOpacity="0.4" />
        <text
          x="122"
          y="132"
          textAnchor="middle"
          fill="#F4EDE2"
          fillOpacity="0.62"
          fontSize="10"
          letterSpacing="2.4"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          YOU
        </text>
        <text
          x="238"
          y="122"
          textAnchor="middle"
          fill="#F4EDE2"
          fillOpacity="0.62"
          fontSize="10"
          letterSpacing="2.4"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          ME
        </text>
      </svg>
    </div>
  );
}

export function TributeCover({ onSelectChapter }: TributeCoverProps) {
  return (
    <div className="min-h-dvh w-full bg-[#050505] text-[#F4EDE2]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050505]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-editorial text-xl font-medium tracking-wide text-[#F4EDE2] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B784] rounded"
          >
            For Amma
          </button>

          <nav
            aria-label="Chapters"
            className="hidden md:flex items-center gap-7 text-sm text-[#B8AFA3]"
          >
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                className="transition-colors hover:text-[#F4EDE2] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B784] rounded py-1"
              >
                {chapter.title}
              </button>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectChapter('lovelanguage')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D8B784] px-4 py-2 text-xs font-semibold text-[#0B0907] transition-colors hover:bg-[#E5C99C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              <span>Begin Journey</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 pb-20 pt-10 sm:pt-14 lg:pt-16">
        {/* Split-Screen Editorial Hero */}
        <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div className="flex flex-col justify-between py-2">
            <div>
              <p className="text-sm text-[#B8AFA3]">
                A Digital Tribute · Four Interactive Chapters
              </p>

              <h1
                className="font-editorial mt-4 text-[clamp(2.75rem,5vw,4.25rem)] font-normal leading-[1.06] tracking-tight text-[#FBF7F0]"
                style={{ textWrap: 'balance' }}
              >
                Four quiet worlds, made for Amma.
              </h1>

              <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-[#C8C0B4]">
                Every piece here was crafted independently—a 3D flower written in 117 languages,
                stardust settling into her eyes, a quiet scroll story of standing together, and
                two souls meeting to open a personal letter. Walk through them in sequence or step
                directly into any chapter.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectChapter('lovelanguage')}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#D8B784] px-6 py-3 text-sm font-semibold text-[#0B0907] transition-colors hover:bg-[#E5C99C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                >
                  <span>Begin Chapter 01</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectChapter('souls')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-[#F4EDE2] transition-colors hover:border-[#D8B784]/60 hover:text-[#FBF7F0] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B784]"
                >
                  <span>Read Amma’s Letter</span>
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-white/[0.08] pt-6">
              <div className="grid grid-cols-3 gap-6 text-sm">
                <div>
                  <div className="font-mono-tabular text-lg font-medium text-[#FBF7F0]">
                    04
                  </div>
                  <div className="mt-0.5 text-xs text-[#9C9488]">
                    Interactive Chapters
                  </div>
                </div>
                <div>
                  <div className="font-mono-tabular text-lg font-medium text-[#FBF7F0]">
                    117
                  </div>
                  <div className="mt-0.5 text-xs text-[#9C9488]">
                    Languages of Love
                  </div>
                </div>
                <div>
                  <div className="font-mono-tabular text-lg font-medium text-[#FBF7F0]">
                    22,186
                  </div>
                  <div className="mt-0.5 text-xs text-[#9C9488]">
                    Text Petals in 3D
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0B0A] min-h-[340px] lg:min-h-[460px]">
            <img
              src="/assets/aistudio/IMG-20261029-WA0012_66d491ca.jpg"
              alt="Amma smiling warmly in soft natural sunlight"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/15 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-editorial italic text-xl leading-snug text-[#FBF7F0]">
                “If I had to find my way through life all over again, I’d still find my way to
                you.”
              </p>
            </div>
          </div>
        </section>

        {/* Curated Four-Chapter Index */}
        <section
          aria-labelledby="chapters-heading"
          className="mt-16 border-t border-white/[0.08] pt-12"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="chapters-heading"
                className="font-editorial text-3xl font-normal text-[#FBF7F0]"
              >
                The Four Chapters
              </h2>
              <p className="mt-1 text-sm text-[#A8A095]">
                Each chapter preserves its full original shaders, photography, and interactions.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onSelectChapter(chapter.id)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0A09] text-left transition-colors duration-200 hover:border-[#D8B784]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B784]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-black">
                  {chapter.previewImage ? (
                    <>
                      <img
                        src={chapter.previewImage}
                        alt={chapter.previewAlt ?? chapter.title}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                          chapter.id === 'together'
                            ? 'object-[50%_26%]'
                            : chapter.id === 'eyes'
                              ? 'object-[46%_52%]'
                              : 'object-center'
                        }`}
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/70 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <ChapterArtwork id={chapter.id} />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#9C9488]">
                      <span className="font-mono-tabular text-[#D8B784]">
                        {chapter.indexLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.medium}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.durationOrMode}</span>
                    </div>

                    <h3 className="font-editorial mt-2.5 text-2xl font-normal text-[#FBF7F0] transition-colors group-hover:text-[#E8CFA6]">
                      {chapter.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#B5ADA1]">
                      {chapter.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#D8B784]">
                    <span>Open Chapter {chapter.indexLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
