import React, { useEffect, useRef, useState } from 'react';
import { ParentRole, PosterTheme, PRESET_WISHES } from '../game/types';
import { renderCertificatePoster } from '../utils/posterRenderer';
import { soundEngine } from '../utils/audio';

interface ResultScreenProps {
  childName: string;
  className: string;
  role: ParentRole;
  badgeTitle: string;
  wish: string;
  theme: PosterTheme;
  onSelectTheme: (theme: PosterTheme) => void;
  onUpdateWish: (wish: string) => void;
  onReplay: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  childName,
  className,
  role,
  badgeTitle,
  wish,
  theme,
  onSelectTheme,
  onUpdateWish,
  onReplay,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [posterUrl, setPosterUrl] = useState<string>('');
  const [draftWish, setDraftWish] = useState<string>('');

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const url = renderCertificatePoster(canvas, {
        childName,
        className,
        role,
        badgeTitle,
        wish,
        theme,
      });
      setPosterUrl(url);
    };

    draw();
    // Re-draw once web fonts finish loading if needed
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(draw);
    }
  }, [childName, className, role, badgeTitle, wish, theme]);

  const handleApplyCustomWish = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftWish.trim();
    if (!trimmed) return;
    onUpdateWish(trimmed);
    soundEngine.playTone(680, 0.09, 'triangle', 0.06);
  };

  return (
    <section
      aria-label="十年养娃毕业证海报"
      className="animate-screen-in flex flex-1 flex-col overflow-y-auto px-5 pb-[calc(22px+env(safe-area-inset-bottom))] pt-1"
    >
      <div className="text-center mb-3">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#C82E2E]">
          ★ 十年养娃毕业证 ★
        </p>
        <h2 className="mt-0.5 text-[21px] font-black text-[#292421]">纪念海报已生成</h2>
        <p className="mt-0.5 text-[12.5px] text-[#756B63]">
          长按下方图片保存到相册，发班群或朋友圈留念
        </p>
      </div>

      {/* Theme Toggle: Cream Classic vs Tomato Red Celebration */}
      <div className="mb-3 flex items-center justify-between gap-2 rounded border-[1.5px] border-[#292421] bg-[#FFFBF4] p-1">
        <button
          type="button"
          onClick={() => {
            onSelectTheme('cream');
            soundEngine.playTone(540, 0.08, 'sine', 0.06);
          }}
          aria-pressed={theme === 'cream'}
          className={`flex-1 h-10 rounded-[3px] text-[13px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
            theme === 'cream'
              ? 'bg-[#292421] text-[#FFF4E3]'
              : 'text-[#756B63] hover:text-[#292421]'
          }`}
        >
          奶油白经典款
        </button>
        <button
          type="button"
          onClick={() => {
            onSelectTheme('red');
            soundEngine.playTone(620, 0.08, 'sine', 0.06);
          }}
          aria-pressed={theme === 'red'}
          className={`flex-1 h-10 rounded-[3px] text-[13px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
            theme === 'red'
              ? 'bg-[#C82E2E] text-[#FFF4E3]'
              : 'text-[#756B63] hover:text-[#292421]'
          }`}
        >
          番茄红庆典款
        </button>
      </div>

      {/* HD Poster Preview (Real <img> for WeChat long-press save) */}
      <div className="rounded-md border-[1.5px] border-[#292421] bg-[#FFFBF4] p-2.5 shadow-[3px_3px_0_rgba(41,36,33,0.08)]">
        <div className="flex justify-center">
          {posterUrl ? (
            <img
              id="posterImg"
              data-testid="poster-image"
              data-theme={theme}
              src={posterUrl}
              alt={`${className} ${childName} 十年养娃毕业证海报`}
              className="allow-save block w-full max-w-[300px] rounded-[4px] border border-[#C9AB7A]"
            />
          ) : (
            <div className="flex aspect-[750/1280] w-full max-w-[300px] items-center justify-center bg-[#FFF4E3] text-[13px] text-[#756B63]">
              正在绘制高清证书…
            </div>
          )}
        </div>
        <p className="mt-2 text-center text-[12px] font-bold text-[#C82E2E]">
          长按上方海报即可保存相册或转发家长群
        </p>
      </div>

      {/* Hidden 2x HD Canvas */}
      <canvas ref={canvasRef} width={750} height={1280} className="hidden" aria-hidden="true" />

      {/* Ten-Year Wish Selector & Custom Input */}
      <div className="mt-3 rounded-md border-[1.5px] border-[#292421] bg-[#FFFBF4] p-3.5">
        <p className="text-[12px] font-bold text-[#292421] mb-2">
          更换印在证书上的十岁寄语
        </p>
        <div className="grid grid-cols-4 gap-1.5 mb-2.5">
          {PRESET_WISHES.map((item, idx) => {
            const active = wish === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setDraftWish('');
                  onUpdateWish(item);
                  soundEngine.playTone(580, 0.08, 'sine', 0.06);
                }}
                aria-pressed={active}
                className={`h-9 rounded border text-[12px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border-[#C82E2E] bg-[#C82E2E] text-[#FFF4E3]'
                    : 'border-[#C9AB7A] bg-[#FFF4E3]/70 text-[#292421] hover:border-[#292421]'
                }`}
              >
                寄语 {idx + 1}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleApplyCustomWish} className="flex gap-2">
          <label htmlFor="customWishInput" className="sr-only">
            自定义十岁寄语
          </label>
          <input
            id="customWishInput"
            type="text"
            maxLength={34}
            value={draftWish}
            onChange={(e) => setDraftWish(e.target.value)}
            placeholder="或写一句给十岁孩子的话…"
            className="h-10 flex-1 rounded border-[1.5px] border-[#C9AB7A] bg-[#FFF4E3]/60 px-3 text-[13.5px] text-[#292421] placeholder:text-[#756B63]/75 outline-none focus:border-[#C82E2E] focus:bg-[#FFFBF4]"
          />
          <button
            type="submit"
            className="h-10 rounded bg-[#292421] px-4 text-[13px] font-bold text-[#FFF4E3] whitespace-nowrap cursor-pointer active:opacity-85"
          >
            更新
          </button>
        </form>
      </div>

      {/* Replay Action */}
      <button
        type="button"
        onClick={onReplay}
        className="mt-3 h-11 w-full rounded border-[1.5px] border-[#292421] bg-[#FFFBF4] text-[14.5px] font-bold text-[#292421] transition-colors hover:bg-[#FFF4E3] active:translate-y-[1px] cursor-pointer"
      >
        再走一遍这十年
      </button>
    </section>
  );
};
