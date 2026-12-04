// Video Cơ bản 3 bản 2 (04/12/2026): "Trò chuyện với Claude: giao diện và điều hướng", theo KICH-BAN-V2/CB-03.md (= KICH-BAN-BAI-3.md).
// Giọng Google Chirp 3 HD "Puck" (giong-google.py). Đoạn quay màn hình thật do chủ dự án quay 29/11/2026 (quay/CB03-*), cắt và làm mờ
// cột trái bằng cat-doan-bai3.sh. Bản 1 (cửa sổ mô phỏng, giọng ElevenLabs) lưu ở luu-ma-cu/Bai3Video-v1.tsx.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {V} from './Khung';
import {BLU, CAM, Dau, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import {Quay} from './Bai133Video';
import voJ from '../vo3.json';
import tlJ from '../timeline3.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 2], ['Màn hình', 3, 4], ['Gửi file', 5, 5], ['Sửa', 6, 6], ['Tìm lại', 7, 8], ['Tự làm', 9, 11]] as const;
const card = {background: '#fff', borderRadius: 28, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', boxSizing: 'border-box'} as const;
const Chips: React.FC<{items: readonly (readonly [string, number, string])[]}> = ({items}) => (
  <div style={{position: 'absolute', left: 160, right: 160, top: 70, display: 'flex', gap: 18, flexWrap: 'wrap'}}>
    {items.map(([t, a, c]) => <Dau key={t} a={a} c={c} size={30}>{t}</Dau>)}
  </div>
);

export type VideoProps = {mcDebug?: boolean};
export const Bai3Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, bốn lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 3 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={54}>Trò chuyện với Claude: giao diện và điều hướng</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260}}><Dau a={8} c={BLU} size={36}>👤 Vừa có tài khoản Claude</Dau></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 460, display: 'flex', gap: 26}}>
              {([['1', 'Mở cuộc mới đúng lúc', 'mở', BLU], ['2', 'Gửi file', 'gửi', TEAL], ['3', 'Sửa câu trả lời', 'sửa', TIM], ['4', 'Tìm lại việc cũ', 'tìm', CAM]] as const).map(([n, t, w, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, at(1, w)), transform: `translateY(${(1 - V(f, at(1, w))) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 2 một cuộc trò chuyện = một buổi làm việc */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st(2) + 4)}}><H1 size={52}>Một cuộc trò chuyện = <span style={{color: TEAL}}>một buổi làm việc</span></H1></div>
            <TheTo x={160} y={220} w={760} h={480} from={st(2) + 6} a={at(2, 'nhớ')} c={TEAL} e="🧠" t="Trong cùng buổi" s="Claude nhớ những gì hai bên đã nói" size={44} es={120} />
            <TheTo x={1000} y={220} w={760} h={480} from={st(2) + 10} a={at(2, 'sang')} c={CAM} e="🆕" t="Sang buổi mới" s="Bắt đầu lại từ đầu" size={44} es={120} />
          </Scene>

          {/* 3 bốn thứ cần biết trên màn hình (CB03-1) */}
          <Scene from={st(3)} to={en(3)}>
            <Quay from={st(3)} to={en(3)} src="bai3/giao-dien.mp4" sec={15} y={170} />
            <Chips items={[['＋ New: mở cuộc mới', at(3, 'new'), BLU], ['Ô nhập tin nhắn', at(3, 'nhập'), TEAL], ['Dấu cộng: gửi file', at(3, 'cộng'), TIM], ['🔍 Search: tìm lại', at(3, 'search'), CAM]]} />
          </Scene>

          {/* 4 khi nào bấm New, xin bản tóm tắt (CB03-3b) */}
          <Scene from={st(4)} to={en(4)}>
            <Quay from={st(4)} to={en(4)} src="bai3/tom-tat.mp4" sec={16} y={170} />
            <Chips items={[['Bấm New khi: việc khác hẳn, hoặc trò chuyện quá dài', at(4, 'new'), BLU], ['Trước khi bỏ: xin bản tóm tắt 5 dòng', at(4, 'tóm'), TEAL]]} />
          </Scene>

          {/* 5 gửi file (CB03-2b) */}
          <Scene from={st(5)} to={en(5)}>
            <Quay from={st(5)} to={en(5)} src="bai3/gui-file.mp4" sec={23} y={170} />
            <Chips items={[['＋ → Upload or add files', at(5, 'upload'), BLU], ['Thấy thẻ tên file trong ô nhập rồi mới gửi', at(5, 'thẻ'), TEAL]]} />
            <Vien at={at(5, 'chưa')} x={960} y={900} c={RED} size={34}>Chưa thấy thẻ = Claude chưa nhận file</Vien>
          </Scene>

          {/* 6 sửa câu hỏi, viết lại (CB03-2b) */}
          <Scene from={st(6)} to={en(6)}>
            <Quay from={st(6)} to={en(6)} src="bai3/sua-thu-lai.mp4" sec={34} y={170} />
            <Chips items={[['✏️ Bút chì: sửa câu hỏi', at(6, 'bút'), TIM], ['🔄 Mũi tên vòng: viết bản khác', at(6, 'vòng'), BLU]]} />
            <Vien at={at(6, 'muốn')} x={960} y={900} c={TEAL} size={34}>Muốn tốt hơn: sửa câu hỏi</Vien>
          </Scene>

          {/* 7 tìm lại, ghim, đặt tên (CB03-2b) */}
          <Scene from={st(7)} to={en(7)}>
            <Quay from={st(7)} to={en(7)} src="bai3/doi-ten.mp4" sec={26} y={170} />
            <Chips items={[['🔍 Search: gõ từ khóa', at(7, 'search'), CAM], ['📌 Ghim việc hay dùng', at(7, 'ghim'), BLU], ['Tên: việc – khách – tháng', at(7, 'quy'), TEAL]]} />
          </Scene>

          {/* 8 trò chuyện ẩn danh */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', opacity: V(f, st(8) + 4)}}><H1 size={52}>Không muốn lưu lịch sử?</H1></div>
            <TheTo x={560} y={220} w={800} h={420} from={st(8) + 6} a={at(8, 'bóng')} c={TIM} e="👻" t="Bấm biểu tượng bóng ma" s="khi mở cuộc trò chuyện mới" size={44} es={120} />
            <Vien at={at(8, 'ba')} x={960} y={730} c={RED} size={40}>Hệ thống vẫn giữ khoảng 30 ngày vì lý do an toàn</Vien>
          </Scene>

          {/* 9 giao diện mới */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 90, opacity: V(f, st(9) + 4)}}><H1 size={52}>Giao diện mới <span style={{color: TEAL}}>đang đến dần</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200}}><Dau a={at(9, 'pro')} c={BLU} size={34}>Gói Pro, Max, Ultra</Dau></div>
            <div style={{position: 'absolute', left: 120, top: 320, display: 'flex', gap: 24, opacity: V(f, at(9, 'chat'))}}>
              {['Chat', 'Cowork'].map(t => <div key={t} style={{...card, padding: '18px 40px', fontSize: 40, color: '#9aa5b1', textDecoration: 'line-through'}}>{t}</div>)}
              <div style={{alignSelf: 'center', fontSize: 34, color: U.ink}}>không còn phải chọn</div>
            </div>
            <TheTo x={120} y={460} w={1000} h={300} from={st(9) + 8} a={at(9, 'cùng')} c={TEAL} e="💬" t="Một cuộc trò chuyện cho mọi việc" s="Hỏi nhanh hay giao việc lớn" size={42} es={90} />
            <TheTo x={1180} y={460} w={620} h={300} from={st(9) + 12} a={at(9, 'recents')} c={CAM} e="🗂️" t="Recents" s="Việc cũ nằm chung một chỗ" size={42} es={90} />
          </Scene>

          {/* 10 áp dụng */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Áp dụng cho <span style={{color: TEAL}}>việc của bạn</span></H1></div>
            <TheTo x={120} y={240} w={540} h={420} from={st(10) + 4} a={at(10, 'liệt')} c={BLU} e="📝" t="Liệt kê 3 việc" s="hay hỏi Claude" size={42} es={110} />
            <TheTo x={690} y={240} w={540} h={420} from={st(10) + 8} a={at(10, 'ghim')} c={TEAL} e="📌" t="Ghim, đặt tên" s="việc dùng lại" size={42} es={110} />
            <TheTo x={1260} y={240} w={540} h={420} from={st(10) + 12} a={at(10, 'tóm')} c={CAM} e="📋" t="Xin bản tóm tắt" s="cuối buổi, việc kéo dài" size={42} es={110} />
          </Scene>

          {/* 11 đến lượt bạn */}
          <Scene from={st(11)} to={TOTAL + 30} noOut>
            <Ket viec={[['Mở cuộc mới, gửi file mẫu', 'Thấy thẻ file rồi mới gửi', at(11, 'một')], ['Sửa câu hỏi một lần', 'So hai câu trả lời', at(11, 'hai')], ['Ghim và đặt tên', 'việc – khách – tháng', at(11, 'ba')]]} hen={at(11, 'tìm')} tiep="Bài 4: Dùng Claude trên điện thoại" chu={at(11, 'claude')} ghi={<>Đoạn quay claude.ai do Lumipath quay tay ngày 29/11/2026, danh sách trò chuyện đã làm mờ. Tệp doanh số tiệm bánh là ví dụ, số liệu giả.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(4) - 6} n="1" text="Mở cuộc mới" />
          <Buoc at={st(5) + 4} out={en(5) - 6} n="2" text="Gửi file" />
          <Buoc at={st(6) + 4} out={en(6) - 6} n="3" text="Sửa câu hỏi" />
          <Buoc at={st(7) + 4} out={en(8) - 6} n="4" text="Tìm lại, ẩn danh" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
