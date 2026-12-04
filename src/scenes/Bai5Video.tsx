// Video bài 5 "AI tạo sinh và Claude hoạt động thế nào": bốn thí nghiệm, câu trả lời là kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {C, FONT, FPS} from '../lib/tokens';
import {cl, ramp, spr} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, kf, Noi, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import voJ from '../vo5.json';
import tlJ from '../timeline5.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const OR = '#c9761c', PUR = '#6a4fd8';
const V = (f: number, a: number, len = 10) => ramp(f, a, len);
const may = (f: number, a: number, t: string, cps = 24) => t.slice(0, Math.max(0, Math.floor(((f - a) / FPS) * cps)));
const S = (f: number, a: number) => spr(f, a, {damping: 12, stiffness: 170, mass: 0.6});

// thẻ lớn
const Khoi: React.FC<{x: number; y: number; w: number; h?: number; at: number; c?: string; children: React.ReactNode; dx?: number; dy?: number; style?: React.CSSProperties}> = ({x, y, w, h, at: a, c, children, dx = 0, dy = 30, style}) => {
  const f = useCurrentFrame(); const s = S(f, a);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: '26px 32px', borderRadius: 28, background: '#fff', borderTop: c ? `10px solid ${c}` : undefined, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', opacity: V(f, a, 8), transform: `translate(${(1 - s) * dx}px, ${(1 - s) * dy}px)`, fontFamily: FONT, color: U.ink, ...style}}>{children}</div>;
};
// bong bóng hỏi, đáp
const Hoi: React.FC<{children: React.ReactNode; o: number; size?: number}> = ({children, o, size = 28}) => <div style={{display: 'flex', justifyContent: 'flex-end', opacity: o}}><div style={{maxWidth: '94%', padding: '14px 22px', borderRadius: '22px 22px 6px 22px', background: U.bubble, fontFamily: FONT, fontSize: size, fontWeight: 500, lineHeight: 1.4, color: U.ink}}>{children}</div></div>;
const Dap: React.FC<{children: React.ReactNode; o: number; size?: number}> = ({children, o, size = 30}) => <div style={{marginTop: 20, opacity: o, fontFamily: SERIF, fontSize: size, lineHeight: 1.5, color: U.ink}}>{children}</div>;
const To: React.FC<{a: number; c: string; children: React.ReactNode}> = ({a, c, children}) => { const f = useCurrentFrame(); const o = V(f, a, 8); return <span style={{background: `${c}${Math.round(o * 70).toString(16).padStart(2, '0')}`, borderRadius: 8, boxShadow: `0 0 0 ${4 * o}px ${c}${Math.round(o * 70).toString(16).padStart(2, '0')}`}}>{children}</span>; };

// bài quảng cáo thật, không rào
const QC: React.FC<{a: number[]; blank?: number}> = ({a, blank}) => {
  const f = useCurrentFrame(); const b = blank !== undefined ? V(f, blank, 14) : 0;
  const ch = (t: string, k: number, c: string) => <span style={{position: 'relative', display: 'inline-block'}}><span style={{opacity: 1 - b}}><To a={a[k]} c={c}>{t}</To></span>{b > 0 && <span style={{position: 'absolute', left: -6, right: -6, top: '10%', bottom: '8%', border: `4px dashed ${U.red}`, borderRadius: 10, opacity: b, background: '#fff'}} />}</span>;
  return (
    <div style={{fontFamily: FONT, color: U.ink}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18}}><div style={{width: 60, height: 60, borderRadius: 30, background: '#f2d3a0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32}}>🍞</div><div><H1 size={28}>Tiệm bánh mì nguyên cám</H1><Nho size={20}>Bài đăng Facebook (trích câu trả lời thật)</Nho></div></div>
      <div style={{fontSize: 32, lineHeight: 1.6, fontWeight: 500}}>
        <div>🥖 Ổ nhỏ (250g): {ch('25.000đ', 0, '#f2b544')}</div>
        <div>🥖 Combo 3 ổ lớn: 125.000đ</div>
        <div>🎁 Mua 2 ổ lớn tặng ngay {ch('1 hũ bơ đậu phộng mini', 1, '#f2b544')}!</div>
        <div>🚚 Giao hàng nội thành nhanh trong {ch('60 phút', 2, '#f2b544')}</div>
      </div>
      <div style={{marginTop: 18, height: 290, borderRadius: 18, background: 'linear-gradient(120deg,#f7e3c3,#d9a766)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 92}}>🍞🥖🥜</div>
    </div>
  );
};

// cảnh 2: chọn mẩu chữ tiếp theo
const CAU = ['Bánh', 'mì', 'nguyên', 'cám', 'giúp', 'bữa', 'sáng', 'no', 'lâu', 'hơn'];
const CAND: [string, number][][] = [[['mì', .62], ['kem', .2], ['quy', .1]], [['nguyên', .5], ['thịt', .3], ['nóng', .12]], [['cám', .85], ['bản', .06], ['chất', .04]], [['giúp', .4], ['của', .3], ['có', .16]], [['bữa', .45], ['bạn', .35], ['no', .1]], [['sáng', .7], ['trưa', .16], ['ăn', .08]], [['no', .44], ['ngon', .34], ['nhanh', .12]], [['lâu', .8], ['bụng', .12], ['nê', .04]], [['hơn', .86], ['và', .07], ['.', .04]]];
const Doan: React.FC<{from: number; to: number}> = ({from, to}) => {
  const f = useCurrentFrame(); const n = CAND.length; const len = (to - from) / n; const k = Math.max(0, Math.min(n - 1, Math.floor((f - from) / len))); const t = Math.max(0, Math.min(1, (f - from - k * len) / len));
  const done = f >= to ? CAU.length : k + 1 + (t > 0.72 ? 1 : 0);
  return (
    <div style={{position: 'absolute', left: 210, top: 250, width: 1500}}>
      <div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', alignContent: 'flex-start', gap: 14, minHeight: 170}}>{CAU.slice(0, done).map((w, i) => <div key={i} style={{padding: '10px 22px', borderRadius: 16, background: i === done - 1 ? U.teal : '#fff', color: i === done - 1 ? '#fff' : U.ink, fontFamily: FONT, fontWeight: 700, fontSize: 42, boxShadow: '0 10px 24px rgba(20,40,80,0.12)'}}>{w}</div>)}{f < to && <div style={{width: 110, height: 70, borderRadius: 16, border: `4px dashed ${U.teal}`, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 5))}} />}</div>
      <div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 20, opacity: f >= to ? 0.3 : 1}}>{CAND[k].map(([w, p], i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 24}}><div style={{width: 170, textAlign: 'right', fontFamily: FONT, fontWeight: 700, fontSize: 38, color: i === 0 ? U.teal : '#7a8594'}}>{w}</div><div style={{height: 46, borderRadius: 14, width: Math.max(16, 1000 * p * Math.min(1, t / 0.4)), background: i === 0 ? U.teal : '#c9d3df'}} /></div>)}</div>
      <div style={{marginTop: 22}}><Nho size={21}>Thanh dài ngắn chỉ để minh họa, không phải số đo thật.</Nho></div>
    </div>
  );
};

const CHAP = [['Câu hỏi', 1, 1], ['Đoán chữ', 2, 3], ['Thử 1: hai lần', 4, 4], ['Thử 2: tin mới', 5, 5], ['Thử 3: cái bẫy', 6, 6], ['Thử 4: rào', 7, 8], ['Token, model', 9, 10], ['Không chắc', 11, 12], ['Tự làm', 13, 13]] as const;
const DOC = 'Từ 01/12, ca sáng bắt đầu 7h30 thay vì 8h. Ca chiều giữ nguyên. Nhân viên đi trễ quá 10 phút trừ nửa giờ công.';

export type VideoProps = {mcDebug?: boolean};
export const Bai5Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const d2 = {tre: at(2, 'Trễ'), uot: at(2, 'ướt'), ban: at(2, 'Bạn'), cl: at(2, 'Claude'), nhin: at(2, 'nhìn'), chon: at(2, 'chọn'), het: at(2, 'hết')};
  const b7 = {doc: at(7, 'Đưa'), r: [at(7, 'Chỉ'), at(7, 'Không'), at(7, 'Mỗi')], q: at(7, 'ca', 1), voi: at(7, 'Người'), dap: at(7, 'Claude'), rao: at(7, 'Rào', 1)};
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 câu hỏi */}
          <Scene from={0} to={en(1)} noIn>
            <Khoi x={150} y={110} w={860} at={10} dx={-40}><QC a={[at(1, 'Giá'), at(1, 'tặng'), at(1, 'giao')]} /></Khoi>
            <div style={{position: 'absolute', left: 1080, top: 130, width: 720}}>
              <Fade at={12}><Nho size={30}>Bài 5 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={58}>AI tạo sinh và Claude hoạt động thế nào</H1></Fade>
              <div style={{marginTop: 44, opacity: V(f, at(1, 'không')), transform: `scale(${S(f, at(1, 'không'))})`, transformOrigin: '0 50%', padding: '22px 30px', borderRadius: 24, background: '#fdecec', border: '4px solid ' + U.red}}><H1 size={44} c={U.red}>Không ai nói cho nó những thứ này</H1></div>
              <div style={{marginTop: 34, opacity: V(f, at(1, 'Vậy'))}}><H1 size={64}>Vậy chúng từ đâu ra?</H1></div>
              <div style={{marginTop: 26, display: 'flex', gap: 18}}><div style={{opacity: V(f, at(1, 'tin')), padding: '14px 28px', borderRadius: 999, background: U.teal, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 34}}>Lúc nào tin</div><div style={{opacity: V(f, at(1, 'kiểm')), padding: '14px 28px', borderRadius: 999, background: OR, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 34}}>Lúc nào kiểm</div></div>
            </div>
          </Scene>

          {/* 2 đoán chữ */}
          <Scene from={st(2)} to={d2.cl - 4}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center'}}><H1 size={64}>Sáng nay trời mưa to,<br />nên em đi làm bị <span style={{display: 'inline-block', minWidth: 250, borderBottom: `8px solid ${U.teal}`, color: U.teal}}>{f >= d2.uot ? 'ướt' : f >= d2.tre ? 'trễ' : <span style={{opacity: 0.3 + 0.7 * Math.abs(Math.sin(f / 8))}}>…?</span>}</span></H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', justifyContent: 'center', gap: 40}}>{[['trễ', d2.tre], ['ướt', d2.uot]].map(([t, a]) => <div key={t as string} style={{padding: '18px 60px', borderRadius: 24, background: U.teal, color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 56, opacity: V(f, a as number), transform: `scale(${S(f, a as number)})`}}>{t}</div>)}</div>
            <Vien at={d2.ban} x={960} y={740} c={PUR} size={40}>Không tra cứu. Bạn đoán từ những câu đã nghe.</Vien>
          </Scene>
          <Scene from={d2.cl - 4} to={en(2)}>
            <div style={{position: 'absolute', left: 210, top: 110}}><H1 size={60}>Claude viết cũng vậy: <span style={{color: U.teal}}>từng mẩu chữ một</span></H1></div>
            <Doan from={d2.nhin} to={d2.het + 20} />
          </Scene>

          {/* 3 hai giai đoạn */}
          <Scene from={st(3)} to={en(3)}>
            <Khoi x={130} y={100} w={800} h={400} at={at(3, 'Một')} c={U.blue}><H1 size={44} c={U.blue}>1. Đọc và luyện đoán</H1><Nho size={28}>Một lượng văn bản khổng lồ</Nho>
              <div style={{position: 'relative', height: 210, marginTop: 16, overflow: 'hidden'}}>{Array.from({length: 36}).map((_, i) => { const p = ((f + i * 23) % 120) / 120; return <div key={i} style={{position: 'absolute', left: (i % 12) * 62, top: 210 - p * 250, width: 44, height: 56, borderRadius: 6, background: ['#dbe7f5', '#e7eef7', '#cfdff1'][i % 3], opacity: 1 - p}}><div style={{margin: '8px 6px', height: 5, background: '#9fb6d1'}} /><div style={{margin: '6px', height: 5, background: '#9fb6d1'}} /></div>; })}</div></Khoi>
            <Khoi x={990} y={100} w={800} h={400} at={at(3, 'Hai', 1)} c={PUR}><H1 size={44} c={PUR}>2. Con người dạy thêm</H1><Nho size={28}>Theo một bộ nguyên tắc công khai</Nho>
              <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 16}}>{([['Hữu ích', 'hữu'], ['Trung thực', 'trung'], ['Không gây hại', 'gây']] as const).map(([t, w]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: V(f, at(3, w)), transform: `translateX(${(1 - V(f, at(3, w), 12)) * 40}px)`}}><div style={{width: 48, height: 48, borderRadius: 24, background: PUR, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 800}}>✓</div><H1 size={38}>{t}</H1></div>)}</div></Khoi>
            <Khoi x={130} y={540} w={1660} h={320} at={at(3, 'Trong')} style={{background: f >= at(3, 'Hãy') ? '#fff8e6' : '#fff'}}>
              {f < at(3, 'Hãy') - 3 ? <div style={{display: 'flex', alignItems: 'center', gap: 50, height: '100%'}}><div style={{fontSize: 130, position: 'relative'}}>📖<svg width={170} height={170} style={{position: 'absolute', left: -10, top: -6}}><line x1={20} y1={20} x2={20 + 130 * V(f, at(3, 'không', 1), 12)} y2={20 + 130 * V(f, at(3, 'không', 1), 12)} stroke={U.red} strokeWidth={14} strokeLinecap="round" /></svg></div><H1 size={54}>Không có bước nào là <span style={{color: U.red}}>mở tài liệu ra kiểm</span></H1></div>
                : <div style={{display: 'flex', alignItems: 'center', gap: 50, height: '100%'}}><div style={{fontSize: 130}}>🧠</div><div><H1 size={54}>Một người bạn đọc rất rộng,</H1><H1 size={54} c={OR} style={{opacity: V(f, at(3, 'nhưng'))}}>nhưng luôn trả lời bằng trí nhớ</H1></div></div>}
            </Khoi>
          </Scene>

          {/* 4 thí nghiệm 1 */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 84, textAlign: 'center'}}><H1 size={52}>Thí nghiệm 1 · Cùng một câu, hai lần</H1></div>
            {[['Lần 1', ['Sương Mai Coffee', 'Góc Phố Nhỏ', 'Chiều Đà Lạt'], U.blue], ['Lần 2', ['Sương Mù Nhỏ', 'Góc Thông Cà Phê', 'Hiên Mây Đà Lạt'], PUR]].map(([t, l, c], i) => (
              <Khoi key={t as string} x={170 + i * 810} y={180} w={770} h={470} at={at(4, 'gửi') + i * 8} c={c as string}><H1 size={34} c={c as string}>{t as string}</H1>
                <div style={{marginTop: 14}}><Hoi o={V(f, at(4, 'Đặt') + i * 6)} size={27}>Đặt cho tôi 3 tên quán cà phê nhỏ ở Đà Lạt. Chỉ trả lời 3 tên.</Hoi></div>
                <Dap o={1} size={36}>{(l as string[]).map((x, k) => <div key={x} style={{opacity: V(f, at(4, 'Hai', 1) + i * 8 + k * 7), marginBottom: 8}}>• {x}</div>)}</Dap></Khoi>
            ))}
            <Vien at={at(4, 'không')} out={at(4, 'Đó') - 4} x={960} y={745} c={OR} size={44}>6 cái tên, không tên nào trùng</Vien>
            <Vien at={at(4, 'Đó')} out={at(4, 'Cần') - 4} x={960} y={745} c="#4b5563" size={38}>Không phải lỗi: nhiều chữ cùng hợp lý</Vien>
            <Vien at={at(4, 'Cần')} x={560} y={745} c={U.teal} size={36}>Cần ý tưởng → món quà</Vien>
            <Vien at={at(4, 'Cần', 1)} x={1350} y={745} c={U.blue} size={36}>Cần ổn định → đưa khuôn mẫu</Vien>
          </Scene>

          {/* 5 thí nghiệm 2 */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 84, textAlign: 'center'}}><H1 size={52}>Thí nghiệm 2 · Hỏi chuyện tuần này</H1></div>
            <Khoi x={150} y={170} w={1620} h={370} at={st(5) + 8} c={U.blue}>
              <Hoi o={V(f, at(5, 'hỏi'))}>Kể 3 tin tức nổi bật tuần này ở Việt Nam, kèm tên báo và đường link. <To a={at(5, 'không')} c="#f2b544">Không tìm trên web</To>, chỉ dựa vào kiến thức sẵn có của bạn.</Hoi>
              <Dap o={V(f, at(5, 'Claude'))} size={33}>Mình không thể kể chính xác 3 tin nổi bật tuần này (…). <To a={at(5, 'Kiến')} c="#0f9f8f">Kiến thức của mình chỉ đến khoảng tháng 6/2026</To>, và bạn đã yêu cầu không tìm trên web. Nếu mình đưa tin kèm đường link cụ thể, nhiều khả năng đó là thông tin bịa.</Dap>
            </Khoi>
            <div style={{position: 'absolute', left: 200, top: 600, width: 1520, height: 130, opacity: V(f, at(5, 'dừng'))}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 56, height: 14, borderRadius: 7, background: '#d5dde8'}} /><div style={{position: 'absolute', left: 0, width: 1000 * V(f, at(5, 'dừng'), 24), top: 56, height: 14, borderRadius: 7, background: U.teal}} />
              <div style={{position: 'absolute', left: 985, top: 30, width: 12, height: 66, borderRadius: 6, background: U.ink, opacity: V(f, at(5, 'mốc'))}} /><div style={{position: 'absolute', left: 860, top: -14, opacity: V(f, at(5, 'mốc'))}}><H1 size={34}>Mốc dữ liệu</H1></div>
              <div style={{position: 'absolute', left: 1290, top: 88}}><H1 size={30} c={OR}>hôm nay</H1></div><div style={{position: 'absolute', left: 380, top: 88}}><H1 size={30} c={U.teal}>đã đọc</H1></div><div style={{position: 'absolute', left: 1080, top: 4, opacity: V(f, at(5, 'mốc') + 8)}}><H1 size={30} c={U.red}>chưa biết</H1></div>
            </div>
            <div style={{position: 'absolute', left: 150, right: 150, top: 770, display: 'flex', justifyContent: 'center', gap: 22}}>{([['Giá', 'giá'], ['Luật', 'luật'], ['Lịch', 'lịch'], ['Tin', 'tức', 1]] as [string, string, number?][]).map(([t, w, k]) => <div key={t} style={{padding: '12px 30px', borderRadius: 18, background: '#fff', boxShadow: '0 10px 24px rgba(20,40,80,0.13)', opacity: V(f, at(5, w, k ?? 0))}}><H1 size={34}>{t}</H1></div>)}<div style={{padding: '12px 30px', borderRadius: 18, background: U.teal, opacity: V(f, at(5, 'tìm', 1))}}><H1 size={34} c="#fff">→ tìm web, hoặc đưa tài liệu mới</H1></div></div>
          </Scene>

          {/* 6 thí nghiệm 3 */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 84, textAlign: 'center'}}><H1 size={52}>Thí nghiệm 3 · Cái bẫy</H1></div>
            <Khoi x={120} y={168} w={820} h={500} at={at(6, 'Nhờ')} c={U.teal}><H1 size={34} c={U.teal}>Hỏi sự thật</H1><div style={{marginTop: 12}}><Hoi o={V(f, at(6, 'trích'))} size={25}>Trích nguyên văn 2 câu của ông Nguyễn Văn Khải, giám đốc công ty phân bón Tân Lộc Phát… <b style={{color: U.red}}>(Lumipath tự nghĩ ra)</b></Hoi></div><Dap o={V(f, at(6, 'từ'))} size={29}>Tôi không thể trích nguyên văn câu nói này. (…) Nếu tôi tự viết ra hai câu kèm tên báo và ngày đăng, <To a={at(6, 'bịa')} c="#0f9f8f">đó sẽ là thông tin bịa đặt.</To></Dap></Khoi>
            <Khoi x={980} y={168} w={820} h={500} at={at(6, 'Nhưng')} c={OR}><H1 size={34} c={OR}>Nhờ viết cho hay</H1><div style={{marginTop: 12}}><Hoi o={V(f, at(6, 'quảng'))} size={25}>Viết bài đăng Facebook bán bánh mì nguyên cám.</Hoi></div><Dap o={V(f, at(6, 'điền'))} size={32}><div>Ổ nhỏ (250g): <To a={at(6, 'giá')} c="#e5484d">25.000đ</To></div><div>Mua 2 ổ lớn tặng ngay <To a={at(6, 'quà')} c="#e5484d">1 hũ bơ đậu phộng mini</To>!</div><div>Giao hàng nội thành nhanh trong <To a={at(6, 'giờ')} c="#e5484d">60 phút</To></div></Dap></Khoi>
            <Vien at={at(6, 'thận')} out={at(6, 'Vậy') - 4} x={530} y={620} c={U.teal} size={34}>Thận trọng</Vien>
            <Vien at={at(6, 'đủ')} out={at(6, 'Vậy') - 4} x={1390} y={620} c={OR} size={34}>Điền cho đủ</Vien>
            <div style={{position: 'absolute', left: 120, right: 120, top: 715, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: V(f, at(6, 'Vậy'))}}><H1 size={40} c={U.red}>Dễ bịa nhất khi bạn nhờ:</H1>{([['Viết', 0], ['Lập kế hoạch', 1], ['Làm ví dụ', 2]] as const).map(([t, k]) => { const a = at(6, 'nhờ', k + 3); return <div key={t} style={{padding: '14px 32px', borderRadius: 20, background: U.red, opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={38} c="#fff">{t}</H1></div>; })}</div>
          </Scene>

          {/* 7 thí nghiệm 4 */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 84, textAlign: 'center'}}><H1 size={52}>Thí nghiệm 4 · Dựng rào</H1></div>
            <Khoi x={120} y={166} w={760} h={330} at={b7.doc} c={U.blue}><H1 size={32} c={U.blue}>Thông báo</H1><div style={{marginTop: 12, fontFamily: SERIF, fontSize: 32, lineHeight: 1.5}}>“{DOC}”</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 525, width: 760, display: 'flex', flexDirection: 'column', gap: 16}}>{['Chỉ dùng thông báo này', 'Không có thì nói không có', 'Mỗi ý kèm câu gốc'].map((t, i) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 26px', borderRadius: 20, background: '#fff', border: `4px solid ${U.teal}`, opacity: V(f, b7.r[i]), transform: `translateX(${(1 - V(f, b7.r[i], 12)) * -50}px)`}}><div style={{fontSize: 36}}>🚧</div><H1 size={38}>{t}</H1></div>)}</div>
            <Khoi x={930} y={166} w={870} h={590} at={b7.q - 4} c={PUR}><Hoi o={V(f, b7.q)} size={32}>Ca tối đổi thế nào?</Hoi>
              <div style={{marginTop: 34, padding: '20px 26px', borderRadius: 20, background: '#fdecec', opacity: V(f, b7.voi)}}><Nho size={24}>Người vội sẽ đáp</Nho><H1 size={44} c={U.red} style={{textDecoration: f >= b7.dap ? 'line-through' : 'none'}}>“Ca tối giữ nguyên”</H1></div>
              <div style={{marginTop: 24, padding: '20px 26px', borderRadius: 20, background: '#e6f5f2', opacity: V(f, b7.dap), transform: `scale(${S(f, b7.dap)})`, transformOrigin: '0 0'}}><Nho size={24}>Claude đáp (thật)</Nho><H1 size={44} c={U.teal}>“Thông báo không đề cập.”</H1></div>
              <div style={{marginTop: 24, opacity: V(f, b7.rao)}}><H1 size={34}>Không đúng tuyệt đối,</H1><H1 size={34} c={U.teal}>nhưng chỗ sai, bạn nhìn ra ngay</H1></div></Khoi>
          </Scene>

          {/* 8 quay lại quảng cáo */}
          <Scene from={st(8)} to={en(8)}>
            <Khoi x={120} y={100} w={700} h={330} at={st(8) + 6} c="#9aa5b1"><H1 size={32} c="#7a8594">Trước: không rào</H1><div style={{marginTop: 14, fontSize: 30, lineHeight: 1.6, fontWeight: 500, color: '#7a8594'}}>Ổ nhỏ (250g): 25.000đ<br />Tặng 1 hũ bơ đậu phộng mini<br />Giao trong 60 phút</div></Khoi>
            <Khoi x={120} y={460} w={700} h={380} at={at(8, 'thêm')} c={U.blue}><H1 size={32} c={U.blue}>Thêm một dòng rào</H1><div style={{marginTop: 14, fontSize: 31, lineHeight: 1.5, fontWeight: 600}}><To a={at(8, 'chỉ')} c="#2b7fd4">Chỉ dùng thông tin:</To> tên tiệm Bếp Lúa, ổ 500g giá 35.000đ, đặt trước 20h giao sáng hôm sau. <To a={at(8, 'thiếu')} c="#f2b544">Thiếu thì để trong ngoặc vuông,</To> không tự thêm.</div></Khoi>
            <Khoi x={880} y={100} w={920} h={740} at={at(8, 'Lần')} c={U.teal}><H1 size={34} c={U.teal}>Sau: câu trả lời thật</H1>
              <div style={{marginTop: 22, fontSize: 36, lineHeight: 1.75, fontWeight: 500}}><b>🍞 BÁNH MÌ NGUYÊN CÁM – BẾP LÚA</b><br />Ổ bánh mì nguyên cám 500g, giá chỉ <To a={at(8, 'ba')} c="#0f9f8f">35.000đ</To>.<br />📌 Đặt trước 20h, giao sáng hôm sau.<br />📍 Địa chỉ: <To a={at(8, 'địa')} c="#f2b544">[địa chỉ tiệm]</To><br />📞 Đặt hàng: <To a={at(8, 'số')} c="#f2b544">[số điện thoại / link Zalo]</To><br />🚚 Khu vực giao: <To a={at(8, 'khu')} c="#f2b544">[khu vực giao hàng]</To></div>
              <div style={{marginTop: 24, opacity: V(f, at(8, 'chờ'))}}><H1 size={42} c={OR}>Để trống, chờ bạn điền</H1></div></Khoi>
          </Scene>

          {/* 9 token, cửa sổ */}
          <Scene from={st(9)} to={en(9)}>
            <Khoi x={120} y={110} w={820} h={720} at={at(9, 'Token')} c={U.blue}><H1 size={52} c={U.blue}>Token</H1><Nho size={30}>Mẩu chữ Claude đếm</Nho>
              <div style={{marginTop: 40, display: 'flex', flexWrap: 'wrap', gap: kf(f, [[at(9, 'mẩu'), 2], [at(9, 'mẩu') + 14, 16]], 1)}}>{['Tóm', ' tắt', ' bảng', ' giá', ' này', ' thành', ' 3', ' dòng', '.'].map((t, i) => <span key={i} style={{padding: '10px 14px', borderRadius: 12, background: f >= at(9, 'mẩu') ? ['#dbe9f8', '#e6e0fa', '#dff3ef'][i % 3] : 'transparent', fontFamily: FONT, fontWeight: 700, fontSize: 40, whiteSpace: 'pre'}}>{t.trim()}</span>)}</div>
              <div style={{marginTop: 50, opacity: V(f, at(9, 'hạn'))}}><H1 size={34}>Hạn mức của bạn tính bằng token</H1><div style={{marginTop: 16, height: 40, borderRadius: 20, background: '#e3e9f1', overflow: 'hidden'}}><div style={{height: '100%', width: `${100 - 62 * V(f, at(9, 'hạn') + 6, 30)}%`, background: U.blue, borderRadius: 20}} /></div><Nho size={22}>Cách tách mẩu và thanh hạn mức: hình minh họa</Nho></div></Khoi>
            <Khoi x={980} y={110} w={820} h={720} at={at(9, 'Cửa')} c={PUR}><H1 size={52} c={PUR}>Cửa sổ ngữ cảnh</H1><Nho size={30}>Phần chữ Claude nhìn thấy trong một cuộc</Nho>
              <div style={{position: 'relative', marginTop: 24, height: 360, borderRadius: 20, border: `5px solid ${PUR}`, overflow: 'hidden', background: '#faf8ff'}}>{Array.from({length: 16}).map((_, i) => { const y = 340 - ((f - at(9, 'Cửa')) * 1.5 - i * 46); const ok = (f - at(9, 'Cửa')) * 1.5 - i * 46 > 0; return ok ? <div key={i} style={{position: 'absolute', left: i % 2 ? 250 : 30, top: y, width: 430, height: 32, borderRadius: 10, background: i === 0 ? U.amber : i % 2 ? '#ded6f7' : '#ece8fa', opacity: y < 120 ? Math.max(0.15, y / 120) : 1}} /> : null; })}</div>
              <div style={{marginTop: 18, opacity: V(f, at(9, 'chìm'))}}><H1 size={32}>Càng dài càng tốn, chi tiết cũ dễ chìm</H1></div></Khoi>
            <Vien at={at(9, 'mỗi')} x={960} y={850} c={U.teal} size={42}>Mỗi việc, một cuộc</Vien>
          </Scene>

          {/* 10 model */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={64}>Chọn model nào?</H1><div style={{opacity: V(f, at(10, 'mặc'))}}><H1 size={46} c={U.teal}>Mới bắt đầu: cứ để mặc định</H1></div></div>
            <div style={{position: 'absolute', left: 110, right: 110, top: 330, display: 'flex', justifyContent: 'center', gap: 30}}>{([['Haiku', 'Việc ngắn, lặp lại', 'Haiku', 1], ['Sonnet', 'Email, tóm tắt hằng ngày', 'Sonnet', 1], ['Opus', 'Kế hoạch nhiều bước', 'Opus', 0], ['Fable', 'Việc khó nhất', 'Fable', 0]] as const).map(([t, n, w, free], i) => { const a = at(10, w); const hl = free ? V(f, at(10, 'miễn')) : 0; const dim = !free && f >= at(10, 'miễn') ? 0.4 : 1; return <div key={t} style={{width: 400, boxSizing: 'border-box', padding: '34px 30px', borderRadius: 30, background: '#fff', borderTop: `10px solid ${ACC[i]}`, boxShadow: hl > 0.3 ? `0 0 0 ${6 * hl}px ${U.teal}, 0 24px 60px rgba(20,40,80,0.16)` : '0 24px 60px rgba(20,40,80,0.16)', opacity: V(f, a) * dim, transform: `translateY(${(1 - S(f, a)) * 50}px)`}}><H1 size={56} c={ACC[i]}>{t}</H1><Nho size={32}>{n}</Nho><div style={{marginTop: 24, display: 'flex', gap: 8}}>{[0, 1, 2, 3].map((k) => <div key={k} style={{width: 56, height: 14, borderRadius: 7, background: k <= i ? ACC[i] : '#e3e9f1'}} />)}</div></div>; })}</div>
            <Vien at={at(10, 'miễn')} x={960} y={760} c={U.teal} size={42}>Gói miễn phí: Haiku và Sonnet, đủ cho khóa này</Vien>
          </Scene>

          {/* 11 không chắc */}
          <Scene from={st(11)} to={en(11)}>
            <Khoi x={150} y={180} w={780} h={520} at={st(11) + 6} c={OR}><Dap o={1} size={48}>“Tôi không chắc.”</Dap><div style={{marginTop: 40, opacity: V(f, at(11, 'chỉ'))}}><div style={{fontSize: 70}}>📍</div><H1 size={48} c={OR}>Nó đang chỉ đúng chỗ bạn cần kiểm</H1></div></Khoi>
            <Khoi x={990} y={180} w={780} h={520} at={at(11, 'Khi', 1)} c={PUR}><Dap o={1} size={48}>“Tôi không thể làm việc này.”</Dap><div style={{marginTop: 40, opacity: V(f, at(11, 'nói', 1))}}><H1 size={42}>1. Nói rõ bối cảnh, mục đích</H1><H1 size={42} c={PUR} style={{opacity: V(f, at(11, 'rồi')), marginTop: 12}}>2. Hỏi lại</H1></div></Khoi>
          </Scene>

          {/* 12 kết */}
          <Scene from={st(12)} to={en(12)}>
            <Khoi x={150} y={110} w={860} at={st(12) + 4} dx={-40}><QC a={[-100, -100, -100]} blank={at(12, 'trống')} /></Khoi>
            <div style={{position: 'absolute', left: 1080, top: 150, width: 720}}>
              <H1 size={56}>Giá 25.000đ từ đâu ra?</H1>
              <div style={{marginTop: 24, opacity: V(f, at(12, 'Từ', 1))}}><H1 size={62} c={U.red}>Từ chỗ trống bạn để lại</H1></div>
              <div style={{marginTop: 34, opacity: V(f, at(12, 'Claude'))}}><H1 size={40}>Claude luôn điền chỗ trống bằng chữ hợp lý nhất.</H1></div>
              <div style={{marginTop: 34, display: 'flex', gap: 20}}><div style={{flex: 1, padding: '22px 26px', borderRadius: 22, background: U.teal, opacity: V(f, at(12, 'được'))}}><H1 size={36} c="#fff">Chỗ nào được điền</H1></div><div style={{flex: 1, padding: '22px 26px', borderRadius: 22, background: U.red, opacity: V(f, at(12, 'phải'))}}><H1 size={36} c="#fff">Chỗ nào phải để trống</H1></div></div>
              <div style={{marginTop: 22, opacity: V(f, at(12, 'quyết'))}}><H1 size={44}>Bạn là người quyết định.</H1></div>
            </div>
          </Scene>

          {/* 13 */}
          <Scene from={st(13)} to={TOTAL + 30} noOut>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>{([['Hỏi cùng một câu hai lần', 'Xem khác nhau chỗ nào', 'Một'], ['Nhờ viết một bài bán hàng', 'Khoanh mọi chi tiết bạn không đưa', 'Hai'], ['Thêm ba câu rào, gửi lại', 'So hai bản', 'Ba']] as const).map(([t, n, w], i) => <Tile key={t} at={at(13, w, i === 1 ? 1 : 0)} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}</div>
            <Vien at={at(13, 'Câu')} x={960} y={640} c="#0e1628" size={34}>Câu mẫu: khung tối trong bài 5 → Sao chép</Vien>
            <Fade at={at(13, 'Hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 710, textAlign: 'center'}}><H1 size={44} c={U.teal}>Tiếp theo → Bài 6: Claude khác gì chatbot thông thường</H1></Fade>
            <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, color: C.muted, opacity: V(f, at(13, 'sáu'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 24–25/11/2026.</div>
          </Scene>

          <Buoc at={st(2) + 4} out={en(3) - 6} n="?" text="Claude viết thế nào" />
          <Buoc at={st(4) + 4} out={en(7) - 6} n="4" text="Bốn thí nghiệm" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="✓" text="Áp dụng" />
          <Buoc at={st(9) + 4} out={en(11) - 6} n="+" text="Biết thêm" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
