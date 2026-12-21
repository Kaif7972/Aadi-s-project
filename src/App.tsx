import { useCallback, useEffect, useRef, useState } from 'react';
import { Feather, Gift, Heart, Home, Mail, RotateCcw } from 'lucide-react';
import { EnvelopeReveal } from './components/EnvelopeReveal';
import { HomeView } from './components/HomeView';
import { LetterView } from './components/LetterView';
import { PetalBurst } from './components/PetalBurst';
import { PlayView } from './components/PlayView';
import { ReasonsView } from './components/ReasonsView';
import { ShayariView } from './components/ShayariView';
import {
  DEFAULT_LETTER,
  INITIAL_STATE,
  QUIZ_QUESTIONS,
  SCRATCH_NOTES,
  type LetterContent,
  type SurpriseState,
  type TabId,
} from './data/surpriseData';

const STORAGE_KEY = 'kajuu_surprise_state_v1';

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'shayari', label: 'Shayari', icon: Feather },
  { id: 'play', label: 'Khel', icon: Gift },
  { id: 'reasons', label: 'Wajah', icon: Heart },
  { id: 'letter', label: 'Khat', icon: Mail },
];

function loadSavedState(): SurpriseState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<SurpriseState>;

    const letterCandidate = parsed.letter;
    const validLetter: LetterContent =
      letterCandidate &&
      typeof letterCandidate.greeting === 'string' &&
      Array.isArray(letterCandidate.paragraphs) &&
      letterCandidate.paragraphs.length > 0
        ? {
            greeting: letterCandidate.greeting,
            paragraphs: letterCandidate.paragraphs.filter(
              (p): p is string => typeof p === 'string' && p.trim().length > 0,
            ),
            signOff:
              typeof letterCandidate.signOff === 'string'
                ? letterCandidate.signOff
                : DEFAULT_LETTER.signOff,
            signature:
              typeof letterCandidate.signature === 'string'
                ? letterCandidate.signature
                : DEFAULT_LETTER.signature,
          }
        : DEFAULT_LETTER;

    return {
      envelopeOpened: Boolean(parsed.envelopeOpened),
      scratchedIds: Array.isArray(parsed.scratchedIds)
        ? parsed.scratchedIds.filter((id): id is string => typeof id === 'string')
        : [],
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
      favoriteShayariIds: Array.isArray(parsed.favoriteShayariIds)
        ? parsed.favoriteShayariIds.filter((id): id is string => typeof id === 'string')
        : [],
      customPhotoDataUrl:
        typeof parsed.customPhotoDataUrl === 'string' ? parsed.customPhotoDataUrl : null,
      letter: validLetter.paragraphs.length > 0 ? validLetter : DEFAULT_LETTER,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<SurpriseState>(loadSavedState);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [petalActive, setPetalActive] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const petalTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  const triggerPetals = useCallback(() => {
    setPetalActive(false);
    window.requestAnimationFrame(() => {
      setPetalActive(true);
    });
    if (petalTimerRef.current) {
      window.clearTimeout(petalTimerRef.current);
    }
    petalTimerRef.current = window.setTimeout(() => {
      setPetalActive(false);
    }, 2400);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota can fill up when placing large images; handled gracefully on selection.
    }
  }, [state]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (petalTimerRef.current) window.clearTimeout(petalTimerRef.current);
    };
  }, []);

  const handleNavigate = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnvelopeOpen = () => {
    setState((prev) => ({ ...prev, envelopeOpened: true }));
    setActiveTab('home');
    triggerPetals();
    window.scrollTo({ top: 0 });
  };

  const handleReplaySurprise = () => {
    setState((prev) => ({ ...prev, envelopeOpened: false }));
    window.scrollTo({ top: 0 });
  };

  const handlePhotoSelected = (dataUrl: string) => {
    const nextState = { ...state, customPhotoDataUrl: dataUrl };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      setState(nextState);
      showToast('Kajuu ki photo frame mein lag gayi.');
    } catch {
      setState(nextState);
      showToast('Photo abhi dikh rahi hai (badi file hone se save nahi hui).');
    }
  };

  const handlePhotoRemoved = () => {
    setState((prev) => ({ ...prev, customPhotoDataUrl: null }));
    showToast('Surajmukhi painting wapas aa gayi.');
  };

  const handleRevealScratch = (id: string) => {
    setState((prev) => {
      if (prev.scratchedIds.includes(id)) return prev;
      return { ...prev, scratchedIds: [...prev.scratchedIds, id] };
    });
  };

  const handleResetScratches = () => {
    setState((prev) => ({ ...prev, scratchedIds: [] }));
    showToast('Saare cards phir se chhup gaye.');
  };

  const handleSelectQuizAnswer = (questionId: string, optionIndex: number) => {
    setState((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [questionId]: optionIndex },
    }));
  };

  const handleResetQuiz = () => {
    setState((prev) => ({ ...prev, quizAnswers: {} }));
    showToast('Quiz reset ho gaya.');
  };

  const handleToggleFavoriteShayari = (id: string) => {
    setState((prev) => {
      const exists = prev.favoriteShayariIds.includes(id);
      const nextFavs = exists
        ? prev.favoriteShayariIds.filter((item) => item !== id)
        : [...prev.favoriteShayariIds, id];
      showToast(exists ? 'Saved lines se hata di.' : 'Pasand wali shayari save ho gayi.');
      return { ...prev, favoriteShayariIds: nextFavs };
    });
  };

  const handleSaveLetter = (nextLetter: LetterContent) => {
    setState((prev) => ({ ...prev, letter: nextLetter }));
    showToast('Tumhara khat save ho gaya.');
  };

  const handleResetLetter = () => {
    setState((prev) => ({ ...prev, letter: DEFAULT_LETTER }));
    showToast('Pehle wala khat wapas aa gaya.');
  };

  return (
    <div className="min-h-svh text-[#2D221D]">
      <PetalBurst active={petalActive} />

      {!state.envelopeOpened ? (
        <EnvelopeReveal onOpenComplete={handleEnvelopeOpen} />
      ) : (
        <>
          {/* Header: 48px compact mobile bar, clean 3-zone top bar on desktop */}
          <header className="sticky top-0 z-30 border-b border-[#EEDBC9]/80 bg-[#FFF6EE]/90 backdrop-blur-md">
            <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-8 px-4 sm:px-8 md:h-16">
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="font-display whitespace-nowrap shrink-0 text-xl font-semibold tracking-tight text-[#2D221D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846]"
              >
                Kajuu
              </button>

              <nav
                aria-label="Mukhya navigation"
                className="hidden items-center gap-7 text-sm font-medium text-[#6B564C] md:flex"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      className={`whitespace-nowrap shrink-0 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96846] ${
                        isActive
                          ? 'border-b-2 border-[#D96846] text-[#2D221D]'
                          : 'hover:text-[#2D221D]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={handleReplaySurprise}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#D96846] px-3.5 py-1.5 text-xs font-medium text-[#FFFBF7] transition-colors hover:bg-[#C55838] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96846] whitespace-nowrap shrink-0 md:min-h-[40px] md:px-4 md:text-[13px]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="md:hidden">Phir se</span>
                <span className="hidden md:inline">Phir se dekho</span>
              </button>
            </div>
          </header>

          <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-7 sm:px-8 sm:pt-10 md:pb-16 lg:pt-12">
            {activeTab === 'home' && (
              <HomeView
                customPhotoDataUrl={state.customPhotoDataUrl}
                scratchedCount={state.scratchedIds.length}
                totalScratches={SCRATCH_NOTES.length}
                quizAnsweredCount={Object.keys(state.quizAnswers).length}
                totalQuiz={QUIZ_QUESTIONS.length}
                onNavigate={handleNavigate}
                onPhotoSelected={handlePhotoSelected}
                onPhotoRemoved={handlePhotoRemoved}
                onPhotoError={showToast}
              />
            )}

            {activeTab === 'shayari' && (
              <ShayariView
                favoriteIds={state.favoriteShayariIds}
                onToggleFavorite={handleToggleFavoriteShayari}
                onRevealSecret={triggerPetals}
              />
            )}

            {activeTab === 'play' && (
              <PlayView
                scratchedIds={state.scratchedIds}
                quizAnswers={state.quizAnswers}
                onRevealScratch={handleRevealScratch}
                onResetScratches={handleResetScratches}
                onSelectQuizAnswer={handleSelectQuizAnswer}
                onResetQuiz={handleResetQuiz}
                onQuizCompleted={triggerPetals}
              />
            )}

            {activeTab === 'reasons' && <ReasonsView />}

            {activeTab === 'letter' && (
              <LetterView
                letter={state.letter}
                onSaveLetter={handleSaveLetter}
                onResetLetter={handleResetLetter}
              />
            )}
          </main>

          <footer className="hidden border-t border-[#EEDBC9]/80 py-7 md:block">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-8 text-xs text-[#6B564C]">
              <span>Bas yun hi Kajal (Kajuu) ke liye banaya</span>
              <span>Sunset peach · Surajmukhi</span>
            </div>
          </footer>

          {/* Mobile fixed bottom tab bar (64px) — combined sticky height on phone: 48px + 64px = 112px (<= 15% cap) */}
          <nav
            aria-label="Mobile navigation"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EEDBC9] bg-[#FFFBF7]/95 backdrop-blur-md pb-safe md:hidden"
          >
            <div className="grid h-16 grid-cols-5 items-center">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D96846] ${
                      isActive ? 'text-[#D96846]' : 'text-[#6B564C]'
                    }`}
                  >
                    <Icon
                      className="h-[21px] w-[21px]"
                      strokeWidth={isActive ? 2.2 : 1.7}
                      aria-hidden="true"
                    />
                    <span className="leading-none tracking-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-lift fixed bottom-20 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-full bg-[#2D221D] px-5 py-3 text-center text-xs font-medium text-[#FFFBF7] shadow-lg md:bottom-8"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
