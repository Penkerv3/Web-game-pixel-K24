// ============================================================================
// [MÔN 1: FRONT-END IN4529 Chương 3] farmCanvasEngine.js — Thế Giới Pixel 3 Khu Vực
// Dựng trực tiếp trên Canvas từ Tilemap Pixel Crawler - Free Pack:
//   Khu 1: Làng Nông Trại (Ao Làng + Sông Làng + Cầu gỗ #1)
//   Khu 2: Khu Rừng Nguyên Sinh (Suối Bắc + Hồ Rừng + Lửa Trại + Cầu gỗ #2)
//   Khu 3: Vách Núi & Cổng Hang Động (Thác Nước + Hồ Đáy Thác + Sông Núi + Cầu #3)
// ============================================================================
import { CROPS, ROLES, heroSpritePath, heroWalkFramePath } from '../data/gameCatalog';
import {
  MAP_COLS, MAP_ROWS, TILE_SIZE, WORLD_W, WORLD_H,
  PLOT_ORIGIN_X, PLOT_ORIGIN_Y, DEFAULT_SPAWN, INTERACT_ZONES,
  isTileBlocked, getZoneAt,
} from './worldTilemapData';
import {
  renderTerrainLayer, renderDepthSortedLayer, renderWorldHudAndMinimap,
  renderTimeAndWeatherOverlay, getSprite,
} from './worldTilemapRenderer';

export {
  MAP_COLS, MAP_ROWS, TILE_SIZE, WORLD_W, WORLD_H,
  PLOT_ORIGIN_X, PLOT_ORIGIN_Y, DEFAULT_SPAWN, INTERACT_ZONES, getZoneAt,
};

// Giữ tỷ lệ Pixel Art chuẩn 1:1 sắc nét (hình dáng nghiêng/uốn lượn tự nhiên đến từ địa hình, sông suối & vách núi xéo!)
export const MAP_SKEW_X = 0;
export const MAP_TILT_Y = 1.0;

/** Tính tâm (x, y theo đơn vị ô) của 1 trong 16 ô đất 4x4 */
export function plotIndexToCenter(plotIndex) {
  return {
    x: PLOT_ORIGIN_X + (plotIndex % 4) + 0.5,
    y: PLOT_ORIGIN_Y + Math.floor(plotIndex / 4) + 0.5,
  };
}

/** Tính toán Camera 2.5D nghiêng nhẹ theo chân Hero (không bao giờ lộ viền đen!) */
export function getFarmCamera(width, height, player) {
  const minScaleY = height / (WORLD_H * MAP_TILT_Y);
  const minScaleX = (width + Math.abs(MAP_SKEW_X) * height / MAP_TILT_Y) / WORLD_W;
  const scale = Math.max(1.0, minScaleX, minScaleY);
  const viewW = width / scale;
  const viewH = height / (scale * MAP_TILT_Y);
  const skewPadX = Math.abs(MAP_SKEW_X) * (viewH / 2);

  const minCx = Math.min(WORLD_W / 2, viewW / 2 + skewPadX);
  const maxCx = Math.max(WORLD_W / 2, WORLD_W - viewW / 2 - skewPadX);
  const minCy = Math.min(WORLD_H / 2, viewH / 2);
  const maxCy = Math.max(WORLD_H / 2, WORLD_H - viewH / 2);

  const cx = Math.max(minCx, Math.min(maxCx, player.x * TILE_SIZE));
  const cy = Math.max(minCy, Math.min(maxCy, player.y * TILE_SIZE));
  const camX = cx - viewW / 2;
  const camY = cy - viewH / 2;
  return { scale, camX, camY, cx, cy, viewW, viewH, skewPadX };
}

/** Chuyển tọa độ click/tap trên Canvas sang tọa độ ô (col, row) (nghịch đảo chuẩn ma trận nghiêng 2.5D!) */
export function screenToFarmWorld(clientX, clientY, canvas, player) {
  const rect = canvas.getBoundingClientRect();
  const sx = (clientX - rect.left) * (canvas.width / rect.width);
  const sy = (clientY - rect.top) * (canvas.height / rect.height);
  const { scale, cx, cy } = getFarmCamera(canvas.width, canvas.height, player);
  const hw = canvas.width / 2;
  const hh = canvas.height / 2;
  const dy = (sy - hh) / (scale * MAP_TILT_Y);
  const dx = (sx - hw) / scale - MAP_SKEW_X * dy;
  const wx = (cx + dx) / TILE_SIZE;
  const wy = (cy + dy) / TILE_SIZE;
  return { wx, wy, col: Math.floor(wx), row: Math.floor(wy) };
}

/** Kiểm tra điểm (nx, ny) có bị chặn bởi Sông/Hồ, Vách núi, Nhà cửa hay Cây cối không */
export function isFarmBlocked(nx, ny) {
  return isTileBlocked(nx, ny);
}

/** Vẽ 1 frame hoàn chỉnh của Thế Giới 3 Khu Vực (Góc nghiêng 2.5D + Nước động + Y-Sorting + Hero + Minimap) */
export function renderFarmCanvas(ctx, width, height, state, timeMs) {
  ctx.imageSmoothingEnabled = false; // Giữ nét Pixel Art tuyệt đối!

  const { player, plots, role, nearZone, worldEnv } = state;
  const cam = getFarmCamera(width, height, player);
  const { scale, camX, camY, cx, cy, viewW, viewH, skewPadX } = cam;

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  // Áp dụng phép biến đổi Camera nghiêng 2.5D (nghiêng mặt đất & sông hồ, giữ nét sắc!)
  ctx.translate(width / 2, height / 2);
  ctx.transform(scale, 0, MAP_SKEW_X * scale, MAP_TILT_Y * scale, 0, 0);
  ctx.translate(-cx, -cy);

  // 1. LAYER 0: ĐỊA HÌNH TILEMAP (Mở rộng vùng cắt ngang theo độ nghiêng để luôn phủ kín góc!)
  renderTerrainLayer(ctx, camX - skewPadX - TILE_SIZE, camY, viewW + (skewPadX + TILE_SIZE) * 2, viewH, timeMs);

  // 2. LAYER 1: 16 Ô ĐẤT CANH TÁC (4x4) TẠI KHU VƯỜN NÔNG TRẠI
  renderFarmPlots(ctx, plots, player, timeMs);

  // 3. LAYER 2: Y-SORTED DEPTH LAYER (Vật thể đứng thẳng tự nhiên trên mặt đất nghiêng 2.5D!)
  const tiltInfo = { skewX: MAP_SKEW_X, tiltY: MAP_TILT_Y };
  const drawHero = () => {
    const hx = player.x * TILE_SIZE;
    const hy = player.y * TILE_SIZE;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.transform(1, 0, -MAP_SKEW_X / MAP_TILT_Y, 1 / MAP_TILT_Y, 0, 0);
    ctx.translate(-hx, -hy);
    renderHero(ctx, player, role, timeMs);
    ctx.restore();
  };
  renderDepthSortedLayer(ctx, camX - skewPadX, camY, viewW + skewPadX * 2, viewH, player.y, drawHero, timeMs, tiltInfo);

  // 4. LAYER 3 (WORLD): BẢNG GỢI Ý [E] PIXEL NỔI THẲNG ĐỨNG NGAY TRÊN ĐẦU HERO
  if (nearZone) {
    const hx = player.x * TILE_SIZE;
    const hy = player.y * TILE_SIZE;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.transform(1, 0, -MAP_SKEW_X / MAP_TILT_Y, 1 / MAP_TILT_Y, 0, 0);
    ctx.translate(-hx, -hy);
    const py = hy - 58;
    ctx.fillStyle = '#f6dfba';
    ctx.fillRect(hx - 82, py - 14, 164, 23);
    ctx.strokeStyle = '#4b2d18';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(hx - 82, py - 14, 164, 23);
    ctx.fillStyle = '#381e0e';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(nearZone.label, hx, py + 1);
    ctx.restore();
  }

  ctx.restore();

  // 4.5. LAYER KHÍ QUYỂN: NGÀY/ĐÊM + ĐÈN LỒNG / LỬA TRẠI + ĐOM ĐÓM + MƯA / GIÔNG BÃO + SÉT
  renderTimeAndWeatherOverlay(ctx, width, height, cam, player, worldEnv, timeMs);

  // 5. LAYER 4 (SCREEN HUD): TÊN KHU VỰC HIỆN TẠI + MINI-MAP 3 KHU VỰC
  renderWorldHudAndMinimap(ctx, width, height, player, timeMs);
}

function renderFarmPlots(ctx, plots, player, timeMs) {
  for (let i = 0; i < 16; i++) {
    const col = PLOT_ORIGIN_X + (i % 4);
    const row = PLOT_ORIGIN_Y + Math.floor(i / 4);
    const px = col * TILE_SIZE;
    const py = row * TILE_SIZE;
    const pl = plots?.[i] || { state: 'Empty' };

    if (pl.state === 'Empty') {
      ctx.fillStyle = 'rgba(138, 86, 38, 0.28)';
      ctx.fillRect(px + 3, py + 3, TILE_SIZE - 6, TILE_SIZE - 6);
      ctx.strokeStyle = 'rgba(110, 62, 24, 0.72)';
      ctx.lineWidth = 2;
      ctx.strokeRect(px + 3, py + 3, TILE_SIZE - 6, TILE_SIZE - 6);
    } else {
      ctx.fillStyle = pl.isWatered ? '#5c361b' : '#965c2e';
      ctx.fillRect(px + 3, py + 3, TILE_SIZE - 6, TILE_SIZE - 6);
      ctx.fillStyle = pl.isWatered ? '#442612' : '#7a4720';
      ctx.fillRect(px + 7, py + 12, TILE_SIZE - 14, 3);
      ctx.fillRect(px + 7, py + 22, TILE_SIZE - 14, 3);
      ctx.fillRect(px + 7, py + 32, TILE_SIZE - 14, 3);

      ctx.strokeStyle = pl.state === 'Harvestable' ? '#ffe066' : (pl.state === 'Pest' ? '#ef4444' : '#4a2912');
      ctx.lineWidth = pl.state === 'Harvestable' || pl.state === 'Pest' ? 3 : 2;
      ctx.strokeRect(px + 3, py + 3, TILE_SIZE - 6, TILE_SIZE - 6);
    }

    if (pl.cropKey && pl.state !== 'Empty' && pl.state !== 'Tilled') {
      const spec = CROPS.find(x => x.key === pl.cropKey);
      if (pl.state === 'Harvestable') {
        const icon = getSprite(spec?.icon);
        const bounce = Math.sin(timeMs / 170 + i) * 3.5;
        const scaleSz = 34;
        if (icon) {
          ctx.drawImage(icon, px + (TILE_SIZE - scaleSz) / 2, py + (TILE_SIZE - scaleSz) / 2 + bounce - 3, scaleSz, scaleSz);
        }
      } else {
        const sheet = getSprite(spec?.growth);
        if (sheet && spec?.growthFrames) {
          const fw = spec.frameW || 16;
          const fh = spec.frameH || 16;
          let frameIdx = spec.growthFrames[0];
          if (pl.isWatered) {
            const prog = Math.max(0, Math.min(0.99, 1 - (pl.remainingSeconds || 0) / Math.max(1, spec.growSec)));
            const stageIdx = Math.min(spec.growthFrames.length - 2, 1 + Math.floor(prog * (spec.growthFrames.length - 2)));
            frameIdx = spec.growthFrames[stageIdx];
          }
          const drawW = 30;
          const drawH = fh === 32 ? 42 : 30;
          const drawY = fh === 32 ? (py + TILE_SIZE - drawH - 10) : (py + (TILE_SIZE - drawH) / 2 - 4);
          ctx.drawImage(sheet, frameIdx * fw, 0, fw, fh, px + (TILE_SIZE - drawW) / 2, drawY, drawW, drawH);
        } else {
          const icon = getSprite(spec?.seedIcon || spec?.icon);
          if (icon) ctx.drawImage(icon, px + 10, py + 8, 26, 26);
        }
      }

      if (pl.state === 'Growing' && !pl.isWatered) {
        ctx.fillStyle = 'rgba(24, 96, 178, 0.92)';
        ctx.fillRect(px + 3, py + TILE_SIZE - 15, TILE_SIZE - 6, 12);
        ctx.fillStyle = '#e0f2fe';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TUOI [2]', px + TILE_SIZE / 2, py + TILE_SIZE - 6);
      }
      if (pl.state === 'Growing' && pl.isWatered && pl.remainingSeconds > 0) {
        ctx.fillStyle = 'rgba(32, 18, 8, 0.85)';
        ctx.fillRect(px + 5, py + TILE_SIZE - 15, TILE_SIZE - 10, 12);
        ctx.fillStyle = '#fff3cf';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${pl.remainingSeconds}s`, px + TILE_SIZE / 2, py + TILE_SIZE - 6);
      }
      if (pl.state === 'Pest') {
        const pulse = Math.sin(timeMs / 140) > 0;
        ctx.fillStyle = pulse ? '#d63031' : '#991b1b';
        ctx.fillRect(px + 3, py + 3, TILE_SIZE - 6, 13);
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 3, py + 3, TILE_SIZE - 6, 13);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 8px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SAU! [E]', px + TILE_SIZE / 2, py + 12);
      }
    }
  }

  // Ô vuông đỏ pixel nhắm ngay trước mặt nhân vật
  const aim = getAimTile(player);
  if (tileToPlotIndex(aim.col, aim.row) >= 0) {
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.strokeRect(aim.col * TILE_SIZE + 2, aim.row * TILE_SIZE + 2, TILE_SIZE - 4, TILE_SIZE - 4);
  }
}

function renderHero(ctx, player, role, timeMs) {
  const hx = player.x * TILE_SIZE;
  const hy = player.y * TILE_SIZE;
  const hasWalkFrames = Boolean(ROLES[role]?.walkFrames);
  const walkCycle = timeMs / 88;
  const stepBob = player.moving ? Math.abs(Math.sin(walkCycle)) * (hasWalkFrames ? 2.5 : 5.5) : 0;

  // Bóng đổ mềm dưới chân Hero
  const shadowRx = player.moving ? 15 - stepBob * 0.45 : 16;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.beginPath();
  ctx.ellipse(hx, hy + 14, shadowRx, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hạt bụi bước chân pixel khi di chuyển
  if (player.moving) {
    const dustPhase = (timeMs % 280) / 280;
    const dustR = Math.max(1.5, 4.0 * (1 - dustPhase));
    ctx.save();
    ctx.globalAlpha = 0.55 * (1 - dustPhase);
    ctx.fillStyle = '#e7d2a7';
    ctx.fillRect(Math.round(hx - 10 - dustPhase * 8), Math.round(hy + 12 - dustPhase * 4), Math.round(dustR * 2), Math.round(dustR * 1.4));
    ctx.fillRect(Math.round(hx + 6 + dustPhase * 6), Math.round(hy + 13 - dustPhase * 3), Math.round(dustR * 1.6), Math.round(dustR * 1.2));
    ctx.restore();
  }

  const rotSp = getSprite(heroSpritePath(role, player.facing));
  let sp = rotSp;
  let isWalkSprite = false;
  if (player.moving && hasWalkFrames) {
    const frameIdx = Math.floor(timeMs / 95) % ROLES[role].walkFrames;
    const wPath = heroWalkFramePath(role, player.facing, frameIdx);
    getSprite(heroWalkFramePath(role, player.facing, (frameIdx + 1) % ROLES[role].walkFrames));
    const walkSp = getSprite(wPath);
    if (walkSp) {
      sp = walkSp;
      isWalkSprite = true;
    }
  }

  if (sp) {
    if (player.moving && !hasWalkFrames) {
      const stride = Math.sin(walkCycle);
      const tilt = stride * 0.085;
      const sx = 1 + Math.abs(stride) * 0.04;
      const sy = 1 - Math.abs(stride) * 0.04;
      ctx.save();
      ctx.translate(hx, hy + 14 - stepBob);
      ctx.rotate(tilt);
      ctx.scale(sx, sy);
      ctx.drawImage(sp, -30, -58, 60, 60);
      ctx.restore();
    } else if (isWalkSprite) {
      const baseW = (rotSp && rotSp.naturalWidth > 0) ? rotSp.naturalWidth : 32;
      const baseH = (rotSp && rotSp.naturalHeight > 0) ? rotSp.naturalHeight : 32;
      const dw = Math.round(60 * (sp.naturalWidth / baseW));
      const dh = Math.round(60 * (sp.naturalHeight / baseH));
      ctx.drawImage(sp, Math.round(hx - dw / 2), Math.round(hy - 14 - dh / 2 - stepBob), dw, dh);
    } else {
      ctx.drawImage(sp, hx - 30, hy - 44 - stepBob, 60, 60);
    }
  }
}

/** Tính ô đất phía trước mặt nhân vật dựa theo hướng nhìn hiện tại */
export function getAimTile(player) {
  let dc = 0, dr = 0;
  if (player.facing.includes('north')) dr = -1;
  if (player.facing.includes('south')) dr = 1;
  if (player.facing.includes('west'))  dc = -1;
  if (player.facing.includes('east'))  dc = 1;
  return {
    col: Math.max(0, Math.min(MAP_COLS - 1, Math.floor(player.x) + dc)),
    row: Math.max(0, Math.min(MAP_ROWS - 1, Math.floor(player.y) + dr)),
  };
}

/** Chuyển tọa độ ô (col, row) sang chỉ số ô đất 0..15 (-1 nếu nằm ngoài vườn 4x4) */
export function tileToPlotIndex(col, row) {
  const dc = col - PLOT_ORIGIN_X;
  const dr = row - PLOT_ORIGIN_Y;
  if (dc >= 0 && dc < 4 && dr >= 0 && dr < 4) return dr * 4 + dc;
  return -1;
}
