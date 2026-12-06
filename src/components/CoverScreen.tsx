import React from 'react';
import { BRAND_INFO, CLASS_LIST, PARENT_ROLES, ParentRole } from '../game/types';
import { BrandMark } from './BrandMark';
import { CoverCakeEmblem } from './StageIllustrations';

interface CoverScreenProps {
  childName: string;
  className: string;
  role: ParentRole;
  onChangeName: (name: string) => void;
  onChangeClass: (cls: string) => void;
  onChangeRole: (role: ParentRole) => void;
  onStart: () => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({
  childName,
  className,
  role,
  onChangeName,
  onChangeClass,
  onChangeRole,
  onStart,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart();
  };

  return (
    <section
      aria-label="活动封面"
      className="animate-screen-in flex flex-1 flex-col overflow-y-auto px-5 pb-[calc(18px+env(safe-area-inset-bottom))] pt-2"
    >
      {/* Hero Centerpiece */}
      <div className="flex flex-col items-center text-center pt-2 pb-4">
        <CoverCakeEmblem className="w-36 h-28 mb-1.5" />
        <p className="text-[11px] font-bold tracking-[0.2em] text-[#756B63]">
          十岁成长礼 · 家长互动留念
        </p>
        <h1 className="mt-1 text-[28px] font-black tracking-[0.06em] text-[#292421] leading-tight [text-wrap:balance]">
          陪你走过这十年
        </h1>
        <p className="mt-2 max-w-[292px] text-[13.5px] leading-[1.5] text-[#756B63]">
          从 0 岁到 10 岁，<span className="font-mono font-bold text-[#292421] tabular-nums">3,650</span> 个日夜。花一分钟重温五个瞬间，领一张十岁纪念证书。
        </p>
      </div>

      {/* Clean Double-Rule Form Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-md border-[1.5px] border-[#292421] bg-[#FFFBF4] p-4 shadow-[3px_3px_0_rgba(41,36,33,0.08)]"
      >
        <div className="space-y-3">
          <div>
            <label
              htmlFor="childNameInput"
              className="block text-[12px] font-bold text-[#292421] mb-1.5"
            >
              孩子小名 <span className="font-normal text-[#756B63]">（选填，将印在证书上）</span>
            </label>
            <input
              id="childNameInput"
              type="text"
              maxLength={10}
              value={childName}
              onChange={(e) => onChangeName(e.target.value)}
              placeholder="例如：朵朵、小宇、宝贝"
              className="h-11 w-full rounded border-[1.5px] border-[#C9AB7A] bg-[#FFF4E3]/60 px-3 text-[15px] text-[#292421] placeholder:text-[#756B63]/70 outline-none transition-colors focus:border-[#C82E2E] focus:bg-[#FFFBF4]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="classSelect"
                className="block text-[12px] font-bold text-[#292421] mb-1.5"
              >
                所在班级
              </label>
              <div className="relative">
                <select
                  id="classSelect"
                  value={className}
                  onChange={(e) => onChangeClass(e.target.value)}
                  className="h-11 w-full appearance-none rounded border-[1.5px] border-[#C9AB7A] bg-[#FFF4E3]/60 pl-3 pr-8 text-[14.5px] font-medium text-[#292421] outline-none transition-colors focus:border-[#C82E2E] focus:bg-[#FFFBF4]"
                >
                  {CLASS_LIST.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-[#292421]"
                >
                  ▾
                </span>
              </div>
            </div>

            <div>
              <span className="block text-[12px] font-bold text-[#292421] mb-1.5">
                你的身份
              </span>
              <div
                className="grid grid-cols-3 gap-1 rounded border-[1.5px] border-[#C9AB7A] bg-[#FFF4E3]/60 p-1 h-11"
                role="radiogroup"
                aria-label="你的身份"
              >
                {PARENT_ROLES.map((item) => {
                  const active = role === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onChangeRole(item)}
                      className={`rounded-[3px] text-[13px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C82E2E] text-[#FFF4E3]'
                          : 'text-[#756B63] hover:text-[#292421]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          data-start="true"
          className="mt-4 h-12 w-full rounded bg-[#C82E2E] text-[16px] font-bold tracking-[0.08em] text-[#FFF4E3] shadow-[0_4px_0_#292421] transition-transform active:translate-y-[2px] active:shadow-[0_2px_0_#292421] cursor-pointer"
        >
          出发，重走这十年
        </button>
      </form>

      {/* Quiet Restrained Brand Footer */}
      <footer className="mt-auto pt-4 double-rule-top flex flex-col items-center gap-1.5">
        <BrandMark variant="full" color="red" />
        <p className="text-[11px] text-[#756B63] text-center">
          {BRAND_INFO.schoolShort} · 每班 6 寸主蛋糕与 50 个杯子蛋糕同庆
        </p>
      </footer>
    </section>
  );
};
