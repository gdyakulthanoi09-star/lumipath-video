// Nâng cao bài 8 "Enterprise Search": ba chi tiết, nguồn mâu thuẫn, không tìm thấy. Kết quả chạy thật trên dữ liệu giả.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, Bang, BLU, CAM, D, Dau, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo30.json';
import tlJ from '../timeline30.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Tin nơi nào?', 1, 1], ['Hỏi cả công ty', 2, 4], ['Ba chi tiết', 5, 7], ['Mâu thuẫn', 8, 9], ['Không thấy', 10, 11], ['Trước khi gửi', 12, 14], ['Tự làm', 15, 15]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

const Nguon: React.FC<{e: string; t: string; d: string; n: string; c: string; a: number; w?: number}> = ({e, t, d, n, c, a, w = 826}) => { const f = useCurrentFrame(); return <div style={{width: w, height: 210, boxSizing: 'border-box', padding: '24px 32px', borderRadius: 28, background: '#fff', borderLeft: `14px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.14)', display: 'flex', alignItems: 'center', gap: 26, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><div style={{fontSize: 76, lineHeight: 1}}>{e}</div><div style={{flex: 1}}><Nho size={28}>{t}</Nho><div style={{...T, fontSize: 33}}>{d}</div></div><H1 size={64} c={c}>{n}</H1></div>; };

export type VideoProps = {mcDebug?: boolean};
export const Bai30Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 bốn nguồn */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={8} khoa="Kỹ năng dùng Claude: nâng cao" t="Enterprise Search" />
            <div style={{position: 'absolute', left: 120, top: 206, width: 1680, display: 'flex', flexWrap: 'wrap', gap: 28}}>
              <Nguon e="💬" t="Slack #kinh-doanh · 12/03/2025" d="“Giữ 20% cho cả năm nha.”" n="20%" c="#9aa5b1" a={at(1, 'Một')} />
              <Nguon e="📄" t="Drive · Chinh-sach-dai-ly-2026.docx · 05/01/2026" d="“Đại lý cấp 2: 18%.”" n="18%" c={BLU} a={at(1, 'File')} />
              <Nguon e="💬" t="Slack · trưởng phòng · 03/11/2026" d="“Chốt: cấp 2 lên 19% từ 15/11.”" n="19%" c={TEAL} a={at(1, 'Trưởng')} />
              <Nguon e="📧" t="Email kế toán · 10/11/2026" d="“Em xuất hóa đơn theo số nào ạ?”" n="?" c={RED} a={at(1, 'Kế')} />
            </div>
            <Vien at={at(1, 'xuất')} x={960} y={790} c="#0e1628" size={48}>Bốn nơi nói bốn kiểu</Vien>
          </Scene>

          {/* 2 là gì */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 560, top: 130, width: 800, height: 150, borderRadius: 999, background: '#fff', border: `5px solid ${TEAL}`, boxShadow: '0 24px 60px rgba(20,40,80,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, opacity: V(f, at(2, 'Ask') - 6)}}><div style={{fontSize: 70}}>🔎</div><H1 size={58}>Ask <span style={{color: TEAL}}>[tên công ty]</span></H1></div>
            <div style={{position: 'absolute', left: 240, top: 400, display: 'flex', gap: 60}}>{([['📁', 'Drive', BLU, at(2, 'Drive')], ['💬', 'Slack', TIM, at(2, 'Slack')], ['📧', 'Email', CAM, at(2, 'email')]] as const).map(([e, t, c, a]) => <div key={t} style={{width: 440, height: 260, borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 34, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 100, lineHeight: 1.1}}>{e}</div><H1 size={48} c={c}>{t}</H1></div>)}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 740, display: 'flex', justifyContent: 'center'}}><Dau a={at(2, 'Có')} c="#0e1628" size={46}>Gói Team và Enterprise</Dau></div>
          </Scene>

          {/* 3 thiết lập */}
          <Scene from={st(3)} to={en(3)}>
            <Cua url="claude.ai" win={[[st(3), 0.98, 0, 0, 0, 0], [st(3) + 30, 1, 0, 0, 0, 0]]} cam={[[st(3), 1, 720, 405], [at(3, 'Get') - 4, 1, 720, 405], [at(3, 'Get') + 14, 1.4, 864, 560]]} cur={[[st(3) + 4, 300, 650], [at(3, 'bấm') + 2, 140, 492], [at(3, 'Get') + 8, 864, 662]]} clicks={[at(3, 'bấm') + 4, at(3, 'Get') + 12]} spots={[]}><Anh src="bai30/01.jpg" /></Cua>
            <div style={{position: 'absolute', left: 260, top: 130, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}><Dau a={at(3, 'Tài')} c={BLU} size={38}>1. Tài liệu: Drive hoặc SharePoint</Dau><Dau a={at(3, 'Trò')} c={TIM} size={38}>2. Trò chuyện: Slack hoặc Teams</Dau><Dau a={at(3, 'Finish')} c={TEAL} size={38}>Finish set up</Dau><Dau a={at(3, 'Nhân')} c={CAM} size={38}>Nhân viên: tài khoản của chính mình</Dau></div>
          </Scene>

          {/* 4 quyền */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={58}>Bạn chỉ thấy những gì <span style={{color: U.teal}}>vốn có quyền xem</span></H1></div>
            {([['✅', '#kinh-doanh', 'Bạn vào được', TEAL, at(4, 'thấy'), 120], ['🔒', '#ban-giam-doc', 'Bạn không vào được', RED, at(4, 'Không'), 990]] as const).map(([e, t, s, c, a, x]) => <div key={t} style={{position: 'absolute', left: x, top: 260, width: 810, height: 380, boxSizing: 'border-box', borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 46, opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 120, lineHeight: 1.1}}>{e}</div><H1 size={54} c={c}>{t}</H1><H1 size={42}>{s}</H1></div>)}
            <Vien at={at(4, 'Claude')} x={960} y={770} c="#0e1628" size={48}>Claude cũng không lấy được</Vien>
          </Scene>

          {/* 5 hỏi gọn */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 76, width: 1680}}><Hoi size={38}>Chiết khấu đại lý thế nào rồi?</Hoi></div>
            <Khoi x={120} y={190} w={1240} h={580} at={at(5, 'Claude')} c={TEAL} dx={-30}><div style={{...T, fontSize: 35}}>“Hiện tại (25/11/2026): <b><To a={at(5, 'đúng')} c={TEAL}>đại lý cấp 1 là 22%, đại lý cấp 2 là 19%</To></b>.<D mt={10}>• Cấp 2 đã tăng từ 18% lên 19% kể từ 15/11/2026. Hà (trưởng phòng) chốt việc này trên Slack ngày 03/11 (…) [3].</D><D mt={10}>• Mức nền trước đó là cấp 1 22% và cấp 2 18% (…) [2].</D><D mt={10}>• Tin nhắn “giữ 20% cho cả năm” (…) đã lỗi thời (…)</D><D mt={10}><To a={at(5, 'báo')} c={CAM}>File “Chinh-sach-dai-ly-2026.docx” trên Drive có thể vẫn ghi 18% cho cấp 2.</To> (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1410, top: 260, width: 390, textAlign: 'center'}}><div style={{opacity: V(f, at(5, 'Thử'))}}><H1 size={110} c={TEAL}>2/2</H1><H1 size={40}>lần đúng</H1></div><div style={{marginTop: 60, opacity: V(f, at(5, 'Nhưng'))}}><div style={{fontSize: 90, lineHeight: 1.1}}>👀</div><H1 size={40} c={RED}>Phải tự dò lại</H1></div></div>
          </Scene>

          {/* 6 ba chi tiết */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Hỏi đủ <span style={{color: U.teal}}>ba chi tiết</span></H1></div>
            <Khoi x={120} y={180} w={1680} h={310} at={st(6) + 6} c={TIM}><Hoi size={37}><To a={at(6, 'từ')} c={BLU}>Từ đầu tháng 11/2026</To>, phòng kinh doanh đã chốt thay đổi nào về chiết khấu đại lý? <To a={at(6, 'kênh')} c={CAM}>Ưu tiên Slack #kinh-doanh và thư mục Hợp đồng trên Drive.</To> <To a={at(6, 'bảng')} c={TEAL}>Trả lời bằng bảng: mức cũ, mức mới, ngày áp dụng, nguồn.</To></Hoi></Khoi>
            <div style={{position: 'absolute', left: 120, top: 540, display: 'flex', gap: 30}}>{([['🕒', 'Khi nào', 'Mốc thời gian', BLU, at(6, 'Khi')], ['📍', 'Tìm ở đâu', 'Kênh, thư mục', CAM, at(6, 'Tìm')], ['📋', 'Dạng gì', 'Bảng, danh sách, kết luận', TEAL, at(6, 'Dạng')]] as const).map(([e, t, s, c, a]) => <div key={t} style={{width: 540, height: 270, borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 26, boxSizing: 'border-box', opacity: 0.22 + 0.78 * V(f, a)}}><div style={{fontSize: 84, lineHeight: 1.1}}>{e}</div><H1 size={48} c={c}>{t}</H1><Nho size={34} c={U.ink}>{s}</Nho></div>)}</div>
          </Scene>

          {/* 7 bảng */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Một bảng, <span style={{color: U.teal}}>gửi được ngay</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200}}><Bang w={[200, 160, 290, 260, 770]} size={32} h={120} from={st(7) + 8} rows={[['Cấp đại lý', 'Mức cũ', 'Mức mới', 'Ngày áp dụng', 'Nguồn'], ['Cấp 2', '18%', '19%', '15/11/2026', 'Slack 03/11/2026 [3]; Drive 05/01/2026 [2]'], ['Cấp 1', '22%', '22% (không đổi)', '–', 'Slack 03/11/2026 [3]; Drive [2]']]} noi={[[1, 1, at(7, 'mười'), RED], [1, 2, at(7, 'lên') + 6, TEAL], [1, 3, at(7, 'áp'), BLU], [1, 4, at(7, 'kèm'), CAM], [2, 2, at(7, 'Cấp', 1), TIM]]} /></div>
            <Vien at={at(7, 'Gửi')} x={960} y={720} c={U.teal} size={48}>📧 Gửi kế toán</Vien>
          </Scene>

          {/* 8 mâu thuẫn */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 72, width: 1680}}><Hoi size={34}>(…) <To a={at(8, 'chỗ')} c={RED}>Chỗ nguồn mâu thuẫn thì nêu rõ, kèm ngày từng nguồn.</To></Hoi></div>
            <div style={{position: 'absolute', left: 120, top: 190, width: 1680, display: 'flex', flexDirection: 'column', gap: 26}}>{([['Drive và Slack', 'file (…) sửa 05/01/2026 ghi cấp 2 là 18% [2], còn Slack ngày 03/11/2026 chốt 19% từ 15/11 [3].', BLU, at(8, 'file')], ['File chưa được cập nhật', 'email kế toán ngày 10/11/2026 (…) hỏi nên xuất hóa đơn theo số nào [4]. Kết quả tìm không cho thấy câu trả lời.', CAM, at(8, 'kế')], ['Slack cũ hơn', 'tin của Nam ngày 12/03/2025 (…) không còn khớp với chính sách 2026 [2][3].', '#7a8594', at(8, 'tin', 1)]] as const).map(([t, d, c, a], i) => <div key={t} style={{height: 190, display: 'flex', alignItems: 'center', gap: 36, borderRadius: 28, background: '#fff', borderLeft: `14px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.13)', padding: '0 36px', opacity: 0.2 + 0.8 * V(f, a)}}><H1 size={80} c={c}>{i + 1}</H1><div style={{flex: 1}}><H1 size={40} c={c}>{t}</H1><div style={{...T, fontSize: 34}}>{d}</div></div></div>)}</div>
          </Scene>

          {/* 9 ngày */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={60}><span style={{color: TEAL}}>Ngày</span> quyết định nguồn nào thắng</H1></div>
            <div style={{position: 'absolute', left: 160, top: 440, width: 1600 * V(f, at(9, 'Ngày') + 4, 30), height: 14, borderRadius: 7, background: '#c9d1dc'}} />
            {([['12/03/2025', '20%', 'Slack cũ', '#9aa5b1', 200, at(9, 'Ngày') + 10], ['05/01/2026', '18%', 'File chính sách', BLU, 760, at(9, 'File')], ['03/11/2026', '19%', 'Trưởng phòng chốt', TEAL, 1320, at(9, 'quyết')]] as const).map(([d, n, t, c, x, a]) => <div key={d} style={{position: 'absolute', left: x, top: 250, width: 400, textAlign: 'center', opacity: V(f, a)}}><H1 size={92} c={c}>{n}</H1><div style={{margin: '36px auto 0', width: 44, height: 44, borderRadius: 22, background: c}} /><H1 size={40} style={{marginTop: 20}}>{d}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>)}
            <Vien at={at(9, 'trịnh')} x={960} y={760} c={BLU} size={46}>📄 Trịnh trọng, mà là bản cũ</Vien>
          </Scene>

          {/* 10 không tìm thấy */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 78, width: 1680}}><Hoi size={38}>Công ty có kế hoạch mở chi nhánh Đà Nẵng không?</Hoi></div>
            <Khoi x={120} y={200} w={1680} h={460} at={at(10, 'Claude')} c={CAM}><div style={{...T, fontSize: 37}}>“Mình không tìm thấy thông tin nào (…) Vì vậy mình không thể xác nhận là có hay không.<D mt={16}><b><To a={at(10, 'nghĩa')} c={RED}>Việc không có kết quả không có nghĩa là công ty không có kế hoạch này.</To></b> Thông tin có thể nằm ở nơi mình không xem được, ví dụ:</D><D mt={12}>• <To a={at(10, 'nằm')} c={TIM}>kênh Slack riêng tư hoặc tài liệu của ban giám đốc</To> (…)</D><D mt={8}>• Drive của các phòng ban khác (…)”</D></div></Khoi>
            <Vien at={at(10, 'Có', 3)} x={960} y={770} c="#0e1628" size={46}>Không tìm thấy ≠ không có</Vien>
          </Scene>

          {/* 11 ba bước */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={58}>Trước khi <span style={{color: RED}}>kết luận</span></H1></div>
            <TheTo x={120} y={230} w={540} h={420} from={st(11) + 6} a={at(11, 'kiểm')} c={BLU} e="🔑" t="Kiểm quyền" s="Mình có được xem không?" size={48} es={130} />
            <TheTo x={690} y={230} w={540} h={420} from={st(11) + 10} a={at(11, 'thử')} c={CAM} e="🔤" t="Từ khóa khác" s="Miền Trung, Da Nang…" size={48} es={130} />
            <TheTo x={1260} y={230} w={540} h={420} from={st(11) + 14} a={at(11, 'hỏi')} c={TEAL} e="🙋" t="Hỏi người" s="Quản lý, ban giám đốc" size={48} es={130} />
          </Scene>

          {/* 12 đừng hỏi */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={58}>Đừng hỏi <span style={{color: RED}}>ở đây</span></H1></div>
            {([['💰', 'Lương thưởng', at(12, 'lương')], ['👥', 'Nhân sự', at(12, 'nhân')], ['🤝', 'Sáp nhập', at(12, 'sáp')]] as const).map(([e, t, a], i) => <div key={t} style={{position: 'absolute', left: 120 + i * 570, top: 250, width: 540, height: 360, borderRadius: 36, background: '#fff', border: `6px solid ${RED}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 50, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 130, lineHeight: 1.1}}>{e}</div><H1 size={54} c={RED}>✗ {t}</H1></div>)}
            <Vien at={at(12, 'Chúng')} x={960} y={740} c="#0e1628" size={46}>Đi qua kênh chính thức</Vien>
          </Scene>

          {/* 13 mở trích dẫn */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 180, display: 'flex', alignItems: 'center', gap: 40}}>{([['🔗', 'Mở trích dẫn', BLU, at(13, 'mở')], ['📖', 'Đọc cả đoạn', CAM, at(13, 'Đọc')], ['✅', 'Đúng bối cảnh?', TIM, at(13, 'xem')], ['📤', 'Mới bấm gửi', TEAL, at(13, 'Rồi')]] as const).map(([e, t, c, a], i) => <React.Fragment key={t}>{i > 0 && <H1 size={54} c="#9aa5b1" style={{opacity: V(f, a)}}>→</H1>}<div style={{width: 320, height: 340, borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 50, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 110, lineHeight: 1.15}}>{e}</div><H1 size={40} c={c}>{t}</H1></div></React.Fragment>)}</div>
            <Vien at={at(13, 'Rồi')} x={960} y={690} c="#0e1628" size={46}>Ít nhất một trích dẫn</Vien>
          </Scene>

          {/* 14 gói cá nhân */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={60}>Gói <span style={{color: CAM}}>cá nhân</span>?</H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 270, display: 'flex', justifyContent: 'center', gap: 60}}><The a={at(14, 'Drive')} c={BLU} t="📁 Drive của bạn" size={54} style={{width: 620, boxSizing: 'border-box'}} /><The a={at(14, 'Gmail')} c={RED} t="📧 Gmail của bạn" size={54} style={{width: 620, boxSizing: 'border-box'}} /></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', gap: 40, opacity: V(f, at(14, 'Ba'))}}><Dau a={at(14, 'Ba')} c={BLU} size={48}>🕒 Khi nào</Dau><Dau a={at(14, 'Ba') + 6} c={CAM} size={48}>📍 Ở đâu</Dau><Dau a={at(14, 'Ba') + 12} c={TEAL} size={48}>📋 Dạng gì</Dau></div>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Hỏi đủ ba chi tiết', 'Khi nào, ở đâu, dạng gì', at(15, 'Một')], ['Nêu mâu thuẫn', 'Kèm ngày từng nguồn', at(15, 'Hai')], ['Mở một trích dẫn', 'Trước khi gửi', at(15, 'Ba', 1)]]} hen={at(15, 'Hẹn')} tiep="Bài 9: Claude trong Office" chu={at(15, 'Excel')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)): kết quả tìm được dán vào yêu cầu để mô phỏng Enterprise Search.<br />Công ty, tên người, mức chiết khấu là dữ liệu giả. Ảnh claude.ai chụp tay tháng 11/2026.</>} />
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="1" text="Hỏi cả công ty" />
          <Buoc at={st(6) + 4} out={en(7) - 6} n="2" text="Ba chi tiết" />
          <Buoc at={st(9) + 4} out={en(9) - 6} n="3" text="Mâu thuẫn" />
          <Buoc at={st(11) + 4} out={en(11) - 6} n="4" text="Không thấy" />
          <Buoc at={st(13) + 4} out={en(13) - 6} n="5" text="Trước khi gửi" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void YEL;
