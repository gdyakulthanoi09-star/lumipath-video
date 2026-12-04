// Video bài 18 "Dự án thực tế": báo cáo chi phí tháng 9, sáu bước, kiểm số và kiểm nghĩa, lưu prompt. Kết quả chạy thật.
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
import {Hoi, Khoi, S, So, To, V} from './Khung';
import {Bang, BLU, CAM, D, Dau, Gach, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo18.json';
import tlJ from '../timeline18.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);

const HM = [['Hạng mục', 'Số khoản', 'Số tiền (đ)', 'Tỷ trọng'], ['Phần mềm', '1', '4.800.000', '21,6%'], ['Điện nước', '2', '4.230.000', '19,0%'], ['Tiếp khách', '5', '4.121.000', '18,5%'], ['Văn phòng phẩm', '6', '3.010.000', '13,5%'], ['Vệ sinh', '4', '2.400.000', '10,8%'], ['Sửa chữa', '3', '1.470.000', '6,6%'], ['Đi lại', '6', '922.000', '4,1%'], ['Internet', '1', '550.000', '2,5%'], ['Chưa có hạng mục', '1', '500.000', '2,3%'], ['Điện thoại', '1', '220.000', '1,0%'], ['Tổng', '30', '22.223.000', '']];
const DL = [['Ngày', 'Hạng mục', 'Nội dung', 'Số tiền', 'Người chi'], ['02/09/2026', 'Điện nước', 'Tiền điện tháng 8', '3.820.000', 'Hùng'], ['02/09/2026', 'Điện nước', 'Tiền nước tháng 8', '410.000', 'Hùng'], ['(…)', '', '', '', ''], ['15/09/2026', 'Phần mềm', 'Gia hạn phần mềm kế toán năm', '4.800.000', 'Hùng'], ['16/09/2026', '', 'Mua quà sinh nhật nhân viên', '500.000', 'Lan'], ['(…)', '', '', '', ''], ['23/09/2026', 'Đi lại', 'Grab đi gặp khách Quận 1', '128.000', 'Tuấn'], ['23/09/2026', 'Đi lại', 'Grab đi gặp khách Quận 1', '128.000', 'Tuấn']];
const BUOC6: [string, string, string, string][] = [['🔒', 'Dữ liệu an toàn', BLU, 'Dữ'], ['✏️', 'Viết yêu cầu', TIM, 'Viết'], ['📎', 'Đính kèm file', CAM, 'Đính'], ['🔎', 'Kiểm tra', RED, 'Kiểm'], ['💾', 'Lưu quy trình', TEAL, 'Lưu'], ['⏱', 'Đo thời gian', '#7a8594', 'Đo']];
const CHAM: [string, string, number?][] = [['Dữ liệu đã lọc', 'dữ'], ['Yêu cầu đủ bối cảnh, nhiệm vụ, quy tắc', 'yêu'], ['Tự kiểm ít nhất 2 con số', 'hai'], ['Tìm và sửa ít nhất 1 chỗ sai', 'tìm'], ['Gửi được ngay', 'gửi'], ['Prompt cuối đã lưu', 'lưu'], ['Có giờ trước và sau', 'trước']];
const CHAP = [['Khớp mà sai?', 1, 1], ['Chọn việc', 2, 3], ['Dữ liệu, yêu cầu', 4, 6], ['Claude hỏi', 7, 8], ['Kiểm tra', 9, 10], ['Góp ý, lưu', 11, 13], ['Đo, tự chấm', 14, 14], ['Tự làm', 15, 15]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai18Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const dat = CHAM.filter((c) => f >= at(14, c[1])).length;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 báo cáo */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={18} t="Dự án: làm trọn một việc văn phòng" />
            <div style={{position: 'absolute', left: 120, top: 210, opacity: V(f, 8)}}><Bang w={[330, 180, 250, 180]} rows={HM} size={30} h={51} from={10} phai={[1, 2, 3]} noi={[[11, 2, at(1, 'Tổng'), TEAL], [2, 0, at(1, 'ba', 1) + 2, RED], [7, 0, at(1, 'ba', 1) + 10, RED], [9, 3, at(1, 'ba', 1) + 18, RED]]} /></div>
            <div style={{position: 'absolute', left: 1130, top: 240, width: 670, textAlign: 'center'}}><Nho size={36} c={U.ink}>Tổng chi tháng 9</Nho><H1 size={88} c={TEAL} style={{opacity: V(f, at(1, 'Tổng')), whiteSpace: 'nowrap'}}>22.223.000đ</H1><div style={{marginTop: 14}}><Dau a={at(1, 'khớp')} c={TEAL} size={38}>✓ Khớp từng đồng</Dau></div><div style={{marginTop: 44, opacity: V(f, at(1, 'Gửi')) * (1 - 0.75 * V(f, at(1, 'Khoan')))}}><H1 size={52}>Gửi sếp? 📨</H1></div><div style={{marginTop: 30, opacity: V(f, at(1, 'ba', 1))}}><H1 size={64} c={RED}>3 chỗ phải xem lại</H1></div></div>
          </Scene>

          {/* 2 chọn việc */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Chọn việc <span style={{color: U.teal}}>trước</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, width: 780, display: 'flex', flexDirection: 'column', gap: 24}}><The a={at(2, 'Lặp')} c={BLU} n="🔁" t="Lặp lại mỗi tuần, mỗi tháng" size={42} /><The a={at(2, 'Mất')} c={CAM} n="⏱" t="Mất từ 30 phút" size={42} /><The a={at(2, 'Có')} c={TIM} n="👀" t="Có người khác đọc" size={42} /><The a={at(2, 'không')} c={RED} n="🔒" t="Không cần thông tin mật" size={42} /></div>
            <div style={{position: 'absolute', left: 980, top: 180, width: 820, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26}}>{([['🧮', 'Kế toán', 'Báo cáo chi phí', BLU, at(2, 'Kế')], ['👥', 'Nhân sự', 'Bản tin nội bộ', TIM, at(2, 'Nhân')], ['🛍️', 'Bán hàng', '10 câu trả lời mẫu', CAM, at(2, 'Bán')], ['📣', 'Marketing', 'Lịch đăng bài', TEAL, at(2, 'Marketing')]] as const).map(([e, t, s, c, a]) => <div key={t} style={{height: 280, borderRadius: 30, background: '#fff', borderTop: `12px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.14)', textAlign: 'center', padding: '18px 10px', boxSizing: 'border-box', opacity: 0.18 + 0.82 * V(f, a)}}><div style={{fontSize: 90, lineHeight: 1.25}}>{e}</div><H1 size={44} c={c}>{t}</H1><Nho size={32} c={U.ink}>{s}</Nho></div>)}</div>
          </Scene>

          {/* 3 sáu bước */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={60}>Sáu bước</H1></div>
            <div style={{position: 'absolute', left: 250, top: 424, width: 1420, height: 14, borderRadius: 7, background: '#dfe5ec'}}><div style={{height: 14, borderRadius: 7, background: TEAL, width: `${interpolate(f, [at(3, 'Dữ'), at(3, 'Đo')], [0, 100], cl)}%`}} /></div>
            {BUOC6.map(([e, t, c, w], i) => { const a = at(3, w); return <div key={t} style={{position: 'absolute', left: 110 + i * 284, top: 300, width: 280, textAlign: 'center', opacity: 0.25 + 0.75 * V(f, a)}}><div style={{width: 250, height: 250, margin: '0 auto', borderRadius: 125, background: '#fff', border: `10px solid ${f >= a ? c : '#dfe5ec'}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 108, boxShadow: '0 18px 46px rgba(20,40,80,0.14)'}}>{e}</div><div style={{marginTop: 18}}><H1 size={30} c={c} style={{whiteSpace: 'nowrap'}}>{i + 1}. {t}</H1></div></div>; })}
            <Vien at={at(3, 'Dừng')} x={960} y={776} c={RED} size={46}>Dừng ở bước 3: mới đi nửa đường</Vien>
          </Scene>

          {/* 4 dữ liệu */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 82, display: 'flex', alignItems: 'center', gap: 22}}><H1 size={50}>Bước 1: <span style={{color: BLU}}>dữ liệu</span></H1><Dau a={at(4, 'Ba')} c={BLU} size={32}>30 dòng, dữ liệu mẫu</Dau><Dau a={at(4, 'không')} c={TEAL} size={32}>Không số tài khoản, không tin khách</Dau></div>
            <div style={{position: 'absolute', left: 120, top: 186}}><Bang w={[260, 260, 620, 280, 260]} rows={DL} size={36} h={68} from={st(4) + 8} phai={[3]} noi={[[7, -1, at(4, 'Chuyến'), RED], [8, -1, at(4, 'Chuyến') + 8, RED], [5, 1, at(4, 'Dòng', 1), CAM]]} /></div>
            <Vien at={at(4, 'Nhìn')} out={at(4, 'Chuyến') - 4} x={960} y={860} c="#0e1628" size={40}>🔎 Hai lỗi cài sẵn ở đâu?</Vien>
            <div style={{position: 'absolute', left: 0, right: 0, top: 822, display: 'flex', justifyContent: 'center', gap: 26}}><Dau a={at(4, 'Chuyến')} c={RED} size={36}>Grab nhập hai lần</Dau><Dau a={at(4, 'Dòng', 1)} c={CAM} size={36}>Trống hạng mục</Dau></div>
          </Scene>

          {/* 5 khung */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Bước 2: <span style={{color: TIM}}>khung yêu cầu</span></H1></div>
            <Khoi x={120} y={176} w={1680} h={660} at={st(5) + 6} c={TIM}><div style={{fontFamily: FONT, fontSize: 35, fontWeight: 500, lineHeight: 1.5, color: U.ink}}><b><To a={at(5, 'Bối')} c={BLU}>Bối cảnh:</To></b> Tôi là nhân viên hành chính ở một công ty thương mại 25 người. Báo cáo này gửi cho trưởng phòng, anh ấy cần biết tháng 9 chi bao nhiêu, khoản nào bất thường.<D mt={10}><b><To a={at(5, 'Nhiệm')} c={TIM}>Nhiệm vụ:</To></b> Từ file đính kèm, hãy lập báo cáo chi phí văn phòng tháng 9.</D><D mt={10}><b><To a={at(5, 'Đầu')} c={CAM}>Đầu ra:</To></b> 1. Tóm tắt 3 dòng; 2. Bảng theo hạng mục; 3. Ba khoản lớn nhất; 4. Các điểm cần kiểm tra lại. Dưới 1 trang, giọng trung tính.</D><D mt={10}><b><To a={at(5, 'Quy')} c={RED}>Quy tắc:</To></b> <To a={at(5, 'chỉ')} c={RED}>chỉ dùng thông tin trong dữ liệu</To>; <To a={at(5, 'số')} c={RED}>mọi con số ghi cách tính</To>; <To a={at(5, 'thiếu')} c={RED}>chỗ thiếu ghi [THIẾU DỮ LIỆU], không ước đoán</To>.</D><D mt={10}><To a={at(5, 'hỏi')} c={TEAL} k={0.45}><b>Trước khi làm, hỏi tôi nếu có điểm nào chưa rõ ảnh hưởng tới kết quả.</b></To></D></div></Khoi>
          </Scene>

          {/* 6 gõ trơn */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Nói thật: gõ trơn <span style={{color: CAM}}>vẫn được</span></H1></div>
            <Khoi x={120} y={176} w={1060} h={650} at={st(6) + 6} c={CAM}><Hoi size={36}>Làm báo cáo chi phí tháng 9 từ bảng này.</Hoi><div style={{fontFamily: SERIF, fontSize: 34, lineHeight: 1.48, marginTop: 20, color: U.ink, opacity: V(f, at(6, 'Claude'))}}>“<To a={at(6, 'tổng')} c={TEAL}><b>Tổng chi: 22.223.000 đồng</b></To> (30 khoản chi) (…)<D mt={12}>Tiền điện nước 4.230.000 là của tháng 8 nhưng chi trong tháng 9. <To a={at(6, 'tự')} c={RED}>Báo cáo này tính theo thời điểm chi.</To> (…)</D><D mt={12}><b><To a={at(6, 'trùng')} c={TEAL}>Dòng trùng:</To></b> ngày 23/09 có hai dòng giống hệt nhau (…) <To a={at(6, 'tự')} c={RED}>Tôi vẫn tính cả hai.</To> (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1230, top: 190, width: 570, display: 'flex', flexDirection: 'column', gap: 30}}><The a={at(6, 'tổng')} c={TEAL} n="✓" t="Tổng đúng" size={42} /><The a={at(6, 'trùng')} c={TEAL} n="✓" t="Bắt được dòng trùng" size={42} /><The a={at(6, 'tự')} c={RED} n="!" t="Tự chọn hộ bạn" s="Rồi mới nói" size={42} ss={34} /><div style={{marginTop: 24, textAlign: 'center', opacity: V(f, at(6, 'Để', 1))}}><Nho size={34}>Khung để</Nho><H1 size={52} c={U.teal}>nó hỏi bạn trước</H1></div></div>
          </Scene>

          {/* 7 năm câu hỏi */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 80, display: 'flex', alignItems: 'center', gap: 22}}><H1 size={50}>Claude hỏi <span style={{color: U.teal}}>năm câu</span></H1><Dau a={at(7, 'mặc')} c={TIM} size={34}>Câu nào cũng kèm mặc định</Dau></div>
            <div style={{position: 'absolute', left: 120, top: 172, width: 1680, display: 'flex', flexDirection: 'column', gap: 14}}>{([['1. Dòng trùng ngày 23/09', 'Hai chuyến thật, hay nhập trùng?', 'giữ cả hai, ghi vào mục cần kiểm tra', BLU, at(7, 'Grab')], ['2. Dòng 16/09 không có hạng mục', 'Muốn xếp vào hạng mục nào?', 'nhóm riêng, chưa phân loại', CAM, at(7, 'Quà')], ['3. Điện, nước ghi “tháng 8”, chi 02/09', 'Tính theo ngày chi, hay loại ra?', 'tính theo ngày chi, ghi chú kỳ tháng 8', RED, at(7, 'Điện')], ['4. Phần mềm 4.800.000đ trả cả năm', 'Tính đủ vào tháng 9, hay tách riêng?', 'tính đủ, thêm dòng không gồm phần mềm', TIM, at(7, 'năm')], ['5. Căn cứ “bất thường”', 'Có số tháng 8 hoặc định mức không?', 'so trong file, thiếu thì ghi thiếu', '#7a8594', at(7, 'năm')]] as const).map(([t, q, m, c, a], i) => <div key={t} style={{height: 118, boxSizing: 'border-box', padding: '0 30px', borderRadius: 24, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: (i < 3 && f >= a && f < a + 60) ? `0 0 34px ${c}88` : '0 12px 32px rgba(20,40,80,0.12)', display: 'flex', alignItems: 'center', gap: 24, opacity: V(f, at(7, 'năm') + i * 4) * (i < 3 ? 0.4 + 0.6 * V(f, a) : 0.75)}}><div style={{width: 1000}}><H1 size={33} c={c} style={{whiteSpace: 'nowrap'}}>{t}</H1><div style={{fontFamily: SERIF, fontSize: 31, color: U.ink}}>{q}</div></div><div style={{flex: 1, fontFamily: FONT, fontSize: 26, color: '#51606f', opacity: V(f, at(7, 'mặc'))}}><b>Mặc định:</b> {m}</div></div>)}</div>
            <Vien at={at(7, 'ai')} x={960} y={868} c={RED} size={38}>Câu 3: không ai cài, Claude tự thấy</Vien>
          </Scene>

          {/* 8 bốn phần */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 80, display: 'flex', gap: 22, alignItems: 'center'}}><H1 size={50}>Báo cáo <span style={{color: U.teal}}>bốn phần</span></H1><Dau a={at(8, 'mặc')} c={TIM} size={32}>2 câu theo mặc định, có nói rõ</Dau></div>
            {([['1. Tóm tắt 3 dòng', <>Tổng chi <b>22.223.000đ</b>. Không tính phần mềm cả năm: <b>17.423.000đ</b> (…)</>, BLU, at(8, 'Tóm')], ['2. Bảng theo hạng mục', <>10 hạng mục, 30 khoản, có cột cách tính</>, CAM, at(8, 'Bảng')], ['3. Ba khoản lớn nhất', <>Phần mềm 4.800.000 · Tiền điện 3.820.000 · Ăn tối đối tác 2.350.000 (49,4%)</>, TIM, at(8, 'Ba', 1)]] as const).map(([t, s, c, a], i) => <Khoi key={t} x={120} y={176 + i * 216} w={760} h={194} at={a} c={c} dx={-30}><H1 size={38} c={c}>{t}</H1><div style={{fontFamily: SERIF, fontSize: 31, lineHeight: 1.4, marginTop: 8, color: U.ink}}>{s}</div></Khoi>)}
            <Khoi x={930} y={176} w={870} h={626} at={at(8, 'các')} c={RED} dx={30}><H1 size={40} c={RED}>4. Các điểm cần kiểm tra lại</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.46, marginTop: 12, color: U.ink}}>1. <b>Grab Quận 1 ngày 23/09</b> (…) Nếu là nhập trùng, tổng chi giảm còn 22.095.000 đ (…)<D mt={10}>2. <b>Dòng 16/09</b> (quà sinh nhật, 500.000 đ) chưa có hạng mục (…)</D><D mt={10}>3. <b>Điện nước 4.230.000 đ là kỳ tháng 8</b> nhưng chi ngày 02/09 (…) Tiền điện nước kỳ tháng 9 không có trong dữ liệu. (…)</D><D mt={10}>(…) 6. <b>So sánh với tháng 8 hoặc ngân sách:</b> [THIẾU DỮ LIỆU].</D></div></Khoi>
            <Vien at={at(8, 'đáng')} x={1365} y={858} c={RED} size={38}>Phần đáng giá nhất</Vien>
          </Scene>

          {/* 9 nghĩa lệch */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={54}>Sếp tưởng: tháng 9 tốn <span style={{color: RED}}>4.230.000đ</span> điện nước</H1></div>
            <div style={{position: 'absolute', left: 260, top: 230, width: 620, height: 420, boxSizing: 'border-box', padding: '34px 40px', borderRadius: 30, background: '#fff', border: `7px solid ${CAM}`, boxShadow: '0 20px 50px rgba(20,40,80,0.16)', textAlign: 'center', opacity: 0.16 + 0.84 * V(f, at(9, 'Thật'))}}><div style={{fontSize: 110}}>🧾</div><H1 size={52} c={CAM}>Hóa đơn tháng 8</H1><H1 size={60} style={{marginTop: 16}}>4.230.000đ</H1><Nho size={34} c={U.ink}>trả ngày 02/09</Nho></div>
            <div style={{position: 'absolute', left: 1040, top: 230, width: 620, height: 420, boxSizing: 'border-box', padding: '34px 40px', borderRadius: 30, border: '7px dashed #9aa5b1', background: '#ffffff99', textAlign: 'center', opacity: V(f, at(9, 'Còn'))}}><div style={{fontSize: 110, filter: 'grayscale(1)', opacity: 0.5}}>🧾</div><H1 size={52} c="#7a8594">Hóa đơn tháng 9</H1><H1 size={46} c={RED} style={{marginTop: 16, whiteSpace: 'nowrap'}}>không có trong file</H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', gap: 34}}><Dau a={at(9, 'Tổng')} c={TEAL} size={52}>✓ Tổng thì khớp</Dau><Dau a={at(9, 'Nghĩa')} c={RED} size={52}>✗ Nghĩa thì lệch</Dau></div>
          </Scene>

          {/* 10 tự kiểm */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Bước 4: <span style={{color: RED}}>tự tay kiểm</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180}}><Bang w={[330, 250, 180]} rows={HM.map((r) => [r[0], r[2], r[3]])} size={31} h={52} from={st(10) + 4} phai={[1, 2]} noi={[[11, 1, at(10, 'Cộng'), TEAL], [9, -1, at(10, 'Lấy'), YEL], [9, 2, at(10, 'Bảng'), RED]]} /></div>
            <div style={{position: 'absolute', left: 980, top: 190, width: 760, height: 560, boxSizing: 'border-box', borderRadius: 36, background: '#0e1628', padding: 40, boxShadow: '0 26px 64px rgba(20,40,80,0.3)', opacity: V(f, at(10, 'Giờ'))}}><div style={{textAlign: 'right', fontFamily: FONT, fontSize: 46, color: '#9fb0c3', opacity: V(f, at(10, 'Năm'))}}>500.000 ÷ 22.223.000</div><div style={{textAlign: 'right', fontFamily: FONT, fontSize: 92, whiteSpace: 'nowrap', fontWeight: 700, color: '#fff', opacity: V(f, at(10, 'được'))}}>= 2,2499…%</div><div style={{marginTop: 40, display: 'flex', justifyContent: 'space-between'}}><div style={{textAlign: 'center', width: 320, opacity: V(f, at(10, 'được'))}}><Nho size={32} c="#9fb0c3">Làm tròn đúng</Nho><H1 size={84} c="#4fd1bd">2,2%</H1></div><div style={{textAlign: 'center', width: 320, opacity: V(f, at(10, 'Bảng'))}}><Nho size={32} c="#9fb0c3">Bảng ghi</Nho><H1 size={84} c="#ff8a8d"><Gach a={at(10, 'Lệch')} mo={0}>2,3%</Gach></H1></div></div></div>
            <div style={{position: 'absolute', left: 1030, top: 140, opacity: V(f, at(10, 'khớp'))}}><Dau a={at(10, 'khớp')} c={TEAL} size={34}>✓ Tổng: khớp</Dau></div>
            <Vien at={at(10, 'ký')} x={960} y={846} c="#0e1628" size={44}>Lệch chút xíu, nhưng người ký tên là bạn</Vien>
          </Scene>

          {/* 11 góp ý */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 78, display: 'flex', gap: 24, alignItems: 'center'}}><H1 size={50}>Góp ý:</H1><Dau a={at(11, 'vị')} c={BLU} size={38}>Vị trí</Dau><Dau a={at(11, 'vấn')} c={RED} size={38}>Vấn đề</Dau><Dau a={at(11, 'cách')} c={TEAL} size={38}>Cách sửa</Dau></div>
            <Khoi x={120} y={172} w={1680} h={280} at={at(11, 'Mục') - 8} c={TIM}><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 500, lineHeight: 1.5, color: U.ink}}>1. <To a={at(11, 'Mục')} c={BLU}>Mục 1, dòng 3:</To> <To a={at(11, 'nêu')} c={TEAL}>nêu 2 điểm quan trọng nhất kèm số tiền</To> (Grab có thể trùng 128.000đ; điện nước 4.230.000đ là hóa đơn tháng 8).<br />2. <To a={at(11, 'Mục', 1)} c={BLU}>Mục 2:</To> <To a={at(11, 'bảng')} c={RED}>bảng quá rộng.</To> <To a={at(11, 'bỏ')} c={TEAL}>Bỏ cột Cách tính, chuyển xuống ghi chú dưới bảng.</To> <To a={at(11, 'giữ')} c={YEL} k={0.5}>Giữ nguyên các phần còn lại.</To></div></Khoi>
            <Khoi x={120} y={480} w={820} h={370} at={at(11, 'Bản')} c="#7a8594" dx={-30}><H1 size={34} c="#7a8594">Trước</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.46, marginTop: 10, color: U.ink}}>Dòng 3: “Cần kiểm tra: dòng Grab nhập hai lần, khoản 500.000 đ chưa có hạng mục, điện nước kỳ tháng 8 chi trong tháng 9. (…)”<D mt={10}>Bảng 5 cột, có <b>Cách tính</b></D></div></Khoi>
            <Khoi x={980} y={480} w={820} h={370} at={at(11, 'Bản') + 8} c={TEAL} dx={30}><H1 size={34} c={TEAL}>Sau</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.46, marginTop: 10, color: U.ink}}>Dòng 3: “Hai điểm cần kiểm tra quan trọng nhất: dòng Grab ngày 23/09 có thể trùng (<To a={at(11, 'từng')} c={TEAL}>128.000 đ</To>); khoản điện nước <To a={at(11, 'từng')} c={TEAL}>4.230.000 đ</To> là hóa đơn tháng 8, chi trong tháng 9.”<D mt={10}>Bảng 4 cột, <b>Cách tính</b> xuống ghi chú ✓</D></div></Khoi>
          </Scene>

          {/* 12 lưu */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 80, display: 'flex', gap: 26, alignItems: 'center'}}><H1 size={50}>Bước 5: <span style={{color: TEAL}}>lưu</span></H1><H1 size={42} c="#9aa5b1" style={{opacity: V(f, at(12, 'Đừng'))}}><Gach a={at(12, 'báo')} mo={0.2}>báo cáo</Gach></H1><Dau a={at(12, 'prompt')} c={TEAL} size={40}>prompt đã gộp góp ý</Dau></div>
            <Khoi x={120} y={176} w={1080} h={650} at={at(12, 'Nhờ')} c={TEAL}><div style={{fontFamily: FONT, fontSize: 31, fontWeight: 500, lineHeight: 1.5, color: U.ink}}>Bối cảnh: Tôi là nhân viên hành chính ở <To a={at(12, 'ngoặc')} c={YEL} k={0.6}>[loại công ty và số nhân viên]</To>. Báo cáo này gửi cho <To a={at(12, 'ngoặc')} c={YEL} k={0.6}>[người nhận]</To>, người cần biết tháng <To a={at(12, 'ngoặc')} c={YEL} k={0.6}>[THÁNG/NĂM]</To> chi bao nhiêu và khoản nào bất thường. (…)<D mt={10}>1. Tóm tắt 3 dòng: (…) Dòng 3: hai điểm cần kiểm tra quan trọng nhất, kèm số tiền.</D><D mt={8}>2. Bảng theo hạng mục (…) Không thêm cột Cách tính. (…)</D><D mt={8}>Dòng nghi trùng (…): giữ nguyên trong tổng, không tự loại bỏ. (…)</D><D mt={8}>Khoản ghi thuộc kỳ khác (…): ghi rõ kỳ gốc, và nêu ở mục 4. (…)</D><D mt={8}><To a={at(12, 'ngoặc')} c={YEL} k={0.6}>[DÁN DỮ LIỆU CHI PHÍ THÁNG … TẠI ĐÂY]</To></D></div></Khoi>
            <div style={{position: 'absolute', left: 1240, top: 190, width: 560, display: 'flex', flexDirection: 'column', gap: 14, opacity: V(f, at(12, 'năm', 1))}}><H1 size={38} c={BLU}>5 điểm tự kiểm</H1>{['Tổng khớp file gốc', 'Dòng đánh dấu đã hỏi lại', 'Khoản lớn khớp chứng từ', 'Hạng mục và kỳ đúng', 'Chỗ trống, định dạng'].map((t, i) => <div key={t} style={{display: 'flex', gap: 16, alignItems: 'center', padding: '14px 22px', borderRadius: 20, background: '#fff', boxShadow: '0 10px 26px rgba(20,40,80,0.12)', opacity: V(f, at(12, 'năm', 1) + i * 5)}}><So n={i + 1} c={BLU} s={44} /><H1 size={32}>{t}</H1></div>)}</div>
            <Vien at={at(12, 'nước')} x={960} y={868} c={CAM} size={34}>💧 “nước uống đóng bình đang nằm trong Văn phòng phẩm”</Vien>
          </Scene>

          {/* 13 dễ sai nhất */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 82, whiteSpace: 'nowrap'}}><Hoi size={40}>Bước nào trong quy trình này dễ sai nhất và vì sao? Trả lời 4 câu.</Hoi></div>
            <Khoi x={120} y={190} w={1680} h={430} at={at(13, 'Nó')} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 41, lineHeight: 1.5, color: U.ink}}>“Bước dễ sai nhất là <To a={at(13, 'xác')} c={RED}>xác định đúng kỳ và hạng mục của từng dòng</To> (…) Lỗi này nguy hiểm vì <To a={at(13, 'Vì')} c={YEL} k={0.5}>tổng vẫn cộng khớp với file gốc, nên bước tự đối chiếu số học không phát hiện được</To>, và báo cáo trông vẫn “đúng”. Cách giảm rủi ro là (…) <To a={at(13, 'Muốn')} c={TEAL}>hỏi người chi hoặc xem chứng từ</To> cho từng dòng được đánh dấu rồi mới chốt số.”</div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', gap: 40}}><Dau a={at(13, 'cộng')} c="#7a8594" size={46}>🧮 Cộng lại: không thấy</Dau><Dau a={at(13, 'hỏi', 1)} c={TEAL} size={46}>🙋 Hỏi người chi</Dau><Dau a={at(13, 'chứng')} c={TEAL} size={46}>🧾 Xem chứng từ</Dau></div>
          </Scene>

          {/* 14 đo, tự chấm */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Bước 6: <span style={{color: '#51606f'}}>đo và tự chấm</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, width: 1080, display: 'flex', flexDirection: 'column', gap: 14}}>{CHAM.map(([t, w]) => { const a = at(14, w); return <div key={t} style={{height: 78, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', borderRadius: 22, background: '#fff', boxShadow: '0 10px 26px rgba(20,40,80,0.12)', opacity: V(f, at(14, 'bảy')) * (0.4 + 0.6 * V(f, a))}}><So n={f >= a ? '✓' : ''} c={f >= a ? TEAL : '#c9d1da'} s={50} /><H1 size={38}>{t}</H1></div>; })}</div>
            <div style={{position: 'absolute', left: 1260, top: 190, width: 540, textAlign: 'center'}}><div style={{padding: '24px 20px', borderRadius: 28, background: '#fff', borderTop: '12px solid #7a8594', boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, at(14, 'Tính'))}}><div style={{fontSize: 80}}>⏱</div><H1 size={36}>Giờ làm + giờ kiểm + giờ sửa</H1></div><H1 size={180} c={dat >= 6 ? TEAL : '#9aa5b1'} style={{marginTop: 30, opacity: V(f, at(14, 'bảy'))}}>{dat}/7</H1><div><Dau a={at(14, 'Sáu', 1)} c={TEAL} size={44}>6/7 là đạt</Dau></div></div>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Chọn một việc lặp lại', 'Trong tuần này', at(15, 'Một')], ['Chạy đủ sáu bước', 'Tìm ra ít nhất một chỗ sai', at(15, 'Hai')], ['Lưu prompt', 'Lần sau chỉ đổi file', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 19: Tờ tra cứu để cạnh màn hình" chu={at(15, 'chín')} ghi={<>Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)); mỗi câu chạy một lần, dữ liệu dán thẳng vào tin.<br />Dữ liệu chi phí là dữ liệu mẫu, tải được trong bài học. Cách hạch toán kỳ: theo quy định của đơn vị bạn.</>} />
          </Scene>

          <Buoc at={st(2) + 4} out={en(3) - 6} n="0" text="Chọn việc" />
          <Buoc at={st(4) + 4} out={en(4) - 6} n="1" text="Dữ liệu an toàn" />
          <Buoc at={st(5) + 4} out={en(8) - 6} n="2" text="Yêu cầu, để Claude hỏi" />
          <Buoc at={st(9) + 4} out={en(10) - 6} n="4" text="Kiểm tra" />
          <Buoc at={st(11) + 4} out={en(13) - 6} n="5" text="Góp ý, lưu" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="6" text="Đo, tự chấm" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void TheTo; void S;
