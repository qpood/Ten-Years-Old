import { BRAND_INFO, ParentRole, PosterTheme, TIMELINE_STOPS } from '../game/types';

export interface PosterPayload {
  childName: string;
  className: string;
  role: ParentRole;
  badgeTitle: string;
  wish: string;
  theme: PosterTheme;
}

const FONT_CN = '"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
const FONT_EN = '"Archivo", "Noto Sans SC", sans-serif';
const FONT_MONO = '"Roboto Mono", ui-monospace, Menlo, monospace';

function drawPolygon(ctx: CanvasRenderingContext2D, pts: Array<[number, number]>) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fill();
}

/**
 * Draws the exact monochrome「左一右二」geometric vector wordmark on Canvas2D
 * without any font distortion or stretching (aspect 5.33:1).
 */
function drawBrandWordmarkCanvas(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  topY: number,
  width: number,
  color: string
) {
  const scale = width / 320;
  ctx.save();
  ctx.translate(centerX - width / 2, topY);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;

  // 左
  drawPolygon(ctx, [[8, 11], [68, 11], [63, 20], [4, 20]]);
  drawPolygon(ctx, [[27, 5], [38, 5], [21, 54], [9, 54]]);
  drawPolygon(ctx, [[31, 26], [65, 26], [61, 34], [27, 34]]);
  drawPolygon(ctx, [[43, 32], [53, 32], [51, 48], [41, 48]]);
  drawPolygon(ctx, [[23, 46], [69, 46], [65, 55], [19, 55]]);

  // 一
  drawPolygon(ctx, [[86, 25], [148, 25], [142, 36], [80, 36]]);

  // 右
  drawPolygon(ctx, [[164, 11], [224, 11], [219, 20], [160, 20]]);
  drawPolygon(ctx, [[184, 5], [195, 5], [177, 54], [165, 54]]);
  ctx.beginPath();
  ctx.moveTo(185, 26);
  ctx.lineTo(222, 26);
  ctx.lineTo(218, 55);
  ctx.lineTo(181, 55);
  ctx.closePath();
  ctx.moveTo(193, 34);
  ctx.lineTo(191, 47);
  ctx.lineTo(209, 47);
  ctx.lineTo(211, 34);
  ctx.closePath();
  ctx.fill('evenodd');

  // 二
  drawPolygon(ctx, [[246, 15], [304, 15], [299, 25], [241, 25]]);
  drawPolygon(ctx, [[239, 40], [314, 40], [308, 51], [233, 51]]);

  ctx.restore();
}

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, outerR: number, color: string) {
  const innerR = outerR * 0.42;
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawDoubleRule(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();

  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x1, y + 6);
  ctx.lineTo(x2, y + 6);
  ctx.stroke();
  ctx.restore();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const chars = Array.from(text);
  const fullWidth = ctx.measureText(text).width;
  // If text fits cleanly on 1 line, return directly
  if (fullWidth <= maxWidth) return [text];

  // If it wraps to 2 lines, balance the split nicely so no 1-2 char orphan hangs on line 2
  if (fullWidth <= maxWidth * 1.85) {
    const mid = Math.ceil(chars.length / 2);
    // Prefer splitting right after punctuation near the middle
    let splitAt = mid;
    for (let offset = 0; offset <= 4; offset++) {
      for (const candidate of [mid + offset, mid - offset]) {
        if (candidate > 3 && candidate < chars.length - 3) {
          const prevChar = chars[candidate - 1];
          if ('，。、；！？'.includes(prevChar)) {
            splitAt = candidate;
            break;
          }
        }
      }
      if (splitAt !== mid) break;
    }
    const first = chars.slice(0, splitAt).join('');
    const second = chars.slice(splitAt).join('');
    if (ctx.measureText(first).width <= maxWidth && ctx.measureText(second).width <= maxWidth) {
      return [first, second];
    }
  }

  const lines: string[] = [];
  let current = '';
  for (const ch of chars) {
    const candidate = current + ch;
    if (ctx.measureText(candidate).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawPosterCake(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  isRedTheme: boolean
) {
  ctx.save();

  // 50 micro-cupcake lights arranged neatly around cake
  for (let i = 0; i < 50; i++) {
    const angle = (i / 50) * Math.PI * 2 - Math.PI / 2;
    const rx = i % 2 === 0 ? 186 : 212;
    const ry = i % 2 === 0 ? 64 : 80;
    const px = cx + Math.cos(angle) * rx;
    const py = cy + 16 + Math.sin(angle) * ry;
    ctx.beginPath();
    ctx.arc(px, py, i % 3 === 0 ? 3.5 : 2.5, 0, Math.PI * 2);
    ctx.fillStyle = isRedTheme
      ? i % 3 === 0
        ? '#C82E2E'
        : '#C9AB7A'
      : i % 3 === 0
        ? '#C82E2E'
        : '#C9AB7A';
    ctx.globalAlpha = 0.72;
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Cake stand shadow & plate
  ctx.beginPath();
  ctx.ellipse(cx, cy + 68, 128, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(201, 171, 122, 0.35)';
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx, cy + 62, 114, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFBF4';
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#292421';
  ctx.stroke();

  // 6-inch cake sponge
  drawRoundedRect(ctx, cx - 94, cy - 26, 188, 86, 12);
  ctx.fillStyle = '#FFFBF4';
  ctx.fill();
  ctx.lineWidth = 3.8;
  ctx.strokeStyle = '#292421';
  ctx.stroke();

  // Kraft belly band
  ctx.fillStyle = 'rgba(201, 171, 122, 0.42)';
  ctx.fillRect(cx - 92, cy + 18, 184, 24);
  ctx.strokeStyle = '#292421';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 94, cy + 18);
  ctx.lineTo(cx + 94, cy + 18);
  ctx.moveTo(cx - 94, cy + 42);
  ctx.lineTo(cx + 94, cy + 42);
  ctx.stroke();

  // Cream scalloped top
  ctx.beginPath();
  ctx.moveTo(cx - 96, cy - 16);
  ctx.quadraticCurveTo(cx - 72, cy + 2, cx - 48, cy - 14);
  ctx.quadraticCurveTo(cx - 24, cy + 4, cx, cy - 14);
  ctx.quadraticCurveTo(cx + 24, cy + 4, cx + 48, cy - 14);
  ctx.quadraticCurveTo(cx + 72, cy + 2, cx + 96, cy - 16);
  ctx.lineTo(cx + 96, cy - 34);
  ctx.arcTo(cx + 96, cy - 48, cx + 80, cy - 48, 14);
  ctx.lineTo(cx - 80, cy - 48);
  ctx.arcTo(cx - 96, cy - 48, cx - 96, cy - 34, 14);
  ctx.closePath();
  ctx.fillStyle = '#FFF4E3';
  ctx.fill();
  ctx.lineWidth = 3.8;
  ctx.strokeStyle = '#292421';
  ctx.stroke();

  // Red berries
  [cx - 64, cx, cx + 64].forEach((bx, idx) => {
    ctx.beginPath();
    ctx.arc(bx, cy - 50, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = idx === 1 ? '#C9AB7A' : '#C82E2E';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#292421';
    ctx.stroke();
  });

  // Sculptural "10" candles (Archivo Bold for clean non-slashed 0)
  ctx.fillStyle = '#C82E2E';
  ctx.font = `700 66px ${FONT_EN}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('10', cx, cy - 60);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#292421';
  ctx.strokeText('10', cx, cy - 60);

  // Warm flames above 1 and 0
  [cx - 19, cx + 19].forEach((fx) => {
    ctx.beginPath();
    ctx.arc(fx, cy - 126, 16, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(245, 186, 66, 0.34)';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(fx, cy - 142);
    ctx.quadraticCurveTo(fx + 10, cy - 127, fx, cy - 115);
    ctx.quadraticCurveTo(fx - 10, cy - 127, fx, cy - 142);
    ctx.fillStyle = '#C82E2E';
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(fx, cy - 124, 3.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFF4E3';
    ctx.fill();
  });

  ctx.restore();
}

/**
 * Draws a crisp 2x HD (750 x 1280) memorial certificate poster strictly following
 * 左一右二 v1.1 palette, contrast redlines, double-line layout, and monochrome wordmark.
 */
export function renderCertificatePoster(
  canvas: HTMLCanvasElement,
  payload: PosterPayload
): string {
  const W = 750;
  const H = 1280;
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const isRed = payload.theme === 'red';

  // 1. Canvas Background
  ctx.fillStyle = isRed ? '#C82E2E' : '#FFF4E3';
  ctx.fillRect(0, 0, W, H);

  // Subtle paper dot grain (very restrained)
  ctx.fillStyle = isRed ? 'rgba(255, 244, 227, 0.045)' : 'rgba(201, 171, 122, 0.14)';
  for (let y = 16; y < H; y += 26) {
    for (let x = 16; x < W; x += 26) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // 2. Outer Double Frame (左一右二「横线与双线」motif)
  const outerStroke = isRed ? '#FFF4E3' : '#292421';
  const innerStroke = isRed ? 'rgba(255, 244, 227, 0.65)' : '#C9AB7A';

  ctx.strokeStyle = outerStroke;
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  ctx.strokeStyle = innerStroke;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(40, 40, W - 80, H - 80);

  // 3. Top Header Zone
  ctx.textAlign = 'center';
  ctx.fillStyle = isRed ? '#FFF4E3' : '#292421';
  ctx.font = `700 22px ${FONT_CN}`;
  ctx.fillText(BRAND_INFO.school, W / 2, 92);

  drawDoubleRule(ctx, 76, W - 76, 112, isRed ? '#FFF4E3' : '#292421');

  // Certificate Main Title
  ctx.fillStyle = isRed ? '#FFF4E3' : '#292421';
  ctx.font = `900 62px ${FONT_CN}`;
  ctx.fillText('十年养娃毕业证', W / 2, 198);

  // Subtitle with English Mono year code
  ctx.fillStyle = isRed ? '#FFF4E3' : '#756B63';
  ctx.font = `700 21px ${FONT_CN}`;
  ctx.fillText('十岁成长礼 · 家长专属纪念证书', W / 2, 238);

  // Restrained single star accent above card
  drawStar(ctx, W / 2, 264, 9, isRed ? '#FFF4E3' : '#C82E2E');

  // 4. Inner Certificate Parchment Card (ensures high-contrast ink on cream in BOTH themes!)
  const cardX = 64;
  const cardY = 286;
  const cardW = W - 128;
  const cardH = 748;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 10);
  ctx.fillStyle = isRed ? '#FFF4E3' : '#FFFBF4';
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = isRed ? '#FFF4E3' : '#292421';
  ctx.stroke();

  // Inner subtle kraft framing inside card
  ctx.strokeStyle = '#C9AB7A';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(cardX + 12, cardY + 12, cardW - 24, cardH - 24);

  // 5. Cake & 50 Cupcake Lights Illustration inside card
  drawPosterCake(ctx, W / 2, 466, isRed);

  // 6. Rotated Rubber Stamp Seal for Honorary Parent Title
  ctx.save();
  ctx.translate(W - 166, 376);
  ctx.rotate(0.16);
  drawRoundedRect(ctx, -98, -32, 196, 64, 6);
  ctx.fillStyle = 'rgba(200, 46, 46, 0.08)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#C82E2E';
  ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-92, -26, 184, 52);

  ctx.fillStyle = '#C82E2E';
  ctx.font = `700 14px ${FONT_CN}`;
  ctx.textAlign = 'center';
  ctx.fillText('荣誉认证', 0, -8);
  ctx.font = `900 18px ${FONT_CN}`;
  ctx.fillText(payload.badgeTitle, 0, 16);
  ctx.restore();

  // 7. Recipient & 3,650 Days Block
  drawDoubleRule(ctx, cardX + 34, cardX + cardW - 34, 566, '#C82E2E');

  ctx.textAlign = 'left';
  ctx.fillStyle = '#756B63';
  ctx.font = `500 19px ${FONT_CN}`;
  ctx.fillText('班级与姓名', cardX + 38, 608);

  ctx.fillStyle = '#292421';
  ctx.font = `900 30px ${FONT_CN}`;
  ctx.fillText(`${payload.className} · ${payload.childName}`, cardX + 38, 648);

  // Right-aligned 3,650 DAYS mono metric
  ctx.textAlign = 'right';
  ctx.fillStyle = '#C82E2E';
  ctx.font = `700 40px ${FONT_MONO}`;
  ctx.fillText('3,650', cardX + cardW - 38, 636);
  ctx.fillStyle = '#756B63';
  ctx.font = `700 15px ${FONT_CN}`;
  ctx.fillText(`${payload.role}陪伴日夜`, cardX + cardW - 38, 660);

  // Hairline separator
  ctx.strokeStyle = '#C9AB7A';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, 682);
  ctx.lineTo(cardX + cardW - 34, 682);
  ctx.stroke();

  // 8. Five Growth Milestones Row (clean editorial typographic strip, no bubbly pills)
  const stepWidth = (cardW - 68) / 5;
  TIMELINE_STOPS.forEach((stop, i) => {
    const mx = cardX + 34 + stepWidth * i + stepWidth / 2;
    const isTen = i === 4;
    ctx.textAlign = 'center';
    ctx.fillStyle = isTen ? '#C82E2E' : '#292421';
    ctx.font = `700 20px ${FONT_MONO}`;
    ctx.fillText(stop.label, mx, 720);

    ctx.fillStyle = isTen ? '#C82E2E' : '#756B63';
    ctx.font = `700 17px ${FONT_CN}`;
    ctx.fillText(stop.short, mx, 748);

    if (i < 4) {
      ctx.strokeStyle = '#C9AB7A';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cardX + 34 + stepWidth * (i + 1), 700);
      ctx.lineTo(cardX + 34 + stepWidth * (i + 1), 752);
      ctx.stroke();
    }
  });

  // Hairline separator
  ctx.strokeStyle = '#C9AB7A';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, 774);
  ctx.lineTo(cardX + cardW - 34, 774);
  ctx.stroke();

  // 9. Parent's Ten-Year Wish Box
  ctx.textAlign = 'center';
  ctx.fillStyle = '#756B63';
  ctx.font = `700 20px ${FONT_CN}`;
  ctx.fillText(`${payload.role}写给十岁${payload.childName}的话`, W / 2, 816);

  ctx.fillStyle = '#292421';
  ctx.font = `700 28px ${FONT_CN}`;
  const wishLines = wrapLines(ctx, `“${payload.wish}”`, cardW - 96);
  const startWishY = wishLines.length === 1 ? 878 : 862;
  wishLines.slice(0, 3).forEach((line, idx) => {
    ctx.fillText(line, W / 2, startWishY + idx * 42);
  });

  // Closing warm human sentence inside bottom of card
  ctx.strokeStyle = '#292421';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cardX + 120, 962);
  ctx.lineTo(cardX + cardW - 120, 962);
  ctx.stroke();

  ctx.fillStyle = '#C82E2E';
  ctx.font = `700 22px ${FONT_CN}`;
  ctx.fillText(BRAND_INFO.closingLine, W / 2, 1004);

  // 10. Quiet Restrained「左一右二」Footer Sign-off (Strictly monochrome per theme)
  const footerColor = isRed ? '#FFF4E3' : '#C82E2E';
  const footerSubColor = isRed ? '#FFF4E3' : '#756B63';

  ctx.textAlign = 'center';
  ctx.fillStyle = footerColor;
  ctx.font = `700 16px ${FONT_EN}`;
  ctx.fillText(`★  ${BRAND_INFO.slogan}  ★`, W / 2, 1086);

  // Exact vector wordmark (5.33:1)
  drawBrandWordmarkCanvas(ctx, W / 2, 1102, 210, footerColor);

  ctx.fillStyle = footerSubColor;
  ctx.font = `700 18px ${FONT_CN}`;
  ctx.fillText(BRAND_INFO.category, W / 2, 1178);

  // Small quiet bottom note
  ctx.fillStyle = isRed ? 'rgba(255, 244, 227, 0.85)' : '#756B63';
  ctx.font = `500 15px ${FONT_CN}`;
  ctx.fillText('平阳新纪元学校蓝田校区 · 十岁成长礼留念', W / 2, 1212);

  return canvas.toDataURL('image/png');
}
