import { useCallback, useEffect, useRef, useState } from 'react';
import {
  completeJourneyToResult,
  createInitialState,
  getDisplayChildName,
  getStageNumber,
  lightCandle,
  packKeepsake,
  patChild,
  resetToCover,
  shakeBottle,
  shouldShowInitialLoader,
  startJourney,
  togglePosterTheme,
  updatePosterWish,
} from './game/engine';
import { BRAND_INFO, GameState, ParentRole, PosterTheme, TIMELINE_STOPS } from './game/types';
import { soundEngine } from './utils/audio';
import { ConfettiCanvas, ConfettiHandle } from './components/ConfettiCanvas';
import { CoverScreen } from './components/CoverScreen';
import { LoadingScreen } from './components/LoadingScreen';
import {
  Stage1Bottle,
  Stage2Kindergarten,
  Stage3Schoolbag,
  Stage4Homework,
  Stage5Cake,
} from './components/StageScreens';
import { ResultScreen } from './components/ResultScreen';
import { SpeakerIconSvg } from './components/StageIllustrations';

export default function App() {
  const [state, setState] = useState<GameState>(() => {
    const base = createInitialState();
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return startJourney(base, Date.now());
      }
    }
    return base;
  });

  const [showLoader, setShowLoader] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return shouldShowInitialLoader(window.location.search);
  });
  const [loaderFading, setLoaderFading] = useState<boolean>(false);

  const confettiRef = useRef<ConfettiHandle | null>(null);
  const stageNum = getStageNumber(state.screen);
  const displayChildName = getDisplayChildName(state.childName);

  // Brief brand loading curtain synced with web-font readiness
  useEffect(() => {
    if (!showLoader) return undefined;
    let cancelled = false;
    const minDisplay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1050);
    });
    const fontsReady =
      typeof document !== 'undefined' && document.fonts && document.fonts.ready
        ? Promise.race([
            document.fonts.ready.then(() => undefined),
            new Promise<void>((resolve) => window.setTimeout(resolve, 1300)),
          ])
        : Promise.resolve();

    void Promise.all([minDisplay, fontsReady]).then(() => {
      if (cancelled) return;
      setLoaderFading(true);
      window.setTimeout(() => {
        if (!cancelled) setShowLoader(false);
      }, 320);
    });

    return () => {
      cancelled = true;
    };
  }, [showLoader]);

  // Sync body state attribute for accessibility & testability
  useEffect(() => {
    const mode = showLoader
      ? 'loading'
      : state.screen === 'cover'
        ? 'title'
        : state.screen === 'result'
          ? 'gameover'
          : 'playing';
    document.body.dataset.state = mode;
    document.body.dataset.screen = showLoader ? 'loading' : state.screen;
  }, [state.screen, showLoader]);

  // Allow Enter/Space start on Cover when not typing in an input
  useEffect(() => {
    if (showLoader || state.screen !== 'cover') return undefined;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        soundEngine.unlock();
        soundEngine.playTone(587.33, 0.12, 'triangle', 0.07);
        setState((prev) => startJourney(prev, Date.now()));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.screen]);

  const handleToggleSound = () => {
    setState((prev) => {
      const nextOn = !prev.soundOn;
      soundEngine.setEnabled(nextOn);
      if (nextOn) {
        soundEngine.unlock();
        soundEngine.playTone(660, 0.08, 'sine', 0.06);
      }
      return { ...prev, soundOn: nextOn };
    });
  };

  const handleStart = () => {
    soundEngine.unlock();
    soundEngine.playTone(523.25, 0.1, 'triangle', 0.07, 0);
    soundEngine.playTone(659.25, 0.12, 'triangle', 0.07, 0.08);
    setState((prev) => startJourney(prev, Date.now()));
  };

  const handleCelebrate = useCallback(() => {
    confettiRef.current?.burst();
  }, []);

  const handleFinishToResult = () => {
    setState((prev) => completeJourneyToResult(prev, Date.now()));
    window.setTimeout(() => confettiRef.current?.burst(), 180);
  };

  const handleCalmProgress = useCallback((nextProgress: number) => {
    setState((prev) => ({ ...prev, calmProgress: nextProgress }));
  }, []);

  return (
    <div className="desktop-desk flex h-full w-full items-center justify-center sm:p-4">
      <main
        className="paper-surface relative flex h-full w-full max-w-[430px] flex-col overflow-hidden sm:h-[min(860px,calc(100vh-32px))] sm:rounded-xl sm:border-2 sm:border-[#292421] sm:shadow-[0_24px_60px_rgba(41,36,33,0.2)]"
        aria-label="陪你走过这十年互动体验"
      >
        {showLoader && <LoadingScreen fadingOut={loaderFading} />}
        <ConfettiCanvas ref={confettiRef} />

        {/* Editorial Double-Rule Top Bar */}
        <header className="relative z-20 px-5 pt-[calc(10px+env(safe-area-inset-top))] pb-2">
          <div className="double-rule-bottom flex items-center justify-between pb-2">
            <div className="flex items-center gap-1.5 text-[12px] font-bold tracking-[0.04em] text-[#292421] whitespace-nowrap">
              <span>{BRAND_INFO.school}</span>
            </div>
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={state.soundOn ? '关闭音效' : '开启音效'}
              aria-pressed={!state.soundOn}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded border-[1.5px] border-[#292421] bg-[#FFFBF4] transition-colors active:bg-[#FFF4E3] cursor-pointer"
            >
              <SpeakerIconSvg on={state.soundOn} />
            </button>
          </div>
        </header>

        {/* Double-Line Timeline HUD (Stages 1..5) */}
        {stageNum >= 1 && stageNum <= 5 && (
          <nav aria-label="成长进度" className="relative z-10 px-5 pb-2">
            <div className="relative h-[5px] w-full bg-[#C9AB7A]/40">
              <div
                className="h-full bg-[#C82E2E] transition-[width] duration-300 ease-out"
                style={{ width: `${((stageNum - 1) / 4) * 100}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              {TIMELINE_STOPS.map((stop) => {
                const reached = stop.stage <= stageNum;
                const current = stop.stage === stageNum;
                return (
                  <span
                    key={stop.stage}
                    className={`font-mono text-[11px] tabular-nums ${
                      current
                        ? 'font-bold text-[#C82E2E]'
                        : reached
                          ? 'font-bold text-[#292421]'
                          : 'font-medium text-[#756B63]'
                    }`}
                  >
                    {stop.label}
                  </span>
                );
              })}
            </div>
          </nav>
        )}

        {/* Active Screen */}
        {state.screen === 'cover' && (
          <CoverScreen
            childName={state.childName}
            className={state.className}
            role={state.role}
            onChangeName={(name) => setState((prev) => ({ ...prev, childName: name }))}
            onChangeClass={(cls) => setState((prev) => ({ ...prev, className: cls }))}
            onChangeRole={(role: ParentRole) => {
              soundEngine.playTone(500, 0.06, 'sine', 0.05);
              setState((prev) => ({ ...prev, role }));
            }}
            onStart={handleStart}
          />
        )}

        {state.screen === 'stage1' && (
          <Stage1Bottle
            milkClicks={state.milkClicks}
            onShake={() => setState((prev) => shakeBottle(prev).next)}
            onNext={() => {
              soundEngine.playTone(587.33, 0.1, 'triangle', 0.06);
              setState((prev) => ({ ...prev, screen: 'stage2' }));
            }}
          />
        )}

        {state.screen === 'stage2' && (
          <Stage2Kindergarten
            comfortClicks={state.comfortClicks}
            onPat={() => setState((prev) => patChild(prev).next)}
            onNext={() => {
              soundEngine.playTone(587.33, 0.1, 'triangle', 0.06);
              setState((prev) => ({ ...prev, screen: 'stage3' }));
            }}
          />
        )}

        {state.screen === 'stage3' && (
          <Stage3Schoolbag
            packed={state.packed}
            bagClosed={state.bagClosed}
            onPack={(idx) => setState((prev) => packKeepsake(prev, idx).next)}
            onNext={() => {
              soundEngine.playTone(587.33, 0.1, 'triangle', 0.06);
              setState((prev) => ({ ...prev, screen: 'stage4' }));
            }}
          />
        )}

        {state.screen === 'stage4' && (
          <Stage4Homework
            calmProgress={state.calmProgress}
            onProgressChange={handleCalmProgress}
            onNext={() => {
              soundEngine.playTone(587.33, 0.1, 'triangle', 0.06);
              setState((prev) => ({ ...prev, screen: 'stage5' }));
            }}
          />
        )}

        {state.screen === 'stage5' && (
          <Stage5Cake
            childName={displayChildName}
            lit1={state.lit1}
            lit0={state.lit0}
            onLightCandle={(candle) => setState((prev) => lightCandle(prev, candle).next)}
            onCelebrate={handleCelebrate}
            onFinish={handleFinishToResult}
          />
        )}

        {state.screen === 'result' && (
          <ResultScreen
            childName={displayChildName}
            className={state.className}
            role={state.role}
            badgeTitle={state.badgeTitle}
            wish={state.wish}
            theme={state.posterTheme}
            onSelectTheme={(theme: PosterTheme) =>
              setState((prev) => togglePosterTheme(prev, theme))
            }
            onUpdateWish={(wish: string) => setState((prev) => updatePosterWish(prev, wish))}
            onReplay={() => {
              soundEngine.playTone(523.25, 0.08, 'sine', 0.06);
              setState((prev) => resetToCover(prev));
            }}
          />
        )}
      </main>
    </div>
  );
}
