// Mảnh ghép chung cho video khóa Làm ứng dụng (N = 300 + thứ tự bài), từ bài 302 (06/12/2026).
// Khuôn từng tính năng: Là gì → Dùng thế nào → Áp dụng. Ảnh chỉ dùng ảnh chụp thật của bài; không vẽ giả giao diện.
import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {FONT, MONO} from '../lib/tokens';
import {U} from './MoPhong';
import {H1, Nho} from './Bai4Video';
import {S, V} from './Khung';
import {BLU, TEAL, TIM} from './Kho';

export const card = {fontFamily: FONT, background: '#fff', borderRadius: 26, boxShadow: '0 20px 50px rgba(20,40,80,0.14)', boxSizing: 'border-box'} as const;
// Ảnh chụp thật: khung (x, y, w, h), ảnh rộng iw, dịch (l, t); children vẽ đè theo tọa độ khung
export const Anh: React.FC<{src: string; a: number; x: number; y: number; w: number; h: number; iw: number; l?: number; t?: number; children?: React.ReactNode}> = ({src, a, x, y, w, h, iw, l = 0, t = 0, children}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.18)', opacity: V(f, a), transform: `scale(${0.96 + 0.04 * S(f, a)})`}}><Img src={staticFile(src)} style={{position: 'absolute', width: iw, left: -l, top: -t}} />{children}</div>;
};
// Khung tô sáng trong ảnh, hiện từ a tới b
export const Hl: React.FC<{a: number; b?: number; x?: number; w?: number; y: number; h: number; c: string}> = ({a, b, x, w, y, h, c}) => {
  const f = useCurrentFrame();
  const o = V(f, a, 6) * (b === undefined ? 1 : 1 - V(f, b, 6));
  const ngang = x === undefined ? {left: 6, right: 6} : {left: x, width: w};
  return <div style={{position: 'absolute', ...ngang, top: y, height: h, border: `5px solid ${c}`, borderRadius: 10, background: `${c}22`, opacity: o}} />;
};
export const Lenh: React.FC<{a: number; t: string; x: number; y: number; w: number; size?: number; nhan?: string}> = ({a, t, x, y, w, size = 34, nhan}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 18}px)`}}>
    {nhan && <Nho size={24} c={U.ink}>{nhan}</Nho>}
    <div style={{marginTop: 8, background: '#16202e', color: '#e8f0ff', borderRadius: 16, padding: '18px 26px', fontFamily: MONO, fontVariantLigatures: 'none', fontSize: size, fontWeight: 600, boxShadow: '0 16px 40px rgba(20,40,80,0.2)'}}>{t}</div>
  </div>;
};
// Lời giao việc (chữ đúng như bài), mỗi phần tử một dòng; dòng thứ noi được tô từ thời điểm na
export const Loi: React.FC<{a: number; x: number; y: number; w: number; dong: readonly string[]; noi?: number; na?: number; size?: number; nhan?: string}> = ({a, x, y, w, dong, noi, na, size = 27, nhan = '📝 Lời giao việc (đúng như bài)'}) => {
  const f = useCurrentFrame();
  return <div style={{...card, position: 'absolute', left: x, top: y, width: w, padding: '20px 28px', borderTop: `8px solid ${TIM}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 20}px)`}}>
    <Nho size={22} c={TIM}>{nhan}</Nho>
    {dong.map((d, i) => { const on = i === noi && na !== undefined && f >= na; return <div key={i} style={{fontSize: size, lineHeight: 1.45, fontWeight: on ? 700 : 500, color: U.ink, marginTop: 6, background: on ? `${TEAL}${Math.round(V(f, na!, 8) * 50).toString(16).padStart(2, '0')}` : 'transparent', borderRadius: 8, padding: '0 6px'}}>{d}</div>; })}
  </div>;
};
export const Phim: React.FC<{a: number; k: string; t: string; c: string; size?: number}> = ({a, k, t, c, size = 32}) => {
  const f = useCurrentFrame();
  return <div style={{...card, padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 16, borderBottom: `6px solid ${c}`, opacity: V(f, a), transform: `scale(${0.92 + 0.08 * S(f, a)})`}}><span style={{fontFamily: MONO, fontSize: size, fontWeight: 800, color: c}}>{k}</span><span style={{fontSize: size - 4, fontWeight: 600, color: U.ink}}>{t}</span></div>;
};
const NHIP = [['Là gì', BLU], ['Dùng thế nào', TEAL], ['Áp dụng', TIM]] as const;
export const BaNhip: React.FC<{from: number; e: string; ten: string; so: string; muc: readonly (readonly [string, number])[]}> = ({from, e, ten, so, muc}) => {
  const f = useCurrentFrame();
  return <>
    <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, from + 4)}}><Nho size={30} c={TEAL}>{so}</Nho><H1 size={56}>{e} {ten}</H1></div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 250, display: 'flex', gap: 30}}>
      {muc.map(([t, a], i) => (
        <div key={i} style={{...card, flex: 1, minHeight: 440, padding: '30px 32px', borderTop: `12px solid ${NHIP[i][1]}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}>
          <H1 size={38} c={NHIP[i][1]}>{NHIP[i][0]}</H1>
          <div style={{marginTop: 16, fontSize: 34, lineHeight: 1.45, fontWeight: 500, color: U.ink}}>{t}</div>
        </div>
      ))}
    </div>
  </>;
};
export const Tieu: React.FC<{a: number; nho: string; lon: string}> = ({a, nho, lon}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, a)}}><Nho size={30} c={TEAL}>{nho}</Nho><H1 size={50}>{lon}</H1></div>; };
export const Giua: React.FC<{a: number; children: React.ReactNode; size?: number}> = ({a, children, size = 54}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: V(f, a)}}><H1 size={size}>{children}</H1></div>; };
export const Cot: React.FC<{x: number; y: number; w: number; gap?: number; children: React.ReactNode}> = ({x, y, w, gap = 22, children}) => <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap}}>{children}</div>;
export const Hang: React.FC<{x?: number; y: number; gap?: number; children: React.ReactNode}> = ({x = 120, y, gap = 26, children}) => <div style={{position: 'absolute', left: x, right: x, top: y, display: 'flex', gap}}>{children}</div>;
export const Hien: React.FC<{a: number; children: React.ReactNode; flex?: boolean}> = ({a, children, flex}) => { const f = useCurrentFrame(); return <div style={{flex: flex ? 1 : undefined, opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 36}px)`}}>{children}</div>; };
// Thẻ "Từ mới" (06/12/2026, chủ dự án: hướng dẫn như cho người không có chuyên môn): giải nghĩa từ khó bằng lời thường
export const TuMoi: React.FC<{a: number; tu: string; nghia: string; x?: number; y?: number; w?: number; b?: number}> = ({a, tu, nghia, x = 1300, y = 690, w = 520, b}) => {
  const f = useCurrentFrame();
  const o = V(f, a, 8) * (b === undefined ? 1 : 1 - V(f, b, 8));
  return <div style={{...card, position: 'absolute', left: x, top: y, width: w, padding: '16px 22px', background: '#fff8e1', border: '3px solid #f2c94c', opacity: o, transform: `translateY(${(1 - V(f, a, 8)) * 16}px)`}}>
    <div style={{fontSize: 22, fontWeight: 800, color: '#a5730b', letterSpacing: 0.5}}>TỪ MỚI · GIẢI NGHĨA</div>
    <div style={{fontSize: 30, fontWeight: 800, color: U.ink, marginTop: 4}}>{tu}</div>
    <div style={{fontSize: 26, fontWeight: 500, color: U.ink, lineHeight: 1.4, marginTop: 4}}>{nghia}</div>
  </div>;
};
