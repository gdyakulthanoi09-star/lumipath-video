// Khung dùng chung cho video khóa Claude Code (2xx): terminal phát lại lần chạy thật, khung mã có tô dòng.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {V} from './Khung';

export const MONO = '"Cascadia Mono", Consolas, "Courier New", monospace';
export type Ln = {t: number; s: string; k: 'cmd' | 'out' | 'err' | 'ok' | 'you' | 'tool' | 'claude' | 'dim'};
const COL: Record<Ln['k'], string> = {cmd: '#e6edf3', out: '#c9d6e3', err: '#ff7b72', ok: '#7ee787', you: '#f2cc60', tool: '#79c0ff', claude: '#e6edf3', dim: '#7d8b99'};

/** Terminal phát lại: lệnh gõ dần, kết quả hiện ngay, giữ max dòng cuối. */
export const Term: React.FC<{lines: Ln[]; title: string; from: number; x?: number; y?: number; w?: number; h?: number; max?: number; size?: number}> = ({lines, title, from, x = 150, y = 120, w = 1620, h = 760, max = 15, size = 26}) => {
  const f = useCurrentFrame();
  const vis = lines.filter((l) => f >= l.t).slice(-max);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, overflow: 'hidden', background: '#0d1117', boxShadow: '0 30px 70px rgba(10,20,40,0.4)', opacity: V(f, from)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '12px 20px', background: '#1b2531'}}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
        <span style={{marginLeft: 16, color: '#c9d6e3', fontFamily: MONO, fontSize: 21}}>{title}</span>
      </div>
      <div style={{padding: '18px 28px'}}>
        {vis.map((l, i) => {
          const typed = l.k === 'cmd' || l.k === 'you' ? l.s.slice(0, Math.max(0, Math.floor((f - l.t) * 1.6))) : l.s;
          return <div key={i + l.s} style={{fontFamily: MONO, fontSize: size, lineHeight: 1.45, color: COL[l.k], whiteSpace: 'pre-wrap', wordBreak: 'break-word'}}>{typed}</div>;
        })}
      </div>
    </div>
  );
};

/** Dựng danh sách dòng: mỗi phần tử [mốc, chữ, loại]. */
export const dong = (xs: [number, string, Ln['k']][]): Ln[] => xs.map(([t, s, k]) => ({t, s, k}));

/** Khung mã nguồn: tên file, số dòng, tô sáng dòng [từ, đến, mốc, màu?]. */
export const Code: React.FC<{x: number; y: number; w: number; file: string; lines: string[]; hl?: [number, number, number, string?][]; from: number; size?: number}> = ({x, y, w, file, lines, hl = [], from, size = 27}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, borderRadius: 18, overflow: 'hidden', background: '#0f1720', boxShadow: '0 26px 60px rgba(10,20,40,0.35)', opacity: V(f, from)}}>
      <div style={{padding: '12px 22px', background: '#1b2531', color: '#c9d6e3', fontFamily: MONO, fontSize: 22}}>📄 {file}</div>
      <div style={{padding: '16px 0'}}>
        {lines.map((l, i) => {
          const h = hl.find(([a, b, t]) => i + 1 >= a && i + 1 <= b && f >= t);
          return (
            <div key={i} style={{display: 'flex', fontFamily: MONO, fontSize: size, lineHeight: 1.5, background: h ? (h[3] ?? 'rgba(242,181,68,0.22)') : 'transparent'}}>
              <span style={{width: 64, textAlign: 'right', paddingRight: 18, color: '#5c6b7a', flexShrink: 0}}>{i + 1}</span>
              <span style={{color: '#e6edf3', whiteSpace: 'pre'}}>{l}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
