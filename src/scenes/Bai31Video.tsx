// Nâng cao bài 9 "Claude trong Office": liệt kê trước sửa sau, ô gốc lỗi, bản sửa hợp đồng, dọn hộp thư. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, Bang, BLU, CAM, D, Dau, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, XL, YEL} from './Kho';
import voJ from '../vo31.json';
import tlJ from '../timeline31.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Lỗi chia 0', 1, 1], ['Cài', 2, 4], ['Excel', 5, 8], ['Word', 9, 11], ['Outlook', 12, 13], ['Dây an toàn', 14, 14], ['Tự làm', 15, 15]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

export type VideoProps = {mcDebug?: boolean};
export const Bai31Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lỗi chia 0 */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={9} khoa="Kỹ năng dùng Claude: nâng cao" t="Claude trong Excel, PowerPoint, Word, Outlook" />
            <div style={{position: 'absolute', left: 120, top: 210}}><Bang w={[90, 310, 210]} size={36} h={110} from={8} rows={[['', 'G', 'H'], ['14', '', '0'], ['15', '1.173.600.000', '#DIV/0!']]} noi={[[2, 2, at(1, 'lỗi'), RED], [1, 2, at(1, 'thủ'), CAM]]} /></div>
            <div style={{position: 'absolute', left: 120, top: 580, width: 610}}><Nho size={30} c={U.ink}>H15 = G15/H14</Nho><Nho size={30} c={U.ink}>H14 = COUNTA(Z1:Z5)</Nho></div>
            <Khoi x={790} y={206} w={1010} h={640} at={at(1, 'Claude')} c={TEAL} dx={30}><div style={{...T, fontSize: 38}}>“<b><To a={at(1, 'thủ')} c={CAM}>Ô gốc: H14</To></b> (trang “Dòng tiền”).<D mt={12}><b>Chuỗi lỗi:</b> H15 = G15/H14. (…) Vấn đề nằm ở mẫu số H14 = COUNTA(Z1:Z5): <To a={at(1, 'đếm')} c={RED}>COUNTA chỉ đếm ô có dữ liệu, mà Z1:Z5 trống nên kết quả bằng 0.</To></D><D mt={12}><b>Cách sửa đề xuất:</b> Có vẻ H14 định đếm số quán, nhưng lại trỏ nhầm vùng. (…)</D><D mt={12}><b><To a={at(1, 'bạn', 1)} c={TEAL}>Bạn muốn tôi áp dụng cách nào?</To></b>”</D></div></Khoi>
          </Scene>

          {/* 2 ở đâu */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 150, display: 'flex', gap: 30}}>{([['📗', 'Excel', XL, at(2, 'Excel')], ['📙', 'PowerPoint', CAM, at(2, 'PowerPoint')], ['📘', 'Word', BLU, at(2, 'Word')], ['📧', 'Outlook', TIM, at(2, 'Outlook')]] as const).map(([e, t, c, a]) => <div key={t} style={{width: 398, height: 260, borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 34, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 100, lineHeight: 1.1}}>{e}</div><H1 size={44} c={c}>{t}</H1></div>)}</div>
            <div style={{position: 'absolute', left: 420, top: 470, width: 1080, height: 260, borderRadius: 24, background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', display: 'flex', overflow: 'hidden', opacity: V(f, at(2, 'Một'))}}><div style={{flex: 1, background: '#f3f6fa', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><H1 size={42} c="#7a8594">File đang mở</H1></div><div style={{width: 340, background: CAM + '22', borderLeft: `8px solid ${CAM}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateX(${(1 - S(f, at(2, 'khung'))) * 120}px)`}}><H1 size={44} c={CAM}>Claude</H1></div></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 770, display: 'flex', justifyContent: 'center'}}><Dau a={at(2, 'Cần')} c="#0e1628" size={44}>Gói Pro trở lên</Dau></div>
          </Scene>

          {/* 3 cài */}
          <Scene from={st(3)} to={en(3)}>
            <Cua url="marketplace.microsoft.com" win={[[st(3), 0.98, 0, 0, 0, 0], [st(3) + 30, 1, 0, 0, 0, 0]]} cam={[[st(3), 1, 720, 405], [at(3, 'Claude') - 2, 1, 720, 405], [at(3, 'Get') + 8, 1.5, 520, 270]]} cur={[[st(3) + 4, 900, 600], [at(3, 'Claude') + 4, 430, 205], [at(3, 'Get') + 6, 690, 352]]} clicks={[at(3, 'Get') + 10]} spots={[]}><Anh src="bai31/01.jpg" /></Cua>
            <div style={{position: 'absolute', left: 260, top: 560, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}><Dau a={at(3, 'Trong')} c={XL} size={40}>Excel: Home → Add-ins → Claude</Dau><Dau a={at(3, 'Outlook')} c={TIM} size={40}>Outlook: tiện ích riêng</Dau><Dau a={at(3, 'Máy')} c={CAM} size={40}>Bị khóa: nhờ IT duyệt</Dau></div>
          </Scene>

          {/* 4 chạy ở đâu */}
          <Scene from={st(4)} to={en(4)}>
            {([['Chưa chạy', ['Office mua đứt', 'iPad', 'Android'], RED, [at(4, 'mua'), at(4, 'iPad'), at(4, 'Android')], 120, '✗'], ['Chạy được', ['Office trên web', 'Windows có Microsoft 365', 'Mac có Microsoft 365'], TEAL, [at(4, 'Office', 1), at(4, 'Windows'), at(4, 'Mac')], 990, '✓']] as const).map(([t, ds, c, as, x, k]) => <div key={t} style={{position: 'absolute', left: x, top: 170, width: 810, height: 520, boxSizing: 'border-box', padding: '40px 50px', borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', opacity: V(f, st(4) + 6)}}><H1 size={58} c={c}>{t}</H1>{ds.map((d, i) => <H1 key={d} size={48} style={{marginTop: 34, opacity: V(f, as[i])}}><span style={{color: c}}>{k}</span> {d}</H1>)}</div>)}
          </Scene>

          {/* 5 liệt kê trước */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Liệt kê trước, <span style={{color: U.teal}}>sửa sau</span></H1></div>
            <Khoi x={120} y={180} w={1240} h={560} at={at(5, 'Nhờ')} c={XL} dx={-30}><Hoi size={41}>(…) Cho tôi xem kết quả nếu tăng trưởng doanh thu đổi từ 10% thành 6%.<br /><To a={at(5, 'Liệt', 1)} c={BLU}>- Trước khi sửa, liệt kê những ô sẽ thay đổi và ô phụ thuộc.</To><br /><To a={at(5, 'Làm')} c={CAM}>- Làm trên trang tính mới “Kich ban 6%”, không sửa trang gốc.</To><br /><To a={at(5, 'So')} c={TEAL}>- Cuối cùng so sánh lợi nhuận giữa hai kịch bản.</To></Hoi></Khoi>
            <div style={{position: 'absolute', left: 1410, top: 200, width: 390, display: 'flex', flexDirection: 'column', gap: 26}}><The a={at(5, 'Liệt', 1)} c={BLU} t="1. Liệt kê" size={46} /><The a={at(5, 'Làm')} c={CAM} t="2. Trang mới" size={46} /><The a={at(5, 'So')} c={TEAL} t="3. So sánh" size={46} /></div>
          </Scene>

          {/* 6 bảng ô */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={50}>Ô nào đổi, <span style={{color: U.teal}}>ô nào đứng yên</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 172}}><Bang w={[420, 360, 420]} size={34} h={88} from={st(6) + 6} rows={[['Ô', 'Công thức', 'Thay đổi?'], ['B2 (Giả định)', '10% → 6%', 'Đổi trực tiếp'], ['C2 Doanh thu', 'B3*(1+B2)', 'Đổi'], ['C3 Giá vốn', 'C2*B4', 'Đổi'], ['C4 Chi phí', 'B5', 'Không đổi'], ['C5 Lợi nhuận', 'C2-C3-C4', 'Đổi'], ['C6 Lợi nhuận/quán', 'C5/B6', 'Đổi']]} noi={[[1, 2, at(6, 'đầu'), RED], [2, 2, at(6, 'bốn'), CAM], [3, 2, at(6, 'bốn') + 4, CAM], [5, 2, at(6, 'bốn') + 8, CAM], [6, 2, at(6, 'bốn') + 12, CAM], [4, 2, at(6, 'đứng'), TEAL]]} /></div>
            <div style={{position: 'absolute', left: 1390, top: 220, width: 410, textAlign: 'center'}}><div style={{opacity: V(f, at(6, 'đầu'))}}><H1 size={84} c={RED}>1</H1><H1 size={36}>ô đầu vào</H1></div><div style={{marginTop: 24, opacity: V(f, at(6, 'bốn'))}}><H1 size={84} c={CAM}>4</H1><H1 size={36}>ô chạy theo</H1></div><div style={{marginTop: 24, opacity: V(f, at(6, 'đứng'))}}><H1 size={84} c={TEAL}>1</H1><H1 size={36}>ô đứng yên</H1></div></div>
            <Vien at={at(6, 'Đọc')} x={720} y={836} c="#0e1628" size={40}>Đọc 10 giây, biết chỗ phải soát</Vien>
          </Scene>

          {/* 7 con số */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 96, width: 1680, display: 'flex', gap: 60}}>{([['Doanh thu', '−3,6%', '5.280 → 5.088 triệu', BLU, at(7, 'Doanh')], ['Lợi nhuận', '−10,1%', '1.173,6 → 1.054,6 triệu', RED, at(7, 'lợi')]] as const).map(([t, n, s, c, a]) => <div key={t} style={{width: 810, height: 430, boxSizing: 'border-box', borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 44, opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={52}>{t}</H1><H1 size={130} c={c}>{n}</H1><Nho size={38} c={U.ink}>{s}</Nho></div>)}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 590, display: 'flex', justifyContent: 'center'}}><Dau a={at(7, 'Vì')} c={CAM} size={46}>Chi phí cố định 2.100 triệu: không giảm theo</Dau></div>
            <Vien at={at(7, 'Một')} x={960} y={770} c="#0e1628" size={48}>Thấy được rủi ro thật</Vien>
          </Scene>

          {/* 8 chỉ báo */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={56}>Việc không nhờ: <span style={{color: U.teal}}>chỉ báo</span></H1></div>
            <Khoi x={220} y={250} w={1480} h={330} at={st(8) + 8} c={CAM}><div style={{...T, fontSize: 38}}>“<b>Lỗi có sẵn ở trang “Dòng tiền”</b><D mt={14}>H15 báo #DIV/0! vì H14 = COUNTA(Z1:Z5) đếm vùng trống nên ra 0. <To a={at(8, 'lỗi')} c={RED}>Lỗi này có từ trước và không do đổi kịch bản</To>, <To a={at(8, 'không')} c={TEAL}>nên tôi không tự sửa.</To> (…)”</D></div></Khoi>
            <Vien at={at(8, 'Đúng')} x={960} y={710} c={U.teal} size={52}>✓ Đúng thế</Vien>
          </Scene>

          {/* 9 word */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 70, width: 1680}}><Hoi size={31}>Đây là hợp đồng khung mua bao bì, <To a={at(9, 'bạn')} c={BLU}>tôi là Bên Mua</To>. (…) Tóm tắt mọi thay đổi, <To a={at(9, 'xếp')} c={CAM}>xếp 3 mức: cần phản đối, cần trao đổi, chấp nhận được</To>. (…) Chỉ tóm tắt, chưa sửa gì.</Hoi></div>
            <div style={{position: 'absolute', left: 120, top: 220, width: 1680, display: 'flex', gap: 24}}>{([['🔴 Cần phản đối', RED, at(9, 'phạt'), ['Điều 5: phạt 0,5%/ngày, tối đa 8% → 0,1%/ngày, tối đa 3%', 'Điều 7: không được đòi thiệt hại gián tiếp']], ['🟡 Cần trao đổi', CAM, at(9, 'Nó') + 10, ['Điều 11: 12 tháng → 24 tháng, tự gia hạn nếu không báo trước 90 ngày']], ['🟢 Chấp nhận được', TEAL, at(9, 'Nó') + 18, ['Điều 3: thanh toán 30 → 60 ngày', 'Điều 9: đổi email liên hệ']]] as const).map(([t, c, a, ds]) => <div key={t} style={{width: 544, height: 540, boxSizing: 'border-box', padding: '30px 32px', borderRadius: 30, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 20px 52px rgba(20,40,80,0.15)', opacity: V(f, a)}}><H1 size={42} c={c}>{t}</H1>{ds.map((d, i) => <div key={d} style={{...T, fontSize: 38, marginTop: 24, opacity: c === RED ? V(f, i ? at(9, 'Cấm') : at(9, 'phạt')) : 1}}>{d}</div>)}</div>)}</div>
          </Scene>

          {/* 10 không nói bên nào */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 80, width: 1680}}><Hoi size={38}>Tóm tắt hợp đồng này.</Hoi></div>
            <Khoi x={120} y={190} w={1680} h={250} at={at(10, 'Nó')} c={CAM}><div style={{...T, fontSize: 38}}>“(…) Điều 3 có lợi cho bên trả tiền nhưng bất lợi cho bên nhận tiền, nên đánh giá còn tùy bạn đứng ở vị trí nào.<D mt={12}><b><To a={at(10, 'bạn')} c={RED}>Bạn là Bên Mua hay Bên Bán?</To></b> (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 320, top: 500, display: 'flex', gap: 80, alignItems: 'center'}}><div style={{width: 600, height: 220, borderRadius: 34, background: TEAL + '18', border: `5px solid ${TEAL}`, textAlign: 'center', paddingTop: 46, boxSizing: 'border-box', opacity: V(f, at(10, 'lợi'))}}><H1 size={50} c={TEAL}>Bên Mua: lợi</H1><H1 size={40}>Trả chậm 60 ngày</H1></div><div style={{width: 600, height: 220, borderRadius: 34, background: RED + '14', border: `5px solid ${RED}`, textAlign: 'center', paddingTop: 46, boxSizing: 'border-box', opacity: V(f, at(10, 'hại'))}}><H1 size={50} c={RED}>Bên Bán: hại</H1><H1 size={40}>Nhận tiền chậm</H1></div></div>
          </Scene>

          {/* 11 so toàn văn */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={56}>Lời dặn <span style={{color: CAM}}>đắt giá</span></H1></div>
            <Khoi x={220} y={220} w={1480} h={270} at={at(11, 'bản')} c={CAM}><div style={{...T, fontSize: 38}}>“Bản theo dõi thay đổi <To a={at(11, 'chỉ')} c={RED}>chỉ hiển thị những gì Bên Bán đã đánh dấu</To>. Nên <To a={at(11, 'so')} c={TEAL}>chạy so sánh toàn văn (compare)</To> giữa bản gốc và bản mới để chắc không có thay đổi nào bị bỏ sót (…)”</div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 50, alignItems: 'center', opacity: V(f, at(11, 'so'))}}><div style={{fontSize: 130}}>📄</div><H1 size={80} c={TEAL}>⇄</H1><div style={{fontSize: 130}}>📄</div><H1 size={50}>Word: Review → Compare</H1></div>
          </Scene>

          {/* 12 outlook */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 74}}><H1 size={48}>Outlook: <span style={{color: TIM}}>thư nào hôm nay?</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 166, width: 1020, display: 'flex', flexDirection: 'column', gap: 14}}>{([['Chị Vân: hẹn gặp 2h chiều mai được không?', 'Hôm nay', TEAL], ['Bản tin quảng cáo phần mềm', 'Bỏ qua', '#9aa5b1'], ['Kế toán: duyệt phiếu chi trước 11h trưa nay', 'Gấp nhất', RED], ['Khách Minh: giao thiếu 2 ổ', 'Hôm nay', TEAL], ['Nhân sự: góp ý lịch Tết trước 10/12', 'Chưa cần', BLU], ['“Hóa đơn quá hạn, bấm link…”', 'Lừa đảo', RED]] as const).map(([t, k, c], i) => { const a = i === 5 ? at(12, 'gạt') : at(12, 'chọn', 1) + i * 5; return <div key={t} style={{height: 92, display: 'flex', alignItems: 'center', borderRadius: 20, background: '#fff', boxShadow: '0 12px 30px rgba(20,40,80,0.12)', padding: '0 26px', opacity: V(f, at(12, 'Sáu') - 10 + i * 3)}}><div style={{...T, flex: 1, fontSize: 32}}>{t}</div><div style={{padding: '6px 20px', borderRadius: 999, background: c, opacity: V(f, a)}}><H1 size={28} c="#fff">{k}</H1></div></div>; })}</div>
            <Khoi x={1180} y={166} w={620} h={620} at={at(12, 'soạn')} c={TIM} dx={30}><H1 size={34} c={TIM}>Nháp trả lời (chưa gửi)</H1><div style={{...T, fontSize: 33, marginTop: 14}}>“Chào chị Vân,<br />Dạ 2h chiều mai (thứ Năm, 26/11) <To a={at(12, 'nhận')} c={CAM}>em sắp xếp được ạ. Hẹn gặp chị lúc đó.</To><br />Em cảm ơn chị.”<D mt={26}>“<To a={at(12, 'tôi')} c={RED}>Tôi chưa kiểm tra lịch của bạn</To>, nên hãy xem lại xem chiều mai bạn có rảnh không trước khi gửi.”</D></div></Khoi>
          </Scene>

          {/* 13 người bấm gửi */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 170, display: 'flex', gap: 60}}>{([['🕑', 'Nháp đã nhận lời', '2h chiều mai', CAM, at(13, 'nhận')], ['📅', 'Chưa ai xem lịch', 'Có rảnh không?', RED, at(13, 'chưa')]] as const).map(([e, t, s, c, a]) => <div key={t} style={{width: 810, height: 380, boxSizing: 'border-box', borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 44, opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 120, lineHeight: 1.1}}>{e}</div><H1 size={54} c={c}>{t}</H1><H1 size={42}>{s}</H1></div>)}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 620, display: 'flex', justifyContent: 'center', gap: 50}}><Dau a={at(13, 'Claude')} c={TEAL} size={48}>Claude không tự gửi</Dau><Dau a={at(13, 'Người')} c="#0e1628" size={48}>📤 Người bấm Send là bạn</Dau></div>
          </Scene>

          {/* 14 ba dây */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Ba <span style={{color: U.teal}}>dây an toàn</span></H1></div>
            <TheTo x={120} y={230} w={540} h={440} from={st(14) + 6} a={at(14, 'File')} c={BLU} e="📑" t="Làm trên bản sao" s="File quan trọng" size={46} es={130} />
            <TheTo x={690} y={230} w={540} h={440} from={st(14) + 10} a={at(14, 'Đổi')} c={CAM} e="📝" t="Liệt kê trước" s="Ô nào sẽ đổi" size={46} es={130} />
            <TheTo x={1260} y={230} w={540} h={440} from={st(14) + 14} a={at(14, 'Gửi')} c={TEAL} e="🖍️" t="Tracked changes" s="Và có người đọc lại" size={46} es={130} />
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Đổi một giả định', 'Trên trang tính mới', at(15, 'Một')], ['Lần một ô lỗi', 'Tìm ô gốc', at(15, 'Hai')], ['Dán một bản sửa', 'Nhờ xếp ba mức', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 10: Claude in Chrome" chu={at(15, 'Chrome')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)), chạy một lần: nội dung file được dán vào trò chuyện, không chạy trong Office.<br />Số liệu, hợp đồng, email là dữ liệu giả; phần hợp đồng không phải tư vấn pháp lý.</>} />
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="1" text="Cài" />
          <Buoc at={st(5) + 4} out={en(6) - 6} n="2" text="Excel" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="3" text="Excel" />
          <Buoc at={st(11) + 4} out={en(11) - 6} n="4" text="Word" />
          <Buoc at={st(12) + 4} out={en(13) - 6} n="5" text="Outlook" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="6" text="Dây an toàn" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void YEL;
