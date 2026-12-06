export type ScreenId = 'cover' | 'stage1' | 'stage2' | 'stage3' | 'stage4' | 'stage5' | 'result';

export type ParentRole = '妈妈' | '爸爸' | '爸妈';

export type PosterTheme = 'cream' | 'red';

export interface KeepsakeItem {
  id: 0 | 1 | 2;
  key: 'tooth' | 'pencil' | 'scarf';
  label: string;
  note: string;
}

export interface GameState {
  screen: ScreenId;
  childName: string;
  className: string;
  role: ParentRole;
  soundOn: boolean;
  // Stage 1: 1岁 凌晨摇奶瓶
  milkClicks: number;
  bottleAngle: number;
  bottleAngularVel: number;
  // Stage 2: 3岁 幼儿园门口
  comfortClicks: number;
  // Stage 3: 6岁 乳牙与大书包
  packed: [boolean, boolean, boolean];
  bagClosed: boolean;
  // Stage 4: 8岁 辅导作业深呼吸
  calmProgress: number; // 0..100
  holdingCalm: boolean;
  // Stage 5: 10岁 点亮蛋糕
  lit1: boolean;
  lit0: boolean;
  // Result & Poster
  startTimeMs: number;
  badgeTitle: string;
  wish: string;
  posterTheme: PosterTheme;
}

export const CLASS_LIST: readonly string[] = [
  '四(1)班',
  '四(2)班',
  '四(3)班',
  '四(4)班',
  '四(5)班',
  '四(6)班',
  '四(7)班',
  '四(8)班',
  '四(9)班',
  '四(10)班',
  '四(11)班',
  '四(12)班',
  '四(13)班',
  '四(14)班',
];

export const PARENT_ROLES: readonly ParentRole[] = ['妈妈', '爸爸', '爸妈'];

export const TIMELINE_STOPS = [
  { stage: 1, label: '1岁', short: '摇奶' },
  { stage: 2, label: '3岁', short: '入园' },
  { stage: 3, label: '6岁', short: '书包' },
  { stage: 4, label: '8岁', short: '作业' },
  { stage: 5, label: '10岁', short: '成长' },
] as const;

export const MILK_TARGET = 8;
export const COMFORT_TARGET = 5;
export const BP_HIGH = 178;
export const BP_CALM = 115;

export const MILK_FLOAT_WORDS = [
  '轻轻摇匀',
  '试一下手腕温度',
  '不挂壁了',
  '再摇两下就好',
] as const;

export const COMFORT_PARENT_LINES = [
  '放学我第一个来接你',
  '老师在门口招手呢',
  '回头看，我一直站在这儿',
  '擦擦眼泪，今天真勇敢',
  '进去玩吧，下午见',
] as const;

export const COMFORT_CHILD_QUOTES = [
  '不要走，我要回家……',
  '那你要早点来接我',
  '真的第一个来吗？',
  '嗯，我不哭了',
  '拉钩，下午校门口见',
  '拜拜，我进教室啦！',
] as const;

export const KEEPSAKE_ITEMS: readonly KeepsakeItem[] = [
  { id: 0, key: 'tooth', label: '第一颗乳牙', note: '说话开始漏风了' },
  { id: 1, key: 'pencil', label: '削尖的铅笔', note: '写下第一个名字' },
  { id: 2, key: 'scarf', label: '鲜艳红领巾', note: '反复练习系了十遍' },
];

export const PRESET_WISHES: readonly string[] = [
  '吵过作业，红过眼眶，有你的这十年真甜。',
  '十岁啦，慢慢长大，家里永远有热饭和灯。',
  '愿你睡得香、笑得开，一直保有一点天真。',
  '平平安安，自在生长，下一个十年继续同行。',
];

export const BADGE_POOL: readonly string[] = [
  '3,650天全勤守护者',
  '稳住血压陪读冠军',
  '凌晨三点摇奶冠军',
  '十年温柔同行者',
];

export const BRAND_INFO = {
  school: '平阳新纪元学校 · 蓝田校区',
  schoolShort: '平阳新纪元蓝田校区',
  brandName: '左一右二',
  category: '烘焙 · 咖啡 · 甜品',
  slogan: 'Fresh is best',
  closingLine: '孩子10岁了，大人也辛苦了，今天一起吃口甜的。',
} as const;
