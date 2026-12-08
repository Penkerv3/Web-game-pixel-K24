// ============================================================================
// [MÔN 1: FRONT-END IN4529 Chương 3] farmCanvasEngine.js — Bản Đồ Nông Trại Stardew 2.5D
// ============================================================================
import { CROPS, heroSpritePath } from '../data/gameCatalog';

export const MAP_COLS = 25;              // Lưới ngang 25 ô (tỉ lệ 25:14 khớp 100% ảnh 1376x768!)
export const MAP_ROWS = 14;              // Lưới dọc 14 ô
export const TILE_SIZE = 55;             // Mỗi ô 55px -> Thế giới chuẩn 1375x770px
export const WORLD_W = MAP_COLS * TILE_SIZE;
export const WORLD_H = MAP_ROWS * TILE_SIZE;

// Tọa độ 16 ô đất trồng trọt đưa sát Hàng Rào Trái / Phải / Dưới — chừa quảng trường rộng ở giữa đặt Đài Nước đối diện Nhà Chính!
export const PLOT_COORDS = [
  // Luống Trái (8 ô: 0..7 — sát hàng rào Trái x=7.05 & rào Dưới y=10.05)
  { col: 7.15,  row: 8.0 }, { col: 8.15,  row: 8.0 }, { col: 9.15,  row: 8.0 }, { col: 10.15, row: 8.0 },
  { col: 7.15,  row: 9.0 }, { col: 8.15,  row: 9.0 }, { col: 9.15,  row: 9.0 }, { col: 10.15, row: 9.0 },
  // Luống Phải (8 ô: 8..15 — sát hàng rào Phải x=17.55 & rào Dưới y=10.05)
  { col: 13.45, row: 8.0 }, { col: 14.45, row: 8.0 }, { col: 15.45, row: 8.0 }, { col: 16.45, row: 8.0 },
  { col: 13.45, row: 9.0 }, { col: 14.45, row: 9.0 }, { col: 15.45, row: 9.0 }, { col: 16.45, row: 9.0 },
];

// Đài nước đặt chính giữa sân đối diện cửa Nhà Chính!
export const CENTER_FOUNTAIN = { x: 12.45, y: 7.45, r: 0.72 };

/** Kiểm tra nhân vật có đang đứng gần nguồn nước (Đài Nước giữa sân hoặc Ao Nước / Cầu Tàu) để múc nước không */
export function isNearWaterSource(px, py) {
  if (Math.hypot(px - CENTER_FOUNTAIN.x, py - CENTER_FOUNTAIN.y) <= 1.75) return 'fountain';
  if (px >= 17.3 && px <= 24.3 && py >= 8.2 && py <= 13.8) return 'pond';
  return null;
}

/** Kiểm tra điểm click chuột (wx, wy) có trúng Đài Nước hoặc Ao Nước không (trả về điểm đứng múc nước) */
export function isClickOnWaterSource(wx, wy) {
  if (Math.hypot(wx - CENTER_FOUNTAIN.x, wy - CENTER_FOUNTAIN.y) <= 1.05) {
    return { kind: 'fountain', x: CENTER_FOUNTAIN.x, y: CENTER_FOUNTAIN.y + 1.05 };
  }
  if (wx >= 17.9 && wx <= 24.1 && wy >= 8.8 && wy <= 13.6) {
    return { kind: 'pond', x: 21.35, y: 9.75 };
  }
  return null;
}

/** Tính tâm (x, y theo đơn vị ô) của 1 trong 16 ô đất */
export function plotIndexToCenter(plotIndex) {
  const pt = PLOT_COORDS[plotIndex];
  if (!pt) return { x: 12.45, y: 7.45 };
  return { x: pt.col + 0.5, y: pt.row + 0.5 };
}

// 4 Điểm tương tác lớn: phải đứng SÁT cửa Nhà / Rương gỗ / quầy Shop / cổng Hang mới hiện [E] (không cấn vườn 4x4!)
// clickBox ôm khít đúng hình dáng từng công trình — KHÔNG lấn xuống mặt sân nên bấm đất xung quanh sẽ chỉ đi tới, không mở nhầm nhà!
export const INTERACT_ZONES = [
  { id: 'shop',  label: '[E] FARM SHOP',          x: 4.2,   y: 4.2,  r: 1.25, clickBox: { x1: 2.35,  y1: 0.80, x2: 6.05,  y2: 4.05 } },
  { id: 'house', label: '[E] NHÀ CHÍNH (SỔ TỪ)',  x: 12.5,  y: 4.35, r: 1.05, clickBox: { x1: 9.70,  y1: 0.60, x2: 14.35, y2: 4.08 } },
  { id: 'chest', label: '[E] RƯƠNG ĐỒ',           x: 15.25, y: 4.35, r: 1.05, clickBox: { x1: 14.65, y1: 3.30, x2: 15.95, y2: 4.30 } },
  { id: 'cave',  label: '[E] CỔNG HANG (10 MÀN)', x: 21.4,  y: 4.3,  r: 1.25, clickBox: { x1: 19.85, y1: 1.00, x2: 23.00, y2: 4.05 } },
];

const FARM_MAP_BG = '/assets/FarmClean/farm_world_stardew.png?v=2';
const FOUNTAIN_IMG = '/assets/FarmClean/fountain.png?v=2';

const imgCache = new Map();
const plotAnimCache = new Map(); // Lưu trạng thái hiệu ứng nảy lớn & hạt lấp lánh cho từng ô đất 0..15

function spawnPlotParticles(anim, color, count = 6, nowMs) {
  for (let k = 0; k < count; k++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
    const speed = 14 + Math.random() * 20;
    anim.particles.push({
      x: (Math.random() - 0.5) * 20,
      y: -4 - Math.random() * 10,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 12,
      color,
      size: 2.5 + Math.random() * 2,
      born: nowMs,
      life: 520 + Math.random() * 260,
    });
  }
}
function getImg(src) {
  if (!src) return null;
  if (!imgCache.has(src)) {
    const im = new Image();
    im.src = src;
    imgCache.set(src, im);
  }
  const im = imgCache.get(src);
  return im.complete && im.naturalWidth > 0 ? im : null;
}

/** Tính toán phép biến đổi Camera phủ kín 100% màn hình (Cover Mode — TUYỆT ĐỐI KHÔNG VIỀN ĐEN!) */
export function getFarmCamera(width, height, player) {
  const scale = Math.max(width / WORLD_W, height / WORLD_H);
  const viewW = width / scale;
  const viewH = height / scale;
  const camX = Math.max(0, Math.min(WORLD_W - viewW, player.x * TILE_SIZE - viewW / 2));
  const camY = Math.max(0, Math.min(WORLD_H - viewH, player.y * TILE_SIZE - viewH / 2));
  return { scale, camX, camY };
}

/** Chuyển tọa độ click/tap trên Canvas sang tọa độ ô (col, row) trong thế giới Nông Trại */
export function screenToFarmWorld(clientX, clientY, canvas, player) {
  const rect = canvas.getBoundingClientRect();
  const sx = (clientX - rect.left) * (canvas.width / rect.width);
  const sy = (clientY - rect.top) * (canvas.height / rect.height);
  const { scale, camX, camY } = getFarmCamera(canvas.width, canvas.height, player);
  const wx = (sx / scale + camX) / TILE_SIZE;
  const wy = (sy / scale + camY) / TILE_SIZE;
  return { wx, wy, col: Math.floor(wx), row: Math.floor(wy) };
}

// Khung va chạm toàn bộ các đoạn HÀNG RÀO GỖ trên bản đồ (chừa sẵn 4 lối đi: Cổng Bắc, Tây, Đông, Nam!)
const FENCE_COLLIDERS = [
  // Hàng rào trên-trái (góc trên bên trái vườn, chừa lối đi lên Chợ Quê ở x=7.85..8.85)
  { x1: 6.55, y1: 4.55, x2: 7.85, y2: 5.25 },
  { x1: 6.55, y1: 4.55, x2: 7.05, y2: 6.35 },
  // Hàng rào dọc bên phải đường Bắc & hàng rào ngang bên trái cửa Nhà Chính
  { x1: 8.85, y1: 3.85, x2: 9.35, y2: 5.25 },
  { x1: 8.85, y1: 4.55, x2: 11.75, y2: 5.25 },
  // Hàng rào trên-phải (bên phải Rương gỗ, chừa lối cổng Đông đi Hang ở y=6.35..7.45)
  { x1: 16.15, y1: 3.85, x2: 16.65, y2: 5.25 },
  { x1: 16.15, y1: 4.55, x2: 18.05, y2: 5.25 },
  { x1: 17.55, y1: 4.55, x2: 18.05, y2: 6.35 },
  // Hàng rào dọc dưới-trái & nhánh ngang bên trái (chừa lối cổng Tây ở y=6.35..7.45)
  { x1: 6.55, y1: 7.45, x2: 7.05, y2: 10.75 },
  { x1: 3.40, y1: 7.45, x2: 7.05, y2: 8.15 },
  // Hàng rào dọc dưới-phải (ngăn vườn với Ao nước)
  { x1: 17.55, y1: 7.45, x2: 18.05, y2: 10.75 },
  // Hàng rào ngang phía dưới (chừa lối cổng Nam trải đá ở x=11.75..13.25)
  { x1: 6.55, y1: 10.05, x2: 11.75, y2: 10.75 },
  { x1: 13.25, y1: 10.05, x2: 18.05, y2: 10.75 },
];

// Khung va chạm toàn bộ các VẬT THỂ CỨNG trên bản đồ (Nhà, Shop, Thùng gỗ, Rương, Vách đá, Cây cối, Bụi cây!)
const OBJECT_COLLIDERS = [
  // Quầy Shop & các thùng gỗ bên cạnh (vẫn chừa trước mặt quầy ở y >= 4.2 để mở Shop!)
  { x1: 2.35,  y1: 3.80, x2: 6.05,  y2: 4.15 }, // Mặt trước quầy Shop
  { x1: 0.85,  y1: 3.50, x2: 2.35,  y2: 4.65 }, // 3 thùng gỗ bên trái Shop
  { x1: 5.95,  y1: 3.50, x2: 6.95,  y2: 4.00 }, // Thùng gỗ bên phải Shop
  // Mặt trước Nhà Chính (chừa bậc thềm cửa ở x=12.0..13.2) & Rương Gỗ
  { x1: 9.60,  y1: 3.80, x2: 12.00, y2: 4.30 }, // Tường trái Nhà Chính
  { x1: 13.20, y1: 3.80, x2: 14.45, y2: 4.30 }, // Tường phải Nhà Chính
  { x1: 14.55, y1: 3.80, x2: 16.05, y2: 4.48 }, // Thân Rương Gỗ (đứng trước y=4.55 vẫn mở được!)
  // Vách đá hai bên Cổng Hang & bụi cây cạnh hàng rào phải
  { x1: 17.05, y1: 3.80, x2: 17.90, y2: 4.48 }, // Bụi cây nhỏ cạnh rào trên-phải
  { x1: 16.60, y1: 3.80, x2: 19.75, y2: 4.18 }, // Chân vách đá trái Cổng Hang
  { x1: 23.15, y1: 3.80, x2: 25.00, y2: 5.35 }, // Vách đá phải Cổng Hang
  // Bụi cây rìa trái trên
  { x1: 0.00,  y1: 4.10, x2: 1.05,  y2: 5.30 },
  // Các gốc CÂY LỚN trên bản đồ (chặn phần thân & gốc cây để không đi xuyên qua!)
  { x1: 1.75,  y1: 6.70, x2: 3.65,  y2: 8.85 }, // Cây xanh lớn bên trái (trên hàng rào Tây)
  { x1: 0.00,  y1: 7.80, x2: 1.65,  y2: 10.05 }, // Cây hoa anh đào rìa trái-giữa
  { x1: 0.00,  y1: 11.40, x2: 1.75, y2: 14.00 }, // Cây hoa anh đào góc dưới-trái
  { x1: 8.55,  y1: 12.20, x2: 10.45, y2: 14.00 }, // Cây xanh bên trái đường Cổng Nam
  { x1: 13.65, y1: 11.20, x2: 15.55, y2: 13.45 }, // Cây xanh bên phải đường Cổng Nam
  { x1: 16.20, y1: 12.30, x2: 18.25, y2: 14.00 }, // Cây hoa anh đào cạnh Ao nước
  { x1: 23.45, y1: 7.40, x2: 25.00, y2: 9.85 }, // Cây hoa anh đào rìa phải trên Ao nước
  // Bụi cây dọc mép dưới bên trái
  { x1: 2.15,  y1: 13.05, x2: 7.55, y2: 14.00 },
];

/** Kiểm tra điểm (nx, ny) có bị chặn bởi Hàng rào gỗ, Vật thể cứng, Ao nước, Đài nước hoặc Vách đá không */
export function isFarmBlocked(nx, ny) {
  // 1. Mái nhà & vách đá hang phía trên cùng
  if (ny < 3.85) return true;
  // 2. Ao nước góc phải dưới — chân nhân vật vẽ ở (ny + 0.33) nên giới hạn cầu tàu gỗ dừng ở y <= 10.15 để không hụt xuống nước!
  const onDock = nx >= 20.95 && nx <= 21.8 && ny >= 8.7 && ny <= 10.15;
  const inPond = nx >= 17.95 && nx <= 24.0 && ny >= 8.9 && ny <= 13.6;
  if (inPond && !onDock) return true;
  // 3. Đài nước ở chính giữa sân đối diện Nhà Chính (khung elip ôm sát viền đá đài nước!)
  const fdx = (nx - CENTER_FOUNTAIN.x) / 0.86;
  const fdy = (ny - (CENTER_FOUNTAIN.y - 0.1)) / 0.68;
  if (fdx * fdx + fdy * fdy < 1) return true;
  // 4. Toàn bộ các đoạn hàng rào gỗ quanh vườn (không thể đi xuyên qua rào!)
  for (const f of FENCE_COLLIDERS) {
    if (nx >= f.x1 && nx <= f.x2 && ny >= f.y1 && ny <= f.y2) return true;
  }
  // 5. Toàn bộ vật thể cứng (Shop, Thùng gỗ, Nhà Chính, Rương, Vách đá, 7 Cây lớn & Bụi cây!)
  for (const o of OBJECT_COLLIDERS) {
    if (nx >= o.x1 && nx <= o.x2 && ny >= o.y1 && ny <= o.y2) return true;
  }
  return false;
}

/**
 * Vẽ 1 frame hoàn chỉnh của Nông Trại Stardew Valley 2.5D lên Canvas 60fps.
 */
export function renderFarmCanvas(ctx, width, height, state, timeMs) {
  ctx.imageSmoothingEnabled = false; // Tuyệt đối giữ nét Pixel Art!

  const { player, plots, role, nearZone, moveTarget } = state;
  const { scale, camX, camY } = getFarmCamera(width, height, player);

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.scale(scale, scale);
  ctx.translate(-camX, -camY);

  // 1. LỚP BẢN ĐỒ STARDEW VALLEY THỐNG NHẤT (1376x768 phủ kín 100% khung hình!)
  const bg = getImg(FARM_MAP_BG);
  if (bg) {
    ctx.drawImage(bg, 0, 0, WORLD_W, WORLD_H);
  } else {
    ctx.fillStyle = '#58a846';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  }

  // Biển chỉ dẫn gỗ pixel gọn gàng phía trên 3 điểm tương tác lớn
  drawPixelSign(ctx, 4.2 * TILE_SIZE, 0.55 * TILE_SIZE, 'SHOP');
  drawPixelSign(ctx, 12.6 * TILE_SIZE, 0.55 * TILE_SIZE, 'NHÀ CHÍNH');
  drawPixelSign(ctx, 21.4 * TILE_SIZE, 1.45 * TILE_SIZE, 'HANG 10 MAN');

  // 2. VẼ KHUNG VIỀN GỖ GỌN GÀNG CHO 2 LUỐNG VƯỜN 4×2 SÁT HÀNG RÀO (TRÁI & PHẢI) + 16 Ô ĐẤT
  for (const bedCol of [7.15, 13.45]) {
    const bx = bedCol * TILE_SIZE - 4;
    const by = 8.0 * TILE_SIZE - 4;
    const bw = 4 * TILE_SIZE + 8;
    const bh = 2 * TILE_SIZE + 8;
    ctx.fillStyle = 'rgba(92, 53, 24, 0.28)';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#6b3e1b';
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.strokeStyle = 'rgba(245, 206, 142, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 2, by + 2, bw - 4, bh - 4);
  }

  // 2b. VẼ ĐÀI NƯỚC CHÍNH GIỮA SÂN ĐỐI DIỆN NHÀ CHÍNH (có nền đá tròn + hiệu ứng nước chảy lấp lánh!)
  {
    const fx = CENTER_FOUNTAIN.x * TILE_SIZE;
    const fy = CENTER_FOUNTAIN.y * TILE_SIZE;
    // Nền đá quảng trường tròn bao quanh đài nước
    ctx.fillStyle = 'rgba(130, 118, 102, 0.52)';
    ctx.beginPath();
    ctx.ellipse(fx, fy + 10, 48, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(84, 70, 56, 0.72)';
    ctx.lineWidth = 2;
    ctx.stroke();

    const fImg = getImg(FOUNTAIN_IMG);
    if (fImg) {
      ctx.drawImage(fImg, fx - 38, fy - 42, 76, 78);
    }
    // Hiệu ứng tia nước & gợn sóng lấp lánh trên mặt đài nước
    const ripple = (timeMs % 900) / 900;
    ctx.save();
    ctx.globalAlpha = 0.75 * (1 - ripple);
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(fx, fy - 2, 5 + ripple * 17, 3 + ripple * 9, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    // Giọt nước lấp lánh rơi từ vòi
    const dropY = (timeMs / 45) % 16;
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(fx - 2, fy - 24 + dropY, 3, 3);
    ctx.fillRect(fx + 1, fy - 18 + ((dropY + 8) % 16), 2, 2);
  }

  for (let i = 0; i < PLOT_COORDS.length; i++) {
    const { col, row } = PLOT_COORDS[i];
    const px = col * TILE_SIZE;
    const py = row * TILE_SIZE;
    const pl = plots?.[i] || { state: 'Empty' };

    // Khởi tạo bộ nhớ hiệu ứng riêng cho từng ô ruộng 0..15 (hiệu ứng cuốc đất, tưới nước, thu hoạch, cây lớn!)
    let anim = plotAnimCache.get(i);
    if (!anim) {
      anim = { lastKey: '', lastState: pl.state, lastStage: -1, lastWatered: false, popAt: 0, soilFxAt: 0, soilFxType: '', particles: [] };
      plotAnimCache.set(i, anim);
    }

    // Bắt chuyển đổi trạng thái Ô RUỘNG (Cuốc đất -> bung đất nâu; Tưới nước -> sóng nước; Thu hoạch -> sao vàng + bụi!)
    if (anim.lastState !== pl.state) {
      if (pl.state === 'Tilled' && anim.lastState === 'Empty') {
        anim.soilFxAt = timeMs;
        anim.soilFxType = 'till';
        spawnPlotParticles(anim, '#8b5a2b', 6, timeMs);
        spawnPlotParticles(anim, '#c48a47', 4, timeMs);
      } else if (pl.state === 'Empty' && anim.lastState === 'Harvestable') {
        anim.soilFxAt = timeMs;
        anim.soilFxType = 'harvest';
        spawnPlotParticles(anim, '#ffe066', 9, timeMs);
        spawnPlotParticles(anim, '#a3e635', 5, timeMs);
      } else if (pl.state === 'Empty' && (anim.lastState === 'Growing' || anim.lastState === 'Pest' || anim.lastState === 'Tilled')) {
        anim.soilFxAt = timeMs;
        anim.soilFxType = 'till';
        spawnPlotParticles(anim, '#9a6b3e', 7, timeMs);
        spawnPlotParticles(anim, '#4ade80', 4, timeMs);
      }
      anim.lastState = pl.state;
    }
    if (!anim.lastWatered && pl.isWatered) {
      anim.soilFxAt = timeMs;
      anim.soilFxType = 'water';
    }

    // Rung nhẹ ô ruộng khi mới cuốc đất (180ms)
    const tillAge = anim.soilFxType === 'till' ? (timeMs - anim.soilFxAt) / 180 : 1;
    const soilShakeX = (tillAge >= 0 && tillAge < 1) ? Math.sin(tillAge * Math.PI * 4) * (1 - tillAge) * 2.2 : 0;
    const spx = px + soilShakeX;

    // Vẽ MẪU RUỘNG chuẩn Pixel Stardew Valley (đất khô nổi khối / đất ướt lấp lánh nước / viền vàng chín / sâu bệnh!)
    if (pl.state === 'Empty') {
      ctx.fillStyle = 'rgba(138, 86, 38, 0.22)';
      ctx.fillRect(spx + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
      // Hạt đất chấm nhẹ + 4 góc pixel tinh tế
      ctx.fillStyle = 'rgba(110, 62, 24, 0.32)';
      ctx.fillRect(spx + 12, py + 15, 3, 2);
      ctx.fillRect(spx + 36, py + 28, 3, 2);
      ctx.fillRect(spx + 22, py + 38, 2, 2);
      ctx.strokeStyle = 'rgba(110, 62, 24, 0.62)';
      ctx.lineWidth = 2;
      ctx.strokeRect(spx + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
    } else {
      const wet = !!pl.isWatered;
      // Nền luống đất chính
      ctx.fillStyle = wet ? '#533018' : '#965c2e';
      ctx.fillRect(spx + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);

      // Highlight cạnh trên (nổi khối 2.5D) & bóng cạnh dưới
      ctx.fillStyle = wet ? '#6d4123' : '#b57640';
      ctx.fillRect(spx + 5, py + 5, TILE_SIZE - 10, 3);
      ctx.fillStyle = wet ? '#381e0d' : '#6c3e1b';
      ctx.fillRect(spx + 5, py + TILE_SIZE - 8, TILE_SIZE - 10, 3);

      // 3 luống đất cày nổi (có rãnh tối + gờ sáng phía trên)
      for (const ry of [14, 25, 36]) {
        ctx.fillStyle = wet ? '#693d1f' : '#ab6d38';
        ctx.fillRect(spx + 8, py + ry - 2, TILE_SIZE - 16, 2);
        ctx.fillStyle = wet ? '#3b200e' : '#74421d';
        ctx.fillRect(spx + 8, py + ry, TILE_SIZE - 16, 3);
      }

      // Hạt đất lấm tấm tạo chất liệu ruộng tự nhiên
      ctx.fillStyle = wet ? '#2d180a' : '#5e3415';
      ctx.fillRect(spx + 11, py + 19, 2, 2);
      ctx.fillRect(spx + 39, py + 20, 2, 2);
      ctx.fillRect(spx + 25, py + 31, 2, 2);
      ctx.fillRect(spx + 15, py + 42, 2, 2);

      // Hiệu ứng ÁNH NƯỚC LẤP LÁNH trên ruộng đã tưới!
      if (wet) {
        const glint = (Math.sin(timeMs / 260 + i * 1.7) + 1) * 0.5;
        ctx.fillStyle = `rgba(125, 211, 252, ${0.18 + glint * 0.35})`;
        ctx.fillRect(spx + 12 + Math.floor(glint * 4), py + 13, 6, 2);
        ctx.fillRect(spx + 31 - Math.floor(glint * 3), py + 24, 5, 2);
        ctx.fillRect(spx + 18 + Math.floor(glint * 3), py + 35, 6, 2);
      }

      // Vòng sóng nước lan tỏa khi vừa tưới (480ms)
      if (anim.soilFxType === 'water') {
        const wAge = (timeMs - anim.soilFxAt) / 480;
        if (wAge >= 0 && wAge < 1) {
          ctx.save();
          ctx.globalAlpha = 1 - wAge;
          ctx.strokeStyle = '#7dd3fc';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(px + TILE_SIZE / 2, py + TILE_SIZE / 2, 6 + wAge * 18, 4 + wAge * 12, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Hào quang vàng nhấp nháy trên mẫu ruộng khi cây đã CHÍN!
      if (pl.state === 'Harvestable') {
        const glow = (Math.sin(timeMs / 200 + i) + 1) * 0.5;
        ctx.fillStyle = `rgba(255, 224, 102, ${0.1 + glow * 0.16})`;
        ctx.fillRect(spx + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
      }

      // Sương tím-đỏ & bọ sâu nhỏ bò quanh ruộng khi bị Sâu Bệnh!
      if (pl.state === 'Pest') {
        const pGlow = (Math.sin(timeMs / 160 + i) + 1) * 0.5;
        ctx.fillStyle = `rgba(220, 38, 38, ${0.14 + pGlow * 0.16})`;
        ctx.fillRect(spx + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
        const bx1 = spx + 16 + Math.sin(timeMs / 220 + i) * 7;
        const by1 = py + 34 + Math.cos(timeMs / 190 + i) * 4;
        const bx2 = spx + 36 + Math.cos(timeMs / 240 + i) * 6;
        const by2 = py + 24 + Math.sin(timeMs / 210 + i) * 5;
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(bx1, by1, 4, 3);
        ctx.fillRect(bx2, by2, 4, 3);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(bx1 + 1, by1, 2, 2);
        ctx.fillRect(bx2 + 1, by2, 2, 2);
      }

      ctx.strokeStyle = pl.state === 'Harvestable' ? '#ffe066' : (pl.state === 'Pest' ? '#ef4444' : (wet ? '#2e180a' : '#4a2912'));
      ctx.lineWidth = pl.state === 'Harvestable' || pl.state === 'Pest' ? 3 : 2;
      ctx.strokeRect(spx + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
    }

    // Luôn vẽ các hạt hiệu ứng đất/nước/thu hoạch kể cả khi ô đất vừa về Empty!
    const anchorX = px + TILE_SIZE / 2;
    const anchorY = py + TILE_SIZE - 14;
    if (!pl.cropKey || pl.state === 'Empty' || pl.state === 'Tilled') {
      anim.particles = anim.particles.filter(pt => timeMs - pt.born < pt.life);
      for (const pt of anim.particles) {
        const ageSec = (timeMs - pt.born) / 1000;
        const alpha = 1 - (timeMs - pt.born) / pt.life;
        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = pt.color;
        ctx.fillRect(anchorX + pt.x + pt.vx * ageSec, anchorY + pt.y + pt.vy * ageSec + 22 * ageSec * ageSec, pt.size, pt.size);
        ctx.restore();
      }
    }

    // Hiển thị cây trồng theo từng giai đoạn THẬT (Hạt -> Mầm -> Cây non -> Hoa -> Quả chín!) kèm hiệu ứng lớn mượt mà!
    if (pl.cropKey && pl.state !== 'Empty' && pl.state !== 'Tilled') {
      const spec = CROPS.find(x => x.key === pl.cropKey);
      const sheet = getImg(spec?.growth);
      const frames = spec?.growthFrames || [0, 1, 2, 3, 4, 5];

      // Tính tiến độ mọc mượt (0..1) & giai đoạn hiện tại (0 = hạt, 1..last = đang lớn -> chín!)
      let prog = 0;
      let stageIdx = 0;
      if (pl.state === 'Harvestable') {
        prog = 1;
        stageIdx = frames.length - 1;
      } else if (pl.isWatered) {
        prog = Math.max(0, Math.min(0.99, 1 - (pl.remainingSeconds || 0) / Math.max(1, spec?.growSec || 15)));
        stageIdx = Math.min(frames.length - 2, 1 + Math.floor(prog * (frames.length - 2)));
      }

      // Kích hoạt hiệu ứng nảy lớn (squash & stretch) + bung hạt lá/nước/sao mỗi khi gieo, tưới hoặc lớn sang giai đoạn mới!
      const keySig = `${pl.cropKey}:${pl.state}`;
      if (anim.lastKey !== keySig || anim.lastStage !== stageIdx || (!anim.lastWatered && pl.isWatered)) {
        anim.popAt = timeMs;
        if (!anim.lastWatered && pl.isWatered) {
          spawnPlotParticles(anim, '#38bdf8', 7, timeMs); // Giọt nước xanh khi mới tưới
        } else if (pl.state === 'Harvestable') {
          spawnPlotParticles(anim, '#ffe066', 10, timeMs); // Sao vàng bung tỏa khi chín!
        } else {
          spawnPlotParticles(anim, '#4ade80', 6, timeMs); // Hạt lá xanh bung ra khi cây lớn lên 1 nấc!
        }
        anim.lastKey = keySig;
        anim.lastStage = stageIdx;
        anim.lastWatered = !!pl.isWatered;
      }

      // Tính hiệu ứng đàn hồi nảy lớn (pop spring) + lớn dần liên tục theo tiến độ + đung đưa nhẹ theo gió
      const popAge = (timeMs - anim.popAt) / 420;
      let popScaleX = 1;
      let popScaleY = 1;
      if (popAge >= 0 && popAge < 1) {
        const wave = Math.sin(popAge * Math.PI * 2) * (1 - popAge) * 0.28;
        popScaleX = 1 - wave * 0.7;
        popScaleY = 1 + wave;
      }
      const growthScale = 0.78 + prog * 0.34; // Phóng lớn dần mượt từ 78% (hạt) -> 112% (chín rực)!
      const swayRad = stageIdx > 0 ? Math.sin(timeMs / 420 + i * 1.3) * 0.045 : 0;

      const anchorX = px + TILE_SIZE / 2;
      const anchorY = py + TILE_SIZE - 14;

      if (sheet && spec?.growthFrames) {
        const fw = spec.frameW || 16;
        const fh = spec.frameH || 16;
        const frameIdx = frames[stageIdx];
        const drawW = 34;
        const drawH = fh === 32 ? 48 : 34;

        ctx.save();
        ctx.translate(anchorX, anchorY);
        ctx.rotate(swayRad);
        ctx.scale(growthScale * popScaleX, growthScale * popScaleY);
        ctx.drawImage(sheet, frameIdx * fw, 0, fw, fh, -drawW / 2, -drawH + 4, drawW, drawH);
        ctx.restore();
      } else {
        const icon = getImg(spec?.icon || spec?.seedIcon);
        if (icon) {
          ctx.save();
          ctx.translate(anchorX, anchorY);
          ctx.scale(growthScale * popScaleX, growthScale * popScaleY);
          ctx.drawImage(icon, -16, -30, 32, 32);
          ctx.restore();
        }
      }

      // Khi cây đã CHÍN (Harvestable): vẽ thêm hào quang sao vàng nhấp nháy & icon quả nhỏ nảy ở góc trên báo thu hoạch!
      if (pl.state === 'Harvestable') {
        const spark = (Math.sin(timeMs / 180 + i) + 1) * 0.5;
        ctx.fillStyle = `rgba(255, 224, 102, ${0.45 + spark * 0.55})`;
        ctx.fillRect(px + 10, py + 8 - spark * 3, 4, 4);
        ctx.fillRect(px + TILE_SIZE - 14, py + 12 + spark * 2, 3, 3);
        const ripeIcon = getImg(spec?.icon);
        if (ripeIcon) {
          const bob = Math.sin(timeMs / 170 + i) * 2.5;
          ctx.drawImage(ripeIcon, px + TILE_SIZE - 23, py + 3 + bob, 19, 19);
        }
      }

      // Vẽ các hạt hiệu ứng bay lên (giọt nước / lá xanh / sao vàng)
      anim.particles = anim.particles.filter(pt => timeMs - pt.born < pt.life);
      for (const pt of anim.particles) {
        const ageSec = (timeMs - pt.born) / 1000;
        const alpha = 1 - (timeMs - pt.born) / pt.life;
        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = pt.color;
        ctx.fillRect(anchorX + pt.x + pt.vx * ageSec, anchorY + pt.y + pt.vy * ageSec + 18 * ageSec * ageSec, pt.size, pt.size);
        ctx.restore();
      }

      // Chưa tưới nước -> Hiện nhãn xanh dương nhắc TƯỚI + thời gian chín của cây!
      if (pl.state === 'Growing' && !pl.isWatered) {
        ctx.fillStyle = 'rgba(20, 88, 168, 0.94)';
        ctx.fillRect(px + 3, py + TILE_SIZE - 16, TILE_SIZE - 6, 13);
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 3, py + TILE_SIZE - 16, TILE_SIZE - 6, 13);
        ctx.fillStyle = '#e0f2fe';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`TUOI (${spec?.growSec || 15}s)`, px + TILE_SIZE / 2, py + TILE_SIZE - 6);
      }

      // Đã tưới nước -> Hiện rõ thanh tiến độ xanh lá + đồng hồ đếm ngược thời gian chín!
      if (pl.state === 'Growing' && pl.isWatered && pl.remainingSeconds > 0) {
        const rem = Math.ceil(pl.remainingSeconds);
        const timeStr = rem >= 60 ? `${Math.floor(rem / 60)}:${String(rem % 60).padStart(2, '0')}` : `${rem}s`;
        ctx.fillStyle = 'rgba(26, 14, 6, 0.92)';
        ctx.fillRect(px + 4, py + TILE_SIZE - 19, TILE_SIZE - 8, 16);
        ctx.strokeStyle = '#d9a44b';
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 4, py + TILE_SIZE - 19, TILE_SIZE - 8, 16);
        // Thanh tiến độ chín
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(px + 5, py + TILE_SIZE - 18, Math.max(2, (TILE_SIZE - 10) * prog), 3);
        // Số giây đếm ngược sắc nét
        ctx.fillStyle = '#ffe066';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(timeStr, px + TILE_SIZE / 2, py + TILE_SIZE - 6);
      }

      // Cây đã CHÍN -> Hiện nhãn vàng nổi bật "CHÍN!" báo thu hoạch ngay!
      if (pl.state === 'Harvestable') {
        ctx.fillStyle = 'rgba(180, 110, 12, 0.94)';
        ctx.fillRect(px + 6, py + TILE_SIZE - 16, TILE_SIZE - 12, 13);
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 6, py + TILE_SIZE - 16, TILE_SIZE - 12, 13);
        ctx.fillStyle = '#fffbeb';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CHÍN!', px + TILE_SIZE / 2, py + TILE_SIZE - 6);
      }

      // Cảnh báo SÂU BỆNH nhấp nháy nổi bật!
      if (pl.state === 'Pest') {
        const pulse = Math.sin(timeMs / 140) > 0;
        ctx.fillStyle = pulse ? '#d63031' : '#991b1b';
        ctx.fillRect(px + 5, py + 3, TILE_SIZE - 10, 14);
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px + 5, py + 3, TILE_SIZE - 10, 14);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SAU! [E]', px + TILE_SIZE / 2, py + 13);
      }
    } else {
      anim.lastKey = '';
      anim.lastStage = -1;
      anim.lastWatered = false;
    }
  }

  // Ô vuông đỏ pixel nhắm ngay trước mặt nhân vật (chuẩn Stardew Valley!)
  const aim = getAimTile(player);
  const aimPlotIdx = tileToPlotIndex(aim.col, aim.row);
  if (aimPlotIdx >= 0) {
    const ap = PLOT_COORDS[aimPlotIdx];
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.strokeRect(ap.col * TILE_SIZE + 2, ap.row * TILE_SIZE + 2, TILE_SIZE - 4, TILE_SIZE - 4);
  }

  // Điểm đánh dấu pixel nhấp nháy tại vị trí click chuột đang đi tới
  if (moveTarget) {
    const mx = moveTarget.x * TILE_SIZE;
    const my = moveTarget.y * TILE_SIZE;
    const r = 8 + Math.sin(timeMs / 120) * 2.5;
    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(mx, my + 8, r, r * 0.52, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 3. NHÂN VẬT HERO (bóng đổ mềm dưới chân + nhún bước đi + hướng 8 chiều sắc nét!)
  const hx = player.x * TILE_SIZE;
  const hy = player.y * TILE_SIZE;
  const stepBob = player.moving ? Math.abs(Math.sin(timeMs / 95)) * 4 : 0;

  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.beginPath();
  ctx.ellipse(hx, hy + 18, 17, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  const sp = getImg(heroSpritePath(role, player.facing));
  if (sp) {
    const cf = player.caveFade || 0;
    const scale = 1 - cf * 0.35; // Thu nhỏ dần khi bước sâu vào cửa hang tối
    const drawSz = 64 * scale;
    ctx.save();
    ctx.globalAlpha = Math.max(0.1, 1 - cf * 0.9);
    ctx.drawImage(sp, hx - drawSz / 2, hy - 44 * scale - stepBob, drawSz, drawSz);
    ctx.restore();
  }

  // 4. BẢNG GỢI Ý [E] PIXEL NỔI NGAY TRÊN ĐẦU HERO KHI ĐẾN GẦN SHOP / NHÀ / HANG
  if (nearZone) {
    const py = hy - 58;
    ctx.fillStyle = '#f6dfba';
    ctx.fillRect(hx - 78, py - 14, 156, 23);
    ctx.strokeStyle = '#4b2d18';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(hx - 78, py - 14, 156, 23);
    ctx.fillStyle = '#381e0e';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(nearZone.label, hx, py + 1);
  }

  ctx.restore();
}

function drawPixelSign(ctx, cx, cy, text) {
  ctx.fillStyle = '#f6dfba';
  ctx.fillRect(cx - 48, cy - 10, 96, 20);
  ctx.strokeStyle = '#4b2d18';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(cx - 48, cy - 10, 96, 20);
  ctx.fillStyle = '#381e0e';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(text, cx, cy + 4);
}

/** Tính tọa độ điểm phía trước mặt nhân vật dựa theo hướng nhìn hiện tại */
export function getAimTile(player) {
  let dc = 0, dr = 0;
  if (player.facing.includes('north')) dr = -0.9;
  if (player.facing.includes('south')) dr = 0.9;
  if (player.facing.includes('west'))  dc = -0.9;
  if (player.facing.includes('east'))  dc = 0.9;
  return {
    col: Math.max(0, Math.min(MAP_COLS - 0.01, player.x + dc)),
    row: Math.max(0, Math.min(MAP_ROWS - 0.01, player.y + dr)),
  };
}

/** Chuyển tọa độ thế giới (wx, wy) sang chỉ số ô đất 0..15 (-1 nếu nằm ngoài 2 luống vườn) */
export function tileToPlotIndex(wx, wy) {
  return PLOT_COORDS.findIndex(pt => wx >= pt.col && wx < pt.col + 1 && wy >= pt.row && wy < pt.row + 1);
}
