// Video bài 9 "Viết prompt tiếng Việt": bốn dấu hiệu văn máy, xưng hô, văn mẫu, soát bản nháp; mọi câu trả lời là kết quả chạy thật.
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
import {Khoi, OR, PUR, S, So, To, V} from './Khung';
import voJ from '../vo9.json';
import tlJ from '../timeline9.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13, 13: 14, 14: 15, 15: 17};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);
const RED = '#e5484d', TEAL = '#0f9f8f', YEL = '#f2b544', BLU = '#2b7fd4', TIM = '#6a4fd8';

// ---------- tin nhắn ----------
const Tin: React.FC<{x: number; y: number; w: number; h?: number; at: number; c: string; ten: string; nhan?: React.ReactNode; size?: number; dx?: number; children: React.ReactNode; avatar?: string; style?: React.CSSProperties}> = ({x, y, w, h, at: a, c, ten, nhan, size = 35, dx = 0, children, avatar = '💬', style}) => {
  const f = useCurrentFrame(); const s = S(f, a);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', opacity: V(f, a, 8), transform: `translate(${(1 - s) * dx}px, ${(1 - s) * 34}px)`, ...style}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12}}><div style={{width: 54, height: 54, borderRadius: 27, background: c + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>{avatar}</div><H1 size={32} c={c}>{ten}</H1>{nhan}</div>
      <div style={{padding: '24px 30px', borderRadius: '8px 30px 30px 30px', background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.16)', borderLeft: `8px solid ${c}`, fontFamily: FONT, fontSize: size, fontWeight: 500, lineHeight: 1.45, color: U.ink}}>{children}</div>
    </div>
  );
};
const Dau: React.FC<{a: number; c: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({a, c, children, size = 34, style}) => { const f = useCurrentFrame(); return <div style={{display: 'inline-block', padding: '8px 26px', borderRadius: 999, background: c, opacity: V(f, a, 6), transform: `scale(${S(f, a)})`, ...style}}><H1 size={size} c="#fff" style={{whiteSpace: 'nowrap'}}>{children}</H1></div>; };
const D: React.FC<{children: React.ReactNode; mt?: number}> = ({children, mt = 14}) => <div style={{marginTop: mt}}>{children}</div>;
const Gach: React.FC<{a: number; children: React.ReactNode}> = ({a, children}) => { const f = useCurrentFrame(); const p = interpolate(f, [a, a + 14], [0, 100], cl); return <span style={{backgroundImage: `linear-gradient(${RED},${RED})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 58%', backgroundSize: `${p}% 4px`, opacity: 1 - 0.45 * (p / 100)}}>{children}</span>; };

// Bản 2: số cảnh mới (dùng st0/en0)
const CHAP = [['Tin nào máy viết?', 1, 1], ['Vì sao', 2, 2], ['Bốn dấu hiệu', 3, 3], ['Xưng hô', 4, 4], ['Làm mẫu', 5, 6], ['“Tự nhiên”?', 7, 7], ['Văn mẫu', 8, 10], ['Soát nháp', 11, 12], ['Dịch, vùng miền', 13, 14], ['Tự làm', 15, 17]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai9Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const rev = at(1, 'Cả'), x11 = at(11, 'xóa');
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 tin nào máy viết */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 76}}><Fade at={4}><Nho size={28}>Bài 9 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={48}>Viết prompt tiếng Việt, tránh văn máy</H1></Fade></div>
            <Tin x={120} y={230} w={820} at={10} c={RED} ten="Tin thứ nhất" size={36} dx={-50} style={{filter: f < at(1, 'Tin', 1) - 4 ? 'blur(7px)' : undefined}}>
              Kính gửi Quý khách hàng và Quý đối tác,<D><To a={at(1, 'nhân')} c={RED}>Nhân dịp Tết Nguyên Đán Đinh Mùi 2027</To>, [Tên công ty] <To a={at(1, 'gửi')} c={RED}>xin gửi lời cảm ơn chân thành đến Quý khách hàng</To> đã tin tưởng và đồng hành (…)</D>
            </Tin>
            <Tin x={980} y={230} w={820} at={18} c={TEAL} ten="Tin thứ hai" size={36} dx={50} style={{filter: f < at(1, 'Tin', 2) - 4 ? 'blur(7px)' : undefined}}>
              <To a={at(1, 'chào')} c={TEAL}>Chào anh/chị, shop báo lịch nghỉ Tết từ 4/2 đến 12/2 nhé.</To> Đơn đặt sau ngày 2/2 shop sẽ giao từ 13/2. (…) Chúc anh/chị và gia đình năm mới an khang, nhiều niềm vui!
            </Tin>
            <Vien at={at(1, 'Tin', 3)} out={rev - 4} x={960} y={720} c="#0e1628" size={58}>Tin nào do máy viết?</Vien>
            <div style={{position: 'absolute', left: 120, width: 820, top: 660, textAlign: 'center'}}><Dau a={rev} c={OR} size={44} style={{rotate: '-4deg'}}>Claude viết</Dau></div>
            <div style={{position: 'absolute', left: 980, width: 820, top: 660, textAlign: 'center'}}><Dau a={rev + 10} c={OR} size={44} style={{rotate: '4deg'}}>Claude viết</Dau></div>
            <Vien at={at(1, 'Khác')} x={960} y={820} c={U.teal} size={48}>Khác nhau ở lời dặn</Vien>
          </Scene>

          {/* 2 bốn dấu hiệu */}
          <Scene from={st(2)} to={en(2)}>
            <Khoi x={120} y={84} w={1680} h={380} at={st(2) + 6}><Nho size={24}>Bản nháp (hư cấu) gửi khách lẻ qua Zalo</Nho><div style={{fontFamily: FONT, fontSize: 37, fontWeight: 500, lineHeight: 1.6, color: U.ink, marginTop: 8}}>
              <To a={at(2, 'Trong')} c={OR}>Trong bối cảnh</To> nhu cầu mua sắm cuối năm tăng cao, <To a={at(2, 'chúng')} c={RED}>chúng tôi</To> <To a={at(2, 'Vô')} c={TIM}>vô cùng hân hạnh</To> gửi tới <To a={at(2, 'Quý')} c={RED}>Quý khách</To> chương trình ưu đãi <To a={at(2, 'đột')} c={TIM}>đột phá</To>. Tất cả nồi chiên được giảm 15% từ 1/12 đến 5/12. Đơn hàng sẽ <To a={at(2, 'Được')} c={BLU}>được giao bởi đội ngũ</To> <To a={at(2, 'chen')} c={RED}>shipper</To> trong vòng 2 ngày. <To a={at(2, 'anh', 1)} c={RED}>Anh chị</To> vui lòng để lại <To a={at(2, 'chen')} c={RED}>feedback</To> sau khi nhận hàng. <To a={at(2, 'Hy')} c={OR}>Hy vọng những thông tin trên hữu ích</To> với <To a={at(2, 'bạn')} c={RED}>bạn</To>.</div></Khoi>
            {([['Mở, kết sáo rỗng', '“Trong bối cảnh…”', OR, at(2, 'Một')], ['Từ phóng đại', '“vô cùng”, “đột phá”', TIM, at(2, 'Hai')], ['Bị động kiểu dịch', '“được giao bởi”', BLU, at(2, 'Ba')], ['Xưng hô lệch, chen tiếng Anh', '“shipper”, “feedback”', RED, at(2, 'Bốn', 1)]] as const).map(([t, n, c, a], i) => <div key={t} style={{position: 'absolute', left: 120 + i * 427, top: 500, width: 400, height: 210, boxSizing: 'border-box', padding: '24px 26px', borderRadius: 26, background: '#fff', borderTop: `10px solid ${c}`, boxShadow: '0 18px 44px rgba(20,40,80,0.14)', opacity: V(f, a), transform: `translateY(${(1 - S(f, a)) * 40}px)`}}><div style={{display: 'flex', gap: 16, alignItems: 'center'}}><So n={i + 1} c={c} s={50} /><H1 size={34} c={c}>{t}</H1></div><div style={{marginTop: 14}}><Nho size={29} c={U.ink}>{n}</Nho></div></div>)}
            <div style={{position: 'absolute', left: 120, right: 120, top: 752, display: 'flex', justifyContent: 'center', gap: 26, alignItems: 'center'}}><div style={{opacity: V(f, at(2, 'Năm'))}}><H1 size={40}>Bốn kiểu xưng gọi:</H1></div>{([['chúng tôi', 'chúng', 0], ['Quý khách', 'Quý', 0], ['Anh chị', 'anh', 1], ['bạn', 'bạn', 0]] as const).map(([t, w, n]) => <Dau key={t} a={at(2, w, n)} c={RED} size={38}>{t}</Dau>)}</div>
          </Scene>

          {/* 3 xưng hô */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 80, display: 'flex', alignItems: 'center', gap: 30}}><H1 size={50}>Cùng một tin: <span style={{color: OR}}>đơn trễ hai ngày</span></H1></div>
            {([['🏢', 'Khách công ty', 'chúng tôi – Quý công ty', <>Kính gửi Quý công ty, <b>chúng tôi</b> xin thông báo đơn hàng của <b>Quý công ty</b> bị giao trễ 2 ngày (…)</>, BLU, 0], ['🛒', 'Khách lẻ', 'shop – anh/chị', <>Dạ <b>shop</b> xin lỗi <b>anh/chị</b>, đơn hàng của anh/chị bị giao trễ 2 ngày (…)</>, TEAL, 1], ['📦', 'Kho hàng', 'phòng kinh doanh – anh em', <><b>Anh em</b> kho lưu ý, đơn hàng này bị trễ 2 ngày và <b>phòng kinh doanh</b> đã báo khách (…)</>, OR, 2], ['📱', 'Khách trẻ', 'tụi mình – bạn', <><b>Ê bạn, tụi mình</b> báo nhỏ là đơn của bạn bị trễ 2 ngày (…)</>, TIM, 3]] as const).map(([e, t, x, b, c, i]) => { const a = at(3, 'Gửi', i); const q = i === 3 ? V(f, at(3, 'ê', 1)) : 0; return (
              <div key={t} style={{position: 'absolute', left: 120 + (i % 2) * 850, top: 176 + Math.floor(i / 2) * 318, width: 830, height: 296, boxSizing: 'border-box', padding: '22px 30px', borderRadius: 28, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: q > 0.2 ? `0 0 40px ${TIM}88` : '0 18px 44px rgba(20,40,80,0.14)', opacity: V(f, st(3) + 8 + i * 5) * (0.28 + 0.72 * V(f, a)), transform: `scale(${1 + 0.02 * (V(f, a) - V(f, a + 12))})`}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 18}}><div style={{fontSize: 56}}>{e}</div><H1 size={36} c={c}>{t}</H1><div style={{marginLeft: 'auto', padding: '6px 20px', borderRadius: 999, background: c + '1c'}}><H1 size={27} c={c} style={{whiteSpace: 'nowrap'}}>{x}</H1></div></div>
                <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 500, lineHeight: 1.45, color: U.ink, marginTop: 12, opacity: V(f, a)}}>{b}</div>
              </div>); })}
            <Vien at={at(3, 'Còn')} x={960} y={852} c={TIM} size={42}>“Ê bạn” có hợp với người đang sốt ruột? Bạn quyết</Vien>
          </Scene>

          {/* 4 prompt năm dòng */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Làm mẫu: tin nghỉ Tết qua <span style={{color: U.teal}}>Zalo</span></H1></div>
            {([['Việc, người, ngày', 'Báo khách lẻ của shop đồ gia dụng: nghỉ Tết 4/2 đến 12/2, đơn đặt sau 2/2 giao từ 13/2.', BLU], ['Xưng hô, giọng', 'Xưng “shop”, gọi “anh/chị”, thân thiện như người bán quen.', TEAL], ['Độ dài', 'Dưới 60 chữ, tối đa 1 biểu tượng cảm xúc.', OR], ['Từ cấm', '', RED], ['Kết', 'Kết bằng lời chúc Tết ngắn.', TIM]] as const).map(([t, x, c], i) => { const a = at(4, 'Dòng', i); return (
              <div key={t} style={{position: 'absolute', left: 120, top: 176 + i * 142, width: 1680, height: 126, boxSizing: 'border-box', padding: '0 34px', display: 'flex', alignItems: 'center', gap: 28, borderRadius: 26, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.13)', opacity: V(f, st(4) + 6 + i * 4) * (0.22 + 0.78 * V(f, a)), transform: `translateX(${(1 - S(f, a)) * -30}px)`}}>
                <So n={i + 1} c={c} s={58} /><div style={{width: 330, flexShrink: 0}}><H1 size={36} c={c}>{t}</H1></div>
                {i === 3 ? <div style={{display: 'flex', gap: 18}}>{([['nhân dịp', 'nhân'], ['trân trọng thông báo', 'trân'], ['vô cùng', 'vô'], ['hy vọng', 'hy']] as const).map(([k, w]) => <div key={k} style={{padding: '8px 22px', borderRadius: 999, background: '#fdecec', border: `3px solid ${RED}`, opacity: V(f, at(4, w)), transform: `scale(${S(f, at(4, w))})`}}><H1 size={32} c={U.red} style={{whiteSpace: 'nowrap'}}>✗ {k}</H1></div>)}</div> : <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 500, lineHeight: 1.35, color: U.ink, opacity: V(f, a)}}>{x}</div>}
              </div>); })}
          </Scene>

          {/* 5 kết quả và soát ý */}
          <Scene from={st(5)} to={en(5)}>
            <Tin x={120} y={96} w={980} at={st(5) + 6} c={TEAL} ten="Shop đồ gia dụng" avatar="🏠" size={43} nhan={<div style={{marginLeft: 'auto', padding: '8px 22px', borderRadius: 999, background: TEAL, opacity: V(f, at(5, 'bốn'))}}><H1 size={32} c="#fff" style={{whiteSpace: 'nowrap'}}>{Math.round(interpolate(f, [at(5, 'bốn'), at(5, 'chữ')], [0, 49], cl))} chữ</H1></div>}>
              Chào anh/chị, shop báo lịch nghỉ Tết từ 4/2 đến 12/2 nhé. Đơn đặt <To a={at(5, 'sau')} c={RED}>sau ngày 2/2</To> shop sẽ giao từ 13/2. <To a={at(5, 'đặt')} c={YEL} k={0.5}>Anh/chị cần mua gì cho nhà cửa đón Tết thì đặt sớm giúp shop ạ</To> 😊 Chúc anh/chị và gia đình năm mới an khang, nhiều niềm vui!
              <div style={{marginTop: 18}}><Nho size={24}>Câu trả lời thật, nguyên văn</Nho></div>
            </Tin>
            <div style={{position: 'absolute', left: 1160, top: 160, width: 640, display: 'flex', flexDirection: 'column', gap: 24}}>
              <div style={{padding: '20px 28px', borderRadius: 24, background: '#e6f5f2', opacity: V(f, at(5, 'không')), transform: `scale(${S(f, at(5, 'không'))})`}}><H1 size={38} c={U.teal}>✓ Không dính từ cấm</H1></div>
              <div style={{padding: '20px 28px', borderRadius: 24, background: '#e6f5f2', opacity: V(f, at(5, 'đọc')), transform: `scale(${S(f, at(5, 'đọc'))})`}}><H1 size={38} c={U.teal}>✓ Giọng người bán quen</H1></div>
              <div style={{padding: '22px 28px', borderRadius: 24, background: '#fff4dc', border: `4px solid ${YEL}`, opacity: V(f, at(5, 'Câu')), transform: `scale(${S(f, at(5, 'Câu'))})`}}><H1 size={36} c={OR}>🔍 Claude tự thêm câu này</H1><H1 size={33} style={{opacity: V(f, at(5, 'Hợp'))}}>Hợp thì giữ, không thì xóa</H1></div>
              <div style={{padding: '22px 28px', borderRadius: 24, background: '#fdecec', border: `4px solid ${RED}`, opacity: V(f, at(5, 'Còn')), transform: `scale(${S(f, at(5, 'Còn'))})`}}><H1 size={36} c={U.red}>🔍 Đặt đúng ngày 2/2 thì sao?</H1><H1 size={29} style={{opacity: V(f, at(5, 'ghi')), whiteSpace: 'nowrap'}}>Ghi rõ: “từ ngày 3/2” hoặc “kể cả 2/2”</H1></div>
            </div>
            <Vien at={at(5, 'Giờ')} out={at(5, 'Câu') - 4} x={1480} y={600} c="#0e1628" size={46}>Giờ soát ý</Vien>
          </Scene>

          {/* 6 tự nhiên */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 86, textAlign: 'center'}}><H1 size={56}>Dặn “<span style={{color: OR}}>viết thật tự nhiên</span>” là xong?</H1></div>
            <Tin x={120} y={210} w={820} at={at(6, 'Thử')} c="#7a8594" ten="Không dặn gì" avatar="💈" size={37} dx={-40}>Chào chị [Tên] ạ 🌸 Lâu rồi bên em chưa được phục vụ chị, <To a={at(6, 'nhớ')} c={RED}><b>nhớ chị lắm luôn</b></To>. (…)<D><Nho size={24}>Một trong 4 mẫu Claude đưa</Nho></D></Tin>
            <Tin x={980} y={210} w={820} at={at(6, 'Dặn', 2) - 4} c={OR} ten="Dặn “viết thật tự nhiên”" avatar="💈" size={37} dx={40}>Dạo này anh khỏe không? Lâu rồi không thấy anh ghé tiệm, <To a={at(6, 'nhớ', 1)} c={RED}><b>em nhớ mái tóc của anh quá</b></To> 😄 (…)<D mt={16}>(…) Tuần này tiệm có tặng khách cũ <To a={at(6, 'giảm')} c={RED}><b>[gội đầu/giảm 20k]</b></To> khi ghé cắt (…)</D><D><Nho size={24}>Trích từ 2 trong 3 mẫu</Nho></D></Tin>
            <Vien at={at(6, 'tự', 2)} out={at(6, 'Tự', 3) - 4} x={1390} y={770} c={U.red} size={42}>✗ Tự hứa khuyến mãi</Vien>
            <Vien at={at(6, 'Tự', 3)} x={960} y={800} c="#0e1628" size={50}>“Tự nhiên” của bạn nghe ra sao? Claude không biết</Vien>
          </Scene>

          {/* 7 văn mẫu */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Cách chắc nhất: <span style={{color: U.teal}}>văn của chính bạn</span></H1></div>
            <Tin x={120} y={180} w={880} at={at(7, 'Dán')} c={BLU} ten="Tin cũ 1" avatar="✂️" size={38} dx={-50}>Anh Tú ơi, mai tiệm mở tới 9h tối nha. <To a={at(7, 'Anh')} c={BLU}>Anh đi làm về ghé em cắt cho, khỏi chờ.</To></Tin>
            <Tin x={120} y={500} w={880} at={at(7, 'Bữa') - 6} c={BLU} ten="Tin cũ 2" avatar="✂️" size={38} dx={-50}>Chị Ngân ơi, tóc chị nhuộm chắc cũng ra chân rồi ha. <To a={at(7, 'Bữa')} c={BLU}>Bữa nào rảnh nhắn em giữ ghế cho chị nghen.</To></Tin>
            <div style={{position: 'absolute', left: 1060, top: 190, width: 740, display: 'flex', flexDirection: 'column', gap: 24}}>
              <div style={{opacity: V(f, at(7, 'Rồi'))}}><H1 size={40}>Dặn kèm ba điều</H1></div>
              <div style={{padding: '26px 30px', borderRadius: 26, background: '#fff', borderLeft: `12px solid ${TEAL}`, boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, at(7, 'Rồi'))}}><H1 size={38} c={U.teal}>1. Giữ cùng</H1><div style={{display: 'flex', gap: 16, marginTop: 14}}>{['giọng', 'xưng hô', 'độ dài'].map((t, i) => <Dau key={t} a={at(7, 'cùng', i)} c={TEAL} size={34}>{t}</Dau>)}</div></div>
              <div style={{padding: '26px 30px', borderRadius: 26, background: '#fff', borderLeft: `12px solid ${OR}`, boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, at(7, 'Không')), transform: `translateX(${(1 - S(f, at(7, 'Không'))) * 40}px)`}}><H1 size={38} c={OR}>2. Không chép câu chữ</H1></div>
              <div style={{padding: '26px 30px', borderRadius: 26, background: '#fff', borderLeft: `12px solid ${RED}`, boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, at(7, 'Không', 1)), transform: `translateX(${(1 - S(f, at(7, 'Không', 1))) * 40}px)`}}><H1 size={38} c={U.red}>3. Không thêm khuyến mãi hay thông tin tôi chưa đưa</H1></div>
            </div>
          </Scene>

          {/* 8 kết quả văn mẫu */}
          <Scene from={st(8)} to={en(8)}>
            <Tin x={260} y={84} w={1400} at={st(8) + 6} c={TEAL} ten="Claude viết, nguyên văn" avatar="✂️" size={47}><To a={at(8, 'anh')} c={TEAL}>Anh Phúc ơi, dạo này không thấy anh ghé tiệm</To>, em hơi nhớ à nha. Tóc chắc cũng dài rồi, <To a={at(8, 'Bữa')} c={TEAL}>bữa nào rảnh anh nhắn em giữ chỗ cho <b><To a={at(8, 'nghen', 1)} c={YEL} k={0.8}>nghen</To></b></To>.</Tin>
            <div style={{position: 'absolute', left: 120, right: 120, top: 424, display: 'flex', justifyContent: 'center', gap: 24}}>{([['1 tin, 2 câu', at(8, 'Một')], ['Có chữ “nghen”', at(8, 'có')], ['Không giảm giá', at(8, 'Không', 1)], ['Không khách sáo', at(8, 'không', 2)]] as const).map(([t, a]) => <Dau key={t} a={a} c={TEAL} size={36}>✓ {t}</Dau>)}</div>
            <Khoi x={120} y={526} w={820} h={330} at={at(8, 'Anthropic')} c={BLU} dx={-40}><H1 size={40} c={U.blue}>Anthropic khuyên</H1><div style={{display: 'flex', gap: 20, marginTop: 22, alignItems: 'flex-end'}}>{[0, 1, 2, 3, 4].map((i) => { const a = at(8, 'ba') + i * 6; return <div key={i} style={{width: 120, height: 140, borderRadius: 18, background: [BLU, TEAL, OR, TIM, RED][i] + (i < 3 ? '' : '55'), opacity: V(f, a), transform: `scale(${S(f, a)}) rotate(${(i - 2) * 2}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>💬</div>; })}</div><H1 size={36} style={{marginTop: 20, opacity: V(f, at(8, 'khác'))}}>3–5 ví dụ, khác nhau cho đa dạng</H1></Khoi>
            <Khoi x={980} y={526} w={820} h={330} at={at(8, 'Nhớ')} c={RED} dx={40}><H1 size={40} c={U.red}>Trước khi dán: che</H1><div style={{marginTop: 22, fontFamily: FONT, fontSize: 40, fontWeight: 500, lineHeight: 1.6, color: U.ink}}><Gach a={at(8, 'tên')}>Anh Tú</Gach> <b style={{color: U.teal, opacity: V(f, at(8, 'tên') + 10)}}>→ Anh A</b><br /><Gach a={at(8, 'số')}>0900 000 777</Gach> <b style={{color: U.teal, opacity: V(f, at(8, 'số') + 10)}}>→ [số điện thoại]</b></div></Khoi>
          </Scene>

          {/* 9 ví dụ xấu */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Chưa có văn mẫu? <span style={{color: U.red}}>Đưa câu bạn ghét</span></H1></div>
            <Khoi x={120} y={180} w={820} h={470} at={at(9, 'Tôi')} c={RED} dx={-40}><H1 size={36} c={U.red}>Câu tôi KHÔNG muốn thấy</H1><div style={{fontFamily: SERIF, fontSize: 50, lineHeight: 1.45, marginTop: 24, color: U.ink}}>“<Gach a={at(9, 'anh', 1) + 10}>Tiệm rất nhớ anh và mong sớm được phục vụ anh.</Gach>”</div><div style={{marginTop: 40, padding: '24px 28px', borderRadius: 22, background: '#fff4dc', opacity: V(f, at(9, 'Vì', 1)), transform: `scale(${S(f, at(9, 'Vì', 1))})`, transformOrigin: '0 50%'}}><H1 size={40} c={OR}>Vì: khách sáo, ai cũng viết được</H1></div></Khoi>
            <div style={{position: 'absolute', left: 948, top: 380, opacity: V(f, at(9, 'Claude'))}}><H1 size={56} c={U.teal}>→</H1></div>
            <Tin x={1020} y={190} w={780} at={at(9, 'Claude')} c={TEAL} ten="Claude viết, nguyên văn" avatar="✂️" size={44} dx={40}>Anh Phúc ơi, <To a={at(9, 'cũng', 1)} c={TEAL}>cũng 2 tháng rồi em chưa thấy anh ghé, dạo này anh khỏe không ạ?</To> Tóc anh chắc cũng dài rồi đó, anh rảnh thì ghé tiệm em chỉnh lại cho gọn nha.</Tin>
            <Vien at={at(9, 'Chê')} x={960} y={790} c="#0e1628" size={44}>Chê cụ thể, Claude tránh đúng chỗ</Vien>
          </Scene>

          {/* 10 soát nháp */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Có bản nháp: <span style={{color: U.teal}}>nhờ chỉ chỗ</span>, đừng nhờ viết lại hết</H1></div>
            <div style={{position: 'absolute', left: 120, top: 172, width: 1680, display: 'flex', gap: 24}}>{([['Trích nguyên văn', BLU, 'trích'], ['Lý do', OR, 'nêu'], ['Cách viết lại', TEAL, 'đề']] as const).map(([t, c, w], i) => <div key={t} style={{flex: 1, padding: '14px 26px', borderRadius: 20, background: c, opacity: 0.2 + 0.8 * V(f, at(10, w)), transform: `scale(${1 + 0.03 * (V(f, at(10, w)) - V(f, at(10, w) + 12))})`}}><H1 size={36} c="#fff">{i + 1}. {t}</H1></div>)}</div>
            <div style={{position: 'absolute', left: 120, top: 268, width: 1680, height: 300, display: 'flex', gap: 24}}>
              <Cot a={st(10) + 12} c={BLU}>Đơn hàng sẽ <To a={at(10, 'được')} c={RED}><b>được giao bởi</b></To> đội ngũ shipper trong vòng 2 ngày.</Cot>
              <Cot a={at(10, 'Claude')} c={OR}>“<To a={at(10, 'được', 1)} c={YEL}>được giao bởi</To>” là cấu trúc “be delivered by” của <To a={at(10, 'kiểu')} c={YEL}>tiếng Anh</To>.</Cot>
              <Cot a={at(10, 'Viết', 2)} c={TEAL}><To a={at(10, 'shop')} c={TEAL}>Shop sẽ giao hàng đến anh/chị trong vòng 2 ngày ạ.</To></Cot>
            </div>
            <div style={{position: 'absolute', left: 120, top: 596, width: 1680, height: 270, display: 'flex', gap: 24}}>
              <Cot a={at(10, 'Câu', 1)} c={BLU}>Tất cả nồi chiên được giảm 15% từ 1/12 đến 5/12.</Cot>
              <Cot a={at(10, 'Câu', 1) + 6} c={OR}>(…) <To a={at(10, 'nhẹ')} c={TEAL}>Mức này nhẹ, có thể giữ nếu muốn.</To></Cot>
              <Cot a={at(10, 'Câu', 1) + 12} c={TEAL}>Từ 1/12 đến 5/12, shop giảm 15% cho tất cả nồi chiên ạ.</Cot>
            </div>
          </Scene>

          {/* 11 câu sáo còn sót */}
          <Scene from={st(11)} to={en(11)}>
            <Khoi x={120} y={96} w={1680} h={420} at={st(11) + 6} c={TEAL}><Nho size={26}>Bản ghép sau khi sửa, Claude viết, nguyên văn</Nho><div style={{fontFamily: FONT, fontSize: 43, fontWeight: 500, lineHeight: 1.5, marginTop: 10, color: U.ink}}>Shop gửi anh/chị chương trình ưu đãi cuối năm ạ. Từ 1/12 đến 5/12, shop giảm 15% cho tất cả nồi chiên. Shop sẽ giao hàng đến anh/chị trong vòng 2 ngày. Anh/chị nhận hàng xong cho shop xin đánh giá nhé. <span style={{position: 'relative'}}><Gach a={x11}><To a={at(11, 'Mong')} c={RED}>Mong thông tin này giúp ích được cho anh/chị ạ.</To></Gach></span></div>
              <div style={{position: 'absolute', left: 32, right: 32, bottom: 24, height: 0}} /></Khoi>
            <Vien at={at(11, 'Vẫn')} out={at(11, 'Chính') - 4} x={960} y={600} c={U.red} size={54}>Vẫn là văn máy!</Vien>
            <Khoi x={120} y={552} w={820} h={250} at={at(11, 'Chính')} c={OR} dx={-40}><Nho size={26}>Claude vừa nói ở câu 5</Nho><div style={{fontFamily: SERIF, fontSize: 40, lineHeight: 1.45, marginTop: 8}}>“(…) <To a={at(11, 'bỏ')} c={YEL}>có thể bỏ hẳn câu này vì không mang thông tin.</To>”</div></Khoi>
            <Khoi x={980} y={552} w={820} h={250} at={at(11, 'Mẹo')} c={TEAL} dx={40}><H1 size={38} c={U.teal}>Mẹo: che câu đó, đọc lại</H1><H1 size={36} style={{marginTop: 14, opacity: V(f, at(11, 'Người'))}}>Người đọc không mất gì?</H1><H1 size={44} c={U.red} style={{marginTop: 8, opacity: V(f, x11), transform: `scale(${S(f, x11)})`, transformOrigin: '0 50%'}}>→ Xóa</H1></Khoi>
            <Vien at={at(11, 'Claude', 1)} x={960} y={856} c="#0e1628" size={44}>Claude chỉ chỗ, bạn cầm bút</Vien>
          </Scene>

          {/* 12 dịch */}
          <Scene from={st(12)} to={en(12)}>
            <Khoi x={120} y={84} w={1680} h={160} at={st(12) + 6} c={BLU}><Nho size={26}>Câu gốc</Nho><div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.4, marginTop: 4, whiteSpace: 'nowrap'}}>“(…) Happy to hop on a quick call this week if that helps move things forward. <To a={at(12, 'no')} c={YEL}><b>No pressure at all!</b></To>”</div></Khoi>
            <Khoi x={120} y={296} w={820} h={480} at={at(12, 'Dịch', 1)} c={RED} dx={-40}><H1 size={38} c={U.red}>Chỉ bảo “dịch sang tiếng Việt”</H1><div style={{fontFamily: FONT, fontSize: 39, fontWeight: 500, lineHeight: 1.5, marginTop: 18}}>Chào Lan, mình nhắn lại về bản báo giá nhé. (…) <To a={at(12, 'bạn')} c={RED}><b>Bạn đừng cảm thấy áp lực nhé!</b></To></div><div style={{marginTop: 26}}><Dau a={at(12, 'lạ')} c={RED} size={36}>Đúng từng chữ, lạ tai</Dau></div></Khoi>
            <Khoi x={980} y={296} w={820} h={480} at={at(12, 'Giờ')} c={TEAL} dx={40}><H1 size={38} c={U.teal}>Dặn rõ ai nói với ai</H1><div style={{display: 'flex', gap: 14, marginTop: 14, flexWrap: 'wrap'}}><Dau a={at(12, 'dịch', 2)} c={BLU} size={31}>Dịch ý</Dau><Dau a={at(12, 'xưng')} c={OR} size={31}>xưng “em”</Dau><Dau a={at(12, 'gọi')} c={TIM} size={31}>gọi “chị Lan”</Dau></div><div style={{fontFamily: FONT, fontSize: 38, fontWeight: 500, lineHeight: 1.5, marginTop: 18, opacity: V(f, at(12, 'Kết'))}}>Chào chị Lan, em nhắn lại về bản báo giá em đã gửi chị. (…) <To a={at(12, 'chị', 1)} c={TEAL}><b>Chị cứ thoải mái sắp xếp theo thời gian của chị, không gấp ạ!</b></To></div></Khoi>
            <Vien at={at(12, 'Có')} x={960} y={846} c="#0e1628" size={44}>Có người nói, có người nghe</Vien>
          </Scene>

          {/* 13 vùng miền */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={46}>Tôi dặn: “tiệm <span style={{color: OR}}>hết bánh kem dâu</span>, mời đổi bánh kem xoài cùng giá”</H1></div>
            {([['Trung tính', BLU, st(13) + 8, <>Tiệm xin lỗi vì <HN a={at(13, 'hôm')} /> bánh kem dâu đã hết ạ. Tiệm xin mời anh/chị đổi sang bánh kem xoài cùng giá (…)</>], ['Miền Nam', OR, at(13, 'Nói'), <>Dạ tiệm xin lỗi nha, bánh kem dâu <HN a={at(13, 'hôm') + 6} /> hết rồi à. (…) <To a={at(13, 'giá')} c={OR}>giá y chang luôn, anh/chị thấy được hôn?</To></>], ['Khách lớn tuổi', TIM, at(13, 'Gửi'), <><To a={at(13, 'kính')} c={TIM}>Kính thưa bác</To>, tiệm xin lỗi vì <HN a={at(13, 'hôm') + 12} /> bánh kem dâu đã hết ạ. (…) bác thấy được không ạ?</>]] as const).map(([t, c, a, b], i) => <Tin key={t} x={120 + i * 572} y={176} w={536} at={a} c={c} ten={t} avatar="🎂" size={42}>{b}</Tin>)}
            <Vien at={at(13, 'Nghe')} out={at(13, 'Nhưng') - 4} x={960} y={824} c={U.teal} size={46}>Nghe hay đấy</Vien>
            <Vien at={at(13, 'Tôi')} out={at(13, 'Giọng') - 4} x={960} y={824} c={U.red} size={46}>✗ “Hôm nay” ở đâu ra?</Vien>
            <Vien at={at(13, 'Giọng')} x={960} y={824} c="#0e1628" size={48}>Giọng càng mượt, càng dễ quên soát ý</Vien>
          </Scene>

          {/* 14 đọc to */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Tin nào do máy viết?</H1><div style={{opacity: V(f, at(14, 'Họ'))}}><H1 size={46} c={U.teal}>Người nhận chỉ nghe: có phải giọng của bạn không</H1></div></div>
            <Khoi x={220} y={300} w={1480} h={330} at={at(14, 'đọc') - 8} c={TEAL}><div style={{display: 'flex', alignItems: 'center', gap: 50, height: '100%'}}><div style={{fontSize: 150, transform: `scale(${1 + 0.04 * Math.sin(f / 4)})`}}>🗣️</div><div style={{flex: 1}}><div style={{display: 'flex', alignItems: 'center', gap: 9, height: 130}}>{Array.from({length: 44}).map((_, i) => { const vap = i > 24 && i < 30; const h = (vap ? 14 : 30 + 70 * Math.abs(Math.sin(i * 0.9 + f / 7) * Math.sin(i * 0.37 + f / 11))); const on = interpolate(f, [at(14, 'đọc'), at(14, 'sửa')], [0, 44], cl) > i; return <div key={i} style={{width: 14, height: h, borderRadius: 7, background: vap && f >= at(14, 'Vấp') ? RED : on ? TEAL : '#cfd8e2'}} />; })}</div><div style={{display: 'flex', gap: 24, marginTop: 10}}><Dau a={at(14, 'đọc')} c={TEAL} size={38}>Đọc to một lần</Dau><Dau a={at(14, 'Vấp')} c={RED} size={38}>Vấp ở đâu, sửa ở đó</Dau></div></div></div></Khoi>
            <Khoi x={220} y={670} w={1480} h={170} at={at(14, 'Riêng')} c={OR}><div style={{display: 'flex', alignItems: 'center', gap: 30}}><div style={{fontSize: 80}}>📜</div><H1 size={42}>Hợp đồng, văn bản pháp lý: <span style={{color: OR}}>nhờ người thạo nghề đọc lại</span></H1></div></Khoi>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>{([['Tìm ba tin cũ', 'Khách hay trả lời; xóa tên và số', at(15, 'Một')], ['Dán làm mẫu', 'Nhờ viết tin mới, kèm danh sách từ cấm', at(15, 'Hai')], ['Đọc to rồi soát', 'Gạch câu thừa, tìm chữ Claude tự thêm', at(15, 'Ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}</div>
            <Fade at={at(15, 'Hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center'}}><H1 size={44} c={U.teal}>Tiếp theo → Bài 10: Làm việc với file, tìm web và kết nối ứng dụng</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 770, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: C.muted, opacity: V(f, at(15, 'mười'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn; mỗi cách chạy một lần.<br />Lời khuyên của Anthropic: trang Prompting best practices, đọc 25/11/2026. Tên, số điện thoại và tin nhắn mẫu là hư cấu.</div>
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="4" text="Dấu hiệu văn máy" />
          <Buoc at={st(3) + 4} out={en(3) - 6} n="1" text="Xưng hô" />
          <Buoc at={st(4) + 4} out={en(5) - 6} n="2" text="Làm mẫu" />
          <Buoc at={st(6) + 4} out={en(6) - 6} n="?" text="“Viết tự nhiên”" />
          <Buoc at={st(7) + 4} out={en(9) - 6} n="3" text="Văn mẫu" />
          <Buoc at={st(10) + 4} out={en(11) - 6} n="4" text="Soát bản nháp" />
          <Buoc at={st(12) + 4} out={en(13) - 6} n="5" text="Dịch, vùng miền" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="✓" text="Đọc to" />
          {/* CANH-MOI: cảnh 2 của bản 2: vì sao có văn máy */}
          <Scene from={st0(2)} to={en0(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: V(f, st0(2) + 4)}}><H1 size={56}>Vì sao có <span style={{color: RED}}>văn máy</span>?</H1></div>
            <div style={{position: 'absolute', left: 140, right: 140, top: 200, display: 'flex', gap: 28, justifyContent: 'center', fontFamily: FONT}}>
              {([['👔', 'Sếp', at0(2, 'sếp')], ['🛍️', 'Khách quen', at0(2, 'quen')], ['🧒', 'Em ruột', at0(2, 'ruột')]] as const).map(([ic, t, a]) => (
                <div key={t} style={{width: 300, padding: '22px 0', borderRadius: 24, background: '#fff', boxShadow: '0 16px 40px rgba(20,40,80,0.10)', textAlign: 'center', opacity: V(f, a), transform: `scale(${S(f, a)})`}}>
                  <div style={{fontSize: 64}}>{ic}</div><div style={{fontSize: 36, fontWeight: 700, color: C.ink}}>{t}</div><div style={{fontSize: 30, fontWeight: 700, color: RED, marginTop: 4}}>Claude không biết</div>
                </div>
              ))}
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: FONT, opacity: V(f, at0(2, 'an'))}}>
              <div style={{display: 'inline-block', padding: '18px 40px', borderRadius: 20, background: '#fdecec', border: `3px solid ${RED}`}}>
                <span style={{fontSize: 34, fontWeight: 700, color: C.ink}}>Không dặn → chọn cách an toàn nhất: </span><span style={{fontSize: 34, fontWeight: 800, color: RED}}>trang trọng, từ đệm, “Quý khách”</span>
              </div>
            </div>
            <div style={{position: 'absolute', left: 160, right: 160, top: 640, display: 'flex', gap: 24, justifyContent: 'center', fontFamily: FONT}}>
              {([['Ai viết?', at0(2, 'viết')], ['Gửi ai?', at0(2, 'gửi')], ['Xưng gì?', at0(2, 'xưng')], ['Gọi gì?', at0(2, 'gọi')]] as const).map(([t, a], i) => (
                <div key={t} style={{width: 330, padding: '26px 0', borderRadius: 22, background: TEAL, textAlign: 'center', opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 30}px)`}}>
                  <div style={{fontSize: 26, fontWeight: 700, color: 'rgba(255,255,255,0.8)'}}>Câu {i + 1}</div><div style={{fontSize: 42, fontWeight: 800, color: '#fff'}}>{t}</div>
                </div>
              ))}
            </div>
          </Scene>
          {/* cảnh 16 của bản 2: áp dụng (ảnh kết quả có xưng hô có sẵn của bài) */}
          <Scene from={st0(16)} to={en0(16)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st0(16) + 4)}}><H1 size={52}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 160, top: 190, width: 760, height: 676, borderRadius: 24, overflow: 'hidden', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, st0(16) + 8)}}><Img src={staticFile('bai9/02-ket-qua-co-xung-ho.webp')} style={{width: 760, display: 'block'}} /></div>
            <div style={{position: 'absolute', left: 1010, right: 100, top: 210, display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT}}>
              {([['1', 'Ghi ba người nhận', 'bạn hay viết nhất', at0(16, 'ghi')], ['2', 'Cách xưng hô', 'với từng người', at0(16, 'xưng')], ['3', 'Lưu 2–3 tin bạn viết', 'làm văn mẫu', at0(16, 'lưu')]] as const).map(([n, t, s2, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><TheK a={a} c={U.teal} n={n} t={t} s={s2} size={34} ss={26} /></div>
              ))}
            </div>
          </Scene>
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st0(a), to: en0(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};

const Cot: React.FC<{a: number; c: string; children: React.ReactNode}> = ({a, c, children}) => { const f = useCurrentFrame(); return <div style={{flex: 1, boxSizing: 'border-box', padding: '26px 28px', borderRadius: 24, background: '#fff', borderTop: `8px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.13)', fontFamily: FONT, fontSize: 38, fontWeight: 500, lineHeight: 1.45, color: U.ink, opacity: V(f, a), transform: `translateY(${(1 - S(f, a)) * 30}px)`}}>{children}</div>; };
const HN: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const o = V(f, a, 8); return <b style={{padding: '0 8px', borderRadius: 12, whiteSpace: 'nowrap', boxShadow: `0 0 0 ${5 * o}px ${RED}`, color: o > 0.4 ? RED : undefined}}>hôm nay</b>; };
