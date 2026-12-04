// Nâng cao bài 1 "Kiểm chứng và lặp": góp ý đúng chỗ, thử trên việc cũ, bộ thử ba ca, bảng điểm. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, So, To, V} from './Khung';
import {Bang, BLU, CAM, D, Dau, Gach, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo23.json';
import tlJ from '../timeline23.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Đúng một lần', 1, 2], ['Góp ý', 3, 4], ['Việc cũ', 5, 7], ['Bộ thử', 8, 9], ['Bảng điểm', 10, 12], ['Chấm, gói', 13, 14], ['Tự làm', 15, 15]] as const;
const T8 = [['Ngày', 'Nhân viên', 'Món', 'SL', 'Đơn giá', 'Trạng thái'], ['04/08/2026', 'Hà', 'Quy yến mạch', '2', '55.000', 'Trả hàng'], ['11/08/2026', 'Lan', 'Sandwich', '6', '38.000', 'Hủy'], ['12/08/2026', 'Minh', 'Hạt mix', '4', '42.000', 'Xong'], ['15/08/2026', 'Minh', 'Quy yến mạch', '9', '55.000', 'Xong'], ['17/08/2026', 'Minh', 'Sandwich', '9', '38.000', 'Hủy'], ['(…) 24 dòng', '', '', '', '', '']];
const XAU = [['Ngày', 'Nhân viên', 'Món', 'SL', 'Đơn giá'], ['03/10/2026', 'lan', 'Sandwich', '7', '38.000'], ['06/10/2026', ' Minh', 'Hạt mix', '5', '42.000'], ['10/10/2026', 'Ha', 'Hạt mix', '5', '42.000'], ['12/10/2026', 'Minh', 'Nguyên cám', '', '35.000'], ['16/10/2026', 'Minh', 'Hạt mix', '13', '']];
const O: React.FC<{a: number; ok: boolean; t: string}> = ({a, ok, t}) => { const f = useCurrentFrame(); return <div style={{flex: 1, height: 130, borderRadius: 26, background: ok ? '#e6f5f2' : '#fdecec', border: `5px solid ${ok ? TEAL : RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={50} c={ok ? TEAL : RED}>{ok ? '✓' : '✗'} {t}</H1></div>; };

export type VideoProps = {mcDebug?: boolean};
export const Bai23Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={1} t="Kiểm chứng và lặp" khoa="Kỹ năng dùng Claude: nâng cao" />
            <Khoi x={120} y={210} w={820} h={548} at={10} c={TEAL} dx={-30}><H1 size={44}>Tháng 9</H1><div style={{marginTop: 20}}><Nho size={32} c={U.ink}>Claude báo</Nho><H1 size={74} c={TEAL}>8.292.000đ</H1></div><div style={{marginTop: 20, opacity: V(f, at(1, 'Khớp'))}}><Nho size={32} c={U.ink}>Sổ của tiệm</Nho><H1 size={74}>8.292.000đ</H1></div><div style={{marginTop: 22}}><Dau a={at(1, 'Khớp')} c={TEAL} size={44}>✓ Khớp từng đồng</Dau></div></Khoi>
            <Khoi x={980} y={210} w={820} h={548} at={at(1, 'Vẫn')} c={RED} dx={30}><H1 size={44}>Tháng 8, cùng prompt</H1><div style={{marginTop: 20}}><Nho size={32} c={U.ink}>Claude báo</Nho><H1 size={74} c={RED}>6.933.000đ</H1></div><div style={{marginTop: 20}}><Nho size={32} c={U.ink}>Sổ của tiệm</Nho><H1 size={74}>6.823.000đ</H1></div><div style={{marginTop: 22}}><Dau a={at(1, 'lệch')} c={RED} size={44}>✗ Lệch 110.000đ</Dau></div></Khoi>
            <Vien at={at(1, 'Vậy')} x={960} y={824} c="#0e1628" size={50}>Vậy sao tháng 9 lại đúng?</Vien>
          </Scene>

          {/* 2 */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Khóa Nâng cao: <span style={{color: U.teal}}>làm cho chắc</span></H1></div>
            {([['🔬', 'Kiểm chứng', BLU, at(2, 'kiểm')], ['📦', 'Đóng gói', CAM, at(2, 'đóng')], ['🔌', 'Kết nối', TIM, at(2, 'kết')], ['🚀', 'Giao cả việc', TEAL, at(2, 'giao')]] as const).map(([e, t, c, a], i) => <TheTo key={t} x={120 + i * 427} y={220} w={400} h={380} from={st(2) + 8 + i * 3} a={a} c={c} e={e} t={t} size={46} es={120} />)}
            <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center'}}><H1 size={50} c="#9aa5b1" style={{opacity: V(f, at(2, 'đừng'))}}><Gach a={at(2, 'Hãy')} mo={0.2}>Đừng tin, cũng đừng nghi</Gach></H1><H1 size={84} c={U.teal} style={{marginTop: 8, opacity: V(f, at(2, 'Hãy')), transform: `scale(${S(f, at(2, 'Hãy'))})`}}>Hãy đo 📏</H1></div>
          </Scene>

          {/* 3 hay hơn đi */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 82, display: 'flex', gap: 30, alignItems: 'center'}}><H1 size={50}>Góp ý kiểu</H1><div style={{opacity: V(f, at(3, 'Gõ')), whiteSpace: 'nowrap'}}><Hoi size={36}>Hay hơn đi.</Hoi></div></div>
            <Khoi x={120} y={190} w={820} h={600} at={st(3) + 8} c="#7a8594" dx={-30}><H1 size={34} c="#7a8594">Trước</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.46, marginTop: 10, color: U.ink}}><b>Tiêu đề:</b> Hộp bánh mì nguyên cám 6 ổ ra mắt, tiệm giảm 10% riêng cho bạn<D mt={12}>Cảm ơn bạn đã luôn ủng hộ tiệm thời gian qua. Tiệm vui mừng báo tin (…)</D><D mt={12}>Một hộp gồm 6 ổ tiện để bạn dùng dần cho bữa sáng (…)</D></div></Khoi>
            <Khoi x={980} y={190} w={820} h={600} at={at(3, 'Claude')} c={CAM} dx={30}><H1 size={34} c={CAM}>Sau</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.46, marginTop: 10, color: U.ink}}><b>Tiêu đề:</b> <To a={at(3, 'tiêu')} c={CAM}>Có món mới cho bàn ăn sáng của bạn</To>: hộp bánh mì nguyên cám 6 ổ<D mt={12}><To a={at(3, 'mở')} c={CAM}>Lâu nay bạn vẫn ghé tiệm, nên tiệm muốn báo tin này cho bạn đầu tiên</To> (…)</D><D mt={12}>Sáu ổ bánh <To a={at(3, 'thơm')} c={RED}>thơm mùi lúa mì</To>, đủ cho những bữa sáng gọn nhẹ cả tuần (…)</D><D mt={12}>Ưu đãi dành cho khách cũ <To a={at(3, 'hạn')} c={RED}>đến hết [ngày]</To> (…)</D></div></Khoi>
            <Vien at={at(3, 'Khác')} x={960} y={840} c="#0e1628" size={42}>Khác thì có khác. Nó đã đổi những gì?</Vien>
          </Scene>

          {/* 4 góp ý đủ phần */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 78, display: 'flex', gap: 22}}><Dau a={at(4, 'chỗ')} c={BLU} size={40}>Chỗ nào</Dau><Dau a={at(4, 'sai')} c={RED} size={40}>Sai gì</Dau><Dau a={at(4, 'thành')} c={TEAL} size={40}>Thành gì</Dau><Dau a={at(4, 'giữ')} c={CAM} size={40}>Giữ gì</Dau></div>
            <Khoi x={120} y={180} w={1680} h={230} at={at(4, 'Đoạn') - 8} c={TIM}><div style={{fontFamily: FONT, fontSize: 37, fontWeight: 500, lineHeight: 1.5, color: U.ink}}><To a={at(4, 'Đoạn')} c={BLU}>Đoạn mở đầu:</To> <To a={at(4, 'dài')} c={RED}>dài quá, khách đọc trên điện thoại sẽ bỏ qua.</To> <To a={at(4, 'rút')} c={TEAL}>Rút còn 1 câu.</To><br /><To a={at(4, 'Ưu')} c={BLU}>Phần ưu đãi:</To> <To a={at(4, 'chưa')} c={RED}>chưa có hạn.</To> <To a={at(4, 'ghi')} c={TEAL}>Ghi rõ “áp dụng đến hết 30/11”.</To><br /><To a={at(4, 'Giữ', 1)} c={YEL} k={0.5}>Giữ nguyên phần còn lại.</To></div></Khoi>
            <Khoi x={120} y={446} w={1680} h={390} at={at(4, 'Claude')} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.48, color: U.ink}}><To a={at(4, 'hai')} c={TEAL}>Tiệm vừa ra mắt hộp bánh mì nguyên cám 6 ổ giá 180.000đ và muốn báo bạn đầu tiên.</To><D mt={12}>Riêng với khách quen, tiệm giảm 10%, bạn chỉ trả 162.000đ/hộp <To a={at(4, 'hai')} c={TEAL}>(áp dụng đến hết 30/11)</To>. (…)</D><D mt={18}><i><To a={at(4, 'báo')} c={YEL} k={0.6}>“Hạn 30/11 giờ nằm ngay trong đoạn ưu đãi, nên mình bỏ phần ngày ở câu nhắc phía dưới để không lặp.”</To></i></D></div></Khoi>
          </Scene>

          {/* 5 việc cũ */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Thử trên <span style={{color: U.teal}}>việc cũ, biết đáp án</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190}}><Bang w={[220, 190, 250, 70, 170, 190]} rows={T8} size={31} h={68} from={at(5, 'Lấy')} phai={[3, 4]} /></div>
            <div style={{position: 'absolute', left: 1260, top: 190, width: 540, height: 360, borderRadius: 34, background: '#fff', border: `7px solid ${TEAL}`, textAlign: 'center', boxSizing: 'border-box', paddingTop: 34, boxShadow: '0 20px 50px rgba(20,40,80,0.16)', opacity: V(f, at(5, 'sổ'))}}><div style={{fontSize: 100}}>🔒📒</div><Nho size={34} c={U.ink}>Đáp án, sổ đã khóa</Nho><H1 size={68} c={TEAL} style={{opacity: V(f, at(5, 'sáu'))}}>6.823.000đ</H1></div>
            <div style={{position: 'absolute', left: 120, top: 716, width: 1680, opacity: V(f, at(5, 'Giao'))}}><Hoi size={32}>Lập báo cáo doanh số tháng: tổng doanh thu, doanh thu từng nhân viên, món bán chạy nhất. Ngắn gọn.</Hoi></div>
          </Scene>

          {/* 6 lệch */}
          <Scene from={st(6)} to={en(6)}>
            <Khoi x={120} y={84} w={1000} h={500} at={st(6) + 6} c={RED}><Nho size={26}>Lần 1 và lần 2: cùng kết quả</Nho><div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.5, marginTop: 8, color: U.ink}}>“Chỉ tính đơn trạng thái “Xong”. <To a={at(6, 'bỏ')} c={YEL} k={0.6}>Đã loại 3 đơn: 1 Trả hàng (Hà) và 2 Hủy</To> (Lan, Minh).<D mt={14}><b>Tổng doanh thu: <To a={at(6, 'sáu')} c={RED}>6.933.000 đ</To></b></D><D mt={14}>Lan 3.868.000 · Hà 1.896.000 · Minh 1.169.000”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1170, top: 110, width: 630, textAlign: 'center'}}><Nho size={34} c={U.ink}>Đáp án</Nho><H1 size={70} c={TEAL}>6.823.000đ</H1><div style={{marginTop: 20}}><Dau a={at(6, 'Lệch')} c={RED} size={46}>Lệch 110.000đ</Dau></div><H1 size={40} style={{marginTop: 30, opacity: V(f, at(6, 'lý'))}}>Lệch đều = có lý do</H1></div>
            <div style={{position: 'absolute', left: 120, top: 620, opacity: V(f, at(6, 'Có', 1))}}><Bang w={[260, 220, 280, 90, 210, 240]} rows={[T8[0], T8[1]]} size={36} h={78} from={at(6, 'Có', 1)} phai={[3, 4]} noi={[[1, 5, at(6, 'trả'), RED]]} /></div>
            <div style={{position: 'absolute', left: 1470, top: 640, width: 330, textAlign: 'center', opacity: V(f, at(6, 'trừ'))}}><H1 size={48} c={RED}>−110.000đ</H1><Nho size={30} c={U.ink}>2 × 55.000, phải trừ lại</Nho></div>
          </Scene>

          {/* 7 thêm luật */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Không phải lỗi tính. Là <span style={{color: RED}}>luật chưa nói</span></H1></div>
            <Khoi x={120} y={180} w={1680} h={180} at={at(7, 'Thêm') - 6} c={TEAL}><div style={{fontFamily: FONT, fontSize: 38, fontWeight: 600, lineHeight: 1.5, color: U.ink}}><span style={{color: TEAL}}>+ Quy tắc:</span> <To a={at(7, 'hủy')} c={CAM}>đơn “Hủy” không tính doanh thu, không tính số lượng</To>; <To a={at(7, 'trả')} c={RED}>đơn “Trả hàng” trừ khỏi doanh thu</To>. <To a={at(7, 'số')} c={BLU}>Mọi số ghi cách tính.</To></div></Khoi>
            <Khoi x={120} y={400} w={1200} h={420} at={at(7, 'Chạy')} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 37, lineHeight: 1.5, color: U.ink}}>“<b>1. Tổng doanh thu: <To a={at(7, 'khớp')} c={TEAL}>6.823.000 đ</To></b><D mt={12}>Cách tính: tổng (Số lượng × Đơn giá) của các đơn “Xong” là 6.933.000 đ, <To a={at(7, 'khớp')} c={RED}>trừ đơn “Trả hàng” 110.000 đ (2 × 55.000)</To>. Hai đơn “Hủy” bị loại.”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1360, top: 440, width: 440, textAlign: 'center', opacity: V(f, at(7, 'khớp'))}}><div style={{fontSize: 150, transform: `scale(${S(f, at(7, 'khớp'))})`}}>✅</div><H1 size={54} c={TEAL}>Khớp từng đồng</H1></div>
          </Scene>

          {/* 8 vì sao */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={60}>Vì sao tháng 9 <span style={{color: TEAL}}>đúng?</span></H1></div>
            <div style={{position: 'absolute', left: 200, top: 240, width: 720, height: 360, borderRadius: 34, background: '#fff', borderTop: `14px solid ${TEAL}`, boxShadow: '0 20px 50px rgba(20,40,80,0.16)', textAlign: 'center', boxSizing: 'border-box', paddingTop: 40, opacity: V(f, st(8) + 8)}}><H1 size={46}>Tháng 9</H1><H1 size={130} c={TEAL} style={{lineHeight: 1.2}}>{f >= at(8, 'trả', 1) ? '0' : '?'}</H1><Nho size={38} c={U.ink}>đơn trả hàng</Nho></div>
            <div style={{position: 'absolute', left: 1000, top: 240, width: 720, height: 360, borderRadius: 34, background: '#fff', borderTop: `14px solid ${RED}`, boxShadow: '0 20px 50px rgba(20,40,80,0.16)', textAlign: 'center', boxSizing: 'border-box', paddingTop: 40, opacity: V(f, st(8) + 12)}}><H1 size={46}>Tháng 8</H1><H1 size={130} c={RED} style={{lineHeight: 1.2}}>1</H1><Nho size={38} c={U.ink}>đơn trả hàng</Nho></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center'}}><H1 size={44} c="#51606f" style={{opacity: V(f, at(8, 'Prompt'))}}>Prompt thiếu luật + dữ liệu dễ = vẫn ra đúng</H1><H1 size={54} c={RED} style={{marginTop: 14, opacity: V(f, at(8, 'Đúng', 2))}}>Đúng một lần, chưa chứng minh được gì</H1></div>
          </Scene>

          {/* 9 bộ thử */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Bộ thử: <span style={{color: U.teal}}>ba ca</span></H1></div>
            <TheTo x={120} y={190} w={400} h={430} from={st(9) + 6} a={at(9, 'thường')} c={TEAL} e="📗" t="Tháng thường" s="Tháng 9" size={44} es={120} />
            <TheTo x={550} y={190} w={400} h={430} from={st(9) + 10} a={at(9, 'trả')} c={CAM} e="↩️" t="Có trả hàng" s="Tháng 8" size={44} es={120} />
            <div style={{position: 'absolute', left: 980, top: 190, width: 820, height: 430, boxSizing: 'border-box', padding: '26px 24px', borderRadius: 32, background: '#fff', borderTop: `14px solid ${RED}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', opacity: 0.25 + 0.75 * V(f, at(9, 'xấu'))}}><H1 size={42} c={RED}>🌪 Tháng xấu (tháng 10)</H1><div style={{marginTop: 10}}><Bang w={[180, 150, 200, 80, 160]} rows={XAU} size={26} h={50} from={at(9, 'xấu')} phai={[3, 4]} noi={[[1, 1, at(9, 'tên'), CAM], [2, 1, at(9, 'tên') + 4, CAM], [3, 1, at(9, 'tên') + 8, CAM], [5, 4, at(9, 'giá'), RED], [4, 3, at(9, 'lượng'), RED]]} /></div></div>
            <Vien at={at(9, 'Mỗi')} x={960} y={756} c="#0e1628" size={50}>Sửa prompt → chạy lại cả bộ</Vien>
          </Scene>

          {/* 10 bảng điểm */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Bảng điểm <span style={{color: U.teal}}>thật</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, width: 1680, display: 'flex', gap: 24}}><div style={{width: 520}} />{['Tháng 8', 'Tháng 9', 'Tháng xấu'].map((t) => <div key={t} style={{flex: 1, textAlign: 'center'}}><H1 size={44}>{t}</H1><Nho size={28}>{t === 'Tháng 8' ? 'đáp án 6.823.000' : t === 'Tháng 9' ? 'đáp án 8.292.000' : 'đáp án 4.607.000'}</Nho></div>)}</div>
            {([['Bản 1', 'Prompt gốc', RED, [[at(10, 'sai'), false, '6.933.000'], [at(10, 'đúng'), true, '8.292.000'], [at(10, 'sai', 1), false, '4.817.000']]], ['Bản 2', '+ luật hủy, trả hàng', TEAL, [[at(10, 'cả'), true, '6.823.000'], [at(10, 'cả') + 6, true, '8.292.000'], [at(10, 'cả') + 12, true, '4.607.000']]], ['Bản 3', '+ gộp tên, liệt kê thiếu', TIM, [[at(10, 'vẫn'), true, '6.823.000'], [at(10, 'vẫn') + 6, true, '8.292.000'], [at(10, 'vẫn') + 12, true, '4.607.000']]]] as const).map(([k, s, c, o], i) => <div key={k} style={{position: 'absolute', left: 120, top: 320 + i * 166, width: 1680, display: 'flex', gap: 24, alignItems: 'center'}}><div style={{width: 520, height: 130, boxSizing: 'border-box', padding: '0 30px', borderRadius: 26, background: '#fff', borderLeft: `14px solid ${c}`, boxShadow: '0 14px 36px rgba(20,40,80,0.13)', display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: V(f, at(10, 'Bản', i))}}><H1 size={46} c={c}>{k}</H1><Nho size={32} c={U.ink}>{s}</Nho></div>{o.map(([a, ok, t], j) => <O key={j} a={a} ok={ok} t={t} />)}</div>)}
          </Scene>

          {/* 11 bản 3 cần không */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Bản 3 <span style={{color: TIM}}>có cần không?</span></H1></div>
            <Khoi x={120} y={180} w={820} h={520} at={at(11, 'hai')} c={TEAL} dx={-30}><H1 size={38} c={TEAL}>Bản 2 đã tự làm</H1><div style={{fontFamily: SERIF, fontSize: 34, lineHeight: 1.5, marginTop: 12, color: U.ink}}>“<To a={at(11, 'gộp')} c={TEAL}>Tôi gộp “lan” với “Lan”, “ Minh” với “Minh”, “Ha” với “Hà”.</To> Đơn Minh ngày 16/10 (…) <To a={at(11, 'thiếu')} c={TEAL}>thiếu đơn giá nên chưa tính vào doanh thu.</To> (…) Nếu (…) tính theo giá Hạt mix 42.000, (…) tổng là 5.153.000 đ (…)”</div></Khoi>
            <Khoi x={980} y={180} w={820} h={520} at={at(11, 'chắc')} c={TIM} dx={30}><H1 size={38} c={TIM}>Bản 3 thêm</H1><div style={{fontFamily: SERIF, fontSize: 34, lineHeight: 1.5, marginTop: 12, color: U.ink}}>“<To a={at(11, 'liệt')} c={TIM}><b>Dòng thiếu dữ liệu (không tính vào doanh thu)</b></To><D mt={10}>• 16/10/2026, Minh, Hạt mix, SL 13, thiếu đơn giá (…) nhưng <To a={at(11, 'đoán')} c={YEL} k={0.6}>tôi không tự đoán</To>.</D><D mt={10}>• 12/10/2026, Minh, Nguyên cám, thiếu số lượng, “Hủy”: (…) không ảnh hưởng kết quả.”</D></div></Khoi>
            <Vien at={at(11, 'Đổi')} x={960} y={790} c="#0e1628" size={44}>Đổi mà điểm không đổi: thêm dòng này để làm gì?</Vien>
          </Scene>

          {/* 12 đọc cách tính */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Khớp tổng rồi, <span style={{color: RED}}>đọc cả cách tính</span></H1></div>
            <Khoi x={120} y={180} w={1680} h={200} at={at(12, 'Ở')} c={CAM}><div style={{fontFamily: SERIF, fontSize: 40, lineHeight: 1.5, color: U.ink}}><b>Minh:</b> 168.000 + 495.000 + 380.000 + 126.000 + <To a={at(12, 'thừa')} c={RED}><b>126.000…</b></To> = <b>1.169.000 đ</b></div><div style={{marginTop: 10, opacity: V(f, at(12, 'thừa'))}}><Nho size={32} c={RED}>168 + 495 + 380 + 126 = 1.169 nghìn. Số 126.000 thứ hai là thừa.</Nho></div></Khoi>
            <Khoi x={120} y={420} w={1680} h={240} at={at(12, 'Claude')} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 38, lineHeight: 1.5, color: U.ink}}>“Lưu ý: (…) (4 đơn, không có dòng thứ năm). <To a={at(12, 'nói')} c={TEAL}>Dòng “126.000” thứ hai ở bảng trên là thừa, vì tổng đúng chỉ gồm 4 khoản.</To>”</div></Khoi>
            <Vien at={at(12, 'Nhưng')} x={960} y={760} c="#0e1628" size={50}>👀 Chỉ ai đọc mới thấy</Vien>
          </Scene>

          {/* 13 chấm */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Chấm điểm: <span style={{color: U.teal}}>mỗi lần đổi một thứ</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190}}><Bang w={[120, 860, 240, 220, 240]} size={38} h={96} from={st(13) + 8} rows={[['Lần', 'Thay đổi trong prompt', 'Chính xác', 'Cấu trúc', 'Giọng văn'], ['1', 'Bản gốc', '3', '4', '4'], ['2', '+ luật hủy, trả hàng, ghi cách tính', '5', '5', '4'], ['3', '+ gộp tên, liệt kê dòng thiếu', '5', '5', '4']]} noi={[[0, 2, at(13, 'chính'), BLU], [0, 3, at(13, 'cấu'), CAM], [0, 4, at(13, 'giọng'), TIM], [2, 1, at(13, 'một'), TEAL]]} /></div>
            <div style={{position: 'absolute', left: 120, top: 596}}><Nho size={26}>Điểm ví dụ, tự chấm</Nho></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', gap: 40}}><Dau a={at(13, 'Mỗi')} c={TEAL} size={50}>✓ Đổi 1 thứ</Dau><Dau a={at(13, 'Đổi', 1)} c={RED} size={50}>✗ Đổi 3 thứ cùng lúc</Dau></div>
          </Scene>

          {/* 14 gói */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Gói lại</H1></div>
            {([['📒', '1 việc cũ', 'Biết đáp án', BLU, at(14, 'việc')], ['🧪', '3 ca thử', 'Thường, lạ, xấu', CAM, at(14, 'ba')], ['📊', '1 bảng điểm', 'Mỗi lần một dòng', TIM, at(14, 'bảng')], ['🏷️', '1 phiên bản', 'bao-cao-thang-v2', TEAL, at(14, 'tên')]] as const).map(([e, t, s, c, a], i) => <TheTo key={t} x={120 + i * 427} y={210} w={400} h={400} from={st(14) + 8 + i * 3} a={a} c={c} e={e} t={t} s={s} size={46} es={120} />)}
            <div style={{position: 'absolute', left: 0, right: 0, top: 670, textAlign: 'center'}}><H1 size={46} c={U.teal} style={{opacity: V(f, at(14, 'Khớp'))}}>Khớp cả ba ca mới lưu</H1><H1 size={42} c={RED} style={{marginTop: 14, opacity: V(f, at(14, 'Sửa'))}}>Sửa mãi không khớp: chưa nên giao</H1></div>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Chọn việc tháng trước', 'Biết chắc đáp án', at(15, 'Một')], ['Giao cho Claude', 'Ghi từng chỗ lệch', at(15, 'Hai')], ['Thêm đúng một luật', 'Chạy lại trên hai bộ dữ liệu', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 2: Projects" chu={at(15, 'khỏi')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)); đáp án tính bằng chương trình. Mỗi bản chạy một lần trên mỗi tháng, bản 1 tháng 8 chạy hai lần.<br />Dữ liệu tiệm bánh là dữ liệu giả.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(4) - 6} n="1" text="Góp ý đúng chỗ" />
          <Buoc at={st(5) + 4} out={en(7) - 6} n="2" text="Thử trên việc cũ" />
          <Buoc at={st(8) + 4} out={en(9) - 6} n="3" text="Bộ thử" />
          <Buoc at={st(10) + 4} out={en(13) - 6} n="4" text="Bảng điểm" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="5" text="Gói lại" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void The; void So;
