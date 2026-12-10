// ============================================================================
// [MÔN 1: FRONT-END IN4529 Chương 4] App.jsx — Trái Tim Kết Nối Toàn Bộ Game
// - Bắt buộc xoay ngang trên điện thoại (Portrait Lock).
// - Màn hình Đăng ký/Đăng nhập Pixel -> Nông Trại 2.5D Zoom (WASD, 16 ô đất,
//   Popup học từ vựng mềm mại khi trồng/thu hoạch/bắt sâu) -> Chợ Quê -> Cổng Hang 10 Màn!
// ============================================================================
import React, { useEffect, useRef, useState } from 'react';
import { CROPS, ROLES, MONSTER_DEFS, heroSpritePath, getInventoryItemMeta } from './data/gameCatalog';
import vocab100 from './data/vocab_100.json';
import { wordFarmApi } from './services/wordFarmApi';
import {
  MAP_COLS, MAP_ROWS, DEFAULT_SPAWN, INTERACT_ZONES, renderFarmCanvas, getAimTile,
  tileToPlotIndex, plotIndexToCenter, screenToFarmWorld, isFarmBlocked,
  isNearWaterSource, isClickOnWaterSource
} from './game/farmCanvasEngine';
import {
  createInitialWorldEnv, advanceWorldEnv, formatGameClock,
  getDayPhase, getWeatherMeta, jumpToNextTimePhase, rollNextWeather
} from './game/worldTimeWeather';
import {
  MAGIC_COLS, MAGIC_ROWS, MAGIC_SPAWN, MAGIC_RETURN_FARM,
  isMagicBlocked, findNearMagicZone, renderMagicSanctumCanvas
} from './game/magicSanctumScene';
import {
  HOUSE_COLS, HOUSE_ROWS, HOUSE_SPAWN, HOUSE_EXIT_FARM,
  isHouseBlocked, isNearHouseExit, renderHouseInteriorCanvas
} from './game/houseInteriorScene';
import { soundFx } from './game/soundFx';
import AuthPixelModal from './components/AuthPixelModal';
import BookCodexModal, { PixelBookIcon } from './components/BookCodexModal';
import ShopPixelModal from './components/ShopPixelModal';
import ChestStorageModal from './components/ChestStorageModal';
import LoadoutStageModal from './components/LoadoutStageModal';
import BattleStageView from './components/BattleStageView';
import DevAdminPanel from './components/DevAdminPanel';
import PixelFxSprite from './components/PixelFxSprite';

export default function App() {
  const [snapshot, setSnapshot] = useState(null);
  const [booting, setBooting] = useState(true);
  const [hotbarIdx, setHotbarIdx] = useState(0); // 0..7 (phím 1..8 — thanh đồ 8 ô trên người!)
  const [activeModal, setActiveModal] = useState(null); // null | 'book' | 'shop' | 'chest' | 'cave'
  const [battleConfig, setBattleConfig] = useState(null); // null | { stageNumber, loadoutCrops, activeBagCodes }
  const [farmVocabCard, setFarmVocabCard] = useState(null); // Khung học từ vựng mềm mại sau trồng/thu hoạch/bắt sâu!
  const [pestQuiz, setPestQuiz] = useState(null); // { plotIndex, wordObj, options: [w1..w4], wrongIds: [], fromBattleReview }
  const [toast, setToast] = useState('');
  const [devAdminOpen, setDevAdminOpen] = useState(false);
  const [sceneTransition, setSceneTransition] = useState(null); // null | { kind: 'enter'|'exit', title, subtitle, fxImg, fxJson, color, key }
  const transitionLockRef = useRef(false);
  const battleControllerRef = useRef(null);
  const isDevAdminAccount = (snapshot?.username || '').toLowerCase() === 'thaihiep';

  const [inMagicZone, setInMagicZone] = useState(false);
  const inMagicZoneRef = useRef(false);
  useEffect(() => { inMagicZoneRef.current = inMagicZone; }, [inMagicZone]);
  const [inHouse, setInHouse] = useState(false);
  const inHouseRef = useRef(false);
  useEffect(() => { inHouseRef.current = inHouse; }, [inHouse]);
  const [sceneFade, setSceneFade] = useState(0);
  const sceneBusyRef = useRef(false);

  // Chuyển cảnh nhẹ nhàng (fade-in/fade-out êm mắt) giữa Nông Trại ↔ Nhà Chính ↔ Đền Cổ Gacha
  const transitionZone = (applyFn) => {
    if (sceneBusyRef.current) return;
    sceneBusyRef.current = true;
    setSceneFade(1);
    setTimeout(() => {
      applyFn();
      setSceneFade(0);
      setTimeout(() => { sceneBusyRef.current = false; }, 210);
    }, 190);
  };
  const [hotbarAtTop, setHotbarAtTop] = useState(false);
  const hotbarAtTopRef = useRef(false);

  // Trạng thái nhân vật đi lại 60fps trên Bản Đồ 3 Khu Vực (xuất phát ngay sân trước Nhà Chính!)
  const playerRef = useRef({ x: DEFAULT_SPAWN.x, y: DEFAULT_SPAWN.y, facing: 'south', moving: false });
  const worldEnvRef = useRef(createInitialWorldEnv());
  const [hudEnv, setHudEnv] = useState(() => ({ day: 1, minutes: 8 * 60 + 30, weather: 'sunny', speed: 1, autoWeather: true }));
  const keysRef = useRef(new Set());
  const farmCanvasRef = useRef(null);
  const snapshotRef = useRef(snapshot);
  snapshotRef.current = snapshot;

  // Khôi phục phiên đăng nhập từ JWT / LocalStorage
  useEffect(() => {
    wordFarmApi.restoreSession().then(s => {
      if (s) {
        setSnapshot(s);
        const sx = s.posX >= 1 && s.posX <= MAP_COLS - 1 ? s.posX : DEFAULT_SPAWN.x;
        const sy = s.posY >= 2 && s.posY <= MAP_ROWS - 1 ? s.posY : DEFAULT_SPAWN.y;
        playerRef.current.x = isFarmBlocked(sx, sy) ? DEFAULT_SPAWN.x : sx;
        playerRef.current.y = isFarmBlocked(sx, sy) ? DEFAULT_SPAWN.y : sy;
        playerRef.current.facing = s.facing || 'south';
      }
      setBooting(false);
    });
  }, []);

  // Cập nhật đếm ngược cây chín mỗi giây trên Nông Trại
  useEffect(() => {
    if (!snapshot || battleConfig) return;
    const id = setInterval(() => {
      setSnapshot(prev => {
        if (!prev) return prev;
        const plots = prev.plots.map(pl => {
          // CHỈ chạy thời gian mọc cây khi ĐÃ TƯỚI NƯỚC (isWatered === true)!
          if (pl.state === 'Growing' && pl.isWatered && pl.remainingSeconds > 0) {
            const rem = pl.remainingSeconds - 1;
            return { ...pl, remainingSeconds: rem, state: rem <= 0 ? 'Harvestable' : 'Growing' };
          }
          return pl;
        });
        return { ...prev, plots };
      });
    }, 1000);
    return () => clearInterval(id);
  }, [Boolean(snapshot), Boolean(battleConfig)]);

  const findNearZone = () => {
    const p = playerRef.current;
    return INTERACT_ZONES.find(z => Math.hypot(p.x - z.x, p.y - z.y) <= z.r) || null;
  };

  // Tạo câu đố bắt sâu 4 đáp án — ƯU TIÊN CÁC TỪ LÀM SAI TRONG CHIẾN TRƯỜNG (NeedReview)!
  const openPestQuizForPlot = (plotIdx, snap) => {
    const reviewIds = snap.needReviewVocabIds || [];
    const reviewPool = vocab100.filter(w => reviewIds.includes(w.id));
    const fromBattleReview = reviewPool.length > 0;
    const pool = fromBattleReview ? reviewPool : vocab100;
    const targetWord = pool[Math.floor(Math.random() * pool.length)];

    // Chọn 3 đáp án nhiễu khác nhau + xáo trộn đủ 4 phương án A/B/C/D
    const distractors = vocab100
      .filter(w => w.id !== targetWord.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [targetWord, ...distractors].sort(() => Math.random() - 0.5);
    setPestQuiz({ plotIndex: plotIdx, wordObj: targetWord, options, wrongIds: [], fromBattleReview });
  };

  // Thực hiện hành động tương tác nông trại (Space / E hoặc Click trực tiếp lên ô đất / công trình!)
  const triggerFarmInteract = async (forcedPlotIdx = null) => {
    const snap = snapshotRef.current;
    if (!snap || activeModal || pestQuiz || battleConfig) return;

    // 0. Nếu đang ở trong Nhà Chính -> đứng gần cửa bấm [E] để ra ngoài (có hiệu ứng fade nhẹ)
    if (inHouseRef.current) {
      if (isNearHouseExit(playerRef.current)) {
        soundFx.keyClick();
        transitionZone(() => {
          inHouseRef.current = false;
          playerRef.current.x = HOUSE_EXIT_FARM.x;
          playerRef.current.y = HOUSE_EXIT_FARM.y;
          playerRef.current.facing = 'south';
          setInHouse(false);
        });
      }
      return;
    }

    // 0b. Nếu đang ở trong Khu Ma Thuật (tách biệt hoàn toàn bản đồ gốc)
    if (inMagicZoneRef.current) {
      const mz = findNearMagicZone(playerRef.current);
      if (!mz) return;
      soundFx.keyClick();
      if (mz.id === 'magic_exit') {
        playerRef.current.x = MAGIC_RETURN_FARM.x;
        playerRef.current.y = MAGIC_RETURN_FARM.y;
        playerRef.current.facing = 'north';
        setInMagicZone(false);
        setToast('🌿 Đã quay lại Nông Trại!');
      } else if (mz.id === 'magic_gacha') {
        setToast('✨ Cửa Hàng Ma Thuật (Gacha) đã sẵn sàng — bạn có thể gắn vòng quay Gacha vào đây!');
      }
      return;
    }

    // 1. Nếu không click trực tiếp ô đất -> kiểm tra đang đứng gần Nguồn Nước hoặc Nhà / Rương / Shop / Cổng Hang
    if (forcedPlotIdx === null) {
      const heldForWater = snap.hotbarSlots?.[hotbarIdx];
      const nearWater = isNearWaterSource(playerRef.current.x, playerRef.current.y);
      if (nearWater && wordFarmApi.refillWater && (heldForWater?.id === 'tool:water' || (snap.waterCharges ?? 8) < 8)) {
        const s = await wordFarmApi.refillWater();
        setSnapshot(s);
        soundFx.harvest();
        setToast(`💧 Đã múc đầy Bình Tưới (8/8 lượt) từ ${nearWater === 'fountain' ? 'Đài Nước giữa sân' : 'Ao Nước'}!`);
        return;
      }
      const zone = findNearZone();
      if (zone) {
        soundFx.keyClick();
        if (zone.id === 'house') {
          transitionZone(() => {
            inHouseRef.current = true;
            playerRef.current.x = HOUSE_SPAWN.x;
            playerRef.current.y = HOUSE_SPAWN.y;
            playerRef.current.facing = 'north';
            setInHouse(true);
          });
          return;
        }
        if (zone.id === 'chest') setActiveModal('chest');
        if (zone.id === 'shop')  setActiveModal('shop');
        if (zone.id === 'cave')  setActiveModal('cave');
        return;
      }
    }

    // 2. Xác định ô đất mục tiêu (từ click trực tiếp, ô đỏ trước mặt, hoặc ngay dưới chân)
    let plotIdx = forcedPlotIdx !== null ? forcedPlotIdx : -1;
    if (plotIdx < 0) {
      const aim = getAimTile(playerRef.current);
      plotIdx = tileToPlotIndex(aim.col, aim.row);
    }
    if (plotIdx < 0) plotIdx = tileToPlotIndex(Math.floor(playerRef.current.x), Math.floor(playerRef.current.y));
    if (plotIdx < 0) { setToast('Hãy đi vào khu đất trồng trong vườn (hoặc bấm trực tiếp lên ô đất) để canh tác!'); return; }

    const pl = snap.plots[plotIdx] || { plotIndex: plotIdx, state: 'Empty', cropKey: null, isWatered: false };
    const heldSlot = snap.hotbarSlots?.[hotbarIdx];
    const heldMeta = heldSlot ? getInventoryItemMeta(heldSlot.id) : null;

    // Nếu đang cầm Xẻng -> cho phép nhổ bỏ cây / dọn sạch ô đất (kể cả khi đang có sâu hoặc chín!)
    let action = '';
    let cropKey = null;
    if (heldSlot?.id === 'tool:shovel') {
      action = 'clear';
    } else if (pl.state === 'Pest') {
      openPestQuizForPlot(plotIdx, snap);
      return;
    } else if (pl.state === 'Harvestable') {
      action = 'harvest';
    } else if (!heldSlot || !heldMeta) {
      soundFx.hurt();
      setToast(`Ô số [${hotbarIdx + 1}] đang trống! Chọn Cuốc [1], Bình Tưới [2], Xẻng [3] hoặc Hạt giống.`);
      return;
    } else if (heldSlot.id === 'tool:hoe') {
      action = 'till';
    } else if (heldSlot.id === 'tool:water') {
      action = 'water';
    } else if (heldMeta.plantable) {
      action = 'plant';
      cropKey = heldMeta.cropKey;
    } else if (heldMeta.kind === 'crop') {
      soundFx.hurt();
      setToast(`${heldMeta.label} (QUẢ) dùng làm máu vào Hang hoặc bán — muốn trồng hãy mua/chọn gói HẠT ${heldMeta.label}!`);
      return;
    } else {
      soundFx.hurt();
      setToast(`${heldMeta.label} là vật phẩm chiến đấu! Hãy cất vào Rương gỗ cạnh nhà hoặc mang vào Hang.`);
      return;
    }

    try {
      const res = await wordFarmApi.interactPlot(plotIdx, action, cropKey);
      let nextSnap = res.snapshot;
      const wNow = worldEnvRef.current?.weather;
      if ((wNow === 'rain' || wNow === 'storm') && (action === 'till' || action === 'plant')) {
        const rained = wordFarmApi.waterAllPlotsByRain?.();
        if (rained) nextSnap = rained;
      }
      setSnapshot(nextSnap);
      setToast(res.message);
      soundFx.harvest();
      // Khi trồng cây hoặc thu hoạch xong -> Hiện khung học từ vựng mềm mại!
      if (res.learningWord) {
        setFarmVocabCard(res.learningWord);
      }
    } catch (err) {
      soundFx.hurt();
      setToast(err.message);
    }
  };

  // Khi trời đang mưa hoặc giông bão -> tự động làm ướt toàn bộ ô đất đã xới / đang trồng!
  useEffect(() => {
    if (!snapshot || battleConfig) return;
    if (hudEnv.weather === 'rain' || hudEnv.weather === 'storm') {
      const rained = wordFarmApi.waterAllPlotsByRain?.();
      if (rained) setSnapshot(rained);
    }
  }, [hudEnv.weather, Boolean(snapshot), Boolean(battleConfig)]);

  // Phím tắt toàn cục [F9] để bật/tắt bảng Dev Admin (CHỈ dành riêng cho tài khoản thaihiep!)
  useEffect(() => {
    if (!isDevAdminAccount) {
      setDevAdminOpen(false);
      return;
    }
    const onGlobalKey = (e) => {
      if (e.key === 'F9') {
        e.preventDefault();
        setDevAdminOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [isDevAdminAccount]);

  // Bắt phím WASD / Mũi tên / 1-7 / Space / E / B / I / M trên Nông Trại
  useEffect(() => {
    if (!snapshot || battleConfig) return;
    const down = (e) => {
      if (e.target?.closest?.('.dev-admin-drawer') || ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target?.tagName)) {
        return;
      }
      if (activeModal || pestQuiz) {
        if (e.key === 'Escape') { setActiveModal(null); setPestQuiz(null); return; }
        // Cho phép bấm phím 1–4 để chọn nhanh đáp án A–D khi bắt sâu!
        if (pestQuiz && /^[1-4]$/.test(e.key)) {
          const picked = pestQuiz.options[Number(e.key) - 1];
          if (picked) handleChoosePestOption(picked);
        }
        return;
      }
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault();
        keysRef.current.add(k);
      } else if (/^[1-8]$/.test(k)) {
        setHotbarIdx(Number(k) - 1);
        soundFx.keyClick();
      } else if (k === ' ' || k === 'e') {
        e.preventDefault();
        triggerFarmInteract();
      } else if (k === 'b') { setActiveModal('book'); soundFx.keyClick(); }
      else if (k === 'i') { setActiveModal('cave'); soundFx.keyClick(); }
      else if (k === 'm') { soundFx.enabled = !soundFx.enabled; setToast(soundFx.enabled ? 'Đã bật âm thanh 🔊' : 'Đã tắt âm thanh 🔇'); }
    };
    const up = (e) => keysRef.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, [Boolean(snapshot), Boolean(battleConfig), activeModal, pestQuiz, hotbarIdx]);

  // Vòng lặp di chuyển 8 hướng & vẽ Nông Trại 60fps + lưu tọa độ về BackEnd
  useEffect(() => {
    if (!snapshot || battleConfig) return;
    let rafId;
    let lastTs = performance.now();
    let lastSave = performance.now();
    let lastClockSync = 0;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      advanceWorldEnv(worldEnvRef.current, dt, now);
      if (now - lastClockSync > 250) {
        lastClockSync = now;
        const env = worldEnvRef.current;
        setHudEnv({ day: env.day, minutes: Math.floor(env.minutes), weather: env.weather, speed: env.speed ?? 1, autoWeather: env.autoWeather !== false });
      }
      const ks = keysRef.current;
      let dx = 0, dy = 0;
      if (ks.has('w') || ks.has('arrowup'))    dy -= 1;
      if (ks.has('s') || ks.has('arrowdown'))  dy += 1;
      if (ks.has('a') || ks.has('arrowleft'))  dx -= 1;
      if (ks.has('d') || ks.has('arrowright')) dx += 1;

      const p = playerRef.current;
      const inMagic = inMagicZoneRef.current;
      const insideHouse = inHouseRef.current;
      // Tự động đưa thanh 8 ô đồ lên trên khi nhân vật đi gần mép phía Nam (chuẩn Stardew Valley!)
      const nearSouth = !insideHouse && p.y >= (inMagic ? MAGIC_ROWS - 4.5 : MAP_ROWS - 4.5);
      if (nearSouth !== hotbarAtTopRef.current) {
        hotbarAtTopRef.current = nearSouth;
        setHotbarAtTop(nearSouth);
      }
      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        const speed = 6.2; // Tốc độ đi bộ mượt qua 3 khu vực
        if (insideHouse) {
          const nx = Math.max(1.2, Math.min(HOUSE_COLS - 1.2, p.x + (dx / len) * speed * dt));
          const ny = Math.max(2.2, Math.min(HOUSE_ROWS - 0.6, p.y + (dy / len) * speed * dt));
          if (!isHouseBlocked(nx, ny)) { p.x = nx; p.y = ny; }
          else if (!isHouseBlocked(nx, p.y)) { p.x = nx; }
          else if (!isHouseBlocked(p.x, ny)) { p.y = ny; }
        } else if (inMagic) {
          const nx = Math.max(1.5, Math.min(MAGIC_COLS - 1.5, p.x + (dx / len) * speed * dt));
          const ny = Math.max(1.0, Math.min(MAGIC_ROWS - 1.2, p.y + (dy / len) * speed * dt));
          if (!isMagicBlocked(nx, ny)) { p.x = nx; p.y = ny; }
          else if (!isMagicBlocked(nx, p.y)) { p.x = nx; }
          else if (!isMagicBlocked(p.x, ny)) { p.y = ny; }
          if (p.y <= 1.6 && p.x >= 11.0 && p.x <= 15.0 && dy < 0) {
            transitionZone(() => {
              inMagicZoneRef.current = false;
              p.x = MAGIC_RETURN_FARM.x;
              p.y = MAGIC_RETURN_FARM.y;
              if (isFarmBlocked(p.x, p.y)) { p.x = 35.0; p.y = 16.5; }
              p.facing = 'north';
              setInMagicZone(false);
            });
          }
        } else {
          const nx = Math.max(0.8, Math.min(MAP_COLS - 0.8, p.x + (dx / len) * speed * dt));
          const ny = Math.max(1.8, Math.min(MAP_ROWS - 0.7, p.y + (dy / len) * speed * dt));
          // Kiểm tra va chạm Ao nước & Vách đá (cho phép đi lên cầu tàu gỗ!)
          if (!isFarmBlocked(nx, ny)) { p.x = nx; p.y = ny; }
          else if (!isFarmBlocked(nx, p.y)) { p.x = nx; }
          else if (!isFarmBlocked(p.x, ny)) { p.y = ny; }
          // Đi thẳng xuống mép Nam dải cỏ giữa Cầu #2 và Cầu #3 (cols 32.5..37.5) -> tự động sang Khu Ma Thuật!
          if (p.y >= 22.6 && p.x >= 32.5 && p.x <= 37.5 && dy > 0) {
            transitionZone(() => {
              inMagicZoneRef.current = true;
              p.x = MAGIC_SPAWN.x;
              p.y = MAGIC_SPAWN.y;
              p.facing = 'south';
              setInMagicZone(true);
            });
          }
        }
        p.moving = true;
        if (dy < 0 && dx > 0) p.facing = 'north-east';
        else if (dy < 0 && dx < 0) p.facing = 'north-west';
        else if (dy > 0 && dx > 0) p.facing = 'south-east';
        else if (dy > 0 && dx < 0) p.facing = 'south-west';
        else if (dy < 0) p.facing = 'north';
        else if (dy > 0) p.facing = 'south';
        else if (dx > 0) p.facing = 'east';
        else if (dx < 0) p.facing = 'west';

        if (now - lastSave > 1800) {
          lastSave = now;
          wordFarmApi.savePosition(p.x, p.y, p.facing);
        }
      } else {
        p.moving = false;
      }

      const cvs = farmCanvasRef.current;
      if (cvs && snapshotRef.current) {
        const rect = cvs.getBoundingClientRect();
        if (cvs.width !== Math.floor(rect.width) || cvs.height !== Math.floor(rect.height)) {
          cvs.width = Math.max(320, Math.floor(rect.width));
          cvs.height = Math.max(200, Math.floor(rect.height));
        }
        if (inHouseRef.current) {
          renderHouseInteriorCanvas(cvs.getContext('2d'), cvs.width, cvs.height, {
            player: p,
            role: snapshotRef.current.role,
          }, now);
        } else if (inMagicZoneRef.current) {
          renderMagicSanctumCanvas(cvs.getContext('2d'), cvs.width, cvs.height, {
            player: p,
            role: snapshotRef.current.role,
            nearZone: findNearMagicZone(p),
          }, now);
        } else {
          renderFarmCanvas(cvs.getContext('2d'), cvs.width, cvs.height, {
            player: p,
            plots: snapshotRef.current.plots,
            role: snapshotRef.current.role,
            nearZone: findNearZone(),
            worldEnv: worldEnvRef.current,
          }, now);
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [Boolean(snapshot), Boolean(battleConfig)]);

  // Xử lý chọn 1 trong 4 đáp án Trắc nghiệm Bắt Sâu
  const handleChoosePestOption = async (chosenWordObj) => {
    if (!pestQuiz) return;
    if (chosenWordObj.id !== pestQuiz.wordObj.id) {
      soundFx.hurt();
      setPestQuiz(prev => prev ? { ...prev, wrongIds: [...new Set([...prev.wrongIds, chosenWordObj.id])] } : null);
      setToast(`Chưa đúng! '${chosenWordObj.word}' là ${chosenWordObj.meaningVi}. Hãy chọn lại nhé!`);
      return;
    }
    const res = await wordFarmApi.interactPlot(pestQuiz.plotIndex, 'cure_pest', null, chosenWordObj.word, pestQuiz.wordObj.id);
    setSnapshot(res.snapshot);
    setToast(res.message);
    if (res.pestSolved) {
      soundFx.harvest();
      setFarmVocabCard(res.learningWord);
      setPestQuiz(null);
    }
  };

  // Click / Tap bằng chuột trên Canvas Nông Trại — BẮT BUỘC NHÂN VẬT ĐỨNG GẦN MỚI CHO TƯƠNG TÁC!
  const handleFarmCanvasClick = (e) => {
    const cvs = farmCanvasRef.current;
    if (!cvs) return;
    const p = playerRef.current;
    const hit = screenToFarmWorld(e.clientX, e.clientY, cvs, p);

    // 1. Nếu click vào 1 trong 16 ô đất 4x4 -> CHỈ cho thao tác khi Hero đứng sát cạnh (<= 1.65 ô)!
    const clickedPlot = tileToPlotIndex(hit.col, hit.row);
    if (clickedPlot >= 0) {
      const center = plotIndexToCenter(clickedPlot);
      const dist = Math.hypot(p.x - center.x, p.y - center.y);
      if (dist > 1.65) {
        return;
      }
      triggerFarmInteract(clickedPlot);
      return;
    }

    // 2. Nếu click vào Quầy Shop / Nhà Chính / Rương Gỗ / Cổng Hang -> BẮT BUỘC Hero đang đứng sát điểm đó!
    const clickedZone = INTERACT_ZONES.find(z => {
      const dy = z.id === 'chest' ? 0.65 : 1.4;
      const rad = z.id === 'chest' ? 1.2 : 1.75;
      return Math.hypot(hit.wx - z.x, hit.wy - (z.y - dy)) <= rad;
    });
    if (clickedZone) {
      const distToZone = Math.hypot(p.x - clickedZone.x, p.y - clickedZone.y);
      if (distToZone > clickedZone.r + 0.1) {
        soundFx.hurt();
        const zoneName = clickedZone.id === 'shop' ? 'Xe Bán Vật Phẩm' : (clickedZone.id === 'house' ? 'Nhà Chính' : (clickedZone.id === 'chest' ? 'Nhà Kho' : 'Cổng Hang'));
        setToast(`Bạn đang đứng quá xa! Hãy di chuyển lại sát ${zoneName} mới tương tác được.`);
        return;
      }
      soundFx.keyClick();
      if (clickedZone.id === 'shop') setActiveModal('shop');
      if (clickedZone.id === 'house') setActiveModal('book');
      if (clickedZone.id === 'chest') setActiveModal('chest');
      if (clickedZone.id === 'cave') setActiveModal('cave');
      return;
    }

    // 3. Nếu click vào Đài Nước / Ao Nước khi đang cầm Bình Tưới -> chỉ múc nước khi CẢ chuột lẫn nhân vật đều gần nguồn nước!
    if (isClickOnWaterSource(hit.wx, hit.wy)) {
      if (!isNearWaterSource(p.x, p.y)) {
        soundFx.hurt();
        setToast('Hãy di chuyển lại gần Đài Nước / Ao Nước mới múc nước được!');
        return;
      }
      triggerFarmInteract(null);
      return;
    }
    // Click ra khoảng trống xa công trình/ô đất -> KHÔNG tự tương tác!
  };

  // Chuyển cảnh mượt 2 pha (pixelfx) khi VÀO TRẬN (Nông Trại -> Hang Động)
  const enterBattleWithTransition = (stageNum, loadoutCrops, activeBagCodes) => {
    if (transitionLockRef.current) return;
    transitionLockRef.current = true;
    const isBossStage = stageNum === 7 || stageNum === 10;
    soundFx.attack();
    setActiveModal(null);
    setPestQuiz(null);
    setSceneTransition({
      kind: 'enter',
      title: isBossStage ? `⚔️ TIẾN VÀO HANG BOSS — MÀN ${stageNum}` : `⚔️ TIẾN VÀO HANG — MÀN ${stageNum}`,
      subtitle: isBossStage ? 'Cảnh báo: Chủng loài Boss đang chờ phía trước!' : 'Chuẩn bị ghép từ & tung chiêu!',
      fxImg: isBossStage ? '/assets/Effect/Combat/Transitions/star-iris.png' : '/assets/Effect/Combat/Transitions/slash-wipe.png',
      fxJson: isBossStage ? '/assets/Effect/Combat/Transitions/star-iris.json' : '/assets/Effect/Combat/Transitions/slash-wipe.json',
      color: isBossStage ? '#fb923c' : '#fde047',
      key: Date.now(),
    });
    // Đổi sang màn Võ Đài đúng khoảnh khắc hiệu ứng khép kín (520ms)
    setTimeout(() => {
      setBattleConfig({
        stageNumber: stageNum,
        loadoutCrops: [...loadoutCrops],
        activeBagCodes: [...(activeBagCodes || [])],
        runKey: Date.now(),
      });
    }, 520);
    setTimeout(() => {
      setSceneTransition(null);
      transitionLockRef.current = false;
    }, 1280);
  };

  // Chuyển cảnh mượt 2 pha (pixelfx iris) khi RA KHỎI TRẬN (Hang Động -> Nông Trại)
  const exitBattleWithTransition = (reason = 'exit') => {
    if (transitionLockRef.current) return;
    transitionLockRef.current = true;
    if (reason === 'victory') soundFx.harvest();
    else soundFx.keyClick();
    setSceneTransition({
      kind: 'exit',
      title: reason === 'victory'
        ? '🏆 KHẢI HOÀN VỀ NÔNG TRẠI!'
        : (reason === 'defeat' ? '🏡 RÚT VỀ HỒI PHỤC...' : '🏡 TRỞ VỀ NÔNG TRẠI...'),
      subtitle: reason === 'victory'
        ? 'Thu hoạch thêm nông sản & nâng cấp đội hình!'
        : 'Trồng thêm quả máu & chuẩn bị cho lần chinh phục tiếp theo!',
      fxImg: '/assets/Effect/Combat/Transitions/iris.png',
      fxJson: '/assets/Effect/Combat/Transitions/iris.json',
      color: reason === 'victory' ? '#4ade80' : '#fde047',
      key: Date.now(),
    });
    // Trả về Nông Trại đúng khoảnh khắc vòng tròn iris khép kín (520ms)
    setTimeout(() => {
      setBattleConfig(null);
      if (reason === 'safe') setToast('[DEV] Đã thoát trận an toàn (không mất nông sản)!');
    }, 520);
    setTimeout(() => {
      setSceneTransition(null);
      transitionLockRef.current = false;
    }, 1280);
  };

  const handleDevJumpStage = (stageNum) => {
    const s = wordFarmApi.devEnsureBattleLoadout() || snapshotRef.current;
    if (!s) return;
    setSnapshot(s);
    enterBattleWithTransition(stageNum, s.loadoutCrops, s.activeBagItems || []);
  };

  const handleDevResetBattle = () => {
    setBattleConfig(prev => (prev ? { ...prev, runKey: Date.now() } : prev));
    soundFx.keyClick();
  };

  const handleDevSafeExitBattle = () => {
    exitBattleWithTransition('safe');
  };

  const handleDevRoleChange = (roleId) => {
    const s = wordFarmApi.devSetRole(roleId);
    if (s) {
      setSnapshot(s);
      setToast(`[DEV] Đã đổi chức vụ sang ${ROLES[roleId]?.nameVi || roleId}!`);
      soundFx.keyClick();
    }
  };

  const handleDevFarmAction = (action, payload) => {
    let s = null;
    let msg = '';
    if (action === 'addGold') { s = wordFarmApi.devAddGold(payload); msg = `[DEV] +${payload}G!`; }
    else if (action === 'setGold') { s = wordFarmApi.devSetGold(payload); msg = `[DEV] Đặt vàng = ${payload}G!`; }
    else if (action === 'unlockAll') { s = wordFarmApi.devUnlockAll(); msg = `[DEV] Đã mở khóa 25/25 Màn, ${Object.keys(ROLES).length} Role & ${Object.keys(MONSTER_DEFS).length} Quái!`; }
    else if (action === 'refillInventory') { s = wordFarmApi.devRefillFullInventory(); msg = '[DEV] Đã bơm full Kho, Hotbar & Túi Hang!'; }
    else if (action === 'instantGrow') { s = wordFarmApi.devInstantGrowAll(); msg = '[DEV] Toàn bộ cây đã chín sẵn sàng thu hoạch!'; }
    else if (action === 'spawnPest') { s = wordFarmApi.devSpawnPest(); msg = '[DEV] Đã tạo sâu bệnh trên 1 ô đất để test Quiz!'; }
    else if (action === 'resetPlots') { s = wordFarmApi.devResetFarmPlots(); msg = '[DEV] Đã dọn trống 16 ô đất!'; }
    else if (action === 'resetTestFull') {
      s = wordFarmApi.devResetAccount('thaihiep');
      setBattleConfig(null);
      setActiveModal(null);
      msg = '[DEV] Đã Reset tài khoản thaihiep về trạng thái Full Đồ!';
    } else if (action === 'resetNewbie') {
      s = wordFarmApi.devResetAccount('newbie');
      setBattleConfig(null);
      setActiveModal(null);
      msg = '[DEV] Đã Reset tài khoản về Tân Thủ (Lv.1)!';
    }
    if (s) {
      setSnapshot(s);
      setToast(msg);
      soundFx.harvest();
    }
  };

  if (booting) return <div className="game-viewport" style={{ alignItems: 'center', justifyContent: 'center', color: '#f6dfba' }}>Đang tải Word Farm Pixel 2D...</div>;

  return (
    <div className="game-viewport">
      {/* LỚP PHỦ BẮT BUỘC XOAY NGANG KHI MỞ TRÊN ĐIỆN THOẠI CẦM DỌC */}
      <div className="rotate-landscape-overlay">
        <div className="rotate-icon">📱</div>
        <h2 style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '1.1rem', color: '#ffd54f' }}>XOAY NGANG ĐIỆN THOẠI ĐỂ CHƠI!</h2>
        <p style={{ fontSize: '1.15rem', maxWidth: '24rem' }}>Word Farm Pixel 2D được tối ưu toàn màn hình ngang chuẩn Stardew Valley, không thanh cuộn.</p>
      </div>

      {/* MÀN HÌNH ĐĂNG NHẬP / ĐĂNG KÝ 100% PIXEL */}
      {!snapshot && <AuthPixelModal onSuccess={(s) => setSnapshot(s)} />}

      {/* MÀN HÌNH SÂN KHẤU CHIẾN ĐẤU 10 MÀN MULTI-WAVE */}
      {snapshot && battleConfig && (
        <BattleStageView
          key={battleConfig.runKey || battleConfig.stageNumber}
          snapshot={snapshot}
          stageNumber={battleConfig.stageNumber}
          loadoutCrops={battleConfig.loadoutCrops}
          activeBagCodes={battleConfig.activeBagCodes}
          devControllerRef={isDevAdminAccount ? battleControllerRef : null}
          onMarkSeen={(code) => {
            wordFarmApi.markMonsterSeen(code);
            setSnapshot(prev => ({ ...prev, seenMonsters: [...new Set([...prev.seenMonsters, code])] }));
          }}
          onMarkEffectsSeen={(keys) => {
            wordFarmApi.markEffectsSeen(keys);
            setSnapshot(prev => (prev ? { ...prev, seenEffects: [...new Set([...(prev.seenEffects || []), ...keys])] } : prev));
          }}
          onConsumeItem={async (code) => {
            const s = await wordFarmApi.consumeCombatItem(code);
            setSnapshot(s);
          }}
          onCompleteBattle={async (payload) => {
            const s = await wordFarmApi.completeBattle(payload);
            setSnapshot(s);
          }}
          onRetreat={(reason) => exitBattleWithTransition(reason || 'exit')}
        />
      )}

      {/* MÀN HÌNH NÔNG TRẠI 2.5D ZOOM STARDEW */}
      {snapshot && !battleConfig && (
        <>
          <canvas ref={farmCanvasRef} onClick={handleFarmCanvasClick} style={{ width: '100%', height: '100%', display: 'block' }} />

          {/* ĐỒNG HỒ NGÀY/ĐÊM, THỜI TIẾT & TIỀN GÓC TRÊN-PHẢI (THIẾT KẾ GỌN CHUẨN STARDEW VALLEY) */}
          {(() => {
            const phase = getDayPhase(hudEnv.minutes);
            const wMeta = getWeatherMeta(hudEnv.weather);
            return (
              <div
                className="pixel-panel"
                style={{
                  position: 'absolute',
                  top: '0.75rem',
                  right: '0.85rem',
                  padding: '0.42rem 0.72rem',
                  zIndex: 24,
                  minWidth: '10.6rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.22rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-pixel-title)', fontSize: '0.74rem', gap: '0.45rem' }}>
                  <span>{phase.icon} NGÀY {hudEnv.day}</span>
                  <strong>
                    {formatGameClock(hudEnv.minutes)}
                    {hudEnv.speed === 0 ? ' ⏸️' : (hudEnv.speed > 1 ? ` ⏩x${hudEnv.speed}` : '')}
                  </strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                  <span>{phase.label}</span>
                  <span>{wMeta.icon} {wMeta.name}</span>
                </div>
                <div style={{ borderTop: '2px solid rgba(110, 68, 32, 0.35)', paddingTop: '0.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-pixel-title)', fontSize: '0.78rem', color: '#9a5b08' }}>
                  <span>💰 VÀNG</span>
                  <strong>{(snapshot.gold ?? 0).toLocaleString()}G</strong>
                </div>
              </div>
            );
          })()}

          {/* LỚP PHỦ CHUYỂN CẢNH FADE NHẸ ÊM MẮT GIỮA CÁC KHU VỰC */}
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: '#100c0a',
              pointerEvents: 'none',
              opacity: sceneFade,
              transition: 'opacity 180ms ease-in-out',
              zIndex: 90,
            }}
          />

          {/* CUỐN SÁCH BÁCH KHOA GÓC DƯỚI-PHẢI NÔNG TRẠI (ĐỒNG BỘ 100% VỚI SÁCH TRONG TRẬN ĐẤU!) */}
          <button
            type="button"
            className="battle-book-btn farm-book-btn"
            onClick={() => { soundFx.keyClick(); setActiveModal('book'); }}
            title="Mở Sách Bách Khoa (Quái vật, Hiệu ứng & Nguồn gây ra, Vật phẩm, Chức vụ, Từ vựng) [Phím B]"
          >
            <PixelBookIcon size="2.15rem" />
            <span>SÁCH [B]</span>
          </button>

          {/* KHUNG HỌC TỪ VỰNG MỀM MẠI KHI TRỒNG CÂY / THU HOẠCH / BẮT SÂU */}
          {farmVocabCard && (
            <div className="pixel-panel farm-vocab-toast">
              <div>
                <div style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.82rem', color: '#1f7a38' }}>
                  🌱 HỌC NHANH TỪ MỚI: {farmVocabCard.word} ({farmVocabCard.meaningVi})
                </div>
                <div style={{ fontSize: '0.98rem' }}>{farmVocabCard.clueVi}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexShrink: 0 }}>
                <button className="px-btn px-btn--blue px-btn--sm" onClick={() => soundFx.speakEnglish(farmVocabCard.word)}>🔊 NGHE</button>
                <button className="px-btn px-btn--sm" onClick={() => setFarmVocabCard(null)}>OK</button>
              </div>
            </div>
          )}

          {/* THANH HOTBAR 8 Ô TRÊN NGƯỜI (TỰ ĐỘNG NHẢY LÊN TRÊN KHI ĐI SÁT MÉP NAM CHUẨN STARDEW VALLEY!) */}
          <div
            className="farm-hotbar-wrap"
            style={hotbarAtTop ? { top: '0.65rem', bottom: 'auto', flexDirection: 'column-reverse' } : undefined}
          >
            {(() => {
              const cur = snapshot.hotbarSlots?.[hotbarIdx];
              const cm = cur ? getInventoryItemMeta(cur.id) : null;
              return (
                <div className="hotbar-caption">
                  {cm
                    ? `[${hotbarIdx + 1}] ${cm.label} — ${
                        cm.kind === 'tool'
                          ? (cm.id === 'tool:hoe' ? 'Xới đất trồng' : cm.id === 'tool:shovel' ? 'Nhổ bỏ cây & dọn sạch ô đất' : 'Tưới cây để bắt đầu mọc')
                          : cm.kind === 'seed'
                            ? 'HẠT GIỐNG (Dùng để gieo trồng)'
                            : cm.kind === 'crop'
                              ? (cm.plantable ? `Vừa trồng vừa đem vào Hang (${cm.hp} HP)` : `QUẢ thu hoạch — Đem vào Hang (${cm.hp} HP) hoặc bán`)
                              : 'Vật phẩm chiến đấu (Cất vào Rương hoặc mang vào Hang)'
                      }`
                    : `[${hotbarIdx + 1}] Ô trống — Mua thêm ở Shop hoặc lấy đồ từ Rương cạnh nhà`}
                </div>
              );
            })()}
            <div className="pixel-panel farm-hotbar">
              {(snapshot.hotbarSlots || Array(8).fill(null)).map((slot, idx) => {
                const meta = slot ? getInventoryItemMeta(slot.id) : null;
                return (
                  <button
                    key={idx}
                    className={`hotbar-slot ${hotbarIdx === idx ? 'active' : ''}`}
                    onClick={() => { setHotbarIdx(idx); soundFx.keyClick(); }}
                    title={meta ? `${meta.label} (${meta.shortTag})` : `Ô trống #${idx + 1}`}
                  >
                    <span className="hotbar-key">{idx + 1}</span>
                    {meta && (
                      <>
                        {idx >= 2 && <span className={`slot-mini-tag slot-mini-tag--${meta.kind}`}>{meta.shortTag}</span>}
                        <img src={meta.icon} alt={meta.label} style={{ width: '2rem', height: '2rem' }} />
                        {idx >= 2 && <span className="hotbar-qty">{slot.qty}</span>}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* POPUP BẮT SÂU BỆNH 4 ĐÁP ÁN PIXEL RPG + HIỆU ỨNG PIXELFX */}
          {pestQuiz && (
            <div className="modal-backdrop">
              <div className="pixel-panel rpg-modal-shell is-danger" style={{ width: 'min(36rem, 94vw)', padding: '0.9rem 1.15rem 1.05rem' }}>
                <div className="rpg-modal-banner is-danger" style={{ marginBottom: '0.65rem' }}>
                  <div className="rpg-modal-banner-left">
                    <PixelFxSprite
                      imgSrc="/assets/Effect/Combat/Victory/heart-lost.png"
                      jsonSrc="/assets/Effect/Combat/Victory/heart-lost.json"
                      width="2.4rem"
                      height="2.2rem"
                      fps={20}
                      loop={true}
                    />
                    <div>
                      <h3 className="rpg-modal-title" style={{ fontSize: '0.84rem' }}>SÂU BỆNH TẤN CÔNG Ô ĐẤT!</h3>
                      <div className="rpg-modal-sub">Chọn đúng từ tiếng Anh để bắt sạch sâu</div>
                    </div>
                  </div>
                  <span className={`tier-badge ${pestQuiz.fromBattleReview ? 'tier-SPlus' : 'tier-B'}`}>
                    {pestQuiz.fromBattleReview ? 'ÔN TỪ SAI CHIẾN TRƯỜNG' : 'ÔN TỪ VỰNG'}
                  </span>
                </div>

                <div style={{ background: '#fff4d6', border: '0.16rem solid #8b552b', padding: '0.65rem 0.8rem', fontSize: '1.12rem', lineHeight: 1.35 }}>
                  <div><strong>Nghĩa tiếng Việt:</strong> <span style={{ color: '#1b7333', fontWeight: 700 }}>{pestQuiz.wordObj.meaningVi}</span></div>
                  <div style={{ color: '#5c3c20', marginTop: '0.2rem' }}><strong>Gợi ý:</strong> {pestQuiz.wordObj.clueVi}</div>
                </div>

                <div className="pest-options-grid">
                  {pestQuiz.options.map((opt, idx) => {
                    const isWrong = pestQuiz.wrongIds.includes(opt.id);
                    const letter = ['A', 'B', 'C', 'D'][idx];
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isWrong}
                        onClick={() => handleChoosePestOption(opt)}
                        className={`pest-choice-btn ${isWrong ? 'wrong' : ''}`}
                      >
                        <span className="pest-choice-key">{letter}</span>
                        <span>{opt.word}</span>
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.65rem', fontSize: '0.94rem', color: 'var(--ink-soft)' }}>
                  <span>Bấm chọn đáp án đúng (hoặc nhấn phím <strong>1–4</strong>) để bắt sạch sâu!</span>
                  <button type="button" className="px-btn px-btn--wood px-btn--sm" onClick={() => setPestQuiz(null)}>ĐỂ SAU</button>
                </div>
              </div>
            </div>
          )}

          {/* CÁC MODAL PIXEL: SỔ CUỐN SÁCH, CHỢ QUÊ, CỔNG HANG 10 MÀN */}
          {activeModal === 'book' && (
            <BookCodexModal
              snapshot={snapshot}
              initialTab="monsters"
              onClose={() => setActiveModal(null)}
              onRoleChange={async (role) => setSnapshot(await wordFarmApi.changeRole(role))}
              onLogout={() => { wordFarmApi.logout(); setSnapshot(null); setActiveModal(null); }}
            />
          )}
          {activeModal === 'shop' && (
            <ShopPixelModal
              snapshot={snapshot}
              onClose={() => setActiveModal(null)}
              onBuySeed={async (k, q) => setSnapshot(await wordFarmApi.buySeed(k, q))}
              onBuyItem={async (k, q) => setSnapshot(await wordFarmApi.buyCombatItem(k, q))}
              onUnlockRole={async (roleId) => setSnapshot(await wordFarmApi.unlockRole(roleId))}
              onSellProduce={async (k, q) => setSnapshot(await wordFarmApi.sellProduce(k, q))}
            />
          )}
          {activeModal === 'chest' && (
            <ChestStorageModal
              snapshot={snapshot}
              onClose={() => setActiveModal(null)}
              onMoveToChest={async (slotIdx, qty) => setSnapshot(await wordFarmApi.moveHotbarToChest(slotIdx, qty))}
              onMoveToHotbar={async (chestIdx, qty, targetSlotIdx) => setSnapshot(await wordFarmApi.moveChestToHotbar(chestIdx, qty, targetSlotIdx))}
              onQuickTransferAll={async (fromSource, itemId) => {
                const res = await wordFarmApi.quickTransferAllStacks(fromSource, itemId);
                setSnapshot(res.snapshot);
                return res.moved;
              }}
              onSwapHotbar={async (fromIdx, toIdx, qty) => setSnapshot(await wordFarmApi.swapHotbarSlots(fromIdx, toIdx, qty))}
              onMoveFruitToHp={async (src, srcIdx, cropKey, hpIdx) => setSnapshot(await wordFarmApi.moveFruitToHpSlot(src, srcIdx, cropKey, hpIdx))}
              onRemoveFruitFromHp={async (hpIdx, dest, destSlotIdx) => setSnapshot(await wordFarmApi.removeFruitFromHpSlot(hpIdx, dest, destSlotIdx))}
              onMoveItemToBag={async (src, srcIdx, itemCode, qty, bagIdx) => setSnapshot(await wordFarmApi.moveCombatItemToBagSlot(src, srcIdx, itemCode, qty, bagIdx))}
              onRemoveItemFromBag={async (bagIdx, qty, dest, destSlotIdx) => setSnapshot(await wordFarmApi.removeCombatItemFromBagSlot(bagIdx, qty, dest, destSlotIdx))}
            />
          )}
          {activeModal === 'cave' && (
            <LoadoutStageModal
              snapshot={snapshot}
              onClose={() => setActiveModal(null)}
              onRoleChange={async (role) => setSnapshot(await wordFarmApi.changeRole(role))}
              onMoveFruitToHp={async (src, srcIdx, cropKey, hpIdx) => setSnapshot(await wordFarmApi.moveFruitToHpSlot(src, srcIdx, cropKey, hpIdx))}
              onRemoveFruitFromHp={async (hpIdx, dest, destSlotIdx) => setSnapshot(await wordFarmApi.removeFruitFromHpSlot(hpIdx, dest, destSlotIdx))}
              onMoveItemToBag={async (src, srcIdx, itemCode, qty, bagIdx) => setSnapshot(await wordFarmApi.moveCombatItemToBagSlot(src, srcIdx, itemCode, qty, bagIdx))}
              onRemoveItemFromBag={async (bagIdx, qty, dest, destSlotIdx) => setSnapshot(await wordFarmApi.removeCombatItemFromBagSlot(bagIdx, qty, dest, destSlotIdx))}
              onValidateStart={async () => {
                const s = await wordFarmApi.validateReadyForBattle();
                setSnapshot(s);
                return s;
              }}
              onEnterStage={(stageNumber, loadoutCrops, activeBagCodes) => {
                enterBattleWithTransition(stageNumber, loadoutCrops, activeBagCodes);
              }}
            />
          )}
        </>
      )}

      {/* LỚP PHỦ CHUYỂN CẢNH 2 PHA MƯỢT MÀ GIỮA NÔNG TRẠI ↔ HANG ĐỘNG (PIXELFX + ITCH.IO!) */}
      {sceneTransition && (
        <div key={sceneTransition.key} className={`scene-transition-overlay is-${sceneTransition.kind}`}>
          <PixelFxSprite
            imgSrc={sceneTransition.fxImg}
            jsonSrc={sceneTransition.fxJson}
            width="100%"
            height="100%"
            fps={38}
            loop={false}
            className="battle-cinematic-bg"
          />
          <div className="scene-transition-card" style={{ borderColor: sceneTransition.color }}>
            <PixelFxSprite
              imgSrc="/assets/Effect/Combat/Itch/itch-fire-burst.png"
              jsonSrc="/assets/Effect/Combat/Itch/itch-fire-burst.json"
              width="3rem"
              height="3rem"
              fps={14}
              loop={true}
            />
            <div>
              <div className="scene-transition-title" style={{ color: sceneTransition.color }}>
                {sceneTransition.title}
              </div>
              <div className="scene-transition-sub">{sceneTransition.subtitle}</div>
            </div>
            <PixelFxSprite
              imgSrc="/assets/Effect/Combat/Itch/itch-fire-burst.png"
              jsonSrc="/assets/Effect/Combat/Itch/itch-fire-burst.json"
              width="3rem"
              height="3rem"
              fps={14}
              loop={true}
            />
          </div>
        </div>
      )}

      {/* BẢNG CÔNG CỤ DEV ADMIN ĐIỀU KHIỂN TRẬN ĐẤU & RESET [F9] — CHỈ DÀNH CHO TÀI KHOẢN thaihiep */}
      {isDevAdminAccount && (
        <DevAdminPanel
          open={devAdminOpen}
          onToggle={() => setDevAdminOpen(o => !o)}
          snapshot={snapshot}
          inBattle={Boolean(battleConfig)}
          battleStageNumber={battleConfig?.stageNumber}
          battleControllerRef={battleControllerRef}
          onResetBattle={handleDevResetBattle}
          onJumpStage={handleDevJumpStage}
          onSafeExitBattle={handleDevSafeExitBattle}
          onDevRoleChange={handleDevRoleChange}
          onDevFarmAction={handleDevFarmAction}
          worldEnv={hudEnv}
          onDevWorldEnv={(action, val) => {
            const env = worldEnvRef.current;
            if (action === 'setSpeed') {
              env.speed = Number(val);
              env.paused = env.speed === 0;
            } else if (action === 'setTime') {
              env.minutes = Number(val);
            } else if (action === 'nextPhase') {
              jumpToNextTimePhase(env);
            } else if (action === 'addDay') {
              env.day += 1;
              env.minutes = 6 * 60 + 15;
              env.weather = rollNextWeather(env.weather);
            } else if (action === 'setWeather') {
              env.weather = val;
              env.nextWeatherInMin = 240 + Math.floor(Math.random() * 180);
              env.lightningAlpha = val === 'storm' ? 0.65 : 0;
            } else if (action === 'randomWeather') {
              env.weather = rollNextWeather(env.weather);
              env.nextWeatherInMin = 210 + Math.floor(Math.random() * 210);
              env.lightningAlpha = env.weather === 'storm' ? 0.65 : 0;
            } else if (action === 'toggleAutoWeather') {
              env.autoWeather = env.autoWeather === false ? true : false;
            }
            setHudEnv({ day: env.day, minutes: Math.floor(env.minutes), weather: env.weather, speed: env.speed ?? 1, autoWeather: env.autoWeather !== false });
          }}
        />
      )}
    </div>
  );
}
