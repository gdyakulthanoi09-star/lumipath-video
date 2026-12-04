// Bộ dựng màn hình mô phỏng cho video bài học: khung cửa sổ, máy quay, con trỏ, đèn rọi, phụ đề theo từ, thanh chương.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Lora';
import {C, FONT, FPS} from '../lib/tokens';
import {cl, easeInOut, ramp, spr} from '../lib/anim';
import {McBox} from '../lib/debug';
import type {Tl, Vo} from './BaiKit';

loadFont('normal', {weights: ['400', '500', '600'], subsets: ['vietnamese', 'latin']});
export const SERIF = '"Lora", Georgia, serif';
export const U = {ink: '#1f1e1d', mute: '#77756f', line: '#e6e3dc', side: '#f7f5f1', bg: '#ffffff', bubble: '#f0eee8', acc: '#c6613f', teal: '#0f9f8f', blue: '#2b7fd4', red: '#e5484d', amber: '#f2b544', green: '#1f9d63'};
export const VW = 1440, VH = 810, BAR = 38, WX = 240, WY = 62;

// Mốc phải tăng dần: tự đẩy mốc trùng lên 1 khung.
export const kf = (f: number, pts: number[][], i: number) => {
  if (pts.length === 1) return pts[0][i];
  const xs: number[] = [];
  pts.forEach((p, n) => xs.push(n === 0 ? p[0] : Math.max(p[0], xs[n - 1] + 1)));
  return interpolate(f, xs, pts.map((p) => p[i]), {...cl, easing: easeInOut});
};

export type Spot = {x: number; y: number; w: number; h: number; at: number; out: number; label?: string; n?: string; side?: 'right' | 'left' | 'top' | 'bottom'; color?: string; nodim?: boolean; lx?: number};

export const Cua: React.FC<{children: React.ReactNode; win: number[][]; cam: number[][]; cur: number[][]; hide?: [number, number][]; clicks: number[]; spots: Spot[]; url: string; op?: number}> = ({children, win, cam, cur, hide = [], clicks, spots, url, op = 1}) => {
  const f = useCurrentFrame();
  const ws = kf(f, win, 1), wx = kf(f, win, 2), wy = kf(f, win, 3), ry = kf(f, win, 4), rx = kf(f, win, 5);
  const k = kf(f, cam, 1);
  const tx = Math.min(0, Math.max(VW - VW * k, VW / 2 - kf(f, cam, 2) * k));
  const ty = Math.min(0, Math.max(VH - VH * k, VH / 2 - kf(f, cam, 3) * k));
  const cx = kf(f, cur, 1), cy = kf(f, cur, 2);
  const curOn = !hide.some(([a, b]) => f >= a && f < b);
  const press = clicks.some((c) => f >= c && f < c + 6) ? 0.82 : 1;
  const live = spots.map((s) => ({s, o: ramp(f, s.at, 9) * (1 - ramp(f, s.out, 8))})).filter((x) => x.o > 0.01);
  const dim = live.filter((x) => !x.s.nodim).reduce((m, x) => Math.max(m, x.o), 0);
  return (
    <div style={{position: 'absolute', left: WX, top: WY, width: VW, height: VH + BAR, opacity: op, transform: `perspective(2200px) translate(${wx}px, ${wy}px) scale(${ws}) rotateY(${ry}deg) rotateX(${rx}deg)`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', background: '#fff', boxShadow: '0 34px 90px rgba(20,40,80,0.24), 0 2px 10px rgba(20,40,80,0.08)'}}>
        <div style={{height: BAR, display: 'flex', alignItems: 'center', gap: 9, padding: '0 18px', background: '#eef1f5', borderBottom: '1px solid #dfe5ec', boxSizing: 'border-box'}}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 12, height: 12, borderRadius: 6, background: c}} />)}
          <div style={{marginLeft: 14, padding: '2px 18px', borderRadius: 999, background: '#fff', fontFamily: FONT, fontSize: 16, fontWeight: 500, color: C.muted}}>{url}</div>
        </div>
        <div style={{position: 'absolute', left: 0, top: BAR, width: VW, height: VH, overflow: 'hidden', background: '#fff'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: VW, height: VH, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${k})`}}>
            {children}
            {dim > 0 && (
              <svg width={VW} height={VH} style={{position: 'absolute', left: 0, top: 0}}>
                <defs><mask id="den"><rect width={VW} height={VH} fill="#fff" />{live.map(({s, o}, i) => { const g = 8 + 10 * (1 - o); return <rect key={i} x={s.x - g} y={s.y - g} width={s.w + 2 * g} height={s.h + 2 * g} rx={14} fill="#000" fillOpacity={o} />; })}</mask></defs>
                <rect width={VW} height={VH} fill="#0e1628" fillOpacity={0.56 * dim} mask="url(#den)" />
              </svg>
            )}
            {live.map(({s, o}, i) => {
              const col = s.color ?? U.teal; const g = 8 + 10 * (1 - o); const pulse = 0.5 + 0.5 * Math.sin((f - s.at) / 9);
              const side = s.side ?? 'right';
              const pos: React.CSSProperties = side === 'right' ? {left: s.x + s.w + 24 + (s.lx ?? 0), top: s.y + s.h / 2, transform: 'translateY(-50%)'} : side === 'left' ? {right: VW - s.x + 24, top: s.y + s.h / 2, transform: 'translateY(-50%)'} : side === 'top' ? {left: s.x + s.w / 2, top: s.y - 22, transform: 'translate(-50%,-100%)'} : {left: s.x + s.w / 2, top: s.y + s.h + 22, transform: 'translateX(-50%)'};
              return (
                <React.Fragment key={'b' + i}>
                  <div style={{position: 'absolute', left: s.x - g, top: s.y - g, width: s.w + 2 * g, height: s.h + 2 * g, boxSizing: 'border-box', borderRadius: 14, border: '3.5px solid ' + col, boxShadow: `0 0 ${14 + 12 * pulse}px ${col}88`, opacity: o}} />
                  {s.label && <div style={{position: 'absolute', ...pos, display: 'flex', alignItems: 'center', gap: 10, padding: '7px 18px', borderRadius: 999, background: col, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 24, whiteSpace: 'nowrap', opacity: o}}>
                    {s.n && <span style={{width: 30, height: 30, borderRadius: 15, background: '#fff', color: col, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, fontWeight: 800}}>{s.n}</span>}{s.label}</div>}
                </React.Fragment>
              );
            })}
            {clicks.map((c) => {
              const p = interpolate(f, [c, c + 18], [0, 1], cl);
              if (f < c || p >= 1) return null;
              return <div key={c} style={{position: 'absolute', left: kf(c, cur, 1) - 44 * p, top: kf(c, cur, 2) - 44 * p, width: 88 * p, height: 88 * p, boxSizing: 'border-box', borderRadius: 88, border: `5px solid ${U.blue}`, background: 'rgba(43,127,212,0.12)', opacity: 1 - p}} />;
            })}
            {curOn && (
              <svg width={38} height={46} viewBox="0 0 20 24" style={{position: 'absolute', left: cx - 4, top: cy - 2, transform: `scale(${press / Math.sqrt(k)})`, transformOrigin: '0 0', filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.4))'}}>
                <path d="M2 1 L2 18 L6.6 14 L9.6 21 L12.6 19.7 L9.7 13 L16 13 Z" fill="#111" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
              </svg>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Phụ đề sáng theo từng từ đang đọc.
export const PhuDe: React.FC<{vo: Vo; tl: Tl}> = ({vo, tl}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  for (let i = 0; i < vo.length; i++) {
    const v = tl.scenes[i].voice; const r = vo[i];
    for (let k = 0; k < r.subs.length; k++) {
      const s = r.subs[k]; const a = v + s.s; const nxt = r.subs[k + 1] ? v + r.subs[k + 1].s : 1e9; const last = v + s.e + 0.6;
      if (t < a - 0.05 || t >= Math.min(nxt, last)) continue;
      const ws = r.words.filter((w) => w.s >= s.s - 0.001 && w.e <= s.e + 0.001);
      const p = interpolate(t, [a - 0.05, a + 0.12], [0, 1], cl);
      return (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 62, height: 96, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
          <McBox kind="text" allowOverlap style={{maxWidth: 1620, padding: '8px 28px', borderRadius: 16, background: 'rgba(14,22,36,0.88)', fontFamily: FONT, fontWeight: 600, fontSize: 36, lineHeight: 1.32, textAlign: 'center', opacity: p}}>
            {ws.map((w, j) => { const on = t >= v + w.s - 0.04 && t < v + (ws[j + 1]?.s ?? w.e + 1) - 0.04; const done = t >= v + w.s - 0.04; return <span key={j} style={{color: on ? '#ffd166' : done ? '#fff' : 'rgba(255,255,255,0.62)'}}>{w.w}{j < ws.length - 1 ? ' ' : ''}</span>; })}
          </McBox>
        </div>
      );
    }
  }
  return null;
};

// Thanh chương ở đáy: tên chương, phần đã xem.
export const Chuong: React.FC<{list: {name: string; from: number; to: number}[]}> = ({list}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 96, right: 96, bottom: 12, display: 'flex', gap: 10}}>
      {list.map((c, i) => {
        const p = interpolate(f, [c.from, c.to], [0, 1], cl); const on = f >= c.from && f < c.to;
        return (
          <div key={i} style={{flex: 1}}>
            <div style={{height: 6, borderRadius: 3, background: 'rgba(20,40,80,0.13)', overflow: 'hidden'}}><div style={{width: p * 100 + '%', height: '100%', background: U.teal}} /></div>
            <div style={{marginTop: 5, fontFamily: FONT, fontSize: 19, fontWeight: on ? 700 : 500, color: on ? C.ink : C.muted, textAlign: 'center', whiteSpace: 'nowrap'}}>{c.name}</div>
          </div>
        );
      })}
    </div>
  );
};

export const Phim: React.FC<{at: number; label: string; hold?: number; big?: boolean}> = ({at: a, label, hold = 12, big}) => {
  const f = useCurrentFrame();
  const d = interpolate(f, [a, a + 4, a + 4 + hold, a + 10 + hold], [0, 1, 1, 0], cl);
  return <div style={{padding: big ? '16px 36px' : '12px 26px', borderRadius: 16, background: d > 0.2 ? '#eaf6f4' : '#fff', border: '3px solid ' + (d > 0.2 ? U.teal : '#c8d2df'), borderBottomWidth: 9 - 6 * d, transform: `translateY(${6 * d}px)`, fontFamily: FONT, fontWeight: 700, fontSize: big ? 40 : 32, whiteSpace: 'nowrap', color: U.ink, boxShadow: '0 12px 26px rgba(20,40,80,0.14)'}}>{label}</div>;
};

// Thẻ nổi trên cửa sổ, trượt vào từ một phía.
export const Noi: React.FC<{at: number; out: number; x: number; y: number; w: number; dx?: number; dy?: number; pad?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, out, x, y, w, dx = 60, dy = 0, pad = '24px 28px', children, style}) => {
  const f = useCurrentFrame();
  if (f < a - 2 || f > out + 12) return null;
  const s = spr(f, a, {damping: 16, stiffness: 150, mass: 0.7}); const q = ramp(f, out, 10);
  return <McBox kind="block" allowOverlap style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: pad, borderRadius: 22, background: '#fff', boxShadow: '0 24px 60px rgba(20,40,80,0.22), 0 0 0 1px rgba(20,40,80,0.06)', fontFamily: FONT, color: U.ink, opacity: ramp(f, a, 8) * (1 - q), transform: `translate(${(1 - s) * dx + q * dx * 0.4}px, ${(1 - s) * dy}px)`, ...style}}>{children}</McBox>;
};

export const Buoc: React.FC<{at: number; out: number; n: string; text: string}> = ({at: a, out, n, text}) => {
  const f = useCurrentFrame();
  if (f < a - 2 || f > out + 10) return null;
  const s = spr(f, a, {damping: 14, stiffness: 160, mass: 0.6});
  return (
    <McBox kind="text" style={{position: 'absolute', right: 250, top: 9, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.ink, opacity: ramp(f, a, 8) * (1 - ramp(f, out, 8)), transform: `translateX(${(1 - s) * 30}px)`}}>
      <span style={{minWidth: 40, height: 40, padding: n.length > 2 ? '0 12px' : 0, boxSizing: 'border-box', borderRadius: 20, background: U.teal, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 22}}>{n}</span>{text}
    </McBox>
  );
};

const P: Record<string, string> = {
  plus: 'M10 4v12M4 10h12', search: 'M9 4a5 5 0 1 0 0 10a5 5 0 0 0 0-10zM13 13l4 4', proj: 'M4 8h12v8H4zM6 5h8', art: 'M4 5h7v9H4zM9 8h7v8H9z', clock: 'M10 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14zM10 6v4l3 2', des: 'M10 3a7 7 0 0 0 0 14c2 0 1-2 2-3s5 0 5-4a7 7 0 0 0-7-7zM7 8h.1M11 6.5h.1M13.5 9h.1', cus: 'M4 8h12v8H4zM8 8V5h4v3', clip: 'M7 11l5-5a2.4 2.4 0 0 1 3.4 3.4l-6.5 6.5a4 4 0 0 1-5.7-5.7L9 4.6', mic: 'M10 3a2 2 0 0 0-2 2v5a2 2 0 0 0 4 0V5a2 2 0 0 0-2-2zM5.5 9.5a4.5 4.5 0 0 0 9 0M10 14v3', wave: 'M4 9v2M7 7v6M10 5v10M13 7v6M16 9v2', ghost: 'M4.5 16V9a5.5 5.5 0 0 1 11 0v7l-2-1.5-1.8 1.5-1.7-1.5-1.7 1.5-1.8-1.5zM8 9h.1M12 9h.1', up: 'M10 16V5M5.5 9.5L10 5l4.5 4.5', retry: 'M15.5 8A6 6 0 1 0 16 11M16 4v4h-4', pen: 'M4 16l.8-3.4L13 4.4a1.7 1.7 0 0 1 2.5 2.5L7.3 15.2z', copy: 'M7 7h9v9H7zM4 12V4h9', say: 'M4 8v4h3l4 3V5L7 8zM13.5 7.5a4 4 0 0 1 0 5', pin: 'M8 3h4l-.5 5 2.5 2.5H6L8.500 8zM10 10.500V17', del: 'M4 6h12M8 6V4h4v2M6 6l.7 10h6.6L14 6', ren: 'M4 16l.8-3.4L13 4.4a1.7 1.7 0 0 1 2.5 2.5L7.3 15.2z', share: 'M10 12V4M6.500 7L10 3.500 13.500 7M4 12v4h12v-4', arc: 'M4 5h12v3H4zM5 8v8h10V8M8.500 11h3', down: 'M6 8l4 4 4-4', left: 'M12 5l-5 5 5 5', right: 'M8 5l5 5-5 5', chat: 'M4 5h12v9H9l-4 3v-3H4z', x: 'M5 5l10 10M15 5L5 15', file: 'M5 3h7l3 3v11H5zM12 3v3h3'};
export const Ic: React.FC<{n: string; s?: number; c?: string; w?: number}> = ({n, s = 22, c = U.ink, w = 1.5}) => <svg width={s} height={s} viewBox="0 0 20 20" style={{flexShrink: 0}}><path d={P[n]} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const Nen: React.FC<{o: number}> = ({o}) => (o > 0.01 ? <AbsoluteFill style={{background: `rgba(240,245,251,${0.93 * o})`}} /> : null);
