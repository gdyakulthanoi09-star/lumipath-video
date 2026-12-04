// Thành phần riêng của video bài 1: cửa sổ trình duyệt có phóng hình, con trỏ, khung đánh dấu.
import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/tokens';
import {cl, easeInOut, ramp, spr} from '../lib/anim';
import {McBox} from '../lib/debug';

export type Box = {x: number; y: number; w: number; h: number; at: number; out?: number; label?: string; side?: 'right' | 'left' | 'top' | 'bottom'};
export type Cam = [number, number, number, number]; // khung hình, độ phóng, tâm x, tâm y (tọa độ ảnh 1440x810)
export type Cur = [number, number, number]; // khung hình, x, y
const VW = 1400, VH = 788, TOP = 64, BAR = 40;
const RED = '#e5484d';

export const Screen: React.FC<{layers: {src: string; at: number}[]; cam: Cam[]; cur?: Cur[]; clicks?: number[]; boxes?: Box[]; url: string; iw?: number; ih?: number}> = ({layers, cam, cur = [], clicks = [], boxes = [], url, iw = 1440, ih = 810}) => {
  const f = useCurrentFrame();
  const g = (i: 1 | 2 | 3) => (cam.length < 2 ? cam[0][i] : interpolate(f, cam.map((k) => k[0]), cam.map((k) => k[i]), {...cl, easing: easeInOut}));
  const k = (VW / iw) * g(1);
  const tx = Math.min(0, Math.max(VW - iw * k, VW / 2 - g(2) * k));
  const ty = ih * k < VH ? (VH - ih * k) / 2 : Math.min(0, Math.max(VH - ih * k, VH / 2 - g(3) * k));
  const X = (x: number) => x * k + tx;
  const Y = (y: number) => y * k + ty;
  const cx = cur.length > 1 ? interpolate(f, cur.map((c) => c[0]), cur.map((c) => c[1]), {...cl, easing: easeInOut}) : 0;
  const cy = cur.length > 1 ? interpolate(f, cur.map((c) => c[0]), cur.map((c) => c[2]), {...cl, easing: easeInOut}) : 0;
  const press = clicks.some((c) => f >= c && f < c + 6) ? 0.85 : 1;
  return (
    <div style={{position: 'absolute', left: (1920 - VW) / 2, top: TOP, width: VW, height: VH + BAR, borderRadius: 22, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 80px rgba(20,40,80,0.22)'}}>
      <div style={{height: BAR, display: 'flex', alignItems: 'center', gap: 9, padding: '0 18px', background: '#f1f4f8', borderBottom: '1px solid #e2e8f0', boxSizing: 'border-box'}}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 13, height: 13, borderRadius: 7, background: c}} />)}
        <div style={{marginLeft: 16, padding: '3px 18px', borderRadius: 999, background: '#fff', fontFamily: FONT, fontSize: 18, fontWeight: 500, color: C.muted}}>{url}</div>
      </div>
      <div style={{position: 'absolute', left: 0, top: BAR, width: VW, height: VH, overflow: 'hidden'}}>
        {layers.map((l, i) => <Img key={l.src} src={staticFile((l.src.includes('/') ? l.src : 'bai1/' + l.src) + '.jpg')} style={{position: 'absolute', left: tx, top: ty, width: iw * k, height: ih * k, opacity: i === 0 ? 1 : ramp(f, l.at, 8)}} />)}
        {boxes.map((b, i) => {
          const p = ramp(f, b.at, 10);
          const q = b.out !== undefined ? ramp(f, b.out, 8) : 0;
          const o = p * (1 - q);
          if (o <= 0) return null;
          const x = X(b.x), y = Y(b.y), w = b.w * k, h = b.h * k;
          const pulse = 0.5 + 0.5 * Math.sin((f - b.at) / 8);
          const side = b.side ?? 'right';
          const pos: React.CSSProperties = side === 'right' ? {left: x + w + 20, top: y + h / 2 - 25} : side === 'left' ? {right: VW - x + 20, top: y + h / 2 - 25} : side === 'top' ? {left: x, top: y - 66} : {left: x, top: y + h + 18};
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: x - 7, top: y - 7, width: w + 14, height: h + 14, boxSizing: 'border-box', borderRadius: 14, border: '4px solid ' + RED, boxShadow: '0 0 ' + (14 + pulse * 14) + 'px rgba(229,72,77,0.5)', opacity: o, transform: 'scale(' + (1.05 - 0.05 * p) + ')'}} />
              {b.label && <div style={{position: 'absolute', ...pos, padding: '8px 20px', borderRadius: 999, background: RED, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 26, whiteSpace: 'nowrap', opacity: o}}>{b.label}</div>}
            </React.Fragment>
          );
        })}
        {clicks.map((c) => {
          const p = interpolate(f, [c, c + 16], [0, 1], cl);
          if (f < c || p >= 1) return null;
          return <div key={c} style={{position: 'absolute', left: X(cx) - 40 * p, top: Y(cy) - 40 * p, width: 80 * p, height: 80 * p, boxSizing: 'border-box', borderRadius: 80, border: '5px solid ' + RED, opacity: 1 - p}} />;
        })}
        {cur.length > 1 && (
          <svg width={40} height={48} viewBox="0 0 20 24" style={{position: 'absolute', left: X(cx) - 4, top: Y(cy) - 2, transform: 'scale(' + press + ')', transformOrigin: '0 0', filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.4))'}}>
            <path d="M2 1 L2 18 L6.6 14 L9.6 21 L12.6 19.7 L9.7 13 L16 13 Z" fill="#111" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
};

export const Step: React.FC<{at: number; n: string; text: string}> = ({at, n, text}) => {
  const f = useCurrentFrame();
  const s = spr(f, at, {damping: 14, stiffness: 160, mass: 0.6});
  return (
    <McBox kind="text" style={{position: 'absolute', right: 260, top: 11, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontWeight: 700, fontSize: 27, color: C.ink, opacity: ramp(f, at, 8), transform: 'translateX(' + (1 - s) * 30 + 'px)'}}>
      <span style={{minWidth: 38, height: 38, borderRadius: 19, background: '#0f9f8f', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 22}}>{n}</span>
      {text}
    </McBox>
  );
};
