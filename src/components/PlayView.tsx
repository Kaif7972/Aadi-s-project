import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS, SCRATCH_NOTES } from '../data/surpriseData';
import { ScratchCard } from './ScratchCard';

type PlayMode = 'scratch' | 'quiz';

interface PlayViewProps {
  scratchedIds: string[];
  quizAnswers: Record<string, number>;
  onRevealScratch: (id: string) => void;
  onResetScratches: () => void;
  onSelectQuizAnswer: (questionId: string, optionIndex: number) => void;
  onResetQuiz: () => void;
  onQuizCompleted: () => void;
}

export function PlayView({
  scratchedIds,
  quizAnswers,
  onRevealScratch,
  onResetScratches,
  onSelectQuizAnswer,
  onResetQuiz,
  onQuizCompleted,
}: PlayViewProps) {
  const [mode, setMode] = useState<PlayMode>('scratch');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];
  const selectedOption = quizAnswers[currentQuestion.id];
  const answeredCount = Object.keys(quizAnswers).length;
  const allScratched = scratchedIds.length === SCRATCH_NOTES.length;

  const handleResetCards = () => {
    onResetScratches();
    setResetVersion((prev) => prev + 1);
  };

  const handleNext = () => {
    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
      onQuizCompleted();
    }
  };

  const handleRetake = () => {
    onResetQuiz();
    setQuestionIndex(0);
    setShowSummary(false);
  };

  return (
    <div className="animate-fade-lift space-y-8 pb-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] text-[#6B564C]">
            Chhote khel · Aaram se khelo
          </p>
          <h1 className="font-display text-balance mt-1.5 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.12] font-semibold text-[#2D221D]">
            Kajuu ke liye chhota sa khel
          </h1>
        </div>

        <div
          className="inline-flex w-full rounded-xl bg-[#FDECE0] p-1 sm:w-auto"
          role="tablist"
          aria-label="Khel chuno"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'scratch'}
            onClick={() => setMode('scratch')}
            className={`min-h-[44px] flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 sm:flex-none ${
              mode === 'scratch'
                ? 'bg-[#FFFBF7] text-[#2D221D] shadow-sm'
                : 'text-[#6B564C] hover:text-[#2D221D]'
            }`}
          >
            Scratch notes
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'quiz'}
            onClick={() => setMode('quiz')}
            className={`min-h-[44px] flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 sm:flex-none ${
              mode === 'quiz'
                ? 'bg-[#FFFBF7] text-[#2D221D] shadow-sm'
                : 'text-[#6B564C] hover:text-[#2D221D]'
            }`}
          >
            Kajuu quiz
          </button>
        </div>
      </div>

      {mode === 'scratch' ? (
        <section aria-label="Scratch notes" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEDBC9] pb-4">
            <p className="text-sm text-[#6B564C] tabular-nums">
              {allScratched
                ? 'Teeno notes khul gaye — umeed hai thodi si muskaan aayi hogi.'
                : `Golden foil par ungli ghumao · ${scratchedIds.length} mein se ${SCRATCH_NOTES.length} khule`}
            </p>
            <button
              type="button"
              onClick={handleResetCards}
              disabled={scratchedIds.length === 0}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#EEDBC9] bg-[#FFFBF7] px-4 py-2 text-xs font-medium text-[#2D221D] transition-colors hover:bg-[#FDECE0] disabled:opacity-45 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Phir se chhupao</span>
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {SCRATCH_NOTES.map((note) => (
              <ScratchCard
                key={`${note.id}-${resetVersion}`}
                note={note}
                revealed={scratchedIds.includes(note.id)}
                onReveal={onRevealScratch}
              />
            ))}
          </div>
        </section>
      ) : (
        <section aria-label="Kajuu quiz" className="mx-auto max-w-2xl">
          {showSummary ? (
            <div className="rounded-3xl bg-[#FFFBF7] p-7 text-center stationery-shadow sm:p-10">
              <p className="text-xs text-[#6B564C] tabular-nums">
                Ho gaya · {answeredCount} / {QUIZ_QUESTIONS.length} jawaab
              </p>
              <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-[#2D221D]">
                100% asli Kajuu energy
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#6B564C]">
                Yahan koi galat jawaab nahi hai — har option bas itna hi batata hai ki tum bahut pyaari aur khaas ho.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D96846] px-6 py-3 text-sm font-medium text-[#FFFBF7] transition-colors hover:bg-[#C55838] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Dobara khelo</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-[#FFFBF7] p-6 stationery-shadow sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#EEDBC9] pb-4 text-xs text-[#6B564C] tabular-nums">
                <span>
                  Sawaal {questionIndex + 1} / {QUIZ_QUESTIONS.length}
                </span>
                <span>{answeredCount} jawaab diye</span>
              </div>

              <h2 className="font-display text-balance mt-6 text-2xl leading-snug font-semibold text-[#2D221D] sm:text-[26px]">
                {currentQuestion.question}
              </h2>

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isFavorite = idx === currentQuestion.correctIndex;
                  const showChosenState = selectedOption !== undefined && isSelected;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onSelectQuizAnswer(currentQuestion.id, idx)}
                      className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846] ${
                        showChosenState
                          ? 'border-[#D96846] bg-[#FDECE0] font-medium text-[#2D221D]'
                          : selectedOption !== undefined && isFavorite
                            ? 'border-[#C98E1F]/50 bg-[#F5E2BA]/40 text-[#2D221D]'
                            : 'border-[#EEDBC9] bg-[#FFFBF7] text-[#2D221D] hover:bg-[#FFF6EE]'
                      }`}
                    >
                      <span>{option}</span>
                      {(showChosenState || (selectedOption !== undefined && isFavorite)) && (
                        <Check
                          className={`h-4 w-4 shrink-0 ${
                            showChosenState ? 'text-[#D96846]' : 'text-[#C98E1F]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== undefined && (
                <p className="mt-5 rounded-2xl bg-[#FFF6EE] px-4 py-3 text-sm leading-relaxed text-[#6B564C]">
                  {currentQuestion.sweetNote}
                </p>
              )}

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#EEDBC9] pt-5">
                <button
                  type="button"
                  onClick={() => setQuestionIndex((prev) => Math.max(0, prev - 1))}
                  disabled={questionIndex === 0}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-[#6B564C] transition-colors hover:bg-[#FDECE0] hover:text-[#2D221D] disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Pichhla</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={selectedOption === undefined}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#D96846] px-6 py-2 text-sm font-medium text-[#FFFBF7] transition-colors hover:bg-[#C55838] disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  <span>
                    {questionIndex === QUIZ_QUESTIONS.length - 1 ? 'Result dekho' : 'Agla sawaal'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
