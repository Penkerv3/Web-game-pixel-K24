// ============================================================================
// [MÔN 1: FRONT-END IN4529 Chương 3] battleVfxCanvas.js — Sân Khấu 10 Màn Multi-Wave
// Render 60fps PixelFX Engine:
// - Cận chiến (Melee): Hero / Quái lao sát mục tiêu theo cung nhảy + bóng mờ ->
//   tung hiệu ứng PixelFX riêng -> bật về vị trí ban đầu!
// - Tầm xa (Ranged): Giật lùi / tụ phép tại chỗ -> phóng đạn xoay đúng góc bay /
//   tia laser nối liền mục tiêu -> hiệu ứng nổ tác động khi chạm đích!
// - Rung màn hình nhẹ (Screen Shake) + hạt tia lửa/bụi pixel 60fps!
// ============================================================================
import { ROLES, heroSpritePath, heroWalkFramePath, EFFECT_GUIDE } from '../data/gameCatalog';

// Bảng ánh xạ đầy đủ thư viện PixelFX trong public/assets/Effect/Combat/
// mode: 'travel' (bay xoay hướng từ nguồn -> đích) | 'beam' (tia nối liền nguồn -> đích) | 'impact' (nổ tại đích)
export const VFX_FILES = {
  spear_thrust:         { img: '/assets/Effect/Combat/Spear-sweep/spear-sweep.png',                         json: '/assets/Effect/Combat/Spear-sweep/spear-sweep.json', rotate: -14, mode: 'impact' },
  arrow_original:       { img: '/assets/Effect/Combat/Arrow/arrow-original.png',                            json: '/assets/Effect/Combat/Arrow/arrow-origin.json', autoRotate: true, mode: 'travel', trailColor: '#fde68a' },
  arrow_green:          { img: '/assets/Effect/Combat/Arrow/arrow-toxic-green.png',                         json: '/assets/Effect/Combat/Arrow/arrow-toxic-green.json', autoRotate: true, mode: 'travel', trailColor: '#4ade80' },
  double_slash:         { img: '/assets/Effect/Combat/Sword slash/sword-slash-arcane-violet.png',           json: '/assets/Effect/Combat/Sword slash/sword-slash-arcane-violet.json', mode: 'impact' },
  sword_pink:           { img: '/assets/Effect/Combat/Sword slash/sword-slash-neon-pink.png',               json: '/assets/Effect/Combat/Sword slash/sword-slash-neon-pink.json', mode: 'impact' },
  sword_gold:           { img: '/assets/Effect/Combat/Sword slash/sword-slash-golden-hour.png',             json: '/assets/Effect/Combat/Sword slash/sword-slash-golden-hour.json', mode: 'impact' },
  sword_slash_blue:     { img: '/assets/Effect/Combat/Sword slash/sword-slash-glacial-blue.png',            json: '/assets/Effect/Combat/Sword slash/sword-slash-glacial-blue.json', mode: 'impact' },
  sword_slash_green:    { img: '/assets/Effect/Combat/Sword slash/sword-slash-toxic-green.png',             json: '/assets/Effect/Combat/Sword slash/sword-slash-toxic-green.json', mode: 'impact' },
  shield_block:         { img: '/assets/Effect/Combat/Shield/shield-block.png',                             json: '/assets/Effect/Combat/Shield/shield-block.json', mode: 'impact' },
  fireball:             { img: '/assets/Effect/Combat/Fire/fireball.png',                                   json: '/assets/Effect/Combat/Fire/fireball.json', autoRotate: true, usePivot: true, mode: 'travel', trailColor: '#fb923c' },
  fire_breath:          { img: '/assets/Effect/Combat/Fire/fire-breath.png',                                json: '/assets/Effect/Combat/Fire/fire-breath.json', mode: 'beam' },
  fire_breath_blue:     { img: '/assets/Effect/Combat/Fire/fire-breath-glacial-blue.png',                   json: '/assets/Effect/Combat/Fire/fire-breath-glacial-blue.json', mode: 'beam' },
  fire_tornado:         { img: '/assets/Effect/Combat/Fire/fire-tornado.png',                               json: '/assets/Effect/Combat/Fire/fire-tornado.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  fire_tornado_blue:    { img: '/assets/Effect/Combat/Fire/fire-tornado-glacial-blue.png',                  json: '/assets/Effect/Combat/Fire/fire-tornado-glacial-blue.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  campfire:             { img: '/assets/Effect/Combat/Fire/campfire.png',                                   json: '/assets/Effect/Combat/Fire/campfire.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  brazier:              { img: '/assets/Effect/Combat/Fire/brazier.png',                                    json: '/assets/Effect/Combat/Fire/brazier.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  chain_lightning:      { img: '/assets/Effect/Combat/Lightning-strike/chain-lightning.png',                json: '/assets/Effect/Combat/Lightning-strike/chain-lightning.json', mode: 'beam' },
  lightning_strike:     { img: '/assets/Effect/Combat/Lightning-strike/lightning-strike.png',               json: '/assets/Effect/Combat/Lightning-strike/lightning-strike.json', mode: 'impact' },
  lightning_violet:     { img: '/assets/Effect/Combat/Lightning-strike/lightning-strike-arcane-violet.png', json: '/assets/Effect/Combat/Lightning-strike/lightning-strike-arcane-violet.json', mode: 'impact' },
  lightning_pink:       { img: '/assets/Effect/Combat/Lightning-strike/lightning-strike-neon-pink.png',     json: '/assets/Effect/Combat/Lightning-strike/lightning-strike-neon-pink.json', mode: 'impact' },
  zap_hit:              { img: '/assets/Effect/Combat/Lightning-strike/zap-hit.png',                        json: '/assets/Effect/Combat/Lightning-strike/zap-hit.json', mode: 'impact' },
  thunderclap:          { img: '/assets/Effect/Combat/Lightning-strike/thunderclap.png',                    json: '/assets/Effect/Combat/Lightning-strike/thunderclap.json', mode: 'impact' },
  charge_up:            { img: '/assets/Effect/Combat/Lightning-strike/charge-up.png',                      json: '/assets/Effect/Combat/Lightning-strike/charge-up.json', mode: 'impact' },
  heal_aoe:             { img: '/assets/Effect/Combat/Heal/heal-aoe.png',                                   json: '/assets/Effect/Combat/Heal/heal-aoe.json', mode: 'impact' },
  angel_revive:         { img: '/assets/Effect/Combat/Heal/heal-aoe.png',                                   json: '/assets/Effect/Combat/Heal/heal-aoe.json', mode: 'impact' },
  ice_lance:            { img: '/assets/Effect/Combat/Frost/ice-lance.png',                                 json: '/assets/Effect/Combat/Frost/ice-lance.json', autoRotate: true, mode: 'travel', trailColor: '#7dd3fc' },
  ice_spikes:           { img: '/assets/Effect/Combat/Frost/ice-spikes.png',                                json: '/assets/Effect/Combat/Frost/ice-spikes.json', mode: 'impact' },
  ice_shatter:          { img: '/assets/Effect/Combat/Frost/ice-shatter.png',                               json: '/assets/Effect/Combat/Frost/ice-shatter.json', mode: 'impact' },
  icicle_fall:          { img: '/assets/Effect/Combat/Frost/icicle-fall.png',                               json: '/assets/Effect/Combat/Frost/icicle-fall.json', mode: 'impact' },
  frost_breath:         { img: '/assets/Effect/Combat/Frost/frost-breath.png',                              json: '/assets/Effect/Combat/Frost/frost-breath.json', mode: 'impact' },
  frost_nova_blue:      { img: '/assets/Effect/Combat/Frost/frost-nova-glacial-blue.png',                   json: '/assets/Effect/Combat/Frost/frost-nova-glacial-blue.json', mode: 'impact' },
  snowflake_burst:      { img: '/assets/Effect/Combat/Frost/snowflake-burst.png',                           json: '/assets/Effect/Combat/Frost/snowflake-burst.json', mode: 'impact' },
  blizzard_vortex:      { img: '/assets/Effect/Combat/Frost/blizzard-vortex.png',                           json: '/assets/Effect/Combat/Frost/blizzard-vortex.json', mode: 'impact' },
  arcane_missiles:      { img: '/assets/Effect/Combat/Arcane/arcane-missiles.png',                          json: '/assets/Effect/Combat/Arcane/arcane-missiles.json', autoRotate: true, mode: 'travel', trailColor: '#c084fc' },
  arcane_missiles_blue: { img: '/assets/Effect/Combat/Arcane/arcane-missiles-glacial-blue.png',             json: '/assets/Effect/Combat/Arcane/arcane-missiles-glacial-blue.json', autoRotate: true, mode: 'travel', trailColor: '#38bdf8' },
  arcane_missiles_gold: { img: '/assets/Effect/Combat/Arcane/arcane-missiles-golden-hour.png',              json: '/assets/Effect/Combat/Arcane/arcane-missiles-golden-hour.json', autoRotate: true, mode: 'travel', trailColor: '#fde047' },
  arcane_missiles_pink: { img: '/assets/Effect/Combat/Arcane/arcane-missiles-neon-pink.png',                json: '/assets/Effect/Combat/Arcane/arcane-missiles-neon-pink.json', autoRotate: true, mode: 'travel', trailColor: '#f472b6' },
  arcane_missiles_green:{ img: '/assets/Effect/Combat/Arcane/arcane-missiles-toxic-green.png',              json: '/assets/Effect/Combat/Arcane/arcane-missiles-toxic-green.json', autoRotate: true, mode: 'travel', trailColor: '#4ade80' },
  arcane_beam:          { img: '/assets/Effect/Combat/Arcane/arcane-beam.png',                              json: '/assets/Effect/Combat/Arcane/arcane-beam.json', mode: 'beam' },
  arcane_beam_blue:     { img: '/assets/Effect/Combat/Arcane/arcane-beam-glacial-blue.png',                 json: '/assets/Effect/Combat/Arcane/arcane-beam-glacial-blue.json', mode: 'beam' },
  arcane_beam_gold:     { img: '/assets/Effect/Combat/Arcane/arcane-beam-golden-hour.png',                  json: '/assets/Effect/Combat/Arcane/arcane-beam-golden-hour.json', mode: 'beam' },
  arcane_beam_pink:     { img: '/assets/Effect/Combat/Arcane/arcane-beam-neon-pink.png',                    json: '/assets/Effect/Combat/Arcane/arcane-beam-neon-pink.json', mode: 'beam' },
  arcane_beam_green:    { img: '/assets/Effect/Combat/Arcane/arcane-beam-toxic-green.png',                  json: '/assets/Effect/Combat/Arcane/arcane-beam-toxic-green.json', mode: 'beam' },
  ground_slam:          { img: '/assets/Effect/Combat/Ground-slam/ground-slam.png',                         json: '/assets/Effect/Combat/Ground-slam/ground-slam.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  small_explosion:      { img: '/assets/Effect/Combat/Explosion/small-explosion.png',                       json: '/assets/Effect/Combat/Explosion/small-explosion.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  plasma_explosion:     { img: '/assets/Effect/Combat/Explosion/plasma-explosion.png',                      json: '/assets/Effect/Combat/Explosion/plasma-explosion.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  nuke:                 { img: '/assets/Effect/Combat/Nuke/nuke.png',                                       json: '/assets/Effect/Combat/Nuke/nuke.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  smoke_bomb:           { img: '/assets/Effect/Combat/Smoke/smoke-bomb.png',                                json: '/assets/Effect/Combat/Smoke/smoke-bomb.json', mode: 'impact' },
  implosion:            { img: '/assets/Effect/Combat/Implosion/implosion.png',                             json: '/assets/Effect/Combat/Implosion/implosion.json', mode: 'impact' },
  meteor:               { img: '/assets/Effect/Combat/Fire/meteor.png',                                     json: '/assets/Effect/Combat/Fire/meteor.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  meteor_blue:          { img: '/assets/Effect/Combat/Fire/meteor-glacial-blue.png',                        json: '/assets/Effect/Combat/Fire/meteor-glacial-blue.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  meteor_green:         { img: '/assets/Effect/Combat/Fire/meteor-toxic-green.png',                         json: '/assets/Effect/Combat/Fire/meteor-toxic-green.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  meteor_purple:        { img: '/assets/Effect/Combat/Fire/meteor-arcane-violet.png',                       json: '/assets/Effect/Combat/Fire/meteor-arcane-violet.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  toxic_puddle:         { img: '/assets/Effect/Combat/Toxic/toxic-puddle.png',                              grid: [4, 2], mode: 'impact' },
  rain_blue:            { img: '/assets/Effect/Combat/Rain/rain-glacial-blue.png',                          json: '/assets/Effect/Combat/Rain/rain-glacial-blue.json', mode: 'impact' },
  coin_spin:            { img: '/assets/Effect/Combat/Coin/coin-spin.png',                                  json: '/assets/Effect/Combat/Coin/coin-spin.json', mode: 'impact' },
  slash_wipe:           { img: '/assets/Effect/Combat/Transitions/slash-wipe.png',                          json: '/assets/Effect/Combat/Transitions/slash-wipe.json', mode: 'fullscreen' },
  star_iris:            { img: '/assets/Effect/Combat/Transitions/star-iris.png',                           json: '/assets/Effect/Combat/Transitions/star-iris.json', mode: 'fullscreen' },
  iris_open:            { img: '/assets/Effect/Combat/Transitions/iris.png',                                json: '/assets/Effect/Combat/Transitions/iris.json', mode: 'fullscreen' },
  spawn_portal:         { img: '/assets/Effect/Combat/Spawn/spawn-portal.png',                              json: '/assets/Effect/Combat/Spawn/spawn-portal.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  victory_confetti:     { img: '/assets/Effect/Combat/Victory/confetti.png',                                json: '/assets/Effect/Combat/Victory/confetti.json', mode: 'fullscreen' },
  victory_chest:        { img: '/assets/Effect/Combat/Victory/chest-open.png',                              json: '/assets/Effect/Combat/Victory/chest-open.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  quest_complete:       { img: '/assets/Effect/Combat/Victory/quest-complete.png',                          json: '/assets/Effect/Combat/Victory/quest-complete.json', mode: 'impact' },
  shatter_wipe:         { img: '/assets/Effect/Combat/Defeat/shatter-wipe.png',                             json: '/assets/Effect/Combat/Defeat/shatter-wipe.json', mode: 'fullscreen' },
  soul_rise:            { img: '/assets/Effect/Combat/Defeat/soul-rise.png',                                json: '/assets/Effect/Combat/Defeat/soul-rise.json', usePivot: true, anchor: 'feet', mode: 'impact' },
  itch_fire_burst:      { img: '/assets/Effect/Combat/Itch/itch-fire-burst.png',                            json: '/assets/Effect/Combat/Itch/itch-fire-burst.json', mode: 'impact' },
};

const imgPool = new Map();
const jsonPool = new Map();

function loadImg(src) {
  if (!src) return null;
  if (!imgPool.has(src)) {
    const im = new Image();
    im.src = src;
    imgPool.set(src, im);
  }
  const im = imgPool.get(src);
  return im.complete && im.naturalWidth > 0 ? im : null;
}

function loadJsonData(src) {
  if (!src) return null;
  if (!jsonPool.has(src)) {
    jsonPool.set(src, { loading: true, frames: null, pivot: null, frameSize: null });
    fetch(src).then(r => r.json()).then(d => {
      const pfx = d?.meta?.pixelfx;
      jsonPool.set(src, {
        loading: false,
        frames: Array.isArray(d.frames) ? d.frames : [],
        pivot: Array.isArray(pfx?.pivot) ? pfx.pivot : null,
        frameSize: Array.isArray(pfx?.frameSize) ? pfx.frameSize : null,
      });
    }).catch(() => jsonPool.set(src, { loading: false, frames: [], pivot: null, frameSize: null }));
  }
  return jsonPool.get(src);
}

function loadJsonFrames(src) {
  return loadJsonData(src)?.frames || null;
}

/** Vẽ ngọn lửa thiêu đốt (burning) khớp đúng tỉ lệ & vị trí chân của model Hero / Quái */
function drawBurningFlameOnModel(ctx, cx, footY, modelSize, nowMs) {
  const def = VFX_FILES.campfire;
  const im = loadImg(def.img);
  const data = loadJsonData(def.json);
  if (!im || !data?.frames?.length) return;
  const fi = Math.floor(nowMs / 42) % data.frames.length;
  const fr = data.frames[fi].frame;
  const dw = modelSize * 1.18;
  const dh = dw * (fr.h / Math.max(1, fr.w));
  const pxNorm = data.pivot && data.frameSize ? data.pivot[0] / data.frameSize[0] : 0.5;
  const pyNorm = data.pivot && data.frameSize ? data.pivot[1] / data.frameSize[1] : 0.88;
  ctx.save();
  ctx.globalAlpha = 0.82;
  ctx.drawImage(im, fr.x, fr.y, fr.w, fr.h, cx - dw * pxNorm, footY - dh * pyNorm, dw, dh);
  ctx.restore();
}

const effectIconByKey = Object.fromEntries(EFFECT_GUIDE.map(e => [e.key, e.icon]));

/** Nạp trước toàn bộ sprite VFX & icon Buff/Debuff ngay khi vào Hang (không bao giờ mất hiệu ứng đòn đầu!) */
export function preloadBattleVfx() {
  Object.values(VFX_FILES).forEach(def => {
    loadImg(def.img);
    if (def.json) loadJsonFrames(def.json);
  });
  EFFECT_GUIDE.forEach(ef => loadImg(ef.icon));
}

/** Tính toán vị trí động (dx, dy), góc nghiêng & bóng mờ 60fps cho đòn lao cận chiến / giật lùi tầm xa / tụ phép */
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function easeInOutQuad(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

export function evalActorAnim(anim, nowMs) {
  if (!anim) return { dx: 0, dy: 0, phase: 'idle', afterimages: [], auraColor: null };
  const elapsed = nowMs - anim.startMs;
  if (elapsed < 0) return { dx: 0, dy: 0, phase: 'idle', afterimages: [], auraColor: null };

  if (anim.type === 'dash') {
    const dashMs = anim.dashMs || 220;
    const holdMs = anim.holdMs || 220;
    const retMs = anim.returnMs || 230;
    const total = dashMs + holdMs + retMs;
    if (elapsed >= total) return { dx: 0, dy: 0, phase: 'idle', afterimages: [], auraColor: null };

    const arc = anim.arcHeight || 16;
    if (elapsed < dashMs) {
      const t = elapsed / dashMs;
      const e = easeOutCubic(t);
      const dx = anim.toDx * e;
      const dy = anim.toDy * e - Math.sin(t * Math.PI) * arc;
      const afterimages = anim.trailColor
        ? [0.16, 0.32].map((lag, i) => {
            const lt = Math.max(0, t - lag);
            const le = easeOutCubic(lt);
            return {
              dx: anim.toDx * le,
              dy: anim.toDy * le - Math.sin(lt * Math.PI) * arc,
              alpha: 0.38 - i * 0.14,
            };
          })
        : [];
      return { dx, dy, phase: 'dash', afterimages, auraColor: null };
    }
    if (elapsed < dashMs + holdMs) {
      const ht = (elapsed - dashMs) / holdMs;
      const strikeKick = Math.sin(ht * Math.PI) * (anim.toDx >= 0 ? 12 : -12);
      return { dx: anim.toDx + strikeKick, dy: anim.toDy, phase: 'hold', afterimages: [], auraColor: null };
    }
    const rt = (elapsed - dashMs - holdMs) / retMs;
    const re = 1 - easeInOutQuad(rt);
    const dx = anim.toDx * re;
    const dy = anim.toDy * re - Math.sin(rt * Math.PI) * (arc * 0.65);
    return { dx, dy, phase: 'return', afterimages: [], auraColor: null };
  }

  if (anim.type === 'recoil') {
    const dur = anim.durationMs || 320;
    if (elapsed >= dur) return { dx: 0, dy: 0, phase: 'idle', afterimages: [], auraColor: null };
    const t = elapsed / dur;
    const k = Math.sin(t * Math.PI);
    return {
      dx: (anim.toDx || -18) * k,
      dy: (anim.toDy || -4) * k,
      phase: 'recoil',
      afterimages: [],
      auraColor: anim.auraColor || null,
    };
  }

  if (anim.type === 'cast') {
    const dur = anim.durationMs || 420;
    if (elapsed >= dur) return { dx: 0, dy: 0, phase: 'idle', afterimages: [], auraColor: null };
    const t = elapsed / dur;
    const lift = Math.sin(t * Math.PI) * 10;
    return {
      dx: 0,
      dy: -lift,
      phase: 'cast',
      afterimages: [],
      auraColor: anim.auraColor || '#a855f7',
    };
  }

  return { dx: 0, dy: 0, phase: 'idle', afterimages: [], auraColor: null };
}

/** Trả về danh sách mã hiệu ứng đang hoạt động dưới chân 1 con quái */
export function getMonsterEffectKeys(m) {
  const mEffects = [];
  if (m.taunt) mEffects.push('taunt');
  if (m.stealth) mEffects.push('stealth');
  if (m.flying) mEffects.push('flying');
  if (m.armor > 0) mEffects.push('shield');
  if (m.maxDmgPerHit > 0) mEffects.push('crystal_barrier');
  if (m.thorns) mEffects.push('thorns_buff');
  if (m.healer) mEffects.push('regen');
  if (m.lifesteal) mEffects.push('lifesteal');
  if (m.bomb) mEffects.push('self_destruct');
  if (m.maxTimer === 1) mEffects.push('rapid_strike');
  if (m.pierceScarecrow) mEffects.push('pierce_scarecrow');
  if (m.shuffleTiles) mEffects.push('shuffle_tiles');
  if (m.burning) mEffects.push('burning');
  if (m.frozen) mEffects.push('frozen');
  if (m.acid) mEffects.push('acid');
  if (m.paralyzed) mEffects.push('paralyzed');
  if (m.stunned) mEffects.push('stunned');
  if (m.armorBroken) mEffects.push('armor_break');
  if (m.boss && m.hp <= 10) mEffects.push('cursed');
  return mEffects;
}

/** Tính vùng bấm (hitbox) của mọi icon Buff/Debuff dưới chân Hero & Quái để click mở popup giải thích! */
export function getStatusIconHitboxes(w, h, state) {
  const boxes = [];
  const sz = 22;
  const gap = 4;

  const pushRow = (cx, y, keys, ownerName) => {
    if (!keys || !keys.length) return;
    const totalW = keys.length * sz + (keys.length - 1) * gap;
    keys.forEach((k, i) => {
      boxes.push({
        x: cx - totalW / 2 + i * (sz + gap) - 2,
        y: y - 2,
        w: sz + 4,
        h: sz + 4,
        key: k,
        ownerName,
      });
    });
  };

  // Hitbox dưới chân Hero (tại vị trí gốc)
  const hx = w * 0.28;
  const hy = h * 0.62;
  const heroSize = Math.min(78, h * 0.28);
  pushRow(hx, hy + heroSize * 0.62, state.heroEffects || [], 'Anh Hùng');

  // Hitbox dưới chân từng Quái đang sống
  const positions = getMonsterPositions((state.monsters || []).length, w, h);
  (state.monsters || []).forEach((m, idx) => {
    if (!m.alive) return;
    const pos = positions[idx] || { x: w * 0.7, y: hy };
    const mSize = m.boss ? Math.min(126, h * 0.44) : Math.min(76, h * 0.27);
    pushRow(pos.x, pos.y + mSize * 0.58, getMonsterEffectKeys(m), m.name);
  });

  return boxes;
}

/** Tính tọa độ (x, y) cho từng quái bên phải sân đấu để đứng vững trên nền hang (không chạm rìa đen) */
export function getMonsterPositions(count, w, h) {
  const baseY = h * 0.62;
  if (count === 1) return [{ x: w * 0.70, y: baseY }];
  if (count === 2) return [{ x: w * 0.61, y: baseY - 12 }, { x: w * 0.77, y: baseY + 14 }];
  if (count === 3) return [{ x: w * 0.56, y: baseY - 16 }, { x: w * 0.69, y: baseY + 14 }, { x: w * 0.81, y: baseY - 8 }];
  return [
    { x: w * 0.54, y: baseY - 20 }, { x: w * 0.65, y: baseY + 18 },
    { x: w * 0.75, y: baseY - 16 }, { x: w * 0.84, y: baseY + 14 }
  ];
}

/** Vẽ 1 frame Sân Khấu Chiến Đấu lên Canvas 2D */
export function renderBattleCanvas(ctx, w, h, state, nowMs) {
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, w, h);

  // Hiệu ứng rung màn hình pixel khi ăn đòn mạnh / Chí Mạng / Nổ / Boss
  let shakeX = 0, shakeY = 0;
  if (state.shakeUntil && state.shakeUntil > nowMs) {
    const p = Math.min(1, (state.shakeUntil - nowMs) / 240);
    const amp = (state.shakePower || 5) * p;
    shakeX = Math.round((Math.random() - 0.5) * 2 * amp);
    shakeY = Math.round((Math.random() - 0.5) * 2 * amp);
  }

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // 1. Nền hang HD riêng của từng màn (phóng phủ tỉ lệ chuẩn cover — tuyệt đối không bóp méo ảnh!)
  const bg = loadImg(state.bgSrc);
  if (bg) {
    const scale = Math.max(w / bg.naturalWidth, h / bg.naturalHeight);
    const dw = bg.naturalWidth * scale;
    const dh = bg.naturalHeight * scale;
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2;
    ctx.drawImage(bg, dx, dy, dw, dh);
    ctx.fillStyle = 'rgba(18, 11, 7, 0.18)';
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.fillStyle = '#2a1d15';
    ctx.fillRect(0, 0, w, h);
  }

  // 2. HERO (Bên trái — lao sát mục tiêu nếu cận chiến, tụ phép/giật lùi nếu tầm xa!)
  const baseHx = w * 0.28;
  const baseHy = h * 0.62;
  const heroMotion = evalActorAnim(state.heroAnim, nowMs);
  const hx = baseHx + heroMotion.dx + (state.heroLungePx || 0);
  const hy = baseHy + heroMotion.dy;
  const heroBob = heroMotion.phase === 'idle' ? Math.sin(nowMs / 260) * 2.5 : 0;
  const heroSize = Math.min(78, h * 0.28);

  // Vòng sáng tụ phép tầm xa dưới chân Hero
  if (heroMotion.auraColor) {
    ctx.save();
    ctx.strokeStyle = heroMotion.auraColor;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.ellipse(baseHx, baseHy + heroSize * 0.44, heroSize * 0.55, heroSize * 0.18, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Bóng đổ mềm dưới chân Hero (trượt theo X, giữ mặt đất!)
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(hx, baseHy + heroSize * 0.48, heroSize * 0.42, heroSize * 0.13, 0, 0, Math.PI * 2);
  ctx.fill();

  // Nếu là Nông Dân & Bù Nhìn Rơm còn HP -> vẽ Bù Nhìn Rơm Pixel 16-bit đứng che ngay vị trí gốc!
  if (state.role === 'Farmer' && state.scarecrowHp > 0) {
    drawPixelScarecrow(ctx, baseHx + heroSize * 0.56, baseHy + heroSize * 0.44, state.scarecrowHp, nowMs);
  }

  // Đổi hướng sprite sang east.png & phát animation Walking thật khi đang lao cận chiến về phía phải!
  const heroDir = heroMotion.phase === 'dash' || heroMotion.phase === 'hold' ? 'east' : 'south-east';
  const isHeroRunning = heroMotion.phase === 'dash' || heroMotion.phase === 'return';
  const heroRoleDef = ROLES[state.role];
  const rotHeroImg = loadImg(heroSpritePath(state.role, heroDir)) || loadImg(heroSpritePath(state.role, 'south-east'));
  let heroImg = rotHeroImg;
  let heroDrawSize = heroSize;
  if (isHeroRunning && heroRoleDef?.walkFrames) {
    const wDir = heroMotion.phase === 'return' ? 'west' : 'east';
    const fi = Math.floor(nowMs / 65) % heroRoleDef.walkFrames;
    const walkImg = loadImg(heroWalkFramePath(state.role, wDir, fi));
    if (walkImg) {
      heroImg = walkImg;
      const basePx = (rotHeroImg && rotHeroImg.naturalWidth > 0) ? rotHeroImg.naturalWidth : 32;
      if (walkImg.naturalWidth > basePx) {
        heroDrawSize = heroSize * (walkImg.naturalWidth / basePx);
      }
    }
  }

  // Bóng mờ (afterimage) khi Sát Thủ / Cận chiến tốc biến lao tới!
  if (heroImg && heroMotion.afterimages.length > 0) {
    heroMotion.afterimages.forEach((ai) => {
      ctx.save();
      ctx.globalAlpha = ai.alpha;
      ctx.filter = 'brightness(1.4) hue-rotate(240deg)';
      ctx.drawImage(heroImg, baseHx + ai.dx - heroDrawSize / 2, baseHy + ai.dy - heroDrawSize / 2, heroDrawSize, heroDrawSize);
      ctx.restore();
    });
  }

  if (heroImg) {
    ctx.save();
    if (state.heroFlashUntil > nowMs) ctx.filter = 'brightness(2.5) saturate(2)';
    ctx.drawImage(heroImg, hx - heroDrawSize / 2, hy - heroDrawSize / 2 + heroBob, heroDrawSize, heroDrawSize);
    ctx.restore();
  }

  // Nếu Hero đang bị Thiêu Đốt (Burning) -> vẽ ngọn lửa bám khớp chân & thân model Hero!
  if (state.heroBurn) {
    drawBurningFlameOnModel(ctx, hx, hy + heroSize * 0.44 + heroBob, heroSize, nowMs);
  }

  // THANH MÁU HP TRÊN ĐẦU HERO (đồng bộ trực quan với thanh máu quái vật!)
  const heroHp = Math.max(0, state.heroHp ?? 0);
  const heroMaxHp = Math.max(1, state.heroMaxHp ?? 1);
  const heroRatio = Math.max(0, Math.min(1, heroHp / heroMaxHp));
  const hBarW = 74;
  const hBarY = baseHy - heroSize * 0.58;
  ctx.fillStyle = '#24140d';
  ctx.fillRect(baseHx - hBarW / 2 - 2, hBarY - 2, hBarW + 4, 10);
  ctx.fillStyle = heroRatio > 0.5 ? '#3ec954' : (heroRatio > 0.25 ? '#f59e0b' : '#ef4444');
  ctx.fillRect(baseHx - hBarW / 2, hBarY, Math.round(hBarW * heroRatio), 6);
  ctx.fillStyle = '#fff4d2';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'center';
  const shieldLabel = (state.holyShield || 0) > 0 ? `  [S:${state.holyShield}]` : '';
  ctx.fillText(`HP ${heroHp}/${heroMaxHp}${shieldLabel}`, baseHx, hBarY - 6);

  // ICON BUFF / DEBUFF NGAY DƯỚI CHÂN HERO (tại vị trí gốc để dễ bấm!)
  drawStatusRow(ctx, baseHx, baseHy + heroSize * 0.62, state.heroEffects || []);

  // 3. ĐỘI HÌNH QUÁI VẬT (Bên phải — cận chiến lao sát Hero, tầm xa tụ lực & phóng đạn!)
  const positions = getMonsterPositions(state.monsters.length, w, h);
  state.monsters.forEach((m, idx) => {
    if (!m.alive) return;
    const pos = positions[idx] || { x: w * 0.72, y: baseHy };
    const mobMotion = evalActorAnim(m.anim, nowMs);
    const mx = pos.x + mobMotion.dx - (m.lungePx || 0);
    const my = pos.y + mobMotion.dy;
    const mSize = m.boss ? Math.min(126, h * 0.44) : Math.min(76, h * 0.27);
    const bob = mobMotion.phase === 'idle' ? Math.sin(nowMs / 240 + idx * 1.4) * (m.flying ? 7 : 2.5) : 0;

    // Vòng tụ lực tầm xa dưới chân quái
    if (mobMotion.auraColor) {
      ctx.save();
      ctx.strokeStyle = mobMotion.auraColor;
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.78;
      ctx.beginPath();
      ctx.ellipse(pos.x, pos.y + mSize * 0.42, mSize * 0.56, mSize * 0.18, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Bóng đổ dưới chân Quái
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(mx, pos.y + mSize * 0.45, mSize * 0.42, mSize * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tâm ngắm chọn mục tiêu 100% PIXEL (khung góc vàng nhấp nháy)
    if (idx === state.targetIdx) {
      drawPixelTargetBrackets(ctx, mx, my + bob, mSize * 0.56, mSize * 0.56, nowMs);
    }

    // Vẽ sprite Quái (kèm bóng mờ khi Bóng Ma / Quái tốc độ lao tới!)
    const mImg = loadImg(m.img);
    const frames = m.json ? loadJsonFrames(m.json) : null;
    if (mImg) {
      const drawMobSprite = (drawX, drawY, alphaMul = 1, tint = false) => {
        ctx.save();
        ctx.translate(drawX, drawY);
        ctx.scale(-1, 1); // Lật ngang nhìn sang trái đối mặt Hero!
        ctx.globalAlpha = (m.stealth ? 0.28 : 1) * alphaMul;
        if (m.flashUntil > nowMs && !tint) ctx.filter = 'brightness(3)';
        else if (tint) ctx.filter = 'brightness(1.5) saturate(1.8)';

        if (frames && frames.length > 0) {
          const fi = Math.floor(nowMs / 45) % frames.length;
          const fr = frames[fi].frame;
          ctx.drawImage(mImg, fr.x, fr.y, fr.w, fr.h, -mSize * 0.65, -mSize * 0.6, mSize * 1.3, mSize * 1.2);
        } else {
          ctx.drawImage(mImg, -mSize / 2, -mSize / 2, mSize, mSize);
        }
        ctx.restore();
      };

      if (mobMotion.afterimages.length > 0) {
        mobMotion.afterimages.forEach((ai) => {
          drawMobSprite(pos.x + ai.dx, pos.y + ai.dy, ai.alpha, true);
        });
      }
      drawMobSprite(mx, my + bob, 1, false);
    }

    // Nếu Quái đang bị Thiêu Đốt (Burning) -> vẽ ngọn lửa bám khớp chân & kích thước model Quái!
    if (m.burning) {
      drawBurningFlameOnModel(ctx, mx, my + mSize * 0.42 + bob, mSize, nowMs);
    }

    // Thanh HP + Đồng hồ lượt [Xt] trên đầu quái (bám theo vị trí gốc để dễ nhìn)
    const barW = m.boss ? 96 : 64;
    const barY = pos.y - mSize * 0.58;
    ctx.fillStyle = '#24140d';
    ctx.fillRect(pos.x - barW / 2 - 2, barY - 2, barW + 4, 10);
    ctx.fillStyle = m.boss ? '#f97316' : '#e04646';
    ctx.fillRect(pos.x - barW / 2, barY, Math.max(0, barW * (m.hp / m.maxHp)), 6);

    ctx.fillStyle = '#fff4d2';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${m.hp}/${m.maxHp}  [${m.timer}t]`, pos.x, barY - 6);

    // ICON HIỆU ỨNG DƯỚI CHÂN QUÁI
    drawStatusRow(ctx, pos.x, pos.y + mSize * 0.58, getMonsterEffectKeys(m));
  });

  // 4. HẠT PIXEL BỤI LAO / TIA LỬA TÁC ĐỘNG (60fps sắc nét)
  (state.particles || []).forEach((pt) => {
    const p = (nowMs - pt.startMs) / pt.durationMs;
    if (p < 0 || p > 1) return;
    const px = pt.x + pt.vx * p;
    const py = pt.y + pt.vy * p + (pt.gravity || 26) * p * p;
    const sz = Math.max(2, Math.round((pt.size || 5) * (1 - p * 0.6)));
    ctx.save();
    ctx.globalAlpha = 1 - p;
    ctx.fillStyle = pt.color || '#fde047';
    ctx.fillRect(Math.round(px - sz / 2), Math.round(py - sz / 2), sz, sz);
    ctx.restore();
  });

  // 5. PHÁT HIỆU ỨNG VFX CHIẾN ĐẤU THẬT TỪ Effect/Combat/ (travel / beam / impact!)
  (state.activeVfx || []).forEach((fx) => {
    const startAt = fx.startMs + (fx.delayMs || 0);
    const progress = (nowMs - startAt) / fx.durationMs;
    if (progress < 0 || progress > 1) return;
    const def = VFX_FILES[fx.vfxKey] || VFX_FILES.fireball;
    const im = loadImg(def.img);
    if (!im) return;

    const mode = fx.modeOverride || def.mode || 'impact';
    const size = Math.max(110, fx.size || 150);

    // Helper vẽ 1 frame từ JSON hoặc Grid
    const drawFrame = (dw, dh) => {
      if (def.json) {
        const frames = loadJsonFrames(def.json);
        if (frames && frames.length > 0) {
          const fi = Math.min(frames.length - 1, Math.floor(progress * frames.length));
          const fr = frames[fi].frame;
          ctx.drawImage(im, fr.x, fr.y, fr.w, fr.h, -dw / 2, -dh / 2, dw, dh);
        }
      } else if (def.grid) {
        const [cols, rows] = def.grid;
        const total = cols * rows;
        const fi = Math.min(total - 1, Math.floor(progress * total));
        const fw = im.naturalWidth / cols;
        const fh = im.naturalHeight / rows;
        ctx.drawImage(im, (fi % cols) * fw, Math.floor(fi / cols) * fh, fw, fh, -dw / 2, -dh / 2, dw, dh);
      } else {
        ctx.drawImage(im, -dw / 2, -dh / 2, dw, dh);
      }
    };

    if (mode === 'fullscreen') {
      // HIỆU ỨNG CHUYỂN CẢNH / PHÁO GIẤY PIXELFX PHỦ TOÀN SÂN KHẤU!
      if (def.json) {
        const frames = loadJsonFrames(def.json);
        if (frames && frames.length > 0) {
          const fi = Math.min(frames.length - 1, Math.floor(progress * frames.length));
          const fr = frames[fi].frame;
          ctx.save();
          ctx.drawImage(im, fr.x, fr.y, fr.w, fr.h, 0, 0, w, h);
          ctx.restore();
        }
      }
      return;
    }

    if (mode === 'beam') {
      // TIA LASER / SÉT NỐI LIỀN TỪ NGƯỜI RA ĐÒN TỚI THẲNG MỤC TIÊU!
      const dx = fx.toX - fx.fromX;
      const dy = fx.toY - fx.fromY;
      const dist = Math.max(60, Math.hypot(dx, dy));
      const angle = Math.atan2(dy, dx);
      const midX = (fx.fromX + fx.toX) / 2;
      const midY = (fx.fromY + fx.toY) / 2;
      ctx.save();
      ctx.translate(midX, midY);
      ctx.rotate(angle);
      drawFrame(dist + 36, Math.max(68, size * 0.58));
      ctx.restore();
      return;
    }

    const isImpact = mode === 'impact';
    const easeP = isImpact ? progress : easeOutCubic(Math.min(1, progress * 1.06));
    const anchorFootY = isImpact && def.anchor === 'feet' ? (fx.footOffset ?? 28) : 0;
    const x = isImpact ? fx.toX : (fx.fromX + (fx.toX - fx.fromX) * easeP);
    const y = (isImpact ? fx.toY : (fx.fromY + (fx.toY - fx.fromY) * easeP)) + anchorFootY;

    // Đuôi hạt ánh sáng cho đạn tầm xa đang bay
    if (!isImpact && def.trailColor) {
      ctx.save();
      for (let t = 1; t <= 4; t++) {
        const tp = Math.max(0, easeP - t * 0.055);
        const tx = fx.fromX + (fx.toX - fx.fromX) * tp;
        const ty = fx.fromY + (fx.toY - fx.fromY) * tp;
        ctx.globalAlpha = 0.55 - t * 0.11;
        ctx.fillStyle = def.trailColor;
        const r = Math.max(3, 9 - t * 1.5);
        ctx.fillRect(Math.round(tx - r / 2), Math.round(ty - r / 2), r, r);
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(x, y);
    if (!isImpact && def.autoRotate) {
      const angle = Math.atan2(fx.toY - fx.fromY, fx.toX - fx.fromX);
      ctx.rotate(angle);
    } else {
      if (fx.flip) ctx.scale(-1, 1);
      if (def.rotate) ctx.rotate((def.rotate * Math.PI) / 180);
    }

    // Giữ đúng tỉ lệ khung hình pixel & căn chuẩn pivot PixelFX (đặc biệt hiệu ứng lửa/nổ/thiên thạch!)
    if (def.json) {
      const data = loadJsonData(def.json);
      const frames = data?.frames;
      if (frames && frames.length > 0) {
        const fi = Math.min(frames.length - 1, Math.floor(progress * frames.length));
        const fr = frames[fi].frame;
        const aspect = fr.w / Math.max(1, fr.h);
        const dw = aspect >= 1 ? size * 1.15 : size * aspect;
        const dh = aspect >= 1 ? (size * 1.15) / aspect : size;
        const pxNorm = (def.usePivot && data.pivot && data.frameSize) ? (data.pivot[0] / data.frameSize[0]) : 0.5;
        const pyNorm = (def.usePivot && data.pivot && data.frameSize) ? (data.pivot[1] / data.frameSize[1]) : 0.5;
        ctx.drawImage(im, fr.x, fr.y, fr.w, fr.h, -dw * pxNorm, -dh * pyNorm, dw, dh);
      }
    } else {
      drawFrame(size, size);
    }
    ctx.restore();
  });

  // 6. SỐ SÁT THƯƠNG / CHỮ NỔI BAY LÊN
  (state.popTexts || []).forEach((pt) => {
    const p = (nowMs - pt.startMs) / 950;
    if (p < 0 || p > 1) return;
    ctx.save();
    ctx.globalAlpha = 1 - p;
    ctx.font = 'bold 18px Silkscreen, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1b0e06';
    ctx.fillText(pt.text, pt.x + 2, pt.y - p * 38 + 2);
    ctx.fillStyle = pt.color || '#ffe066';
    ctx.fillText(pt.text, pt.x, pt.y - p * 38);
    ctx.restore();
  });

  // 7. BANNER PIXEL CHUYỂN ĐỢT / CHIẾN THẮNG GIỮA SÂN KHẤU
  if (state.stageBanner) {
    const bn = state.stageBanner;
    const elapsed = nowMs - bn.startMs;
    if (elapsed >= 0 && elapsed <= bn.durationMs) {
      const p = elapsed / bn.durationMs;
      const alpha = p < 0.16 ? (p / 0.16) : (p > 0.82 ? (1 - p) / 0.18 : 1);
      const lift = (1 - Math.min(1, p * 4)) * 12;
      const bw = Math.min(w * 0.72, 420);
      const bh = bn.subtitle ? 64 : 44;
      const bx = (w - bw) / 2;
      const by = h * 0.22 - lift;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = 'rgba(20, 13, 9, 0.88)';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = bn.color || '#fde047';
      ctx.lineWidth = 3;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.strokeStyle = '#3b2413';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx + 4, by + 4, bw - 8, bh - 8);
      ctx.textAlign = 'center';
      ctx.font = 'bold 18px Silkscreen, monospace';
      ctx.fillStyle = '#140c06';
      ctx.fillText(bn.title, w / 2 + 2, by + 28 + 2);
      ctx.fillStyle = bn.color || '#fde047';
      ctx.fillText(bn.title, w / 2, by + 28);
      if (bn.subtitle) {
        ctx.font = 'bold 12px monospace';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(bn.subtitle, w / 2, by + 49);
      }
      ctx.restore();
    }
  }

  ctx.restore();
}

function drawPixelScarecrow(ctx, cx, footY, hp, nowMs) {
  const sway = Math.round(Math.sin(nowMs / 420) * 1.2);
  const x = Math.round(cx + sway);
  const y = Math.round(footY);
  ctx.save();
  // Bóng đổ nhỏ dưới chân cọc gỗ
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 13, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Cọc gỗ đứng & thanh ngang dang tay
  ctx.fillStyle = '#4a2a14';
  ctx.fillRect(x - 3, y - 34, 6, 36);
  ctx.fillStyle = '#7c4a24';
  ctx.fillRect(x - 2, y - 34, 4, 35);
  ctx.fillStyle = '#4a2a14';
  ctx.fillRect(x - 17, y - 27, 34, 6);
  ctx.fillStyle = '#8b552b';
  ctx.fillRect(x - 16, y - 26, 32, 4);
  // Chùm rơm vàng ở 2 đầu tay & gấu áo
  ctx.fillStyle = '#facc15';
  ctx.fillRect(x - 19, y - 26, 3, 5);
  ctx.fillRect(x + 16, y - 26, 3, 5);
  ctx.fillRect(x - 8, y - 12, 16, 4);
  ctx.fillStyle = '#eab308';
  ctx.fillRect(x - 7, y - 10, 3, 4);
  ctx.fillRect(x + 4, y - 10, 3, 4);
  // Áo nông dân kẻ đỏ-nâu
  ctx.fillStyle = '#2d160b';
  ctx.fillRect(x - 9, y - 28, 18, 17);
  ctx.fillStyle = '#b93829';
  ctx.fillRect(x - 8, y - 27, 16, 15);
  ctx.fillStyle = '#e05a47';
  ctx.fillRect(x - 6, y - 25, 4, 4);
  ctx.fillRect(x + 2, y - 25, 4, 4);
  ctx.fillRect(x - 6, y - 18, 4, 4);
  ctx.fillRect(x + 2, y - 18, 4, 4);
  // Đầu bao tải bố & mắt nút áo
  ctx.fillStyle = '#3a2210';
  ctx.fillRect(x - 8, y - 41, 16, 13);
  ctx.fillStyle = '#e5c185';
  ctx.fillRect(x - 7, y - 40, 14, 11);
  ctx.fillStyle = '#231309';
  ctx.fillRect(x - 4, y - 36, 2, 2);
  ctx.fillRect(x + 2, y - 36, 2, 2);
  ctx.fillRect(x - 3, y - 32, 6, 1);
  // Nón rơm chóp nhọn viền nâu
  ctx.fillStyle = '#3a2210';
  ctx.fillRect(x - 12, y - 43, 24, 4);
  ctx.fillRect(x - 7, y - 48, 14, 6);
  ctx.fillRect(x - 3, y - 51, 6, 4);
  ctx.fillStyle = '#eab308';
  ctx.fillRect(x - 11, y - 42, 22, 2);
  ctx.fillRect(x - 6, y - 47, 12, 5);
  ctx.fillRect(x - 2, y - 50, 4, 3);
  ctx.fillStyle = '#991b1b';
  ctx.fillRect(x - 6, y - 43, 12, 2);
  // Nhãn HP pixel sắc nét trên đỉnh nón
  ctx.fillStyle = 'rgba(24, 14, 8, 0.88)';
  ctx.fillRect(x - 17, y - 65, 34, 12);
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 17, y - 65, 34, 12);
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`BN:${hp}`, x, y - 56);
  ctx.restore();
}

function drawStatusRow(ctx, cx, y, keys) {
  if (!keys.length) return;
  const sz = 22;
  const gap = 4;
  const totalW = keys.length * sz + (keys.length - 1) * gap;
  keys.forEach((k, i) => {
    const im = loadImg(effectIconByKey[k]);
    const x = cx - totalW / 2 + i * (sz + gap);
    ctx.fillStyle = 'rgba(28,18,12,0.88)';
    ctx.fillRect(x - 1, y - 1, sz + 2, sz + 2);
    ctx.strokeStyle = '#d9a44b';
    ctx.lineWidth = 1;
    ctx.strokeRect(x - 1, y - 1, sz + 2, sz + 2);
    if (im) ctx.drawImage(im, x, y, sz, sz);
  });
}

function drawPixelTargetBrackets(ctx, cx, cy, hw, hh, nowMs) {
  const pulse = Math.sin(nowMs / 150) > 0 ? '#ffe066' : '#ff6b6b';
  ctx.fillStyle = pulse;
  const L = 12, T = 3;
  // 4 góc vuông pixel sắc nét tuyệt đối
  ctx.fillRect(cx - hw, cy - hh, L, T); ctx.fillRect(cx - hw, cy - hh, T, L);
  ctx.fillRect(cx + hw - L, cy - hh, L, T); ctx.fillRect(cx + hw - T, cy - hh, T, L);
  ctx.fillRect(cx - hw, cy + hh - T, L, T); ctx.fillRect(cx - hw, cy + hh - L, T, L);
  ctx.fillRect(cx + hw - L, cy + hh - T, L, T); ctx.fillRect(cx + hw - T, cy + hh - L, T, L);
}
