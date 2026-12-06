import {
  BADGE_POOL,
  BP_CALM,
  BP_HIGH,
  CLASS_LIST,
  COMFORT_TARGET,
  GameState,
  MILK_TARGET,
  ParentRole,
  PosterTheme,
  PRESET_WISHES,
  ScreenId,
} from './types';

export function createInitialState(overrides?: Partial<GameState>): GameState {
  return {
    screen: 'cover',
    childName: '',
    className: CLASS_LIST[0],
    role: '妈妈',
    soundOn: true,
    milkClicks: 0,
    bottleAngle: 0,
    bottleAngularVel: 0,
    comfortClicks: 0,
    packed: [false, false, false],
    bagClosed: false,
    calmProgress: 0,
    holdingCalm: false,
    lit1: false,
    lit0: false,
    startTimeMs: 0,
    badgeTitle: BADGE_POOL[0],
    wish: PRESET_WISHES[0],
    posterTheme: 'cream',
    ...overrides,
  };
}

export function getDisplayChildName(rawName: string): string {
  const cleaned = rawName.trim().slice(0, 10);
  return cleaned.length > 0 ? cleaned : '宝贝';
}

export function shouldShowInitialLoader(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') !== '1';
}

export function getStageNumber(screen: ScreenId): number {
  switch (screen) {
    case 'stage1':
      return 1;
    case 'stage2':
      return 2;
    case 'stage3':
      return 3;
    case 'stage4':
      return 4;
    case 'stage5':
      return 5;
    default:
      return 0;
  }
}

export function startJourney(
  state: GameState,
  nowMs: number,
  input?: { childName?: string; className?: string; role?: ParentRole }
): GameState {
  return {
    ...createInitialState({
      soundOn: state.soundOn,
      posterTheme: state.posterTheme,
      wish: state.wish,
    }),
    screen: 'stage1',
    childName: input?.childName !== undefined ? input.childName.trim().slice(0, 10) : state.childName,
    className: input?.className ?? state.className,
    role: input?.role ?? state.role,
    startTimeMs: nowMs,
  };
}

export function shakeBottle(state: GameState): {
  next: GameState;
  completedNow: boolean;
} {
  if (state.milkClicks >= MILK_TARGET) {
    return { next: state, completedNow: false };
  }
  const milkClicks = state.milkClicks + 1;
  // Alternating torque impulse creates natural back-and-forth inertia
  const dir = milkClicks % 2 === 1 ? -1 : 1;
  const bottleAngularVel = dir * (240 + Math.min(milkClicks * 14, 90));
  const bottleAngle = dir * 18;
  return {
    next: {
      ...state,
      milkClicks,
      bottleAngle,
      bottleAngularVel,
    },
    completedNow: milkClicks >= MILK_TARGET,
  };
}

export function stepBottlePhysics(
  angle: number,
  angularVel: number,
  dtSeconds: number
): { angle: number; angularVel: number } {
  const dt = Math.min(Math.max(dtSeconds, 0), 0.05);
  const stiffness = 130;
  const damping = 7.5;
  const accel = -stiffness * angle - damping * angularVel;
  let nextVel = angularVel + accel * dt;
  let nextAngle = angle + nextVel * dt;
  if (Math.abs(nextAngle) < 0.08 && Math.abs(nextVel) < 0.4) {
    nextAngle = 0;
    nextVel = 0;
  }
  return { angle: nextAngle, angularVel: nextVel };
}

export function patChild(state: GameState): {
  next: GameState;
  completedNow: boolean;
} {
  if (state.comfortClicks >= COMFORT_TARGET) {
    return { next: state, completedNow: false };
  }
  const comfortClicks = state.comfortClicks + 1;
  return {
    next: {
      ...state,
      comfortClicks,
    },
    completedNow: comfortClicks >= COMFORT_TARGET,
  };
}

export function packKeepsake(
  state: GameState,
  itemIndex: 0 | 1 | 2
): {
  next: GameState;
  packedCount: number;
  completedNow: boolean;
} {
  if (state.packed[itemIndex]) {
    const count = state.packed.filter(Boolean).length;
    return { next: state, packedCount: count, completedNow: false };
  }
  const packed: [boolean, boolean, boolean] = [...state.packed];
  packed[itemIndex] = true;
  const packedCount = packed.filter(Boolean).length;
  const completedNow = packedCount === 3;
  return {
    next: {
      ...state,
      packed,
      bagClosed: completedNow,
    },
    packedCount,
    completedNow,
  };
}

export function stepCalmProgress(
  currentProgress: number,
  holding: boolean,
  dtSeconds: number
): {
  progress: number;
  bp: number;
  isCalmZone: boolean;
  statusLabel: string;
  completed: boolean;
} {
  const dt = Math.min(Math.max(dtSeconds, 0), 0.05);
  // Takes ~2.4 seconds of steady holding to calm from 0 to 100
  const climbPerSec = 42;
  const decayPerSec = 14;
  let progress = currentProgress;
  if (progress < 100) {
    progress = holding
      ? Math.min(100, progress + climbPerSec * dt)
      : Math.max(0, progress - decayPerSec * dt);
  }
  const bp = Math.round(BP_HIGH - (progress / 100) * (BP_HIGH - BP_CALM));
  const isCalmZone = bp <= 130;
  let statusLabel = '偏高 · 距离拍桌子还剩 2 秒';
  if (progress >= 80) {
    statusLabel = '平稳 · 温柔家长已上线';
  } else if (progress >= 35) {
    statusLabel = '回落 · 呼气，默念亲生的';
  }
  return {
    progress,
    bp,
    isCalmZone,
    statusLabel,
    completed: progress >= 100,
  };
}

export function lightCandle(
  state: GameState,
  candle: '1' | '0'
): {
  next: GameState;
  changed: boolean;
  allLitNow: boolean;
} {
  if (candle === '1' && state.lit1) {
    return { next: state, changed: false, allLitNow: false };
  }
  if (candle === '0' && state.lit0) {
    return { next: state, changed: false, allLitNow: false };
  }
  const lit1 = candle === '1' ? true : state.lit1;
  const lit0 = candle === '0' ? true : state.lit0;
  return {
    next: {
      ...state,
      lit1,
      lit0,
    },
    changed: true,
    allLitNow: lit1 && lit0,
  };
}

export function pickHonorBadge(startTimeMs: number, finishTimeMs: number, childName: string): string {
  const elapsedSec = Math.max(0, Math.floor((finishTimeMs - startTimeMs) / 1000));
  const nameSeed = Array.from(childName).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const idx = (elapsedSec + nameSeed) % BADGE_POOL.length;
  return BADGE_POOL[idx];
}

export function completeJourneyToResult(state: GameState, nowMs: number): GameState {
  return {
    ...state,
    screen: 'result',
    badgeTitle: pickHonorBadge(state.startTimeMs, nowMs, getDisplayChildName(state.childName)),
  };
}

export function updatePosterWish(state: GameState, rawWish: string): GameState {
  const cleaned = rawWish.trim().slice(0, 34);
  if (!cleaned) return state;
  return { ...state, wish: cleaned };
}

export function togglePosterTheme(state: GameState, theme: PosterTheme): GameState {
  return { ...state, posterTheme: theme };
}

export function resetToCover(state: GameState): GameState {
  return createInitialState({
    childName: state.childName,
    className: state.className,
    role: state.role,
    soundOn: state.soundOn,
    posterTheme: state.posterTheme,
  });
}
