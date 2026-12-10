// ============================================================================
// [MÔN 1: FRONT-END IN4529] Danh Mục Chuẩn Game Pixel2DST (Đồng bộ 100% với OOP C#)
// Gồm: 5 Nông sản Máu, 5 Role cân bằng, 24 Vật phẩm Tier D->SS (Tiếng Anh),
// 12 Chủng tộc Quái + Biến thể màu + Boss Rồng Đá, 10 Màn Multi-Wave & Từ điển Hiệu Ứng!
// ============================================================================

// 5 Nông sản chuẩn: ĐỒNG BỘ 100% CẢ 5 LOẠI đều có Gói Hạt Giống (seed_*.png) riêng để trồng,
// thu hoạch ra Quả/Củ (icon) riêng để mang vào Hang làm máu HP hoặc bán!
export const CROPS = [
  {
    key: 'carrot', nameEn: 'Carrot', nameVi: 'Cà Rốt', hp: 1, growSec: 15, seedPrice: 10, sellPrice: 12,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Free_pixel_food_16x16/Icons/vegetable_carrot.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_carrot.png',
    growth: '/assets/TemplateObject/crops/carrot/growth_basic/carrot_16x16_7frames.png',
    growthFrames: [0, 1, 2, 3, 4, 5], frameW: 16, frameH: 16,
  },
  {
    key: 'tomato', nameEn: 'Tomato', nameVi: 'Cà Chua', hp: 2, growSec: 30, seedPrice: 25, sellPrice: 30,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Free_pixel_food_16x16/Icons/vegetable_tomato.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_tomato.png',
    growth: '/assets/TemplateObject/crops/tomato/growth_basic/tomato_16x32_23frames.png',
    growthFrames: [0, 1, 3, 6, 9, 19], frameW: 16, frameH: 32,
  },
  {
    key: 'potato', nameEn: 'Potato', nameVi: 'Khoai Tây', hp: 3, growSec: 45, seedPrice: 50, sellPrice: 60,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Free_pixel_food_16x16/Icons/vegetable_potato.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_potato.png',
    growth: '/assets/TemplateObject/crops/potato/growth_basic/potato_16x32_7frames.png',
    growthFrames: [0, 1, 2, 3, 4, 5], frameW: 16, frameH: 32,
  },
  {
    key: 'watermelon', nameEn: 'Watermelon', nameVi: 'Dưa Hấu', hp: 4, growSec: 60, seedPrice: 90, sellPrice: 110,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Free_pixel_food_16x16/Icons/fruit_watermelon.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_watermelon.png',
    growth: '/assets/TemplateObject/crops/watermelon/growth_basic/watermelon_16x16_7frames.png',
    growthFrames: [0, 1, 2, 3, 4, 5], frameW: 16, frameH: 16,
  },
  {
    key: 'pumpkin', nameEn: 'Pumpkin', nameVi: 'Bí Ngô', hp: 5, growSec: 90, seedPrice: 150, sellPrice: 180,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Free_pixel_food_16x16/Icons/vegetable_pumpkin.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_pumpkin.png',
    growth: '/assets/TemplateObject/crops/pumpkin/growth_basic/pumpkin_16x16_7frames.png',
    growthFrames: [0, 1, 2, 3, 4, 5], frameW: 16, frameH: 16,
  },
  {
    key: 'corn', nameEn: 'Corn', nameVi: 'Ngô Vàng', hp: 1, growSec: 18, seedPrice: 12, sellPrice: 15,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Icons/crop_corn.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_corn.png',
    growth: '/assets/TemplateObject/crops/corn/growth_basic/corn_16x32_8frames.png',
    growthFrames: [0, 1, 2, 4, 5, 6, 7], frameW: 16, frameH: 32,
  },
  {
    key: 'broccoli', nameEn: 'Broccoli', nameVi: 'Bông Cải Xanh', hp: 2, growSec: 32, seedPrice: 28, sellPrice: 35,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Icons/crop_broccoli.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_broccoli.png',
    growth: '/assets/TemplateObject/crops/broccoli/growth_basic/broccoli_16x32_7frames.png',
    growthFrames: [0, 1, 2, 3, 4, 5, 6], frameW: 16, frameH: 32,
  },
  {
    key: 'eggplant', nameEn: 'Eggplant', nameVi: 'Cà Tím', hp: 3, growSec: 50, seedPrice: 60, sellPrice: 75,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Icons/crop_eggplant.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_eggplant.png',
    growth: '/assets/TemplateObject/crops/eggplant/growth_basic/eggplant_16x32_7frames.png',
    growthFrames: [0, 1, 2, 3, 4, 5], frameW: 16, frameH: 32,
  },
  {
    key: 'berry', nameEn: 'Healing Berry', nameVi: 'Quả Mọng', hp: 4, growSec: 55, seedPrice: 80, sellPrice: 100,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Icons/crop_berry.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_berry.png',
    growth: '/assets/TemplateObject/crops/berry/growth_basic/berry_16x16_7frames.png',
    growthFrames: [0, 1, 2, 3, 4, 5], frameW: 16, frameH: 16,
  },
  {
    key: 'beetroot', nameEn: 'Iron Beet', nameVi: 'Củ Dền', hp: 5, growSec: 80, seedPrice: 130, sellPrice: 160,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Icons/crop_beetroot.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_beetroot.png',
    growth: '/assets/TemplateObject/crops/beetroot/growth_basic/beetroot_16x16_7frames.png',
    growthFrames: [0, 1, 2, 3, 4, 5], frameW: 16, frameH: 16,
  },
  {
    key: 'grape', nameEn: 'Mystic Grape', nameVi: 'Nho Tím', hp: 4, growSec: 65, seedPrice: 100, sellPrice: 125,
    requiresSeed: true,
    icon: '/assets/TemplateObject/Icons/crop_grape.png',
    seedIcon: '/assets/TemplateObject/Icons/seed_grape.png',
    growth: '/assets/TemplateObject/crops/grape/growth_basic/grape_18x32_7frames.png',
    growthFrames: [0, 1, 2, 3, 4, 5], frameW: 18, frameH: 32,
  },
];

export const TOOL_ITEMS = {
  'tool:hoe':    { id: 'tool:hoe',    kind: 'tool', label: 'Cuốc Đất',  shortTag: 'CUỐC', icon: '/assets/TemplateObject/RPG_Items_Tools/rpg_item_82.png' },
  'tool:water':  { id: 'tool:water',  kind: 'tool', label: 'Bình Tưới', shortTag: 'TƯỚI', icon: '/assets/TemplateObject/RPG_Items_Tools/rpg_item_83.png' },
  'tool:shovel': { id: 'tool:shovel', kind: 'tool', label: 'Xẻng Nhổ',  shortTag: 'XẺNG', icon: '/assets/TemplateObject/Icons/tool_shovel.png' },
};

/** Tra cứu thông tin hiển thị chuẩn cho mọi vật phẩm trong Hotbar 8 ô & Rương gỗ */
export function getInventoryItemMeta(itemId) {
  if (!itemId) return null;
  if (TOOL_ITEMS[itemId]) return TOOL_ITEMS[itemId];
  if (itemId.startsWith('crop:')) {
    const key = itemId.slice(5);
    const c = CROPS.find(x => x.key === key);
    if (!c) return null;
    return {
      id: itemId, kind: 'crop', cropKey: c.key,
      plantable: !c.requiresSeed, // Cà rốt, Cà chua, Khoai tây vừa trồng vừa đem đánh!
      battleFruit: true,
      label: c.nameVi, nameEn: c.nameEn,
      shortTag: c.requiresSeed ? 'QUẢ' : 'TRỒNG/HP',
      icon: c.icon, hp: c.hp,
    };
  }
  if (itemId.startsWith('seed:')) {
    const key = itemId.slice(5);
    const c = CROPS.find(x => x.key === key);
    if (!c) return null;
    return {
      id: itemId, kind: 'seed', cropKey: c.key,
      plantable: true, battleFruit: false,
      label: `Hạt ${c.nameVi}`, nameEn: `${c.nameEn} Seed`,
      shortTag: 'HẠT',
      icon: c.seedIcon, hp: c.hp,
    };
  }
  if (itemId.startsWith('item:')) {
    const code = itemId.slice(5);
    const it = COMBAT_ITEMS.find(x => x.code === code);
    if (!it) return null;
    return {
      id: itemId, kind: 'combat', itemCode: it.code,
      plantable: false, battleFruit: false,
      label: it.nameEn, nameEn: it.nameEn,
      shortTag: it.tier === 'SPlus' ? 'S+' : it.tier,
      tier: it.tier, icon: it.icon, descEn: it.descEn,
    };
  }
  return null;
}

export const ROLES = {
  Farmer: {
    id: 'Farmer', nameVi: 'Nông Dân', folder: 'Farmer 2/Farmer', price: 0,
    attackStyle: 'melee',
    banned: [], favorite: 'corn',
    skillShort: 'Chọt giáo cận chiến. Bù Nhìn 2 HP, độc quyền +25% Vàng thưởng.',
    vfxKey: 'spear_thrust',
  },
  Ranger: {
    id: 'Ranger', nameVi: 'Xạ Thủ', folder: 'Archer 3/Archer', price: 250,
    attackStyle: 'ranged',
    banned: ['pumpkin'], favorite: 'carrot',
    skillShort: 'Bắn tên tầm xa bỏ qua Khiêu Khích & Quái Bay. +15% Crit/Cà Rốt, mở chữ đầu.',
    vfxKey: 'arrow_original',
  },
  Assassin: {
    id: 'Assassin', nameVi: 'Sát Thủ', folder: 'Assasin/Assasin', price: 350,
    attackStyle: 'melee',
    banned: ['watermelon'], maxPumpkins: 2, favorite: 'tomato',
    skillShort: 'Áp sát chém 2 nhát liên hoàn. Đòn đầu x2, né 30%, 10s Thần Tốc (+1 lượt).',
    vfxKey: 'double_slash',
  },
  Paladin: {
    id: 'Paladin', nameVi: 'Hộ Vệ', folder: 'Tanker/Tanker', price: 450,
    attackStyle: 'melee',
    banned: ['tomato'], favorite: 'pumpkin',
    skillShort: 'Lao tới chém kiếm vàng. Bí Ngô 6 HP, độc quyền Combo x2 dựng Khiên Thánh đỡ 100% & phản 1 DMG.',
    vfxKey: 'sword_gold',
  },
  Mage: {
    id: 'Mage', nameVi: 'Pháp Sư', folder: 'Mage/Mage', price: 550,
    attackStyle: 'ranged',
    banned: ['potato'], favorite: 'watermelon',
    skillShort: 'Phép tầm xa bỏ qua Khiêu Khích. 5 hệ (20%/hệ): Lửa, Điện, Thảo, Băng, Phép thuần.',
    vfxKey: 'arcane_missiles',
  },
  Trapper: {
    id: 'Trapper', nameVi: 'Thợ Săn Bẫy', folder: 'Trapper/Trapper', price: 300,
    attackStyle: 'ranged', walkFrames: 8,
    banned: ['grape'], favorite: 'broccoli',
    skillShort: 'Nỏ bẫy tầm xa. Bẫy phá Taunt/kéo Quái Bay xuống đất, Combo chẵn choáng +1 lượt.',
    vfxKey: 'arrow_green',
  },
  Alchemist: {
    id: 'Alchemist', nameVi: 'Giả Kim Sư', folder: 'Alchemist/Alchemist', price: 400,
    attackStyle: 'ranged', walkFrames: 8,
    banned: ['beetroot'], favorite: 'eggplant',
    skillShort: 'Ném lọ độc tầm xa. Gắn Axit (-1 HP/lượt); Combo ≥ 3 nổ lan Axit 1 DMG quái kế bên.',
    vfxKey: 'arcane_missiles_green',
  },
  Cleric: {
    id: 'Cleric', nameVi: 'Mục Sư', folder: 'Cleric/Cleric', price: 450,
    attackStyle: 'ranged', walkFrames: 8,
    banned: ['carrot'], favorite: 'berry',
    skillShort: 'Tia sáng tầm xa. Độc quyền tự giải Độc/Cháy/Băng/Mù; Combo chẵn hồi +1 HP & +1T Miễn Nhiễm.',
    vfxKey: 'arcane_beam_gold',
  },
  Blacksmith: {
    id: 'Blacksmith', nameVi: 'Thợ Rèn', folder: 'Blacksmith/Blacksmith', price: 500,
    attackStyle: 'melee', walkFrames: 8,
    banned: ['eggplant'], favorite: 'beetroot',
    skillShort: 'Nện búa cận chiến phá sạch Giáp (+2 DMG vào quái có Giáp). Combo chẵn rèn +1 DMG đòn kế tiếp.',
    vfxKey: 'ground_slam',
  },
  Bard: {
    id: 'Bard', nameVi: 'Nhạc Công', folder: 'Bard/bard', price: 600,
    attackStyle: 'ranged', walkFrames: 8,
    banned: ['broccoli'], favorite: 'grape',
    skillShort: 'Sóng âm tầm xa. Độc quyền +10s mỗi lượt, mở nghĩa VN từ Combo x1 & +25% EXP.',
    vfxKey: 'arcane_missiles_pink',
  },
};

export const heroSpritePath = (roleId, dir = 'south-east') => {
  const r = ROLES[roleId] || ROLES.Farmer;
  return `/assets/Hero2D/${r.folder}/rotations/${dir}.png`;
};

export const heroWalkFramePath = (roleId, dir = 'south', frameIdx = 0) => {
  const r = ROLES[roleId] || ROLES.Farmer;
  if (!r.walkFrames) return null;
  const f = String(frameIdx % r.walkFrames).padStart(3, '0');
  return `/assets/Hero2D/${r.folder}/animations/Walking/${dir}/frame_${f}.png`;
};

// 24 Vật phẩm chiến đấu Tier D -> SS (có đủ mô tả tiếng Anh & tiếng Việt!)
export const COMBAT_ITEMS = [
  { code: 'empty_water_vial',    nameEn: 'Empty Water Vial',    tier: 'D',     price: 10,  icon: '/assets/TemplateObject/Icons/vial_empty_water.png',            vfx: 'smoke_bomb',      descEn: '0 DMG, confuses enemy (+2s timer).', descVi: '0 DMG, làm quái ngơ ngác (+2 giây lượt hiện tại).' },
  { code: 'rusty_bronze_key',    nameEn: 'Rusty Bronze Key',    tier: 'D',     price: 15,  icon: '/assets/TemplateObject/Icons/key_rusty_bronze.png',            vfx: 'coin_spin',       descEn: 'Passive: Keep to earn +30G on Victory.', descVi: 'Nội tại: Giữ trong Túi Hang để nhận thêm +30G khi thắng màn.' },
  { code: 'small_health_potion', nameEn: 'Small Health Potion', tier: 'C',     price: 25,  icon: '/assets/TemplateObject/Icons/potion_health_small.png',         vfx: 'heal_aoe',        descEn: 'Restores +1 HP to an injured crop.', descVi: 'Hồi +1 HP cho một quả nông sản đang bị thương.' },
  { code: 'espresso_shot',       nameEn: 'Espresso Shot',       tier: 'C',     price: 35,  icon: '/assets/TemplateObject/Free_pixel_food_16x16/Icons/coffee_espresso.png', vfx: 'charge_up', descEn: 'Adds +20s to current 60s word timer.', descVi: 'Tăng thêm +20 giây vào đồng hồ ghép từ lượt hiện tại.' },
  { code: 'spotted_mushroom',    nameEn: 'Spotted Mushroom',    tier: 'C',     price: 30,  icon: '/assets/TemplateObject/Icons/mushroom_red_spotted.png',        vfx: 'smoke_bomb',      descEn: '50% Heal +3 HP & x2 DMG; 50% Poison -1 HP.', descVi: '50% may mắn: Hồi +3 HP & x2 DMG đòn tới; 50% xui: tự trúng độc -1 HP.' },
  { code: 'mystery_pink_berry',  nameEn: 'Mystery Pink Berry',  tier: 'C',     price: 30,  icon: '/assets/TemplateObject/Icons/mystery_pink_fruit.png',          vfx: 'smoke_bomb',      descEn: 'Random effect: Heal, Bomb, Freeze, or Swap.', descVi: 'Hiệu ứng ngẫu nhiên: Hồi +2 HP, Nổ 1 DMG toàn sân, Đóng băng hoặc Đổi từ.' },
  { code: 'green_antidote',      nameEn: 'Green Antidote',      tier: 'B',     price: 45,  icon: '/assets/TemplateObject/Icons/potion_antidote_green.png',       vfx: 'rain_blue',       descEn: 'Cures Poison/Burn & 2-turn debuff immunity.', descVi: 'Giải sạch Độc/Cháy/Băng/Mù & miễn nhiễm bùa xấu trong 2 lượt.' },
  { code: 'iron_bear_trap',      nameEn: 'Iron Bear Trap',      tier: 'B',     price: 50,  icon: '/assets/TemplateObject/Icons/bear_trap_iron.png',              vfx: 'ground_slam',     descEn: 'Disables Taunt & grounds Flying enemies.', descVi: 'Trói mục tiêu: tắt Khiêu Khích (Taunt) & kéo Quái Bay xuống đất.' },
  { code: 'true_sight_eye',      nameEn: 'True Sight Eye',      tier: 'B',     price: 50,  icon: '/assets/TemplateObject/Icons/eyeball_true_sight.png',          vfx: 'arcane_beam_gold',descEn: 'Reveals Stealth Ghosts & clears Hidden Letters.', descVi: 'Ép toàn bộ Bóng Ma Tàng Hình hiện nguyên hình & xóa Ẩn chữ.' },
  { code: 'ancient_hint_scroll', nameEn: 'Ancient Hint Scroll', tier: 'B',     price: 45,  icon: '/assets/TemplateObject/Icons/scroll_ancient_hint.png',         vfx: 'arcane_missiles', descEn: 'Auto-fills 1 next letter & shows VN meaning.', descVi: 'Tự động điền thêm 1 chữ cái đúng tiếp theo & mở nghĩa tiếng Việt.' },
  { code: 'sparkling_tonic',     nameEn: 'Sparkling Tonic',     tier: 'B',     price: 55,  icon: '/assets/TemplateObject/Icons/bottle_sparkling_water.png',      vfx: 'heal_aoe',        descEn: 'Restores +1 HP & grants +1 Combo immediately.', descVi: 'Hồi +1 HP nông sản & cộng ngay +1 Combo.' },
  { code: 'orange_haste_vial',   nameEn: 'Orange Haste Vial',   tier: 'B',     price: 55,  icon: '/assets/TemplateObject/Icons/potion_orange_haste.png',         vfx: 'charge_up',       descEn: 'Resets Assassin 10s Blitz & +10s turn time.', descVi: 'Làm mới nội tại 10s Thần Tốc của Sát Thủ & tăng +10 giây suy nghĩ.' },
  { code: 'health_jar',          nameEn: 'Health Jar',          tier: 'A',     price: 75,  icon: '/assets/TemplateObject/Icons/potion_health_jar.png',           vfx: 'heal_aoe',        descEn: 'Restores +3 HP to injured crops or Scarecrow.', descVi: 'Hồi +3 HP cho nông sản bị thương (vá đầy Bù Nhìn nếu là Nông Dân).' },
  { code: 'frost_freeze_vial',   nameEn: 'Frost Freeze Vial',   tier: 'A',     price: 80,  icon: '/assets/TemplateObject/Icons/potion_frost_freeze.png',         vfx: 'blizzard_vortex', descEn: 'Freezes all enemies: +2 turns (+1 for Boss).', descVi: 'Đóng băng toàn bộ quái trên sân: hoãn +2 lượt (+1 lượt với Boss).' },
  { code: 'piercing_arrow',      nameEn: 'Piercing Arrow',      tier: 'A',     price: 85,  icon: '/assets/TemplateObject/Icons/arrow_piercing.png',              vfx: 'arrow_green',     descEn: 'Bypasses Taunt & shatters ALL Boss Armor!', descVi: 'Bỏ qua Khiêu Khích, phá sạch 100% Giáp mục tiêu & gây 2 DMG!' },
  { code: 'iron_thorn_ring',     nameEn: 'Iron Thorn Ring',     tier: 'A',     price: 80,  icon: '/assets/TemplateObject/Icons/ring_iron_thorn.png',             vfx: 'shield_block',    descEn: 'Reflects 2 DMG to attackers for 2 turns.', descVi: 'Dựng vòng gai phản lại 2 DMG vào quái tấn công trong 2 lượt.' },
  { code: 'toxic_acid_flask',    nameEn: 'Toxic Acid Flask',    tier: 'A',     price: 85,  icon: '/assets/TemplateObject/Icons/potion_toxic_acid.png',           vfx: 'toxic_puddle',    descEn: 'Permanent Acid: enemy loses 1 HP every turn.', descVi: 'Gắn Axit ăn mòn vĩnh viễn: mục tiêu mất 1 HP mỗi lượt tới khi chết.' },
  { code: 'turtle_shell_shield', nameEn: 'Turtle Shell Shield', tier: 'A',     price: 90,  icon: '/assets/TemplateObject/Icons/turtle_shell_shield.png',         vfx: 'shield_block',    descEn: 'Grants 2 Shield stacks blocking next 2 hits.', descVi: 'Tạo 2 tầng Khiên chặn 100% sát thương 2 đòn đánh tiếp theo.' },
  { code: 'crimson_fire_bomb',   nameEn: 'Crimson Fire Bomb',   tier: 'S',     price: 120, icon: '/assets/TemplateObject/Icons/bomb_crimson_orb.png',            vfx: 'nuke',            descEn: 'AoE Explosion dealing 2 DMG to ALL enemies!', descVi: 'Bom lửa AoE phát nổ gây 2 DMG lên TOÀN BỘ quái trên sân!' },
  { code: 'void_hourglass',      nameEn: 'Void Hourglass',      tier: 'S',     price: 115, icon: '/assets/TemplateObject/Icons/potion_void_hourglass.png',       vfx: 'charge_up',       descEn: 'Freezes the 60s word timer for this turn!', descVi: 'Đóng băng tuyệt đối đồng hồ đếm ngược suốt lượt hiện tại!' },
  { code: 'emerald_gold_ring',   nameEn: 'Emerald Gold Ring',   tier: 'S',     price: 110, icon: '/assets/TemplateObject/Icons/ring_emerald_gold.png',           vfx: 'coin_spin',       descEn: 'Doubles (x2) Gold & EXP rewards on Victory!', descVi: 'Nhân đôi (x2) toàn bộ Vàng và EXP thưởng khi chiến thắng màn!' },
  { code: 'blood_rage_flask',    nameEn: 'Blood Rage Flask',    tier: 'SPlus', price: 150, icon: '/assets/TemplateObject/Icons/flask_blood_rage.png',            vfx: 'lightning_pink',  descEn: 'Sacrifice 1 HP -> next attack deals x3 DMG!', descVi: 'Hy sinh 1 HP để đòn đánh kế tiếp bùng nổ sát thương x3 DMG!' },
  { code: 'master_quill_ink',    nameEn: 'Master Quill & Ink',  tier: 'SPlus', price: 165, icon: '/assets/TemplateObject/Icons/quill_ink_reveal.png',            vfx: 'arcane_missiles', descEn: 'Instantly solves 100% of word & Crits!', descVi: 'Tự giải đúng 100% từ vựng ngay lập tức & tung đòn Chí Mạng!' },
  { code: 'angel_wings_elixir',  nameEn: 'Angel Wings Elixir',  tier: 'SS',    price: 220, icon: '/assets/TemplateObject/Icons/potion_angel_wings.png',          vfx: 'angel_revive',    descEn: 'Revives & heals ALL 3 crops 100% + cleanse!', descVi: 'Hồi sinh & hồi đầy 100% HP cả 3 quả nông sản + giải sạch mọi bùa xấu!' },
];

// Từ điển 24 Hiệu Ứng Buff / Debuff / Trạng Thái (100% đường dẫn PNG thật đã kiểm chứng — 0 ảnh lỗi!)
// Mỗi hiệu ứng gắn đầy đủ danh sách `sources` ({ kind: 'role' | 'item' | 'monster', id, note? }) để tra cứu trong Sách Bách Khoa!
export const EFFECT_GUIDE = [
  // --- TRANG 1: 12 BUFFS & ĐẶC TÍNH CHIẾN ĐẤU ---
  {
    key: 'shield', type: 'Buff', name: 'Holy / Shell Shield',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/defense_boost.png',
    desc: 'Chặn 100% sát thương đòn đánh tiếp theo (Khiên Thánh Hộ Vệ phản thêm 1 DMG).',
    sources: [
      { kind: 'role', id: 'Paladin', note: 'Combo x3' },
      { kind: 'role', id: 'Blacksmith', note: 'Combo chẵn (+1 Khiên)' },
      { kind: 'item', id: 'turtle_shell_shield', note: '+2 Khiên' },
      { kind: 'monster', id: 'slime-golden-hour', note: '1 Giáp' },
      { kind: 'monster', id: 'cave_mimic', note: '1 Giáp (+40G)' },
      { kind: 'monster', id: 'crystal_golem', note: '2 Giáp Pha Lê' },
      { kind: 'monster', id: 'stone_dragon_boss', note: 'Giáp 70%/35% HP' },
    ],
  },
  {
    key: 'atk_boost', type: 'Buff', name: 'Power Surge (x2/x3)',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/attack_boost.png',
    desc: 'Nhân sát thương đòn đánh kế tiếp (Blood Rage x3 / Mushroom x2 / Đòn đầu Sát Thủ).',
    sources: [
      { kind: 'role', id: 'Assassin', note: 'Đòn đầu Wave x2' },
      { kind: 'item', id: 'blood_rage_flask', note: 'x3 DMG' },
      { kind: 'item', id: 'spotted_mushroom', note: '50% x2 DMG' },
    ],
  },
  {
    key: 'crit_up', type: 'Buff', name: 'Eagle Crit (+15%)',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/critical_boost.png',
    desc: 'Tăng +15% tỉ lệ nổ Chí Mạng Double Shot của Xạ Thủ theo mỗi quả Cà Rốt.',
    sources: [
      { kind: 'role', id: 'Ranger', note: '+15%/Cà Rốt' },
      { kind: 'item', id: 'master_quill_ink', note: 'Giải & Crit ngay' },
    ],
  },
  {
    key: 'swiftness', type: 'Buff', name: 'Blitz Speed (10s)',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/swiftness.png',
    desc: 'Ám Sát Thần Tốc: giải đúng từ trong 10s được thưởng thêm +1 lượt đánh.',
    sources: [
      { kind: 'role', id: 'Assassin', note: 'Giải <=10s' },
      { kind: 'item', id: 'orange_haste_vial', note: 'Reset 10s Blitz' },
    ],
  },
  {
    key: 'regen', type: 'Buff', name: 'Nature Regen',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/regeneration.png',
    desc: 'Hồi máu nông sản (Nông Dân Combo x2, Pháp Sư hệ Thảo, vật phẩm hồi máu, hoặc Đom Đóm Wisp).',
    sources: [
      { kind: 'role', id: 'Farmer', note: 'Combo x2 (+1 HP)' },
      { kind: 'role', id: 'Mage', note: 'Hệ Thảo (+1 HP)' },
      { kind: 'role', id: 'Cleric', note: 'Combo chẵn (+1 HP)' },
      { kind: 'item', id: 'small_health_potion', note: '+1 HP' },
      { kind: 'item', id: 'sparkling_tonic', note: '+1 HP & Combo' },
      { kind: 'item', id: 'health_jar', note: '+3 HP' },
      { kind: 'item', id: 'spotted_mushroom', note: '50% +3 HP' },
      { kind: 'item', id: 'mystery_pink_berry', note: 'Ngẫu nhiên' },
      { kind: 'monster', id: 'wisp', note: 'Hồi đồng minh' },
      { kind: 'monster', id: 'slime-neon-pink', note: 'Hút máu' },
      { kind: 'monster', id: 'ghost-neon-pink', note: 'Hút hồn' },
    ],
  },
  {
    key: 'immunity', type: 'Buff', name: 'Antidote Resistance',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/negative_status_resistance.png',
    desc: 'Miễn nhiễm hoàn toàn Độc, Thiêu Đốt, Băng & Mù gợi ý trong 2 lượt.',
    sources: [
      { kind: 'role', id: 'Cleric', note: 'Combo chẵn (+1T)' },
      { kind: 'item', id: 'green_antidote', note: 'Miễn nhiễm 2 lượt' },
    ],
  },
  {
    key: 'element_boost', type: 'Buff', name: 'Five Elements Surge',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/element_boost.png',
    desc: 'Pháp Sư kích hoạt ngẫu nhiên 5 hệ (20%/hệ): Lửa, Điện, Thảo, Băng, Phép thuần.',
    sources: [
      { kind: 'role', id: 'Mage', note: 'Nội tại 5 hệ' },
    ],
  },
  {
    key: 'lucky_boost', type: 'Buff', name: 'Fortune Bonus (Gold)',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/lucky_boost.png',
    desc: 'Tăng Vàng/EXP thưởng (Nông Dân +25%, Nhẫn Vàng Lục Bảo x2, Chìa Đồng +30G).',
    sources: [
      { kind: 'role', id: 'Farmer', note: '+25% Vàng' },
      { kind: 'role', id: 'Bard', note: '+20% Vàng & EXP' },
      { kind: 'item', id: 'emerald_gold_ring', note: 'x2 Vàng & EXP' },
      { kind: 'item', id: 'rusty_bronze_key', note: '+30G khi thắng' },
      { kind: 'monster', id: 'slime-golden-hour', note: 'Thưởng thêm Vàng' },
      { kind: 'monster', id: 'cave_mimic', note: 'Hạ thưởng +40G' },
      { kind: 'monster', id: 'goblin_thief', note: 'Hạ thưởng +25G' },
    ],
  },
  {
    key: 'thorns_buff', type: 'Buff', name: 'Thorn / Shock Guard',
    icon: '/assets/Effect/BuffsAndDebuffs/Spells/thorn_vine_spell.png',
    desc: 'Phản sát thương lại kẻ tấn công cận chiến (Iron Thorn Ring -2 DMG / Sứa Điện -1 DMG).',
    sources: [
      { kind: 'role', id: 'Blacksmith', note: 'Combo chẵn (1T)' },
      { kind: 'item', id: 'iron_thorn_ring', note: 'Phản 2 DMG (2T)' },
      { kind: 'monster', id: 'jellyfish', note: 'Phản 1 DMG' },
      { kind: 'monster', id: 'jellyfish-glacial-blue', note: 'Phản 1 DMG' },
    ],
  },
  {
    key: 'divine_guard', type: 'Buff', name: 'Scarecrow / Angel',
    icon: '/assets/Effect/BuffsAndDebuffs/Spells/divine_protection_spell.png',
    desc: 'Bù Nhìn Rơm đỡ hộ 2 HP cho Nông Dân hoặc Thiên Thần hồi sinh 100% 3 quả.',
    sources: [
      { kind: 'role', id: 'Farmer', note: 'Bù Nhìn 2 HP' },
      { kind: 'item', id: 'angel_wings_elixir', note: 'Hồi sinh 100%' },
      { kind: 'item', id: 'health_jar', note: 'Vá Bù Nhìn' },
    ],
  },
  {
    key: 'taunt', type: 'Enemy', name: 'Taunt (Khiêu Khích)',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/knockback_resistance.png',
    desc: 'Xương Kiếm Sĩ buộc đòn cận chiến đánh nó trước (Xạ Thủ/Pháp Sư xuyên qua).',
    sources: [
      { kind: 'monster', id: 'skeleton_swordsman', note: 'Khiêu Khích' },
    ],
  },
  {
    key: 'stealth', type: 'Enemy', name: 'Stealth (Tàng Hình)',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/ghost_form_(physical_damage_immunity).png',
    desc: 'Bóng Ma tàng hình không thể chọn khi ⏱️ > 1. Dùng True Sight Eye hoặc Sét lan!',
    sources: [
      { kind: 'monster', id: 'ghost', note: 'Tàng Hình' },
      { kind: 'monster', id: 'ghost-glacial-blue', note: 'Tàng Hình' },
      { kind: 'monster', id: 'ghost-neon-pink', note: 'Tàng Hình' },
    ],
  },

  // --- TRANG 2: 12 DEBUFFS & NGUYÊN TỐ LỬA / BĂNG / ĐIỆN / ĐỘC ---
  {
    key: 'burning', type: 'Debuff', name: 'Burning (Thiêu Đốt)',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/on_fire_(burning).png',
    desc: 'Lửa thiêu đốt gây -1 HP đầu lượt (Pháp Sư Cầu Lửa, Nấm Nổ, Boss Rồng Đá)!',
    sources: [
      { kind: 'role', id: 'Mage', note: 'Hệ Lửa (20%)' },
      { kind: 'monster', id: 'explosive_shroom', note: 'Nổ lửa AoE' },
      { kind: 'monster', id: 'flame_raven', note: 'Phóng cầu lửa' },
      { kind: 'monster', id: 'fire_worm_miniboss', note: 'Phun lửa & cắt 10s' },
      { kind: 'monster', id: 'stone_dragon_boss', note: 'Thổi Lửa' },
    ],
  },
  {
    key: 'frozen', type: 'Debuff', name: 'Frozen (Đóng Băng)',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/frozen.png',
    desc: 'Đóng băng cứng toàn thân: hoãn +1/+2 lượt đánh của quái (Pháp Sư Băng / Frost Vial)!',
    sources: [
      { kind: 'role', id: 'Mage', note: 'Hệ Băng (+1T)' },
      { kind: 'item', id: 'frost_freeze_vial', note: 'Đóng băng toàn sân' },
      { kind: 'item', id: 'mystery_pink_berry', note: 'Ngẫu nhiên' },
    ],
  },
  {
    key: 'slowed', type: 'Debuff', name: 'Frost Chill (-5/10s)',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/slowed.png',
    desc: 'Hơi lạnh băng giá từ Slime/Ếch/Ma Băng cắt -5s đến -10s lượt ghép từ kế tiếp!',
    sources: [
      { kind: 'monster', id: 'slime-glacial-blue', note: '-5s' },
      { kind: 'monster', id: 'frog-glacial-blue', note: '-10s' },
      { kind: 'monster', id: 'ghost-glacial-blue', note: '-10s' },
      { kind: 'monster', id: 'jellyfish-glacial-blue', note: '-10s' },
      { kind: 'monster', id: 'flying-skull-glacial-blue', note: '-10s' },
    ],
  },
  {
    key: 'poison', type: 'Debuff', name: 'Poisoned (Trúng Độc)',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/poisoned.png',
    desc: 'Trúng độc từ Nhện Hang / Slime Độc: mất -1 HP cuối lượt. Giải bằng Antidote!',
    sources: [
      { kind: 'monster', id: 'slime-toxic-green', note: 'Độc -1 HP' },
      { kind: 'monster', id: 'cave_spider', note: 'Cắn độc' },
      { kind: 'monster', id: 'cave_snake', note: 'Đánh 1T & cắn độc' },
      { kind: 'monster', id: 'flying-skull-toxic-green', note: 'Phun độc' },
      { kind: 'item', id: 'spotted_mushroom', note: '50% tự trúng độc' },
    ],
  },
  {
    key: 'acid', type: 'Debuff', name: 'Acid Bleed (-1/turn)',
    icon: '/assets/Effect/BuffsAndDebuffs/Spells/poison_dagger.png',
    desc: 'Bình Axit ăn mòn vĩnh viễn -1 HP mỗi lượt lên quái cho tới khi bị tiêu diệt!',
    sources: [
      { kind: 'role', id: 'Alchemist', note: 'Mỗi đòn đánh' },
      { kind: 'item', id: 'toxic_acid_flask', note: '-1 HP mỗi lượt' },
    ],
  },
  {
    key: 'paralyzed', type: 'Debuff', name: 'Shocked (Sốc Điện)',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/paralyzed.png',
    desc: 'Sét đánh lan giật tê liệt quái kế bên (-1 HP & ép Bóng Ma lộ hình ngay)!',
    sources: [
      { kind: 'role', id: 'Mage', note: 'Hệ Điện (20%)' },
    ],
  },
  {
    key: 'blind', type: 'Debuff', name: 'Blinded Clue',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/blinded.png',
    desc: 'Mắt Quỷ làm mờ gợi ý tiếng Việt 1 lượt. Bấm Gợi ý VN hoặc uống Antidote.',
    sources: [
      { kind: 'monster', id: 'eyeball', note: 'Bắn laser làm mờ' },
      { kind: 'monster', id: 'illusion_moth', note: 'Rắc phấn làm mờ' },
      { kind: 'monster', id: 'crystal_golem', note: 'Phản chiếu làm mờ' },
    ],
  },
  {
    key: 'hidden_char', type: 'Debuff', name: 'Shadow Confused',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/confused.png',
    desc: 'Pháp Sư Bóng Tối che ẩn 1 ký tự trên ô đáp án (vẫn giữ khung để tự đoán).',
    sources: [
      { kind: 'monster', id: 'shadow_mage', note: 'Ẩn 1 chữ cái' },
      { kind: 'monster', id: 'illusion_moth', note: 'Phấn ảo giác ẩn chữ' },
      { kind: 'monster', id: 'spore_mushroom', note: 'Bào tử ẩn chữ' },
      { kind: 'monster', id: 'flying-skull-arcane-violet', note: 'Ẩn 1 chữ cái' },
    ],
  },
  {
    key: 'stunned', type: 'Debuff', name: 'Bear Trap Stun',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/stunned.png',
    desc: 'Bị Bẫy Gấu Sắt trói chặt: vô hiệu hóa Khiêu Khích & kéo Quái Bay xuống đất!',
    sources: [
      { kind: 'role', id: 'Trapper', note: 'Phá Taunt/hạ Bay & Choáng' },
      { kind: 'item', id: 'iron_bear_trap', note: 'Phá Taunt & hạ Bay' },
    ],
  },
  {
    key: 'armor_break', type: 'Debuff', name: 'Armor Shattered',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/defense_down.png',
    desc: 'Phá vỡ Giáp Vàng / Giáp Nham Thạch Boss bằng Piercing Arrow hoặc Phép Thuần!',
    sources: [
      { kind: 'role', id: 'Blacksmith', note: 'Phá sạch Giáp (+1 DMG)' },
      { kind: 'item', id: 'piercing_arrow', note: 'Phá sạch Giáp' },
      { kind: 'role', id: 'Mage', note: 'Phép Thuần xuyên giáp' },
    ],
  },
  {
    key: 'cursed', type: 'Enemy', name: 'Boss Rage Curse',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/cursed_(disarmed+silenced).png',
    desc: 'Rồng Đá Cổ Đại dưới 40% HP nổi Cuồng Nộ: đánh mỗi lượt (1T) & cắt còn 30s!',
    sources: [
      { kind: 'monster', id: 'stone_dragon_boss', note: 'Cuồng Nộ <40% HP' },
    ],
  },
  {
    key: 'time_freeze', type: 'Buff', name: 'Void Time Freeze',
    icon: '/assets/Effect/BuffsAndDebuffs/Custom/void_hourglass.png',
    desc: 'Đồng Hồ Hư Không đóng băng tuyệt đối đồng hồ đếm ngược 60s suốt lượt hiện tại!',
    sources: [
      { kind: 'item', id: 'void_hourglass', note: 'Đóng băng 60s' },
    ],
  },

  // --- TRANG 3: 12 HIỆU ỨNG BỔ SUNG KHỚP TOÀN BỘ 10 ROLES, 24 ITEMS & 32 QUÁI ---
  {
    key: 'flying', type: 'Enemy', name: 'Airborne (Bay Lượn)',
    icon: '/assets/Effect/BuffsAndDebuffs/Custom/airborne_wings.png',
    desc: 'Quái bay trên không né 50% đòn cận chiến. Tầm xa (Xạ Thủ/Pháp Sư/Thợ Săn Bẫy) bắn trúng 100%!',
    sources: [
      { kind: 'monster', id: 'echo_bat', note: 'Bay & xáo chữ' },
      { kind: 'monster', id: 'flying-skull', note: 'Bay né 50%' },
      { kind: 'monster', id: 'flying-skull-glacial-blue', note: 'Bay băng -10s' },
      { kind: 'monster', id: 'flying-skull-toxic-green', note: 'Bay phun độc' },
      { kind: 'monster', id: 'flying-skull-arcane-violet', note: 'Bay ẩn chữ' },
      { kind: 'monster', id: 'illusion_moth', note: 'Bay ảo giác' },
      { kind: 'monster', id: 'flame_raven', note: 'Bay phun lửa' },
    ],
  },
  {
    key: 'rapid_strike', type: 'Enemy', name: 'Rapid Strike (Đánh 1T)',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/attack_speed_boost.png',
    desc: 'Quái tốc độ cực cao đánh mỗi lượt (⏱️ 1) liên tục gây áp lực HP!',
    sources: [
      { kind: 'monster', id: 'frog', note: 'Nhịp 1 lượt' },
      { kind: 'monster', id: 'goblin_thief', note: '1 lượt (+25G)' },
      { kind: 'monster', id: 'frog-glacial-blue', note: '1 lượt & -10s' },
      { kind: 'monster', id: 'cave_snake', note: '1 lượt & Độc' },
    ],
  },
  {
    key: 'lifesteal', type: 'Enemy', name: 'Soul Drain (Hút Máu)',
    icon: '/assets/Effect/BuffsAndDebuffs/Debuffs/bleeding.png',
    desc: 'Quái hút sinh lực tự hồi +1 HP cho bản thân mỗi khi tấn công trúng Anh Hùng!',
    sources: [
      { kind: 'monster', id: 'slime-neon-pink', note: 'Hút +1 HP' },
      { kind: 'monster', id: 'ghost-neon-pink', note: 'Tàng hình & hút HP' },
    ],
  },
  {
    key: 'self_destruct', type: 'Enemy', name: 'Volatile Bomb (Tự Nổ AoE)',
    icon: '/assets/Effect/BuffsAndDebuffs/Spells/fire_spell_2.png',
    desc: 'Hết đồng hồ sẽ lao tới tự nổ AoE gây 2 DMG lên cả 3 quả nông sản + Thiêu Đốt!',
    sources: [
      { kind: 'monster', id: 'explosive_shroom', note: 'Nổ 2 DMG AoE (3T)' },
    ],
  },
  {
    key: 'crystal_barrier', type: 'Enemy', name: 'Crystal Barrier (Kết Giới)',
    icon: '/assets/Effect/BuffsAndDebuffs/Spells/fortify_spell.png',
    desc: 'Kết Giới Pha Lê giới hạn đòn đánh thường tối đa 1 DMG mỗi nhát (trừ xuyên giáp).',
    sources: [
      { kind: 'monster', id: 'crystal_golem', note: 'Tối đa 1 DMG/đòn' },
    ],
  },
  {
    key: 'pierce_scarecrow', type: 'Enemy', name: 'Pierce Guard (Xuyên Bù Nhìn)',
    icon: '/assets/Effect/BuffsAndDebuffs/Custom/pierce_scarecrow.png',
    desc: 'Đòn đánh xuyên thẳng qua Bù Nhìn Rơm của Nông Dân, trừ thẳng máu 3 quả!',
    sources: [
      { kind: 'monster', id: 'cave_snake', note: 'Cắn xuyên Bù Nhìn' },
      { kind: 'monster', id: 'eyeball', note: 'Laser xuyên Bù Nhìn' },
    ],
  },
  {
    key: 'shuffle_tiles', type: 'Debuff', name: 'Sonic Scramble (Xáo Khay Chữ)',
    icon: '/assets/Effect/BuffsAndDebuffs/Custom/sonic_scramble.png',
    desc: 'Sóng âm từ Dơi làm xáo trộn lại toàn bộ khay chữ cái tiếng Anh giữa lượt!',
    sources: [
      { kind: 'monster', id: 'echo_bat', note: 'Hú xáo khay chữ' },
    ],
  },
  {
    key: 'cleanse', type: 'Buff', name: 'Purifying Light (Thanh Tẩy)',
    icon: '/assets/Effect/BuffsAndDebuffs/Spells/blinding_light_spell.png',
    desc: 'Giải sạch tức thì Độc, Thiêu Đốt, Lạnh, Mù gợi ý & Ẩn chữ trên Anh Hùng.',
    sources: [
      { kind: 'role', id: 'Cleric', note: 'Thanh tẩy mỗi đòn' },
      { kind: 'item', id: 'green_antidote', note: 'Giải bùa & miễn nhiễm' },
      { kind: 'item', id: 'angel_wings_elixir', note: 'Hồi sinh & giải bùa' },
    ],
  },
  {
    key: 'ballad_tempo', type: 'Buff', name: 'Tempo & EXP Surge (+Thời Gian)',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/exp_boost.png',
    desc: 'Cộng thêm thời gian suy nghĩ mỗi lượt (+2s → +20s) và tăng EXP nhận được!',
    sources: [
      { kind: 'role', id: 'Bard', note: '+10s & +20% EXP' },
      { kind: 'item', id: 'espresso_shot', note: '+20 giây' },
      { kind: 'item', id: 'orange_haste_vial', note: '+10 giây' },
      { kind: 'item', id: 'empty_water_vial', note: '+2 giây' },
      { kind: 'item', id: 'emerald_gold_ring', note: 'x2 EXP khi thắng' },
    ],
  },
  {
    key: 'aoe_burst', type: 'Buff', name: 'AoE Shockwave (Nổ Lan Toàn Sân)',
    icon: '/assets/Effect/BuffsAndDebuffs/Spells/lightning_spell.png',
    desc: 'Tung sát thương lan sang quái kế bên hoặc nổ sát thương toàn bộ sân đấu!',
    sources: [
      { kind: 'role', id: 'Bard', note: 'Combo x3 AoE 1 DMG' },
      { kind: 'role', id: 'Alchemist', note: 'Combo ≥ 3 nổ lan Axit' },
      { kind: 'role', id: 'Mage', note: 'Hệ Điện giật lan' },
      { kind: 'item', id: 'crimson_fire_bomb', note: '2 DMG toàn sân' },
      { kind: 'item', id: 'mystery_pink_berry', note: '25% nổ 1 DMG toàn sân' },
    ],
  },
  {
    key: 'true_sight', type: 'Buff', name: 'True Sight & Reveal (Thiên Nhãn)',
    icon: '/assets/Effect/BuffsAndDebuffs/Buffs/glow.png',
    desc: 'Lộ diện Bóng Ma Tàng Hình, xóa Ẩn Chữ và tự động điền gợi ý ký tự tiếng Anh!',
    sources: [
      { kind: 'role', id: 'Ranger', note: 'Mở chữ cái đầu' },
      { kind: 'item', id: 'true_sight_eye', note: 'Lộ Bóng Ma & xóa Ẩn' },
      { kind: 'item', id: 'ancient_hint_scroll', note: 'Điền 1 chữ & nghĩa VN' },
      { kind: 'item', id: 'master_quill_ink', note: 'Giải 100% từ ngay' },
    ],
  },
  {
    key: 'evasion', type: 'Buff', name: 'Shadow Evasion (Né Đòn 30%)',
    icon: '/assets/Effect/BuffsAndDebuffs/Spells/counterspell.png',
    desc: 'Sát Thủ có 30% tỉ lệ né tránh hoàn toàn sát thương từ đòn đánh của quái vật!',
    sources: [
      { kind: 'role', id: 'Assassin', note: 'Nội tại 30% né đòn' },
    ],
  },
];

// ============================================================================
// HỆ THỐNG 5 CẤP QUÁI VẬT (SẮP XẾP TỪ THƯỜNG -> TRÙM SỬ THI) & RỚT VÀNG / EXP
// ============================================================================
export const MONSTER_TIERS = {
  1: { rank: 1, key: 'common',    label: 'Cấp 1 • Thường',      shortLabel: 'THƯỜNG',   stars: '★',     color: '#3f7a26', bg: '#e6f5d8', dropGold: 10,  dropExp: 6 },
  2: { rank: 2, key: 'elite',     label: 'Cấp 2 • Tinh Anh',    shortLabel: 'TINH ANH', stars: '★★',    color: '#0369a1', bg: '#dff2fe', dropGold: 22,  dropExp: 14 },
  3: { rank: 3, key: 'danger',    label: 'Cấp 3 • Hiểm Họa',    shortLabel: 'HIỂM HỌA', stars: '★★★',   color: '#7e22ce', bg: '#f3e8ff', dropGold: 40,  dropExp: 26 },
  4: { rank: 4, key: 'nightmare', label: 'Cấp 4 • Ác Mộng',     shortLabel: 'ÁC MỘNG',  stars: '★★★★',  color: '#c2410c', bg: '#ffedd5', dropGold: 65,  dropExp: 42 },
  5: { rank: 5, key: 'epic_boss', label: 'Cấp 5 • Trùm Sử Thi', shortLabel: 'SỬ THI',   stars: '★★★★★', color: '#b91c1c', bg: '#fee2e2', dropGold: 150, dropExp: 100 },
};

export function getMonsterTier(mobOrCode) {
  const def = typeof mobOrCode === 'string' ? MONSTER_DEFS[mobOrCode] : (MONSTER_DEFS[mobOrCode?.code] || mobOrCode);
  return MONSTER_TIERS[def?.rank || 1] || MONSTER_TIERS[1];
}

export function getMonsterRewards(mobOrCode) {
  const def = typeof mobOrCode === 'string' ? MONSTER_DEFS[mobOrCode] : (MONSTER_DEFS[mobOrCode?.code] || mobOrCode);
  const tier = getMonsterTier(def);
  const baseGold = def?.dropGold ?? tier.dropGold;
  const bonusGold = def?.goldBonus || 0;
  const exp = def?.dropExp ?? tier.dropExp;
  return { gold: baseGold + bonusGold, baseGold, bonusGold, exp, tier };
}

// Danh mục 32 Chủng tộc Quái & Biến thể Màu — ĐÃ SẮP XẾP THEO 5 CẤP QUÁI (Cấp 1 -> Cấp 5)!
// attackStyle: 'melee' (lao áp sát Hero tung đòn rồi bật về) | 'ranged' (đứng xa tụ lực & phóng đạn/tia/phép!)
export const MONSTER_DEFS = {
  // === CẤP 1: THƯỜNG (+10G • +6 EXP) ===
  slime:                { code: 'slime',                rank: 1, name: 'Slime Hang',        hp: 2, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 36, img: '/assets/Monster2D/Slime/slime.png',                 json: '/assets/Monster2D/Slime/slime.json',                 vfx: 'ground_slam',        skill: 'Quái cận chiến nhảy húc 1 DMG.', counter: 'Đánh thường bằng mọi chức vụ.' },
  frog:                 { code: 'frog',                 rank: 1, name: 'Ếch Đầm Lầy',       hp: 2, timer: 1, dmg: 1, attackStyle: 'melee',  hopArc: 52, img: '/assets/Monster2D/Frog/frog.png',                   json: '/assets/Monster2D/Frog/frog.json',                   vfx: 'sword_slash_green',  skill: 'Bật nhảy cận chiến cực nhanh — đánh mỗi lượt (⏱️ 1).', counter: 'Ưu tiên hạ trước hoặc dùng Frost Freeze.' },
  cave_spider:          { code: 'cave_spider',          rank: 1, name: 'Nhện Hang Độc',     hp: 2, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 22, poison: true, img: '/assets/Monster2D/cave_spider/cave_spider.png', vfx: 'sword_slash_green',  impactVfx: 'toxic_puddle', skill: 'Lao sát đất cắn gây Trúng Độc (-1 HP lượt sau).', counter: 'Dùng Green Antidote hoặc hạ nhanh.' },
  explosive_shroom:     { code: 'explosive_shroom',     rank: 1, name: 'Nấm Cảm Tử',        hp: 2, timer: 3, dmg: 2, attackStyle: 'melee',  hopArc: 28, bomb: true, burn: true, img: '/assets/Monster2D/explosive_shroom/explosive_shroom.png', vfx: 'small_explosion',    impactVfx: 'brazier', skill: 'Hết 3 lượt lao tới tự nổ lửa AoE gây 2 DMG + Thiêu Đốt!', counter: 'Dồn sát thương gỡ bom trước khi ⏱️ về 0.' },
  wisp:                 { code: 'wisp',                 rank: 1, name: 'Đom Đóm Hồi Sinh',  hp: 2, timer: 2, dmg: 0, attackStyle: 'ranged', healer: true, img: '/assets/Monster2D/Wisp/wisp.png',            json: '/assets/Monster2D/Wisp/wisp.json',                   vfx: 'arcane_missiles_gold', impactVfx: 'heal_aoe', skill: 'Bắn cầu ánh sáng hồi +1 HP cho đồng minh bị thương nặng nhất.', counter: 'Bắn tỉa hạ Đom Đóm đầu tiên!' },
  'slime-glacial-blue': { code: 'slime-glacial-blue',   rank: 1, name: 'Slime Băng',        hp: 3, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 36, img: '/assets/Monster2D/Slime/slime-glacial-blue.png',    json: '/assets/Monster2D/Slime/slime-glacial-blue.json',    vfx: 'frost_nova_blue',    impactVfx: 'snowflake_burst', cutSec: 5, skill: 'Nhảy húc băng gây 1 DMG & cắt 5s lượt kế.', counter: 'Dùng Espresso Shot hoặc kết liễu nhanh.' },
  goblin_thief:         { code: 'goblin_thief',         rank: 1, name: 'Goblin Trộm Vàng',  hp: 3, timer: 1, dmg: 1, attackStyle: 'melee',  hopArc: 32, goldBonus: 25, img: '/assets/Monster2D/Goblin/goblin_thief.png', json: '/assets/Monster2D/Goblin/goblin_thief.json', vfx: 'sword_slash_green', impactVfx: 'coin_spin', skill: 'Lao tới đánh cực nhanh mỗi lượt (⏱️ 1) — hạ gục rơi thưởng thêm +25G!', counter: 'Hạ sớm trong 1–2 lượt hoặc bật Gai Phản / Khiên Thánh.' },

  // === CẤP 2: TINH ANH (+22G • +14 EXP) ===
  ghost:                { code: 'ghost',                rank: 2, name: 'Bóng Ma Hang',      hp: 2, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 8,  trailColor: 'rgba(148,163,184,0.45)', stealth: true, img: '/assets/Monster2D/Ghost/ghost.png',          json: '/assets/Monster2D/Ghost/ghost.json',                 vfx: 'smoke_bomb',         impactVfx: 'double_slash', skill: 'Lướt tàng hình áp sát (không chọn được khi ⏱️ > 1).', counter: 'Chờ lộ diện (⏱️ 1), True Sight Eye, hoặc Sét lan.' },
  'slime-toxic-green':  { code: 'slime-toxic-green',    rank: 2, name: 'Slime Độc',         hp: 3, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 36, poison: true, img: '/assets/Monster2D/Slime/slime-toxic-green.png', json: '/assets/Monster2D/Slime/slime-toxic-green.json', vfx: 'toxic_puddle',       skill: 'Nhảy phun độc gây 1 DMG + Trúng Độc (-1 HP lượt sau).', counter: 'Uống Green Antidote giải độc.' },
  'slime-neon-pink':    { code: 'slime-neon-pink',      rank: 2, name: 'Slime Hút Máu',     hp: 3, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 36, lifesteal: true, img: '/assets/Monster2D/Slime/slime-neon-pink.png', json: '/assets/Monster2D/Slime/slime-neon-pink.json', vfx: 'sword_pink',         impactVfx: 'arcane_missiles_pink', skill: 'Nhảy cắn hút máu hồi +1 HP.', counter: 'Dồn Combo hạ dứt điểm trong 1–2 lượt.' },
  'slime-golden-hour':  { code: 'slime-golden-hour',    rank: 2, name: 'Slime Giáp Vàng',   hp: 3, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 38, armor: 1, goldBonus: 20, img: '/assets/Monster2D/Slime/slime-golden-hour.png', json: '/assets/Monster2D/Slime/slime-golden-hour.json', vfx: 'ground_slam',        impactVfx: 'coin_spin', skill: 'Có 1 tầng Giáp Vàng; hạ xong rơi thưởng thêm +20G!', counter: 'Phá giáp bằng 1 đòn rồi dồn sát thương.' },
  'frog-glacial-blue':  { code: 'frog-glacial-blue',    rank: 2, name: 'Ếch Băng Tốc',      hp: 3, timer: 1, dmg: 1, attackStyle: 'melee',  hopArc: 52, cutSec: 10, img: '/assets/Monster2D/Frog/frog-glacial-blue.png', json: '/assets/Monster2D/Frog/frog-glacial-blue.json', vfx: 'sword_slash_blue',   impactVfx: 'ice_spikes', skill: 'Bật nhảy đánh mỗi lượt (⏱️ 1) & cắt 10s lượt kế.', counter: 'Dùng Iron Thorn Ring phản 2 DMG hoặc hạ sớm.' },
  skeleton_swordsman:   { code: 'skeleton_swordsman',   rank: 2, name: 'Xương Kiếm Sĩ',     hp: 3, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 12, taunt: true, img: '/assets/Monster2D/skeleton_swordsman/idle.png', vfx: 'sword_slash_blue',   skill: 'Khiêu Khích (Taunt) lao tới chém cận chiến.', counter: 'Dùng Xạ Thủ/Pháp Sư bắn xuyên hoặc Iron Bear Trap.' },
  echo_bat:             { code: 'echo_bat',             rank: 2, name: 'Dơi Sóng Âm',       hp: 3, timer: 2, dmg: 1, attackStyle: 'ranged', flying: true, shuffleTiles: true, img: '/assets/Monster2D/Bat/bat.png', json: '/assets/Monster2D/Bat/bat.json', vfx: 'arcane_beam_pink', impactVfx: 'thunderclap', skill: 'Bay né 50% cận chiến & hú sóng âm xáo trộn lại khay chữ cái!', counter: 'Thợ Săn Bẫy kéo xuống đất, Xạ Thủ/Pháp Sư bắn xuyên bay.' },
  cave_snake:           { code: 'cave_snake',           rank: 2, name: 'Rắn Hang Độc',      hp: 3, timer: 1, dmg: 1, attackStyle: 'melee',  hopArc: 12, poison: true, pierceScarecrow: true, img: '/assets/Monster2D/Snake/snake.png', json: '/assets/Monster2D/Snake/snake.json', vfx: 'sword_slash_green', impactVfx: 'toxic_puddle', skill: 'Trườn cực nhanh đánh mỗi lượt (⏱️ 1), cắn xuyên Bù Nhìn & gây Độc!', counter: 'Mục Sư thanh tẩy, Green Antidote hoặc hạ sớm.' },
  spore_mushroom:       { code: 'spore_mushroom',       rank: 2, name: 'Nấm Bào Tử Ngủ',    hp: 3, timer: 2, dmg: 1, attackStyle: 'ranged', hideChar: true, poison: true, img: '/assets/Monster2D/Mushroom/spore_mushroom.png', json: '/assets/Monster2D/Mushroom/spore_mushroom.json', vfx: 'arcane_missiles_green', impactVfx: 'smoke_bomb', skill: 'Phun bào tử tầm xa vừa gây Trúng Độc vừa che ẩn 1 chữ cái trên ô đáp án!', counter: 'Mục Sư thanh tẩy, Green Antidote hoặc True Sight Eye.' },

  // === CẤP 3: HIỂM HỌA (+40G • +26 EXP) ===
  jellyfish:            { code: 'jellyfish',            rank: 3, name: 'Sứa Điện',          hp: 3, timer: 2, dmg: 1, attackStyle: 'ranged', thorns: true, img: '/assets/Monster2D/Jellyfish/jellyfish.png',  json: '/assets/Monster2D/Jellyfish/jellyfish.json',         vfx: 'arcane_beam_blue',   impactVfx: 'zap_hit', skill: 'Phóng tia điện tầm xa & Phản Sốc Điện (-1 HP cận chiến).', counter: 'Xạ Thủ/Pháp Sư đánh xa hoặc Khiên Thánh Hộ Vệ.' },
  eyeball:              { code: 'eyeball',              rank: 3, name: 'Mắt Quỷ',           hp: 3, timer: 2, dmg: 1, attackStyle: 'ranged', blind: true, pierceScarecrow: true, img: '/assets/Monster2D/Eye/eyeball.png', json: '/assets/Monster2D/Eye/eyeball.json', vfx: 'arcane_beam',        impactVfx: 'implosion', skill: 'Bắn tia laser tầm xa xuyên Bù Nhìn & làm mờ gợi ý 1 lượt.', counter: 'Uống Antidote hoặc bấm nút Gợi ý VN [H].' },
  'flying-skull':       { code: 'flying-skull',         rank: 3, name: 'Đầu Lâu Bay',       hp: 3, timer: 2, dmg: 1, attackStyle: 'ranged', flying: true, img: '/assets/Monster2D/Skull/flying-skull.png',   json: '/assets/Monster2D/Skull/flying-skull.json',          vfx: 'meteor',             impactVfx: 'small_explosion', skill: 'Trên không phóng thiên thạch (né 50% cận chiến).', counter: 'Xạ Thủ/Pháp Sư bắn trúng 100%, hoặc Iron Bear Trap.' },
  'flying-skull-glacial-blue': { code: 'flying-skull-glacial-blue', rank: 3, name: 'Đầu Lâu Băng', hp: 3, timer: 2, dmg: 1, attackStyle: 'ranged', flying: true, cutSec: 10, img: '/assets/Monster2D/Skull/flying-skull-glacial-blue.png', json: '/assets/Monster2D/Skull/flying-skull-glacial-blue.json', vfx: 'meteor_blue',        impactVfx: 'icicle_fall', skill: 'Bay phóng thiên thạch băng & cắt 10s.', counter: 'Dùng Xạ Thủ, Pháp Sư hoặc Bear Trap.' },
  'ghost-glacial-blue': { code: 'ghost-glacial-blue',   rank: 3, name: 'Bóng Ma Băng',      hp: 3, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 8,  trailColor: 'rgba(56,189,248,0.45)',  stealth: true, cutSec: 10, img: '/assets/Monster2D/Ghost/ghost-glacial-blue.png', json: '/assets/Monster2D/Ghost/ghost-glacial-blue.json', vfx: 'frost_breath',       impactVfx: 'ice_shatter', skill: 'Lướt tàng hình áp sát & cắt 10s khi tấn công.', counter: 'Dùng True Sight Eye ép hiện hình.' },
  'ghost-neon-pink':    { code: 'ghost-neon-pink',      rank: 3, name: 'Bóng Ma Hút Hồn',   hp: 3, timer: 2, dmg: 1, attackStyle: 'melee',  hopArc: 8,  trailColor: 'rgba(244,114,182,0.45)', stealth: true, lifesteal: true, img: '/assets/Monster2D/Ghost/ghost-neon-pink.png', json: '/assets/Monster2D/Ghost/ghost-neon-pink.json', vfx: 'sword_pink',         impactVfx: 'arcane_missiles_pink', skill: 'Lướt tàng hình áp sát & hút máu hồi +1 HP.', counter: 'Dùng True Sight Eye rồi dồn sát thương.' },
  illusion_moth:        { code: 'illusion_moth',        rank: 3, name: 'Bướm Ảo Giác',      hp: 3, timer: 2, dmg: 1, attackStyle: 'ranged', flying: true, blind: true, hideChar: true, img: '/assets/Monster2D/Moth/butterfly.png', json: '/assets/Monster2D/Moth/butterfly.json', vfx: 'arcane_missiles_pink', impactVfx: 'smoke_bomb', skill: 'Bay rắc phấn ảo giác vừa làm mờ gợi ý VN vừa ẩn 1 chữ cái!', counter: 'Mục Sư giải sạch bùa, True Sight Eye hoặc Thợ Săn Bẫy.' },
  flame_raven:          { code: 'flame_raven',          rank: 3, name: 'Quạ Lửa Hang',      hp: 4, timer: 2, dmg: 1, attackStyle: 'ranged', flying: true, burn: true, img: '/assets/Monster2D/Raven/bird.png', json: '/assets/Monster2D/Raven/bird.json', vfx: 'fireball', impactVfx: 'brazier', skill: 'Bay né 50% cận chiến & phóng cầu lửa gây Thiêu Đốt (-1 HP lượt sau).', counter: 'Thợ Săn Bẫy, Xạ Thủ hoặc Mục Sư dập lửa.' },

  // === CẤP 4: ÁC MỘNG (+65G • +42 EXP) ===
  'jellyfish-glacial-blue': { code: 'jellyfish-glacial-blue', rank: 4, name: 'Sứa Điện Băng', hp: 4, timer: 2, dmg: 1, attackStyle: 'ranged', thorns: true, cutSec: 10, img: '/assets/Monster2D/Jellyfish/jellyfish-glacial-blue.png', json: '/assets/Monster2D/Jellyfish/jellyfish-glacial-blue.json', vfx: 'ice_lance',          impactVfx: 'thunderclap', skill: 'Phóng thương điện băng tầm xa, phản điện & cắt 10s.', counter: 'Đánh tầm xa hoặc bật Khiên Mai Rùa.' },
  'flying-skull-toxic-green':  { code: 'flying-skull-toxic-green',  rank: 4, name: 'Đầu Lâu Độc',  hp: 4, timer: 2, dmg: 1, attackStyle: 'ranged', flying: true, poison: true, img: '/assets/Monster2D/Skull/flying-skull-toxic-green.png', json: '/assets/Monster2D/Skull/flying-skull-toxic-green.json', vfx: 'meteor_green',       impactVfx: 'toxic_puddle', skill: 'Bay phóng cầu độc (-1 HP) & né 50% cận chiến.', counter: 'Bắn xa & mang Green Antidote.' },
  'flying-skull-arcane-violet':{ code: 'flying-skull-arcane-violet',rank: 4, name: 'Đầu Lâu Tím',  hp: 4, timer: 2, dmg: 1, attackStyle: 'ranged', flying: true, hideChar: true, img: '/assets/Monster2D/Skull/flying-skull-arcane-violet.png', json: '/assets/Monster2D/Skull/flying-skull-arcane-violet.json', vfx: 'meteor_purple',      impactVfx: 'implosion', skill: 'Bay phóng cầu tím & ẩn 1 ký tự ô chữ.', counter: 'True Sight Eye hoặc bắn xa hạ nhanh.' },
  shadow_mage:          { code: 'shadow_mage',          rank: 4, name: 'Pháp Sư Bóng Tối',  hp: 4, timer: 2, dmg: 1, attackStyle: 'ranged', hideChar: true, img: '/assets/Monster2D/shadow_mage/shadow_mage.png', vfx: 'arcane_missiles',    impactVfx: 'implosion', skill: 'Bắn đạn bóng tối tầm xa & che ẩn 1 ký tự trên ô chữ.', counter: 'Đoán theo ngữ cảnh hoặc dùng True Sight Eye.' },
  cave_mimic:           { code: 'cave_mimic',           rank: 4, name: 'Rương Giả Tham Lam',hp: 4, timer: 3, dmg: 2, attackStyle: 'melee',  hopArc: 26, armor: 1, goldBonus: 40, img: '/assets/Monster2D/Mimic/cave_mimic.png', json: '/assets/Monster2D/Mimic/cave_mimic.json', vfx: 'ground_slam', impactVfx: 'coin_spin', skill: 'Có 1 tầng Giáp, đớp cực đau 2 DMG mỗi 3 lượt — hạ xong thưởng thêm +40G!', counter: 'Thợ Rèn phá giáp (+1 DMG), Giả Kim Sư (Axit) hoặc Piercing Arrow.' },
  crystal_golem:        { code: 'crystal_golem',        rank: 4, name: 'Golem Pha Lê',      hp: 5, timer: 3, dmg: 1, attackStyle: 'ranged', armor: 2, blind: true, maxDmgPerHit: 1, img: '/assets/Monster2D/Golem/crystal_golem.png', json: '/assets/Monster2D/Golem/crystal_golem.json', vfx: 'arcane_beam_blue', impactVfx: 'ground_slam', skill: 'Có 2 Giáp Pha Lê & Kết Giới (nhận tối đa 1 DMG đòn thường) + gây Mù gợi ý!', counter: 'Thợ Rèn phá sạch giáp, Giả Kim Sư (Axit) hoặc Pháp Sư Phép Thuần.' },

  // === CẤP 5: TRÙM SỬ THI (+150G~300G • +100~220 EXP) ===
  fire_worm_miniboss:   { code: 'fire_worm_miniboss',   rank: 5, dropGold: 150, dropExp: 100, name: 'Giun Lửa Hang Sâu', hp: 12, timer: 2, dmg: 2, attackStyle: 'ranged', boss: true, burn: true, cutSec: 10, img: '/assets/Monster2D/FireWorm/fire_worm.png', json: '/assets/Monster2D/FireWorm/fire_worm.json', vfx: 'fireball', impactVfx: 'brazier', skill: 'Tiểu Boss! Phun cầu lửa gây 2 DMG + Thiêu Đốt & nung nóng cắt 10s lượt kế!', counter: 'Mang Bí Ngô/Dưa Hấu, Mục Sư dập lửa, Nhạc Công +10s hoặc Giả Kim Sư bào máu.' },
  stone_dragon_boss:    { code: 'stone_dragon_boss',    rank: 5, dropGold: 300, dropExp: 220, name: 'Rồng Đá Cổ Đại',    hp: 25, timer: 2, dmg: 2, attackStyle: 'ranged', boss: true, burn: true, img: '/assets/Monster2D/stone_dragon_boss/stone_dragon_boss.png', vfx: 'fireball',           impactVfx: 'fire_breath', skill: 'Trùm Sử Thi! Thổi Lửa, Thiên Thạch & Bão Lửa (2 DMG). 70%/35% HP bật Giáp Đá. <40% HP Cuồng Nộ!', counter: 'Mang Bí Ngô/Dưa Hấu, Piercing Arrow phá giáp & Blood Rage dồn!' },
};

// 5 Cấp Độ Hang Động (Mỗi cấp độ 5 màn = Tổng 25 Màn!)
export const STAGE_TIERS = [
  { id: 'easy',   label: 'Dễ',         range: [1, 5],   color: '#2e7d32', bg: '#e6f5d8', icon: '🌿' },
  { id: 'medium', label: 'Trung bình', range: [6, 10],  color: '#0369a1', bg: '#dff2fe', icon: '⚔️' },
  { id: 'hard',   label: 'Khó',        range: [11, 15], color: '#b45309', bg: '#fef3c7', icon: '🔥' },
  { id: 'vhard',  label: 'Siêu khó',  range: [16, 20], color: '#b91c1c', bg: '#fee2e2', icon: '💀' },
  { id: 'epic',   label: 'Sử thi',     range: [21, 25], color: '#7e22ce', bg: '#f3e8ff', icon: '🐉' },
];

// 25 Màn Đấu Multi-Wave chia đều 5 bậc (Mỗi bậc 5 màn: Dễ -> Trung bình -> Khó -> Siêu khó -> Sử thi!)
export const STAGES = [
  // --- BẬC 1: DỄ (Màn 1 -> 5) — Quái Cấp 1 & 2, 2–3 đợt ---
  { id: 1,  tierId: 'easy',   tier: 'Dễ',         bg: '/assets/CaveRef/stages/stage_01.png?v=2', gold: 50,   exp: 25,   waves: [['slime'], ['slime-glacial-blue', 'frog']] },
  { id: 2,  tierId: 'easy',   tier: 'Dễ',         bg: '/assets/CaveRef/stages/stage_02.png', gold: 65,   exp: 35,   waves: [['cave_spider', 'slime'], ['goblin_thief', 'explosive_shroom']] },
  { id: 3,  tierId: 'easy',   tier: 'Dễ',         bg: '/assets/CaveRef/stages/stage_03.png', gold: 80,   exp: 45,   waves: [['slime-toxic-green', 'wisp'], ['frog', 'cave_spider', 'slime']] },
  { id: 4,  tierId: 'easy',   tier: 'Dễ',         bg: '/assets/CaveRef/stages/stage_04.png', gold: 95,   exp: 55,   waves: [['skeleton_swordsman', 'slime'], ['echo_bat', 'goblin_thief'], ['slime-golden-hour', 'explosive_shroom']] },
  { id: 5,  tierId: 'easy',   tier: 'Dễ',         bg: '/assets/CaveRef/stages/stage_05.png', gold: 115,  exp: 65,   waves: [['cave_spider', 'cave_snake'], ['slime-neon-pink', 'wisp'], ['skeleton_swordsman', 'frog-glacial-blue']] },

  // --- BẬC 2: TRUNG BÌNH (Màn 6 -> 10) — Quái Cấp 2 & 3, 3 đợt ---
  { id: 6,  tierId: 'medium', tier: 'Trung bình', bg: '/assets/CaveRef/stages/stage_06.png', gold: 140,  exp: 80,   waves: [['ghost', 'echo_bat'], ['spore_mushroom', 'goblin_thief'], ['skeleton_swordsman', 'slime-golden-hour']] },
  { id: 7,  tierId: 'medium', tier: 'Trung bình', bg: '/assets/CaveRef/stages/stage_07.png', gold: 165,  exp: 95,   waves: [['jellyfish', 'cave_snake'], ['eyeball', 'wisp'], ['ghost', 'spore_mushroom', 'frog-glacial-blue']] },
  { id: 8,  tierId: 'medium', tier: 'Trung bình', bg: '/assets/CaveRef/cave_bg_04.png', gold: 190,  exp: 110,  waves: [['flying-skull', 'echo_bat'], ['illusion_moth', 'cave_snake'], ['skeleton_swordsman', 'jellyfish', 'wisp']] },
  { id: 9,  tierId: 'medium', tier: 'Trung bình', bg: '/assets/CaveRef/stages/stage_09.png', gold: 215,  exp: 125,  waves: [['ghost-glacial-blue', 'spore_mushroom'], ['flame_raven', 'explosive_shroom'], ['eyeball', 'flying-skull-glacial-blue', 'goblin_thief']] },
  { id: 10, tierId: 'medium', tier: 'Trung bình', bg: '/assets/CaveRef/cave_bg_06.png', gold: 250,  exp: 145,  waves: [['skeleton_swordsman', 'wisp', 'echo_bat'], ['ghost-neon-pink', 'flame_raven'], ['cave_mimic', 'jellyfish', 'eyeball']] },

  // --- BẬC 3: KHÓ (Màn 11 -> 15) — Quái Cấp 3 & 4 + Tiểu Boss Giun Lửa Màn 15, 3–4 đợt ---
  { id: 11, tierId: 'hard',   tier: 'Khó',        bg: '/assets/CaveRef/cave_bg_07.png', gold: 280,  exp: 165,  waves: [['shadow_mage', 'cave_snake'], ['flying-skull-toxic-green', 'wisp'], ['crystal_golem', 'illusion_moth', 'spore_mushroom']] },
  { id: 12, tierId: 'hard',   tier: 'Khó',        bg: '/assets/CaveRef/cave_bg_08.png', gold: 310,  exp: 185,  waves: [['jellyfish-glacial-blue', 'ghost-glacial-blue'], ['flame_raven', 'cave_mimic'], ['crystal_golem', 'shadow_mage', 'goblin_thief']] },
  { id: 13, tierId: 'hard',   tier: 'Khó',        bg: '/assets/CaveRef/cave_bg_07.png', gold: 345,  exp: 205,  waves: [['skeleton_swordsman', 'flying-skull-arcane-violet'], ['ghost-neon-pink', 'jellyfish-glacial-blue'], ['shadow_mage', 'wisp', 'explosive_shroom'], ['crystal_golem', 'flame_raven', 'cave_snake']] },
  { id: 14, tierId: 'hard',   tier: 'Khó',        bg: '/assets/CaveRef/cave_bg_08.png', gold: 380,  exp: 230,  waves: [['flying-skull-toxic-green', 'spore_mushroom', 'wisp'], ['ghost-glacial-blue', 'illusion_moth', 'eyeball'], ['cave_mimic', 'jellyfish-glacial-blue', 'cave_snake'], ['crystal_golem', 'shadow_mage', 'flying-skull-arcane-violet']] },
  { id: 15, tierId: 'hard',   tier: 'Khó',        bg: '/assets/CaveRef/cave_bg_09.png', gold: 450,  exp: 270,  isBossStage: true, waves: [['skeleton_swordsman', 'flame_raven', 'goblin_thief'], ['crystal_golem', 'wisp', 'cave_mimic'], ['shadow_mage', 'flying-skull-toxic-green', 'explosive_shroom'], ['fire_worm_miniboss', 'flame_raven']] },

  // --- BẬC 4: SIUUU KHÓ (Màn 16 -> 20) — Quái Cấp 3 & 4 đông, 4 đợt + Tiểu Boss Màn 20 ---
  { id: 16, tierId: 'vhard',  tier: 'Siêu khó',  bg: '/assets/CaveRef/cave_bg_09.png', gold: 490,  exp: 300,  waves: [['crystal_golem', 'cave_snake', 'explosive_shroom'], ['ghost-neon-pink', 'jellyfish-glacial-blue', 'wisp'], ['shadow_mage', 'illusion_moth', 'spore_mushroom'], ['crystal_golem', 'flying-skull-arcane-violet', 'flame_raven']] },
  { id: 17, tierId: 'vhard',  tier: 'Siêu khó',  bg: '/assets/CaveRef/cave_bg_08.png', gold: 530,  exp: 330,  waves: [['skeleton_swordsman', 'shadow_mage', 'eyeball'], ['flying-skull-toxic-green', 'flame_raven', 'wisp'], ['cave_mimic', 'ghost-glacial-blue', 'jellyfish-glacial-blue'], ['crystal_golem', 'shadow_mage', 'cave_snake', 'goblin_thief']] },
  { id: 18, tierId: 'vhard',  tier: 'Siêu khó',  bg: '/assets/CaveRef/cave_bg_09.png', gold: 580,  exp: 360,  waves: [['ghost-neon-pink', 'illusion_moth', 'spore_mushroom', 'wisp'], ['crystal_golem', 'flying-skull-arcane-violet', 'explosive_shroom'], ['skeleton_swordsman', 'jellyfish-glacial-blue', 'flame_raven', 'cave_snake'], ['crystal_golem', 'shadow_mage', 'cave_mimic', 'flying-skull-toxic-green']] },
  { id: 19, tierId: 'vhard',  tier: 'Siêu khó',  bg: '/assets/CaveRef/cave_bg_10.png', gold: 640,  exp: 400,  waves: [['skeleton_swordsman', 'crystal_golem', 'wisp'], ['ghost-glacial-blue', 'ghost-neon-pink', 'shadow_mage', 'eyeball'], ['flying-skull-toxic-green', 'flying-skull-arcane-violet', 'flame_raven', 'illusion_moth'], ['crystal_golem', 'jellyfish-glacial-blue', 'cave_mimic', 'shadow_mage']] },
  { id: 20, tierId: 'vhard',  tier: 'Siêu khó',  bg: '/assets/CaveRef/cave_bg_10.png', gold: 750,  exp: 460,  isBossStage: true, waves: [['crystal_golem', 'flame_raven', 'explosive_shroom'], ['shadow_mage', 'jellyfish-glacial-blue', 'wisp', 'spore_mushroom'], ['skeleton_swordsman', 'ghost-neon-pink', 'flying-skull-arcane-violet', 'cave_mimic'], ['fire_worm_miniboss', 'crystal_golem', 'wisp']] },

  // --- BẬC 5: SỬ THI (Màn 21 -> 25) — Đội hình Ác Mộng + Boss Liên Hoàn + FINAL BOSS Rồng Đá Màn 25 ---
  { id: 21, tierId: 'epic',   tier: 'Sử thi',     bg: '/assets/CaveRef/cave_bg_10.png', gold: 820,  exp: 520,  waves: [['crystal_golem', 'shadow_mage', 'jellyfish-glacial-blue', 'wisp'], ['ghost-neon-pink', 'flying-skull-toxic-green', 'flame_raven', 'cave_snake'], ['skeleton_swordsman', 'crystal_golem', 'illusion_moth', 'cave_mimic'], ['shadow_mage', 'flying-skull-arcane-violet', 'crystal_golem', 'explosive_shroom']] },
  { id: 22, tierId: 'epic',   tier: 'Sử thi',     bg: '/assets/CaveRef/cave_bg_09.png', gold: 900,  exp: 580,  isBossStage: true, waves: [['crystal_golem', 'cave_mimic', 'wisp', 'goblin_thief'], ['ghost-glacial-blue', 'shadow_mage', 'flying-skull-arcane-violet', 'eyeball'], ['jellyfish-glacial-blue', 'flame_raven', 'spore_mushroom', 'cave_snake'], ['fire_worm_miniboss', 'shadow_mage', 'jellyfish-glacial-blue']] },
  { id: 23, tierId: 'epic',   tier: 'Sử thi',     bg: '/assets/CaveRef/cave_bg_10.png', gold: 1000, exp: 650,  isBossStage: true, waves: [['skeleton_swordsman', 'crystal_golem', 'wisp'], ['ghost-neon-pink', 'illusion_moth', 'flying-skull-toxic-green', 'flame_raven'], ['cave_mimic', 'shadow_mage', 'jellyfish-glacial-blue', 'explosive_shroom'], ['crystal_golem', 'flying-skull-arcane-violet', 'spore_mushroom', 'wisp'], ['fire_worm_miniboss', 'crystal_golem', 'flame_raven']] },
  { id: 24, tierId: 'epic',   tier: 'Sử thi',     bg: '/assets/CaveRef/cave_bg_10.png', gold: 1150, exp: 750,  isBossStage: true, waves: [['crystal_golem', 'shadow_mage', 'ghost-neon-pink', 'wisp'], ['skeleton_swordsman', 'jellyfish-glacial-blue', 'flying-skull-arcane-violet', 'cave_snake'], ['cave_mimic', 'flame_raven', 'illusion_moth', 'explosive_shroom'], ['crystal_golem', 'shadow_mage', 'flying-skull-toxic-green', 'wisp'], ['stone_dragon_boss', 'wisp']] },
  { id: 25, tierId: 'epic',   tier: 'Sử thi',     bg: '/assets/CaveRef/cave_bg_10.png', gold: 1500, exp: 1000, isBossStage: true, isFinalBoss: true, waves: [['skeleton_swordsman', 'crystal_golem', 'goblin_thief', 'cave_snake'], ['ghost-neon-pink', 'jellyfish-glacial-blue', 'flame_raven', 'spore_mushroom'], ['crystal_golem', 'shadow_mage', 'cave_mimic', 'illusion_moth'], ['fire_worm_miniboss', 'wisp', 'flying-skull-toxic-green'], ['stone_dragon_boss', 'wisp', 'flying-skull-arcane-violet']] },
];

export function getEffectiveCropHp(roleId, cropKey) {
  const c = CROPS.find(x => x.key === cropKey);
  if (!c) return 1;
  const fav = ROLES[roleId]?.favorite === cropKey;
  return c.hp + (fav ? 1 : 0);
}

export function validateRoleLoadout(roleId, cropKeys) {
  if (!cropKeys || cropKeys.length !== 3) return { ok: false, msg: 'Cần chọn đủ 3 ô nông sản làm máu!' };
  const role = ROLES[roleId] || ROLES.Farmer;
  let pumpkins = 0;
  for (const k of cropKeys) {
    if (k === 'pumpkin') pumpkins++;
    if (role.banned?.includes(k)) {
      const cName = CROPS.find(x => x.key === k)?.nameVi || k;
      return { ok: false, msg: `${role.nameVi} bị CẤM mang ${cName}!` };
    }
  }
  if (role.maxPumpkins && pumpkins > role.maxPumpkins)
    return { ok: false, msg: `${role.nameVi} chỉ được mang tối đa ${role.maxPumpkins} Bí Ngô!` };
  return { ok: true, msg: '' };
}
