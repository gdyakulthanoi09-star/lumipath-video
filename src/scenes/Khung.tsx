// Mảnh ghép dùng chung từ bài 6: thẻ khối, bong bóng hỏi đáp, tô sáng, chữ có ngoặc vuông.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FONT, FPS} from '../lib/tokens';
import {ramp, spr} from '../lib/anim';
import {SERIF, U} from './MoPhong';

export const OR = '#c9761c', PUR = '#6a4fd8';
export const V = (f: number, a: number, len = 10) => ramp(f, a, len);
export const S = (f: number, a: number) => spr(f, a, {damping: 12, stiffness: 170, mass: 0.6});
export const may = (f: number, a: number, t: string, cps = 30) => t.slice(0, Math.max(0, Math.floor(((f - a) / FPS) * cps)));
const hex = (o: number) => Math.round(Math.max(0, Math.min(1, o)) * 255).toString(16).padStart(2, '0');

export const Khoi: React.FC<{x: number; y: number; w: number; h?: number; at: number; c?: string; children: React.ReactNode; dx?: number; dy?: number; style?: React.CSSProperties}> = ({x, y, w, h, at: a, c, children, dx = 0, dy = 30, style}) => {
  const f = useCurrentFrame(); const s = S(f, a);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: '26px 32px', borderRadius: 28, background: '#fff', borderTop: c ? `10px solid ${c}` : undefined, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', opacity: V(f, a, 8), transform: `translate(${(1 - s) * dx}px, ${(1 - s) * dy}px)`, fontFamily: FONT, color: U.ink, ...style}}>{children}</div>;
};
export const Hoi: React.FC<{children: React.ReactNode; o?: number; size?: number}> = ({children, o = 1, size = 28}) => <div style={{display: 'flex', justifyContent: 'flex-end', opacity: o}}><div style={{maxWidth: '96%', padding: '14px 22px', borderRadius: '22px 22px 6px 22px', background: U.bubble, fontFamily: FONT, fontSize: size, fontWeight: 500, lineHeight: 1.4, color: U.ink}}>{children}</div></div>;
export const Dap: React.FC<{children: React.ReactNode; o?: number; size?: number; mt?: number}> = ({children, o = 1, size = 30, mt = 20}) => <div style={{marginTop: mt, opacity: o, fontFamily: SERIF, fontSize: size, lineHeight: 1.5, color: U.ink}}>{children}</div>;
export const To: React.FC<{a: number; c: string; children: React.ReactNode; k?: number}> = ({a, c, children, k = 0.3}) => { const f = useCurrentFrame(); const o = V(f, a, 8) * k; return <span style={{background: c + hex(o), borderRadius: 8, boxShadow: `0 0 0 4px ${c + hex(o)}`}}>{children}</span>; };

// Chữ có [ngoặc vuông]: n ngoặc đầu được tô.
export const Ngoac: React.FC<{lines: string[]; n: number; size: number; serif?: boolean; gap?: number; lh?: number; c?: string}> = ({lines, n, size, serif, gap = 10, lh = 1.42, c = '#f2b544'}) => {
  let k = 0;
  return <div style={{fontFamily: serif ? SERIF : FONT, fontSize: size, lineHeight: lh, color: U.ink, fontWeight: serif ? 400 : 500}}>{lines.map((l, i) => <div key={i} style={{marginBottom: gap}}>{l.split(/(\[[^\]]+\])/).map((p, j) => { if (!p.startsWith('[')) return <React.Fragment key={j}>{p}</React.Fragment>; const on = k++ < n; return <span key={j} style={{background: on ? c + '66' : '#eef1f5', color: on ? '#7a3d00' : '#7a8594', borderRadius: 6, padding: '0 5px', fontWeight: on ? 600 : undefined}}>{p}</span>; })}</div>)}</div>;
};
export const So: React.FC<{n: React.ReactNode; c: string; s?: number}> = ({n, c, s = 48}) => <div style={{width: s, height: s, borderRadius: s / 2, background: c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: s * 0.52, fontWeight: 800, flexShrink: 0}}>{n}</div>;
