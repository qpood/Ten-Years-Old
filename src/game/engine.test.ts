import test from 'node:test';
import assert from 'node:assert/strict';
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
  stepBottlePhysics,
  stepCalmProgress,
  togglePosterTheme,
  updatePosterWish,
} from './engine';
import {
  BADGE_POOL,
  BP_CALM,
  BP_HIGH,
  BRAND_INFO,
  CLASS_LIST,
  COMFORT_CHILD_QUOTES,
  COMFORT_PARENT_LINES,
  COMFORT_TARGET,
  KEEPSAKE_ITEMS,
  MILK_FLOAT_WORDS,
  MILK_TARGET,
  PRESET_WISHES,
} from './types';

test('class list covers 四(1)班 through 四(14)班', () => {
  assert.equal(CLASS_LIST.length, 14);
  assert.equal(CLASS_LIST[0], '四(1)班');
  assert.equal(CLASS_LIST[13], '四(14)班');
});

test('startJourney moves to stage1 and preserves parent info', () => {
  const s0 = createInitialState();
  const s1 = startJourney(s0, 1000, {
    childName: '  朵朵  ',
    className: '四(6)班',
    role: '爸爸',
  });
  assert.equal(s1.screen, 'stage1');
  assert.equal(getStageNumber(s1.screen), 1);
  assert.equal(getDisplayChildName(s1.childName), '朵朵');
  assert.equal(s1.className, '四(6)班');
  assert.equal(s1.role, '爸爸');
});

test('Stage 1 bottle shake increments to target and damps inertia back to rest', () => {
  let s = startJourney(createInitialState(), 1000);
  let completed = false;
  for (let i = 0; i < MILK_TARGET; i++) {
    const res = shakeBottle(s);
    s = res.next;
    completed = res.completedNow;
  }
  assert.equal(s.milkClicks, MILK_TARGET);
  assert.equal(completed, true);
  assert.notEqual(s.bottleAngle, 0);

  let angle = s.bottleAngle;
  let vel = s.bottleAngularVel;
  for (let step = 0; step < 180; step++) {
    const next = stepBottlePhysics(angle, vel, 0.016);
    angle = next.angle;
    vel = next.angularVel;
  }
  assert.equal(angle, 0);
  assert.equal(vel, 0);
});

test('Stage 2 patting reaches comfort target at 5 taps', () => {
  let s = startJourney(createInitialState(), 1000);
  let done = false;
  for (let i = 0; i < COMFORT_TARGET; i++) {
    const res = patChild(s);
    s = res.next;
    done = res.completedNow;
  }
  assert.equal(s.comfortClicks, COMFORT_TARGET);
  assert.equal(done, true);
});

test('Stage 3 packing all 3 keepsakes closes the bag', () => {
  let s = startJourney(createInitialState(), 1000);
  const r0 = packKeepsake(s, 0);
  assert.equal(r0.packedCount, 1);
  assert.equal(r0.completedNow, false);
  const dup = packKeepsake(r0.next, 0);
  assert.equal(dup.packedCount, 1);
  const r1 = packKeepsake(dup.next, 1);
  assert.equal(r1.packedCount, 2);
  const r2 = packKeepsake(r1.next, 2);
  assert.equal(r2.packedCount, 3);
  assert.equal(r2.completedNow, true);
  assert.equal(r2.next.bagClosed, true);
});

test('Stage 4 holding deep breath lowers BP from 178 to 115 calm green zone', () => {
  let p = 0;
  let last = stepCalmProgress(p, false, 0.05);
  assert.equal(last.bp, BP_HIGH);
  assert.equal(last.isCalmZone, false);

  for (let i = 0; i < 60; i++) {
    last = stepCalmProgress(p, true, 0.05);
    p = last.progress;
  }
  assert.equal(last.completed, true);
  assert.equal(last.bp, BP_CALM);
  assert.equal(last.isCalmZone, true);
});

test('Stage 5 lighting both 1 and 0 candles triggers celebration and result poster state', () => {
  const s0 = startJourney(createInitialState(), 1000, { childName: '小宇' });
  const c1 = lightCandle(s0, '1');
  assert.equal(c1.changed, true);
  assert.equal(c1.allLitNow, false);
  const c0 = lightCandle(c1.next, '0');
  assert.equal(c0.changed, true);
  assert.equal(c0.allLitNow, true);

  const res = completeJourneyToResult(c0.next, 35000);
  assert.equal(res.screen, 'result');
  assert.ok(BADGE_POOL.includes(res.badgeTitle));

  const red = togglePosterTheme(res, 'red');
  assert.equal(red.posterTheme, 'red');

  const wished = updatePosterWish(red, '平安长大，一直开心');
  assert.equal(wished.wish, '平安长大，一直开心');

  const reset = resetToCover(wished);
  assert.equal(reset.screen, 'cover');
  assert.equal(reset.milkClicks, 0);
  assert.equal(reset.lit1, false);
  assert.equal(reset.childName, '小宇');
});

test('All copy strings obey redlines (no em-dash, no AI cliches, no marketing buzzwords)', () => {
  const allCopy = [
    ...Object.values(BRAND_INFO),
    ...MILK_FLOAT_WORDS,
    ...COMFORT_PARENT_LINES,
    ...COMFORT_CHILD_QUOTES,
    ...KEEPSAKE_ITEMS.flatMap((k) => [k.label, k.note]),
    ...PRESET_WISHES,
    ...BADGE_POOL,
  ];
  const banned = ['——', '不是', '而是', '不仅', '匠心', '臻选', '高级', '极致', '爆款', '重磅', '赋能', '天花板', '萃迪'];
  for (const text of allCopy) {
    for (const word of banned) {
      assert.equal(text.includes(word), false, `Found banned word "${word}" in "${text}"`);
    }
  }
});

test('shouldShowInitialLoader displays loader on normal launch and skips on autostart=1', () => {
  assert.equal(shouldShowInitialLoader(''), true);
  assert.equal(shouldShowInitialLoader('?from=wechat'), true);
  assert.equal(shouldShowInitialLoader('?autostart=1'), false);
});

