// Video "Claude AI là gì?" — 11 cảnh, canh theo mốc từng từ của giọng đọc (src/vo.json, src/timeline.json).
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene, Camera, Center} from '../components/Stage';
import {Headline, words, Item} from '../components/Headline';
import {Card, Pill, Callout, Strike} from '../components/UI';
import {C, FONT, FPS} from '../lib/tokens';
import {cl, easeOut, ramp, spr} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx, McBox} from '../lib/debug';
import vo from '../vo.json';
import tl from '../timeline.json';

type W = {w: string; s: number; e: number};
const SC = tl.scenes;
const fr = (s: number) => Math.round(s * FPS);
export const TOTAL = fr(tl.total);
const norm = (s: string) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
// Mốc khung hình của từ thứ `n` khớp `needle` trong cảnh i (1-based); lệch `d` giây.
const at = (i: number, needle: string, n = 0, d = 0): number => {
  const ws = (vo as {words: W[]}[])[i - 1].words; const k = norm(needle); let c = 0;
  for (const w of ws) if (norm(w.w).startsWith(k)) { if (c === n) return fr(SC[i - 1].voice + w.s + d); c++; }
  throw new Error(`Không thấy từ "${needle}" ở cảnh ${i}`);
};
const st = (i: number) => fr(SC[i - 1].start), en = (i: number) => fr(SC[i - 1].end);
// Câu tiêu đề: mỗi từ hiện đúng lúc được đọc (nếu có trong lời), còn lại hiện so le.
const said = (i: number, text: string, from: string, step = 4): Item[] => words(text, at(i, from), step);

const ACC = ['#0f9f8f', '#2b7fd4', '#6a4fd8', '#d9822b', '#e5484d'];

// --- Thành phần riêng ---
const Brand: React.FC = () => <Img src={staticFile('img/lumipath-logo-ngang.svg')} style={{position: 'absolute', left: 64, top: 36, height: 56}} />;

const Subtitles: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  let cur: {text: string; s: number; e: number} | null = null;
  vo.forEach((r, i) => r.subs.forEach((s, k) => {
    const a = SC[i].voice + s.s, nxt = r.subs[k + 1] ? SC[i].voice + r.subs[k + 1].s : SC[i].voice + s.e + 0.6;
    if (t >= a - 0.05 && t < Math.min(nxt, SC[i].voice + s.e + 0.6)) cur = {text: s.text, s: a, e: nxt};
  }));
  if (!cur) return null; const c = cur as {text: string; s: number};
  const p = interpolate(t, [c.s - 0.05, c.s + 0.12], [0, 1], cl);
  return <div style={{position: 'absolute', left: 0, right: 0, bottom: 46, display: 'flex', justifyContent: 'center'}}>
    <McBox kind="text" allowOverlap style={{maxWidth: 1280, padding: '12px 30px', borderRadius: 16, background: 'rgba(14,22,36,0.78)', color: '#fff', fontFamily: FONT, fontWeight: 500, fontSize: 38, lineHeight: 1.35, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 8}px)`}}>{c.text}</McBox>
  </div>;
};

// Ảnh giao diện thật trong khung cửa sổ, có khung sáng theo lời đọc. Tọa độ hl theo pixel ảnh gốc.
type HL = {x: number; y: number; w: number; h: number; at: number; out?: number; label?: string; side?: 'left' | 'right' | 'top' | 'bottom' | 'inside'};
const Shot: React.FC<{src: string; iw: number; ih: number; w: number; at: number; title?: string; hls?: HL[]; crop?: {x: number; y: number; w: number; h: number}; out?: number}> = ({src, iw, ih, w, at: a, title = 'claude.ai', hls = [], crop, out}) => {
  const c = crop ?? {x: 0, y: 0, w: iw, h: ih}; const k = w / c.w; const h = c.h * k;
  return <Card at={a} w={w} h={h + 48} title={title} out={out}>
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: -c.x * k, top: -c.y * k, width: iw * k, height: ih * k}} />
      {hls.map((b, i) => <Glow key={i} b={b} k={k} c={c} />)}
    </div>
  </Card>;
};
const Glow: React.FC<{b: HL; k: number; c: {x: number; y: number}}> = ({b, k, c}) => {
  const f = useCurrentFrame(); const p = ramp(f, b.at, 10); const q = b.out !== undefined ? ramp(f, b.out, 10) : 0; const o = p * (1 - q);
  if (o <= 0) return null;
  const x = (b.x - c.x) * k, y = (b.y - c.y) * k, w = b.w * k, h = b.h * k; const pulse = 0.5 + 0.5 * Math.sin((f - b.at) / 8);
  return <>
    <div style={{position: 'absolute', left: x - 6, top: y - 6, width: w + 12, height: h + 12, borderRadius: 14, border: `4px solid ${C.accent}`, boxShadow: `0 0 ${18 + pulse * 14}px rgba(43,127,212,0.55)`, opacity: o, transform: `scale(${1.04 - 0.04 * p})`}} />
    {b.label && <div style={{position: 'absolute', ...(b.side === 'left' ? {right: `calc(100% - ${x - 16}px)`, top: y + h / 2 - 24} : b.side === 'top' ? {left: x, top: y - 62} : b.side === 'bottom' ? {left: x, top: y + h + 14} : b.side === 'inside' ? {left: x + 24, top: y + 22} : {left: x + w + 16, top: y + h / 2 - 24}),
      padding: '8px 18px', borderRadius: 999, background: C.accent, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 24, whiteSpace: 'nowrap', opacity: o}}>{b.label}</div>}
  </>;
};

const Tile: React.FC<{at: number; n: string; title: string; note?: string; color: string; w?: number}> = ({at: a, n, title, note, color, w = 330}) => {
  const f = useCurrentFrame(); const s = spr(f, a, {damping: 13, stiffness: 160, mass: 0.6}); const p = ramp(f, a, 10);
  return <McBox kind="block" style={{width: w, padding: '26px 26px 24px', borderRadius: 26, background: '#fff', boxShadow: '0 18px 44px rgba(20,40,80,0.10)', borderTop: `6px solid ${color}`, opacity: p, transform: `translateY(${(1 - s) * 40}px) scale(${0.9 + 0.1 * s})`}}>
    <div style={{width: 54, height: 54, borderRadius: 16, background: color, color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16}}>{n}</div>
    <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 32, color: C.ink, lineHeight: 1.2}}>{title}</div>
    {note && <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 23, color: C.muted, marginTop: 8, lineHeight: 1.35}}>{note}</div>}
  </McBox>;
};

const Bar: React.FC<{at: number; label: string; v: number; hot?: number; color: string}> = ({at: a, label, v, hot, color}) => {
  const f = useCurrentFrame(); const p = ramp(f, a, 22, easeOut); const h = hot !== undefined ? ramp(f, hot, 8) : 0;
  return <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: ramp(f, a, 8)}}>
    <div style={{width: 170, textAlign: 'right', fontFamily: FONT, fontWeight: 700, fontSize: 38, color: h > 0.5 ? color : C.ink}}>{label}</div>
    <div style={{width: 760, height: 46, borderRadius: 23, background: 'rgba(20,40,80,0.06)', overflow: 'hidden'}}>
      <div style={{width: `${v * p * 100}%`, height: '100%', borderRadius: 23, background: color, boxShadow: h ? `0 0 ${24 * h}px ${color}` : undefined}} />
    </div>
  </div>;
};

const Bubble: React.FC<{at: number; children: React.ReactNode; side?: 'left' | 'right'; color?: string}> = ({at: a, children, side = 'left', color = '#fff'}) => {
  const f = useCurrentFrame(); const s = spr(f, a, {damping: 12, stiffness: 170, mass: 0.6});
  return <McBox kind="block" style={{maxWidth: 860, padding: '26px 34px', borderRadius: 30, [side === 'left' ? 'borderBottomLeftRadius' : 'borderBottomRightRadius']: 8, background: color, boxShadow: '0 18px 44px rgba(20,40,80,0.12)', fontFamily: FONT, fontWeight: 500, fontSize: 36, color: C.ink, lineHeight: 1.4, opacity: ramp(f, a, 8), transform: `scale(${0.85 + 0.15 * s})`, transformOrigin: side === 'left' ? '0% 100%' : '100% 100%'}}>{children}</McBox>;
};

const Arrow: React.FC<{at: number; w?: number}> = ({at: a, w = 90}) => {
  const f = useCurrentFrame(); const p = ramp(f, a, 14);
  return <svg width={w} height={40} style={{opacity: p}}><line x1={4} y1={20} x2={(w - 14) * p} y2={20} stroke={C.accent} strokeWidth={5} strokeLinecap="round" /><path d={`M${w - 22} 8 L${w - 4} 20 L${w - 22} 32`} fill="none" stroke={C.accent} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.9 ? 1 : 0} /></svg>;
};

const Typed: React.FC<{at: number; text: string; cps?: number; size?: number}> = ({at: a, text, cps = 22, size = 48}) => {
  const f = useCurrentFrame(); const n = Math.max(0, Math.floor((f - a) / FPS * cps)); const shown = text.slice(0, n);
  return <McBox kind="text" style={{fontFamily: FONT, fontWeight: 600, fontSize: size, color: C.ink, padding: '20px 34px', borderRadius: 22, background: '#fff', boxShadow: '0 14px 36px rgba(20,40,80,0.10)', opacity: ramp(f, a, 6)}}>
    {shown}<span style={{opacity: (Math.floor(f / 15) % 2) ? 1 : 0, color: C.accent}}>|</span>
  </McBox>;
};

// Ghi nguồn ảnh ở góc trên bên phải để không bị phụ đề đè.
const ShotCredit: React.FC<{at: number}> = ({at: a}) => {
  const f = useCurrentFrame();
  return <McBox kind="text" style={{position: 'absolute', right: 96, top: 46, display: 'flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontWeight: 500, fontSize: 20, color: C.muted, opacity: ramp(f, a, 12)}}>
    <div style={{width: 7, height: 7, borderRadius: 4, background: C.highlight}} />Ảnh giao diện claude.ai, chụp tháng 11/2026. Claude là thương hiệu của Anthropic.</McBox>;
};
const Row: React.FC<{children: React.ReactNode; gap?: number; style?: React.CSSProperties}> = ({children, gap = 28, style}) => <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap, ...style}}>{children}</div>;
const Col: React.FC<{children: React.ReactNode; gap?: number; style?: React.CSSProperties}> = ({children, gap = 28, style}) => <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap, ...style}}>{children}</div>;
// Vùng nội dung: tránh dải phụ đề phía dưới.
const Body: React.FC<{children: React.ReactNode; top?: number; gap?: number}> = ({children, top = 110, gap = 40}) =>
  <div style={{position: 'absolute', left: 96, right: 96, top, bottom: 170, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap}}>{children}</div>;

export type VideoProps = {mcDebug?: boolean};
export const ClaudeVideo: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}><DebugCtx.Provider value={mcDebug}>
    <AbsoluteFill>
      {!mcDebug && <Background />}
      {mcDebug && <AbsoluteFill style={{background: '#fff'}} />}
      <Camera keys={[[0, 1.05, 0, 0], [fr(6), 1, 0, 0], [st(6) + fr(8), 1, 0, 0], [st(6) + fr(12), 1.02, 0, -4], [st(7), 1, 0, 0], [TOTAL, 1.02, 0, 0]]}>

        {/* 1. Mở đầu */}
        <Scene from={st(1)} to={en(1)} noIn>
          <Body gap={34}>
            <Headline level="h0" size={150} items={words('Claude AI là gì?', 14, 6).map((x, i) => ({...x, accent: i === 1}))} />
            <Pill at={at(1, 'Trong')} size={34}>Hiểu đúng trong khoảng 4 phút</Pill>
          </Body>
        </Scene>

        {/* 2. Định nghĩa */}
        <Scene from={st(2)} to={en(2)}>
          <Body gap={46}>
            <Headline level="h1" size={70} items={[...words('Trợ lý AI do', at(2, 'trợ'), 4), {t: 'Anthropic', at: at(2, 'Anthropic'), accent: true}, ...words('phát triển', at(2, 'phát'), 4)]} />
            <Row gap={26}>
              <Pill at={at(2, 'đặt')} size={30}>Đặt câu hỏi</Pill>
              <Pill at={at(2, 'giao')} size={30}>Giao việc</Pill>
              <Pill at={at(2, 'gửi')} size={30}>Gửi tài liệu</Pill>
            </Row>
            <Row gap={30}>
              <Tile at={at(2, 'viết')} n="1" title="Viết" note="Email, báo cáo, bài đăng" color={ACC[0]} w={330} />
              <Tile at={at(2, 'phân')} n="2" title="Phân tích" note="Tài liệu, bảng số liệu" color={ACC[1]} w={330} />
              <Tile at={at(2, 'lên')} n="3" title="Lên kế hoạch" note="Chia bước, sắp việc" color={ACC[2]} w={330} />
            </Row>
          </Body>
        </Scene>

        {/* 3. Cách hoạt động */}
        <Scene from={st(3)} to={at(3, 'Ví', 0, -0.4)}>
          <Body gap={48}>
            <Headline level="h1" size={68} items={said(3, 'Claude hoạt động thế nào?', 'Claude')} />
            <Row gap={20}>
              <Tile at={at(3, 'huấn')} n="1" title="Huấn luyện trước" note="Đọc rất nhiều văn bản, học đoán chữ tiếp theo hợp lý nhất" color={ACC[1]} w={560} />
              <Arrow at={at(3, 'Sau')} />
              <Tile at={at(3, 'tinh')} n="2" title="Tinh chỉnh" note="Phản hồi của con người và bộ nguyên tắc" color={ACC[2]} w={560} />
            </Row>
            <Row gap={22}>
              <Pill at={at(3, 'hữu')} size={30} style={{color: ACC[0]}}>Hữu ích</Pill>
              <Pill at={at(3, 'trung')} size={30} style={{color: ACC[1]}}>Trung thực</Pill>
              <Pill at={at(3, 'không', 1)} size={30} style={{color: ACC[2]}}>Không gây hại</Pill>
            </Row>
          </Body>
        </Scene>
        <Scene from={at(3, 'Ví', 0, -0.4)} to={en(3)}>
          <Body gap={40}>
            <Typed at={at(3, 'Món')} text="Món ăn sáng phổ biến ở Hà Nội là…" />
            <Col gap={20} style={{alignItems: 'flex-start'}}>
              <Bar at={at(3, 'Món') + 30} label="phở" v={0.86} hot={at(3, 'phở')} color={ACC[0]} />
              <Bar at={at(3, 'Món') + 38} label="bánh mì" v={0.42} color={ACC[1]} />
              <Bar at={at(3, 'Món') + 46} label="xôi" v={0.3} color={ACC[2]} />
              <Bar at={at(3, 'Món') + 54} label="pizza" v={0.04} hot={at(3, 'pizza')} color={ACC[4]} />
            </Col>
            <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 22, color: C.muted, opacity: ramp(f, at(3, 'Món') + 60, 10)}}>Độ dài thanh chỉ để minh họa khả năng, không phải số liệu đo.</div>
          </Body>
        </Scene>

        {/* 4. Người đọc nhiều sách */}
        <Scene from={st(4)} to={en(4)}>
          <Body gap={44}>
            <Headline level="h1" size={62} maxWidth={1500} items={[...words('Đọc rất nhiều, nhưng', at(4, 'đọc'), 4), ...words('không mở sách đối chiếu', at(4, 'không'), 4).map((x, i) => ({...x, accent: i < 2}))]} />
            <Row gap={24}>
              {[0, 1, 2, 3].map((k) => <Pill key={k} at={at(4, 'Phần') + k * 5} size={44} style={{color: C.success}}>✓</Pill>)}
              <Pill at={at(4, 'Thỉnh')} size={44} style={{color: '#d9822b'}}>?</Pill>
            </Row>
            <Callout at={at(4, 'Vì')} label="Số liệu, trích dẫn quan trọng" big="Luôn kiểm tra lại" />
          </Body>
        </Scene>

        {/* 5. Khi Claude nói "không chắc" */}
        <Scene from={st(5)} to={en(5)}>
          <Body gap={40}>
            <Bubble at={at(5, 'tôi')}>“Tôi không chắc về số liệu này. Bạn có tài liệu gốc không?”</Bubble>
            <Headline level="h2" size={44} items={[...words('Không phải kém:', at(5, 'Đó'), 4), ...words('chỉ ra chỗ cần kiểm tra', at(5, 'chỉ'), 4).map((x) => ({...x, accent: true}))]} />
            <Row gap={30}>
              <Tile at={at(5, 'đưa')} n="1" title="Đưa thêm tài liệu" color={ACC[0]} w={470} />
              <Tile at={at(5, 'nhờ')} n="2" title="Nhờ tìm trên web, ghi nguồn" color={ACC[1]} w={470} />
            </Row>
          </Body>
        </Scene>

        {/* 6. Dùng ở đâu + giao diện */}
        <Scene from={st(6)} to={at(6, 'Giao', 0, -0.3)}>
          <Body gap={36} top={100}>
            <Headline level="h1" size={62} items={said(6, 'Bạn dùng Claude ở đâu?', 'Bạn')} />
            <Row gap={44} style={{alignItems: 'flex-end'}}>
              <Col gap={14}><Shot src="img/giao-dien.webp" iw={1440} ih={900} w={620} at={at(6, 'trình')} /><Pill at={at(6, 'trình')} size={26}>Trình duyệt: claude.ai</Pill></Col>
              <Col gap={14}><Shot src="img/tai-ung-dung.webp" iw={1440} ih={1185} w={470} at={at(6, 'ứng')} crop={{x: 0, y: 0, w: 1440, h: 1100}} title="Tải ứng dụng máy tính" /><Pill at={at(6, 'ứng')} size={26}>Ứng dụng máy tính</Pill></Col>
              <Col gap={14}><Shot src="img/dien-thoai.webp" iw={520} ih={1125} w={190} at={at(6, 'điện')} crop={{x: 0, y: 0, w: 520, h: 1125}} title="" /><Pill at={at(6, 'điện')} size={26}>Điện thoại</Pill></Col>
            </Row>
            <Pill at={at(6, 'Cả')} size={28}>Chung một tài khoản và lịch sử trò chuyện</Pill>
          </Body>
        </Scene>
        <Scene from={at(6, 'Giao', 0, -0.3)} to={en(6)}>
          <Body gap={20} top={90}>
            <Shot src="img/giao-dien.webp" iw={1440} ih={900} w={1180} at={at(6, 'Giao', 0, -0.2)} crop={{x: 0, y: 0, w: 1440, h: 640}} hls={[
              {x: 4, y: 46, w: 284, h: 252, at: at(6, 'thanh'), out: at(6, 'khung'), label: 'Các cuộc trò chuyện', side: 'right'},
              {x: 295, y: 58, w: 1132, h: 348, at: at(6, 'khung'), out: at(6, 'ô'), label: 'Câu trả lời hiện ở đây', side: 'inside'},
              {x: 528, y: 410, w: 672, h: 116, at: at(6, 'ô'), label: 'Gõ yêu cầu, đính kèm file, chọn model', side: 'bottom'},
            ]} />
          </Body>
          <ShotCredit at={at(6, 'Giao')} />
        </Scene>

        {/* 7. Làm được gì */}
        <Scene from={st(7)} to={en(7)}>
          <Body gap={40} top={96}>
            <Headline level="h1" size={62} items={said(7, 'Claude làm được gì?', 'Claude')} />
            <Row gap={22}>
              <Tile at={at(7, 'Viết')} n="1" title="Viết, sửa văn bản" color={ACC[0]} w={300} />
              <Tile at={at(7, 'Tóm')} n="2" title="Tóm tắt tài liệu, PDF" color={ACC[1]} w={300} />
              <Tile at={at(7, 'Phân')} n="3" title="Phân tích số liệu" color={ACC[2]} w={300} />
              <Tile at={at(7, 'Lên')} n="4" title="Lên kế hoạch, chia việc" color={ACC[3]} w={300} />
              <Tile at={at(7, 'Tạo')} n="5" title="Tạo bảng, slide, trang web" color={ACC[4]} w={300} />
            </Row>
            <Row gap={20}>
              <Strike at={at(7, 'Khác', 0, 1.2)} appear={at(7, 'Khác')} word="Chatbot theo kịch bản" size={44} />
              <Headline level="h2" size={46} items={words('→ cùng bạn làm việc', at(7, 'cùng'), 4).map((x) => ({...x, accent: true}))} />
            </Row>
          </Body>
        </Scene>

        {/* 8. Cách hỏi */}
        <Scene from={st(8)} to={en(8)}>
          <Body gap={22} top={92}>
            <Headline level="h2" size={50} items={said(8, 'Cách hỏi quyết định chất lượng câu trả lời', 'Cách', 3)} />
            <Row gap={60} style={{alignItems: 'flex-start'}}>
              <Col gap={12}><Pill at={at(8, 'Gõ')} size={28} style={{color: C.danger}}>Hỏi một câu</Pill>
                <Shot src="img/hoi-chatbot.webp" iw={900} ih={1023} w={560} at={at(8, 'Gõ')} crop={{x: 0, y: 50, w: 900, h: 640}} title="claude.ai" hls={[{x: 92, y: 320, w: 720, h: 380, at: at(8, 'chỗ'), label: 'Đầy chỗ trống [ ]', side: 'top'}]} /></Col>
              <Col gap={12}><Pill at={at(8, 'Nói')} size={28} style={{color: C.success}}>Giao việc đủ bối cảnh</Pill>
                <Shot src="img/giao-viec.webp" iw={900} ih={1165} w={560} at={at(8, 'Nói')} crop={{x: 0, y: 40, w: 900, h: 640}} title="claude.ai" /></Col>
            </Row>
          </Body>
          <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center'}}><Pill at={at(8, 'Mẹo')} size={30} out={en(8) - 4}>Mẹo: “Chỗ nào không chắc thì nói rõ”</Pill></div>
          <ShotCredit at={at(8, 'Gõ')} />
        </Scene>

        {/* 9. Model và gói */}
        <Scene from={st(9)} to={en(9)}>
          <Body gap={30} top={96}>
            <Headline level="h1" size={58} items={said(9, 'Claude có nhiều model', 'Claude')} />
            <Row gap={50} style={{alignItems: 'center'}}>
              <Shot src="img/menu-model.webp" iw={1440} ih={900} w={620} at={at(9, 'Claude')} crop={{x: 690, y: 520, w: 450, h: 300}} hls={[
                {x: 706, y: 706, w: 400, h: 44, at: at(9, 'Haiku'), out: at(9, 'Sonnet')},
                {x: 706, y: 660, w: 400, h: 44, at: at(9, 'Sonnet'), out: at(9, 'Opus')},
                {x: 706, y: 614, w: 400, h: 44, at: at(9, 'Opus'), out: at(9, 'Fable')},
                {x: 706, y: 568, w: 400, h: 44, at: at(9, 'Fable'), out: at(9, 'Mới')},
              ]} />
              <Col gap={16} style={{alignItems: 'flex-start'}}>
                <Pill at={at(9, 'Haiku')} size={30}>Haiku: nhanh, việc ngắn</Pill>
                <Pill at={at(9, 'Sonnet')} size={30}>Sonnet: việc hằng ngày</Pill>
                <Pill at={at(9, 'Opus')} size={30}>Opus: phân tích nhiều bước</Pill>
                <Pill at={at(9, 'Fable')} size={30}>Fable: việc khó nhất</Pill>
              </Col>
            </Row>
            <Row gap={24}>
              <Pill at={at(9, 'Free')} size={28} style={{color: ACC[0]}}>Free: đủ để làm quen</Pill>
              <Pill at={at(9, 'trả')} size={28} style={{color: ACC[2]}}>Trả phí: thêm hạn mức, tính năng</Pill>
            </Row>
          </Body>
          <ShotCredit at={at(9, 'Claude')} />
        </Scene>

        {/* 10. Ba điều cần nhớ */}
        <Scene from={st(10)} to={en(10)}>
          <Body gap={50}>
            <Headline level="h1" size={64} items={said(10, 'Ba điều cần nhớ', 'Ba')} />
            <Row gap={30}>
              <Tile at={at(10, 'Một')} n="1" title="Kiểm tra số liệu, trích dẫn" color={ACC[0]} w={480} />
              <Tile at={at(10, 'Hai')} n="2" title="Không dán mật khẩu, dữ liệu nhạy cảm" color={ACC[4]} w={480} />
              <Tile at={at(10, 'Ba', 1)} n="3" title="Làm nhiều vòng, góp ý cụ thể" note="“Viết ngắn hơn, giữ thông tin chính”" color={ACC[2]} w={480} />
            </Row>
          </Body>
        </Scene>

        {/* 11. Kết: không nhắc khóa học */}
        <Scene from={st(11)} to={TOTAL + 30} noOut>
          <Body gap={34}>
            <Headline level="h0" size={120} items={words('Thử ngay hôm nay', at(11, 'Hãy'), 5).map((x, i) => ({...x, accent: i > 1}))} />
            <Pill at={at(11, 'mở')} size={36}>Mở claude.ai → giao cho Claude một việc thật</Pill>
            <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 22, color: C.muted, marginTop: 30, opacity: ramp(f, at(11, 'Hẹn'), 12), textAlign: 'center'}}>Claude là thương hiệu của Anthropic.</div>
          </Body>
        </Scene>
      </Camera>
      {!mcDebug && <Brand />}
      <Subtitles />
    </AbsoluteFill>
  </DebugCtx.Provider></FormatCtx.Provider>;
};
