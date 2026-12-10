// ============================================================================
// worldTimeWeather.js — Hệ thống Thời Gian, Chu Kỳ Ngày/Đêm & Thời Tiết
// (Stardew-style: Bình minh -> Ban ngày -> Hoàng hôn -> Đêm sao + Nắng/Mây/Mưa/Bão)
// ============================================================================

export const WEATHERS = [
  { id: 'sunny',  name: 'Nắng Đẹp', icon: '☀️', color: '#fde047' },
  { id: 'cloudy', name: 'Có Mây',   icon: '⛅', color: '#cbd5e1' },
  { id: 'rain',   name: 'Mưa Rào',  icon: '🌧️', color: '#7dd3fc' },
  { id: 'storm',  name: 'Giông Bão', icon: '⛈️', color: '#a5b4fc' },
];

export const GAME_MINUTES_PER_REAL_SEC = 4.0; // 1 ngày 24h game = 6 phút ngoài đời (mượt & dễ quan sát!)

export function createInitialWorldEnv() {
  return {
    day: 1,
    minutes: 8 * 60 + 30, // Bắt đầu lúc 08:30 sáng
    weather: 'sunny',     // 'sunny' | 'cloudy' | 'rain' | 'storm'
    autoWeather: true,    // Tự động đổi thời tiết ngẫu nhiên trong ngày theo xác suất tự nhiên
    nextWeatherInMin: 210 + Math.floor(Math.random() * 180), // 3.5h - 6.5h trong game
    speed: 1,             // 0 = tạm dừng, 1 = bình thường, 5 / 20 / 60 = tua nhanh
    paused: false,
    lightningAlpha: 0,
    lightningStartMs: -99999,
    lightningWorldX: 1100,
    lightningWorldY: 520,
    nextLightningAt: 4500,
  };
}

/** Chuyển trạng thái thời tiết ngẫu nhiên theo xác suất tự nhiên (Markov: Nắng -> Mây -> Mưa -> Bão -> Tan mưa) */
export function rollNextWeather(current) {
  const table = {
    sunny:  [['cloudy', 0.45], ['sunny', 0.30], ['rain', 0.18], ['storm', 0.07]],
    cloudy: [['rain',   0.38], ['sunny', 0.34], ['cloudy', 0.16], ['storm', 0.12]],
    rain:   [['cloudy', 0.36], ['storm', 0.28], ['rain', 0.22], ['sunny', 0.14]],
    storm:  [['rain',   0.52], ['cloudy', 0.32], ['sunny', 0.10], ['storm', 0.06]],
  };
  const choices = table[current] || table.sunny;
  let r = Math.random();
  for (const [id, prob] of choices) {
    r -= prob;
    if (r <= 0) return id;
  }
  return choices[0][0];
}

export function advanceWorldEnv(env, dtSec, nowMs) {
  const spd = env.paused ? 0 : (env.speed ?? 1);
  if (spd > 0) {
    const deltaMin = dtSec * GAME_MINUTES_PER_REAL_SEC * spd;
    env.minutes += deltaMin;
    while (env.minutes >= 1440) {
      env.minutes -= 1440;
      env.day += 1;
    }
    // Tự động đổi thời tiết ngẫu nhiên định kỳ trong ngày (mỗi 3.5 - 6.5 giờ trong game)
    if (env.autoWeather !== false) {
      env.nextWeatherInMin = (env.nextWeatherInMin ?? 240) - deltaMin;
      if (env.nextWeatherInMin <= 0) {
        env.weather = rollNextWeather(env.weather);
        env.nextWeatherInMin = 210 + Math.floor(Math.random() * 210);
        if (env.weather === 'storm') env.lightningAlpha = 0.55;
      }
    }
  }
  // Hiệu ứng chớp sét tại tọa độ cố định trên thế giới (không bám theo màn hình người chơi!)
  if (env.weather === 'storm') {
    if (env.lightningAlpha > 0) {
      env.lightningAlpha = Math.max(0, env.lightningAlpha - dtSec * 3.8);
    } else if (nowMs >= env.nextLightningAt) {
      env.lightningAlpha = 0.55;
      env.lightningStartMs = nowMs;
      env.lightningWorldX = 180 + Math.random() * 1940;
      env.lightningWorldY = 220 + Math.random() * 760;
      env.nextLightningAt = nowMs + 4800 + Math.random() * 6200;
    }
  } else {
    env.lightningAlpha = 0;
  }
}

export function getWeatherMeta(weatherId) {
  return WEATHERS.find(w => w.id === weatherId) || WEATHERS[0];
}

export function formatGameClock(minutes) {
  const total = Math.floor(minutes) % 1440;
  const hh = Math.floor(total / 60);
  const mm = Math.floor(total % 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function getDayPhase(minutes) {
  const h = (minutes % 1440) / 60;
  if (h >= 5.0 && h < 7.5)   return { id: 'dawn',     label: 'Bình Minh', icon: '🌅' };
  if (h >= 7.5 && h < 16.5)  return { id: 'day',      label: 'Ban Ngày',  icon: '☀️' };
  if (h >= 16.5 && h < 19.0) return { id: 'sunset',   label: 'Hoàng Hôn', icon: '🌇' };
  if (h >= 19.0 && h < 20.5) return { id: 'twilight', label: 'Chạng Vạng', icon: '🌆' };
  return { id: 'night', label: 'Ban Đêm', icon: '🌙' };
}

/** Chuyển nhanh sang mốc thời gian kế tiếp (Sáng -> Trưa -> Hoàng Hôn -> Đêm -> Bình Minh) */
export function jumpToNextTimePhase(env) {
  const h = (env.minutes % 1440) / 60;
  if (h < 6.0)       env.minutes = 6 * 60 + 15;  // Bình minh
  else if (h < 12.0) env.minutes = 12 * 60;      // Trưa nắng
  else if (h < 17.5) env.minutes = 17 * 60 + 30; // Hoàng hôn vàng
  else if (h < 21.0) env.minutes = 21 * 60 + 30; // Đêm sao + đèn lồng + đom đóm
  else {
    env.day += 1;
    env.minutes = 6 * 60 + 15; // Sáng ngày hôm sau
  }
}

export function cycleWeather(env) {
  const idx = WEATHERS.findIndex(w => w.id === env.weather);
  env.weather = WEATHERS[(idx + 1) % WEATHERS.length].id;
  env.lightningAlpha = env.weather === 'storm' ? 0.6 : 0;
}

function lerp(a, b, t) { return a + (b - a) * t; }

/**
 * Tính màu phủ ánh sáng (r, g, b, alpha) và mức độ sáng đèn ban đêm (nightFactor 0..1)
 * dựa theo giờ trong ngày + thời tiết (mượt liên tục, không giật cục!).
 */
export function getAmbientLighting(minutes, weather) {
  const h = (minutes % 1440) / 60;

  // Các mốc keyframe ánh sáng [giờ, R, G, B, Alpha, nightFactor]
  const keys = [
    [0.0,  10,  16,  46, 0.56, 1.0],
    [4.5,  14,  20,  54, 0.52, 0.95],
    [6.0,  245, 148, 92, 0.22, 0.35], // Bình minh ấm
    [7.5,  255, 240, 200, 0.02, 0.0], // Sáng rõ
    [15.5, 255, 245, 220, 0.00, 0.0], // Trưa-chiều
    [17.6, 238, 114, 48, 0.28, 0.30], // Hoàng hôn rực
    [19.4, 34,  40,  94, 0.44, 0.78], // Chạng vạng
    [21.0, 10,  16,  46, 0.56, 1.0],  // Ban đêm sâu
    [24.0, 10,  16,  46, 0.56, 1.0],
  ];

  let k0 = keys[0], k1 = keys[keys.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (h >= keys[i][0] && h <= keys[i + 1][0]) {
      k0 = keys[i];
      k1 = keys[i + 1];
      break;
    }
  }
  const span = Math.max(0.001, k1[0] - k0[0]);
  const t = Math.max(0, Math.min(1, (h - k0[0]) / span));

  let r = lerp(k0[1], k1[1], t);
  let g = lerp(k0[2], k1[2], t);
  let b = lerp(k0[3], k1[3], t);
  let a = lerp(k0[4], k1[4], t);
  let nightFactor = lerp(k0[5], k1[5], t);

  // Thời tiết Mây / Mưa / Bão làm bầu trời hơi âm u xanh xám
  if (weather === 'cloudy') {
    r = lerp(r, 40, 0.25); g = lerp(g, 52, 0.25); b = lerp(b, 72, 0.25);
    a = Math.min(0.68, a + 0.08);
  } else if (weather === 'rain') {
    r = lerp(r, 24, 0.45); g = lerp(g, 48, 0.45); b = lerp(b, 82, 0.45);
    a = Math.min(0.72, a + 0.16);
    nightFactor = Math.max(nightFactor, 0.35);
  } else if (weather === 'storm') {
    r = lerp(r, 14, 0.55); g = lerp(g, 24, 0.55); b = lerp(b, 56, 0.55);
    a = Math.min(0.78, a + 0.24);
    nightFactor = Math.max(nightFactor, 0.55);
  }

  return { r: Math.round(r), g: Math.round(g), b: Math.round(b), a, nightFactor };
}
