// Video bài 1 "Giới thiệu khóa học và cách học": màn hình thật của website Lumipath, canh theo giọng đọc (src/vo1.json, src/timeline1.json).
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {Headline, words} from '../components/Headline';
import {Pill} from '../components/UI';
import {C, FONT, FPS} from '../lib/tokens';
import {cl, ramp, spr} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx, McBox} from '../lib/debug';
import {Screen, Step} from './Bai1Screens';
import vo from '../vo1.json';
import tl from '../timeline1.json';

type W = {w: string; s: number; e: number};
const SC = tl.scenes;
const fr = (s: number) => Math.round(s * FPS);
export const TOTAL = fr(tl.total);
const norm = (s: string) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
// Khung hình của từ thứ n (từ 0) khớp needle trong cảnh i (từ 1).
const at = (i: number, needle: string, n = 0): number => {
  const ws = (vo as {words: W[]}[])[i - 1].words;
  const k = norm(needle);
  let c = 0;
  for (const w of ws) if (norm(w.w) === k) { if (c === n) return fr(SC[i - 1].voice + w.s); c++; }
  throw new Error('Không thấy từ "' + needle + '" #' + n + ' ở cảnh ' + i);
};
const st = (i: number) => fr(SC[i - 1].start);
const en = (i: number) => fr(SC[i - 1].end);
const ACC = ['#0f9f8f', '#2b7fd4', '#6a4fd8'];

const Brand: React.FC = () => <Img src={staticFile('img/lumipath-logo-ngang.svg')} style={{position: 'absolute', left: 260, top: 10, height: 42}} />;

const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let cur: {text: string; s: number} | null = null;
  vo.forEach((r, i) => r.subs.forEach((s, k) => {
    const a = SC[i].voice + s.s;
    const last = SC[i].voice + s.e + 0.6;
    const nxt = r.subs[k + 1] ? SC[i].voice + r.subs[k + 1].s : last;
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

const Tile: React.FC<{at: number; n: string; title: string; color: string; w?: number}> = ({at: a, n, title, color, w = 330}) => {
  const f = useCurrentFrame();
  const s = spr(f, a, {damping: 13, stiffness: 160, mass: 0.6});
  return (
    <McBox kind="block" style={{width: w, padding: '28px 28px 26px', boxSizing: 'border-box', borderRadius: 26, background: '#fff', boxShadow: '0 18px 44px rgba(20,40,80,0.10)', borderTop: '6px solid ' + color, opacity: ramp(f, a, 10), transform: 'translateY(' + (1 - s) * 40 + 'px) scale(' + (0.9 + 0.1 * s) + ')'}}>
      <div style={{width: 56, height: 56, borderRadius: 16, background: color, color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18}}>{n}</div>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.ink, lineHeight: 1.28}}>{title}</div>
    </McBox>
  );
};
const Row: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: 30}}>{children}</div>;
const Body: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 40}) => (
  <div style={{position: 'absolute', left: 96, right: 96, top: 80, bottom: 190, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap}}>{children}</div>
);

export type VideoProps = {mcDebug?: boolean};
export const Bai1Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const L1 = 'www.lumipath.vn/bai-hoc/gioi-thieu-va-cach-hoc';
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          <Scene from={st(1)} to={en(1)} noIn>
            <Body gap={46}>
              <Pill at={6} size={30}>Bài 1 · Kỹ năng dùng Claude: cơ bản</Pill>
              <Headline level="h0" size={104} maxWidth={1600} items={words('Cách học trên Lumipath', 14, 6).map((x, i) => ({...x, accent: i > 2}))} />
              <Row>
                <Tile at={at(1, 'vào')} n="1" title="Cách vào bài" color={ACC[0]} w={400} />
                <Tile at={at(1, 'học')} n="2" title="Cách học một bài" color={ACC[1]} w={400} />
                <Tile at={at(1, 'hỏi')} n="3" title="Cách hỏi khi vướng" color={ACC[2]} w={400} />
              </Row>
            </Body>
          </Scene>

          <Scene from={st(2)} to={en(2)}>
            <Screen url="www.lumipath.vn" layers={[{src: 'trang-chu', at: 0}, {src: 'menu', at: at(2, 'AI') + 10}]}
              cam={[[st(2), 1, 720, 405], [at(2, 'bấm'), 1, 720, 405], [at(2, 'AI') + 8, 1.5, 720, 200], [en(2), 1.55, 720, 200]]}
              cur={[[st(2), 900, 560], [at(2, 'bấm'), 900, 560], [at(2, 'AI'), 556, 34], [at(2, 'đầu', 2), 556, 34], [at(2, 'Kỹ') + 6, 660, 96]]} clicks={[at(2, 'AI') + 4]}
              boxes={[
                {x: 516, y: 18, w: 75, h: 31, at: at(2, 'Học') - 4, out: at(2, 'Năm') - 6},
                {x: 510, y: 69, w: 432, h: 228, at: at(2, 'Năm') + 4, out: at(2, 'Nếu') - 4, label: 'Cấp 1 đến cấp 5'},
                {x: 510, y: 69, w: 432, h: 44, at: at(2, 'Kỹ') - 4, out: at(2, 'Làm') - 4, label: 'Mới bắt đầu'},
                {x: 510, y: 69, w: 432, h: 90, at: at(2, 'Làm') + 4, label: 'Việc văn phòng'},
              ]} />
            <Step at={st(2) + 6} n="1" text="Chọn khóa" />
          </Scene>

          <Scene from={st(3)} to={en(3)}>
            <Screen url="www.lumipath.vn/khoa-hoc/co-ban" layers={[{src: 'khoa', at: 0}]}
              cam={[[st(3), 1, 720, 405], [at(3, 'Bấm') - 8, 1, 720, 405], [at(3, 'đầu') + 8, 1.2, 720, 360], [en(3), 1.22, 720, 360]]}
              cur={[[st(3), 1250, 600], [at(3, 'Bạn'), 1250, 300], [at(3, 'xuống') + 8, 1250, 700], [at(3, 'đầu'), 340, 316]]} clicks={[at(3, 'đầu') + 6]}
              boxes={[
                {x: 1132, y: 318, w: 88, h: 470, at: at(3, 'thời'), out: at(3, 'Bạn') - 2, label: 'Thời gian từng bài', side: 'left'},
                {x: 150, y: 298, w: 1140, h: 90, at: at(3, 'Bấm') + 2, label: 'Bài đầu tiên', side: 'bottom'},
              ]} />
            <Step at={st(3) + 6} n="2" text="Mở bài đầu tiên" />
          </Scene>

          <Scene from={st(4)} to={en(4)}>
            <Screen url={L1} layers={[{src: 'bai', at: 0}]}
              cam={[[st(4), 1, 720, 405], [at(4, 'nhìn'), 1, 720, 405], [at(4, 'biết') + 6, 1.35, 740, 480], [at(4, 'lâu') + 4, 1.35, 740, 480], [at(4, 'trái') + 6, 1.15, 300, 380], [at(4, 'khóa') + 8, 1.15, 300, 380], [at(4, 'phải') + 8, 1.15, 1100, 330]]}
              boxes={[
                {x: 358, y: 462, w: 760, h: 118, at: at(4, 'nhìn') + 4, out: at(4, 'Bên') - 4, label: 'Học xong biết gì, mất bao lâu', side: 'bottom'},
                {x: 49, y: 108, w: 268, h: 690, at: at(4, 'trái'), out: at(4, 'Bên', 1) - 4, label: 'Danh sách bài'},
                {x: 1158, y: 108, w: 210, h: 446, at: at(4, 'phải'), label: 'Mục lục, phần trăm đã đọc', side: 'left'},
              ]} />
            <Step at={st(4) + 6} n="3" text="Xem đích đến của bài" />
          </Scene>

          <Scene from={st(5)} to={en(5)}>
            <Screen url="www.lumipath.vn/bai-hoc/tao-tai-khoan-va-tai-ung-dung-claude" layers={[{src: 'buoc', at: 0}]}
              cam={[[st(5), 1, 720, 405], [at(5, 'Mở'), 1.1, 740, 360], [at(5, 'Sau'), 1.1, 740, 400], [at(5, 'Kết') + 6, 1.45, 740, 560], [en(5), 1.45, 740, 620]]}
              boxes={[
                {x: 350, y: 84, w: 776, h: 446, at: at(5, 'làm'), out: at(5, 'Sau') - 4, label: 'Làm lại từng bước', side: 'right'},
                {x: 358, y: 541, w: 760, h: 85, at: at(5, 'khung'), out: at(5, 'Nếu') - 4, label: 'Giống thì đi tiếp', side: 'top'},
                {x: 358, y: 646, w: 760, h: 140, at: at(5, 'Nếu') + 4, label: 'Khác thì đọc khung cam', side: 'top'},
              ]} />
            <Step at={st(5) + 6} n="4" text="Vừa đọc vừa làm" />
          </Scene>

          <Scene from={st(6)} to={en(6)}>
            <Screen url={L1} layers={[{src: 'prompt', at: 0}]}
              cam={[[st(6), 1.1, 720, 405], [at(6, 'Bấm'), 1.4, 800, 400], [at(6, 'Phần'), 1.4, 760, 420], [en(6), 1.45, 740, 430]]}
              cur={[[st(6), 900, 620], [at(6, 'Bấm') - 6, 900, 620], [at(6, 'Sao') + 4, 1058, 350], [at(6, 'Phần'), 1058, 350], [at(6, 'vuông') + 6, 940, 520]]} clicks={[at(6, 'chép') + 4]}
              boxes={[
                {x: 358, y: 318, w: 760, h: 190, at: at(6, 'khung') - 4, out: at(6, 'Bấm') - 2},
                {x: 1012, y: 330, w: 94, h: 38, at: at(6, 'Bấm') + 4, out: at(6, 'Phần') - 4, label: 'Bấm Sao chép', side: 'top'},
                {x: 372, y: 398, w: 650, h: 92, at: at(6, 'Phần') + 4, label: 'Thay phần trong [ ]', side: 'bottom'},
              ]} />
            <Step at={st(6) + 6} n="5" text="Dùng câu mẫu" />
          </Scene>

          <Scene from={st(7)} to={en(7)}>
            <Screen url={L1} layers={[{src: 'bai', at: 0}, {src: 'hoi', at: at(7, 'Gõ') - 4}, {src: 'tra-loi', at: at(7, 'Trợ', 1) - 8}]}
              cam={[[st(7), 1, 720, 405], [at(7, 'bấm'), 1, 720, 405], [at(7, 'Gõ'), 1.25, 1100, 420], [at(7, 'ví'), 1.45, 1180, 560], [at(7, 'Excel'), 1.45, 1180, 560], [at(7, 'Trợ', 1) + 10, 1.45, 1180, 340]]}
              cur={[[st(7), 900, 600], [at(7, 'bấm') - 4, 900, 600], [at(7, 'Hỏi') + 4, 1418, 430], [at(7, 'Gõ'), 1418, 430], [at(7, 'Excel') - 2, 1366, 700]]} clicks={[at(7, 'giảng') + 4, at(7, 'Excel') + 6]}
              boxes={[
                {x: 1398, y: 352, w: 40, h: 148, at: at(7, 'Hỏi') - 4, out: at(7, 'Gõ') - 6, label: 'Hỏi trợ giảng', side: 'left'},
                {x: 1013, y: 673, w: 314, h: 51, at: at(7, 'ví') - 6, out: at(7, 'Trợ', 1) - 8, label: 'Gõ câu hỏi', side: 'left'},
                {x: 1004, y: 180, w: 405, h: 200, at: at(7, 'trích'), label: 'Đoạn trích từ bài học', side: 'left'},
              ]} />
            <Step at={st(7) + 6} n="6" text="Hỏi khi vướng" />
          </Scene>

          <Scene from={st(8)} to={en(8)}>
            <Screen url={L1} layers={[{src: 'xong-truoc', at: 0}, {src: 'xong-sau', at: at(8, 'Bài', 1) - 8}]}
              cam={[[st(8), 1, 720, 405], [at(8, 'bấm'), 1.15, 620, 420], [en(8), 1.15, 600, 400]]}
              cur={[[st(8), 900, 250], [at(8, 'bấm'), 900, 250], [at(8, 'dấu') + 4, 740, 406]]} clicks={[at(8, 'Bài', 1) - 14]}
              boxes={[
                {x: 358, y: 380, w: 760, h: 51, at: at(8, 'bấm'), out: at(8, 'Bài', 1) - 4},
                {x: 49, y: 108, w: 268, h: 62, at: at(8, 'tích') - 4, out: at(8, 'và', 1) - 2, label: 'Tích xanh'},
                {x: 358, y: 451, w: 760, h: 229, at: at(8, 'và', 1) + 4, label: 'Bài tiếp theo', side: 'bottom'},
              ]} />
            <Step at={st(8) + 6} n="7" text="Đánh dấu đã học xong" />
          </Scene>

          <Scene from={st(9)} to={en(9)}>
            <Screen url="www.lumipath.vn/thu-vien" layers={[{src: 'thu-vien', at: 0}]}
              cam={[[st(9), 1, 720, 405], [at(9, 'bảng') - 6, 1, 720, 405], [at(9, 'bốn'), 1.08, 640, 420], [en(9), 1.1, 640, 430]]}
              boxes={[
                {x: 749, y: 18, w: 90, h: 31, at: at(9, 'Thư') - 4, out: at(9, 'bảng') - 4, label: 'Thư viện', side: 'bottom'},
                {x: 930, y: 384, w: 384, h: 220, at: at(9, 'bảng'), out: at(9, 'bốn') - 2},
                {x: 532, y: 384, w: 384, h: 220, at: at(9, 'bốn'), out: at(9, 'và') - 2},
              ]} />
            <Step at={st(9) + 6} n="8" text="Tra lại nhanh" />
          </Scene>

          <Scene from={st(10)} to={en(10)}>
            <Body gap={56}>
              <Headline level="h1" size={66} items={words('Ba điều để học có kết quả', at(10, 'Ba'), 4)} />
              <Row>
                <Tile at={at(10, 'Một')} n="1" title="Làm lại trên máy của mình" color={ACC[0]} w={500} />
                <Tile at={at(10, 'Hai')} n="2" title="Trong 24 giờ, dùng vào một việc thật" color={ACC[1]} w={500} />
                <Tile at={at(10, 'Ba', 1)} n="3" title="AI đưa bản nháp, bạn kiểm tra và chịu trách nhiệm" color={ACC[2]} w={500} />
              </Row>
            </Body>
          </Scene>

          <Scene from={st(11)} to={TOTAL + 30} noOut>
            <Body gap={44}>
              <Headline level="h1" size={76} maxWidth={1500} items={words('Làm ngay bây giờ', at(11, 'Bây'), 5)} />
              <Row>
                <Tile at={at(11, 'tạo')} n="1" title="Tạo tài liệu “Bộ công cụ công việc của tôi”" color={ACC[0]} w={620} />
                <Tile at={at(11, 'bài')} n="2" title="Sang bài 2: tạo tài khoản Claude" color={ACC[1]} w={620} />
              </Row>
              <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 23, color: C.muted, textAlign: 'center', opacity: ramp(f, at(11, 'Hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic.</div>
            </Body>
          </Scene>
          {!mcDebug && <Brand />}
          <Subtitles />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
