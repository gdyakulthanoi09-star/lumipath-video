// Video "Hiểu và dùng" cho Nâng cao 12: Cowork là gì, khác Chat chỗ nào, khi nào dùng, chạy ở đâu, quyền, hạn mức, rồi 5 bước trên màn hình.
// Nguồn: chữ bài nâng cao 11, 12; cảnh 8 từ trang hỗ trợ "Get started with Claude Cowork" (đọc 27/11/2026). Ảnh: ảnh chụp tay có sẵn trong bài.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, V} from './Khung';
import {Anh, BLU, CAM, Dau, Hang, Ket, RED, TEAL, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo141.json';
import tlJ from '../timeline141.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 2], ['Khi nào, gói nào', 3, 4], ['Mở, chạy ở đâu', 5, 6], ['Quyền, hạn mức', 7, 8], ['Năm bước', 9, 14], ['Tự làm', 15, 15]] as const;
const the = (c: string): React.CSSProperties => ({borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', boxSizing: 'border-box'});
const win = (s: number) => [[s, 0.98, 0, 0, 0, 0], [s + 20, 1, 0, 0, 0, 0]] as [number, number, number, number, number, number][];

export type VideoProps = {mcDebug?: boolean};
export const Bai141Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 chat trả lời, cowork làm việc */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={12} khoa="Hiểu và dùng · Nâng cao" t="Cowork là gì, dùng thế nào" />
            <div style={{position: 'absolute', left: 120, top: 230, width: 620, height: 400, ...the(BLU), textAlign: 'center', paddingTop: 40, opacity: V(f, at(1, 'Chatbot')), transform: `scale(${S(f, at(1, 'Chatbot'))})`}}><div style={{fontSize: 120, lineHeight: 1.1}}>💬</div><H1 size={52} c={BLU}>Chat</H1><Nho size={36} c={U.ink}>Trả lời một câu hỏi</Nho></div>
            <div style={{position: 'absolute', left: 800, top: 230, width: 1000, height: 400, ...the(TEAL), padding: '36px 44px', opacity: V(f, at(1, 'Cowork')), transform: `scale(${S(f, at(1, 'Cowork'))})`}}><H1 size={52} c={TEAL}>🧑‍💼 Cowork: nhận cả một việc</H1><Nho size={34} c={U.ink}>Một tác tử (agent)</Nho>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 26}}>{([['🎯 Nhận mục tiêu', at(1, 'nhận', 1)], ['🔀 Tự chia bước', at(1, 'chia')], ['🧰 Dùng công cụ', at(1, 'dùng')], ['✅ Tự kiểm', at(1, 'kiểm')], ['🏁 Làm tới xong', at(1, 'làm')]] as const).map(([t, a]) => <Dau key={t} a={a} c={TEAL} size={36}>{t}</Dau>)}</div></div>
          </Scene>

          {/* 2 hơn chat ở đâu */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={56}>Hơn Chat <span style={{color: TEAL}}>ở đâu?</span></H1></div>
            <Vien at={at(2, 'vẫn')} x={960} y={250} c="#0e1628" size={40}>Dán 20 hóa đơn vào Chat: Claude vẫn tính đúng</Vien>
            <TheTo x={120} y={360} w={540} h={400} from={st(2) + 6} a={at(2, 'khỏi')} c={BLU} e="🙌" t="Khỏi dán" s="Trỏ vào thư mục là xong" size={46} es={130} />
            <TheTo x={690} y={360} w={540} h={400} from={st(2) + 10} a={at(2, 'PDF')} c={CAM} e="🧾" t="Đọc PDF, ảnh chụp" s="Không cần chép chữ ra" size={44} es={130} />
            <TheTo x={1260} y={360} w={540} h={400} from={st(2) + 14} a={at(2, 'tạo')} c={TEAL} e="📊" t="Ra file mới" s="Excel, Word, báo cáo" size={46} es={130} />
          </Scene>

          {/* 3 khi nào dùng */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={56}>Khi nào dùng?</H1></div>
            <Hang x={120} y={250} w={1680} h={140} from={st(3) + 4} a={at(3, 'nhiều')} c={TEAL} n="✓" t="Nhiều bước" tw={420} size={40}>Đọc, tính, ghi ra file</Hang>
            <Hang x={120} y={410} w={1680} h={140} from={st(3) + 8} a={at(3, 'file')} c={TEAL} n="✓" t="Nhiều file" tw={420} size={40}>Cả thư mục hóa đơn, báo cáo</Hang>
            <Hang x={120} y={570} w={1680} h={140} from={st(3) + 12} a={at(3, 'lặp')} c={TEAL} n="✓" t="Lặp theo lịch" tw={420} size={40}>Báo cáo mỗi sáng thứ Hai</Hang>
            <Vien at={at(3, 'Hỏi')} x={960} y={800} c={BLU} size={44}>💬 Hỏi nhanh một câu: cứ dùng Chat</Vien>
          </Scene>

          {/* 4 cần gói trả phí */}
          <Scene from={st(4)} to={en(4)}>
            <Cua url="claude.ai" win={win(st(4))} cam={[[st(4), 1, 720, 405], [at(4, 'hộp') - 6, 1, 720, 405], [at(4, 'hộp') + 12, 1.35, 720, 560]]} cur={[[st(4) + 4, 1100, 300], [at(4, 'miễn') + 4, 860, 69], [at(4, 'hộp') + 8, 968, 733]]} clicks={[]} spots={[]}><Anh src="bai141/01.jpg" /></Cua>
            <Vien at={at(4, 'Cowork')} x={1560} y={120} c={CAM} size={40}>💳 Cần gói trả phí</Vien>
          </Scene>

          {/* 5 mở ở đâu */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={56}>Mở ở đâu?</H1></div>
            <Khoi x={120} y={220} w={1020} h={460} at={at(5, 'mới')} c={TEAL}><H1 size={42} c={TEAL}>Giao diện mới</H1><Nho size={32} c={U.ink}>Chat và Cowork dùng chung một ô nhập</Nho><div style={{marginTop: 34, opacity: V(f, at(5, 'chung'))}}><Hoi size={34}>Đọc 5 hóa đơn trong thư mục, gộp thành một file Excel…</Hoi></div><div style={{marginTop: 30, opacity: V(f, at(5, 'tự'))}}><Dau a={at(5, 'tự')} c={TEAL} size={34}>→ Claude tự lên kế hoạch</Dau></div></Khoi>
            <Khoi x={1190} y={220} w={610} h={460} at={at(5, 'cũ')} c={CAM}><H1 size={42} c={CAM}>Giao diện cũ</H1><Nho size={32} c={U.ink}>Bấm nút trước khi giao</Nho><div style={{marginTop: 50, textAlign: 'center', opacity: V(f, at(5, 'nút'))}}><span style={{display: 'inline-block', padding: '18px 54px', borderRadius: 999, border: `4px solid ${CAM}`, fontSize: 48, fontWeight: 700, color: CAM, transform: `scale(${S(f, at(5, 'nút'))})`}}>Cowork</span></div></Khoi>
          </Scene>

          {/* 6 chạy ở đâu */}
          <Scene from={st(6)} to={en(6)}>
            <Cua url="claude.ai" win={win(st(6))} cam={[[st(6), 1, 720, 405], [at(6, 'cộng') - 4, 1, 720, 405], [at(6, 'cộng') + 12, 1.55, 800, 560]]} cur={[[st(6) + 4, 900, 250], [at(6, 'cộng') + 4, 558, 497], [at(6, 'Devices') + 6, 620, 684]]} clicks={[at(6, 'cộng') + 8, at(6, 'Devices') + 10]} spots={[]}><Anh src="bai33/03.jpg" /></Cua>
            <div style={{position: 'absolute', left: 160, top: 120, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}><Dau a={at(6, 'gập')} c={TEAL} size={34}>☁️ Pro, Max, Ultra: gập máy vẫn chạy</Dau><Dau a={at(6, 'Desktop')} c={CAM} size={34}>💻 Cần file trên máy: mở Desktop</Dau></div>
          </Scene>

          {/* 7 chế độ cho phép */}
          <Scene from={st(7)} to={en(7)}>
            <Cua url="claude.ai" win={win(st(7))} cam={[[st(7), 1, 720, 405], [at(7, 'Manual') - 10, 1, 720, 405], [at(7, 'Manual') + 4, 1.9, 1000, 600]]} cur={[[st(7) + 4, 700, 250], [at(7, 'Manual') + 2, 1120, 606], [at(7, 'Auto') + 4, 1120, 668], [at(7, 'Manual', 1) + 2, 1120, 606]]} clicks={[at(7, 'Manual', 1) + 6]} spots={[]}><Anh src="bai33/02.jpg" h={1490} /></Cua>
            <Vien at={at(7, 'Lần')} x={960} y={820} c={TEAL} size={44}>Lần đầu: chọn Manual</Vien>
          </Scene>

          {/* 8 hạn mức */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={54}>Một điều nên biết: <span style={{color: CAM}}>hạn mức</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 220, width: 1680, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 80}}>{([['Hỏi nhanh', 1, BLU, at(8, 'hỏi')], ['Việc nhiều bước', 5, CAM, at(8, 'nhiều')]] as const).map(([t, n, c, a]) => <div key={t} style={{textAlign: 'center', opacity: V(f, a)}}><div style={{display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'flex-end', height: 150}}>{Array.from({length: n}, (_, i) => <div key={i} style={{width: 60, height: 60 + i * 18, borderRadius: 14, background: c, opacity: V(f, a + i * 5)}} />)}</div><H1 size={40} c={c} style={{marginTop: 14}}>{t}</H1></div>)}</div>
            <Vien at={at(8, 'tốn')} x={960} y={500} c="#0e1628" size={40}>Mỗi bước đều dùng hạn mức</Vien>
            <div style={{position: 'absolute', left: 120, top: 600, width: 1680, display: 'flex', justifyContent: 'center', gap: 30}}><Dau a={at(8, 'Gom')} c={TEAL} size={40}>🧺 Việc liên quan: gom một lần giao</Dau><Dau a={at(8, 'khác')} c={BLU} size={40}>🆕 Việc khác hẳn: cuộc mới</Dau></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', opacity: V(f, st(8) + 20)}}><Nho size={24} c="#6b7684">Nguồn: support.claude.com, “Get started with Claude Cowork”, đọc ngày 27/11/2026</Nho></div>
          </Scene>

          {/* 9 năm bước */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center'}}><H1 size={56}>Giờ làm thật: <span style={{color: TEAL}}>năm bước</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 300, width: 1680, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>{([['1', '📁', 'Thư mục', BLU, at(9, 'chuẩn')], ['2', '✍️', 'Giao việc', TIM, at(9, 'giao')], ['3', '🗒️', 'Duyệt kế hoạch', CAM, at(9, 'duyệt')], ['4', '⏳', 'Để chạy', BLU, at(9, 'để')], ['5', '🔍', 'Kiểm file', TEAL, at(9, 'kiểm')]] as const).map(([n, e, t, c, a]) => <div key={n} style={{width: 312, height: 340, ...the(c), textAlign: 'center', paddingTop: 34, opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={70} c={c}>{n}</H1><div style={{fontSize: 80, lineHeight: 1.2}}>{e}</div><H1 size={36}>{t}</H1></div>)}</div>
          </Scene>

          {/* 10 thư mục */}
          <Scene from={st(10)} to={en(10)}>
            <TheTo x={120} y={170} w={540} h={460} from={st(10) + 6} a={at(10, 'Mỗi')} c={BLU} e="📁" t="Một việc, một thư mục" s="Chỉ chứa file của việc đó" size={40} es={150} />
            <TheTo x={690} y={170} w={540} h={460} from={st(10) + 10} a={at(10, 'Lần')} c={CAM} e="📑" t="Lần đầu: bản sao" s="File gốc để nguyên" size={46} es={150} />
            <TheTo x={1260} y={170} w={540} h={460} from={st(10) + 14} a={at(10, 'Không')} c={RED} e="🔐" t="Không để dữ liệu mật" s="Căn cước, mật khẩu" size={44} es={150} />
          </Scene>

          {/* 11 giao việc */}
          <Scene from={st(11)} to={en(11)}>
            <Cua url="claude.ai" win={win(st(11))} cam={[[st(11), 1, 720, 405], [at(11, 'vào') - 6, 1, 720, 405], [at(11, 'vào') + 12, 1.5, 860, 520], [at(11, 'Thêm') - 6, 1.5, 860, 520], [at(11, 'Thêm') + 12, 1.5, 860, 600]]} cur={[[st(11) + 4, 1000, 250], [at(11, 'vào') + 4, 600, 500], [at(11, 'xử') + 4, 600, 521], [at(11, 'ra') + 4, 600, 563], [at(11, 'sửa') + 4, 640, 605], [at(11, 'nêu') + 4, 700, 626]]} clicks={[]} spots={[]}><Anh src="bai141/02.jpg" /></Cua>
          </Scene>

          {/* 12 hỏi lại */}
          <Scene from={st(12)} to={en(12)}>
            <Cua url="claude.ai" win={win(st(12))} cam={[[st(12), 1, 720, 405], [at(12, 'hỏi') - 4, 1, 720, 405], [at(12, 'hỏi') + 14, 1.6, 864, 500], [at(12, 'Something') + 8, 1.6, 864, 560]]} cur={[[st(12) + 4, 900, 250], [at(12, 'hỏi') + 4, 700, 566], [at(12, 'Recommended') + 4, 860, 606], [at(12, 'Something') + 4, 640, 715]]} clicks={[at(12, 'Recommended') + 8]} spots={[]}><Anh src="bai34/02.jpg" y={-65} /></Cua>
          </Scene>

          {/* 13 để chạy */}
          <Scene from={st(13)} to={en(13)}>
            <Cua url="claude.ai" win={win(st(13))} cam={[[st(13), 1, 720, 405], [at(13, 'Bấm') - 8, 1, 720, 405], [at(13, 'Bấm') + 12, 1.6, 580, 300]]} cur={[[st(13) + 4, 900, 250], [at(13, 'Bấm') + 4, 470, 158], [at(13, 'xem') + 8, 600, 420]]} clicks={[at(13, 'Bấm') + 8]} spots={[]}><Anh src="bai34/03.jpg" h={722} /></Cua>
            <div style={{position: 'absolute', left: 1130, top: 690, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}><Dau a={at(13, 'nền')} c={TEAL} size={42}>☕ Làm việc khác</Dau><Dau a={at(13, 'lệch')} c={CAM} size={42}>✍️ Lệch: gõ thêm, không hủy</Dau></div>
          </Scene>

          {/* 14 kiểm */}
          <Scene from={st(14)} to={en(14)}>
            <Cua url="claude.ai" win={win(st(14))} cam={[[st(14), 1, 720, 405], [at(14, 'Tổng') - 4, 1, 720, 405], [at(14, 'Tổng') + 12, 1.5, 900, 560], [at(14, 'Mã') - 6, 1.5, 900, 560], [at(14, 'Mã') + 12, 1.8, 520, 240], [at(14, 'vàng') + 8, 1.8, 1035, 240]]} cur={[[st(14) + 4, 700, 520], [at(14, 'Mã') + 4, 552, 222], [at(14, 'vàng') + 10, 1200, 222]]} clicks={[]} spots={[]}><Anh src="bai34/04.jpg" /></Cua>
            <Vien at={at(14, 'đoán')} x={960} y={790} c={U.teal} size={46}>Không đoán một con số nào</Vien>
          </Scene>

          {/* 15 tự làm */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Tải năm hóa đơn mẫu', 'Ở bài Nâng cao 12', at(15, 'Một')], ['Giao đủ ba phần', 'Chọn Manual', at(15, 'Hai')], ['Dò ba dòng', 'Với file gốc', at(15, 'Ba', 1)]]} hen={at(15, 'Ra')} tiep="Bài 13: Cowork tự chạy mỗi sáng" chu={at(15, 'Cowork')} ghi={<>Ảnh claude.ai chụp tay tháng 11/2026, lấy từ bài Nâng cao 11, 12. Hóa đơn là dữ liệu giả.<br />Cảnh 8 theo trang hỗ trợ chính thức của Anthropic, đọc ngày 27/11/2026.</>} />
          </Scene>

          <Buoc at={st(10) + 4} out={en(10) - 6} n="1" text="Thư mục" />
          <Buoc at={st(11) + 4} out={en(11) - 6} n="2" text="Giao việc" />
          <Buoc at={st(12) + 4} out={en(12) - 6} n="3" text="Duyệt" />
          <Buoc at={st(13) + 4} out={en(13) - 6} n="4" text="Để chạy" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="5" text="Kiểm" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
