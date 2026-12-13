// Video Làm website trên Desktop 21 (09/12/2026): "Nối Claude Code với tài khoản Hostinger", theo KICH-BAN-BAI-421.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Ảnh 01, 02 là ảnh chụp tay giao diện claude.ai (13/11/2026) có sẵn trong bài; trang Hostinger cần đăng nhập nên dựng bằng thẻ.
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
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo421.json';
import tlJ from '../timeline421.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const A1 = 'bai421/01-menu-cong-plugins.webp';
const A2 = 'bai421/02-tim-plugin-hostinger.webp';
const CHAP = [['Rủi ro', 1, 6], ['Cài plugin', 7, 10], ['Đăng nhập', 11, 12], ['Thử chỉ đọc', 13, 15], ['Tự làm', 16, 18]] as const;

const Y = '#f2c94c';
const Lenh: React.FC<{a: number; lines: React.ReactNode[]; y?: number; size?: number; x?: number; w?: number}> = ({a, lines, y = 210, size = 26, x = 160, w = 1600}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: '20px 30px', background: '#0f2430', fontFamily: 'monospace', fontSize: size, lineHeight: 1.55, color: '#e6f1f5'}}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </div>
  );
};

// Bảng mức quyền (chữ bài)
const QUYEN = [
  ['👀', 'Xem thông tin', 'Danh sách website, tên miền', 'Thấp', TEAL],
  ['⬆️', 'Đưa website lên', 'Ghi đè nội dung website', 'Cao, không hoàn tác được', RED],
  ['🌐', 'DNS, tên miền', 'Đổi bản ghi', 'Cao, website và email có thể ngừng', RED],
  ['💳', 'Máy chủ, thanh toán', 'VPS, gói dịch vụ', 'Cao, có thể phát sinh chi phí', RED],
] as const;
const BangQuyen: React.FC<{a: number[]; y: number}> = ({a, y}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 160, right: 160, top: y}}>
      <div style={{...card, padding: 0, overflow: 'hidden'}}>
        <div style={{display: 'grid', gridTemplateColumns: '380px 1fr 460px', background: '#eef2f7'}}>
          {['Nhóm việc', 'Ví dụ', 'Mức rủi ro'].map(h => <div key={h} style={{padding: '12px 22px', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#5b6475'}}>{h}</div>)}
        </div>
        {QUYEN.map(([e, t, vd, r, c], i) => (
          <div key={t} style={{display: 'grid', gridTemplateColumns: '380px 1fr 460px', borderTop: '2px solid #eef1f5', opacity: 0.15 + 0.85 * V(f, a[i])}}>
            <div style={{padding: '14px 22px', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: U.ink}}>{e} {t}</div>
            <div style={{padding: '14px 22px', fontFamily: FONT, fontSize: 26, color: U.ink}}>{vd}</div>
            <div style={{padding: '14px 22px', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: c, background: `${c}12`}}>{r}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai421Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 21 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Nối Claude Code với Hostinger</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🏢 Đã chọn Hostinger</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'nối')} flex><The a={at(1, 'nối')} c={TIM} n="🔌" t="Nối an toàn" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'thử')} flex><The a={at(1, 'thử')} c={TEAL} n="👀" t="Thử bằng yêu cầu chỉ đọc" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 20 phút</Vien>
          </Scene>

          {/* 2 bước nhảy rủi ro */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Đi chậm hơn mọi bài trước" lon="Bước nhảy lớn về rủi ro" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 230, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
              <div style={{flex: 1, opacity: V(f, at(2, 'từ'))}}><The a={at(2, 'từ')} c={TEAL} n="💻" t="Trước: chỉ file trong máy bạn" size={32} style={{minHeight: 150}} /></div>
              <span style={{fontFamily: FONT, fontSize: 60, color: CAM, opacity: V(f, at(2, 'nối'))}}>→</span>
              <div style={{flex: 1, opacity: V(f, at(2, 'nối'))}}><The a={at(2, 'nối')} c={RED} n="🏢" t="Giờ: tài khoản, website thật, thông tin thanh toán" size={32} style={{minHeight: 150}} /></div>
            </div>
          </Scene>

          {/* 3 plugin, MCP */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Do Hostinger phát hành" lon="Plugin và MCP" />
            <TuMoi a={at(3, 'plugin')} tu="Plugin" nghia="Gói mở rộng cho Claude Code, ở đây do Hostinger phát hành" x={160} y={200} w={1600} />
            <Vien at={at(3, 'bạn')} x={960} y={400} c={TEAL} size={28}>Không cần cài Node.js hay công cụ dòng lệnh nào</Vien>
            <TuMoi a={at(3, 'mcp', 1)} tu="MCP" nghia="Cách chuẩn để Claude nối với một dịch vụ bên ngoài" x={160} y={480} w={1600} />
          </Scene>

          {/* 4 mức quyền 1 */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1 · kết nối phủ gần như toàn bộ tài khoản" lon="Hiểu mức quyền trước khi cấp" />
            <BangQuyen a={[at(4, 'xem'), at(4, 'đưa'), 1e9, 1e9]} y={200} />
          </Scene>

          {/* 5 mức quyền 2 */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · kết nối phủ gần như toàn bộ tài khoản" lon="Hiểu mức quyền trước khi cấp" />
            <BangQuyen a={[st(5), st(5), at(5, 'đổi'), at(5, 'máy')]} y={200} />
            <TuMoi a={at(5, 'ghi', 1)} tu="Ghi đè" nghia="Thay hẳn nội dung cũ bằng nội dung mới" x={160} y={590} w={1600} />
          </Scene>

          {/* 6 ba quy tắc */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Khi dùng kết nối Hostinger" lon="Ba quy tắc cứng" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(6, 'một')}><The a={at(6, 'một')} c={BLU} n="1" t="Chỉ làm ở chế độ Manual, đọc kỹ từng yêu cầu" size={30} /></Hien>
              <Hien a={at(6, 'hai')}><The a={at(6, 'hai')} c={CAM} n="2" t="Ghi đè, xóa, mua, đổi DNS: không chọn cho phép luôn" size={30} /></Hien>
              <Hien a={at(6, 'ba', 1)}><The a={at(6, 'ba', 1)} c={RED} n="3" t="Không dùng Auto hay Bypass permissions trong phiên có Hostinger" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 7 menu + */}
          <Scene from={st(7)} to={en(7)}>
            <Anh src={A1} a={st(7) + 4} x={120} y={160} w={1080} h={615} iw={1080}>
              <Hl a={at(7, 'bấm')} b={at(7, 'di')} x={398} w={44} y={308} h={44} c={RED} />
              <Hl a={at(7, 'di')} b={at(7, 'chọn')} x={405} w={194} y={432} h={32} c={RED} />
              <Hl a={at(7, 'chọn')} x={600} w={155} y={430} h={30} c={RED} />
            </Anh>
            <Cot x={1240} y={170} w={560} gap={12}>
              <Hien a={at(7, 'mở')}><The a={at(7, 'mở')} c={BLU} n="💻" t="Tab Code · phiên Local · tiem-hoa" size={26} /></Hien>
              <Hien a={at(7, 'bấm')}><The a={at(7, 'bấm')} c={ACC[0]} n="1" t="Dấu + cạnh ô nhập" size={26} /></Hien>
              <Hien a={at(7, 'di')}><The a={at(7, 'di')} c={ACC[1]} n="2" t="Plugins" size={26} /></Hien>
              <Hien a={at(7, 'chọn')}><The a={at(7, 'chọn')} c={ACC[2]} n="3" t="Browse plugins" size={26} /></Hien>
            </Cot>
          </Scene>

          {/* 8 tìm plugin */}
          <Scene from={st(8)} to={en(8)}>
            <Anh src={A2} a={st(8) + 4} x={120} y={160} w={1080} h={615} iw={1080}>
              <Hl a={at(8, 'gõ')} b={at(8, 'chọn')} x={638} w={148} y={50} h={35} c={RED} />
              <Hl a={at(8, 'chọn')} x={330} w={408} y={90} h={46} c={TEAL} />
              <Hl a={at(8, 'bấm')} x={823} w={53} y={97} h={34} c={RED} />
            </Anh>
            <Cot x={1240} y={170} w={560} gap={12}>
              <Hien a={at(8, 'gõ')}><The a={at(8, 'gõ')} c={ACC[0]} n="1" t="Search: Hostinger" size={26} /></Hien>
              <Hien a={at(8, 'chọn')}><The a={at(8, 'chọn')} c={ACC[1]} n="2" t="Hostinger Connector" s="Dấu xác minh · nhãn Plugin · hostinger/claude-plugin" size={26} ss={22} /></Hien>
              <Hien a={at(8, 'bấm')}><The a={at(8, 'bấm')} c={ACC[2]} n="3" t="Add" size={26} /></Hien>
            </Cot>
          </Scene>

          {/* 9 không nhầm */}
          <Scene from={st(9)} to={en(9)}>
            <Anh src={A2} a={st(9)} x={120} y={160} w={1080} h={615} iw={1080}>
              <Hl a={st(9)} x={330} w={408} y={90} h={46} c={TEAL} />
              <Hl a={at(9, 'còn')} x={330} w={540} y={139} h={92} c={RED} />
            </Anh>
            <Cot x={1240} y={170} w={560} gap={12}>
              <Hien a={at(9, 'còn')}><The a={at(9, 'còn')} c={RED} n="✗" t="Nhãn Community, loại Connector" s="Mục khác, không phải plugin bài này" size={26} ss={22} /></Hien>
              <Hien a={at(9, 'kết')}><The a={at(9, 'kết')} c={TEAL} n="✓" t="+ → Plugins: thấy Hostinger Connector đã cài" size={26} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 120, top: 785, fontFamily: FONT, fontSize: 18, color: '#9aa3b2', opacity: V(f, st(9))}}>Ảnh chụp giao diện web claude.ai ngày 13/11/2026; ứng dụng Desktop dùng cùng danh mục</div>
          </Scene>

          {/* 10 nguồn tin cậy */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Plugin chạy cùng quyền của phiên" lon="Chỉ cài plugin từ nguồn tin cậy" />
            <Hang x={160} y={220} gap={20}>
              <Hien a={at(10, 'chỉ')} flex><The a={at(10, 'chỉ')} c={TEAL} n="✓" t="Nguồn bạn tin cậy" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(10, 'plugin', 1)} flex><The a={at(10, 'plugin', 1)} c={RED} n="⚠️" t="Plugin lạ nguy hiểm như phần mềm lạ" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
          </Scene>

          {/* 11 /mcp */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3" lon="Đăng nhập bằng /mcp" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 200, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              {([['1', 'Gõ /mcp, nhấn Enter', at(11, 'trong')], ['2', 'Chọn hostinger → đăng nhập', at(11, 'chọn')], ['3', 'Kiểm tra địa chỉ đúng của Hostinger', at(11, 'kiểm')], ['4', 'Đăng nhập, cho phép, quay lại ứng dụng', at(11, 'kiểm') + 30]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 100}} /></Hien>
              ))}
            </div>
          </Scene>

          {/* 12 không dán mật khẩu */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Đăng nhập trên trang của Hostinger" lon="Claude không thấy mật khẩu" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(12, 'ai')}><The a={at(12, 'ai')} c={RED} n="🚫" t="Ai đề nghị dán mật khẩu vào ô chat, kể cả Claude: từ chối" size={30} /></Hien>
              <Hien a={at(12, 'và')}><The a={at(12, 'và')} c={BLU} n="🔐" t="Bật xác thực hai lớp cho Hostinger trước khi nối" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 13 prompt chỉ đọc */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 4 · thử kết nối mới bằng việc không gây hại" lon="Yêu cầu chỉ đọc" />
            <Lenh a={at(13, 'nhờ')} y={200} size={25} lines={[
              'Dùng kết nối Hostinger để liệt kê các website và tên miền trong tài khoản của tôi.',
              <span style={{opacity: V(f, at(13, 'chỉ', 1))}}><span style={{color: Y}}>Chỉ đọc. Không thay đổi gì.</span> Sau đó cho tôi biết bạn định gọi những công cụ nào</span>,
              <span style={{opacity: V(f, at(13, 'rồi'))}}>nếu tôi yêu cầu đưa website lên, và công cụ nào không thể hoàn tác.</span>,
            ]} />
          </Scene>

          {/* 14 đọc tên công cụ */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Trong hộp xin phép" lon="Đọc tên công cụ" />
            <Hang x={160} y={200} gap={20}>
              <Hien a={at(14, 'tên', 1)} flex><The a={at(14, 'tên', 1)} c={TEAL} n="👀" t="list, get" s="Thường là đọc" size={34} ss={26} style={{minHeight: 140}} /></Hien>
              <Hien a={at(14, 'còn')} flex><The a={at(14, 'còn')} c={RED} n="✏️" t="deploy, delete, update" s="Ghi hoặc xóa: đọc kỹ" size={34} ss={26} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(14, 'không')} x={960} y={400} c={BLU} size={26}>Không có kết quả: kiểm tra lại đăng nhập bằng /mcp</Vien>
            <TuMoi a={at(14, 'công', 2)} tu="Công cụ" nghia="Một việc cụ thể Claude được phép gọi qua kết nối" x={160} y={470} w={1600} />
          </Scene>

          {/* 15 tắt khi không dùng */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Khi không cần nữa" lon="Tắt kết nối" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(15, 'vào')} flex><The a={at(15, 'vào')} c={BLU} n="🏢" t="Trang tài khoản Hostinger" s="Thu hồi quyền của ứng dụng" size={30} ss={25} style={{minHeight: 140}} /></Hien>
              <Hien a={at(15, 'hoặc')} flex><The a={at(15, 'hoặc')} c={TIM} n="+" t="+ → Manage plugins" s="Tắt plugin" size={30} ss={25} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(15, 'kết')} x={960} y={420} c={TEAL} size={28}>Kết nối đang tắt thì không thể bị dùng nhầm</Vien>
          </Scene>

          {/* 16 hiểu lầm */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(16, 'đã')}><The a={at(16, 'đã')} c={RED} n="✗" t="“Đã đăng nhập thì Claude tự biết không nên làm gì”" s={f >= at(16, 'sai') ? 'Lớp bảo vệ thực sự là bạn đọc trước khi đồng ý' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'cứ')}><The a={at(16, 'cứ')} c={RED} n="✗" t="“Cứ cho phép luôn cho đỡ phiền”" s={f >= at(16, 'sai', 1) ? 'Các lần sau sẽ không còn được hỏi' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'claude', 1)}><The a={at(16, 'claude', 1)} c={RED} n="✗" t="“Claude cần mật khẩu Hostinger”" s={f >= at(16, 'sai', 2) ? 'Đăng nhập diễn ra trên trang của Hostinger' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 17 mẹo */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['👀', 'Thử bằng yêu cầu chỉ đọc', 'Biết công cụ nào đọc, nào ghi', TEAL, at(17, 'thử')], ['🔎', 'Đọc tên công cụ', 'deploy, delete, update: đọc kỹ', CAM, at(17, 'đọc', 1)], ['🔌', 'Tắt plugin khi không dùng', 'Không thể bị dùng nhầm', TIM, at(17, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(17) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 18 đến lượt bạn */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['2FA, cài đúng plugin', 'Hostinger Connector', at(18, 'một')], ['Đăng nhập /mcp', 'Trên trang của Hostinger', at(18, 'hai')], ['Yêu cầu chỉ đọc', 'Ghi lại công cụ nào là ghi', at(18, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(18, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: đưa website lên Hostinger từ địa chỉ tạm</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Hostinger là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
