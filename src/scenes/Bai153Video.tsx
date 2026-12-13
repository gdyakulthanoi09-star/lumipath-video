// Video Nâng cao 24 (13/12/2026): "Claude Duet: trợ lý chủ động đọc email, lịch và đề xuất việc", theo KICH-BAN-BAI-153.md.
// Giọng Google Chirp 3 HD "Puck" để canh mốc (chờ ElevenLabs). Đoạn quay OBS chủ dự án quay 13/12/2026, cắt bằng cat-doan-bai153.sh;
// chỗ có email dùng ảnh tĩnh đã làm mờ (bai153/0N-*.webp, chép từ lumipath-kit/public/content-images/claude-duet-tro-ly-chu-dong).
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {V} from './Khung';
import {BLU, CAM, Dau, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import {Anh, Hl, TuMoi} from './KhungUD';
import voJ from '../vo153.json';
import tlJ from '../timeline153.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Hiểu', 1, 3], ['Bật Duet', 4, 6], ['Làm thật', 7, 13], ['Tự làm', 14, 16]] as const;
const card = {background: '#fff', borderRadius: 28, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', boxSizing: 'border-box'} as const;
const Chips: React.FC<{items: readonly (readonly [string, number, string])[]}> = ({items}) => (
  <div style={{position: 'absolute', left: 160, right: 160, top: 64, display: 'flex', gap: 18, flexWrap: 'wrap'}}>
    {items.map(([t, a, c]) => <Dau key={t} a={a} c={c} size={30}>{t}</Dau>)}
  </div>
);
// Khung quay màn hình: đoạn cắt 1280x682 (bản quay 1364x726 bỏ thanh tác vụ)
const W = 1300, IH = (W * 682) / 1280;
const Q: React.FC<{n: number; src: string; sec: number}> = ({n, src, sec}) => {
  const f = useCurrentFrame();
  const from = st(n), to = en(n);
  const rate = Math.min(3, Math.max(0.6, (sec * 30) / Math.max(1, to - from)));
  return (
    <div style={{...card, position: 'absolute', left: 310, top: 182, width: W, height: IH + 40, overflow: 'hidden', opacity: V(f, from + 2), border: '1px solid #dde3ea'}}>
      <div style={{height: 40, background: '#f1f3f6', display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 20, fontSize: 20, color: '#5b6573'}}>
        <span style={{width: 12, height: 12, borderRadius: 6, background: '#f26b5b'}} /><span style={{width: 12, height: 12, borderRadius: 6, background: '#f5bf4f'}} /><span style={{width: 12, height: 12, borderRadius: 6, background: '#5fc454'}} />
        <span style={{marginLeft: 18}}>Claude Desktop</span>
        <span style={{marginLeft: 'auto', marginRight: 20, fontSize: 17}}>Quay màn hình thật · 13/12/2026</span>
      </div>
      <Sequence from={from} durationInFrames={Math.max(1, to - from)} layout="none">
        <OffthreadVideo src={staticFile(`bai153/${src}.mp4`)} playbackRate={rate} muted style={{width: W, height: IH, display: 'block'}} />
      </Sequence>
    </div>
  );
};
// Ảnh chụp 1364x726 thu về rộng 1300: toạ độ Hl = gốc × 0.953
const A: React.FC<{n: number; src: string; children?: React.ReactNode}> = ({n, src, children}) => <Anh src={`bai153/${src}.webp`} a={st(n) + 2} x={310} y={168} w={1300} h={693} iw={1300}>{children}</Anh>;

export type VideoProps = {mcDebug?: boolean};
export const Bai153Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, ba lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 24 · Kỹ năng dùng Claude: nâng cao</Nho><H1 size={54}>Claude Duet: trợ lý chủ động đọc email, lịch và đề xuất việc</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'gmail')} c={BLU} size={36}>👤 Đã nối Gmail, Drive với Claude</Dau></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 460, display: 'flex', gap: 30}}>
              {([['1', 'Bật Duet an toàn', at(1, 'toàn'), BLU], ['2', 'Duyệt việc Duet đề xuất', at(1, 'duyệt'), TEAL], ['3', 'Trang tự cập nhật mỗi tối', at(1, 'tối'), CAM]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 2 chat thường / Duet */}
          <Scene from={st(2)} to={en(2)}>
            <TheTo x={200} y={170} w={720} h={500} from={st(2) + 4} a={at(2, 'nhắn')} c={BLU} e="💬" t="Chat thường" s="Claude chỉ làm khi bạn nhắn" size={46} es={120} />
            <TheTo x={1000} y={170} w={720} h={500} from={st(2) + 8} a={at(2, 'trợ')} c={TIM} e="🧑‍💼" t="Claude Duet" s="Như trợ lý mới: tự đọc hộp thư, lịch, rồi đề xuất việc" size={46} es={120} />
            <Vien at={at(2, 'gật')} x={1360} y={760} c={TEAL} size={36}>Bạn đồng ý, Duet mới làm</Vien>
          </Scene>

          {/* 3 gói, tín dụng */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st(3) + 4)}}><H1 size={52}>Ai dùng được, <span style={{color: CAM}}>tốn bao nhiêu</span></H1></div>
            <TheTo x={200} y={230} w={720} h={420} from={st(3) + 6} a={at(3, 'gói')} c={BLU} e="🗓️" t="Từ 10/12/2026" s="Gói Pro, Max, Ultra, Team" size={42} es={110} />
            <TheTo x={1000} y={230} w={720} h={420} from={st(3) + 10} a={at(3, 'trăm')} c={TEAL} e="🎟️" t="500 USD mỗi tuần" s="Tín dụng riêng cho Duet, đến 08/01/2027" size={42} es={110} />
            <Vien at={at(3, 'trừ')} x={960} y={740} c={TEAL} size={38}>Không trừ vào hạn mức 5 giờ và hạn mức tuần</Vien>
            <TuMoi a={at(3, 'anthropic')} tu="Tín dụng (credit)" nghia="Khoản Anthropic cho dùng thử, Duet tiêu vào đó trước" x={1440} y={735} w={440} />
          </Scene>

          {/* 4 bật Duet, màn giới thiệu */}
          <Scene from={st(4)} to={en(4)}>
            <Q n={4} src="gioi-thieu" sec={18} />
            <Chips items={[['Thanh bên → Claude Duet', at(4, 'bấm'), U.ink], ['Máy tính: tiếp tục trong ứng dụng', at(4, 'máy'), BLU], ['Thấy việc · làm khi vắng · hỏi khi cần', at(4, 'thấy'), TIM]]} />
            <Vien at={at(4, 'nút')} x={1400} y={870} c={BLU} size={30}>Nút: Or continue in the desktop app</Vien>
          </Scene>

          {/* 5 cách Duet dùng dữ liệu */}
          <Scene from={st(5)} to={en(5)}>
            <A n={5} src="07-cach-dung-du-lieu">
              <Hl a={at(5, 'trò')} b={at(5, 'gửi')} x={462} w={376} y={279} h={60} c={RED} />
              <Hl a={at(5, 'gửi')} b={at(5, 'công')} x={462} w={376} y={382} h={60} c={RED} />
              <Hl a={at(5, 'công')} x={462} w={376} y={443} h={104} c={TEAL} />
            </A>
            <Vien at={at(5, 'mặc')} x={1400} y={870} c={TEAL} size={34}>Projects: chỉ bật đúng cái cần</Vien>
            <TuMoi a={at(5, 'phiên', 1)} tu="Phiên lập trình" nghia="Các lần bạn dùng Claude Code để viết mã" x={1300} y={92} />
          </Scene>

          {/* 6 chọn kết nối, cảnh báo */}
          <Scene from={st(6)} to={en(6)}>
            <A n={6} src="04-chon-ket-noi">
              <Hl a={at(6, 'dòng')} b={at(6, 'giữ')} x={474} w={350} y={538} h={46} c={RED} />
              <Hl a={at(6, 'giữ')} x={458} w={376} y={310} h={210} c={TEAL} />
            </A>
            {f < at(6, 'plugins') ? <Vien at={at(6, 'ngân')} x={1400} y={870} c={RED} size={34}>Kết nối ngân hàng: gỡ trước</Vien> : <Vien at={at(6, 'plugins')} x={1400} y={870} c={BLU} size={34}>Gỡ ở trang Plugins (thanh bên)</Vien>}
            <TuMoi a={at(6, 'kết', 0)} b={at(6, 'dòng')} tu="Kết nối (Connector)" nghia="Cầu nối cho Claude đọc và làm trong ứng dụng của bạn" x={1300} y={40} />
          </Scene>

          {/* 7 Everything */}
          <Scene from={st(7)} to={en(7)}>
            <Q n={7} src="everything" sec={28} />
            <Chips items={[['Duet tự viết về công việc của bạn', at(7, 'viết'), U.ink], ['Thẻ nguồn để bấm xem', at(7, 'nguồn'), BLU], ['Mọi email qua bạn duyệt', at(7, 'duyệt'), TEAL]]} />
            <TuMoi a={at(7, 'ô')} tu="Thẻ nguồn" nghia="Ô màu mang tên email, file; bấm để mở chỗ Duet đã đọc" x={1380} y={760} w={500} />
          </Scene>

          {/* 8 Tasks đề xuất */}
          <Scene from={st(8)} to={en(8)}>
            <Q n={8} src="tasks" sec={20} />
            <Chips items={[['Tasks → Suggested', at(8, 'suggested'), U.ink], ['Dựa vào email nào · bước định làm', at(8, 'dựa'), BLU], ['Đọc xong mới Start task', at(8, 'start'), CAM]]} />
            <TuMoi a={at(8, 'danh')} tu="Tasks · Suggested" nghia="Danh sách việc · việc Duet gợi ý; Start task là nút giao việc" x={1380} y={760} w={500} />
          </Scene>

          {/* 9 thư nháp, Send, theo dõi */}
          <Scene from={st(9)} to={en(9)}>
            <A n={9} src="03-email-da-gui">
              <Hl a={at(9, 'nháp')} b={at(9, 'send')} x={430} w={441} y={71} h={275} c={BLU} />
              <Hl a={at(9, 'send')} b={at(9, 'watch')} x={719} w={136} y={382} h={35} c={RED} />
              <Hl a={at(9, 'watch')} x={998} w={147} y={492} h={58} c={TEAL} />
            </A>
            {f < at(9, 'làm') ? <Vien at={at(9, 'thật')} x={1400} y={870} c={RED} size={34}>Send là gửi thật, không thu hồi</Vien> : <Vien at={at(9, 'làm')} x={1400} y={870} c={TEAL} size={34}>Đúng: Duet báo khi có thư trả lời</Vien>}
          </Scene>

          {/* 10 Make */}
          <Scene from={st(10)} to={en(10)}>
            {f < at(10, 'lần') ? <A n={10} src="05-make-mau"><Hl a={at(10, 'mẫu')} x={290} w={1004} y={271} h={159} c={TIM} /></A> : <Q n={10} src="make" sec={17} />}
            <Chips items={[['Make: trang, tài liệu, bảng tính', at(10, 'make'), U.ink], ['Mẫu có sẵn', at(10, 'mẫu'), TIM], ['Ghi chú họp · mỗi tối · ghim', at(10, 'ghim'), TEAL]]} />
            <TuMoi a={at(10, 'chạy', 1)} tu="Lịch chạy tự động (routine)" nghia="Việc Duet tự làm lại theo giờ đã hẹn" x={1380} y={720} w={500} />
          </Scene>

          {/* 11 trang Ghi chú họp */}
          <Scene from={st(11)} to={en(11)}>
            <Q n={11} src="ghi-chu-hop" sec={18} />
            <Chips items={[['Ready for review', at(11, 'ready'), TEAL], ['Tài liệu gõ ghi chú được', at(11, 'gõ'), BLU], ['Tự cập nhật · giữ ghi chú cũ', at(11, 'giữ'), CAM]]} />
            <TuMoi a={at(11, 'nghĩa')} tu="Ready for review" nghia="Đã xong, chờ bạn xem và bấm dấu tích để nhận" x={1380} y={760} w={500} />
          </Scene>

          {/* 12 việc chạy nền */}
          <Scene from={st(12)} to={en(12)}>
            <Q n={12} src="ban-banh" sec={30} />
            <Chips items={[['Việc dài chạy nền', at(12, 'nền'), U.ink], ['Rời đi được, việc nằm trong Tasks', at(12, 'rời'), BLU], ['[TÊN TIỆM] để bạn tự điền', at(12, 'điền'), TEAL]]} />
          </Scene>

          {/* 13 chi phí, tạm dừng */}
          <Scene from={st(13)} to={en(13)}>
            <Q n={13} src="usage" sec={8} />
            <Chips items={[['Settings → Usage', at(13, 'usage'), U.ink], ['Claude Duet credit · trần 24 giờ', at(13, 'credit'), TEAL], ['Đi vắng: ngắt Gmail trước', at(13, 'ngắt'), RED]]} />
            <Vien at={at(13, 'góc')} x={1400} y={870} c={BLU} size={30}>Settings: bấm tên tài khoản, góc dưới trái</Vien>
          </Scene>

          {/* 14 hiểu lầm, mẹo */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: V(f, st(14) + 4)}}><H1 size={52}>Hai <span style={{color: RED}}>hiểu lầm</span>, ba <span style={{color: TEAL}}>mẹo</span></H1></div>
            <TheTo x={160} y={200} w={780} h={300} from={st(14) + 4} a={at(14, 'một')} c={RED} e="🙈" t="“Duet chỉ đọc email, lịch”" s="Duet đọc cả lịch sử trò chuyện" size={38} es={90} />
            <TheTo x={980} y={200} w={780} h={300} from={st(14) + 8} a={at(14, 'hai', 1)} c={RED} e="💸" t="“Tín dụng miễn phí mãi”" s="Khuyến mãi, hết hạn 08/01/2027" size={38} es={90} />
            <div style={{position: 'absolute', left: 160, right: 160, top: 560, display: 'flex', gap: 24}}>
              {([['Nối ít, nối đúng', at(14, 'nối')], ['Sửa Duet như sửa nhân viên mới', at(14, 'sửa')], ['Giữ thông báo trên điện thoại', at(14, 'thông')]] as const).map(([t, a]) => (
                <div key={t} style={{...card, flex: 1, padding: '24px 26px', borderLeft: `10px solid ${TEAL}`, opacity: V(f, a)}}><Nho size={32} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 15 áp dụng */}
          <Scene from={st(15)} to={en(15)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Áp dụng cho <span style={{color: TEAL}}>việc của bạn</span></H1></div>
            <TheTo x={120} y={240} w={540} h={420} from={st(15) + 4} a={at(15, 'sáng')} c={BLU} e="☀️" t="Mở Tasks mỗi sáng" s="Ghi lại đề xuất đúng, sai" size={40} es={110} />
            <TheTo x={690} y={240} w={540} h={420} from={st(15) + 8} a={at(15, 'thư')} c={TEAL} e="✉️" t="Thư hay quên trả lời" s="Để Duet soạn nháp, bạn duyệt" size={40} es={110} />
            <TheTo x={1260} y={240} w={540} h={420} from={st(15) + 12} a={at(15, 'mẫu')} c={CAM} e="🔁" t="Một mẫu Make" s="cho việc lặp lại hằng ngày" size={40} es={110} />
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={TOTAL + 30} noOut>
            <Ket viec={[['Bật Duet', 'Đọc kỹ màn dữ liệu và màn kết nối', at(16, 'một')], ['Duyệt một việc đề xuất', 'Đọc bản nháp trước khi gửi', at(16, 'hai')], ['Trang Ghi chú họp', 'Tự cập nhật mỗi tối', at(16, 'ba')]]} hen={at(16, 'làm', 0)} tiep="Khóa Làm website với Claude Code trên Desktop" chu={at(16, 'sẵn')} ghi={<>Đoạn quay do Lumipath quay ngày 13/12/2026 trên gói Pro, email đã làm mờ. Giao diện Claude Duet có thể đổi.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(6) - 6} n="1" text="Bật Duet" />
          <Buoc at={st(7) + 4} out={en(13) - 6} n="2" text="Làm thật" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
