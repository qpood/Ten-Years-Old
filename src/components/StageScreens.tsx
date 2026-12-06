import React, { useEffect, useRef, useState } from 'react';
import {
  BP_HIGH,
  COMFORT_CHILD_QUOTES,
  COMFORT_PARENT_LINES,
  COMFORT_TARGET,
  KEEPSAKE_ITEMS,
  MILK_FLOAT_WORDS,
  MILK_TARGET,
} from '../game/types';
import { stepBottlePhysics, stepCalmProgress } from '../game/engine';
import { soundEngine } from '../utils/audio';
import {
  BirthdayCakeSceneSvg,
  CandleFlameSvg,
  HomeworkMonitorSvg,
  KeepsakeSvg,
  KindergartenChildSvg,
  MilkBottleSvg,
  SchoolbagSceneSvg,
} from './StageIllustrations';

interface StageClearCardProps {
  visible: boolean;
  ageTag: string;
  title: string;
  body: string;
  ctaLabel: string;
  onNext: () => void;
}

const StageClearCard: React.FC<StageClearCardProps> = ({
  visible,
  ageTag,
  title,
  body,
  ctaLabel,
  onNext,
}) => {
  if (!visible) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="animate-screen-in absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#FFF4E3]/96 p-5 text-center"
    >
      <div className="w-full max-w-[300px] rounded-md border-2 border-[#292421] bg-[#FFFBF4] p-5 shadow-[4px_4px_0_#292421]">
        <div className="flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#C82E2E]">
          <span aria-hidden="true">★</span>
          <span>{ageTag}</span>
          <span aria-hidden="true">★</span>
        </div>
        <div className="mt-2.5 double-rule-top pt-3">
          <h3 className="text-[20px] font-black text-[#292421]">{title}</h3>
          <p className="mt-2.5 text-[14px] leading-[1.6] text-[#756B63]">{body}</p>
        </div>
        <button
          type="button"
          onClick={onNext}
          className="mt-5 h-12 w-full rounded bg-[#C82E2E] text-[15px] font-bold tracking-[0.06em] text-[#FFF4E3] shadow-[0_3px_0_#292421] transition-transform active:translate-y-[2px] cursor-pointer"
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
};

interface FloatToast {
  id: number;
  text: string;
  x: number;
  y: number;
}

function triggerHaptic(ms = 12) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(ms);
    }
  } catch {
    // Ignore on unsupported devices
  }
}

/* ===========================
   STAGE 1: 1岁 · 凌晨三点摇奶瓶
   =========================== */
interface Stage1Props {
  milkClicks: number;
  onShake: () => void;
  onNext: () => void;
}

export const Stage1Bottle: React.FC<Stage1Props> = ({ milkClicks, onShake, onNext }) => {
  const [angle, setAngle] = useState(0);
  const [showClear, setShowClear] = useState(false);
  const [toasts, setToasts] = useState<FloatToast[]>([]);
  const physicsRef = useRef({ angle: 0, vel: 0, raf: 0, lastTs: 0 });
  const toastIdRef = useRef(0);

  useEffect(() => {
    if (milkClicks === 0) {
      setShowClear(false);
      physicsRef.current.angle = 0;
      physicsRef.current.vel = 0;
      setAngle(0);
    }
  }, [milkClicks]);

  useEffect(() => {
    if (milkClicks >= MILK_TARGET) {
      const t = window.setTimeout(() => {
        soundEngine.playStageClear();
        setShowClear(true);
      }, 360);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [milkClicks]);

  useEffect(() => {
    const ref = physicsRef.current;
    return () => {
      if (ref.raf) cancelAnimationFrame(ref.raf);
    };
  }, []);

  const kickPhysics = (nextClick: number) => {
    const dir = nextClick % 2 === 1 ? -1 : 1;
    physicsRef.current.angle = dir * 16;
    physicsRef.current.vel = dir * (220 + nextClick * 14);
    physicsRef.current.lastTs = performance.now();

    const tick = (now: number) => {
      const dt = (now - physicsRef.current.lastTs) / 1000;
      physicsRef.current.lastTs = now;
      const next = stepBottlePhysics(physicsRef.current.angle, physicsRef.current.vel, dt);
      physicsRef.current.angle = next.angle;
      physicsRef.current.vel = next.angularVel;
      setAngle(next.angle);
      if (next.angle !== 0 || next.angularVel !== 0) {
        physicsRef.current.raf = requestAnimationFrame(tick);
      } else {
        physicsRef.current.raf = 0;
      }
    };
    if (!physicsRef.current.raf) {
      physicsRef.current.raf = requestAnimationFrame(tick);
    }
  };

  const handleTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (milkClicks >= MILK_TARGET) return;
    const nextCount = milkClicks + 1;
    onShake();
    kickPhysics(nextCount);
    soundEngine.playBottleShake(nextCount);
    triggerHaptic(12);

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const relY = e.clientY ? e.clientY - rect.top : rect.height * 0.35;
    const id = ++toastIdRef.current;
    const word = MILK_FLOAT_WORDS[(nextCount - 1) % MILK_FLOAT_WORDS.length];
    setToasts((prev) => [...prev.slice(-3), { id, text: word, x: relX, y: relY }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 880);
  };

  const pct = Math.min(100, (milkClicks / MILK_TARGET) * 100);

  return (
    <section
      aria-label="第 1 站：1 岁凌晨三点摇奶瓶"
      className="animate-screen-in flex flex-1 flex-col px-5 pb-[calc(18px+env(safe-area-inset-bottom))] pt-1"
    >
      <div className="text-center mb-3">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#C82E2E]">
          第 1 站 · 1 岁
        </p>
        <h2 className="mt-0.5 text-[22px] font-black text-[#292421]">凌晨三点的温奶瓶</h2>
        <p className="mt-1 text-[13.5px] text-[#756B63]">
          窗外漆黑，怀里传来哭声。快把温水里的奶粉轻轻摇匀吧。
        </p>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-between rounded-md border-[1.5px] border-[#292421] bg-[#FFFBF4] px-4 py-5 shadow-[3px_3px_0_rgba(41,36,33,0.08)] overflow-hidden">
        <div className="w-full flex items-center justify-between border-b border-[#C9AB7A] pb-2 text-[12px]">
          <span className="font-bold text-[#292421]">连续轻点奶瓶，摇匀温奶</span>
          <span className="font-mono font-bold text-[#C82E2E] tabular-nums">
            {milkClicks} / {MILK_TARGET}
          </span>
        </div>

        <button
          type="button"
          onClick={handleTap}
          aria-label={`摇晃奶瓶，当前进度 ${milkClicks} / ${MILK_TARGET}`}
          className="relative my-auto flex items-center justify-center rounded-lg p-3 transition-transform active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C82E2E]"
        >
          <MilkBottleSvg angle={angle} progress={milkClicks / MILK_TARGET} pulseKey={milkClicks} />
          {toasts.map((t) => (
            <span
              key={t.id}
              aria-hidden="true"
              style={{ left: t.x, top: t.y }}
              className="animate-float-hint pointer-events-none absolute whitespace-nowrap text-[13px] font-bold text-[#C82E2E]"
            >
              {t.text}
            </span>
          ))}
        </button>

        {/* Double-line progress bar */}
        <div className="w-full pt-2">
          <div className="flex justify-between text-[11.5px] text-[#756B63] mb-1.5">
            <span>奶粉溶解度</span>
            <span className="font-mono font-bold text-[#292421] tabular-nums">
              {Math.round(pct)}%
            </span>
          </div>
          <div className="h-3 w-full rounded-[2px] border-[1.5px] border-[#292421] bg-[#FFF4E3] p-[2px]">
            <div
              className="h-full bg-[#C82E2E] transition-[width] duration-200 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <StageClearCard
          visible={showClear}
          ageTag="1 岁 · 记忆点亮"
          title="咕咚咕咚，终于睡着了"
          body="黑眼圈又加了一层，可看着那张呼呼大睡的小脸，心里还是软得一塌糊涂。"
          ctaLabel="继续长大 · 去 3 岁"
          onNext={onNext}
        />
      </div>
    </section>
  );
};

/* ===========================
   STAGE 2: 3岁 · 幼儿园门口的眼泪
   =========================== */
interface Stage2Props {
  comfortClicks: number;
  onPat: () => void;
  onNext: () => void;
}

export const Stage2Kindergarten: React.FC<Stage2Props> = ({ comfortClicks, onPat, onNext }) => {
  const [showClear, setShowClear] = useState(false);
  const [activeLines, setActiveLines] = useState<Array<{ id: number; text: string; side: 'left' | 'right' }>>([]);
  const idRef = useRef(0);

  useEffect(() => {
    if (comfortClicks === 0) {
      setShowClear(false);
      setActiveLines([]);
    }
  }, [comfortClicks]);

  useEffect(() => {
    if (comfortClicks >= COMFORT_TARGET) {
      const t = window.setTimeout(() => {
        soundEngine.playStageClear();
        setShowClear(true);
      }, 480);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [comfortClicks]);

  const handlePat = () => {
    if (comfortClicks >= COMFORT_TARGET) return;
    const nextStep = comfortClicks + 1;
    onPat();
    soundEngine.playPat(nextStep);
    triggerHaptic(10);

    const lineText = COMFORT_PARENT_LINES[nextStep - 1];
    const id = ++idRef.current;
    setActiveLines((prev) => [
      ...prev.slice(-2),
      { id, text: lineText, side: nextStep % 2 === 1 ? 'left' : 'right' },
    ]);
  };

  const pct = Math.min(100, (comfortClicks / COMFORT_TARGET) * 100);
  const childQuote = COMFORT_CHILD_QUOTES[Math.min(comfortClicks, COMFORT_CHILD_QUOTES.length - 1)];

  return (
    <section
      aria-label="第 2 站：3 岁幼儿园门口的眼泪"
      className="animate-screen-in flex flex-1 flex-col px-5 pb-[calc(18px+env(safe-area-inset-bottom))] pt-1"
    >
      <div className="text-center mb-3">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#C82E2E]">
          第 2 站 · 3 岁
        </p>
        <h2 className="mt-0.5 text-[22px] font-black text-[#292421]">幼儿园门口的眼泪</h2>
        <p className="mt-1 text-[13.5px] text-[#756B63]">
          第一天入园，小手紧紧攥着衣角不肯松开。轻轻拍拍，给一点勇气。
        </p>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-between rounded-md border-[1.5px] border-[#292421] bg-[#FFFBF4] px-4 py-5 shadow-[3px_3px_0_rgba(41,36,33,0.08)] overflow-hidden">
        <div className="w-full flex items-center justify-between border-b border-[#C9AB7A] pb-2 text-[12px]">
          <span className="font-bold text-[#292421]">轻拍画面中的孩子，安抚情绪</span>
          <span className="font-mono font-bold text-[#C82E2E] tabular-nums">
            {comfortClicks} / {COMFORT_TARGET}
          </span>
        </div>

        {/* Centered child illustration & realistic parent comfort line */}
        <div className="my-auto flex w-full flex-col items-center">
          <div className="min-h-[28px] flex items-center justify-center mb-1">
            {activeLines.length > 0 ? (
              <p
                key={activeLines[activeLines.length - 1].id}
                className="animate-screen-in text-[13.5px] font-bold text-[#C82E2E] text-center"
              >
                “{activeLines[activeLines.length - 1].text}”
              </p>
            ) : (
              <p className="text-[12.5px] text-[#756B63]">点一下孩子，蹲下来轻声说句话</p>
            )}
          </div>

          <button
            type="button"
            onClick={handlePat}
            aria-label={`轻拍安抚孩子，当前安心度 ${comfortClicks} / ${COMFORT_TARGET}`}
            className="relative flex flex-col items-center justify-center rounded-lg px-3 py-1 transition-transform active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C82E2E]"
          >
            <KindergartenChildSvg step={comfortClicks} />
            <div className="mt-2.5 border-t border-b border-[#C9AB7A] px-3.5 py-1.5 text-[13.5px] font-medium text-[#292421]">
              “{childQuote}”
            </div>
          </button>
        </div>

        <div className="w-full pt-2">
          <div className="flex justify-between text-[11.5px] text-[#756B63] mb-1.5">
            <span>安心进度</span>
            <span className="font-mono font-bold text-[#292421] tabular-nums">
              {Math.round(pct)}%
            </span>
          </div>
          <div className="h-3 w-full rounded-[2px] border-[1.5px] border-[#292421] bg-[#FFF4E3] p-[2px]">
            <div
              className="h-full bg-[#C82E2E] transition-[width] duration-200 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <StageClearCard
          visible={showClear}
          ageTag="3 岁 · 记忆点亮"
          title="擦干眼泪，迈进教室"
          body="转身走出校门那一刻，躲在墙角悄悄抹眼泪的，其实是你自己。"
          ctaLabel="继续长大 · 去 6 岁"
          onNext={onNext}
        />
      </div>
    </section>
  );
};

/* ===========================
   STAGE 3: 6岁 · 乳牙与大书包
   =========================== */
interface Stage3Props {
  packed: [boolean, boolean, boolean];
  bagClosed: boolean;
  onPack: (index: 0 | 1 | 2) => void;
  onNext: () => void;
}

interface FlyingItem {
  id: number;
  kind: 'tooth' | 'pencil' | 'scarf';
  fromX: number;
  fromY: number;
}

export const Stage3Schoolbag: React.FC<Stage3Props> = ({ packed, bagClosed, onPack, onNext }) => {
  const [showClear, setShowClear] = useState(false);
  const [bagBounce, setBagBounce] = useState(false);
  const [flying, setFlying] = useState<FlyingItem | null>(null);
  const bagRef = useRef<HTMLDivElement | null>(null);
  const flyIdRef = useRef(0);

  const packedCount = packed.filter(Boolean).length;

  useEffect(() => {
    if (packedCount === 0) {
      setShowClear(false);
      setFlying(null);
    }
  }, [packedCount]);

  useEffect(() => {
    if (bagClosed) {
      const t = window.setTimeout(() => {
        soundEngine.playStageClear();
        setShowClear(true);
      }, 650);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [bagClosed]);

  const handlePackClick = (itemIdx: 0 | 1 | 2, e: React.MouseEvent<HTMLButtonElement>) => {
    if (packed[itemIdx]) return;
    const item = KEEPSAKE_ITEMS[itemIdx];
    const btnRect = e.currentTarget.getBoundingClientRect();
    const bagRect = bagRef.current?.getBoundingClientRect();
    const fromX = bagRect ? btnRect.left + btnRect.width / 2 - (bagRect.left + bagRect.width / 2) : 0;
    const fromY = bagRect ? btnRect.top + btnRect.height / 2 - (bagRect.top + bagRect.height / 2) : 110;

    const flyId = ++flyIdRef.current;
    setFlying({ id: flyId, kind: item.key, fromX, fromY });
    triggerHaptic(12);
    soundEngine.playPackItem(packedCount + 1);

    // Commit pack at midpoint of parabolic flight
    window.setTimeout(() => {
      onPack(itemIdx);
      setBagBounce(true);
      if (packedCount + 1 === 3) {
        soundEngine.playBagLatch();
      }
      window.setTimeout(() => setBagBounce(false), 240);
    }, 220);

    window.setTimeout(() => {
      setFlying((curr) => (curr?.id === flyId ? null : curr));
    }, 540);
  };

  return (
    <section
      aria-label="第 3 站：6 岁乳牙与大书包"
      className="animate-screen-in flex flex-1 flex-col px-5 pb-[calc(18px+env(safe-area-inset-bottom))] pt-1"
    >
      <div className="text-center mb-3">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#C82E2E]">
          第 3 站 · 6 岁
        </p>
        <h2 className="mt-0.5 text-[22px] font-black text-[#292421]">乳牙漏风，背上大书包</h2>
        <p className="mt-1 text-[13.5px] text-[#756B63]">
          小不点正式成了小学生。依次点一点，把三件成长信物装进书包。
        </p>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-between rounded-md border-[1.5px] border-[#292421] bg-[#FFFBF4] px-4 py-5 shadow-[3px_3px_0_rgba(41,36,33,0.08)] overflow-hidden">
        <div className="w-full flex items-center justify-between border-b border-[#C9AB7A] pb-2 text-[12px]">
          <span className="font-bold text-[#292421]">点击下方三件物品装入书包</span>
          <span className="font-mono font-bold text-[#C82E2E] tabular-nums">
            {packedCount} / 3
          </span>
        </div>

        {/* Schoolbag target zone */}
        <div ref={bagRef} className="relative flex flex-col items-center justify-center my-2">
          <SchoolbagSceneSvg packed={packed} closed={bagClosed} bounce={bagBounce} />
          {flying && (
            <div
              key={flying.id}
              aria-hidden="true"
              style={
                {
                  '--from-x': `${flying.fromX}px`,
                  '--from-y': `${flying.fromY}px`,
                } as React.CSSProperties
              }
              className="animate-fly-arc pointer-events-none absolute top-1/2 left-1/2 -ml-6 -mt-6 z-20"
            >
              <KeepsakeSvg kind={flying.kind} className="w-12 h-12" />
            </div>
          )}
          <p className="mt-1 text-[12px] font-bold text-[#756B63]">
            {bagClosed ? '书包扣好啦，准备去上学' : `已装入 ${packedCount} 件成长信物`}
          </p>
        </div>

        {/* 3 Keepsake interactive buttons */}
        <div className="grid w-full grid-cols-3 gap-2.5 pt-1">
          {KEEPSAKE_ITEMS.map((item) => {
            const done = packed[item.id];
            return (
              <button
                key={item.key}
                type="button"
                disabled={done}
                onClick={(e) => handlePackClick(item.id, e)}
                aria-label={`${done ? '已装入' : '装入'}${item.label}`}
                className={`flex flex-col items-center justify-center rounded border-[1.5px] px-2 py-3 text-center transition-all ${
                  done
                    ? 'border-[#C9AB7A] bg-[#FFF4E3]/60 opacity-45 cursor-default'
                    : 'border-[#292421] bg-[#FFF4E3] shadow-[2px_2px_0_#292421] active:translate-y-[2px] active:shadow-none cursor-pointer'
                }`}
              >
                <KeepsakeSvg kind={item.key} className="w-10 h-10 mb-1.5" />
                <span className="text-[12.5px] font-bold text-[#292421] whitespace-nowrap">
                  {item.label}
                </span>
                <span className="mt-0.5 text-[10.5px] text-[#756B63] leading-tight">
                  {done ? '已装好' : item.note}
                </span>
              </button>
            );
          })}
        </div>

        <StageClearCard
          visible={showClear}
          ageTag="6 岁 · 记忆点亮"
          title="正式成为小学生啦"
          body="书包比背影还宽，走起路来一晃一晃，你站在校门口目送了好久。"
          ctaLabel="继续长大 · 去 8 岁"
          onNext={onNext}
        />
      </div>
    </section>
  );
};

/* ===========================
   STAGE 4: 8岁 · 辅导作业深呼吸
   =========================== */
interface Stage4Props {
  calmProgress: number;
  onProgressChange: (nextProgress: number) => void;
  onNext: () => void;
}

export const Stage4Homework: React.FC<Stage4Props> = ({
  calmProgress,
  onProgressChange,
  onNext,
}) => {
  const [holding, setHolding] = useState(false);
  const [showClear, setShowClear] = useState(false);
  const progressRef = useRef(calmProgress);
  const holdingRef = useRef(false);
  const clearedRef = useRef(false);

  useEffect(() => {
    progressRef.current = calmProgress;
    if (calmProgress === 0) {
      clearedRef.current = false;
      setShowClear(false);
    }
  }, [calmProgress]);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (!clearedRef.current && (holdingRef.current || progressRef.current > 0)) {
        const res = stepCalmProgress(progressRef.current, holdingRef.current, dt);
        if (Math.abs(res.progress - progressRef.current) >= 0.05) {
          progressRef.current = res.progress;
          onProgressChange(res.progress);
        }
        if (res.completed && !clearedRef.current) {
          clearedRef.current = true;
          holdingRef.current = false;
          setHolding(false);
          soundEngine.playStageClear();
          triggerHaptic(24);
          window.setTimeout(() => setShowClear(true), 320);
        }
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    const stopAll = () => {
      holdingRef.current = false;
      setHolding(false);
    };
    window.addEventListener('pointerup', stopAll);
    window.addEventListener('pointercancel', stopAll);
    window.addEventListener('blur', stopAll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointerup', stopAll);
      window.removeEventListener('pointercancel', stopAll);
      window.removeEventListener('blur', stopAll);
    };
  }, [onProgressChange]);

  const startHold = () => {
    if (clearedRef.current) return;
    holdingRef.current = true;
    setHolding(true);
    soundEngine.playBreathStart();
    triggerHaptic(14);
  };

  const stopHold = () => {
    holdingRef.current = false;
    setHolding(false);
  };

  const metrics = stepCalmProgress(calmProgress, false, 0);
  const isJittering = !metrics.isCalmZone && !holding && calmProgress < 100;

  return (
    <section
      aria-label="第 4 站：8 岁辅导作业深呼吸"
      className="animate-screen-in flex flex-1 flex-col px-5 pb-[calc(18px+env(safe-area-inset-bottom))] pt-1"
    >
      <div className="text-center mb-3">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#C82E2E]">
          第 4 站 · 8 岁
        </p>
        <h2 className="mt-0.5 text-[22px] font-black text-[#292421]">晚上八点半的数学题</h2>
        <p className="mt-1 text-[13.5px] text-[#756B63]">
          同一道题讲了三遍又写错，血压正在飙升。长按按钮深呼吸稳住。
        </p>
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-between rounded-md border-[1.5px] border-[#292421] bg-[#FFFBF4] px-4 py-4 shadow-[3px_3px_0_rgba(41,36,33,0.08)] overflow-hidden">
        {/* Top live BP digital readout */}
        <div className="w-full flex items-center justify-between border-b border-[#C9AB7A] pb-2">
          <div>
            <span className="block text-[11px] font-bold text-[#756B63]">当前血压读数</span>
            <span
              className={`block text-[12px] font-bold ${
                metrics.isCalmZone ? 'text-[#2E6F4E]' : 'text-[#C82E2E]'
              }`}
            >
              {metrics.statusLabel}
            </span>
          </div>
          <div className="text-right">
            <span
              data-testid="bp-reading"
              className={`inline-block font-mono text-[32px] font-bold leading-none tabular-nums ${
                metrics.isCalmZone ? 'text-[#2E6F4E]' : 'text-[#C82E2E]'
              } ${isJittering ? 'animate-bp-jitter' : ''}`}
            >
              {metrics.bp}
            </span>
            <span className="ml-1 font-mono text-[11px] font-bold text-[#756B63]">mmHg</span>
          </div>
        </div>

        {/* Notebook & BP dial gauge SVG */}
        <div className="w-full flex justify-center py-1">
          <HomeworkMonitorSvg bp={metrics.bp} isCalm={metrics.isCalmZone} />
        </div>

        {/* Long-press concentric breathing button */}
        <div className="relative flex items-center justify-center my-1">
          {holding && (
            <>
              <span
                aria-hidden="true"
                className="animate-breath-ring pointer-events-none absolute h-32 w-32 rounded-full border-2 border-[#2E6F4E]"
              />
              <span
                aria-hidden="true"
                className="animate-breath-ring-delayed pointer-events-none absolute h-32 w-32 rounded-full border-2 border-[#2E6F4E]"
              />
            </>
          )}
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              startHold();
            }}
            onPointerUp={stopHold}
            onPointerLeave={stopHold}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                startHold();
              }
            }}
            onKeyUp={stopHold}
            onContextMenu={(e) => e.preventDefault()}
            style={{ touchAction: 'none' }}
            aria-label="长按深呼吸 · 亲生的"
            className={`relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border-[2.5px] border-[#292421] text-center transition-transform cursor-pointer select-none ${
              holding
                ? 'scale-95 bg-[#2E6F4E] text-[#FFF4E3] shadow-[0_2px_0_#292421]'
                : 'bg-[#C82E2E] text-[#FFF4E3] shadow-[0_5px_0_#292421]'
            }`}
          >
            <span className="text-[16px] font-black tracking-[0.06em]">
              {holding ? '慢慢呼气' : '深呼吸'}
            </span>
            <span className="mt-1 text-[12px] font-bold opacity-95">
              {holding ? '亲生的，亲生的' : '长按 · 亲生的'}
            </span>
          </button>
        </div>

        {/* Calm meter */}
        <div className="w-full pt-1">
          <div className="flex justify-between text-[11.5px] text-[#756B63] mb-1">
            <span>情绪稳住进度（目标 {BP_HIGH} → 115）</span>
            <span className="font-mono font-bold text-[#292421] tabular-nums">
              {Math.round(calmProgress)}%
            </span>
          </div>
          <div className="h-3 w-full rounded-[2px] border-[1.5px] border-[#292421] bg-[#FFF4E3] p-[2px]">
            <div
              className="h-full"
              style={{
                width: `${Math.min(100, calmProgress)}%`,
                backgroundColor: metrics.isCalmZone ? '#2E6F4E' : '#C82E2E',
              }}
            />
          </div>
        </div>

        <StageClearCard
          visible={showClear}
          ageTag="8 岁 · 记忆点亮"
          title="呼，血压稳住了！"
          body="鸡飞狗跳是真的，讲完题凑过来抱你一下说谢谢时，心立刻又化了。"
          ctaLabel="迎接 10 岁成长礼"
          onNext={onNext}
        />
      </div>
    </section>
  );
};

/* ===========================
   STAGE 5: 10岁 · 点亮蓝田校区十岁蛋糕
   =========================== */
interface Stage5Props {
  childName: string;
  lit1: boolean;
  lit0: boolean;
  onLightCandle: (candle: '1' | '0') => void;
  onFinish: () => void;
  onCelebrate: () => void;
}

export const Stage5Cake: React.FC<Stage5Props> = ({
  childName,
  lit1,
  lit0,
  onLightCandle,
  onFinish,
  onCelebrate,
}) => {
  const [showClear, setShowClear] = useState(false);
  const celebratedRef = useRef(false);
  const bothLit = lit1 && lit0;

  useEffect(() => {
    if (!lit1 && !lit0) {
      celebratedRef.current = false;
      setShowClear(false);
    }
  }, [lit1, lit0]);

  useEffect(() => {
    if (bothLit && !celebratedRef.current) {
      celebratedRef.current = true;
      onCelebrate();
      soundEngine.playBirthdayMelody();
      triggerHaptic(30);
      const t = window.setTimeout(() => setShowClear(true), 1400);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [bothLit, onCelebrate]);

  const handleCandleTap = (num: '1' | '0') => {
    if ((num === '1' && lit1) || (num === '0' && lit0)) return;
    onLightCandle(num);
    soundEngine.playCandleIgnite(num === '1' ? 587.33 : 659.25);
    triggerHaptic(15);
  };

  return (
    <section
      aria-label="终点站：10 岁点亮蓝田校区十岁蛋糕"
      className="animate-screen-in flex flex-1 flex-col px-5 pb-[calc(18px+env(safe-area-inset-bottom))] pt-1"
    >
      <div className="text-center mb-3">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#C82E2E]">
          终点站 · 10 岁
        </p>
        <h2 className="mt-0.5 text-[22px] font-black text-[#292421]">点亮十岁的两根蜡烛</h2>
        <p className="mt-1 text-[13.5px] text-[#756B63]">
          <span className="font-mono font-bold text-[#292421] tabular-nums">3,650</span> 个日夜走到蓝田校区。轻点「1」和「0」，为{childName}点亮十岁。
        </p>
      </div>

      <div
        className={`relative flex flex-1 flex-col items-center justify-between rounded-md border-[1.5px] border-[#292421] px-4 py-4 shadow-[3px_3px_0_rgba(41,36,33,0.08)] overflow-hidden transition-colors duration-500 ${
          bothLit ? 'bg-[#FFF0D4]' : 'bg-[#FFFBF4]'
        }`}
      >
        <div className="w-full flex items-center justify-between border-b border-[#C9AB7A] pb-2 text-[12px]">
          <span className="font-bold text-[#292421]">
            {bothLit ? '十岁蜡烛已全部点亮' : '依次点击数字「1」和「0」点亮'}
          </span>
          <span className="font-mono font-bold text-[#C82E2E] tabular-nums">
            {(lit1 ? 1 : 0) + (lit0 ? 1 : 0)} / 2
          </span>
        </div>

        {/* Interactive Candles + Cake Scene */}
        <div className="relative my-auto flex w-full flex-col items-center justify-center pt-1">
          <div className="relative z-10 -mb-[48px] flex items-end gap-4">
            <button
              type="button"
              onClick={() => handleCandleTap('1')}
              aria-label={lit1 ? '数字 1 蜡烛已点亮' : '点亮数字 1 蜡烛'}
              aria-pressed={lit1}
              className="group flex min-w-[50px] flex-col items-center cursor-pointer transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-[#C82E2E]"
            >
              <CandleFlameSvg lit={lit1} />
              <span
                className={`-mt-1.5 text-[46px] font-black leading-none transition-colors ${
                  lit1 ? 'text-[#C82E2E]' : 'text-[#756B63]'
                }`}
                style={{
                  fontFamily: 'var(--font-display-en)',
                  WebkitTextStroke: '1.6px #292421',
                }}
              >
                1
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCandleTap('0')}
              aria-label={lit0 ? '数字 0 蜡烛已点亮' : '点亮数字 0 蜡烛'}
              aria-pressed={lit0}
              className="group flex min-w-[50px] flex-col items-center cursor-pointer transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-[#C82E2E]"
            >
              <CandleFlameSvg lit={lit0} />
              <span
                className={`-mt-1.5 text-[46px] font-black leading-none transition-colors ${
                  lit0 ? 'text-[#C82E2E]' : 'text-[#756B63]'
                }`}
                style={{
                  fontFamily: 'var(--font-display-en)',
                  WebkitTextStroke: '1.6px #292421',
                }}
              >
                0
              </span>
            </button>
          </div>

          <BirthdayCakeSceneSvg lit1={lit1} lit0={lit0} />
        </div>

        <p className="w-full border-t border-[#C9AB7A] pt-2 text-center text-[12px] font-medium text-[#756B63]">
          孩子 10 岁了，大人也辛苦了，今天一起吃口甜的。
        </p>

        <StageClearCard
          visible={showClear}
          ageTag="10 岁成长礼"
          title={`${childName}，十岁快乐！`}
          body="十年前迎来一个小生命，十年后收获一个温暖的少年。今天，大人孩子一起吃口甜的。"
          ctaLabel="领取十年养娃毕业证"
          onNext={onFinish}
        />
      </div>
    </section>
  );
};
