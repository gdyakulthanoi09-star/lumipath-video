// Nâng cao bài 13 "Hướng dẫn chung, Plugins, Scheduled tasks": có/không hướng dẫn chung, ghi cứng ngày, chỉ tạo nháp. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, BLU, CAM, D, Dau, Hang, Ket, RED, TEAL, The, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo35.json';
import tlJ from '../timeline35.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Hai kế hoạch', 1, 2], ['Hướng dẫn chung', 3, 6], ['Plugin', 7, 7], ['Đặt lịch', 8, 10], ['An toàn', 11, 13], ['Tự làm', 14, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

export type VideoProps = {mcDebug?: boolean};
export const Bai35Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 hai bản */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={13} khoa="Kỹ năng dùng Claude: nâng cao" t="Hướng dẫn chung, Plugins, Scheduled tasks" />
            <div style={{position: 'absolute', left: 120, top: 196, width: 1680, opacity: V(f, 6)}}><Hoi size={34}>Lên kế hoạch làm báo cáo chi phí tháng 11 giúp tôi (…)</Hoi></div>
            <Khoi x={120} y={290} w={800} h={540} at={at(1, 'Bản')} c="#9aa5b1" dx={-30}><H1 size={36} c="#7a8594">Không có hướng dẫn chung</H1><div style={{...T, fontSize: 40, marginTop: 14}}>“1. <b>Thu thập dữ liệu</b> (25–27/11) (…)<D mt={10}>2. <b>Phân loại</b> (28/11) (…)</D><D mt={10}>3. <b>Đối chiếu</b> (29–30/11) (…)</D><D mt={10}>4. <b>Lập báo cáo</b> (1–2/12) (…)</D><D mt={10}>5. <b>Rà soát & gửi</b> (3/12) (…)”</D></div></Khoi>
            <Khoi x={1000} y={290} w={800} h={540} at={at(1, 'Bản', 1)} c={TEAL} dx={30}><H1 size={36} c={TEAL}>Có hướng dẫn chung</H1><div style={{...T, fontSize: 38, marginTop: 14}}>“Kế hoạch báo cáo chi phí tháng 11 (<To a={at(1, 'hạn')} c={CAM}>hạn đóng sổ 5/12 rơi vào thứ Bảy</To> <To a={at(1, 'chốt')} c={TEAL}>nên chốt thứ Sáu 4/12</To>)<D mt={14}>• Đến 30/11: thu chứng từ (…)</D><D mt={10}>• 1–2/12: đối chiếu quỹ, ngân hàng (…)</D><D mt={10}>• 4/12: rà soát và đóng sổ. (…)”</D></div></Khoi>
          </Scene>

          {/* 2 bản hai biết */}
          <Scene from={st(2)} to={en(2)}>
            <Khoi x={120} y={110} w={1680} h={270} at={st(2) + 4} c={TEAL}><div style={{...T, fontSize: 42}}>“(…) • <To a={at(2, 'giám')} c={BLU}>Sáng thứ Hai 7/12</To>: <To a={at(2, 'nháp')} c={CAM}>soạn nháp email gửi giám đốc (tôi chỉ soạn, bạn tự gửi)</To>.<D mt={26}>Mọi thao tác làm trên bản sao mới, <To a={at(2, 'đụng')} c={TEAL}>không đụng file gốc</To>. (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 50}}><Dau a={at(2, 'Cùng')} c="#0e1628" size={48}>Cùng câu hỏi</Dau><Dau a={at(2, 'Khác')} c={TEAL} size={48}>📄 Khác một trang hướng dẫn chung</Dau></div>
          </Scene>

          {/* 3 ở đâu */}
          <Scene from={st(3)} to={en(3)}>
            <Cua url="claude.ai" win={[[st(3), 0.98, 0, 0, 0, 0], [st(3) + 16, 1, 0, 0, 0, 0]]} cam={[[st(3), 1, 720, 405], [at(3, 'Your') - 4, 1, 720, 405], [at(3, 'Your') + 14, 1.5, 700, 290]]} cur={[[st(3) + 4, 900, 620], [at(3, 'Your') + 4, 304, 322], [at(3, 'Instructions') + 6, 560, 120], [at(3, 'Viết') + 6, 700, 340]]} clicks={[at(3, 'Your') + 8]} spots={[]}><Anh src="bai35/01.jpg" /></Cua>
          </Scene>

          {/* 4 năm phần */}
          <Scene from={st(4)} to={en(4)}>
            {([['Tôi là ai', 'Kế toán tổng hợp, công ty 30 người ở Đà Nẵng.', BLU, at(4, 'Tôi')], ['Cách trao đổi', 'Ngắn gọn; tiền viết 1.250.000 đ; không chắc thì nói rõ.', TIM, at(4, 'Cách')], ['Mục tiêu quý này', 'Đóng sổ trước ngày 5 tháng sau.', CAM, at(4, 'Mục')], ['Lịch làm việc', '8:00–17:00. Báo cáo gửi giám đốc sáng thứ Hai.', TEAL, at(4, 'Lịch')], ['Những điều tránh', 'Không sửa, xóa file gốc. Chỉ soạn nháp email.', RED, at(4, 'điều')]] as const).map(([t, d, c, a], i) => <Hang key={t} x={120} y={92 + i * 138} w={1680} h={122} from={st(4) + 2 + i * 3} a={a} c={c} n={i + 1} t={t} tw={440} size={36}>{d}</Hang>)}
            <Vien at={at(4, 'Giữ')} x={960} y={836} c="#0e1628" size={40}>Dưới 20 dòng</Vien>
          </Scene>

          {/* 5 phần năm */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={60}>Phần 5 <span style={{color: RED}}>cứu bạn</span></H1></div>
            {([['📄', 'Không sửa, xóa file gốc', at(5, 'sửa'), 120], ['📧', 'Không tự gửi email', at(5, 'gửi'), 990]] as const).map(([e, t, a, x]) => <div key={t} style={{position: 'absolute', left: x, top: 270, width: 810, height: 340, borderRadius: 36, background: '#fff', border: `6px solid ${RED}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 50, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 130, lineHeight: 1.1}}>{e}</div><H1 size={52} c={RED}>✗ {t}</H1></div>)}
            <Vien at={at(5, 'mọi')} x={960} y={740} c={U.teal} size={50}>Mọi việc đều theo</Vien>
          </Scene>

          {/* 6 hai tầng */}
          <Scene from={st(6)} to={en(6)}>
            <TheTo x={120} y={170} w={810} h={480} from={st(6) + 4} a={at(6, 'thuật')} c={CAM} e="📂" t="File giao việc gốc" s="Trong thư mục: thuật ngữ, mẫu đầu ra" size={54} es={150} />
            <TheTo x={990} y={170} w={810} h={480} from={st(6) + 8} a={at(6, 'Hướng')} c={TEAL} e="🌐" t="Hướng dẫn chung" s="Chỉ điều đúng ở mọi nơi" size={54} es={150} />
          </Scene>

          {/* 7 plugin */}
          <Scene from={st(7)} to={en(7)}>
            <Cua url="claude.ai" win={[[st(7), 0.98, 0, 0, 0, 0], [st(7) + 16, 1, 0, 0, 0, 0]]} cam={[[st(7), 1, 720, 405], [at(7, 'Plugins') - 4, 1, 720, 405], [at(7, 'Plugins') + 14, 1.5, 640, 270], [at(7, 'Nhớ') - 4, 1.5, 640, 270], [at(7, 'Nhớ') + 14, 1, 720, 405]]} cur={[[st(7) + 4, 900, 620], [at(7, 'Customize') + 2, 80, 269], [at(7, 'Plugins') + 6, 576, 102], [at(7, 'Discover') + 4, 748, 102], [at(7, 'dấu') + 6, 825, 216]]} clicks={[at(7, 'Customize') + 6, at(7, 'Plugins') + 10, at(7, 'Discover') + 8, at(7, 'dấu') + 10]} spots={[]}><Anh src="bai35/02.jpg" /></Cua>
            <div style={{position: 'absolute', left: 1000, top: 560, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}><Dau a={at(7, 'Skill')} c={TIM} size={38}>Skill + kết nối + trợ lý phụ</Dau><Dau a={at(7, 'chương')} c={RED} size={40}>⚠️ Có thể chứa chương trình</Dau><Dau a={at(7, 'nguồn')} c={TEAL} size={40}>Chỉ nguồn tin, cài ít thôi</Dau></div>
          </Scene>

          {/* 8 đặt lịch */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 130, display: 'flex', alignItems: 'center', gap: 60}}>{([['🖐️', 'Chạy tay 2–3 lần', 'Cho đạt đã', CAM, at(8, 'Nhưng')], ['⏰', 'Đặt lịch', 'Việc lặp mỗi sáng', TEAL, at(8, 'Rồi')]] as const).map(([e, t, s, c, a], i) => <React.Fragment key={t}>{i > 0 && <H1 size={90} c="#9aa5b1" style={{opacity: V(f, a)}}>→</H1>}<div style={{width: 720, height: 330, borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 110, lineHeight: 1.1}}>{e}</div><H1 size={52} c={c}>{t}</H1><Nho size={36} c={U.ink}>{s}</Nho></div></React.Fragment>)}</div>
            <Khoi x={120} y={540} w={1680} h={200} at={at(8, 'mỗi', 1)} c={TIM}><div style={{paddingTop: 20}}><Hoi size={44}><To a={at(8, 'mỗi', 1)} c={BLU}>Mỗi ngày làm việc, lúc 8 giờ</To>, làm <To a={at(8, 'bản')} c={TEAL}>bản tin đầu ngày</To> như sau: (…)</Hoi></div></Khoi>
          </Scene>

          {/* 9 ghi cứng */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 72, width: 1680}}><Hoi size={34}>Làm bản tin đầu ngày <To a={at(9, 'cứng')} c={RED}>25/11/2026</To> như sau: lịch, việc gấp, cảnh báo trùng lịch (…)</Hoi></div>
            <Khoi x={120} y={180} w={1200} h={610} at={at(9, 'Bản')} c={RED} dx={-30}><div style={{...T, fontSize: 37}}>“<b><To a={at(9, 'cũ')} c={RED}>Bản tin đầu ngày – 25/11/2026</To></b><D mt={12}><b>Lịch</b></D><D mt={4}>• <To a={at(9, 'lịch')} c={RED}>25/11: 9h họp khách An Phú</To></D><D mt={4}>• 04/12: 8h30 họp giao ban; 10h gặp ngân hàng; 10h15 gọi nhà cung cấp (…)</D><D mt={12}>(…) <i>Lưu ý: các email đề ngày 03–04/12 muộn hơn ngày 25/11. Nếu bản tin này là cho sáng 04/12, bạn báo mình để chỉnh lại tiêu đề (…)</i>”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1370, top: 240, width: 430, textAlign: 'center', opacity: V(f, at(9, 'mùng') - 4)}}><div style={{fontSize: 110, lineHeight: 1.1}}>📅</div><H1 size={44}>Hôm chạy</H1><H1 size={76} c={TEAL}>04/12</H1><H1 size={44} style={{marginTop: 30, opacity: V(f, at(9, 'hai', 1))}}>Lời dặn ghi</H1><H1 size={76} c={RED} style={{opacity: V(f, at(9, 'hai', 1))}}>25/11</H1></div>
          </Scene>

          {/* 10 hôm nay */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 72, width: 1680}}><Hoi size={34}>Làm bản tin đầu ngày cho <To a={at(10, 'hôm')} c={TEAL}>hôm nay</To>: lịch hôm nay, email từ tối qua, việc gấp (…)</Hoi></div>
            <Khoi x={120} y={200} w={1680} h={590} at={at(10, 'Bản')} c={TEAL}><div style={{...T, fontSize: 44}}>“<b><To a={at(10, 'mùng')} c={TEAL}>Bản tin 04/12 (Thứ Sáu)</To></b><D mt={14}><b>Lịch</b>: 8h30 họp giao ban · 10h gặp ngân hàng · 10h15 gọi nhà cung cấp</D><D mt={14}><b>⚠️ Cảnh báo:</b> <To a={at(10, 'bắt')} c={CAM}>10h và 10h15 sát nhau, nên dời cuộc gọi sang sau 11h.</To></D><D mt={14}><b>Việc gấp</b>: 1. Gửi sếp chi phí T11 trước 8h30 (…)</D><D mt={14}>(…) <i><To a={at(10, 'bỏ')} c={BLU}>Đã bỏ mục 25/11 vì đã qua.</To></i>”</D></div></Khoi>
          </Scene>

          {/* 11 nguyên tắc vàng */}
          <Scene from={st(11)} to={en(11)}>
            <Khoi x={120} y={90} w={1680} h={230} at={st(11) + 4} c={TEAL}><div style={{...T, fontSize: 36}}>“<b><To a={at(11, 'nháp')} c={TEAL}>Nháp (chưa gửi)</To></b><D mt={8}>• Sếp: ‘Em gửi anh/chị số chi phí tháng 11 đính kèm. (…)’</D><D mt={8}>• Minh Long: ‘Em gửi anh/chị hóa đơn đỏ đính kèm (…)’”</D></div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', opacity: V(f, at(11, 'Nguyên'))}}><H1 size={56}>⭐ Tác vụ theo lịch <span style={{color: TEAL}}>chỉ tạo bản nháp</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 480, display: 'flex', gap: 30}}>{([['📤', 'Tự gửi', at(11, 'gửi', 1)], ['🗑️', 'Tự xóa', at(11, 'xóa')], ['💳', 'Tự thanh toán', at(11, 'thanh')]] as const).map(([e, t, a]) => <div key={t} style={{width: 540, height: 290, borderRadius: 34, background: '#fff', border: `6px solid ${RED}`, textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 110, lineHeight: 1.1}}>{e}</div><H1 size={50} c={RED}>✗ {t}</H1></div>)}</div>
          </Scene>

          {/* 12 ba chế độ */}
          <Scene from={st(12)} to={en(12)}>
            <Hang x={120} y={160} w={1680} h={170} from={st(12) + 4} a={at(12, 'Auto')} c={CAM} n="1" t="Auto (mặc định)" tw={560} size={46}>Làm và dùng kết nối, không hỏi</Hang>
            <Hang x={120} y={360} w={1680} h={170} from={st(12) + 8} a={at(12, 'Manual')} c={TEAL} n="2" t="Manual" tw={560} size={46}>Việc có hậu quả thật</Hang>
            <Hang x={120} y={560} w={1680} h={170} from={st(12) + 12} a={at(12, 'Skip')} c={RED} n="3" t="Skip all approvals" tw={560} size={46}>Đừng chọn</Hang>
          </Scene>

          {/* 13 rà soát */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={58}>Mỗi tháng <span style={{color: U.teal}}>rà một lần</span></H1></div>
            <div style={{position: 'absolute', left: 220, top: 260, width: 1480, display: 'flex', flexDirection: 'column', gap: 30}}><The a={at(13, 'tác')} c={RED} n="✗" t="Không ai đọc → tắt đi" size={52} /><The a={at(13, 'Ghi')} c={TEAL} n="✓" t="Ghi tên người nhận trong lời giao" size={52} /></div>
            <Vien at={at(13, 'có')} x={960} y={700} c="#0e1628" size={48}>Biết nó còn có ích</Vien>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Viết hướng dẫn chung', 'Đủ năm phần', at(14, 'Một')], ['Chạy tay một bản tin', 'Đầu ngày', at(14, 'Hai')], ['Đặt lịch', 'Chạy thử ngay một lần', at(14, 'Ba')]]} hen={at(14, 'Hẹn')} tiep="Bài 14: Project, Skill và lịch" chu={at(14, 'Project')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)), chạy một lần: hướng dẫn chung và ngày chạy được đưa vào phần hệ thống để mô phỏng.<br />Công ty, lịch, email là dữ liệu giả. Ảnh claude.ai chụp tay tháng 11/2026.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(6) - 6} n="1" text="Hướng dẫn chung" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="3" text="Đặt lịch" />
          <Buoc at={st(12) + 4} out={en(13) - 6} n="4" text="An toàn" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
