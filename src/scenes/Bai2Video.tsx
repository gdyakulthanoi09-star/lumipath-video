// Video Cơ bản 2 bản 2 (04/12/2026): "Tạo tài khoản và tải ứng dụng Claude", theo KICH-BAN-V2/CB-02.md (= KICH-BAN-BAI-2.md).
// Giọng Google Chirp 3 HD "Puck" (giong-google.py; cảnh 2 thu tách câu rồi ghép vì máy đọc lỗi khi đọc cả đoạn).
// Đoạn quay thật do chủ dự án quay 29/11/2026 trong cửa sổ ẩn danh (quay/CB02-2a, 2b), cắt bằng cat-doan-bai2.sh.
// Bản 1 lưu ở luu-ma-cu/Bai2Video-v1.tsx.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {V} from './Khung';
import {BLU, CAM, Dau, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import {Quay} from './Bai133Video';
import voJ from '../vo2.json';
import tlJ from '../timeline2.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Ba thứ', 1, 2], ['Tạo tài khoản', 3, 5], ['Cài ứng dụng', 6, 8], ['Tự làm', 9, 10]] as const;
const card = {background: '#fff', borderRadius: 28, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', boxSizing: 'border-box'} as const;
const Chips: React.FC<{items: readonly (readonly [string, number, string])[]}> = ({items}) => (
  <div style={{position: 'absolute', left: 160, right: 160, top: 70, display: 'flex', gap: 18, flexWrap: 'wrap'}}>
    {items.map(([t, a, c]) => <Dau key={t} a={a} c={c} size={30}>{t}</Dau>)}
  </div>
);

export type VideoProps = {mcDebug?: boolean};
export const Bai2Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, ba lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 2 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={54}>Tạo tài khoản và tải ứng dụng Claude</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260}}><Dau a={at(1, 'chưa')} c={BLU} size={36}>👤 Chưa có tài khoản Claude</Dau></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 460, display: 'flex', gap: 30}}>
              {([['1', 'Có tài khoản', at(1, 'có', 1), BLU], ['2', 'Biết dùng Claude ở đâu', at(1, 'đâu'), TEAL], ['3', 'Giữ tài khoản an toàn', at(1, 'toàn'), CAM]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 2 ba thứ hay bị lẫn */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st(2) + 4)}}><H1 size={52}>Ba thứ <span style={{color: RED}}>hay bị lẫn</span></H1></div>
            <TheTo x={120} y={220} w={540} h={470} from={st(2) + 6} a={at(2, 'email')} c={BLU} e="🔑" t="Tài khoản" s="Gắn với email. Email là chìa khóa, không có mật khẩu" size={40} es={110} />
            <TheTo x={690} y={220} w={540} h={470} from={st(2) + 10} a={at(2, 'nơi')} c={TEAL} e="💻" t="Nơi dùng" s="Trình duyệt, ứng dụng máy tính, điện thoại" size={40} es={110} />
            <TheTo x={1260} y={220} w={540} h={470} from={st(2) + 14} a={at(2, 'gói')} c={TIM} e="🎟️" t="Gói" s="Free, Pro, Max" size={40} es={110} />
            <Vien at={at(2, 'đủ')} x={960} y={770} c={TEAL} size={40}>Bắt đầu bằng Free là đủ</Vien>
          </Scene>

          {/* 3 tạo tài khoản (CB02-2a) */}
          <Scene from={st(3)} to={en(3)}>
            <Quay from={st(3)} to={en(3)} src="bai2/dang-ky.mp4" sec={24} y={170} />
            <Chips items={[['Tiếp tục với Google', at(3, 'google'), BLU], ['Tiếp tục với Apple', at(3, 'apple'), U.ink], ['Email → bấm link trong hộp thư', at(3, 'link'), TEAL], ['Nhập số điện thoại, gõ mã', at(3, 'điện'), CAM]]} />
          </Scene>

          {/* 4 không thấy email */}
          <Scene from={st(4)} to={en(4)}>
            <TheTo x={460} y={180} w={1000} h={460} from={st(4) + 4} a={at(4, 'spam')} c={CAM} e="📭" t="Không thấy email?" s="Xem thư mục Spam" size={48} es={130} />
            <Vien at={at(4, 'anthropic')} x={960} y={740} c={BLU} size={42}>Thư gửi từ @mail.anthropic.com</Vien>
          </Scene>

          {/* 5 giữ an toàn */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st(5) + 4)}}><H1 size={52}>Email là chìa khóa: <span style={{color: TEAL}}>khóa chặt hộp thư</span></H1></div>
            <TheTo x={240} y={220} w={680} h={440} from={st(5) + 6} a={at(5, 'hai')} c={TEAL} e="🔐" t="Bật xác minh hai bước" s="cho chính hộp thư email đó" size={42} es={120} />
            <TheTo x={1000} y={220} w={680} h={440} from={st(5) + 10} a={at(5, 'chung')} c={CAM} e="🚪" t="Dùng máy chung" s="đăng xuất khi xong việc" size={42} es={120} />
          </Scene>

          {/* 6 cài ứng dụng máy tính (CB02-2b) */}
          <Scene from={st(6)} to={en(6)}>
            <Quay from={st(6)} to={en(6)} src="bai2/tai-ung-dung.mp4" sec={20} y={170} />
            <Chips items={[['claude.com/download', at(6, 'download'), BLU], ['Đăng nhập đúng cách đã dùng lúc đầu', at(6, 'đúng'), RED]]} />
          </Scene>

          {/* 7 điện thoại: đúng ứng dụng thật (ảnh 05 của bài) */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{...card, position: 'absolute', left: 160, top: 170, width: 1600, padding: 0, overflow: 'hidden', opacity: V(f, st(7) + 4)}}><Img src={staticFile('bai2/05-cai-tren-dien-thoai.jpg')} style={{width: 1600, display: 'block'}} /></div>
            <Chips items={[['Nhà phát triển: Anthropic PBC', at(7, 'pbc'), TEAL], ['Coi chừng ứng dụng giả tên na ná', at(7, 'giả'), RED]]} />
          </Scene>

          {/* 8 ngôn ngữ giao diện */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{...card, position: 'absolute', left: 100, top: 170, width: 960, height: 600, padding: 0, overflow: 'hidden', opacity: V(f, st(8) + 4)}}><Img src={staticFile('bai2/menu-language.jpg')} style={{width: 960, display: 'block'}} /></div>
            <div style={{position: 'absolute', left: 1100, right: 60, top: 200, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'flex-start'}}>
              <Dau a={at(8, 'việt')} c={U.ink} size={30}>Đổi tiếng Việt: tên tài khoản → Language</Dau>
              <Dau a={at(8, 'anh')} c={TEAL} size={30}>Lúc học: để tiếng Anh, dễ dò theo ảnh</Dau>
              <Dau a={at(8, 'ngôn')} c={BLU} size={30}>Claude trả lời theo ngôn ngữ bạn viết</Dau>
            </div>
          </Scene>

          {/* 9 áp dụng */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Áp dụng cho <span style={{color: TEAL}}>việc của bạn</span></H1></div>
            <TheTo x={120} y={240} w={540} h={420} from={st(9) + 4} a={at(9, 'lâu')} c={BLU} e="📧" t="Email dùng lâu dài" s="không dùng email tạm" size={42} es={110} />
            <TheTo x={690} y={240} w={540} h={420} from={st(9) + 8} a={at(9, 'hai')} c={TEAL} e="🔐" t="Xác minh hai bước" s="bật ngay hôm nay" size={42} es={110} />
            <TheTo x={1260} y={240} w={540} h={420} from={st(9) + 12} a={at(9, 'team')} c={CAM} e="🏢" t="Việc công ty" s="hỏi trước: có tài khoản Team không" size={42} es={110} />
          </Scene>

          {/* 10 đến lượt bạn */}
          <Scene from={st(10)} to={TOTAL + 30} noOut>
            <Ket viec={[['Tạo tài khoản', 'Google, Apple hoặc email', at(10, 'một')], ['Gửi tin nhắn đầu tiên', 'Hỏi gì cũng được', at(10, 'hai')], ['Mở trên thiết bị khác', 'Cùng tài khoản, cùng cách đăng nhập', at(10, 'ba')]]} hen={at(10, 'thấy')} tiep="Bài 3: Trò chuyện với Claude: giao diện và điều hướng" chu={at(10, 'sẵn')} ghi={<>Đoạn quay do Lumipath quay tay ngày 29/11/2026 trong cửa sổ ẩn danh. Ảnh điện thoại là sơ đồ minh họa, không phải ảnh chụp cửa hàng.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(5) - 6} n="1" text="Tạo tài khoản" />
          <Buoc at={st(6) + 4} out={en(8) - 6} n="2" text="Cài ứng dụng" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
