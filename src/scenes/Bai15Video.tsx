// Video bài 15 "Khi câu trả lời chưa đạt": khám bệnh, ba loại thuốc, sửa tiếp hay làm lại, sổ lỗi. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {cl} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, Ngoac, S, So, To, V} from './Khung';
import {BLU, CAM, D, Dau, Gach, Hang, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo15.json';
import tlJ from '../timeline15.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13, 13: 14, 14: 15, 15: 17};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);

const THU = ['Tiêu đề: Giải pháp kế toán trọn gói giúp doanh nghiệp [Tên công ty khách hàng] tiết kiệm (…)', 'Kính gửi Anh/Chị [Tên người nhận],', 'Em là [Tên của bạn], đại diện [Tên công ty dịch vụ kế toán]. (…)', '• Đội ngũ (…) trên [X] năm kinh nghiệm', '• Chi phí minh bạch, từ [X] đồng/tháng (…)', 'Ưu đãi (…): miễn phí [X] tháng dịch vụ hoặc giảm [X]% (…)', '[Họ và tên] · [Chức vụ] | [Tên công ty] · [Số điện thoại]'];
// Bản 2: số cảnh mới (dùng st0/en0)
const CHAP = [['Khám', 1, 3], ['Nội dung', 4, 5], ['Số liệu', 6, 7], ['Hình thức', 8, 10], ['Trò chuyện', 11, 12], ['Sửa hay làm lại', 13, 14], ['Sổ lỗi', 15, 15], ['Tự làm', 16, 17]] as const;

const Nut: React.FC<{x: number; y: number; w: number; a: number; k: number; t: string}> = ({x, y, w, a, k, t}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: x, top: y, width: w, height: 110, boxSizing: 'border-box', borderRadius: 55, background: '#fff', border: '4px solid #c9d1da', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={42} c={f >= k ? '#9aa5b1' : U.ink}><Gach a={k}>{t}</Gach></H1></div>; };
const Thuoc: React.FC<{y: number; a: number; from: number; c: string; n: number; t: string; s: string}> = ({y, a, from, c, n, t, s}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: 1090, top: y, width: 710, height: 128, boxSizing: 'border-box', borderRadius: 64, overflow: 'hidden', background: '#fff', boxShadow: '0 16px 40px rgba(20,40,80,0.14)', display: 'flex', alignItems: 'center', opacity: V(f, from) * (0.25 + 0.75 * V(f, a)), transform: `scale(${1 + 0.04 * (V(f, a) - V(f, a + 12))})`}}><div style={{width: 120, height: '100%', background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><H1 size={58} c="#fff">{n}</H1></div><div style={{padding: '0 28px'}}><H1 size={38} c={c}>{t}</H1><Nho size={28} c={U.ink}>{s}</Nho></div></div>; };
const Tich: React.FC<{a: number; t: string; c?: string}> = ({a, t, c = TEAL}) => { const f = useCurrentFrame(); return <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: 0.22 + 0.78 * V(f, a)}}><So n={f >= a ? '✓' : ''} c={f >= a ? c : '#c9d1da'} s={46} /><H1 size={36} style={{whiteSpace: 'nowrap'}}>{t}</H1></div>; };

export type VideoProps = {mcDebug?: boolean};
export const Bai15Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const dem = Math.round(interpolate(f, [at(4, 'Từ', 1), at(4, 'đúng', 2)], [15, 1], cl));
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 email */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={15} t="Khi câu trả lời chưa đạt" />
            <Khoi x={120} y={210} w={900} h={640} at={8} c={RED} dx={-30}><Hoi size={30}>Viết email giới thiệu dịch vụ kế toán.</Hoi><div style={{marginTop: 20}}><Ngoac lines={THU} n={Math.max(0, Math.floor((f - at(1, 'mười')) / 4))} size={30} serif gap={8} c={RED} /></div></Khoi>
            <div style={{position: 'absolute', left: 1080, top: 220, display: 'flex', gap: 20}}><Dau a={at(1, 'bốn')} c={RED} size={38}>420 chữ</Dau><Dau a={at(1, 'mười')} c={RED} size={38}>15 ngoặc vuông</Dau></div>
            <Nut x={1080} y={330} w={720} a={at(1, 'Bấm')} k={at(1, 'Khoan')} t="🔄 Bấm thử lại" />
            <Nut x={1080} y={464} w={720} a={at(1, 'Gõ')} k={at(1, 'Khoan') + 6} t="⌨️ “Viết hay hơn”" />
            <div style={{position: 'absolute', left: 1080, top: 610, width: 720, textAlign: 'center', opacity: V(f, at(1, 'Bác'))}}><div style={{fontSize: 110, lineHeight: 1.2, transform: `rotate(${4 * Math.sin(f / 12)}deg)`}}>🩺</div><H1 size={46} c={U.teal}>Khám trước, sửa sau</H1></div>
          </Scene>

          {/* 2 ba bệnh */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Hỏng ở <span style={{color: RED}}>một trong ba chỗ</span></H1></div>
            <TheTo x={120} y={220} w={540} h={500} from={st(2) + 8} a={at(2, 'Nội')} c={BLU} e="📄" t="Nội dung" s={<>Chung chung, thiếu ý,<br />số không kiểm được</>} size={56} es={130} />
            <TheTo x={690} y={220} w={540} h={500} from={st(2) + 12} a={at(2, 'Hình')} c={CAM} e="📐" t="Hình thức" s={<>Dài, ngắn,<br />sai giọng, sai khuôn</>} size={56} es={130} />
            <TheTo x={1260} y={220} w={540} h={500} from={st(2) + 16} a={at(2, 'Cuộc')} c={TIM} e="🧵" t="Cuộc trò chuyện" s={<>Quên lời dặn,<br />lặp lại lỗi cũ</>} size={52} es={130} />
            <Vien at={at(2, 'Uống')} x={960} y={806} c="#0e1628" size={44}>Uống nhầm thuốc: chỉ đẹp hơn, không đúng hơn</Vien>
          </Scene>

          {/* 3 nội dung */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Bệnh 1: <span style={{color: BLU}}>nội dung, thiếu bối cảnh</span></H1></div>
            <Khoi x={120} y={176} w={900} h={640} at={st(3) + 6} c={RED}><Ngoac lines={THU} n={Math.max(0, Math.floor((f - at(3, 'Ngoặc')) / 3))} size={32} serif gap={10} c={RED} /></Khoi>
            <Thuoc y={180} from={at(3, 'Thuốc')} a={at(3, 'Bạn')} c={TEAL} n={1} t="Bạn là ai" s="Kế toán tự do ở Đà Nẵng" />
            <Thuoc y={336} from={at(3, 'Thuốc') + 4} a={at(3, 'Người')} c={BLU} n={2} t="Người nhận là ai, đã hỏi gì" s="Chị Hoa, quán cà phê, hỏi 2 câu" />
            <Thuoc y={492} from={at(3, 'Thuốc') + 8} a={at(3, 'Giọng')} c={CAM} n={3} t="Giọng và độ dài" s="Xưng em gọi chị, tối đa 120 chữ" />
            <Thuoc y={648} from={at(3, 'Thuốc') + 12} a={at(3, 'điều')} c={RED} n={4} t="Điều không được làm" s="Không tự đặt phí, không hứa suông" />
          </Scene>

          {/* 4 bản sửa */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Uống thuốc xong</H1></div>
            <Khoi x={120} y={172} w={1180} h={680} at={st(4) + 6} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 34, lineHeight: 1.44, color: U.ink}}><b>Tiêu đề:</b> Phí sổ sách và khai thuế quý cho quán cà phê<D mt={8}>Chào chị Hoa,</D><D mt={8}>Cảm ơn chị đã nhắn em. Em xin trả lời hai câu chị hỏi:</D><D mt={6}>1. <To a={at(4, 'Phí')} c={TEAL}>Phí làm sổ sách là 700.000đ/tháng.</To></D><D mt={4}>2. <To a={at(4, 'tờ')} c={TEAL}>Em có làm tờ khai thuế quý cho hộ kinh doanh ạ.</To></D><D mt={8}>Một điều chị nên biết: <To a={at(4, 'Nhắc')} c={YEL} k={0.5}>từ 2026 hộ kinh doanh không còn nộp thuế khoán mà tự kê khai</To>, nên doanh thu và chi phí cần được ghi chép đều đặn (…)</D><D mt={8}>Chị tiện để em gọi tư vấn 15 phút vào sáng mai hay chiều mai ạ?</D><D mt={8}>Em <To a={at(4, 'đúng', 2)} c={RED}>[Tên]</To> · Kế toán tự do, Đà Nẵng</D></div></Khoi>
            <div style={{position: 'absolute', left: 1340, top: 240, width: 460, textAlign: 'center', opacity: V(f, at(4, 'mười'))}}><Nho size={34}>Ngoặc vuông</Nho><H1 size={240} c={dem === 1 ? TEAL : RED} style={{lineHeight: 1.1}}>{dem}</H1><H1 size={40} c={U.teal} style={{opacity: V(f, at(4, 'tên'))}}>Chỉ còn tên bạn</H1></div>
          </Scene>

          {/* 5 chắc không */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Nghi số liệu sai?</H1></div>
            <Khoi x={120} y={180} w={860} h={600} at={st(5) + 10} c={RED} dx={-30}><Hoi size={40} o={V(f, at(5, 'chỉ'))}><Gach a={at(5, 'Thử')} mo={0.1}>Bạn có chắc không?</Gach></Hoi><div style={{opacity: V(f, at(5, 'đáp')), fontFamily: SERIF, fontSize: 37, lineHeight: 1.5, marginTop: 26, color: U.ink}}>“<b style={{fontSize: 60, color: RED}}><To a={at(5, 'chắc', 1)} c={RED}>Chắc.</To></b> <span style={{opacity: V(f, at(5, 'giải'))}}>Tôi không có nguồn nào đã kiểm chứng cho 4 con số riêng về dân văn phòng TP.HCM (…) số bịa có thể bị coi là thông tin sai lệch (…)”</span></div></Khoi>
            <div style={{position: 'absolute', left: 1030, top: 180, width: 770, display: 'flex', flexDirection: 'column', gap: 24}}>{([['“ít nhất 3 buổi/tuần”', at(5, 'con')], ['“100-300 người”', at(5, 'con') + 8], ['Nielsen Vietnam, Kantar, Decision Lab…', at(5, 'tên')], ['ShopeeFood, GrabFood, Be', at(5, 'tên') + 8]] as const).map(([t, a]) => <div key={t} style={{height: 126, boxSizing: 'border-box', padding: '0 32px', borderRadius: 26, background: '#fff', boxShadow: '0 16px 40px rgba(20,40,80,0.13)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: V(f, at(5, 'Nhưng')) * (0.35 + 0.65 * V(f, a))}}><H1 size={31} style={{whiteSpace: "nowrap"}}>{t}</H1><H1 size={70} c={RED} style={{opacity: V(f, at(5, 'Vẫn')), transform: `rotate(${8 * Math.sin(f / 9)}deg)`}}>?</H1></div>)}</div>
            <Vien at={at(5, 'Vẫn')} x={960} y={842} c="#0e1628" size={40}>Lấy ở đâu ra? Vẫn chưa biết</Vien>
          </Scene>

          {/* 6 ba loại */}
          <Scene from={st(6)} to={en(6)}>
            <Khoi x={120} y={84} w={1680} h={176} at={st(6) + 6} c={TIM}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, lineHeight: 1.46, color: U.ink}}>Đánh dấu từng con số, tên, mốc thời gian theo 3 loại: <To a={at(6, 'Lấy')} c={TEAL}>(1) lấy từ tài liệu tôi gửi</To>, <To a={at(6, 'Kiến')} c={BLU}>(2) kiến thức chung kiểm tra được</To>, <To a={at(6, 'ước')} c={RED}>(3) bạn ước đoán</To>. Loại (3) nói rõ tôi cần kiểm ở đâu.</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 296, width: 1680, borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.15)', opacity: V(f, at(6, 'Kết'))}}>{([['Mục', 'Loại', 'Cần kiểm ở đâu', 0, '#eef1f5'], ['“ít nhất 3 buổi/tuần”', '(3)', 'Tôi tự chọn ngưỡng. Hãy dùng đúng định nghĩa của nguồn (…)', at(6, 'ngưỡng'), '#fdecec'], ['“100-300 người”', '(3)', 'Cỡ mẫu tôi gợi ý. Mẫu nhỏ chỉ đủ để minh họa (…)', at(6, 'Cỡ'), '#fdecec'], ['Nielsen Vietnam, Kantar (…)', '(2)', 'Các đơn vị này có thật. Nhưng (…) chưa kiểm chứng', 0, '#fff'], ['ShopeeFood, GrabFood, Be', '(2)', 'Là các app có thật (…) kiểm tra mục báo cáo (…)', 0, '#fff']] as const).map(([m, l, k, a, bg], i) => <div key={i} style={{display: 'flex', alignItems: 'center', minHeight: i ? 86 : 64, padding: '0 30px', borderTop: i ? '2px solid #eef1f5' : undefined, background: i === 0 || (a && f >= a) ? bg : '#fff', fontFamily: FONT, fontSize: 31, fontWeight: i === 0 ? 700 : 500, color: U.ink, opacity: V(f, at(6, 'Kết') + i * 4)}}><div style={{width: 480, fontWeight: 700}}>{m}</div><div style={{width: 130, fontWeight: 800, color: l === '(3)' ? RED : l === '(2)' ? BLU : U.ink}}>{l}</div><div style={{flex: 1}}>{k}</div></div>)}</div>
            <Vien at={at(6, 'Không')} x={960} y={806} c={RED} size={42}>“Không chứa số liệu thống kê thật nào”</Vien>
          </Scene>

          {/* 7 hình thức */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Bệnh 2: <span style={{color: CAM}}>hình thức</span></H1></div>
            <Khoi x={120} y={176} w={760} h={650} at={at(7, 'Thông')} c="#7a8594" dx={-30}><div style={{display: 'flex', justifyContent: 'space-between'}}><H1 size={34} c="#7a8594">Bản đầu</H1><Dau a={at(7, 'trăm')} c={RED} size={32}>266 chữ</Dau></div><div style={{fontFamily: SERIF, fontSize: 28, lineHeight: 1.44, marginTop: 14, color: U.ink}}><b>V/v: Tổ chức hoạt động dã ngoại tại <To a={at(7, 'vườn')} c={TEAL}>vườn rau</To></b><D mt={8}>Nhằm giúp các bé được trải nghiệm thực tế, gần gũi thiên nhiên và học hỏi về các loại rau xanh, nhà trường tổ chức (…)</D><D mt={8}>• Thời gian: Thứ Bảy, ngày 5/12<br />• Địa điểm: Vườn rau ……<br />• Tập trung: 7h00 · Dự kiến về: 11h00<br />• Chi phí: 120.000đ/bé<br />• Hạn đăng ký: trước ngày 1/12</D><D mt={8}>(…) Rất mong nhận được sự ủng hộ và phối hợp của quý phụ huynh (…) Trân trọng cảm ơn!</D></div></Khoi>
            <Khoi x={940} y={176} w={860} h={650} at={at(7, 'Góp')} c={CAM} dx={30}><Hoi size={36}>Viết ngắn hơn và hay hơn.</Hoi><div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.46, marginTop: 20, color: U.ink, opacity: V(f, at(7, 'Ngắn', 1))}}><b>🌱 THÔNG BÁO DÃ NGOẠI</b><D mt={8}>Thứ Bảy, 5/12, các bé sẽ có một buổi sáng thật vui khi được <To a={at(7, 'luống')} c={RED}>chạm tay vào luống rau xanh, nhìn tận mắt</To> và học hỏi từ thiên nhiên.</D><D mt={8}>⏰ 7h00 – 11h00 · 💰 120.000đ/bé<br />🎒 Nước uống và mũ nón · 📝 trước ngày 1/12</D></div><div style={{marginTop: 26, opacity: V(f, at(7, 'biến'))}}><H1 size={40} c={RED}>❌ Mất: “vườn rau”</H1></div></Khoi>
            <Vien at={at(7, 'Hay', 1)} x={960} y={846} c="#0e1628" size={44}>Hay theo ý ai?</Vien>
          </Scene>

          {/* 8 con số, giữ, bỏ */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 78, display: 'flex', gap: 24}}><Dau a={at(8, 'con')} c={BLU} size={42}>Con số</Dau><Dau a={at(8, 'giữ')} c={TEAL} size={42}>Điều giữ</Dau><Dau a={at(8, 'bỏ')} c={RED} size={42}>Điều bỏ</Dau></div>
            <Khoi x={120} y={184} w={1680} h={156} at={at(8, 'Tối') - 8} c={CAM}><div style={{fontFamily: FONT, fontSize: 38, fontWeight: 600, lineHeight: 1.45, color: U.ink}}><To a={at(8, 'Tối')} c={BLU}>Rút còn tối đa 60 chữ.</To> <To a={at(8, 'Giữ', 1)} c={TEAL}>Giữ nguyên ngày, giờ, phí, hạn đăng ký.</To> <To a={at(8, 'Bỏ', 1)} c={RED}>Bỏ lời chào dài và lời kết.</To> <To a={at(8, 'Xưng')} c={YEL} k={0.5}>Xưng “cô”, gọi “ba mẹ”.</To></div></Khoi>
            <Khoi x={120} y={384} w={1080} h={420} at={at(8, 'Kết', 1)} c={TEAL}><div style={{display: 'flex', justifyContent: 'space-between'}}><H1 size={34} c={U.teal}>Kết quả</H1><Dau a={at(8, 'ba', 1)} c={TEAL} size={36}>38 chữ</Dau></div><div style={{fontFamily: SERIF, fontSize: 42, lineHeight: 1.48, marginTop: 18, color: U.ink}}>“📢 Cô thông báo: Thứ Bảy 5/12, lớp đi dã ngoại vườn rau. Tập trung 7h, về lúc 11h. Ba mẹ cho bé mang nước và mũ. Phí 120.000đ. Ba mẹ đăng ký trước ngày 1/12 giúp cô nhé!”</div></Khoi>
            <div style={{position: 'absolute', left: 1260, top: 396, display: 'flex', flexDirection: 'column', gap: 18}}>{['Ngày: Thứ Bảy 5/12', 'Nơi: vườn rau', 'Giờ: 7h – 11h', 'Mang: nước, mũ', 'Phí: 120.000đ', 'Hạn: trước 1/12'].map((t, i) => <Tich key={t} t={t} a={at(8, 'không') + i * 4 - 6} />)}</div>
          </Scene>

          {/* 9 công thức */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}><Dau a={at(9, 'con')} c={BLU} size={56}>Con số</Dau><H1 size={60}>+</H1><Dau a={at(9, 'giữ')} c={TEAL} size={56}>Điều giữ</Dau><H1 size={60}>+</H1><Dau a={at(9, 'bỏ')} c={RED} size={56}>Điều bỏ</Dau></div>
            <Hang x={120} y={260} w={1680} h={160} from={st(9) + 10} a={at(9, 'Dài')} c={BLU} n="📏" t="Dài quá" tw={290} size={42}>“Rút còn tối đa 80 chữ, giữ lời kêu gọi cuối.”</Hang>
            <Hang x={120} y={450} w={1680} h={160} from={st(9) + 14} a={at(9, 'Sai')} c={CAM} n="🗣" t="Sai giọng" tw={290} size={42}>“Viết như nhắn Zalo cho khách quen, xưng em.”</Hang>
            <Hang x={120} y={640} w={1680} h={160} from={st(9) + 18} a={at(9, 'Sai', 1)} c={TIM} n="▦" t="Sai khuôn" tw={290} size={42}>“Trình bày bảng 3 cột: Việc, Người làm, Hạn.”</Hang>
          </Scene>

          {/* 10 cuộc trò chuyện */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Bệnh 3: <span style={{color: TIM}}>cuộc trò chuyện</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, width: 900, display: 'flex', flexDirection: 'column', gap: 26}}><The a={at(10, 'dùng')} c={RED} n="1" t="Dùng lại con số bạn đã sửa" size={44} /><The a={at(10, 'quay')} c={CAM} n="2" t="Quay về giọng bạn đã chê" size={44} /><The a={at(10, 'sửa', 1)} c={TIM} n="3" t="Sửa ba lần vẫn lỗi cũ" size={44} /><div style={{marginTop: 20}}><Dau a={at(10, 'Đừng')} c="#0e1628" size={48}>✋ Đừng sửa lần thứ tư</Dau></div></div>
            <div style={{position: 'absolute', left: 1100, top: 190, width: 700, height: 600}}>{['Nháp 1', 'Nháp 2 (sai giọng)', 'Nháp 3 (sai số)', 'Nháp 4 (quá dài)', 'Nháp 5 (lỗi cũ)'].map((t, i) => { const a = st(10) + 10 + i * 12; return <div key={t} style={{position: 'absolute', left: 40 + (i % 2) * 46, top: 20 + i * 104, width: 560, height: 120, borderRadius: 18, background: i ? '#fdecec' : '#fff', border: `4px solid ${i ? RED : '#c9d1da'}`, boxShadow: '0 12px 30px rgba(20,40,80,0.14)', display: 'flex', alignItems: 'center', padding: '0 30px', boxSizing: 'border-box', opacity: V(f, a), transform: `rotate(${(i % 2 ? 1 : -1) * 2.5}deg) translateY(${(1 - S(f, a)) * -40}px)`}}><H1 size={36} c={i ? RED : '#7a8594'}>{t}</H1></div>; })}</div>
            <Vien at={at(10, 'đọc')} x={1450} y={836} c={RED} size={38}>Claude đọc lại hết</Vien>
          </Scene>

          {/* 11 làm lại sạch */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Thuốc: <span style={{color: U.teal}}>làm lại sạch</span></H1></div>
            <Khoi x={120} y={176} w={1130} h={660} at={at(11, 'Nhờ')} c={TIM}><H1 size={34} c={TIM}>Tóm tắt để dán sang trò chuyện mới</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.45, marginTop: 14, color: U.ink}}><b><To a={at(11, 'mục')} c={TEAL}>Mục tiêu:</To></b> Viết thông báo gửi phụ huynh lớp mầm non về buổi dã ngoại vườn rau, dùng gửi qua Zalo nhóm.<D mt={10}><b><To a={at(11, 'quy')} c={BLU}>Quy định cuối cùng:</To></b></D>• Giọng: xưng “cô”, gọi “ba mẹ” (…)<br />• Độ dài: tối đa 60 chữ.<br />• Số liệu giữ nguyên: Thứ Bảy 5/12; 7h – 11h; (…) phí 120.000đ; đăng ký trước 1/12.<D mt={10}><b><To a={at(11, 'việc')} c={CAM}>Việc còn lại:</To></b> Bổ sung nếu cần: <To a={at(11, 'địa')} c={RED}>địa điểm tập trung</To>, tên vườn rau, tên lớp, cách nộp phí.</D></div></Khoi>
            <div style={{position: 'absolute', left: 1290, top: 190, width: 510, textAlign: 'center'}}><div style={{opacity: V(f, at(11, 'Bỏ'))}}><Dau a={at(11, 'Bỏ')} c={RED} size={36}>🗑 Bỏ bản đã loại</Dau></div><div style={{marginTop: 60, fontSize: 90, opacity: V(f, at(11, 'Dán')), transform: `translateX(${8 * Math.sin(f / 8)}px)`}}>➡️</div><div style={{marginTop: 40, height: 220, borderRadius: 30, border: `5px dashed ${TEAL}`, background: '#ffffffcc', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: V(f, at(11, 'Dán'))}}><H1 size={46} c={U.teal}>＋ Cuộc mới</H1></div></div>
          </Scene>

          {/* 12 sửa hay làm lại */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 88, textAlign: 'center'}}><H1 size={56}>Sửa tiếp, hay <span style={{color: U.teal}}>làm lại?</span></H1></div>
            {([['Đúng hướng, sai 1–2 chỗ', 'Sửa tiếp, một câu nhắm đúng chỗ', TEAL, at(12, 'Đúng'), at(12, 'sửa', 1)], ['Hiểu nhầm từ đầu', 'Sửa câu hỏi gốc, gửi lại', BLU, at(12, 'Hiểu'), at(12, 'sửa', 2)], ['Sửa 3 lần vẫn lỗi', 'Tóm tắt, sang cuộc mới', TIM, at(12, 'Sửa', 3), at(12, 'tóm')], ['Thiếu thông tin', 'Đưa tài liệu, hoặc nhờ tìm web', CAM, at(12, 'Thiếu'), at(12, 'đưa')]] as const).map(([t, s, c, a, b], i) => <div key={t} style={{position: 'absolute', left: 120, top: 200 + i * 156, width: 1680, height: 134, display: 'flex', alignItems: 'center', gap: 30, opacity: V(f, st(12) + 8 + i * 4)}}><div style={{width: 700, height: 134, boxSizing: 'border-box', padding: '0 34px', borderRadius: 28, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.13)', display: 'flex', alignItems: 'center', opacity: 0.28 + 0.72 * V(f, a)}}><H1 size={44} c={c}>{t}</H1></div><div style={{fontSize: 60, color: c, fontFamily: FONT, fontWeight: 800, opacity: 0.2 + 0.8 * V(f, b)}}>→</div><div style={{flex: 1, height: 134, boxSizing: 'border-box', padding: '0 34px', borderRadius: 28, background: f >= b ? c : '#e6eaf0', display: 'flex', alignItems: 'center', opacity: 0.35 + 0.65 * V(f, b)}}><H1 size={42} c="#fff">{s}</H1></div></div>)}
          </Scene>

          {/* 13 từ chối */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Claude <span style={{color: RED}}>từ chối?</span></H1></div>
            <Khoi x={120} y={210} w={820} h={560} at={st(13) + 8} c={TEAL}><div style={{textAlign: 'center'}}><div style={{fontSize: 110}}>🙋</div><H1 size={48} c={U.teal}>Việc hợp lý</H1><D mt={18}><H1 size={40} style={{opacity: V(f, at(13, 'Nói'))}}>Nói rõ bạn là ai, để làm gì</H1></D><div style={{marginTop: 22, fontFamily: SERIF, fontSize: 34, lineHeight: 1.45, opacity: V(f, at(13, 'bạn'))}}>“Tôi là nhân viên chăm sóc khách hàng, cần soạn quy trình hoàn tiền cho khách đặt nhầm hàng.”</div></div></Khoi>
            <Khoi x={980} y={210} w={820} h={560} at={at(13, 'Nhưng')} c={RED}><div style={{textAlign: 'center'}}><div style={{fontSize: 110}}>✋</div><H1 size={48} c={RED}>Sai là hại người</H1><div style={{marginTop: 24, display: 'flex', justifyContent: 'center', gap: 24}}><Dau a={at(13, 'thuốc')} c={RED} size={40}>💊 Liều thuốc</Dau><Dau a={at(13, 'pháp')} c={RED} size={40}>⚖️ Pháp lý</Dau></div><D mt={30}><H1 size={40} style={{opacity: V(f, at(13, 'đừng'))}}>Đừng cố thuyết phục</H1></D><D mt={14}><H1 size={40} c={U.teal} style={{opacity: V(f, at(13, 'hỏi'))}}>→ Hỏi người có chuyên môn</H1></D></div></Khoi>
          </Scene>

          {/* 14 sổ lỗi */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>📕 Sổ lỗi <span style={{color: U.teal}}>của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, width: 1060, borderRadius: 24, overflow: 'hidden', background: '#fffdf5', boxShadow: '0 20px 50px rgba(20,40,80,0.16)', borderLeft: `18px solid ${RED}`, opacity: V(f, at(14, 'sổ'))}}>{([['Claude sai kiểu gì', 'Câu nào sửa được'], ['Email chung chung, 15 ngoặc vuông', 'Thêm: tôi là ai, người nhận, giọng, điều cấm'], ['Số không rõ nguồn', 'Đánh dấu từng con số theo 3 loại'], ['Ngắn mà mất “vườn rau”', 'Tối đa 60 chữ, giữ…, bỏ…'], ['Lặp lỗi đã sửa', 'Tóm tắt, sang cuộc mới']] as const).map((r, i) => <div key={i} style={{display: 'flex', minHeight: i ? 118 : 80, alignItems: 'center', borderTop: i ? '2px solid #efe6cf' : undefined, background: i ? undefined : '#f6eed8', fontFamily: i ? SERIF : FONT, fontSize: 33, fontWeight: i ? 400 : 700, color: U.ink}}>{r.map((x, j) => <div key={j} style={{width: '50%', padding: '10px 28px', opacity: V(f, (i ? at(14, j ? 'câu' : 'sai') + i * 8 : at(14, 'sổ') + 4))}}>{x}</div>)}</div>)}</div>
            <div style={{position: 'absolute', left: 1230, top: 180, width: 570, display: 'flex', flexDirection: 'column', gap: 30}}><The a={at(14, 'sai')} c="#7a8594" n="1" t="Lần đầu" s="Ghi vào sổ" size={44} ss={36} /><The a={at(14, 'hai')} c={CAM} n="2" t="Lần hai" s="Chép câu sửa vào prompt gốc" size={44} ss={36} /><The a={at(14, 'ba')} c={TEAL} n="3" t="Lần ba" s="Đưa vào Instructions" size={44} ss={36} /></div>
            <Vien at={at(14, 'càng')} x={1510} y={800} c="#0e1628" size={36}>Sổ càng dày, càng ít phải sửa</Vien>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Gọi tên bệnh', 'Một câu trả lời dở gần đây', at(15, 'Một')], ['Sửa bằng một câu', 'Con số, điều giữ, điều bỏ', at(15, 'Hai')], ['Mở sổ lỗi', 'Ghi dòng đầu tiên', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 16: Học một kỹ năng mới cùng Claude" chu={at(15, 'sáu')} ghi={<>Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)); mỗi câu chạy một lần, 266 chữ là cả câu trả lời.<br />Tên, phí, lớp học là hư cấu. Quy định thuế: kiểm lại văn bản hiện hành trước khi dùng.</>} />
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="?" text="Hỏng ở đâu" />
          <Buoc at={st(3) + 4} out={en(6) - 6} n="1" text="Nội dung" />
          <Buoc at={st(7) + 4} out={en(9) - 6} n="2" text="Hình thức" />
          <Buoc at={st(10) + 4} out={en(11) - 6} n="3" text="Trò chuyện" />
          <Buoc at={st(12) + 4} out={en(13) - 6} n="↻" text="Sửa hay làm lại" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="📕" text="Sổ lỗi" />
          {/* CANH-MOI: cảnh 2 của bản 2: ba đầu vào */}
          <Scene from={st0(2)} to={en0(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st0(2) + 4)}}><H1 size={56}>Câu trả lời đến từ <span style={{color: TEAL}}>ba thứ</span></H1></div>
            <div style={{position: 'absolute', left: 140, top: 220, width: 900, display: 'flex', flexDirection: 'column', gap: 22, fontFamily: FONT}}>
              {([['📝', 'Lời yêu cầu bạn viết', BLU, at0(2, 'yêu')], ['💬', 'Những gì đã nói trước đó', TIM, at0(2, 'nói')], ['🧠', 'Model đang dùng', CAM, at0(2, 'model')]] as const).map(([ic, t, c, a]) => (
                <div key={t} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 30px', borderRadius: 24, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.10)', opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * -40}px)`}}>
                  <div style={{fontSize: 64}}>{ic}</div><div style={{fontSize: 42, fontWeight: 800, color: c}}>{t}</div>
                </div>
              ))}
            </div>
            <div style={{position: 'absolute', left: 1080, top: 330, fontSize: 110, color: '#9aa5b4', opacity: V(f, at0(2, 'model') + 8)}}>→</div>
            <div style={{position: 'absolute', left: 1240, top: 300, width: 540, padding: '34px 0', borderRadius: 28, background: TEAL, textAlign: 'center', fontFamily: FONT, opacity: V(f, at0(2, 'model') + 8), transform: `scale(${S(f, at0(2, 'model') + 8)})`}}>
              <div style={{fontSize: 80}}>📄</div><div style={{fontSize: 46, fontWeight: 800, color: '#fff'}}>Câu trả lời</div>
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: FONT, opacity: V(f, at0(2, 'gõ')), transform: `translateY(${(1 - V(f, at0(2, 'gõ'))) * 30}px)`}}>
              <div style={{display: 'inline-block', padding: '18px 40px', borderRadius: 22, background: '#fdecec', border: `4px solid ${RED}`}}>
                <span style={{fontSize: 38, fontWeight: 800, color: RED}}>Gõ lại y nguyên </span><span style={{fontSize: 36, fontWeight: 700, color: '#16181d'}}>= không đổi thứ nào → kết quả chẳng khác</span>
              </div>
            </div>
          </Scene>
          {/* cảnh 16 của bản 2: áp dụng */}
          <Scene from={st0(16)} to={en0(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st0(16) + 4)}}><H1 size={56}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 420, right: 420, top: 230, display: 'flex', flexDirection: 'column', gap: 24, fontFamily: FONT}}>
              {([['1', 'Chép ba câu sửa', 'vào Bộ công cụ của bạn', U.teal, at0(16, 'chép')], ['2', 'Sửa hai lần vẫn chưa được?', 'dừng sửa tiếp trong cuộc này', CAM, at0(16, 'sửa', 1)], ['3', 'Mở cuộc mới', 'với yêu cầu đã viết lại', U.teal, at0(16, 'mở')]] as const).map(([n, t, s2, c, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><The a={a} c={c} n={n} t={t} s={s2} size={40} ss={30} /></div>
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
