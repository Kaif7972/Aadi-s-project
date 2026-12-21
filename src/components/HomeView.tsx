import { useRef, type ChangeEvent } from 'react';
import { ArrowRight, Camera, RotateCcw } from 'lucide-react';
import { ARTWORK_ASSETS, type TabId } from '../data/surpriseData';
import { SunflowerFrame } from './SunflowerFrame';

interface HomeViewProps {
  customPhotoDataUrl: string | null;
  scratchedCount: number;
  totalScratches: number;
  quizAnsweredCount: number;
  totalQuiz: number;
  onNavigate: (tab: TabId) => void;
  onPhotoSelected: (dataUrl: string) => void;
  onPhotoRemoved: () => void;
  onPhotoError: (message: string) => void;
}

export function HomeView({
  customPhotoDataUrl,
  scratchedCount,
  totalScratches,
  quizAnsweredCount,
  totalQuiz,
  onNavigate,
  onPhotoSelected,
  onPhotoRemoved,
  onPhotoError,
}: HomeViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      onPhotoError('Please koi image file choose karo (JPG, PNG, ya WebP).');
      return;
    }

    if (file.size > 2.5 * 1024 * 1024) {
      onPhotoError('Ye photo thodi badi hai—2.5 MB se chhoti photo chuno.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onPhotoSelected(reader.result);
      }
    };
    reader.onerror = () => {
      onPhotoError('Ye photo open nahi ho payi. Koi dusri try karo.');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="animate-fade-lift space-y-12 pb-8 lg:space-y-16">
      <section className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-[13px] text-[#6B564C]">
            <span>Bas yun hi</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Kajuu ke liye</span>
          </p>

          <h1 className="font-display text-balance mt-3 text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-[#2D221D]">
            Kuch log shaam ki sunheri dhoop jaise hote hain
          </h1>

          <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.7] text-[#6B564C] sm:text-base">
            Ye chhota sa kona bas ek hi wajah se banaya hai — taaki Kajal ko yaad rahe ki uski hansi, uska saath aur uski surajmukhi jaisi energy aam dinon ko bhi khoobsurat bana deti hai.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('play')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D96846] px-6 py-3 text-[15px] font-medium text-[#FFFBF7] transition-all duration-150 hover:bg-[#C55838] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846] whitespace-nowrap shrink-0"
            >
              <span>Notes khurcho</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('letter')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#EEDBC9] bg-[#FFFBF7] px-6 py-3 text-[15px] font-medium text-[#2D221D] transition-colors duration-150 hover:bg-[#FDECE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846] whitespace-nowrap shrink-0"
            >
              Khat padho
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#FFFBF7] p-3 stationery-shadow sm:p-4">
            <SunflowerFrame
              src={customPhotoDataUrl || ARTWORK_ASSETS.sunflowerPortrait}
              alt={
                customPhotoDataUrl
                  ? 'Kajuu ki pyaari photo'
                  : 'Sunset peach aur peele surajmukhi ki painting'
              }
              className="aspect-[3/4] w-full flex-1 rounded-2xl lg:aspect-auto lg:min-h-[420px]"
              imgClassName={`h-full w-full ${
                customPhotoDataUrl ? 'object-cover object-center' : 'object-cover'
              }`}
              fallbackTitle="Sirf Kajuu"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pt-1">
              <div className="min-w-0">
                <p className="font-display truncate text-base font-semibold text-[#2D221D]">
                  Kajuu ka Surajmukhi Frame
                </p>
                <p className="text-xs text-[#6B564C]">
                  {customPhotoDataUrl ? 'Tumhari photo yahan save ho gayi' : 'Uski photo yahan lagao'}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Kajuu ki photo chuno"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#FDECE0] px-4 py-2 text-xs font-medium text-[#2D221D] transition-colors hover:bg-[#F8DFD0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846] whitespace-nowrap shrink-0"
                >
                  <Camera className="h-3.5 w-3.5 text-[#D96846]" aria-hidden="true" />
                  <span>{customPhotoDataUrl ? 'Badlo' : 'Photo lagao'}</span>
                </button>
                {customPhotoDataUrl && (
                  <button
                    type="button"
                    onClick={onPhotoRemoved}
                    title="Surajmukhi painting wapas lao"
                    aria-label="Surajmukhi painting wapas lao"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#EEDBC9] bg-[#FFFBF7] text-[#6B564C] transition-colors hover:bg-[#FDECE0] hover:text-[#2D221D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Is surprise ke andar kya hai" className="border-t border-[#EEDBC9] pt-8">
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          <button
            type="button"
            onClick={() => onNavigate('play')}
            className="group flex flex-col items-start rounded-2xl bg-[#FFFBF7] p-5 text-left card-lift transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846]"
          >
            <span className="text-xs text-[#6B564C] tabular-nums">
              01 · {scratchedCount}/{totalScratches} notes · {quizAnsweredCount}/{totalQuiz} quiz
            </span>
            <h2 className="font-display mt-2 text-xl font-semibold text-[#2D221D]">
              Scratch aur quiz
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6B564C]">
              Teen golden notes khurach kar padho aur Kajuu par ek pyaara sa quiz khelo.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#D96846]">
              Khel kholo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('reasons')}
            className="group flex flex-col items-start rounded-2xl bg-[#FFFBF7] p-5 text-left card-lift transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846]"
          >
            <span className="text-xs text-[#6B564C] tabular-nums">
              02 · 8 sacchi wajahein
            </span>
            <h2 className="font-display mt-2 text-xl font-semibold text-[#2D221D]">
              Tum kyun khaas ho
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6B564C]">
              Aath chhoti baatein jo batati hain ki tumhara hona kitna sukoon deta hai.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#D96846]">
              List dekho
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('letter')}
            className="group flex flex-col items-start rounded-2xl bg-[#FFFBF7] p-5 text-left card-lift transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846]"
          >
            <span className="text-xs text-[#6B564C]">
              03 · Dil ka khat
            </span>
            <h2 className="font-display mt-2 text-xl font-semibold text-[#2D221D]">
              Tumhare naam ek khat
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6B564C]">
              Sukoon se padhne ke liye likha gaya ek note — aur chaho toh apni baatein bhi jod sakte ho.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#D96846]">
              Aaram se padho
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('shayari')}
          className="group mt-8 flex w-full flex-col items-center justify-between gap-5 rounded-3xl bg-[#FDECE0]/75 px-6 py-7 text-center transition-colors hover:bg-[#FDECE0] sm:flex-row sm:px-9 sm:text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846]"
        >
          <div className="max-w-xl">
            <p className="text-xs text-[#6B564C]">
              Ek chhoti si shayari · Ansuni baat
            </p>
            <p className="font-display mt-2 text-lg leading-relaxed italic text-[#2D221D] sm:text-xl">
              “Kuch baatein seedhe lafzon mein nahi kahi jaatin—kabhi khamosh shayari padh kar dekhna, shayad dil ki baat mil jaaye.”
            </p>
          </div>
          <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFFBF7] px-5 py-2 text-sm font-medium text-[#D96846] card-lift whitespace-nowrap shrink-0">
            <span>Shayari padho</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </button>
      </section>
    </div>
  );
}
