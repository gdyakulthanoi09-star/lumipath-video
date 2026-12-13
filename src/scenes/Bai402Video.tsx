// Video Làm website trên Desktop 2 (08/12/2026): "Claude Code trên Desktop là gì", theo KICH-BAN-BAI-402.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Bài không có ảnh.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {FONT} from '../lib/tokens';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {V} from './Khung';
import {BLU, CAM, Dau, RED, TEAL, The, TheTo, TIM} from './Kho';
import {card, Cot, Giua, Hang, Hien, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo402.json';
import tlJ from '../timeline402.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Claude Code là gì', 1, 5], ['Chat, Cowork, Code', 6, 9], ['Hiểu lầm, mẹo', 10, 13], ['Tự làm', 14, 14]] as const;

const Viec: React.FC<{a: number; b: number; viec: string; dung: string; vi: string; c: string; e: string}> = ({a, b, viec, dung, vi, c, e}) => {
  const f = useCurrentFrame();
  return <>
    <div style={{position: 'absolute', left: 160, top: 210, width: 1600}}><Hien a={a}><div style={{...card, padding: '26px 34px'}}>
      <Nho size={26}>Bạn cần</Nho>
      <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, color: U.ink, marginTop: 6}}>{viec}</div>
    </div></Hien></div>
    <div style={{position: 'absolute', left: 160, top: 400, width: 1600, display: 'flex', alignItems: 'center', gap: 30, opacity: V(f, b), transform: `translateY(${(1 - V(f, b)) * 20}px)`}}>
      <div style={{...card, padding: '22px 40px', background: c, color: '#fff', fontFamily: FONT, fontSize: 52, fontWeight: 800}}>{e} {dung}</div>
      <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: U.ink}}>{vi}</div>
    </div>
  </>;
};

export type VideoProps = {mcDebug?: boolean};
export const Bai402Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 2 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Claude Code trên Desktop là gì</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>💳 Đã xem bài vibe coding, có gói Claude trả phí</Dau></div>
            <Hang y={390} gap={24}>
              {([['💬', 'Khi nào dùng Chat', at(1, 'chat')], ['🗂️', 'Khi nào dùng Cowork', at(1, 'cowork')], ['💻', 'Khi nào dùng Code', at(1, 'code')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={34} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 2 đường khác */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Muốn có website cho cửa hàng" lon="Đi đường khác" />
            <Hang x={120} y={210} gap={18}>
              <Hien a={at(2, 'thuê')} flex><The a={at(2, 'thuê')} c={RED} n="💸" t="Thuê làm: tốn tiền" size={32} style={{minHeight: 110}} /></Hien>
              <Hien a={at(2, 'tự')} flex><The a={at(2, 'tự')} c={RED} n="⏳" t="Tự học lập trình: quá lâu" size={32} style={{minHeight: 110}} /></Hien>
            </Hang>
            <Hang x={120} y={380} gap={16}>
              {([['🗣️', 'Bạn mô tả bằng tiếng Việt', at(2, 'bạn', 1)], ['🤖', 'Claude viết mã', at(2, 'claude')], ['👆', 'Bạn xem, bấm thử, quyết định', at(2, 'bạn', 2)]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 3 Claude Code là gì */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Khái niệm · làm việc trực tiếp với file trong một thư mục" lon="Claude Code" />
            <Hang x={120} y={220} gap={16}>
              {(['Tạo file', 'Sửa file', 'Chạy thử', 'Tự kiểm tra'] as const).map((t, i) => (
                <Hien key={t} a={at(3, 'tạo') + i * 16} flex><The a={at(3, 'tạo') + i * 16} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={34} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(3, 'thư', 1)} tu="Thư mục" nghia="Ngăn chứa các file trên máy tính" x={120} y={400} w={1680} />
          </Scene>

          {/* 4 tab Code */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Cách dùng" lon="Tab Code trong Claude Desktop" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(4, 'ứng')}><The a={at(4, 'ứng')} c={TEAL} n="🖱️" t="Có sẵn trong ứng dụng, giao diện bấm chuột" size={32} /></Hien>
              <Hien a={at(4, 'không')}><The a={at(4, 'không')} c={BLU} n="✓" t="Không cài thêm công cụ lập trình, không gõ lệnh" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(4, 'terminal')} tu="Terminal (cửa sổ đen)" nghia="Nơi gõ lệnh bằng chữ; khóa này không cần" x={160} y={440} w={1600} />
          </Scene>

          {/* 5 người thợ */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Hình dung" lon="Tư vấn và người thợ" />
            {([['📞', 'Claude trên web', 'Chuyên gia tư vấn qua điện thoại', BLU, at(5, 'claude')], ['🔑', 'Claude Code', 'Người thợ cầm chìa khóa đúng một căn phòng', TEAL, at(5, 'claude', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={360} from={st(5) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={84} />
            ))}
            <Vien at={at(5, 'còn')} x={960} y={640} c={TEAL} size={32}>Thợ làm thật trong phòng, bạn đứng cạnh nhìn và duyệt</Vien>
          </Scene>

          {/* 6–8 chọn chỗ */}
          <Scene from={st(6)} to={en(6)}>
            <Viec a={at(6, 'viết')} b={at(6, 'dùng')} viec="Viết nội dung trang Giới thiệu, hỏi ý tưởng tên tiệm" dung="Chat" vi="Chỉ cần câu trả lời, không cần file" c={BLU} e="💬" />
          </Scene>
          <Scene from={st(7)} to={en(7)}>
            <Viec a={at(7, 'gom')} b={at(7, 'dùng')} viec="Gom 20 hóa đơn thành một bảng Excel" dung="Cowork" vi="Việc văn phòng trên file có sẵn" c={TIM} e="🗂️" />
            <TuMoi a={at(7, 'cowork', 1)} tu="Cowork" nghia="Chế độ Claude làm việc văn phòng với file trên máy bạn" x={160} y={560} w={1600} />
          </Scene>
          <Scene from={st(8)} to={en(8)}>
            <Viec a={at(8, 'dựng')} b={at(8, 'dùng')} viec="Dựng website nhiều trang, sửa dần, đưa lên mạng" dung="Code" vi="Cần thư mục dự án, xem từng thay đổi, chạy thử" c={TEAL} e="💻" />
          </Scene>

          {/* 9 hạn mức */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Cả ba dùng chung" lon="Hạn mức của gói" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(9, 'cả')}><The a={at(9, 'cả')} c={BLU} n="🔗" t="Chat, Cowork, Code chung một hạn mức" size={32} /></Hien>
              <Hien a={at(9, 'dựng')}><The a={at(9, 'dựng')} c={CAM} n="⏱️" t="Dựng website tốn lượt: chia buổi ngắn" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(9, 'hạn', 1)} tu="Hạn mức" nghia="Số lượt dùng gói cho phép trong một khoảng thời gian" x={160} y={440} w={1600} />
          </Scene>

          {/* 10–11 hiểu lầm */}
          <Scene from={st(10)} to={en(11)}>
            <Giua a={st(10) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(10, 'không')}><The a={at(10, 'không')} c={RED} n="✗" t="“Không biết code thì không dùng được Claude Code”" s={f >= at(10, 'sai') ? 'Giao việc bằng tiếng Việt: mô tả rõ, kiểm tra kết quả' : ''} size={34} ss={28} /></Hien>
              <Hien a={at(11, 'claude')}><The a={at(11, 'claude')} c={RED} n="✗" t="“Claude làm xong là dùng được ngay”" s={f >= at(11, 'sai') ? 'Claude có thể sai · bạn bấm thử và chịu trách nhiệm' : ''} size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 12 mẹo */}
          <Scene from={st(12)} to={en(12)}>
            <Giua a={st(12) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🎯', 'Chọn theo đầu ra', 'Câu trả lời: Chat · file văn phòng: Cowork · thư mục mã: Code', TEAL, at(12, 'chọn')], ['⏱️', 'Chia buổi theo hạn mức', 'Xong một trang thì dừng', BLU, at(12, 'chia')], ['📝', 'Ghi chú quyết định', '1–2 dòng mỗi buổi: màu, số trang', TIM, at(12, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={440} from={st(12) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 13 tên nút */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Ứng dụng cập nhật thường xuyên" lon="Tên nút có thể khác" />
            <div style={{position: 'absolute', left: 160, top: 220, width: 1600}}><Hien a={at(13, 'không')}><The a={at(13, 'không')} c={BLU} n="📸" t="Chụp màn hình gửi Claude, hỏi nút tương ứng nằm ở đâu" size={34} /></Hien></div>
          </Scene>

          {/* 14 đến lượt bạn */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Xếp 3 việc của bạn', 'Vào Chat, Cowork hay Code', at(14, 'một')], ['Mở file ghi chú quyết định', 'Cho dự án', at(14, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(14, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: cài ứng dụng Claude và mở tab Code</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(14, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Excel là thương hiệu của Microsoft.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
