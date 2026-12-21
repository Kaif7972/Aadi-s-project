import { useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, LockOpen } from 'lucide-react';
import { QUIET_SECRET, SHAYARI_LIST } from '../data/surpriseData';

interface ShayariViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onRevealSecret: () => void;
}

export function ShayariView({
  favoriteIds,
  onToggleFavorite,
  onRevealSecret,
}: ShayariViewProps) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [secretRevealed, setSecretRevealed] = useState(false);

  const featured = SHAYARI_LIST[featuredIndex];
  const isFeaturedFav = favoriteIds.includes(featured.id);

  const handleOpenSecret = () => {
    if (!secretRevealed) {
      setSecretRevealed(true);
      onRevealSecret();
    }
  };

  return (
    <div className="animate-fade-lift space-y-10 pb-8 lg:space-y-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-[13px] text-[#6B564C]">
            <span>Ansuni baatein</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Lafzon ke beech padhna</span>
          </p>
          <h1 className="font-display text-balance mt-1.5 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.12] font-semibold text-[#2D221D]">
            Kuch baatein jo maine kabhi seedhe nahi kahin
          </h1>
        </div>
        <p className="text-xs text-[#6B564C] tabular-nums">
          {favoriteIds.length} pasand · {SHAYARI_LIST.length} shayari
        </p>
      </div>

      {/* Featured interactive couplet spotlight */}
      <section
        aria-label="Khaas shayari"
        className="rounded-3xl bg-[#FFFBF7] p-6 stationery-shadow sm:p-9 lg:p-11"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#EEDBC9] pb-4 text-xs text-[#6B564C] tabular-nums">
          <span>
            {featured.number} · {featured.mood}
          </span>
          <button
            type="button"
            onClick={() => onToggleFavorite(featured.id)}
            aria-pressed={isFeaturedFav}
            aria-label={isFeaturedFav ? 'Saved lines se hatao' : 'Ye shayari save karo'}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846] ${
              isFeaturedFav
                ? 'bg-[#FDECE0] text-[#D96846]'
                : 'text-[#6B564C] hover:bg-[#FFF6EE] hover:text-[#2D221D]'
            }`}
          >
            <Heart
              className="h-4 w-4"
              fill={isFeaturedFav ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{isFeaturedFav ? 'Pasand kiya' : 'Save karo'}</span>
          </button>
        </div>

        <div className="mx-auto max-w-2xl py-8 text-center sm:py-10">
          <div className="font-display space-y-2 text-[clamp(1.3rem,2.6vw,1.8rem)] leading-[1.6] italic text-[#2D221D]">
            {featured.lines.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#6B564C]">
            {featured.meaning}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#EEDBC9] pt-5">
          <button
            type="button"
            onClick={() =>
              setFeaturedIndex((prev) => (prev - 1 + SHAYARI_LIST.length) % SHAYARI_LIST.length)
            }
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-[#6B564C] transition-colors hover:bg-[#FDECE0] hover:text-[#2D221D] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Pichhli</span>
          </button>

          <span className="text-xs text-[#6B564C] tabular-nums">
            {featuredIndex + 1} / {SHAYARI_LIST.length}
          </span>

          <button
            type="button"
            onClick={() => setFeaturedIndex((prev) => (prev + 1) % SHAYARI_LIST.length)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#D96846] px-5 py-2 text-sm font-medium text-[#FFFBF7] transition-colors hover:bg-[#C55838] whitespace-nowrap shrink-0"
          >
            <span>Agli line</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Open editorial list of all shayari */}
      <section aria-label="Saari shayari" className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        {SHAYARI_LIST.map((item, idx) => {
          const isSaved = favoriteIds.includes(item.id);
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between border-b border-[#EEDBC9] pb-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[#6B564C] tabular-nums">
                    {item.number} · {item.mood}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item.id)}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? `Shayari ${item.number} hatao` : `Shayari ${item.number} save karo`}
                    className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846] ${
                      isSaved
                        ? 'text-[#D96846]'
                        : 'text-[#6B564C]/70 hover:bg-[#FDECE0] hover:text-[#D96846]'
                    }`}
                  >
                    <Heart
                      className="h-4 w-4"
                      fill={isSaved ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="font-display mt-2 space-y-1 text-[17px] leading-[1.65] italic text-[#2D221D]">
                  {item.lines.map((line, lineIdx) => (
                    <p key={lineIdx}>{line}</p>
                  ))}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#6B564C]">
                  {item.meaning}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFeaturedIndex(idx);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-4 self-start text-xs font-medium text-[#C98E1F] underline decoration-[#EEDBC9] underline-offset-4 transition-colors hover:text-[#D96846]"
              >
                Upar spotlight mein padho
              </button>
            </article>
          );
        })}
      </section>

      {/* Quiet indirect confession reveal */}
      <section
        aria-label="Ansuni baat"
        className="rounded-3xl bg-[#FDECE0]/80 p-7 text-center sm:p-10"
      >
        <p className="text-xs text-[#6B564C]">{QUIET_SECRET.prompt}</p>

        {!secretRevealed ? (
          <div className="mt-4 flex flex-col items-center">
            <h2 className="font-display text-balance text-2xl font-semibold text-[#2D221D] sm:text-3xl">
              Yahan ek khamosh si baat chhupi hai
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#6B564C]">
              Agar mann ho toh tap karo — ye jaane ke liye ki ye saari shayari kiske baare mein keh rahi thi.
            </p>
            <button
              type="button"
              onClick={handleOpenSecret}
              className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D96846] px-7 py-3 text-sm font-medium text-[#FFFBF7] transition-all duration-150 hover:bg-[#C55838] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <LockOpen className="h-4 w-4" aria-hidden="true" />
              <span>{QUIET_SECRET.buttonLabel}</span>
            </button>
          </div>
        ) : (
          <div className="animate-fade-lift mx-auto mt-4 max-w-xl space-y-3">
            <div className="font-display space-y-1.5 text-xl leading-relaxed italic text-[#2D221D] sm:text-2xl">
              {QUIET_SECRET.lines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <p className="pt-2 text-sm text-[#6B564C]">
              {QUIET_SECRET.englishWhisper}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
