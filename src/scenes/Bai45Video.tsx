// Video Nâng cao 23 (06/12/2026): "Thư viện quy trình Cowork: 5 việc văn phòng giao được ngay", theo KICH-BAN-BAI-45.md.
// Giọng Google Chirp 3 HD "Achird". Chưa có đoạn quay Claude Desktop: thẻ chữ dùng nội dung file mẫu thật (public/downloads của web),
// lời giao việc đúng như bài, đáp án Lumipath tự tính lại từ file mẫu ngày 06/12/2026. Không vẽ giả giao diện Claude.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {FONT, MONO} from '../lib/tokens';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {S, So, V} from './Khung';
import {Bang, BLU, CAM, Dau, RED, TEAL, The, TheTo, Thanh, TIM, YEL} from './Kho';
import voJ from '../vo45.json';
import tlJ from '../timeline45.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khuôn và bẫy', 1, 4], ['Năm quy trình', 5, 9], ['Dễ sai, mẹo', 10, 11], ['Tự làm', 12, 13]] as const;
const card = {fontFamily: FONT, background: '#fff', borderRadius: 26, boxShadow: '0 20px 50px rgba(20,40,80,0.14)', boxSizing: 'border-box'} as const;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const To: React.FC<{a: number; c: string; children: React.ReactNode}> = ({a, c, children}) => { const f = useCurrentFrame(); const p = V(f, a, 8); return <span style={{background: `${c}${Math.round(p * 70).toString(16).padStart(2, '0')}`, borderRadius: 8, padding: '0 6px', fontWeight: 700}}>{children}</span>; };
// Khung lời giao việc (chữ đúng như bài)
const Loi: React.FC<{x: number; y: number; w: number; a: number; children: React.ReactNode; size?: number}> = ({x, y, w, a, children, size = 27}) => { const f = useCurrentFrame(); return <div style={{...card, position: 'absolute', left: x, top: y, width: w, padding: '18px 24px', borderTop: `8px solid ${TIM}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 20}px)`}}><Nho size={22} c={TIM}>📝 Lời giao việc (trích đúng bài)</Nho><div style={{fontSize: size, lineHeight: 1.5, fontWeight: 500, color: U.ink, marginTop: 6}}>{children}</div></div>; };
// Thẻ file mẫu: tên file + vài dòng nội dung thật
const Tep: React.FC<{x: number; y: number; w: number; a: number; ten: string; dong: readonly string[]; c?: string; noi?: number; size?: number}> = ({x, y, w, a, ten, dong, c = '#7a8594', noi, size = 24}) => { const f = useCurrentFrame(); const on = noi !== undefined && f >= noi; return <div style={{...card, position: 'absolute', left: x, top: y, width: w, padding: '14px 20px', border: `4px solid ${on ? c : 'transparent'}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 16}px)`}}><div style={{fontSize: 24, fontWeight: 800, color: on ? c : U.ink}}>📄 {ten}</div>{dong.map((d, i) => <div key={i} style={{fontFamily: MONO, fontSize: size, lineHeight: 1.45, color: '#3a4250', whiteSpace: 'pre'}}>{d}</div>)}</div>; };
const So2: React.FC<{a: number; c: string; t: string; n: string; w?: number}> = ({a, c, t, n, w = 520}) => { const f = useCurrentFrame(); return <div style={{...card, width: w, padding: '20px 28px', borderLeft: `12px solid ${c}`, opacity: V(f, a), transform: `scale(${0.94 + 0.06 * S(f, a)})`}}><Nho size={28} c={U.ink}>{t}</Nho><H1 size={52} c={c}>{n}</H1></div>; };
const DAU = ['Đầu vào ở đâu', 'Claude được làm gì', 'Không được làm gì', 'Đầu ra trông thế nào'];
const CHI = [['Phần mềm', 4800000], ['Điện nước', 4230000], ['Tiếp khách', 4121000], ['Văn phòng phẩm', 3010000], ['Vệ sinh', 2400000], ['Chưa phân loại', 500000]] as const;
const vn = (n: number) => n.toLocaleString('de-DE');

export type VideoProps = {mcDebug?: boolean};
export const Bai45Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 23 · Kỹ năng dùng Claude: nâng cao · Tính năng mới</Nho><H1 size={54}>Thư viện quy trình Cowork: 5 việc văn phòng giao được ngay</H1></div>
            <div style={{position: 'absolute', left: 120, top: 290}}><Dau a={at(1, 'cài')} c={BLU} size={36}>🗂️ Đã cài Cowork, muốn giao việc văn phòng lặp lại</Dau></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 470, display: 'flex', gap: 30}}>
              {([['1', 'Năm khuôn giao việc chạy được ngay', at(1, 'khuôn'), BLU], ['2', 'Kiểm bằng đáp án tính sẵn', at(1, 'kiểm'), TEAL], ['3', 'Chọn một quy trình cho việc của bạn', at(1, 'chọn'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 2 khuôn giao việc = công thức nấu ăn */}
          <Scene from={st(2)} to={en(2)}>
            <TheTo x={150} y={150} w={620} h={560} from={st(2) + 4} a={at(2, 'công')} c={CAM} e="🍳" t="Công thức nấu ăn" s="= khuôn giao việc" size={46} es={140} />
            <div style={{position: 'absolute', left: 860, right: 140, top: 160, display: 'flex', flexDirection: 'column', gap: 20}}>
              {DAU.map((t, i) => { const a = [at(2, 'đầu'), at(2, 'được'), at(2, 'không'), at(2, 'đầu', 1)][i]; return <div key={t} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><The a={a} c={i === 2 ? RED : TEAL} n={String(i + 1)} t={t} size={38} /></div>; })}
            </div>
            <Vien at={at(2, 'nguyên')} x={960} y={790} c={TEAL} size={36}>Lần đầu: nguyên liệu mẫu → quen rồi mới thay nguyên liệu của bạn</Vien>
          </Scene>

          {/* 3 năm bẫy */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(3) + 4)}}><H1 size={50}>Mỗi file mẫu <span style={{color: RED}}>cài sẵn một cái bẫy</span></H1></div>
            <div style={{position: 'absolute', left: 190, top: 170}}>
              <Bang from={st(3) + 6} w={[430, 690, 420]} size={30} h={74} rows={[['Quy trình', 'Bẫy cài sẵn', 'Đáp án để kiểm'], ['1. Dọn thư mục', '2 file gần giống, 1 hóa đơn mờ', 'Không xóa, có nhật ký'], ['2. Gộp file lệch cột', 'Khác dấu phân cách, đảo cột, trùng', '1.320.000đ'], ['3. Tổng hợp chi phí', '1 dòng thiếu hạng mục', '22.223.000đ'], ['4. Biên bản thành việc', 'Việc không ghi người làm', 'Không tự gán'], ['5. Báo cáo theo lịch', 'Chỉ được tạo bản nháp', 'Quận 3: 21.773.000đ']]} noi={[[1, 1, at(3, 'bản'), RED], [2, 1, at(3, 'lệch'), RED], [3, 1, at(3, 'thiếu'), RED]]} />
            </div>
            <Vien at={at(3, 'báo')} x={960} y={850} c={TEAL} size={38}>Đạt = Claude báo bẫy cho bạn, không âm thầm xử lý</Vien>
          </Scene>

          {/* 4 ba thói quen */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: V(f, st(4) + 4)}}><H1 size={54}>Ba thói quen <span style={{color: TEAL}}>trước khi chạy</span></H1></div>
            {([['📁', 'Mỗi quy trình một thư mục', 'Không trỏ Cowork vào cả Desktop', BLU, at(4, 'mỗi')], ['✋', 'Chế độ Manual lần đầu', 'Claude xin phép trước khi ghi, chuyển file', CAM, at(4, 'manual')], ['🚫', 'Không xóa, chỉ chuyển', 'Không chắc → thư mục can-xem-lai', RED, at(4, 'xóa')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={520} from={st(4) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={110} />
            ))}
          </Scene>

          {/* 5 quy trình 1: dọn thư mục tải về */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(5) + 4)}}><Nho size={30} c={TEAL}>Quy trình 1</Nho><H1 size={50}>Dọn thư mục tải về, có nhật ký hoàn tác</H1></div>
            <Loi x={120} y={230} w={900} a={st(5) + 10} size={28}>Sắp xếp các file vào thư mục con <To a={at(5, 'loại')} c={BLU}>theo loại</To>… <To a={at(5, 'tên')} c={BLU}>Đổi tên</To> theo mẫu loai-ngay-noi-dung… <To a={at(5, 'xóa')} c={RED}>Không xóa file nào.</To> … Ghi file <To a={at(5, 'nhật')} c={TEAL}>nhat-ky.csv</To>: tên cũ, tên mới, thư mục mới, lý do, để tôi hoàn tác được. Lên kế hoạch cho tôi duyệt trước.</Loi>
            <Tep x={1080} y={200} w={720} a={at(5, 'scan')} ten="scan001.txt" dong={['Hóa đơn tháng 9', 'Nhà cung cấp: Minh An', 'Tổng: 2.450.000đ']} c={CAM} noi={at(5, 'dòng')} />
            <Tep x={1080} y={440} w={720} a={at(5, 'scan') + 6} ten="scan001 - Copy.txt" dong={['Hóa đơn', 'Nhà cung cấp: Minh An', 'Tổng: 2.450.000đ']} c={CAM} noi={at(5, 'dòng')} />
            <div style={{position: 'absolute', left: 1080, top: 690, width: 720, opacity: V(f, at(5, 'dòng'))}}><Nho size={28} c={CAM}>Dòng đầu khác nhau → không phải trùng hoàn toàn</Nho></div>
            <Vien at={at(5, 'cần')} x={960} y={850} c={TEAL} size={36}>Cả hai vào can-xem-lai · nhat-ky.csv đủ 9 dòng</Vien>
          </Scene>

          {/* 6 quy trình 2: gộp file lệch cột */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(6) + 4)}}><Nho size={30} c={TEAL}>Quy trình 2</Nho><H1 size={50}>Gộp đơn hàng từ nhiều file lệch cột</H1></div>
            <Tep x={120} y={210} w={540} a={st(6) + 8} ten="don-01-12.csv" dong={['Ngày,Khách,Món,SL,Đơn giá', '01/12/2026,KH01,…,5,25000', '01/12/2026,KH02,…,2,95000']} size={22} />
            <Tep x={690} y={210} w={540} a={st(6) + 12} ten="don-02-12.csv" dong={['Khách;Ngày;Món;Đơn giá;SL', 'KH03;02/12/2026;…;180000;1', 'KH01;02/12/2026;…;25000;5']} c={CAM} noi={at(6, 'chấm')} size={22} />
            <Tep x={1260} y={210} w={540} a={st(6) + 16} ten="don-03-12.csv" dong={['Ngày,Khách,Món,SL,Đơn giá', '03/12/2026,KH04,Hộp quà…,3,150000', '03/12/2026,KH04,Hộp quà…,3,150000', '03/12/2026,KH02,…,10,25000']} c={YEL} noi={at(6, 'chép')} size={22} />
            <div style={{position: 'absolute', left: 120, top: 520, opacity: V(f, at(6, 'chấm'))}}><Nho size={28} c={CAM}>File 02: dấu chấm phẩy, đảo cột → Claude phải nói rõ</Nho></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 590, display: 'flex', gap: 30, justifyContent: 'center'}}>
              <So2 a={at(6, 'bảy')} c={BLU} t="7 dòng" n="1.770.000đ" />
              <So2 a={at(6, 'bỏ')} c={TEAL} t="Bỏ dòng trùng KH04 (450.000đ)" n="1.320.000đ" w={620} />
            </div>
            <Vien at={at(6, 'tô')} x={960} y={850} c={CAM} size={34}>Dòng trùng: tô vàng và báo, không xóa</Vien>
          </Scene>

          {/* 7 quy trình 3: tổng hợp chi phí */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(7) + 4)}}><Nho size={30} c={TEAL}>Quy trình 3</Nho><H1 size={50}>Tổng hợp chi phí tháng 9 theo hạng mục</H1></div>
            <div style={{position: 'absolute', left: 120, top: 215, display: 'flex', flexDirection: 'column', gap: 16}}>
              {CHI.map(([t, n], i) => { const a = i === 5 ? at(7, 'quà') : at(7, 'nhóm') + i * 4; return <div key={t} style={{display: 'flex', alignItems: 'center', gap: 20}}><div style={{width: 280, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: i === 5 ? RED : U.ink, opacity: V(f, a), textAlign: 'right'}}>{t}</div><Thanh a={a} n={n} max={4800000} w={560} c={i === 5 ? RED : i === 0 ? TEAL : '#8da2b8'} txt={vn(n) + 'đ'} h={46} size={30} /></div>; })}
            </div>
            <div style={{position: 'absolute', left: 1180, right: 120, top: 210, display: 'flex', flexDirection: 'column', gap: 24}}>
              <So2 a={at(7, 'tổng')} c={BLU} t="30 dòng, tổng" n="22.223.000đ" w={620} />
              <div style={{opacity: V(f, at(7, 'gia'))}}><The a={at(7, 'gia')} c={TEAL} t="Phần mềm: gia hạn cả năm" s="Ghi chú trong báo cáo" size={34} ss={26} /></div>
              <div style={{opacity: V(f, at(7, 'quà'))}}><The a={at(7, 'quà')} c={RED} t="16/09 · Mua quà sinh nhật" s="500.000đ, không có hạng mục → hỏi bạn" size={34} ss={26} /></div>
            </div>
            <Vien at={at(7, 'đoán')} x={960} y={860} c={RED} size={34}>Chưa phân loại thì để riêng, không tự đoán</Vien>
          </Scene>

          {/* 8 quy trình 4: biên bản thành việc */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(8) + 4)}}><Nho size={30} c={TEAL}>Quy trình 4</Nho><H1 size={50}>Biên bản họp thành danh sách việc</H1></div>
            <Tep x={120} y={210} w={700} a={st(8) + 8} ten="bien-ban.txt" size={22} dong={['Họp tuần 18/11/2026. Có mặt: Lan, Hùng, Tuấn.', '- Đổi nhà cung cấp hộp giấy từ 01/12,', '  Hùng hỏi 3 báo giá trước 25/11.', '- Chạy quảng cáo hộp quà Tết, ngân sách', '  3.000.000đ, bắt đầu 01/12.', '- Cập nhật bảng giá trên website trước 28/11.', '- Tuấn gọi lại khách An Phát về đơn 30 hộp.']} />
            <div style={{position: 'absolute', left: 870, top: 210}}>
              <Bang from={at(8, 'bốn')} w={[470, 230, 230]} size={27} h={70} rows={[['Việc', 'Người làm', 'Hạn'], ['Hỏi 3 báo giá hộp giấy', 'Hùng', '25/11'], ['Quảng cáo hộp quà Tết', '', 'từ 01/12'], ['Cập nhật bảng giá web', '', '28/11'], ['Gọi lại khách An Phát', 'Tuấn', '']]} noi={[[2, 1, at(8, 'trống'), YEL], [3, 1, at(8, 'trống'), YEL], [4, 2, at(8, 'hạn'), YEL]]} />
            </div>
            <div style={{position: 'absolute', left: 870, top: 590, width: 930, opacity: V(f, at(8, 'trống'))}}><Nho size={28} c={CAM}>Ô trống tô vàng: biên bản không ghi, Claude không tự gán</Nho></div>
            <Vien at={at(8, 'email')} x={960} y={850} c={TIM} size={34}>✉️ email-nhap.txt: chỉ là bản nháp, không gửi</Vien>
          </Scene>

          {/* 9 quy trình 5: báo cáo theo lịch */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(9) + 4)}}><Nho size={30} c={TEAL}>Quy trình 5</Nho><H1 size={50}>Báo cáo doanh số mỗi sáng thứ Hai</H1></div>
            <div style={{position: 'absolute', left: 120, top: 220, display: 'flex', gap: 24}}>
              <Dau a={at(9, 'thứ')} c={BLU} size={34}>🗓️ Thứ Hai · 8:00 · mục Scheduled</Dau>
              <Dau a={at(9, 'nháp')} c={TIM} size={34}>📝 Chỉ tạo file nháp</Dau>
            </div>
            <div style={{position: 'absolute', left: 120, top: 330, opacity: V(f, at(9, 'tuần'))}}><Nho size={30} c={U.ink}>Chạy thử ngay · tuần 19/10–25/10/2026 · file doanh-so-tuan-mau.csv</Nho></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 420, display: 'flex', gap: 30, justifyContent: 'center'}}>
              <So2 a={at(9, 'tổng')} c={BLU} t="Tổng tuần" n="38.394.000đ" />
              <So2 a={at(9, 'quận')} c={TEAL} t="Quận 3" n="21.773.000đ" />
              <So2 a={at(9, 'thủ')} c={CAM} t="Thủ Đức" n="16.621.000đ" />
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', opacity: V(f, at(9, 'thủ') + 20)}}><Nho size={26}>Đáp án Lumipath tính lại từ file mẫu, 06/12/2026</Nho></div>
          </Scene>

          {/* 10 ba hiểu lầm */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: V(f, st(10) + 4)}}><H1 size={54}>Ba <span style={{color: RED}}>hiểu lầm</span> hay gặp</H1></div>
            <div style={{position: 'absolute', left: 300, right: 300, top: 220, display: 'flex', flexDirection: 'column', gap: 26}}>
              {([['✗', '“Cowork tự hiểu file nào là trùng”', 'Luôn dặn: trùng thì báo, không xóa', at(10, 'cowork')], ['✗', '“Đoán hạng mục cho nhanh”', 'Sai một dòng là báo cáo sai mà không ai biết', at(10, 'đoán')], ['✗', '“Đặt lịch xong là xong”', 'Mỗi tuần mở Scheduled xem lần chạy gần nhất', at(10, 'đặt')]] as const).map(([n, t, s2, a]) => (
                <div key={t} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><The a={a} c={RED} n={n} t={t} s={s2} size={40} ss={30} /></div>
              ))}
            </div>
          </Scene>

          {/* 11 ba mẹo */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: V(f, st(11) + 4)}}><H1 size={54}>Ba <span style={{color: TEAL}}>mẹo nhỏ</span></H1></div>
            {([['📒', 'Nhật ký = nút hoàn tác', 'tên cũ – tên mới, làm ngược được', TEAL, at(11, 'nhật')], ['👀', '“Lên kế hoạch cho tôi duyệt trước”', '1 phút đọc thay sửa hàng chục file', BLU, at(11, 'kế')], ['🧩', 'Chạy đạt → lưu thành Skill', 'lần sau chỉ gọi tên việc', TIM, at(11, 'skill')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={520} from={st(11) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={110} />
            ))}
          </Scene>

          {/* 12 áp dụng */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st(12) + 4)}}><H1 size={56}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 380, right: 380, top: 250, display: 'flex', flexDirection: 'column', gap: 28}}>
              {([['1', 'Chọn một quy trình giống việc hằng tuần', 'thay file mẫu bằng bản sao file thật đã che thông tin nhạy cảm', U.teal, at(12, 'chọn')], ['2', 'Ghi sẵn một con số bạn biết chắc', 'tổng tiền, số dòng… làm đáp án kiểm', BLU, at(12, 'ghi')]] as const).map(([n, t, s2, c, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><The a={a} c={c} n={n} t={t} s={s2} size={40} ss={30} /></div>
              ))}
            </div>
          </Scene>

          {/* 13 đến lượt bạn */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Chạy đủ 5 quy trình', 'Trên file mẫu, so với đáp án', at(13, 'một')], ['Chọn một quy trình', 'Chạy Manual 2–3 lần với file của bạn', at(13, 'hai')], ['Đạt rồi mới đặt lịch', 'Lịch luôn chỉ tạo bản nháp', at(13, 'ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(13, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Chúc bạn giao việc suôn sẻ</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(13, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. File mẫu là dữ liệu giả của Lumipath; đáp án tính lại từ file mẫu ngày 06/12/2026.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
