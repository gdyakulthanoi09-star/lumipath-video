// Kho mảnh ghép dùng chung từ bài 12: ảnh thật, thẻ trượt, nhãn, gạch bỏ, thanh đo, hàng đánh số, kết bài.
import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT} from '../lib/tokens';
import {cl} from '../lib/anim';
import {ACC, Fade, Tile} from './BaiKit';
import {U} from './MoPhong';
import {H1, Nho} from './Bai4Video';
import {S, So, V} from './Khung';

export const RED = '#e5484d', TEAL = '#0f9f8f', YEL = '#f2b544', BLU = '#2b7fd4', TIM = '#6a4fd8', CAM = '#c9761c', XL = '#1d7a46';

export const Anh: React.FC<{src: string; y?: number; w?: number; h?: number}> = ({src, y = 0, w = 1440, h = 900}) => <div style={{position: 'absolute', inset: 0, background: '#fff'}}><Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: y, width: w, height: h}} /></div>;
export const D: React.FC<{children: React.ReactNode; mt?: number}> = ({children, mt = 14}) => <div style={{marginTop: mt}}>{children}</div>;
export const Dau: React.FC<{a: number; c: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({a, c, children, size = 34, style}) => { const f = useCurrentFrame(); return <div style={{display: 'inline-block', padding: '8px 26px', borderRadius: 999, background: c, opacity: V(f, a, 6), transform: `scale(${S(f, a)})`, ...style}}><H1 size={size} c="#fff" style={{whiteSpace: 'nowrap'}}>{children}</H1></div>; };
export const The: React.FC<{a: number; c: string; n?: React.ReactNode; t: React.ReactNode; s?: React.ReactNode; size?: number; ss?: number; style?: React.CSSProperties}> = ({a, c, n, t, s, size = 36, ss = 29, style}) => { const f = useCurrentFrame(); return <div style={{padding: '20px 26px', borderRadius: 24, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, a), transform: `translateX(${(1 - S(f, a)) * 40}px)`, display: 'flex', gap: 20, alignItems: 'center', ...style}}>{n !== undefined && <So n={n} c={c} s={52} />}<div><H1 size={size} c={c}>{t}</H1>{s && <Nho size={ss} c={U.ink}>{s}</Nho>}</div></div>; };
export const Gach: React.FC<{a: number; children: React.ReactNode; mo?: number}> = ({a, children, mo = 0.45}) => { const f = useCurrentFrame(); const p = interpolate(f, [a, a + 14], [0, 100], cl); return <span style={{backgroundImage: `linear-gradient(${RED},${RED})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 58%', backgroundSize: `${p}% 4px`, opacity: 1 - mo * (p / 100)}}>{children}</span>; };
// Hàng ngang đánh số, mờ trước khi tới lượt.
export const Hang: React.FC<{x: number; y: number; w: number; h: number; from: number; a: number; c: string; n: React.ReactNode; t: React.ReactNode; tw?: number; size?: number; children?: React.ReactNode; noi?: boolean}> = ({x, y, w, h, from, a, c, n, t, tw = 330, size = 34, children, noi}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: '0 34px', display: 'flex', alignItems: 'center', gap: 28, borderRadius: 26, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: noi && f >= a ? `0 0 ${26 + 14 * Math.sin(f / 8)}px ${c}88` : '0 16px 40px rgba(20,40,80,0.13)', opacity: V(f, from) * (0.24 + 0.76 * V(f, a)), transform: `translateX(${(1 - S(f, a)) * -24}px)`}}><So n={n} c={c} s={56} /><div style={{width: tw, flexShrink: 0}}><H1 size={size + 2} c={c}>{t}</H1></div><div style={{fontFamily: FONT, fontSize: size, fontWeight: 500, lineHeight: 1.38, color: U.ink, opacity: V(f, a)}}>{children}</div></div>;
};
// Thẻ lớn có biểu tượng, mờ trước khi tới lượt.
export const TheTo: React.FC<{x: number; y: number; w: number; h: number; from: number; a: number; c: string; e: React.ReactNode; t: React.ReactNode; s?: React.ReactNode; size?: number; es?: number}> = ({x, y, w, h, from, a, c, e, t, s, size = 46, es = 120}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: '34px 30px', borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', opacity: V(f, from) * (0.28 + 0.72 * V(f, a)), transform: `scale(${1 + 0.04 * (V(f, a) - V(f, a + 12))})`}}><div style={{fontSize: es, lineHeight: 1.25}}>{e}</div><H1 size={size} c={c}>{t}</H1>{s && <div style={{marginTop: 12}}><Nho size={32} c={U.ink}>{s}</Nho></div>}</div>;
};
// Thanh ngang đo số liệu.
export const Thanh: React.FC<{a: number; n: number; max: number; w: number; c: string; txt: React.ReactNode; h?: number; size?: number}> = ({a, n, max, w, c, txt, h = 44, size = 32}) => { const f = useCurrentFrame(); const g = interpolate(f, [a, a + 26], [0, 1], cl); return <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: V(f, a)}}><div style={{width: Math.max(8, (n / max) * w * g), height: h, borderRadius: 10, background: c}} /><H1 size={size} c={c} style={{whiteSpace: 'nowrap'}}>{txt}</H1></div>; };
// Cảnh kết: ba việc tự làm, bài kế tiếp, ghi chú.
export const Ket: React.FC<{viec: readonly (readonly [string, string, number])[]; hen: number; tiep: string; chu: number; ghi: React.ReactNode}> = ({viec, hen, tiep, chu, ghi}) => {
  const f = useCurrentFrame();
  return <><div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>{viec.map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}</div>
    <Fade at={hen} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Tiếp theo → {tiep}</H1></Fade>
    <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: C.muted, opacity: V(f, chu, 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. {ghi}</div></>;
};
export const TieuDe: React.FC<{bai: number; t: string; khoa?: string}> = ({bai, t, khoa = "Kỹ năng dùng Claude: cơ bản"}) => <div style={{position: 'absolute', left: 120, top: 76}}><Fade at={4}><Nho size={28}>Bài {bai} · {khoa}</Nho><H1 size={48}>{t}</H1></Fade></div>;
// Bảng dữ liệu: hàng đầu là tiêu đề; noi = [hàng, cột (-1 là cả hàng), mốc, màu].
export const Bang: React.FC<{w: number[]; rows: readonly (readonly string[])[]; size?: number; h?: number; from: number; noi?: [number, number, number, string][]; phai?: number[]; dau?: string}> = ({w, rows, size = 32, h = 62, from, noi = [], phai = [], dau = '#eef1f5'}) => {
  const f = useCurrentFrame(); const W = w.reduce((a, b) => a + b, 0);
  return <div style={{width: W, borderRadius: 20, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.15)', opacity: V(f, from, 6)}}>{rows.map((r, i) => { const ca = noi.find((n) => n[0] === i && n[1] < 0 && f >= n[2]); return <div key={i} style={{display: 'flex', height: h, borderTop: i ? '2px solid #e6eaf0' : undefined, background: ca ? ca[3] + '30' : i ? '#fff' : dau, opacity: V(f, from + i * 3)}}>{r.map((x, j) => { const n = noi.find((k) => k[0] === i && k[1] === j && f >= k[2]); return <div key={j} style={{width: w[j], boxSizing: 'border-box', padding: '0 18px', display: 'flex', alignItems: 'center', justifyContent: phai.includes(j) && i ? 'flex-end' : 'flex-start', fontFamily: FONT, fontSize: size, fontWeight: i ? (n ? 800 : 500) : 700, color: n ? n[3] : U.ink, background: n ? n[3] + '24' : undefined, boxShadow: n ? `inset 0 0 0 5px ${n[3]}` : undefined, borderLeft: j ? '2px solid #eef1f5' : undefined, whiteSpace: 'nowrap', overflow: 'hidden'}}>{x}</div>; })}</div>; })}</div>;
};
