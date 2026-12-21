import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AMAZING_REASONS } from '../data/surpriseData';

export function ReasonsView() {
  const [openNumber, setOpenNumber] = useState<string>('01');

  const toggleItem = (num: string) => {
    setOpenNumber((prev) => (prev === num ? '' : num));
  };

  return (
    <div className="animate-fade-lift space-y-8 pb-8">
      <div className="max-w-2xl">
        <p className="text-[13px] text-[#6B564C] tabular-nums">
          8 sacchi baatein · Kisi bhi line par tap karo
        </p>
        <h1 className="font-display text-balance mt-1.5 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.12] font-semibold text-[#2D221D]">
          Woh wajahein jisse tum itni khaas ho
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#6B564C]">
          Koi badi speech nahi — bas aath sacchi baatein jo har aam din par yaad rehni chahiye.
        </p>
      </div>

      <div className="grid gap-x-10 lg:grid-cols-2">
        {AMAZING_REASONS.map((item) => {
          const isOpen = openNumber === item.number;
          return (
            <div key={item.number} className="border-b border-[#EEDBC9]">
              <button
                type="button"
                onClick={() => toggleItem(item.number)}
                aria-expanded={isOpen}
                className="flex min-h-[68px] w-full items-center gap-4 py-4 text-left transition-colors hover:text-[#D96846] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846]"
              >
                <span className="font-display w-8 shrink-0 text-lg font-semibold text-[#C98E1F] tabular-nums">
                  {item.number}.
                </span>
                <span className="font-display flex-1 text-lg leading-snug text-[#2D221D] sm:text-xl">
                  {item.title}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#6B564C] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#D96846]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="pb-5 pl-12 pr-6">
                  <p className="text-[15px] leading-[1.7] text-[#6B564C]">
                    {item.detail}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
