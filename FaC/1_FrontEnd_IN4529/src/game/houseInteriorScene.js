// ============================================================================
// houseInteriorScene.js — Không Gian Bên Trong Nhà Chính (Sàn Gỗ Trống)
// Bấm [E] trước cửa Nhà Chính để vào; đi xuống ô cửa phía dưới-giữa để ra ngoài.
// ============================================================================
import { ROLES, heroSpritePath, heroWalkFramePath } from '../data/gameCatalog';
import { getSprite } from './worldTilemapRenderer';

export const HOUSE_COLS = 16;
export const HOUSE_ROWS = 12;
export const HOUSE_TILE = 48;
export const HOUSE_W = HOUSE_COLS * HOUSE_TILE;
export const HOUSE_H = HOUSE_ROWS * HOUSE_TILE;

// Điểm xuất phát ngay cửa vào phía dưới-trái phòng (khớp vị trí cửa xanh bên ngoài!)
export const HOUSE_SPAWN = { x: 4.5, y: 9.6 };
// Tọa độ trả về ngay trước cửa xanh Nhà Chính ngoài nông trại
export const HOUSE_EXIT_FARM = { x: 10.3, y: 8.25 };

export const HOUSE_FLOOR_IMG = '/assets/PixelCrawler/CustomBuildings/house_interior_floor.png?v=3';
getSprite(HOUSE_FLOOR_IMG);

/** Kiểm tra va chạm tường xung quanh bên trong Nhà Chính (chừa ô cửa dưới-trái để đi ra!) */
export function isHouseBlocked(nx, ny) {
  // Cho phép bước vào cửa phía dưới-trái (x: 3.6..5.4, y: 9.8..11.4) để tự động ra ngoài
  if (nx >= 3.6 && nx <= 5.4 && ny >= 9.8 && ny <= 11.4) return false;
  if (nx < 1.1 || nx > HOUSE_COLS - 1.1) return true;
  if (ny < 3.75 || ny > HOUSE_ROWS - 1.55) return true;
  return false;
}

/** Kiểm tra nhân vật có đang đứng gần cửa chính phía dưới-trái để bấm [E] ra ngoài không */
export function isNearHouseExit(player) {
  return player.y >= 9.2 && player.x >= 3.4 && player.x <= 5.6;
}

/** Vẽ 1 frame bên trong Nhà Chính (sàn gỗ nguyên tấm PNG + nhân vật) */
export function renderHouseInteriorCanvas(ctx, width, height, state, timeMs) {
  ctx.imageSmoothingEnabled = false;
  const { player, role } = state;

  // Nền tối ấm xung quanh căn phòng (chuẩn Stardew Valley khi vào trong nhà!)
  ctx.fillStyle = '#181210';
  ctx.fillRect(0, 0, width, height);

  // Canh giữa căn phòng gọn gàng vừa mắt (nhỏ gọn ấm cúng chuẩn nhà cấp 1 Stardew!)
  const scale = Math.min((width * 0.66) / HOUSE_W, (height * 0.68) / HOUSE_H);
  const drawW = Math.round(HOUSE_W * scale);
  const drawH = Math.round(HOUSE_H * scale);
  const ox = Math.round((width - drawW) / 2);
  const oy = Math.round((height - drawH) / 2);

  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(scale, scale);

  const floorImg = getSprite(HOUSE_FLOOR_IMG);
  if (floorImg) {
    ctx.drawImage(floorImg, 0, 0, HOUSE_W, HOUSE_H);
  } else {
    // Fallback tạm nếu ảnh đang tải
    ctx.fillStyle = '#c89252';
    ctx.fillRect(HOUSE_TILE, HOUSE_TILE * 2, HOUSE_W - HOUSE_TILE * 2, HOUSE_H - HOUSE_TILE * 3);
  }

  // Vẽ Hero bên trong phòng
  const hx = player.x * HOUSE_TILE;
  const hy = player.y * HOUSE_TILE;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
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

  ctx.restore();

  // Banner nhỏ góc trên-trái báo đang ở trong Nhà Chính
  ctx.fillStyle = 'rgba(28, 18, 12, 0.88)';
  ctx.fillRect(14, 14, 215, 34);
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, 215, 34);
  ctx.fillStyle = '#fef3c7';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('🏠 BÊN TRONG NHÀ CHÍNH', 24, 35);
}
