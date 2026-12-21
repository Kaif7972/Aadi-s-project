import { useState, type FormEvent } from 'react';
import { Pencil, RotateCcw, X } from 'lucide-react';
import { ARTWORK_ASSETS, DEFAULT_LETTER, type LetterContent } from '../data/surpriseData';
import { SunflowerFrame } from './SunflowerFrame';

interface LetterViewProps {
  letter: LetterContent;
  onSaveLetter: (next: LetterContent) => void;
  onResetLetter: () => void;
}

export function LetterView({ letter, onSaveLetter, onResetLetter }: LetterViewProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [greeting, setGreeting] = useState(letter.greeting);
  const [bodyText, setBodyText] = useState(letter.paragraphs.join('\n\n'));
  const [signOff, setSignOff] = useState(letter.signOff);
  const [signature, setSignature] = useState(letter.signature);
  const [formError, setFormError] = useState('');

  const openEditor = () => {
    setGreeting(letter.greeting);
    setBodyText(letter.paragraphs.join('\n\n'));
    setSignOff(letter.signOff);
    setSignature(letter.signature);
    setFormError('');
    setSheetOpen(true);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedGreeting = greeting.trim();
    const cleanedParagraphs = bodyText
      .split(/\n{2,}/)
      .map((part) => part.trim())
      .filter(Boolean);
    const cleanedSignOff = signOff.trim();
    const cleanedSignature = signature.trim();

    if (!cleanedGreeting || cleanedParagraphs.length === 0) {
      setFormError('Ek shuruat (greeting) aur kam se kam ek paragraph zaroor rakho.');
      return;
    }

    onSaveLetter({
      greeting: cleanedGreeting,
      paragraphs: cleanedParagraphs,
      signOff: cleanedSignOff || DEFAULT_LETTER.signOff,
      signature: cleanedSignature || DEFAULT_LETTER.signature,
    });
    setSheetOpen(false);
  };

  const handleRestoreDefault = () => {
    onResetLetter();
    setSheetOpen(false);
  };

  return (
    <div className="animate-fade-lift space-y-8 pb-8">
      <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <p className="text-[13px] text-[#6B564C]">
                Sirf Kajuu ke liye · Aaram se padho
              </p>
              <h1 className="font-display text-balance mt-1.5 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.12] font-semibold text-[#2D221D]">
                Dil se likha ek chhota khat
              </h1>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#6B564C]">
                Chaho toh ye khat aise hi rehne do, ya apni yaadein aur apni baatein yahan se badal lo.
              </p>
              <button
                type="button"
                onClick={openEditor}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#EEDBC9] bg-[#FFFBF7] px-5 py-2 text-sm font-medium text-[#2D221D] transition-colors hover:bg-[#FDECE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846] whitespace-nowrap shrink-0"
              >
                <Pencil className="h-4 w-4 text-[#D96846]" aria-hidden="true" />
                <span>Apna note likho</span>
              </button>
            </div>

            <SunflowerFrame
              src={ARTWORK_ASSETS.sunsetKeepsake}
              alt="Sunehre surajmukhi ke khet par shaam ki dhoop ki painting"
              className="aspect-[4/3] w-full rounded-3xl stationery-shadow"
              fallbackTitle="Sunheri Shaam"
            />
          </div>
        </div>

        <article className="flex flex-col justify-center rounded-3xl bg-[#FFFBF7] p-6 stationery-shadow sm:p-10 lg:col-span-7 lg:p-12">
          <p className="font-display text-2xl font-semibold text-[#2D221D] sm:text-3xl">
            {letter.greeting}
          </p>

          <div className="mt-6 max-w-[62ch] space-y-5 text-[15px] leading-[1.85] text-[#2D221D]/90 sm:text-base">
            {letter.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-9 border-t border-[#EEDBC9] pt-6">
            <p className="text-sm text-[#6B564C]">{letter.signOff}</p>
            <p className="font-display mt-1 text-2xl italic text-[#D96846]">
              {letter.signature}
            </p>
          </div>
        </article>
      </div>

      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#2D221D]/45 backdrop-blur-[2px] sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="letter-editor-title"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="animate-sheet-up max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[#FFFBF7] p-6 pb-8 shadow-2xl sm:rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#EEDBC9] sm:hidden" aria-hidden="true" />

            <div className="flex items-center justify-between gap-4 border-b border-[#EEDBC9] pb-3">
              <h2 id="letter-editor-title" className="font-display text-xl font-semibold text-[#2D221D]">
                Apna note likho
              </h2>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Editor band karo"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#6B564C] transition-colors hover:bg-[#FDECE0] hover:text-[#2D221D]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="letter-greeting" className="block text-sm font-medium text-[#2D221D]">
                  Shuruat (Greeting)
                </label>
                <input
                  id="letter-greeting"
                  type="text"
                  value={greeting}
                  onChange={(e) => setGreeting(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#EEDBC9] bg-[#FFF6EE] px-4 py-2.5 text-[15px] text-[#2D221D] focus:border-[#D96846] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="letter-body" className="block text-sm font-medium text-[#2D221D]">
                  Apna message
                </label>
                <p className="mt-0.5 text-xs text-[#6B564C]">
                  Har paragraph ke beech ek khali line chhod dena.
                </p>
                <textarea
                  id="letter-body"
                  rows={6}
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  className="mt-1.5 w-full resize-y rounded-xl border border-[#EEDBC9] bg-[#FFF6EE] px-4 py-3 text-[15px] leading-relaxed text-[#2D221D] focus:border-[#D96846] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="letter-signoff" className="block text-sm font-medium text-[#2D221D]">
                    Aakhiri line
                  </label>
                  <input
                    id="letter-signoff"
                    type="text"
                    value={signOff}
                    onChange={(e) => setSignOff(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#EEDBC9] bg-[#FFF6EE] px-4 py-2.5 text-[15px] text-[#2D221D] focus:border-[#D96846] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="letter-signature" className="block text-sm font-medium text-[#2D221D]">
                    Tumhara naam
                  </label>
                  <input
                    id="letter-signature"
                    type="text"
                    value={signature}
                    onChange={(e) => setSignature(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#EEDBC9] bg-[#FFF6EE] px-4 py-2.5 text-[15px] text-[#2D221D] focus:border-[#D96846] focus:outline-none"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-sm font-medium text-[#B84226]" role="alert">
                  {formError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestoreDefault}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#6B564C] transition-colors hover:bg-[#FDECE0] hover:text-[#2D221D]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pehle wala wapas</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSheetOpen(false)}
                    className="min-h-[44px] rounded-full border border-[#EEDBC9] px-5 py-2 text-sm font-medium text-[#2D221D] transition-colors hover:bg-[#FDECE0]"
                  >
                    Band karo
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-full bg-[#D96846] px-6 py-2 text-sm font-medium text-[#FFFBF7] transition-colors hover:bg-[#C55838]"
                  >
                    Save karo
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
