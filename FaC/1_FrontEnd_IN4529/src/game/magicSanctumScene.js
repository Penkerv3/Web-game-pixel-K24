// ============================================================================
// magicSanctumScene.js — Khu Vực Riêng: Đền Cổ Ma Thuật & Cửa Hàng Gacha
// Load trực tiếp ảnh bản đồ nguyên tấm `magic_temple_gacha_map.png` (không ghép ô lẻ).
// ============================================================================
import { ROLES, heroSpritePath, heroWalkFramePath } from '../data/gameCatalog';
import { getSprite } from './worldTilemapRenderer';

export const MAGIC_COLS = 26;
export const MAGIC_ROWS = 18;
export const MAGIC_TILE = 48; // 16px * 3 = 48px chuẩn Pixel Crawler
export const MAGIC_W = MAGIC_COLS * MAGIC_TILE;
export const MAGIC_H = MAGIC_ROWS * MAGIC_TILE;

// Điểm xuất phát khi bước từ bờ sông phía Nam nông trại vào Đền Cổ Gacha
export const MAGIC_SPAWN = { x: 13.0, y: 2.8 };
// Tọa độ quay lại Nông Trại (dải đất cỏ thông thoáng giữa Cầu #2 và Cầu #3)
export const MAGIC_RETURN_FARM = { x: 35.0, y: 20.4 };

// Điểm tương tác tại bệ đá ma thuật trung tâm sân đền
export const MAGIC_ZONES = [
  { id: 'magic_gacha', label: '[E] CỬA HÀNG MA THUẬT (GACHA)', x: 13.0, y: 9.2, r: 2.2, color: '#c084fc' },
];

export const MAGIC_MAP_IMG = '/assets/PixelCrawler/CustomBuildings/magic_temple_gacha_map.png?v=1';
getSprite(MAGIC_MAP_IMG);

/** Kiểm tra va chạm tường đá rêu bao quanh Đền Cổ (chừa lối vào phía Bắc để tự động quay lại Nông Trại) */
export function isMagicBlocked(nx, ny) {
  // Lối ra phía Bắc (x: 11.2..14.8, y <= 2.8) luôn thông thoáng
  if (nx >= 11.2 && nx <= 14.8 && ny <= 2.8) return false;
  // Tường đá bao quanh sân đền
  if (nx < 3.2 || nx > MAGIC_COLS - 3.2) return true;
  if (ny < 2.6 || ny > MAGIC_ROWS - 2.4) return true;
  // 2 hồ nước trũng góc dưới-trái và dưới-phải
  if (nx < 6.4 && ny > 12.6) return true;
  if (nx > MAGIC_COLS - 6.4 && ny > 12.6) return true;
  return false;
}

export function findNearMagicZone(player) {
  let best = null, bestD = 999;
  for (const z of MAGIC_ZONES) {
    const d = Math.hypot(player.x - z.x, player.y - z.y);
    if (d <= z.r && d < bestD) { best = z; bestD = d; }
  }
  return best;
}

/** Vẽ 1 frame hoàn chỉnh của Đền Cổ Ma Thuật (ảnh bản đồ nguyên tấm PNG + Hero + đom đóm nhẹ) */
export function renderMagicSanctumCanvas(ctx, width, height, state, timeMs) {
  ctx.imageSmoothingEnabled = false;
  const { player, role } = state;

  const scale = Math.max(1.0, width / MAGIC_W, height / MAGIC_H);
  const viewW = width / scale;
  const viewH = height / scale;
  const cx = Math.max(viewW / 2, Math.min(MAGIC_W - viewW / 2, player.x * MAGIC_TILE));
  const cy = Math.max(viewH / 2, Math.min(MAGIC_H - viewH / 2, player.y * MAGIC_TILE));

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);

  // 1. NỀN BẢN ĐỒ ĐỀN CỔ NGUYÊN TẤM PNG
  const mapImg = getSprite(MAGIC_MAP_IMG);
  if (mapImg) {
    ctx.drawImage(mapImg, 0, 0, MAGIC_W, MAGIC_H);
  } else {
    ctx.fillStyle = '#1b1a24';
    ctx.fillRect(0, 0, MAGIC_W, MAGIC_H);
  }

  // 2. VẼ HERO (TỶ LỆ CHUẨN KHÔNG BỊ THU NHỎ KHI ĐI BỘ)
  const hx = player.x * MAGIC_TILE;
  const hy = player.y * MAGIC_TILE;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
  ctx.beginPath();
  ctx.ellipse(hx, hy + 14, 16, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  const hasWalk = Boolean(ROLES[role]?.walkFrames);
  const stepBob = player.moving ? Math.abs(Math.sin(timeMs / 88)) * (hasWalk ? 2.5 : 5.5) : 0;
  const walkSrc = (player.moving && hasWalk)
    ? heroWalkFramePath(role, player.facing, Math.floor(timeMs / 115) % 4)
    : null;
  const rotSp = getSprite(heroSpritePath(role, player.facing));
  const walkSp = walkSrc ? getSprite(walkSrc) : null;
  const sp = walkSp || rotSp;
  if (sp) {
    if (walkSp) {
      const baseW = (rotSp && rotSp.naturalWidth > 0) ? rotSp.naturalWidth : 32;
      const baseH = (rotSp && rotSp.naturalHeight > 0) ? rotSp.naturalHeight : 32;
      const dw = Math.round(60 * (sp.naturalWidth / baseW));
      const dh = Math.round(60 * (sp.naturalHeight / baseH));
      ctx.drawImage(sp, Math.round(hx - dw / 2), Math.round(hy - 14 - dh / 2 - stepBob), dw, dh);
    } else {
      ctx.drawImage(sp, hx - 30, hy - 44 - stepBob, 60, 60);
    }
  }

  // 3. ĐOM ĐÓM LỬA / MA THUẬT NHẸ BAY LƠ LỬNG
  for (let i = 0; i < 20; i++) {
    const fx = ((i * 197 + timeMs * 0.011 * ((i % 3) + 1)) % MAGIC_W);
    const fy = ((i * 131 + Math.sin(timeMs / 700 + i) * 22) % MAGIC_H);
    const a = 0.3 + 0.5 * Math.abs(Math.sin(timeMs / 600 + i * 1.7));
    ctx.fillStyle = i % 2 === 0 ? `rgba(253, 186, 116, ${a})` : `rgba(244, 114, 182, ${a})`;
    ctx.fillRect(Math.round(fx), Math.round(fy), 4, 4);
  }

  ctx.restore();

  // Banner tên khu vực góc trên-trái
  ctx.fillStyle = 'rgba(24, 16, 22, 0.88)';
  ctx.fillRect(14, 14, 240, 34);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, 240, 34);
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('🔥 ĐỀN CỔ MA THUẬT (GACHA)', 24, 35);
}
