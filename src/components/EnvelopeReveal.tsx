import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ARTWORK_ASSETS } from '../data/surpriseData';
import { SunflowerFrame } from './SunflowerFrame';

interface EnvelopeRevealProps {
  onOpenComplete: () => void;
}

export function EnvelopeReveal({ onOpenComplete }: EnvelopeRevealProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpenComplete();
    }, 820);
  };

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-center px-5 py-10 sm:px-8 lg:py-16">
      <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="hidden overflow-hidden rounded-3xl lg:col-span-6 lg:block">
          <SunflowerFrame
            src={ARTWORK_ASSETS.envelopeBotanical}
            alt="Haath se bane peele surajmukhi aur peach ribbon cream paper par"
            className="h-full min-h-[460px] w-full rounded-3xl stationery-shadow"
            fallbackTitle="Sirf Kajuu ke liye"
          />
        </div>

        <section className="flex flex-col items-center justify-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <p className="mb-3 text-[13px] text-[#6B564C]">
            <span>Bas yun hi</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Sirf Kajal ke liye</span>
          </p>

          <h1 className="font-display text-balance text-[clamp(2.35rem,5vw,3.6rem)] leading-[1.08] font-semibold tracking-tight text-[#2D221D]">
            Tumhare liye ek chhota sa surprise, Kajuu
          </h1>

          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#6B564C] sm:text-base">
            Jab mann kare ye mohar todna. Andar kuch dil ki baatein, shayari, ek mazedar quiz aur ek khaas khat chhupa hai.
          </p>

          <button
            type="button"
            onClick={handleOpen}
            disabled={opening}
            aria-label="Kajuu ka surprise lifafa kholo"
            className="group relative mt-10 w-full max-w-[340px] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96846] disabled:cursor-default"
          >
            <div className="relative h-[228px] w-full rounded-2xl bg-[#F6DFCF] stationery-shadow transition-transform duration-200 ease-out group-hover:-translate-y-1 group-active:scale-[0.985]">
              {/* Inner letter peeking up */}
              <div
                className={`absolute inset-x-4 top-4 flex h-[176px] flex-col items-center justify-center rounded-xl border border-[#EEDBC9] bg-[#FFFBF7] px-5 text-center transition-transform ${
                  opening ? 'animate-card-rise' : 'translate-y-3'
                }`}
              >
                <span className="font-display text-xl font-semibold text-[#2D221D]">
                  Dear Kajuu
                </span>
                <span className="mt-1.5 text-xs text-[#6B564C]">
                  Aaram se kholo · Har baat padhna
                </span>
              </div>

              {/* Envelope pocket front */}
              <svg
                viewBox="0 0 340 228"
                className="pointer-events-none absolute inset-0 h-full w-full rounded-2xl"
                aria-hidden="true"
              >
                <path
                  d="M0 16 Q0 0 16 0 L324 0 Q340 0 340 16 L340 212 Q340 228 324 228 L16 228 Q0 228 0 212 Z"
                  fill="none"
                  stroke="#E8C9B5"
                  strokeWidth="1"
                />
                <path
                  d="M0 44 L170 144 L340 44 L340 212 Q340 228 324 228 L16 228 Q0 228 0 212 Z"
                  fill="#FBEAE0"
                />
                <path
                  d="M0 216 L132 122 M340 216 L208 122"
                  stroke="#E7CEBC"
                  strokeWidth="1"
                />
              </svg>

              {/* Top triangular flap */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-[126px] ${
                  opening ? 'animate-flap-open' : ''
                }`}
                style={{ transformOrigin: 'top center' }}
              >
                <svg
                  viewBox="0 0 340 126"
                  className="h-full w-full drop-shadow-[0_6px_12px_rgba(45,34,29,0.08)]"
                  aria-hidden="true"
                >
                  <path
                    d="M0 16 Q0 0 16 0 L324 0 Q340 0 340 16 L170 122 Z"
                    fill="#F2D4C0"
                  />
                </svg>

                {/* Wax seal */}
                <div
                  className={`absolute left-1/2 top-[92px] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#C98E1F] text-[#FFFBF7] shadow-[0_6px_14px_-4px_rgba(45,34,29,0.35)] transition-opacity duration-200 ${
                    opening ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <span className="font-display text-lg font-semibold leading-none">K</span>
                </div>
              </div>
            </div>
          </button>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
            <button
              type="button"
              onClick={handleOpen}
              disabled={opening}
              className="inline-flex min-h-[48px] min-w-[200px] items-center justify-center gap-2 rounded-full bg-[#D96846] px-7 py-3 text-[15px] font-medium text-[#FFFBF7] transition-all duration-150 hover:bg-[#C55838] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846] disabled:opacity-75 whitespace-nowrap shrink-0"
            >
              <span>{opening ? 'Khul raha hai...' : 'Surprise kholo'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 w-full max-w-[340px] overflow-hidden rounded-2xl lg:hidden">
            <SunflowerFrame
              src={ARTWORK_ASSETS.envelopeBotanical}
              alt="Haath se bane peele surajmukhi aur peach ribbon cream paper par"
              className="aspect-[16/9] w-full rounded-2xl"
              fallbackTitle="Sirf Kajuu ke liye"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
