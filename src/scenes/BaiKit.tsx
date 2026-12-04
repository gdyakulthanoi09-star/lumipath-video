// Bộ dùng chung cho video các bài học: mốc từ, logo, phụ đề, thẻ, hình minh họa.
import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, FPS} from '../lib/tokens';
import {cl, easeInOut, ramp, spr} from '../lib/anim';
import {McBox} from '../lib/debug';

type Word = {w: string; s: number; e: number};
export type Vo = {words: Word[]; subs: {text: string; s: number; e: number}[]}[];
export type Tl = {total: number; scenes: {start: number; voice: number; end: number}[]};
export const fr = (s: number) => Math.round(s * FPS);
const norm = (s: string) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}.]/gu, '').replace(/\.+$/, '');
export const ACC = ['#0f9f8f', '#2b7fd4', '#6a4fd8', '#d9822b'];

export const makeTimes = (vo: Vo, tl: Tl) => ({
  // Khung hình của từ thứ n (từ 0) khớp needle trong cảnh i (từ 1).
  at: (i: number, needle: string, n = 0): number => {
    const k = norm(needle);
    let c = 0;
    for (const w of vo[i - 1].words) if (norm(w.w) === k) { if (c === n) return fr(tl.scenes[i - 1].voice + w.s); c++; }
    throw new Error('Không thấy từ "' + needle + '" #' + n + ' ở cảnh ' + i);
  },
  st: (i: number) => fr(tl.scenes[i - 1].start),
  en: (i: number) => fr(tl.scenes[i - 1].end),
});

export const Brand: React.FC = () => <Img src={staticFile('img/lumipath-logo-ngang.svg')} style={{position: 'absolute', left: 260, top: 10, height: 42}} />;

export const Subtitles: React.FC<{vo: Vo; tl: Tl}> = ({vo, tl}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let cur: {text: string; s: number} | null = null;
  vo.forEach((r, i) => r.subs.forEach((s, k) => {
    const v = tl.scenes[i].voice;
    const a = v + s.s;
    const last = v + s.e + 0.6;
    const nxt = r.subs[k + 1] ? v + r.subs[k + 1].s : last;
    if (t >= a - 0.05 && t < Math.min(nxt, last)) cur = {text: s.text, s: a};
  }));
  if (!cur) return null;
  const c = cur as {text: string; s: number};
  const p = interpolate(t, [c.s - 0.05, c.s + 0.12], [0, 1], cl);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, height: 150, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <McBox kind="text" allowOverlap style={{maxWidth: 1240, padding: '10px 28px', borderRadius: 16, background: 'rgba(14,22,36,0.82)', color: '#fff', fontFamily: FONT, fontWeight: 500, fontSize: 36, lineHeight: 1.35, textAlign: 'center', opacity: p}}>{c.text}</McBox>
    </div>
  );
};

export const Tile: React.FC<{at: number; n: string; title: string; note?: string; color: string; w?: number}> = ({at: a, n, title, note, color, w = 330}) => {
  const f = useCurrentFrame();
  const s = spr(f, a, {damping: 13, stiffness: 160, mass: 0.6});
  return (
    <McBox kind="block" style={{width: w, padding: '26px 28px', boxSizing: 'border-box', borderRadius: 26, background: '#fff', boxShadow: '0 18px 44px rgba(20,40,80,0.10)', borderTop: '6px solid ' + color, opacity: ramp(f, a, 10), transform: 'translateY(' + (1 - s) * 40 + 'px) scale(' + (0.9 + 0.1 * s) + ')'}}>
      <div style={{width: 54, height: 54, borderRadius: 16, background: color, color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16}}>{n}</div>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.ink, lineHeight: 1.28}}>{title}</div>
      {note && <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 26, color: C.muted, marginTop: 10, lineHeight: 1.38}}>{note}</div>}
    </McBox>
  );
};
export const Row: React.FC<{children: React.ReactNode; gap?: number; align?: string}> = ({children, gap = 30, align = 'stretch'}) => <div style={{display: 'flex', alignItems: align, justifyContent: 'center', gap}}>{children}</div>;
export const Body: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 40}) => (
  <div style={{position: 'absolute', left: 96, right: 96, top: 80, bottom: 190, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap}}>{children}</div>
);
export const Fade: React.FC<{at: number; out?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, out, children, style}) => {
  const f = useCurrentFrame();
  const s = spr(f, a, {damping: 14, stiffness: 150, mass: 0.6});
  const o = ramp(f, a, 10) * (out !== undefined ? 1 - ramp(f, out, 8) : 1);
  return <div style={{opacity: o, transform: 'translateY(' + (1 - s) * 30 + 'px)', ...style}}>{children}</div>;
};
export const Box3: React.FC<{children: React.ReactNode; w?: number; color?: string; style?: React.CSSProperties}> = ({children, w, color = '#d5dde8', style}) => (
  <McBox kind="block" style={{width: w, boxSizing: 'border-box', padding: '26px 30px', borderRadius: 26, background: '#fff', border: '3px solid ' + color, boxShadow: '0 18px 44px rgba(20,40,80,0.10)', fontFamily: FONT, color: C.ink, ...style}}>{children}</McBox>
);
export const Arrow: React.FC<{at: number; w?: number}> = ({at: a, w = 100}) => {
  const f = useCurrentFrame();
  const p = ramp(f, a, 14);
  return (
    <svg width={w} height={44} style={{opacity: p, flexShrink: 0}}>
      <line x1={4} y1={22} x2={4 + (w - 22) * p} y2={22} stroke={ACC[1]} strokeWidth={6} strokeLinecap="round" />
      <path d={'M' + (w - 26) + ' 8 L' + (w - 6) + ' 22 L' + (w - 26) + ' 36'} fill="none" stroke={ACC[1]} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.9 ? 1 : 0} />
    </svg>
  );
};
export const typed = (f: number, a: number, text: string, cps: number) => text.slice(0, Math.max(0, Math.floor(((f - a) / FPS) * cps)));
export const Key: React.FC<{at: number; label: string}> = ({at: a, label}) => {
  const f = useCurrentFrame();
  const d = interpolate(f, [a, a + 5, a + 14], [0, 1, 0], {...cl, easing: easeInOut});
  return <div style={{padding: '18px 34px', borderRadius: 18, background: '#fff', border: '3px solid #c8d2df', borderBottomWidth: 9 - 6 * d, transform: 'translateY(' + 6 * d + 'px)', fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.ink, boxShadow: d > 0 ? '0 0 26px rgba(43,127,212,0.55)' : '0 12px 26px rgba(20,40,80,0.12)'}}>{label}</div>;
};
// Ghi rõ hình vẽ, không phải ảnh chụp.
export const Minh: React.FC<{at: number; text?: string}> = ({at: a, text = 'Hình minh họa do Lumipath vẽ. Màn hình thật có thể khác đôi chút.'}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 0, right: 0, top: 866, textAlign: 'center', fontFamily: FONT, fontWeight: 500, fontSize: 22, color: C.muted, opacity: ramp(f, a, 12)}}>{text}</div>;
};
