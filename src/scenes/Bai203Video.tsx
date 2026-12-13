// Video Thực chiến lập trình với Claude Code 3 (09/12/2026): "Cài đặt Claude Code", theo KICH-BAN-BAI-203.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ảnh kiểm tra cài đặt của bài; lệnh theo chữ bài.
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
import {BLU, CAM, RED, TEAL, The, TheTo, TIM} from './Kho';
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Lenh, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo203.json';
import tlJ from '../timeline203.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Claude Code', 1, 4], ['Cài', 5, 7], ['Đăng nhập', 8, 12], ['Kiểm tra', 13, 14], ['Tự làm', 15, 17]] as const;
const A1 = 'bai203/01-kiem-tra-cai-dat.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai203Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const dong = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={30} ss={24} /></Hien>;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 3 · Thực chiến lập trình với Claude Code</Nho><H1 size={60}>Cài đặt Claude Code</H1></div>
            <Hang y={330} gap={24}>
              {([['⬇️', 'Cài Claude Code', at(1, 'cài')], ['🔑', 'Đăng nhập đúng tài khoản', at(1, 'đăng')], ['✅', 'Kiểm tra bằng 3 bước', at(1, 'kiểm')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={34} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mười')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 15 phút</Vien>
          </Scene>

          {/* 2 chuẩn bị */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Trước khi cài" lon="Cần chuẩn bị" />
            <Cot x={160} y={200} w={1600} gap={14}>
              {dong(at(2, 'gói'), BLU, '💳', 'Gói Pro trở lên, hoặc tài khoản Console')}
              {dong(at(2, 'free'), RED, '✗', 'Gói Free không dùng được')}
              {dong(at(2, 'máy'), TEAL, '💻', 'macOS 13+, Windows 10 (1809)+, hoặc Linux', 'RAM 4 GB')}
            </Cot>
          </Scene>

          {/* 3 hai phần */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Khái niệm" lon="Claude Code có hai phần" />
            <TheTo x={160} y={200} w={780} h={360} from={at(3, 'chương')} a={at(3, 'chương')} c={BLU} e="💻" t="Chương trình trên máy bạn" s="Đọc file, chạy lệnh, kiểm tra quyền" size={38} es={84} />
            <TheTo x={980} y={200} w={780} h={360} from={at(3, 'mô')} a={at(3, 'mô')} c={TIM} e="☁️" t="Mô hình trên máy chủ" s="" size={38} es={84} />
            <TuMoi a={at(3, 'terminal', 1)} tu="Terminal" nghia="Cửa sổ gõ lệnh của máy tính. Khóa này dùng terminal làm chuẩn" x={160} y={610} w={1600} />
          </Scene>

          {/* 4 các nơi dùng */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Ngoài terminal" lon="Các nơi khác dùng Claude Code" />
            <Hang x={120} y={210} gap={16}>
              {([['🧩', 'Tiện ích VS Code', at(4, 'vs')], ['🧩', 'Plugin JetBrains', at(4, 'plugin')], ['🖥️', 'Tab Code trong Claude Desktop', at(4, 'tab')], ['🌐', 'Bản web claude.ai/code', at(4, 'web')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(4, 'chạy')} x={1400} y={440} c={TEAL} size={28}>Bản web chạy trên máy chủ: gập máy vẫn chạy</Vien>
          </Scene>

          {/* 5 cài gốc */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · khuyên dùng" lon="Trình cài đặt gốc (native), tự cập nhật" />
            <Lenh a={at(5, 'trên')} nhan="macOS, Linux, WSL" t="curl -fsSL https://claude.ai/install.sh | bash" x={160} y={210} w={1600} />
            <Lenh a={at(5, 'trên', 1)} nhan="Windows PowerShell" t="irm https://claude.ai/install.ps1 | iex" x={160} y={380} w={1600} />
            <Vien at={at(5, 'chỉ')} x={960} y={600} c={RED} size={30}>⚠️ Chỉ chạy lệnh cài lấy từ trang chính thức của Anthropic</Vien>
          </Scene>

          {/* 6 cách khác */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 1 · cách khác" lon="Homebrew, WinGet, npm" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {([['Homebrew', 'brew install --cask claude-code', 'Không tự cập nhật: brew upgrade claude-code', at(6, 'homebrew')], ['WinGet', 'winget install Anthropic.ClaudeCode', 'Không tự cập nhật: winget upgrade', at(6, 'winget')], ['npm', 'npm install -g @anthropic-ai/claude-code', 'Cần Node.js 22+. Không dùng sudo', at(6, 'npm')]] as const).map(([g, t, q, a]) => (
                <Hien key={g} a={a}><div style={{...card, padding: '16px 28px', borderLeft: `8px solid ${CAM}`}}>
                  <div style={{display: 'flex', gap: 24, alignItems: 'baseline'}}><span style={{width: 200, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: U.ink}}>{g}</span><span style={{fontFamily: '"Cascadia Mono", Consolas, monospace', fontSize: 28, color: BLU}}>{t}</span></div>
                  <div style={{marginLeft: 224, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: CAM}}>{q}</div>
                </div></Hien>
              ))}
            </Cot>
            <TuMoi a={at(6, 'homebrew', 1)} tu="Homebrew, WinGet, npm" nghia="Các công cụ cài phần mềm bằng lệnh" x={120} y={660} w={1680} />
          </Scene>

          {/* 7 kiểm phiên bản */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Kết quả đúng" lon="Mở terminal mới, kiểm phiên bản" />
            <Lenh a={at(7, 'gõ')} t="claude --version" x={160} y={200} w={760} />
            <div style={{position: 'absolute', left: 980, top: 236}}><Hien a={at(7, 'thấy')}><The a={at(7, 'thấy')} c={TEAL} n="✓" t="In ra số phiên bản" size={32} /></Hien></div>
            <Cot x={160} y={380} w={1600} gap={12}>
              {dong(at(7, 'nếu'), RED, '✗', '“claude” không nhận ra?', 'Terminal cũ chưa nạp đường dẫn mới')}
              {dong(at(7, 'đóng'), BLU, '🔄', 'Đóng hết terminal, mở lại')}
              {dong(at(7, 'vẫn'), CAM, '🩺', 'Vẫn lỗi: chạy claude doctor')}
            </Cot>
          </Scene>

          {/* 8–9 đăng nhập */}
          <Scene from={st(8)} to={en(9)}>
            <Tieu a={st(8) + 4} nho="Bước 2" lon="Đăng nhập và cách tính phí" />
            <Lenh a={at(8, 'cd')} t="cd thu-muc-du-an ; claude" x={160} y={180} w={1000} size={30} />
            <Cot x={160} y={330} w={1600} gap={10}>
              {([['Pro, Max, Ultra', 'Trong tiền gói, có hạn mức', at(8, 'gói')], ['Team, Enterprise', 'Theo tổ chức; quản trị viên bật Claude Code', at(8, 'team')], ['Claude Console', 'Theo lượng token dùng', at(9, 'claude')], ['Bedrock, Google Cloud Agent Platform, Foundry', 'Theo hợp đồng đám mây; bật bằng biến môi trường', at(9, 'còn')]] as const).map(([g, q, a], i) => (
                <Hien key={g} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '14px 28px', borderLeft: `8px solid ${ACC[i % ACC.length]}`}}>
                  <span style={{width: 640, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: U.ink}}>{g}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: ACC[i % ACC.length]}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
            <TuMoi a={at(9, 'token', 1)} b={at(9, 'còn') - 4} tu="Token" nghia="Đơn vị đo lượng chữ mô hình đọc và viết" x={160} y={720} w={1600} />
          </Scene>

          {/* 10 tài khoản */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 2" lon="Quản lý tài khoản" />
            <Hang x={120} y={200} gap={18}>
              <Hien a={at(10, 'đổi')} flex><The a={at(10, 'đổi')} c={BLU} n="🔁" t="/login" s="Đổi tài khoản" size={34} ss={26} style={{minHeight: 130}} /></Hien>
              <Hien a={at(10, 'xem')} flex><The a={at(10, 'xem')} c={TIM} n="📊" t="/usage" s="Xem hạn mức, chi phí" size={34} ss={26} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Cot x={120} y={400} w={1680} gap={12}>
              {dong(at(10, 'mã'), CAM, '🏢', 'Mã của công ty thì dùng tài khoản công ty', 'Không dùng gói Pro cá nhân')}
              {dong(at(10, 'khóa'), RED, '🔑', 'Khóa API: mỗi người một khóa', 'Không commit vào Git · đặt giới hạn chi tiêu trên Console')}
            </Cot>
          </Scene>

          {/* 11 thư mục home */}
          <Scene from={st(11)} to={en(11)}>
            <Giua a={st(11) + 4}>Luôn chạy claude <span style={{color: TEAL}}>trong thư mục dự án</span></Giua>
            <TheTo x={160} y={200} w={780} h={360} from={at(11, 'luôn')} a={at(11, 'luôn')} c={TEAL} e="✓" t="~/du-an/tiem-banh" s="Claude làm việc trong thư mục bạn mở và thư mục con" size={36} es={84} />
            <TheTo x={980} y={200} w={780} h={360} from={at(11, 'không')} a={at(11, 'không')} c={RED} e="✗" t="~ hoặc C:\Users\ten-ban" s="Lộ .ssh, .aws, .env của dự án khác" size={36} es={84} />
            <TuMoi a={at(11, 'thư', 4)} tu="Thư mục home" nghia="Thư mục gốc của tài khoản bạn trên máy" x={160} y={610} w={1600} />
          </Scene>

          {/* 12 status */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Kết quả đúng của bước 2" lon="/status hiện đúng tài khoản" />
            <Lenh a={at(12, 'lệnh')} t="/status" x={160} y={210} w={600} />
            <Cot x={820} y={210} w={940} gap={14}>
              {dong(at(12, 'hiện'), BLU, '1', 'Đúng cách đăng nhập', 'Gói Claude hay Console')}
              {dong(at(12, 'và'), TEAL, '2', 'Đúng tài khoản bạn định dùng')}
            </Cot>
          </Scene>

          {/* 13–14 kiểm tra */}
          <Scene from={st(13)} to={en(14)}>
            <Anh src={A1} a={st(13) + 4} x={120} y={170} w={1080} h={564} iw={1080}>
              <Hl a={at(13, 'một')} b={at(13, 'hai')} y={70} h={64} c={BLU} />
              <Hl a={at(13, 'hai')} b={at(13, 'kết')} y={168} h={250} c={TIM} />
              <Hl a={at(13, 'kết')} b={st(14)} y={438} h={40} c={TEAL} />
            </Anh>
            <div style={{position: 'absolute', left: 1240, top: 100}}><Nho size={28} c={TEAL}>Bước 3</Nho><H1 size={44}>Kiểm tra</H1></div>
            <Cot x={1240} y={220} w={560} gap={12}>
              {dong(at(13, 'một'), BLU, '1', 'claude --version', 'In số phiên bản')}
              {dong(at(13, 'hai'), TIM, '2', 'claude doctor', 'Cách cài, tìm kiếm, tự cập nhật')}
              {dong(at(14, 'ba'), TEAL, '3', 'Thử tạo file', '“Tạo file xin-chao.txt với nội dung Xin chào”')}
            </Cot>
            <div style={{position: 'absolute', left: 1240, top: 690, width: 560, opacity: V(f, at(14, 'lỗi'))}}><div style={{...card, padding: '16px 22px', borderLeft: `8px solid ${CAM}`, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: U.ink}}>Lỗi trong phiên: gõ <b>/doctor</b> để kiểm kỹ, tự sửa một số lỗi</div></div>
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(15, 'cài')}><The a={at(15, 'cài')} c={RED} n="✗" t="“Cài cách nào cũng tự cập nhật”" s={f >= at(15, 'sai') ? 'Chỉ trình cài gốc tự cập nhật' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'đăng')}><The a={at(15, 'đăng')} c={RED} n="✗" t="“Đăng nhập tài khoản nào cũng được”" s={f >= at(15, 'sai', 1) ? 'Console tính tiền theo token' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'chạy')}><The a={at(15, 'chạy')} c={RED} n="✗" t="“Chạy claude ở thư mục home cho tiện”" s={f >= at(15, 'sai', 2) ? 'Để lộ .ssh, .aws, .env của dự án khác' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>bạn</span></Giua>
            <Lenh a={at(16, 'tạo')} nhan="~/.claude/CLAUDE.md · áp dụng cho mọi dự án" t="Luôn trả lời bằng tiếng Việt" x={260} y={200} w={1400} />
            <Hang x={260} y={420} gap={20}>
              <Hien a={at(16, 'giữ')} flex><The a={at(16, 'giữ')} c={TIM} n="✂️" t="Giữ file ngắn" s="Chỉ thói quen của bạn; quy tắc dự án để trong kho" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              <Hien a={at(16, 'trước')} flex><The a={at(16, 'trước')} c={TEAL} n="🔎" t="/status trước phiên quan trọng" s="Tránh đăng nhập nhầm Console" size={30} ss={22} style={{minHeight: 140}} /></Hien>
            </Hang>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Cài và kiểm tra', 'Đủ 3 bước: --version, doctor, tạo file', at(17, 'một')], ['Chạy /status', 'Xác nhận đúng tài khoản', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Chuẩn bị dự án thực hành</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Các tên VS Code, JetBrains, Homebrew, Amazon Bedrock, Google Cloud, Microsoft Foundry là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
