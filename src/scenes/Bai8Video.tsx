// Video bài 8 "Viết prompt hiệu quả": thêm từng lớp C-T-R vào một câu, xem Claude bớt bịa; mọi câu trả lời là kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {The as TheK} from './Kho';
import {Background, Scene} from '../components/Stage';
import {C, FONT} from '../lib/tokens';
import {cl} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, may, Ngoac, OR, PUR, S, So, To, V} from './Khung';
import voJ from '../vo8.json';
import tlJ from '../timeline8.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 14, 15: 16};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);
const RED = '#e5484d', TEAL = '#0f9f8f', YEL = '#f2b544';

// ---------- bài đăng mô phỏng ----------
const Bai: React.FC<{x: number; y: number; w: number; h: number; at: number; tag: string; c: string; chu?: number; icon?: number; children: React.ReactNode; size?: number; dx?: number}> = ({x, y, w, h, at: a, tag, c, chu, icon, children, size = 33, dx = 60}) => {
  const f = useCurrentFrame(); const n = interpolate(f, [a, a + 30], [0, 1], cl);
  return (
    <Khoi x={x} y={y} w={w} h={h} at={a} dx={dx} c={c}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 16}}>
        <div style={{width: 58, height: 58, borderRadius: 29, background: '#fdf1dc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>🥖</div>
        <div style={{flex: 1}}><H1 size={30}>Tiệm bánh</H1><Nho size={22}>{tag}</Nho></div>
        {chu !== undefined && <div style={{display: 'flex', gap: 12}}><div style={{padding: '6px 18px', borderRadius: 999, background: c + '22'}}><H1 size={27} c={c} style={{whiteSpace: 'nowrap'}}>{Math.round(chu * n)} chữ</H1></div>{icon !== undefined && <div style={{padding: '6px 18px', borderRadius: 999, background: c + '22'}}><H1 size={27} c={c} style={{whiteSpace: 'nowrap'}}>{Math.round(icon * n)} biểu tượng</H1></div>}</div>}
      </div>
      <div style={{fontFamily: FONT, fontSize: size, fontWeight: 500, lineHeight: 1.42, color: U.ink}}>{children}</div>
    </Khoi>
  );
};
const Mo: React.FC<{out: number; children: React.ReactNode}> = ({out, children}) => { const f = useCurrentFrame(); return <div style={{opacity: 0.6 * (1 - V(f, out - 6, 8))}}>{children}</div>; };
const D: React.FC<{children: React.ReactNode; mt?: number}> = ({children, mt = 14}) => <div style={{marginTop: mt}}>{children}</div>;

// ---------- ba lớp bánh ----------
const LOP = [['C', 'Bối cảnh', '#c9761c'], ['T', 'Nhiệm vụ', '#2b7fd4'], ['R', 'Quy tắc', '#0f9f8f']] as const;
const The: React.FC<{i: number; y: number; h: number; at: number; children: React.ReactNode; w?: number; dim?: number}> = ({i, y, h, at: a, children, w = 700, dim = 1}) => {
  const f = useCurrentFrame(); const [k, t, c] = LOP[i];
  return <div style={{position: 'absolute', left: 120, top: y, width: w, height: h, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 26, background: '#fff', borderLeft: `14px solid ${c}`, boxShadow: '0 18px 44px rgba(20,40,80,0.15)', opacity: V(f, a) * dim, transform: `translateY(${(1 - S(f, a)) * -70}px)`}}><div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8}}><So n={k} c={c} s={46} /><H1 size={34} c={c}>{t}</H1></div><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 500, lineHeight: 1.4, color: U.ink}}>{children}</div></div>;
};
const HuBo: React.FC<{s?: number; style?: React.CSSProperties}> = ({s = 120, style}) => (
  <svg width={s} height={s * 1.15} viewBox="0 0 100 115" style={style}>
    <rect x={18} y={4} width={64} height={18} rx={6} fill="#c9761c" /><rect x={10} y={24} width={80} height={86} rx={16} fill="#e0a55a" stroke="#b5762c" strokeWidth={3} />
    <rect x={16} y={48} width={68} height={40} rx={6} fill="#fff" /><text x={50} y={66} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={700} fill="#7a4a12">BƠ ĐẬU</text><text x={50} y={81} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={700} fill="#7a4a12">PHỘNG</text>
  </svg>
);

const CHAP = [['Hũ bơ lạ', 1, 1], ['Ba lớp', 2, 2], ['Thêm từng lớp', 3, 6], ['Quy tắc đo được', 7, 8], ['CRAFT', 9, 10], ['Claude hỏi lại', 11, 11], ['Bọc thẻ', 12, 12], ['Tự chấm', 13, 14], ['Tự làm', 15, 15]] as const;
const CRAFT = [['C', 'Bối cảnh', 'Chuỗi cà phê, 3 bạn pha chế ca tối', 'Bối', 0], ['R', 'Vai trò', 'Chuyên viên tuyển dụng ngành ăn uống', 'Vai', 0], ['A', 'Yêu cầu', 'Viết tin đăng nhóm việc làm', 'Yêu', 0], ['F', 'Định dạng', '3 phần, dưới 150 chữ', 'Định', 0], ['T', 'Giọng văn', 'Trẻ trung, rõ ràng', 'Giọng', 0]] as const;
const CCOL = ['#c9761c', '#6a4fd8', '#2b7fd4', '#0f9f8f', '#e5484d'];

const Khoa: React.FC<{x: number; at: number; c: string; title: string; lines: React.ReactNode; note: React.ReactNode}> = ({x, at: a, c, title, lines, note}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: 176, width: 800, opacity: V(f, a), transform: `translateY(${(1 - S(f, a)) * 60}px)`}}>
      <div style={{width: 520, height: 690, margin: '0 auto', borderRadius: 56, background: 'linear-gradient(170deg,#24395e,#0f1c33)', border: '10px solid #111', boxSizing: 'border-box', padding: '34px 22px', boxShadow: '0 30px 70px rgba(20,40,80,0.35)'}}>
        <div style={{textAlign: 'center', fontFamily: FONT, color: '#fff'}}><div style={{fontSize: 26, fontWeight: 500, opacity: 0.8}}>Thứ Sáu, 27 tháng 11</div><div style={{fontSize: 96, fontWeight: 700, lineHeight: 1.1}}>07:15</div></div>
        <div style={{marginTop: 26, padding: '18px 20px', borderRadius: 24, background: 'rgba(255,255,255,0.95)'}}><div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8}}><div style={{width: 34, height: 34, borderRadius: 10, background: c, color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✉</div><H1 size={24}>{title}</H1></div><div style={{fontFamily: FONT, fontSize: 27, fontWeight: 500, lineHeight: 1.4, color: U.ink}}>{lines}</div></div>
        {note}
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai8Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const drop1 = at(1, 'giật'), jar14 = at(14, 'hũ'), c9 = at(9, 'Claude') - 8, s13 = at(13, 'Nhưng') - 4, ch14 = at(14, 'Vậy') - 6;
  const fall = interpolate(f, [jar14, jar14 + 10, jar14 + 16], [-420, 14, 0], cl);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 hũ bơ lạ */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 76}}><Fade at={4}><Nho size={28}>Bài 8 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={48}>Viết prompt hiệu quả</H1></Fade></div>
            <Bai x={120} y={206} w={1080} h={680} at={14} tag="Claude viết, Sonnet 5.5, trích" c={OR} size={34} dx={-40}>
              <b>🍞 BÁNH MÌ NGUYÊN CÁM – ĂN NGON, SỐNG KHỎE MỖI NGÀY 🌾</b>
              <D>✅ Ít đường, <To a={at(1, 'Không')} c={RED}>không chất bảo quản, không phẩm màu</To></D>
              <D>💰 Ổ nhỏ (250g): XX.000đ · Ổ lớn (500g): XX.000đ</D>
              <D>🎁 ƯU ĐÃI KHAI TRƯƠNG / TUẦN NÀY:</D>
              <D mt={4}><To a={at(1, 'Mua')} c={RED}><b>Mua 2 ổ tặng 1 hũ bơ đậu phộng mini</b></To></D>
              <D>📍 Địa chỉ: [Địa chỉ tiệm]</D>
              <D><span style={{color: U.blue}}>#eatclean #songlanh #giamcan (…)</span></D>
            </Bai>
            <div style={{position: 'absolute', left: 1240, top: 220, width: 280, textAlign: 'center', opacity: V(f, at(1, 'Chủ'))}}><div style={{fontSize: 150, lineHeight: 1.2, transform: `scale(${S(f, at(1, 'Chủ'))}) rotate(${f > drop1 && f < drop1 + 24 ? Math.sin(f * 1.4) * 7 : 0}deg)`}}>😨</div><H1 size={38}>Chủ tiệm</H1></div>
            <div style={{position: 'absolute', left: 1540, top: 226, width: 260, textAlign: 'center', opacity: V(f, at(1, 'bơ', 1) - 6), transform: `scale(${S(f, at(1, 'bơ', 1) - 6)})`}}><HuBo s={150} /></div>
            <div style={{position: 'absolute', left: 1240, top: 500, width: 570, textAlign: 'center', opacity: V(f, at(1, 'bơ', 1)), transform: `scale(${S(f, at(1, 'bơ', 1))})`}}><H1 size={52} c={U.red}>Ở đâu ra?</H1></div>
            <Khoi x={1240} y={640} w={570} at={at(1, 'Lời')} c={U.blue} dy={50}><Nho size={26}>Lời dặn chỉ có một câu</Nho><div style={{marginTop: 12}}><Hoi size={32}>{may(f, at(1, 'viết', 1) - 4, 'Viết bài đăng Facebook bán bánh mì nguyên cám.', 24)}</Hoi></div></Khoi>
          </Scene>

          {/* 2 ba lớp */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={54}>Prompt = <span style={{color: U.teal}}>lời giao việc</span></H1></div>
            <Khoi x={120} y={190} w={820} h={316} at={st(2) + 8} c={U.blue} dx={-50}><div style={{display: 'flex', gap: 34, alignItems: 'center', height: '100%'}}><div style={{fontSize: 140, transform: `rotate(${Math.sin(f / 14) * 3}deg)`}}>🙂</div><div><H1 size={44} c={U.blue}>Nhân viên mới</H1><H1 size={34} style={{marginTop: 8, opacity: V(f, at(2, 'giỏi'))}}>✓ Rất giỏi</H1><H1 size={34} c={U.red} style={{opacity: V(f, at(2, 'chưa'))}}>✗ Chưa biết gì về chỗ bạn làm</H1></div></div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 556, width: 820, display: 'flex', gap: 22}}>{['Khách nào?', 'Giá bao nhiêu?', 'Đặt ở đâu?'].map((t, i) => { const a = at(2, 'trống') + i * 5, b = at(2, 'đoán') + i * 6; return <div key={t} style={{flex: 1, height: 190, borderRadius: 24, border: '4px dashed #b9c4d0', background: '#ffffffaa', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={29} style={{whiteSpace: 'nowrap'}}>{t}</H1><H1 size={40} c={U.red} style={{opacity: V(f, b), transform: `scale(${S(f, b)})`}}>đoán!</H1></div>; })}</div>
            <div style={{position: 'absolute', left: 1010, top: 130, width: 790}}><H1 size={40} style={{opacity: V(f, at(2, 'giao', 1)), textAlign: 'center', whiteSpace: 'nowrap'}}>Giao việc theo ba lớp</H1></div>
            {LOP.map(([k], i) => <div key={'g' + k} style={{position: 'absolute', left: 1040, top: 640 - i * 190, width: 730, height: 168, boxSizing: 'border-box', borderRadius: i === 2 ? '84px 84px 26px 26px' : 26, border: '4px dashed #b9c4d0', background: '#ffffff88', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: V(f, st(2) + 14 + i * 5)}}><H1 size={60} c="#b9c4d0">?</H1></div>)}
            {LOP.map(([k, t, c], i) => { const a = at(2, ['Bối', 'Nhiệm', 'Quy'][i]); const p = S(f, a); const g = at(2, 'Gọi'); return <div key={k} style={{position: 'absolute', left: 1040, top: 640 - i * 190, width: 730, height: 168, borderRadius: i === 2 ? '84px 84px 26px 26px' : 26, background: c, boxShadow: '0 24px 50px rgba(20,40,80,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, opacity: V(f, a, 6), transform: `translateY(${(1 - p) * -160}px)`}}><div style={{width: 92, height: 92, borderRadius: 46, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.16 * Math.max(0, Math.sin(((f - g - i * 14) / 14) * Math.PI)) * (f > g + i * 14 && f < g + i * 14 + 14 ? 1 : 0)})`}}><H1 size={56} c={c}>{k}</H1></div><H1 size={52} c="#fff">{t}</H1></div>; })}
          </Scene>

          {/* 3 bối cảnh */}
          <Scene from={st(3)} to={en(3)}>
            <The i={0} y={110} h={640} at={st(3) + 6}>
              <div style={{display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20}}>{([['Bạn là ai', 'bạn'], ['Bán gì', 'bán'], ['Cho ai', 'cho'], ['Số liệu thật', 'số']] as const).map(([t, w]) => <div key={t} style={{padding: '6px 20px', borderRadius: 999, background: '#fdf1dc', opacity: V(f, at(3, w)), transform: `scale(${S(f, at(3, w))})`}}><H1 size={28} c={OR}>{t}</H1></div>)}</div>
              <div style={{fontSize: 34, lineHeight: 1.5}}><span style={{opacity: V(f, at(3, 'Tiệm'))}}>Tôi có <To a={at(3, 'Tiệm')} c={YEL}>tiệm bánh nhỏ ở Đà Nẵng</To>, vừa ra mắt bánh mì nguyên cám ít đường, nướng mỗi sáng.</span><br /><span style={{opacity: V(f, at(3, 'Khách'))}}>Khách chủ yếu là <To a={at(3, 'dân')} c={YEL}>dân văn phòng 25–40 tuổi</To>.</span><br /><span style={{opacity: V(f, at(3, 'Hai'))}}>Giá <To a={at(3, 'Hai')} c={YEL}>25.000đ/ổ, combo 5 ổ 110.000đ</To>, giao miễn phí nội thành từ 5 ổ.</span></div>
            </The>
            {f < at(3, 'Chạy') + 4 && <Mo out={at(3, 'Chạy')}><Bai x={870} y={110} w={930} h={640} at={st(3) + 10} tag="Lần trước: chỉ một câu dặn" c={U.red} size={35}><b>🍞 BÁNH MÌ NGUYÊN CÁM – ĂN NGON, SỐNG KHỎE MỖI NGÀY 🌾</b><D>✅ Ít đường, <To a={0} c={RED}>không chất bảo quản, không phẩm màu</To></D><D>💰 Ổ nhỏ (250g): XX.000đ</D><D>🎁 <To a={0} c={RED}>Mua 2 ổ tặng 1 hũ bơ đậu phộng mini</To></D></Bai></Mo>}
            <Bai x={870} y={110} w={930} h={640} at={at(3, 'Chạy')} tag="Chạy lại, câu trả lời thật, trích" c={OR} size={35}>
              <b>🥖 BÁNH MÌ NGUYÊN CÁM ÍT ĐƯỜNG – NƯỚNG MỚI MỖI SÁNG 🌾</b>
              <D>🔸 1 ổ: <To a={at(3, 'giá')} c={TEAL}><b>25.000đ</b></To></D>
              <D mt={6}>🔸 Combo 5 ổ: <To a={at(3, 'giá')} c={TEAL}><b>110.000đ</b></To> (tiết kiệm 15.000đ)</D>
              <D mt={6}>🚚 Freeship nội thành Đà Nẵng từ 5 ổ</D>
              <D mt={22}>⏰ (…) Bạn nên <To a={at(3, 'đặt')} c={RED}>đặt trước tối hôm trước</To> để có bánh nóng cho sáng hôm sau nhé!</D>
            </Bai>
            <div style={{position: 'absolute', left: 1590, top: 290, opacity: V(f, at(3, 'hũ') - 4) * (1 - V(f, at(3, 'biến') + 8, 12)), transform: `scale(${1 - 0.5 * V(f, at(3, 'biến'), 20)})`}}><HuBo s={110} /></div>
            <Vien at={at(3, 'giá')} out={at(3, 'Nhưng') - 4} x={960} y={826} c={U.teal} size={40}>✓ Giá đúng, hũ bơ biến mất</Vien>
            <Vien at={at(3, 'Tiệm', 1)} x={960} y={826} c={U.red} size={40}>✗ Tiệm đâu có quy định này</Vien>
          </Scene>

          {/* 4 nhiệm vụ */}
          <Scene from={st(4)} to={en(4)}>
            <The i={0} y={96} h={88} at={st(4) + 4} dim={0.55}><span /></The>
            <The i={1} y={206} h={544} at={st(4) + 8}>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>{([['Viết', 'viết'], ['Tóm tắt', 'tóm'], ['So sánh', 'so'], ['Liệt kê', 'liệt']] as const).map(([t, w]) => <div key={t} style={{padding: '10px 22px', borderRadius: 18, background: '#e6f5f2', opacity: V(f, at(4, w)), transform: `scale(${S(f, at(4, w))})`}}><H1 size={34} c={U.teal}>✓ {t}</H1></div>)}</div>
              <div style={{display: 'flex', gap: 14, marginTop: 16}}>{([['Giúp', 'giúp'], ['Làm', 'làm'], ['Xem', 'xem']] as const).map(([t, w]) => <div key={t} style={{flex: 1, padding: '10px 18px', borderRadius: 18, background: '#fdecec', opacity: V(f, at(4, w)), transform: `scale(${S(f, at(4, w))})`}}><H1 size={34} c={U.red}>✗ {t}</H1></div>)}</div>
              <div style={{marginTop: 24, fontSize: 36, lineHeight: 1.45, opacity: V(f, at(4, 'Rồi'))}}><To a={at(4, 'Rồi')} c={'#2b7fd4'}>Viết</To> 1 bài đăng Facebook giới thiệu bánh, <To a={at(4, 'kêu')} c={YEL}>kêu gọi đặt trước cho tuần sau</To>.</div>
            </The>
            {f < at(4, 'Chạy') + 4 && <Mo out={at(4, 'Chạy')}><Bai x={870} y={96} w={930} h={654} at={st(4) + 10} tag="Lần trước: có Bối cảnh" c={OR} chu={156} icon={15} size={34}><b>🥖 BÁNH MÌ NGUYÊN CÁM ÍT ĐƯỜNG – NƯỚNG MỚI MỖI SÁNG 🌾</b><D>🔸 1 ổ: 25.000đ</D><D mt={6}>🔸 Combo 5 ổ: 110.000đ (tiết kiệm 15.000đ)</D><D mt={20}>⏰ (…) Bạn nên <To a={0} c={RED}>đặt trước tối hôm trước</To> để có bánh nóng cho sáng hôm sau nhé!</D></Bai></Mo>}
            <Bai x={870} y={96} w={930} h={654} at={at(4, 'Chạy')} tag="Chạy lại, trích" c={U.blue} chu={218} icon={16} size={34}>
              <b>🌾 BÁNH MÌ NGUYÊN CÁM ÍT ĐƯỜNG – NƯỚNG MỖI SÁNG CHO DÂN VĂN PHÒNG ĐÀ NẴNG 🌾</b>
              <D>(…)</D>
              <D><To a={at(4, 'lời')} c={TEAL}><b>📅 NHẬN ĐẶT TRƯỚC CHO TUẦN SAU</b></To></D>
              <D mt={8}><To a={at(4, 'mỗi')} c={RED}>Mỗi ngày mình chỉ nướng theo số lượng đã đặt</To>, nên bạn đặt sớm để giữ phần nhé!</D>
              <D>💡 Rủ đồng nghiệp đặt chung 1 combo, chia ra mỗi người chỉ 22.000đ/ổ (…)</D>
            </Bai>
            <Vien at={at(4, 'đúng')} out={at(4, 'Nhưng') - 4} x={960} y={826} c={U.teal} size={40}>✓ Có lời mời đặt trước</Vien>
            <Vien at={at(4, 'lời', 1)} x={960} y={826} c={U.red} size={40}>✗ Dài, nhiều biểu tượng, thêm một lời hứa mới</Vien>
          </Scene>

          {/* 5 quy tắc */}
          <Scene from={st(5)} to={en(5)}>
            <The i={0} y={84} h={84} at={st(5) + 2} dim={0.55}><span /></The>
            <The i={1} y={180} h={84} at={st(5) + 5} dim={0.55}><span /></The>
            <The i={2} y={276} h={498} at={st(5) + 8}>
              <div style={{marginTop: 8, display: 'flex', flexDirection: 'column', gap: 15, fontSize: 36}}>{([['80–120 chữ', 'Tám', 0], ['Xưng “tiệm”, gọi “bạn”', 'Xưng', 0], ['Nêu giá, giao hàng, cách đặt', 'Xưng', 22], ['Tối đa 2 biểu tượng', 'Tối', 0]] as const).map(([t, w, d]) => <div key={t} style={{opacity: V(f, at(5, w) + d), transform: `translateX(${(1 - S(f, at(5, w) + d)) * -40}px)`}}>• {t}</div>)}
                <div style={{padding: '16px 22px', borderRadius: 20, background: '#e6f5f2', border: `4px solid ${U.teal}`, opacity: V(f, at(5, 'không')), transform: `scale(${S(f, at(5, 'không')) * (1 + 0.02 * Math.sin(f / 8))})`}}><H1 size={31} c={U.teal} style={{whiteSpace: 'nowrap'}}>⭐ Không thêm thông tin tôi chưa nêu</H1></div></div>
            </The>
            {f < at(5, 'Chạy') + 4 && <Mo out={at(5, 'Chạy')}><Bai x={870} y={84} w={930} h={690} at={st(5) + 10} tag="Lần trước: có C và T" c={U.blue} chu={218} icon={16} size={34}><b>🌾 BÁNH MÌ NGUYÊN CÁM ÍT ĐƯỜNG – NƯỚNG MỖI SÁNG CHO DÂN VĂN PHÒNG ĐÀ NẴNG 🌾</b><D>(…)</D><D><b>📅 NHẬN ĐẶT TRƯỚC CHO TUẦN SAU</b></D><D mt={8}><To a={0} c={RED}>Mỗi ngày mình chỉ nướng theo số lượng đã đặt</To>, nên bạn đặt sớm để giữ phần nhé!</D></Bai></Mo>}
            <Bai x={870} y={84} w={930} h={690} at={at(5, 'Chạy')} tag="Chạy lại, nguyên văn" c={U.teal} chu={95} icon={2} size={32}>
              🥖 Bánh mì nguyên cám ít đường, nướng mới mỗi sáng đã có ở <To a={at(5, 'hai', 2)} c={TEAL}>tiệm</To>!
              <D>Dân văn phòng bận rộn ơi, bạn muốn một bữa sáng nhẹ nhàng, ít đường mà vẫn thơm ngon? Bánh mì nguyên cám của tiệm ra lò nóng hổi mỗi sáng, rất hợp để bạn bắt đầu ngày làm việc.</D>
              <D>Giá chỉ <To a={at(5, 'giá', 1)} c={TEAL}>25.000đ/ổ. Mua combo 5 ổ giá 110.000đ</To>, và tiệm giao miễn phí nội thành Đà Nẵng cho đơn từ 5 ổ.</D>
              <D>Tiệm đang nhận đặt trước cho tuần sau. <To a={at(5, 'cách')} c={TEAL}>Bạn nhắn tin cho trang</To> để chốt đơn sớm nhé 😊</D>
            </Bai>
            <Vien at={at(5, 'Không', 1)} x={960} y={846} c={U.teal} size={42}>✓ Không còn lời hứa lạ</Vien>
          </Scene>

          {/* 6 bốn lần chạy */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 88, textAlign: 'center'}}><H1 size={54}>Vẫn một Claude, vẫn một việc</H1><Nho size={26}>Số chữ của bài đăng, mỗi cách chạy một lần</Nho></div>
            {([['Một câu', 221, 'Tặng hũ bơ đậu phộng', U.red, 0], ['+ Bối cảnh', 156, 'Đặt trước tối hôm trước', OR, 1], ['+ Nhiệm vụ', 218, 'Chỉ nướng theo số đã đặt', OR, 2], ['+ Quy tắc', 95, 'Không lời hứa lạ', U.teal, 3]] as const).map(([t, n, b, c, i]) => { const a = i === 0 ? at(6, 'Một', 2) : i === 3 ? at(6, 'Đủ') : at(6, 'bịa') + i * 10; const a0 = st(6) + 8 + i * 6; const g = interpolate(f, [a0, a0 + 24], [0, 1], cl); const foc = i === 0 ? V(f, at(6, 'Một', 2)) * (1 - V(f, at(6, 'Đủ'))) : i === 3 ? V(f, at(6, 'Đủ')) : 0; return (
              <div key={t} style={{position: 'absolute', left: 190 + i * 395, top: 230, width: 360, textAlign: 'center'}}>
                <div style={{height: 400, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center'}}><H1 size={50} c={c} style={{transform: `scale(${1 + 0.2 * foc})`}}>{Math.round(n * g)}</H1><div style={{width: 180, height: n * 1.45 * g, borderRadius: '20px 20px 0 0', background: c, boxShadow: foc > 0.1 ? `0 0 ${40 * foc}px ${c}99` : undefined}} /></div>
                <div style={{height: 5, background: '#c8d2df'}} />
                <H1 size={36} style={{marginTop: 14}}>{t}</H1>
                <div style={{marginTop: 10, padding: '10px 8px', borderRadius: 16, background: i === 3 ? '#e6f5f2' : '#fdecec', opacity: V(f, a)}}><H1 size={24} c={i === 3 ? U.teal : U.red} style={{whiteSpace: 'nowrap'}}>{i === 3 ? '✓' : '✗'} {b}</H1></div>
              </div>); })}
            <Vien at={at(6, 'Bạn')} x={960} y={872} c="#0e1628" size={38}>Gõ thêm vài dòng, khỏi sửa nhiều vòng</Vien>
          </Scene>

          {/* 7 đo được */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Quy tắc <span style={{color: U.teal}}>đếm được</span></H1></div>
            <Khoi x={120} y={180} w={700} h={170} at={at(7, 'Thử')} c="#9aa5b1"><Nho size={24}>Thay cả lớp ba bằng một câu</Nho><H1 size={44}>“Viết ngắn gọn, hấp dẫn.”</H1></Khoi>
            {([['ngắn gọn', '80–120 chữ', 0], ['hấp dẫn', 'nêu giá, cách đặt', 1], ['ít biểu tượng', 'tối đa 2', 2]] as const).map(([a, b, i]) => { const k = at(7, 'Quy', 1) + i * 14; return <div key={a} style={{position: 'absolute', left: 120, top: 388 + i * 134, width: 700, height: 116, boxSizing: 'border-box', padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 24, background: '#fff', boxShadow: '0 14px 34px rgba(20,40,80,0.13)', opacity: V(f, at(7, 'Ngắn', 1) + i * 6)}}><H1 size={36} c="#7a8594" style={{textDecoration: f > k ? 'line-through' : 'none'}}>{a}</H1><div style={{opacity: 1 - V(f, k)}}><H1 size={54} c={OR}>?</H1></div><div style={{position: 'absolute', right: 28, padding: '10px 24px', borderRadius: 16, background: '#e6f5f2', opacity: V(f, k), transform: `scale(${S(f, k)})`}}><H1 size={36} c={U.teal} style={{whiteSpace: 'nowrap'}}>{b}</H1></div></div>; })}
            {f < at(7, 'Claude') + 4 && <Mo out={at(7, 'Claude')}><Bai x={870} y={180} w={930} h={590} at={st(7) + 8} tag="Bản có quy tắc đếm được" c={U.teal} chu={95} icon={2} size={34}>🥖 Bánh mì nguyên cám ít đường, nướng mới mỗi sáng đã có ở tiệm!<D>(…) Giá chỉ 25.000đ/ổ. Mua combo 5 ổ giá 110.000đ (…)</D><D>Tiệm đang nhận đặt trước cho tuần sau. Bạn nhắn tin cho trang để chốt đơn sớm nhé 😊</D></Bai></Mo>}
            <Bai x={870} y={180} w={930} h={590} at={at(7, 'Claude')} tag="Câu trả lời thật, trích" c={U.red} chu={137} icon={11} size={34}>
              <b>🌾 BÁNH MÌ NGUYÊN CÁM – ÍT ĐƯỜNG, NƯỚNG MỖI SÁNG 🌾</b>
              <D>Sáng nào cũng vội, trưa lại ăn qua loa? (…)</D>
              <D>✅ Nguyên cám, ít đường, ăn no lâu mà nhẹ bụng</D>
              <D mt={4}>✅ Nướng mới mỗi ngày, thơm từ lúc mở hộp</D>
              <D><To a={at(7, 'số')} c={RED}><b>Số lượng nướng mỗi sáng có hạn</b></To>, đặt sớm giữ phần nha 🍞</D>
              <D><span style={{color: U.blue}}>#AnSachDaNang #EatClean (…)</span></D>
            </Bai>
            <Vien at={at(7, 'Quy', 1)} x={960} y={848} c="#0e1628" size={42}>Đổi tính từ thành con số</Vien>
          </Scene>

          {/* 8 lý do */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Nói cả <span style={{color: PUR}}>lý do</span></H1></div>
            <Khoa x={60} at={at(8, 'Chỉ')} c="#7a8594" title="Phòng khám nha khoa" lines={<>Chào anh Dũng, phòng khám nhắc lịch hẹn cạo vôi của anh: 8h30 sáng thứ Bảy 28/11 tại 45 Trần Phú. <To a={at(8, 'việc')} c={RED}>Anh vui lòng trả lời tin này để xác nhận.</To> Nếu cần hủy, anh báo trước 24 giờ giúp phòng khám. Cảm ơn anh!</>} note={null} />
            <Khoa x={1060} at={at(8, 'Kết')} c={U.teal} title="Phòng khám nha khoa" lines={<><To a={at(8, 'dòng', 1)} c={TEAL}>Anh Dũng ơi, nhắc lịch cạo vôi: 8h30 sáng thứ Bảy 28/11.</To><br /><To a={at(8, 'dòng', 2)} c={TEAL}>Anh vui lòng trả lời tin này để xác nhận lịch hẹn.</To><br /><To a={at(8, 'Địa')} c={YEL}>Địa chỉ: 45 Trần Phú.</To> Lịch chỉ hủy được trước 24 giờ. Cảm ơn anh!</>} note={null} />
            <div style={{position: 'absolute', left: 750, top: 190, width: 420, opacity: V(f, at(8, 'Đây')) }}>
              <div style={{padding: '20px 24px', borderRadius: 24, background: '#fff', boxShadow: '0 18px 44px rgba(20,40,80,0.16)', borderTop: '8px solid #9aa5b1'}}><Nho size={24}>Cách 1</Nho><H1 size={34}>“Viết ngắn, dễ hiểu.”</H1></div>
              <div style={{marginTop: 26, padding: '20px 24px', borderRadius: 24, background: '#fff', boxShadow: '0 18px 44px rgba(20,40,80,0.16)', borderTop: `8px solid ${PUR}`, opacity: V(f, at(8, 'Giờ'))}}><Nho size={24}>Cách 2</Nho><div style={{fontFamily: FONT, fontSize: 31, fontWeight: 500, lineHeight: 1.42, color: U.ink}}>Tối đa 45 chữ. <To a={at(8, 'hai')} c={YEL}>Hai dòng đầu phải đủ ngày, giờ và việc anh cần làm</To>, <b><To a={at(8, 'vì')} c={PUR}>vì khách thường chỉ liếc màn hình khóa</To></b>.</div></div>
              <div style={{marginTop: 22, textAlign: 'center', opacity: V(f, at(8, 'Có'))}}><H1 size={36} c={PUR}>Có lý do, Claude biết cái gì quan trọng</H1></div>
            </div>
          </Scene>

          {/* 9 CRAFT */}
          <Scene from={st(9)} to={c9}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 88, textAlign: 'center'}}><H1 size={56}>Việc cần giọng riêng: <span style={{color: PUR}}>CRAFT</span></H1></div>
            {CRAFT.map(([k, t, vd, w], i) => { const a = i === 4 ? at(9, 'Giọng', 1) : at(9, w); const b = [at(9, 'Ví'), at(9, 'Đóng'), at(9, 'Ví') + 14, at(9, 'Ba'), at(9, 'Giọng', 2)][i]; return <div key={k} style={{position: 'absolute', left: 120 + i * 340, top: 225, width: 320, height: 530, boxSizing: 'border-box', padding: '34px 26px', borderRadius: 30, background: '#fff', borderTop: `14px solid ${CCOL[i]}`, boxShadow: '0 22px 54px rgba(20,40,80,0.15)', textAlign: 'center', opacity: V(f, st(9) + 6 + i * 4) * (0.35 + 0.65 * V(f, a)), transform: `translateY(${(1 - S(f, a)) * 24}px)`}}><H1 size={130} c={CCOL[i]} style={{lineHeight: 1.1}}>{k}</H1><H1 size={42} style={{marginTop: 6}}>{t}</H1><div style={{marginTop: 30, padding: '20px 16px', borderRadius: 20, background: CCOL[i] + '18', opacity: V(f, b), transform: `scale(${S(f, b)})`}}><H1 size={32}>{vd}</H1></div></div>; })}
          </Scene>
          <Scene from={c9} to={en(9)}>
            <Khoi x={160} y={90} w={1040} h={790} at={c9 + 4} c={PUR} dx={-40}><Nho size={26}>Tin Claude viết, trích nguyên văn</Nho><div style={{fontFamily: FONT, fontSize: 35, fontWeight: 500, lineHeight: 1.5, marginTop: 14}}><b>🍹 Tuyển 3 bạn pha chế ca tối – Quận 7, hợp sinh viên!</b>
              <D mt={22}><b>Quyền lợi</b></D>
              <D mt={8}>- Lương theo giờ, <To a={at(9, 'thưởng')} c={RED}>thưởng thêm theo hiệu quả</To> (ghi rõ mức lương khi trao đổi)</D>
              <D mt={8}>- Xếp ca theo lịch học, <To a={at(9, 'đổi')} c={RED}>được đổi ca khi có lịch thi</To></D>
              <D mt={8}>- Môi trường trẻ, thân thiện, làm việc trong chuỗi 6 cửa hàng</D>
              <D mt={8}>- <To a={at(9, 'cơ')} c={RED}>Có cơ hội học nghề pha chế bài bản và thăng tiến</To></D>
              <D mt={8}>- Được uống thử đồ uống mới</D></div></Khoi>
            <div style={{position: 'absolute', left: 1260, top: 200, width: 540}}>
              <div style={{textAlign: 'center', opacity: V(f, at(9, 'cuốn'))}}><div style={{fontSize: 110, transform: `scale(${S(f, at(9, 'cuốn'))})`}}>😍</div><H1 size={40}>Đọc rất cuốn</H1></div>
              <div style={{marginTop: 50, padding: '28px 30px', borderRadius: 26, background: '#fdecec', border: `4px solid ${U.red}`, opacity: V(f, at(9, 'Chủ')), transform: `scale(${S(f, at(9, 'Chủ'))})`}}><H1 size={44} c={U.red}>Chủ quán chưa hứa điều nào</H1><H1 size={32} style={{marginTop: 10}}>Ứng viên đọc xong sẽ hỏi bạn</H1></div>
            </div>
          </Scene>

          {/* 10 một dòng */}
          <Scene from={st(10)} to={en(10)}>
            <Khoi x={120} y={90} w={1680} h={170} at={st(10) + 4} c={U.teal}><Nho size={26}>Thêm đúng một dòng</Nho><H1 size={42} c={U.teal} style={{whiteSpace: 'nowrap', marginTop: 4}}>{may(f, at(10, 'không') - 4, 'Lương [mức], giờ làm [giờ]; không tự thêm quyền lợi tôi chưa nêu.', 26)}</H1></Khoi>
            <Khoi x={120} y={290} w={1000} h={575} at={at(10, 'Kết')} c={PUR} dx={-40}><Nho size={26}>Tin mới, trích nguyên văn</Nho><div style={{marginTop: 10}}><Ngoac n={f >= at(10, 'ngoặc') - 4 ? 4 : 0} size={34} gap={10} lines={['Tuyển 3 bạn pha chế ca tối – Quận 7 (phù hợp sinh viên)', 'Quyền lợi', '- Lương: [mức lương]', '- Giờ làm: [giờ làm], ca tối', '- Số lượng tuyển: 3 bạn', 'Nhắn Zalo/gọi [số điện thoại] hoặc gửi email về [email] (…)']} /></div></Khoi>
            <div style={{position: 'absolute', left: 1170, top: 310, width: 630}}>
              {([['Thưởng theo hiệu quả', 0], ['Đổi ca khi có lịch thi', 1], ['Cơ hội thăng tiến', 2]] as const).map(([t, i]) => { const a = at(10, 'Không', 1) + i * 8; return <div key={t} style={{marginBottom: 18, padding: '18px 28px', borderRadius: 22, background: '#fff', boxShadow: '0 14px 34px rgba(20,40,80,0.13)', opacity: V(f, at(10, 'Kết') + 6) * (1 - 0.55 * V(f, a + 6))}}><H1 size={36} c="#7a8594" style={{textDecoration: f > a ? `line-through` : 'none'}}>{t}</H1></div>; })}
              <div style={{marginTop: 26, padding: '28px 30px', borderRadius: 26, background: '#fff4dc', border: `4px solid ${U.amber}`, opacity: V(f, at(10, 'Hãy')), transform: `scale(${S(f, at(10, 'Hãy'))})`, transformOrigin: '50% 0'}}><H1 size={38}>Đưa dòng này vào mọi prompt có <span style={{color: OR}}>con số</span> hoặc <span style={{color: OR}}>lời hứa</span></H1></div>
            </div>
          </Scene>

          {/* 11 hỏi lại */}
          <Scene from={st(11)} to={en(11)}>
            <Khoi x={120} y={80} w={1680} h={236} at={st(11) + 6} c={U.blue}><Hoi size={34}>Viết email báo khách hàng rằng dự án giao trễ.<br /><To a={at(11, 'trước', 1)} c={'#2b7fd4'}>Trước khi viết, hỏi tôi tối đa 3 câu</To> về những thông tin còn thiếu mà ảnh hưởng nhiều nhất tới kết quả. <To a={at(11, 'chờ')} c={'#2b7fd4'}>Chờ tôi trả lời rồi mới viết.</To></Hoi></Khoi>
            <Vien at={at(11, 'Để')} out={at(11, 'Nó') - 14} x={960} y={570} c={PUR} size={54}>🙋 Để Claude hỏi trước</Vien>
            <Khoi x={120} y={346} w={810} h={520} at={at(11, 'Nó') - 6} c={PUR} dx={-40}><H1 size={34} c={PUR}>Claude hỏi (thật, rút gọn)</H1><div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 18}}>{([['Dự án là gì, khách là ai?', 'khách'], ['Nguyên nhân chính là gì?', 'vì'], ['Ngày giao mới là khi nào? Có đề xuất gì thêm?', 'bao']] as const).map(([t, w], i) => <div key={t} style={{display: 'flex', gap: 20, alignItems: 'center', padding: '20px 22px', borderRadius: 22, background: '#f3f0fd', opacity: V(f, at(11, w)), transform: `translateX(${(1 - S(f, at(11, w))) * -40}px)`}}><So n={i + 1} c={PUR} s={54} /><H1 size={36}>{t}</H1></div>)}</div></Khoi>
            <Khoi x={970} y={346} w={830} h={520} at={at(11, 'Trả', 1)} c={U.teal} dx={50}><Nho size={24}>Email sau khi trả lời, trích nguyên văn</Nho><div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.46, marginTop: 8}}>(…) thời hạn bàn giao dự kiến ban đầu là ngày 25/11 sẽ được lùi sang <b><To a={at(11, 'ngày')} c={TEAL}>ngày 02/12</To></b>.<br /><b>Nguyên nhân:</b> (…) phát hiện <To a={at(11, 'nguyên')} c={TEAL}>lỗi ở chức năng in hóa đơn</To>. (…)<br /><b>Phương án bù đắp:</b> (…) <To a={at(11, 'đền')} c={TEAL}>thêm 1 tháng bảo trì miễn phí</To>, cộng vào thời gian bảo trì theo hợp đồng.</div>
              <div style={{marginTop: 22, padding: '14px 22px', borderRadius: 18, background: '#fff4dc', opacity: V(f, at(11, 'Lần'))}}><H1 size={33} c={OR}>Ba câu hỏi = Bối cảnh cho lần sau</H1></div></Khoi>
          </Scene>

          {/* 12 bọc thẻ */}
          <Scene from={st(12)} to={en(12)}>
            <Khoi x={120} y={84} w={1680} h={186} at={st(12) + 6} c="#9aa5b1"><div style={{fontFamily: FONT, fontSize: 33, fontWeight: 500, lineHeight: 1.42}}><Nho size={23}>Email khách (hư cấu), trích</Nho>“(…) Giá tủ trưng bày 14,5 triệu/cái, đặt 4 cái. Nhờ bên bạn <To a={at(12, 'khách')} c={YEL}>viết thư xác nhận</To> lại đơn hàng (…) Trước mắt <To a={at(12, 'giữ')} c={YEL}>cứ giữ giá này tới hết tuần</To>.”</div></Khoi>
            <Vien at={at(12, 'đâu')} out={at(12, 'Dán', 1) - 12} x={960} y={540} c="#0e1628" size={52}>Đâu là tài liệu? Đâu là lời dặn?</Vien>
            <Khoi x={120} y={302} w={810} h={545} at={at(12, 'Dán', 1)} c={U.red} dx={-40}><H1 size={36} c={U.red}>Dán thẳng</H1><div style={{marginTop: 14, padding: '16px 22px', borderRadius: 18, background: '#f5f7fa', fontFamily: 'Consolas, monospace', fontSize: 26, lineHeight: 1.5}}>Tóm tắt giúp tôi (…) Chào bạn, bên mình đã nhận báo giá (…)</div><div style={{fontFamily: SERIF, fontSize: 35, lineHeight: 1.48, marginTop: 22}}>“(…) Nếu thuận tiện, <To a={at(12, 'xin')} c={RED}>bạn giúp giữ mức giá trên đến hết thứ Hai nhé</To>. Cảm ơn bạn nhiều.”</div><div style={{marginTop: 22, opacity: V(f, at(12, 'Lẫn', 1)), transform: `scale(${S(f, at(12, 'Lẫn', 1))})`, transformOrigin: '0 50%'}}><H1 size={42} c={U.red}>✗ Người bán xin người mua giữ giá</H1></div></Khoi>
            <Khoi x={990} y={302} w={810} h={545} at={at(12, 'Bọc')} c={U.teal} dx={40}><H1 size={36} c={U.teal}>Bọc thẻ, đặt tên</H1><div style={{marginTop: 14, padding: '16px 22px', borderRadius: 18, background: '#e6f5f2', fontFamily: 'Consolas, monospace', fontSize: 28, lineHeight: 1.5}}><b style={{color: U.teal}}>{may(f, at(12, 'cặp') - 4, '<email_khach>', 30)}</b><br /><span style={{opacity: 0.7}}>Chào bạn, bên mình đã nhận (…)</span><br /><b style={{color: U.teal}}>{may(f, at(12, 'cặp') + 12, '</email_khach>', 30)}</b></div><div style={{fontFamily: SERIF, fontSize: 34, lineHeight: 1.46, marginTop: 20, opacity: V(f, at(12, 'Claude', 2) - 4)}}>“Lưu ý: <To a={at(12, 'khách', 2)} c={TEAL}>khách muốn giữ giá đến hết tuần</To>, còn <To a={at(12, 'hẹn')} c={TEAL}>bạn hẹn thứ Hai</To>, tức là sau thời hạn đó.”</div><div style={{marginTop: 18, opacity: V(f, at(12, 'hẹn') + 14), transform: `scale(${S(f, at(12, 'hẹn') + 14)})`, transformOrigin: '0 50%'}}><H1 size={42} c={U.teal}>✓ Đúng vai, bắt được chỗ lệch</H1></div></Khoi>
          </Scene>

          {/* 13 tự chấm */}
          <Scene from={st(13)} to={s13}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Viết sẵn <span style={{color: U.teal}}>“đạt khi nào”</span></H1></div>
            <Khoi x={120} y={180} w={1680} h={186} at={at(13, 'đạt')} c={U.blue}><Hoi size={36}><b>Đạt khi:</b> một người <To a={at(13, 'lướt')} c={YEL}>lướt điện thoại 5 giây</To> biết được <To a={at(13, 'bán')} c={'#2b7fd4'}>bán gì</To>, <To a={at(13, 'giá')} c={'#2b7fd4'}>giá bao nhiêu</To>, <To a={at(13, 'đặt')} c={'#2b7fd4'}>đặt ở đâu</To>. <To a={at(13, 'Tự')} c={TEAL}>Viết xong, tự chấm theo tiêu chí này, chỗ nào chưa đạt thì sửa rồi mới đưa bản cuối.</To></Hoi></Khoi>
            {([['Bán gì', 'Dòng đầu', 'bán'], ['Giá bao nhiêu', 'Ba dòng giá tách riêng', 'giá'], ['Đặt ở đâu', 'Câu cuối', 'đặt']] as const).map(([t, n, w], i) => <div key={t} style={{position: 'absolute', left: 120 + i * 570, top: 404, width: 540, height: 150, boxSizing: 'border-box', padding: '22px 28px', borderRadius: 24, background: '#e6f5f2', display: 'flex', alignItems: 'center', gap: 22, opacity: V(f, at(13, w) + 8), transform: `scale(${S(f, at(13, w) + 8)})`}}><H1 size={60} c={U.teal}>✓</H1><div><H1 size={40}>{t}</H1><Nho size={27}>{n}</Nho></div></div>)}
            <Khoi x={120} y={592} w={1680} h={212} at={at(13, 'Claude')} c={U.teal}><Nho size={24}>Claude tự khai, nguyên văn</Nho><div style={{fontFamily: SERIF, fontSize: 40, lineHeight: 1.45, marginTop: 6}}>“<To a={at(13, 'nháp')} c={YEL}>Bản nháp đầu chỉ có khoảng 72 chữ</To>, nên tôi đã <To a={at(13, 'bổ')} c={TEAL}>bổ sung</To> phần tiết kiệm và hướng dẫn đặt cho đủ độ dài.”</div></Khoi>
          </Scene>
          <Scene from={s13} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={60}>Nhưng bạn vẫn phải <span style={{color: U.red}}>kiểm</span></H1></div>
            <Khoi x={150} y={220} w={760} h={420} at={at(13, 'Một', 1)} c={U.blue} dx={-40}><H1 size={36} c={U.blue}>Tôi dặn</H1><div style={{marginTop: 20}}><Hoi size={38}>Viết tin nhắn báo khách là tiệm tạm hết hàng, <To a={at(13, 'tuần')} c={'#2b7fd4'}>hẹn tuần sau có</To>. Đúng 2 câu (…)</Hoi></div></Khoi>
            <Khoi x={1010} y={220} w={760} h={420} at={at(13, 'Claude', 1) - 6} c={U.red} dx={40}><H1 size={36} c={U.red}>Claude viết</H1><div style={{fontFamily: SERIF, fontSize: 40, lineHeight: 1.48, marginTop: 16}}>Dạ chị ơi, hiện tiệm tạm hết món này rồi, dự kiến tuần sau <b><To a={at(13, 'khoảng')} c={RED} k={0.45}>(khoảng đầu tuần)</To></b> tiệm sẽ có hàng lại ạ. (…)</div></Khoi>
            <Vien at={at(13, 'Prompt', 1)} x={960} y={760} c="#0e1628" size={50}>Prompt tốt làm bớt bịa, không xóa hết</Vien>
          </Scene>

          {/* 14 phép thử đồng nghiệp */}
          <Scene from={st(14)} to={ch14}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Phép thử <span style={{color: U.teal}}>đồng nghiệp</span></H1></div>
            <div style={{position: 'absolute', left: 760, top: 220, width: 400, textAlign: 'center', opacity: V(f, at(14, 'Đưa')), transform: `translateY(${(1 - S(f, at(14, 'Đưa'))) * 40}px)`}}><div style={{padding: '24px', borderRadius: 22, background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.18)'}}><H1 size={36} c={U.blue} style={{whiteSpace: 'nowrap'}}>📝 Prompt của bạn</H1>{[300, 340, 250].map((w, j) => <div key={j} style={{height: 18, width: w, borderRadius: 9, background: '#e8edf3', margin: '16px auto 0'}} />)}</div></div>
            <Khoi x={170} y={500} w={730} h={300} at={at(14, 'Họ')} c={U.teal}><div style={{display: 'flex', gap: 28, alignItems: 'center', height: '100%'}}><div style={{fontSize: 130}}>😃</div><div><H1 size={42}>Làm được ngay</H1><H1 size={40} c={U.teal} style={{opacity: V(f, at(14, 'Claude')), marginTop: 10}}>→ Claude làm được</H1></div></div></Khoi>
            <Khoi x={1020} y={500} w={730} h={300} at={at(14, 'Họ', 1)} c={U.red}><div style={{display: 'flex', gap: 28, alignItems: 'center', height: '100%'}}><div style={{fontSize: 130, transform: `rotate(${Math.sin(f / 10) * 5}deg)`}}>🤔</div><div><H1 size={42}>Phải hỏi lại</H1><H1 size={40} c={U.red} style={{opacity: V(f, at(14, 'Claude', 1)), marginTop: 10}}>→ Claude sẽ đoán</H1></div></div></Khoi>
          </Scene>
          <Scene from={ch14} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={60}>Hũ bơ đậu phộng ở đâu ra?</H1></div>
            <div style={{position: 'absolute', left: 310, top: 330, width: 1300, padding: '40px 50px', boxSizing: 'border-box', borderRadius: 34, background: '#fff', boxShadow: '0 26px 64px rgba(20,40,80,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34, height: 330}}><H1 size={48} style={{whiteSpace: 'nowrap'}}>“Viết bài đăng. Ưu đãi:</H1><div style={{width: 260, height: 220, borderRadius: 26, border: `5px dashed ${U.red}`, background: '#fdecec', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><HuBo s={150} style={{transform: `translateY(${fall}px) rotate(${interpolate(f, [jar14, jar14 + 14], [-30, 0], cl)}deg)`, opacity: V(f, jar14, 4)}} /></div><H1 size={48}>”</H1></div>
            <Vien at={at(14, 'Từ')} x={960} y={780} c={U.red} size={56}>Từ chỗ bạn để trống</Vien>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>{([['Dặn một câu', 'Tô mọi chỗ Claude tự thêm', at(15, 'Một')], ['Viết lại đủ ba lớp', 'Kèm dòng “không thêm thông tin tôi chưa nêu”', at(15, 'Hai')], ['Tô lại lần nữa', 'Còn chỗ nào, thêm một quy tắc cho chỗ đó', at(15, 'Ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}</div>
            <Fade at={at(15, 'Hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center'}}><H1 size={44} c={U.teal}>Tiếp theo → Bài 9: Viết prompt tiếng Việt, tránh văn máy</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 770, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: C.muted, opacity: V(f, at(15, 'chín'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn; mỗi cách chạy một lần.<br />Lời khuyên của Anthropic: trang Prompting best practices, đọc 25/11/2026. Tên và số liệu là hư cấu. Màn hình khóa là hình minh họa.</div>
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="3" text="Ba lớp" />
          <Buoc at={st(3) + 4} out={en(3) - 6} n="C" text="Bối cảnh" />
          <Buoc at={st(4) + 4} out={en(4) - 6} n="T" text="Nhiệm vụ" />
          <Buoc at={st(5) + 4} out={en(6) - 6} n="R" text="Quy tắc" />
          <Buoc at={st(7) + 4} out={en(8) - 6} n="#" text="Đo được, có lý do" />
          <Buoc at={st(9) + 4} out={en(10) - 6} n="5" text="CRAFT" />
          <Buoc at={st(11) + 4} out={en(11) - 6} n="?" text="Claude hỏi lại" />
          <Buoc at={st(12) + 4} out={en(12) - 6} n="<>" text="Bọc thẻ" />
          <Buoc at={st(13) + 4} out={en(14) - 6} n="✓" text="Tự chấm, rồi bạn kiểm" />
          {/* CANH-MOI: cảnh 15 của bản 2: áp dụng (ảnh kết quả prompt C-T-R có sẵn của bài) */}
          <Scene from={st0(15)} to={en0(15)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st0(15) + 4)}}><H1 size={52}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 160, top: 190, width: 760, height: 640, borderRadius: 24, overflow: 'hidden', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, st0(15) + 8)}}><Img src={staticFile('bai8/02-ket-qua-prompt-c-t-r.webp')} style={{width: 760, display: 'block', transform: `translateY(${-interpolate(f, [st0(15) + 20, en0(15) - 10], [0, 1269 - 640], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`}} /></div>
            <div style={{position: 'absolute', left: 1010, right: 100, top: 210, display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT}}>
              {([['1', 'Chọn việc hay nhờ nhất', 'trong tuần này', at0(15, 'chọn')], ['2', 'Viết lại đủ ba lớp', 'lưu làm mẫu', at0(15, 'viết')], ['3', 'Bối cảnh dùng nhiều lần', 'đưa vào Instructions', at0(15, 'Bối')]] as const).map(([n, t, s2, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><TheK a={a} c={U.teal} n={n} t={t} s={s2} size={34} ss={26} /></div>
              ))}
            </div>
          </Scene>
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: name === 'Tự làm' ? st0(15) : st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
