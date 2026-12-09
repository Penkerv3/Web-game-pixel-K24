// ============================================================================
// [MÔN 1: FRONT-END IN4529 Chương 4] AuthPixelModal.jsx — Đăng Ký & Đăng Nhập 100% Pixel
// Kết nối trực tiếp POST /api/auth/register & POST /api/auth/login (Môn 3 BackEnd).
// ============================================================================
import React, { useState } from 'react';
import { wordFarmApi } from '../services/wordFarmApi';
import { soundFx } from '../game/soundFx';
import PixelFxSprite from './PixelFxSprite';

export default function AuthPixelModal({ onSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    soundFx.keyClick();
    try {
      const snap = mode === 'login'
        ? await wordFarmApi.login(username, password)
        : await wordFarmApi.register(username, password, confirmPassword);
      soundFx.harvest();
      onSuccess(snap);
    } catch (err) {
      soundFx.hurt();
      setError(err.message || 'Có lỗi xảy ra, vui lòng kiểm tra lại!');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal-backdrop" style={{ background: 'url(/assets/CaveRef/cave_entrance_forest.png) center / cover no-repeat' }}>
      <div className="pixel-panel rpg-modal-shell" style={{ width: 'min(29rem, 92vw)', padding: '1rem 1.25rem 1.25rem', textAlign: 'center' }}>
        {/* Banner tiêu đề pixel RPG kèm ngôi sao pixelfx xoay sáng */}
        <div className="rpg-modal-banner" style={{ justifyContent: 'center', marginBottom: '0.8rem', padding: '0.45rem 0.65rem' }}>
          <img src="/assets/Hero2D/Farmer 2/Farmer/rotations/south-east.png" alt="Hero" style={{ width: '2.9rem', height: '2.9rem', imageRendering: 'pixelated' }} />
          <div style={{ textAlign: 'center' }}>
            <h1 className="rpg-modal-title" style={{ fontSize: '1.05rem' }}>WORD FARM PIXEL 2D</h1>
            <div className="rpg-modal-sub">Nông Trại Stardew • Chiến Đấu Học 100 Từ Vựng</div>
          </div>
          <PixelFxSprite
            imgSrc="/assets/Effect/Combat/Victory/power-star.png"
            jsonSrc="/assets/Effect/Combat/Victory/power-star.json"
            width="2.5rem"
            height="2.4rem"
            fps={24}
            loop={true}
          />
        </div>

        {/* 2 Tab Chuyển đổi Đăng Nhập / Đăng Ký 100% Pixel */}
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '0.85rem' }}>
          <button type="button" className={`px-btn ${mode === 'login' ? 'px-btn--gold' : 'px-btn--wood'}`} onClick={() => { setMode('login'); setError(''); }}>
            ĐĂNG NHẬP
          </button>
          <button type="button" className={`px-btn ${mode === 'register' ? 'px-btn--gold' : 'px-btn--wood'}`} onClick={() => { setMode('register'); setError(''); }}>
            ĐĂNG KÝ MỚI
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', textAlign: 'left' }}>
          <label style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.72rem' }}>
            TÊN TÀI KHOẢN (3–20 ký tự)
            <input className="px-input" value={username} onChange={e => setUsername(e.target.value)} placeholder="VD: trinh_pixel" autoFocus />
          </label>
          <label style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.72rem' }}>
            MẬT KHẨU (tối thiểu 8 ký tự)
            <input className="px-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
          </label>
          {mode === 'register' && (
            <label style={{ fontFamily: 'var(--font-pixel-title)', fontSize: '0.72rem' }}>
              XÁC NHẬN MẬT KHẨU
              <input className="px-input" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="••••••••" />
            </label>
          )}

          {error && (
            <div style={{ background: '#ffd6d6', border: '0.15rem solid #d64242', color: '#8f1b1b', padding: '0.4rem 0.6rem', fontSize: '1.05rem' }}>
              {error}
            </div>
          )}

          <button type="submit" disabled={busy} className="px-btn" style={{ marginTop: '0.3rem', padding: '0.6rem' }}>
            {busy ? 'ĐANG KẾT NỐI...' : (mode === 'login' ? 'VÀO NÔNG TRẠI [ENTER]' : 'TẠO TÀI KHOẢN (NÔNG DÂN)')}
          </button>
        </form>
      </div>
    </div>
  );
}
