// Video Làm ứng dụng 1 (06/12/2026, bản 2): "Cài Claude Code cho người không biết code", theo KICH-BAN-BAI-301.md.
// Dặn 06/12/2026: đi từng tính năng, từng nhánh lựa chọn: là gì → dùng thế nào → áp dụng thực tế. Bản 1 cất ở luu-cu/Bai301Video-v1.tsx.
// Giọng Google Chirp 3 HD "Achird". Hình: 6 ảnh chụp thật của bài (public/bai301, đã che thông tin) và thẻ chữ; không vẽ giả giao diện.
// Đánh số khóa Làm ứng dụng: N = 300 + thứ tự bài.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {FONT, MONO} from '../lib/tokens';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {S, V} from './Khung';
import {Bang, BLU, CAM, Dau, RED, TEAL, The, TheTo, TIM} from './Kho';
import {TuMoi} from './KhungUD';
import voJ from '../vo301.json';
import tlJ from '../timeline301.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Ba khái niệm', 1, 4], ['Cài đặt', 5, 10], ['Đăng nhập', 11, 15], ['Chế độ, việc đầu', 16, 17], ['Phím và lệnh', 18, 21], ['Tự làm', 22, 24]] as const;
const card = {fontFamily: FONT, background: '#fff', borderRadius: 26, boxShadow: '0 20px 50px rgba(20,40,80,0.14)', boxSizing: 'border-box'} as const;
// Ảnh chụp thật: khung (x, y, w, h), ảnh rộng iw, dịch (l, t) để cắt đúng chỗ; children vẽ đè theo tọa độ khung
const Anh: React.FC<{src: string; a: number; x: number; y: number; w: number; h: number; iw: number; l?: number; t?: number; children?: React.ReactNode}> = ({src, a, x, y, w, h, iw, l = 0, t = 0, children}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.18)', opacity: V(f, a), transform: `scale(${0.96 + 0.04 * S(f, a)})`}}><Img src={staticFile('bai301/' + src)} style={{position: 'absolute', width: iw, left: -l, top: -t}} />{children}</div>;
};
// Dải tô sáng một dòng trong ảnh, hiện từ a tới b
const Hl: React.FC<{a: number; b?: number; y: number; h: number; c: string}> = ({a, b, y, h, c}) => {
  const f = useCurrentFrame();
  const o = V(f, a, 6) * (b === undefined ? 1 : 1 - V(f, b, 6));
  return <div style={{position: 'absolute', left: 6, right: 6, top: y, height: h, border: `4px solid ${c}`, borderRadius: 8, background: `${c}30`, opacity: o}} />;
};
// Khung lệnh (chữ đúng như bài)
const Lenh: React.FC<{a: number; t: string; x: number; y: number; w: number; size?: number; nhan?: string}> = ({a, t, x, y, w, size = 34, nhan}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 18}px)`}}>
    {nhan && <Nho size={24} c={U.ink}>{nhan}</Nho>}
    <div style={{marginTop: 8, background: '#16202e', color: '#e8f0ff', borderRadius: 16, padding: '18px 26px', fontFamily: MONO, fontSize: size, fontWeight: 600, boxShadow: '0 16px 40px rgba(20,40,80,0.2)'}}>{t}</div>
  </div>;
};
const Phim: React.FC<{a: number; k: string; t: string; c: string; size?: number}> = ({a, k, t, c, size = 32}) => {
  const f = useCurrentFrame();
  return <div style={{...card, padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 16, borderBottom: `6px solid ${c}`, opacity: V(f, a), transform: `scale(${0.92 + 0.08 * S(f, a)})`}}><span style={{fontFamily: MONO, fontSize: size, fontWeight: 800, color: c}}>{k}</span><span style={{fontSize: size - 4, fontWeight: 600, color: U.ink}}>{t}</span></div>;
};
// Ba nhịp cho một tính năng: Là gì / Dùng thế nào / Áp dụng
const NHIP = [['Là gì', BLU], ['Dùng thế nào', TEAL], ['Áp dụng', TIM]] as const;
const BaNhip: React.FC<{from: number; e: string; ten: string; so: string; muc: readonly (readonly [string, number])[]}> = ({from, e, ten, so, muc}) => {
  const f = useCurrentFrame();
  return <>
    <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, from + 4)}}><Nho size={30} c={TEAL}>Khái niệm {so}</Nho><H1 size={56}>{e} {ten}</H1></div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 250, display: 'flex', gap: 30}}>
      {muc.map(([t, a], i) => (
        <div key={i} style={{...card, flex: 1, minHeight: 440, padding: '30px 32px', borderTop: `12px solid ${NHIP[i][1]}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}>
          <H1 size={38} c={NHIP[i][1]}>{NHIP[i][0]}</H1>
          <div style={{marginTop: 16, fontSize: 34, lineHeight: 1.45, fontWeight: 500, color: U.ink}}>{t}</div>
        </div>
      ))}
    </div>
  </>;
};
const Tieu: React.FC<{a: number; nho: string; lon: string}> = ({a, nho, lon}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, a)}}><Nho size={30} c={TEAL}>{nho}</Nho><H1 size={50}>{lon}</H1></div>; };
const Cot: React.FC<{x: number; y: number; w: number; gap?: number; children: React.ReactNode}> = ({x, y, w, gap = 22, children}) => <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap}}>{children}</div>;
const Hien: React.FC<{a: number; children: React.ReactNode}> = ({a, children}) => { const f = useCurrentFrame(); return <div style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 36}px)`}}>{children}</div>; };

export type VideoProps = {mcDebug?: boolean};
export const Bai301Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 1 · Làm ứng dụng với Claude Code</Nho><H1 size={58}>Cài Claude Code cho người không biết code</H1></div>
            <div style={{position: 'absolute', left: 120, top: 280, display: 'flex', gap: 24}}>
              <Dau a={at(1, 'khóa')} c={BLU} size={34}>🖥️ Đã học khóa làm website trên Desktop</Dau>
              <Dau a={at(1, 'free')} c={RED} size={34}>💳 Cần gói trả phí · Free không dùng được</Dau>
            </div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 460, display: 'flex', gap: 26}}>
              {([['1', 'Cài bản dòng lệnh', at(1, 'cài'), BLU], ['2', 'Đăng nhập', at(1, 'đăng'), TEAL], ['3', 'Hiểu từng lựa chọn', at(1, 'hiểu'), CAM], ['4', 'Tạo file đầu tiên', at(1, 'tạo'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 2–4 ba khái niệm, mỗi cái ba nhịp */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="1" e="⌨️" ten="Terminal" muc={[['Điều khiển máy bằng gõ chữ thay vì bấm chuột. Windows: PowerShell · Mac: Terminal', at(2, 'terminal')], ['Gõ một dòng lệnh → Enter → máy trả lời bằng chữ', at(2, 'gõ', 1)], ['Chạy thử ứng dụng, cài công cụ, kiểm thử tự động. Phần lớn vẫn là trò chuyện tiếng Việt', at(2, 'áp')]]} />
          </Scene>
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="2" e="🚪" ten="Thư mục hiện tại" muc={[['Căn phòng terminal đang đứng. Tên hiện ở đầu dòng: PS C:\\Users\\ten-ban>', at(3, 'thư')], ['Claude Code chỉ làm việc trong phòng đó và các phòng con', at(3, 'claude')], ['Mỗi ứng dụng một thư mục riêng; luôn mở terminal ngay trong đó', at(3, 'áp')]]} />
          </Scene>
          <Scene from={st(4)} to={en(4)}>
            <BaNhip from={st(4)} so="3" e="🕘" ten="Git" muc={[['Ghi lịch sử thay đổi của file, như lịch sử phiên bản Google Docs', at(4, 'git')], ['Không cần học lệnh: Claude dùng thay bạn', at(4, 'không')], ['Claude sửa hỏng → nhờ quay về bản trước. Bài đưa ứng dụng lên mạng cũng cần Git', at(4, 'áp')]]} />
          </Scene>

          {/* 5 cài Git, menu Windows + X: hai nhánh */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · Windows" lon="Cài Git, mở PowerShell" />
            <Cot x={120} y={220} w={900}>
              <Hien a={at(5, 'git')}><The a={at(5, 'git')} c={BLU} n="1" t="Cài Git" s="git-scm.com/downloads/win → Next… → Finish" size={38} ss={30} /></Hien>
              <Hien a={at(5, 'nhấn')}><The a={at(5, 'nhấn')} c={TEAL} n="2" t="Windows + X → Windows PowerShell" s="Dòng cần chọn" size={38} ss={30} /></Hien>
              <Hien a={at(5, 'admin')}><The a={at(5, 'admin')} c={RED} n="✗" t="Windows PowerShell (Admin)" s="Quyền quản trị: không cần, không nên dùng" size={38} ss={30} /></Hien>
            </Cot>
            <Anh src="01-menu-windows-x.webp" a={at(5, 'nhấn')} x={1120} y={170} w={560} h={700} iw={2400} l={10} t={430}>
              <Hl a={at(5, 'admin')} y={424} h={46} c={RED} />
            </Anh>
          </Scene>

          {/* 6 đầu dòng PS */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 1 · Windows" lon="Nhìn đầu dòng: phải có chữ PS" />
            <Lenh a={at(6, 'đầu')} x={120} y={240} w={800} nhan="✓ Đúng: PowerShell" t="PS C:\Users\ten-ban>" />
            <Lenh a={at(6, 'cmd')} x={1000} y={240} w={800} nhan="✗ Sai: CMD, chương trình khác" t="C:\Users\ten-ban>" />
            <Vien at={at(6, 'đóng')} x={960} y={600} c={CAM} size={38}>Không có PS → đóng lại, mở PowerShell</Vien>
          </Scene>

          {/* 7 lệnh cài, kiểm tra */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 1 · Windows" lon="Cài Claude Code, rồi kiểm tra" />
            <Lenh a={at(7, 'dán')} x={120} y={200} w={1000} nhan="3 · Dán vào PowerShell (chuột phải), Enter" t="irm https://claude.ai/install.ps1 | iex" />
            <div style={{position: 'absolute', left: 1180, top: 230, width: 620, opacity: V(f, at(7, 'thành'))}}><The a={at(7, 'thành')} c={TEAL} t="Không hiện tiến trình: chờ" s="Claude Code successfully installed!" size={34} ss={28} /></div>
            <Lenh a={at(7, 'gõ')} x={120} y={430} w={700} nhan="4 · Cửa sổ PowerShell MỚI" t="claude --version" />
            <div style={{position: 'absolute', left: 880, top: 480, opacity: V(f, at(7, 'phiên', 1))}}><Dau a={at(7, 'phiên', 1)} c={TEAL} size={32}>✓ In ra số phiên bản (Claude Code)</Dau></div>
          </Scene>

          {/* 8 bảng lỗi */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 1 · Windows" lon="Gặp lỗi thì xem bảng này" />
            <div style={{position: 'absolute', left: 150, top: 220}}>
              <Bang from={st(8) + 6} w={[640, 980]} size={30} h={80} rows={[['Gặp lỗi', 'Làm'], ["'claude' is not recognized", 'Chưa mở cửa sổ mới: đóng hết, mở lại'], ["'irm' is not recognized", 'Đang ở CMD: mở PowerShell rồi chạy lại'], ['Lỗi SSL/TLS (Windows 10 cũ)', 'Làm theo trang hướng dẫn trong bài'], ['does not support 32-bit Windows', 'Mở nhầm bản (x86): mở bản không có (x86)']]} noi={[[1, 0, at(8, 'claude'), RED], [2, 0, at(8, 'cmd'), RED], [3, 0, at(8, 'windows'), RED], [4, 0, at(8, 'ba'), RED]]} />
            </div>
            <TuMoi a={at(8, 'thêm')} tu="SSL · x86" nghia="SSL: lớp bảo mật khi tải file · x86: PowerShell 32 bit cho máy cũ, hãy mở bản không có chữ x86" x={150} y={700} w={1620} />
          </Scene>

          {/* 9 macOS */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 1 · macOS 13 trở lên" lon="Cài trên máy Mac" />
            <Lenh a={at(9, 'dán')} x={120} y={210} w={1100} nhan="Command + Space → Terminal → dán lệnh, Enter" t="curl -fsSL https://claude.ai/install.sh | bash" />
            <div style={{position: 'absolute', left: 120, right: 120, top: 450, display: 'flex', gap: 30}}>
              {([['Command + Q, mở lại', 'claude --version', at(9, 'thoát'), BLU], ['Kiểm tra Git', 'git --version', at(9, 'git'), TEAL], ['Chưa có Git', 'xcode-select --install', at(9, 'chưa'), CAM]] as const).map(([t, l, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '24px 28px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><Nho size={32} c={U.ink}>{t}</Nho><div style={{marginTop: 12, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c}}>{l}</div></div>
              ))}
            </div>
          </Scene>

          {/* 10 mở terminal đúng thư mục */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 2" lon="Mở terminal đúng thư mục" />
            <Cot x={120} y={210} w={860}>
              <Hien a={at(10, 'tạo')}><The a={at(10, 'tạo')} c={BLU} n="1" t="Documents → tạo thư mục thu-claude" size={36} /></Hien>
              <Hien a={at(10, 'thanh')}><The a={at(10, 'thanh')} c={TEAL} n="2" t="Bấm thanh địa chỉ, gõ powershell, Enter" s="Windows 11: chuột phải → Open in Terminal" size={36} ss={28} /></Hien>
            </Cot>
            <Lenh a={at(10, 'kết')} x={120} y={560} w={860} nhan="Kết quả đúng" t="PS D:\Documents\thu-claude>" size={32} />
            <div style={{...card, position: 'absolute', left: 1060, top: 210, width: 740, padding: '30px 34px', borderLeft: `14px solid ${RED}`, opacity: V(f, at(10, 'nguyên')), transform: `scale(${0.94 + 0.06 * S(f, at(10, 'nguyên'))})`}}>
              <H1 size={42} c={RED}>⚠️ Nguyên tắc vàng</H1>
              <Nho size={32} c={U.ink}>Không chạy claude ngay khi vừa mở PowerShell</Nho>
              <div style={{marginTop: 18, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: RED, textDecoration: 'line-through'}}>PS C:\Users\ten-ban&gt; claude</div>
              <div style={{marginTop: 18, opacity: V(f, at(10, 'toàn'))}}><Nho size={30} c={RED}>Từ đó Claude thấy toàn bộ tài liệu cá nhân</Nho></div>
            </div>
          </Scene>

          {/* 11 cách chọn trong terminal */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3" lon="Gõ claude · trong terminal không bấm chuột được" />
            <Lenh a={at(11, 'gõ')} x={120} y={230} w={700} nhan="Trong thư mục thu-claude" t="claude" />
            <div style={{position: 'absolute', left: 120, right: 120, top: 480, display: 'flex', gap: 24}}>
              <Phim a={at(11, 'mũi')} k="↑ ↓" t="chọn" c={BLU} size={38} />
              <Phim a={at(11, 'enter', 1)} k="Enter" t="xác nhận" c={TEAL} size={38} />
              <Phim a={at(11, 'lớn')} k=">" t="dòng đang chọn" c={CAM} size={38} />
              <Phim a={at(11, 'tích')} k="√" t="lựa chọn hiện tại" c={TIM} size={38} />
            </div>
          </Scene>

          {/* 12 chọn giao diện: bốn nhóm */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 3 · màn hình đầu tiên" lon="Chọn giao diện màu: bốn nhóm" />
            <Anh src="09-chon-giao-dien.webp" a={st(12) + 6} x={120} y={190} w={860} h={380} iw={1600} l={40} t={560}>
              <Hl a={at(12, 'auto')} b={at(12, 'dark')} y={136} h={32} c={BLU} />
              <Hl a={at(12, 'dark')} b={at(12, 'colorblind')} y={166} h={60} c={TEAL} />
              <Hl a={at(12, 'colorblind')} b={at(12, 'ansi')} y={224} h={60} c={CAM} />
              <Hl a={at(12, 'ansi')} b={at(12, 'chọn')} y={282} h={60} c={TIM} />
            </Anh>
            <Cot x={1040} y={190} w={760} gap={16}>
              <Hien a={at(12, 'auto')}><The a={at(12, 'auto')} c={BLU} t="Auto" s="Lấy theo màu của terminal" size={32} ss={26} /></Hien>
              <Hien a={at(12, 'dark')}><The a={at(12, 'dark')} c={TEAL} t="Dark · Light" s="Nền tối · nền sáng" size={32} ss={26} /></Hien>
              <Hien a={at(12, 'colorblind')}><The a={at(12, 'colorblind')} c={CAM} t="colorblind-friendly" s="Khó phân biệt màu đỏ và xanh" size={32} ss={26} /></Hien>
              <Hien a={at(12, 'ansi')}><The a={at(12, 'ansi')} c={TIM} t="ANSI colors only" s="Terminal cũ hiển thị màu sai" size={32} ss={26} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 120, top: 760, display: 'flex', gap: 24}}>
              <Dau a={at(12, 'chọn')} c={TEAL} size={32}>✓ Chọn kiểu đọc rõ nhất, ví dụ Light mode</Dau>
              <Dau a={at(12, 'theme')} c={TIM} size={32}>Đổi sau: /theme</Dau>
            </div>
          </Scene>

          {/* 13 cách đăng nhập: ba nhánh */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 3" lon="Chọn cách đăng nhập: ba nhánh" />
            <Anh src="10-chon-cach-dang-nhap.webp" a={st(13) + 6} x={210} y={190} w={1500} h={280} iw={1500} t={488}>
              <Hl a={at(13, 'một')} b={at(13, 'hai')} y={136} h={32} c={TEAL} />
              <Hl a={at(13, 'hai')} b={at(13, 'ba', 1)} y={164} h={32} c={RED} />
              <Hl a={at(13, 'ba', 1)} y={192} h={32} c={CAM} />
            </Anh>
            <div style={{position: 'absolute', left: 120, right: 120, top: 530, display: 'flex', gap: 26}}>
              {([['✓', '1 · Gói Claude trả phí', 'Dùng trong giới hạn gói tháng. Chọn dòng này', TEAL, at(13, 'một')], ['✗', '2 · Console', 'Tính tiền theo lượng dùng API, cho lập trình viên', RED, at(13, 'hai')], ['–', '3 · Đám mây bên thứ ba', 'Amazon Bedrock…: công ty đã dùng dịch vụ đó', CAM, at(13, 'ba', 1)]] as const).map(([n, t, s2, c, a]) => (
                <div key={t} style={{flex: 1, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><The a={a} c={c} n={n} t={t} s={s2} size={32} ss={26} /></div>
              ))}
            </div>
            <TuMoi a={at(13, 'thêm')} tu="Console · API" nghia="Console: trang của Anthropic cho lập trình viên · API: cách phần mềm gọi Claude, tính tiền theo từng lần dùng" x={120} y={740} w={1680} />
          </Scene>

          {/* 14 đăng nhập trên trình duyệt */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 3" lon="Đồng ý trên trình duyệt" />
            <Cot x={300} y={230} w={1320}>
              <Hien a={at(14, 'trình')}><The a={at(14, 'trình')} c={BLU} n="1" t="Trình duyệt mở claude.ai → bấm đồng ý" size={38} /></Hien>
              <Hien a={at(14, 'phím')}><The a={at(14, 'phím')} c={CAM} n="?" t="Trình duyệt không tự mở: nhấn c" s="Chép đường link, dán vào trình duyệt" size={38} ss={30} /></Hien>
              <Hien a={at(14, 'thành')}><The a={at(14, 'thành')} c={TEAL} n="2" t="Login successful → Enter → đọc lưu ý bảo mật → Enter" size={38} /></Hien>
            </Cot>
          </Scene>

          {/* 15 tin tưởng thư mục: hai nhánh */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 3 · câu hỏi cuối" lon="Có tin tưởng thư mục này không?" />
            <div style={{position: 'absolute', left: 120, right: 120, top: 230, display: 'flex', gap: 30}}>
              <div style={{flex: 1, opacity: V(f, at(15, 'yes'))}}><The a={at(15, 'yes')} c={TEAL} t="Yes, I trust this folder" s="Cho Claude làm việc trong thư mục" size={38} ss={30} /></div>
              <div style={{flex: 1, opacity: V(f, at(15, 'no'))}}><The a={at(15, 'no')} c={RED} t="No, exit" s="Thoát ra" size={38} ss={30} /></div>
            </div>
            <Cot x={120} y={450} w={1680} gap={18}>
              <Hien a={at(15, 'đúng')}><Dau a={at(15, 'đúng')} c={TEAL} size={32}>Đọc đường dẫn: đúng thu-claude → Yes</Dau></Hien>
              <Hien a={at(15, 'sai')}><Dau a={at(15, 'sai')} c={RED} size={32}>Sai thư mục → No, exit, mở lại terminal đúng chỗ</Dau></Hien>
              <Hien a={at(15, 'lưu')}><Dau a={at(15, 'lưu')} c={CAM} size={32}>Dòng chọn sẵn có thể là No: nhấn ↓ rồi mới Enter</Dau></Hien>
            </Cot>
          </Scene>

          {/* 16 chế độ quyền: bốn nhánh */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Trước khi giao việc" lon="Chế độ quyền: Claude được tự làm đến đâu" />
            <div style={{position: 'absolute', left: 120, top: 210}}><Phim a={at(16, 'shift')} k="Shift + Tab" t="chuyển chế độ · tên hiện ở dòng trạng thái" c={BLU} /></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 330, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22}}>
              {([['manual', 'Hỏi trước mỗi lần sửa file, chạy lệnh', TEAL, at(16, 'manual')], ['accept edits', 'Tự sửa file; chạy lệnh vẫn hỏi', CAM, at(16, 'accept')], ['plan', 'Chỉ đọc, lên kế hoạch, không sửa gì', BLU, at(16, 'plan')], ['auto', 'Tự quyết, có lớp kiểm tra an toàn', TIM, at(16, 'auto')]] as const).map(([t, s2, c, a]) => (
                <Hien key={t} a={a}><The a={a} c={c} t={t} s={s2} size={36} ss={28} /></Hien>
              ))}
            </div>
            <Vien at={at(16, 'áp')} x={960} y={790} c={TEAL} size={34}>Dự án mới: Manual · muốn xem trước Claude định làm gì: Plan</Vien>
          </Scene>

          {/* 17 việc đầu tiên */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Bước 4" lon="Giao việc đầu tiên" />
            <div style={{opacity: 1 - V(f, at(17, 'mở'))}}>
              <div style={{position: 'absolute', left: 120, top: 220}}><Phim a={at(17, 'manual')} k="manual mode on" t="Claude hỏi trước khi làm" c={TEAL} /></div>
              <Lenh a={at(17, 'gửi')} x={120} y={370} w={1680} size={30} nhan="Việc đầu tiên (đúng như bài)" t="Tạo file xin-chao.html: dòng chữ lớn “Xin chào, Vườn nhà mình!” ở giữa màn hình, nền màu kem." />
              <div style={{position: 'absolute', left: 120, top: 580}}><Dau a={at(17, 'hỏi')} c={CAM} size={32}>Claude hỏi quyền · đúng tên xin-chao.html → Yes</Dau></div>
            </div>
            <Anh src="06-viec-dau-tien.webp" a={at(17, 'mở')} x={210} y={180} w={1500} h={693} iw={1500} />
            <Vien at={at(17, 'thật')} x={960} y={860} c={TEAL} size={36}>File thật trên máy bạn</Vien>
          </Scene>

          {/* 18 Esc, Ctrl J */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: V(f, st(18) + 4)}}><H1 size={54}>Hai phím cần nhớ</H1></div>
            {([['⏹️', 'Esc', 'Dừng Claude ngay. Khi đi sai hướng, ví dụ sửa nhầm file → dừng, nói lại cho rõ', RED, at(18, 'esc')], ['↩️', 'Ctrl + J', 'Xuống dòng không gửi. Viết yêu cầu dài thành nhiều dòng cho dễ đọc', BLU, at(18, 'control')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={200 + i * 800} y={220} w={720} h={520} from={st(18) + 4} a={a} c={c} e={e} t={t} s={s2} size={46} es={110} />
            ))}
          </Scene>

          {/* 19 /status */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Lệnh bắt đầu bằng / là lệnh điều khiển" lon="/status: tài khoản và model" />
            <div style={{position: 'absolute', left: 1000, top: 90}}><Phim a={at(19, 'mũi')} k="◀ ▶" t="chuyển thẻ" c={BLU} /></div>
            <Anh src="07-status.webp" a={at(19, 'status')} x={238} y={230} w={1443} h={250} iw={1800} t={430} />
            <div style={{position: 'absolute', left: 120, right: 120, top: 530, display: 'flex', gap: 26}}>
              <div style={{flex: 1, opacity: V(f, at(19, 'cách'))}}><The a={at(19, 'cách')} c={TEAL} n="1" t="Login method" s="Phải là tài khoản có gói trả phí" size={34} ss={28} /></div>
              <div style={{flex: 1, opacity: V(f, at(19, 'model'))}}><The a={at(19, 'model')} c={BLU} n="2" t="Model" s="Model đang dùng" size={34} ss={28} /></div>
            </div>
            <Vien at={at(19, 'áp')} x={960} y={690} c={TIM} size={34}>Trước việc quan trọng: /status, chắc không dùng nhầm Console</Vien>
            <TuMoi a={at(19, 'bộ')} tu="Model" nghia="Phiên bản “bộ não” của Claude. Opus, Sonnet, Haiku khác nhau về độ mạnh và tốc độ" x={120} y={770} w={1680} />
          </Scene>

          {/* 20 /model, /usage */}
          <Scene from={st(20)} to={en(20)}>
            <div style={{position: 'absolute', left: 120, top: 60, opacity: V(f, st(20) + 4)}}><H1 size={48}>/model: đổi model, chỉnh mức nỗ lực</H1></div>
            <Anh src="08-model.webp" a={st(20) + 6} x={120} y={160} w={1210} h={400} iw={1500} t={213}>
              <Hl a={at(20, 'tích')} b={at(20, 'nỗ')} y={0} h={44} c={TEAL} />
              <Hl a={at(20, 'nỗ')} y={346} h={46} c={CAM} />
            </Anh>
            <Cot x={1370} y={160} w={440} gap={18}>
              <Hien a={at(20, 'tích')}><The a={at(20, 'tích')} c={TEAL} t="Dấu √: đang dùng" s="Không chắc: để Default" size={30} ss={24} /></Hien>
              <Hien a={at(20, 'nỗ')}><The a={at(20, 'nỗ')} c={CAM} t="Mức nỗ lực ← →" s="Cao: nghĩ kỹ hơn, tốn lượt hơn" size={30} ss={24} /></Hien>
              <Hien a={at(20, 'áp')}><The a={at(20, 'áp')} c={TIM} t="Áp dụng" s="Việc thường: mặc định · lỗi khó: tăng" size={30} ss={24} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 120, top: 620}}><Phim a={at(20, 'usage')} k="/usage" t="đã dùng bao nhiêu so với giới hạn gói" c={BLU} /></div>
          </Scene>

          {/* 21 /help, /exit */}
          <Scene from={st(21)} to={en(21)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: V(f, st(21) + 4)}}><H1 size={54}>Còn hai lệnh</H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 280, display: 'flex', justifyContent: 'center', gap: 40}}>
              <Phim a={at(21, 'help')} k="/help" t="danh sách lệnh · Esc để đóng" c={BLU} size={40} />
              <Phim a={at(21, 'exit')} k="/exit" t="thoát · hoặc Ctrl + C hai lần" c={TIM} size={40} />
            </div>
          </Scene>

          {/* 22 hiểu lầm, mẹo */}
          <Scene from={st(22)} to={en(22)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: V(f, st(22) + 4)}}><H1 size={52}>Hai <span style={{color: RED}}>hiểu lầm</span> · một <span style={{color: TEAL}}>mẹo</span></H1></div>
            <Cot x={300} y={210} w={1320} gap={24}>
              <Hien a={at(22, 'terminal')}><The a={at(22, 'terminal')} c={RED} n="✗" t="“Terminal nguy hiểm”" s="Chỉ gõ vài lệnh có sẵn; Manual thì Claude hỏi trước" size={38} ss={30} /></Hien>
              <Hien a={at(22, 'lập')}><The a={at(22, 'lập')} c={RED} n="✗" t="“Phải biết lập trình”" s="Kỹ năng cần: giao việc rõ, kiểm tra kết quả" size={38} ss={30} /></Hien>
              <Hien a={at(22, 'mẹo')}><The a={at(22, 'mẹo')} c={TEAL} n="✓" t="Nhìn dòng đầu trước khi gõ claude" s="Đúng thư mục dự án chưa?" size={38} ss={30} /></Hien>
            </Cot>
          </Scene>

          {/* 23 áp dụng */}
          <Scene from={st(23)} to={en(23)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st(23) + 4)}}><H1 size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></H1></div>
            <Cot x={340} y={240} w={1240} gap={24}>
              {([['1', 'Nghĩ một ứng dụng nhỏ muốn làm', 'tạo thư mục riêng mang tên nó', U.teal, at(23, 'tạo')], ['2', 'Mở terminal trong thư mục đó', 'để chế độ Manual', BLU, at(23, 'mở')], ['3', 'Nhờ Claude tạo trang giới thiệu', 'một câu mô tả ứng dụng của bạn', TIM, at(23, 'nhờ')]] as const).map(([n, t, s2, c, a]) => (
                <Hien key={n} a={a}><The a={a} c={c} n={n} t={t} s={s2} size={40} ss={30} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 24 đến lượt bạn */}
          <Scene from={st(24)} to={en(24)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Cài và kiểm tra', 'claude --version', at(24, 'một')], ['Đăng nhập gói trả phí', 'Kiểm lại bằng /status', at(24, 'hai')], ['Tạo file xin chào', 'Chế độ Manual, mở trong trình duyệt', at(24, 'ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(24, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Chúc bạn cài đặt suôn sẻ</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(24, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Ảnh chụp màn hình thật, đã che thông tin tài khoản.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
