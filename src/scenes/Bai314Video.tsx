// Video Làm ứng dụng 14 (08/12/2026): "Đăng nhập cho người dùng với Supabase Auth", theo KICH-BAN-BAI-314.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Bài không có ảnh; trang Supabase cần đăng nhập nên chỉ nêu bằng chữ.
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
import {BaNhip, card, Cot, Giua, Hang, Hien, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo314.json';
import tlJ from '../timeline314.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 4], ['Buổi 1', 5, 9], ['Màn hình đăng nhập', 10, 14], ['Đổi luật', 15, 20], ['Thử 4 vai', 21, 23], ['Tự làm', 24, 27]] as const;
const mono: React.CSSProperties = {fontFamily: 'monospace', fontWeight: 700};

export type VideoProps = {mcDebug?: boolean};
export const Bai314Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 14 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Đăng nhập cho người dùng với Supabase Auth</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'bảng')} c={BLU} size={34}>🗄️ Bảng cay đã chạy, đồng bộ được</Dau></div>
            <Hang y={390} gap={30}>
              {([['🔐', 'Chỉ người trong nhà xem và sửa lịch tưới', at(1, 'sau'), TEAL], ['🕵️', 'Tự thử vai người lạ để chắc chắn', at(1, 'bạn'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
            <Vien at={at(1, 'chia')} x={960} y={720} c={BLU} size={32}>2 buổi · khoảng 1 tiếng</Vien>
          </Scene>

          {/* 2 hai thứ */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Cần đủ" lon="Hai thứ, thiếu một là hỏng" />
            <Hang x={160} y={210} gap={34}>
              <Hien a={at(2, 'đăng')} flex><The a={at(2, 'đăng')} c={BLU} n="🙋" t="Đăng nhập: bạn là ai?" s="Supabase Auth làm việc này" size={38} ss={28} /></Hien>
              <Hien a={at(2, 'luật')} flex><The a={at(2, 'luật')} c={TEAL} n="🛡️" t="Luật RLS: bạn được làm gì?" s="Cơ sở dữ liệu kiểm trước mỗi lần đọc ghi" size={38} ss={28} /></Hien>
            </Hang>
            <Vien at={at(2, 'có')} x={960} y={470} c={RED} size={32}>Có màn hình đăng nhập mà luật vẫn cho anon ghi</Vien>
            <Vien at={at(2, 'người')} x={960} y={560} c={RED} size={32}>→ người lạ bỏ qua màn hình, gọi thẳng vào bảng</Vien>
          </Scene>

          {/* 3 Supabase Auth */}
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm" e="🔑" ten="Supabase Auth" muc={[['Dịch vụ đăng nhập có sẵn trong Supabase', at(3, 'auth')], ['Tạo tài khoản, ứng dụng gọi hàm đăng nhập', at(3, 'cách')], ['Không cần khóa mới: app.js vẫn chỉ dùng publishable key', at(3, 'áp')]]} />
          </Scene>

          {/* 4 chọn cách */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Chọn cách đăng nhập" lon="Email và mật khẩu" />
            <Hang x={160} y={210} gap={34}>
              <Hien a={at(4, 'bài')} flex><The a={at(4, 'bài')} c={TEAL} n="✓" t="Email + mật khẩu" s="Bạn tự tạo tài khoản cho 3–5 người, không cần gửi email" size={36} ss={28} /></Hien>
              <Hien a={at(4, 'cách', 1)} flex><The a={at(4, 'cách', 1)} c={CAM} n="–" t="Link đăng nhập qua email" s="Email có sẵn chỉ gửi tới thành viên tổ chức Supabase" size={36} ss={28} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 960, top: 520, transform: 'translateX(-50%)'}}><Hien a={at(4, 'address')}><Phim a={at(4, 'address')} k="Email address not authorized" t="lỗi khi gửi tới email người nhà" c={RED} size={32} /></Hien></div>
          </Scene>

          {/* 5 tắt đăng ký */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Buổi 1 · Bước 1" lon="Tắt đăng ký mới" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(5, 'vào')}><The a={at(5, 'vào')} c={BLU} n="1" t="Authentication → Sign In / Providers" size={32} /></Hien>
              <Hien a={at(5, 'tắt', 1)}><The a={at(5, 'tắt', 1)} c={TEAL} n="2" t="Tắt Allow new users to sign up → Save" s="Người lạ không tự tạo tài khoản được nữa" size={32} ss={26} /></Hien>
              <Hien a={at(5, 'nhưng')}><The a={at(5, 'nhưng')} c={RED} n="!" t="Để Email vẫn bật" s="Tắt nó là cả người nhà cũng không đăng nhập được" size={32} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(5, 'sign', 2)} tu="Sign up" nghia="Tự đăng ký tài khoản" x={160} y={700} w={1600} />
          </Scene>

          {/* 6 tạo tài khoản */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2" lon="Tạo tài khoản cho người nhà" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(6, 'authentication')}><The a={at(6, 'authentication')} c={BLU} n="1" t="Authentication → Users → Add user → Create new user" size={30} /></Hien>
              <Hien a={at(6, 'điền')}><The a={at(6, 'điền')} c={TEAL} n="2" t="Email, mật khẩu ≥ 8 ký tự, mỗi người một mật khẩu" size={30} /></Hien>
              <Hien a={at(6, 'để')}><The a={at(6, 'để')} c={TIM} n="3" t="Để nguyên Auto Confirm User → Create user" size={30} /></Hien>
              <Hien a={at(6, 'lặp')}><The a={at(6, 'lặp')} c={CAM} n="↻" t="Lặp lại cho từng người, kể cả bạn" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(6, 'auto', 1)} tu="Auto Confirm" nghia="Tài khoản dùng được ngay, không cần xác nhận qua email" x={160} y={700} w={1600} />
          </Scene>

          {/* 7 tài khoản người lạ */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2" lon="Thêm một tài khoản người lạ" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(7, 'tạo')}><The a={at(7, 'tạo')} c={TIM} n="🕵️" t="Email phụ của bạn, để thử ở Bước 6, xong thì xóa" size={32} /></Hien>
              <Hien a={at(7, 'kết')}><The a={at(7, 'kết')} c={TEAL} n="✓" t="Users có đủ người nhà và tài khoản người lạ" size={32} /></Hien>
              <Hien a={at(7, 'quên')}><The a={at(7, 'quên')} c={BLU} n="🔑" t="Quên mật khẩu: xóa tài khoản, tạo lại cùng email" s="Lịch tưới không mất" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 8 Site URL */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3 · Authentication → URL Configuration" lon="Địa chỉ chuyển hướng" />
            <div style={{position: 'absolute', left: 160, top: 220, width: 1600}}><Hien a={at(8, 'site')}><Phim a={at(8, 'site')} k="Site URL" t="https://vuon-nha-minh-xxxx.vercel.app → Save" c={TEAL} size={34} /></Hien></div>
            <TuMoi a={at(8, 'site', 1)} tu="Site URL" nghia="Địa chỉ chính của ứng dụng, nơi người dùng quay về sau khi đăng nhập" x={160} y={400} w={1600} />
          </Scene>

          {/* 9 Redirect URLs */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3 · Redirect URLs → Add URL" lon="Thêm ba địa chỉ" />
            <Cot x={160} y={200} w={1600} gap={14}>
              {([['http://localhost:8080/**', 'bản trên máy (thay 8080 bằng cổng của bạn)', at(9, 'bản')], ['https://vuon-nha-minh-xxxx.vercel.app/**', 'bản trên Vercel', at(9, 'bản', 1)], ['https://*-<ten-tai-khoan-vercel>.vercel.app/**', 'bản xem trước', at(9, 'bản', 2)]] as const).map(([k, t, a], i) => (
                <Hien key={k} a={a}><div style={{...card, padding: '14px 24px', borderLeft: `8px solid ${ACC[i]}`}}><div style={{...mono, fontSize: 30, color: ACC[i]}}>{k}</div><div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: U.ink, marginTop: 4}}>{t}</div></div></Hien>
              ))}
            </Cot>
            <Vien at={at(9, 'mỗi')} x={960} y={620} c={BLU} size={32}>/** nghĩa là mọi trang con</Vien>
            <Vien at={at(9, 'thiếu')} x={960} y={710} c={RED} size={30}>Thiếu địa chỉ nào: bị chuyển về Site URL hoặc báo lỗi</Vien>
          </Scene>

          {/* 10 đúng thứ tự */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Buổi 2" lon="Giao việc đúng thứ tự" />
            <Vien at={at(10, 'luật')} x={960} y={250} c={CAM} size={34}>Luật RLS có hiệu lực ngay, kể cả bản đang chạy</Vien>
            <Vien at={at(10, 'đổi')} x={960} y={350} c={RED} size={32}>Đổi luật trước → cả nhà thấy danh sách trống</Vien>
            <Hang x={260} y={450} gap={30}>
              <Hien a={at(10, 'vì')} flex><The a={at(10, 'vì')} c={TEAL} n="1" t="Thêm màn hình đăng nhập" size={38} /></Hien>
              <Hien a={at(10, 'vì') + 30} flex><The a={at(10, 'vì') + 30} c={BLU} n="2" t="Rồi mới đổi luật" size={38} /></Hien>
            </Hang>
          </Scene>

          {/* 11 ý 1–3 */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4 · chế độ Plan · chưa đổi luật" lon="Thêm màn hình đăng nhập" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(11, 'một')}><The a={at(11, 'một')} c={BLU} n="1" t="Chưa đăng nhập: chỉ hiện màn hình đăng nhập" size={32} /></Hien>
              <Hien a={at(11, 'hai')}><The a={at(11, 'hai')} c={TEAL} n="2" t="Đăng nhập xong: ứng dụng như cũ, có email và nút Đăng xuất" s="Tải lại vẫn giữ đăng nhập" size={32} ss={26} /></Hien>
              <Hien a={at(11, 'ba')}><The a={at(11, 'ba')} c={RED} n="3" t="Không có nút Đăng ký" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 12 ý 4–5 */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 4" lon="Báo lỗi, đồng bộ và ràng buộc" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(12, 'bốn')}><The a={at(12, 'bốn')} c={CAM} n="4" t="Báo lỗi tiếng Việt: sai mật khẩu, mất mạng" size={32} /></Hien>
              <Hien a={at(12, 'năm')}><The a={at(12, 'năm')} c={TIM} n="5" t="Realtime bắt đầu sau khi đăng nhập, dừng khi đăng xuất" size={32} /></Hien>
              <Hien a={at(12, 'rồi')}><The a={at(12, 'rồi')} c={RED} n="🔒" t="Chỉ publishable key · không secret, service_role, admin" s="Chưa đổi luật RLS" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 13 kiểm kế hoạch */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Đọc kế hoạch" lon="Có gì, không có gì" />
            <Hang x={160} y={210} gap={20}>
              {([['sb_secret_', at(13, 'không')], ['service_role', at(13, 'không') + 15], ['admin', at(13, 'không') + 30], ['signUp', at(13, 'không', 1)]] as const).map(([k, a]) => (
                <Hien key={k} a={a} flex><Phim a={a} k={k} t="không có" c={RED} size={32} /></Hien>
              ))}
            </Hang>
            <div style={{position: 'absolute', left: 960, top: 400, transform: 'translateX(-50%)'}}><Hien a={at(13, 'đăng')}><Phim a={at(13, 'đăng')} k="signInWithPassword" t="đăng nhập dùng hàm này" c={TEAL} size={36} /></Hien></div>
            <TuMoi a={at(13, 'signinwithpassword', 1)} tu="signInWithPassword" nghia="Hàm đăng nhập bằng email và mật khẩu của Supabase" x={160} y={560} w={1600} />
          </Scene>

          {/* 14 thử, commit */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Thử trên máy" lon="Rồi đẩy lên Vercel" />
            <Hang x={120} y={200} gap={16}>
              {([['Đăng nhập → thấy danh sách', at(14, 'thử')], ['Đăng xuất → về màn hình đăng nhập', at(14, 'đăng', 1)], ['Sai mật khẩu → báo lỗi tiếng Việt', at(14, 'nhập', 2)]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <div style={{position: 'absolute', left: 120, top: 400, width: 1680}}><Hien a={at(14, 'đạt')}><Phim a={at(14, 'đạt')} k='commit "Thêm màn hình đăng nhập"' t="→ đẩy lên → Vercel Ready" c={TEAL} size={30} /></Hien></div>
            <Vien at={at(14, 'kết')} x={960} y={560} c={TEAL} size={30}>Tab ẩn danh: chỉ thấy màn hình đăng nhập</Vien>
            <TuMoi a={at(14, 'tab', 1)} tu="Tab ẩn danh" nghia="Cửa sổ trình duyệt không mang theo đăng nhập cũ" x={120} y={660} w={1680} />
          </Scene>

          {/* 15 bảng thành viên */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 5 · /clear · chế độ Plan" lon="Chỉ người trong nhà" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(15, 'ý')}><The a={at(15, 'ý')} c={BLU} n="1" t="Tạo bảng thanh_vien_nha: email, ghi_chu" s="Bật RLS · không cấp quyền gì cho anon, authenticated" size={32} ss={26} /></Hien>
              <Hien a={at(15, 'ý', 1)}><The a={at(15, 'ý', 1)} c={TEAL} n="2" t="Thêm email của bạn và người nhà" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 16 hàm kiểm tra */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Ý 3 · theo cách Supabase khuyên" lon="Hàm kiểm tra thành viên" />
            <Vien at={at(16, 'ý')} x={960} y={240} c={BLU} size={32}>Email người đang đăng nhập có trong thanh_vien_nha không?</Vien>
            <Hang x={160} y={330} gap={20}>
              <Hien a={at(16, 'hàm', 1)} flex><Phim a={at(16, 'hàm', 1)} k="security definer" t="" c={TIM} size={32} /></Hien>
              <Hien a={at(16, 'trong', 1)} flex><Phim a={at(16, 'trong', 1)} k="schema private" t="không công khai" c={BLU} size={32} /></Hien>
              <Hien a={at(16, 'đặt')} flex><Phim a={at(16, 'đặt')} k="set search_path = ''" t="" c={TEAL} size={32} /></Hien>
            </Hang>
            <TuMoi a={at(16, 'schema', 1)} tu="Schema" nghia="Ngăn chứa bảng và hàm trong cơ sở dữ liệu" x={160} y={540} w={1600} />
          </Scene>

          {/* 17 security definer */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Vì sao" lon="Security definer và search_path" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(17, 'hàm')}><The a={at(17, 'hàm')} c={TIM} n="👤" t="Chạy bằng quyền người tạo" s="Luật tra được bảng thành viên, trình duyệt vẫn không đọc được" size={34} ss={28} /></Hien>
              <Hien a={at(17, 'đặt')}><The a={at(17, 'đặt')} c={TEAL} n="🧭" t="search_path rỗng" s="Hàm không bị lừa dùng nhầm bảng giả" size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 18 ý 4–6 */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Ý 4 – 6" lon="Đổi luật bảng cay" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(18, 'ý')}><The a={at(18, 'ý')} c={RED} n="4" t="Thu hồi mọi quyền của anon, xóa 4 policy cũ" size={30} /></Hien>
              <Hien a={at(18, 'cấp')}><The a={at(18, 'cấp')} c={TEAL} n="✓" t="Cấp 4 quyền cho authenticated, policy mới chỉ cho phép khi hàm trả về đúng" size={30} /></Hien>
              <Hien a={at(18, 'ý', 1)}><The a={at(18, 'ý', 1)} c={CAM} n="5" t="Không dùng user_metadata để phân quyền" size={30} /></Hien>
              <Hien a={at(18, 'ý', 2)}><The a={at(18, 'ý', 2)} c={TIM} n="6" t="Chạy Security Advisor" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(18, 'user', 1)} tu="user_metadata" nghia="Thông tin người dùng tự sửa được, nên không dùng để phân quyền" x={160} y={680} w={1600} />
          </Scene>

          {/* 19 kết quả */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Kế hoạch phải có" lon="revoke anon · 4 policy to authenticated" />
            <Cot x={160} y={210} w={1600} gap={16}>
              <Hien a={at(19, 'đồng')}><The a={at(19, 'đồng')} c={BLU} n="👀" t="Đồng ý, duyệt từng lệnh" size={32} /></Hien>
              <Hien a={at(19, 'kết')}><The a={at(19, 'kết')} c={TEAL} n="✓" t="Database → Policies: 4 luật ghi authenticated" s="Không còn luật nào cho anon · người nhà vẫn thấy danh sách" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 20 khi trống */}
          <Scene from={st(20)} to={en(20)}>
            <Tieu a={st(20) + 4} nho="Gặp lỗi" lon="Người nhà đăng nhập mà danh sách trống" />
            <Cot x={160} y={210} w={1600} gap={16}>
              <Hien a={at(20, 'email')}><The a={at(20, 'email')} c={CAM} n="?" t="Email chưa có trong thanh_vien_nha" size={32} /></Hien>
              <Hien a={at(20, 'hoặc')}><The a={at(20, 'hoặc')} c={CAM} n="Aa" t="Gõ khác chữ hoa chữ thường" size={32} /></Hien>
              <Hien a={at(20, 'nhờ')}><The a={at(20, 'nhờ')} c={TEAL} n="→" t="Nhờ Claude kiểm bảng đó qua MCP" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 21 bốn vai */}
          <Scene from={st(21)} to={en(21)}>
            <Tieu a={st(21) + 4} nho="Bước 6" lon="Tự thử bốn vai" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(21, 'người')}><The a={at(21, 'người')} c={RED} n="1" t="Người lạ mở link (tab ẩn danh)" s="Chỉ thấy màn hình đăng nhập" size={32} ss={26} /></Hien>
              <Hien a={at(21, 'có')}><The a={at(21, 'có')} c={CAM} n="2" t="Có tài khoản, không phải người nhà" s="Danh sách trống, thêm cây báo lỗi" size={32} ss={26} /></Hien>
              <Hien a={at(21, 'người', 3)}><The a={at(21, 'người', 3)} c={TEAL} n="3" t="Người nhà, đăng nhập trên 2 máy" s="Thêm cây: máy kia tự hiện" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 22 người lạ có khóa */}
          <Scene from={st(22)} to={en(22)}>
            <Tieu a={st(22) + 4} nho="Vai thứ 4, khó nhất" lon="Người lạ có khóa công khai" />
            <Vien at={at(22, 'nhờ')} x={960} y={230} c={TIM} size={30}>Claude đóng vai: không MCP, không secret key</Vien>
            <Hang x={160} y={310} gap={20}>
              {([['Đọc bảng cay', at(22, 'thử')], ['Thêm dòng “thu nguoi la”', at(22, 'thử', 1)], ['Đọc thanh_vien_nha', at(22, 'thử', 3)]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={32} /></Hien>
              ))}
            </Hang>
            <Vien at={at(22, 'cả')} x={960} y={500} c={TEAL} size={32}>Cả ba: bị từ chối hoặc rỗng</Vien>
            <TuMoi a={at(22, 'rest', 1)} tu="REST API" nghia="Cách gọi thẳng vào cơ sở dữ liệu qua địa chỉ web, không cần mở ứng dụng" x={160} y={600} w={1600} />
          </Scene>

          {/* 23 dọn dẹp */}
          <Scene from={st(23)} to={en(23)}>
            <Tieu a={st(23) + 4} nho="Sau khi thử" lon="Sửa, dọn và đọc lại" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(23, 'thêm')}><The a={at(23, 'thêm')} c={RED} n="!" t="Thêm được dòng: luật chưa đúng → đưa kết quả cho Claude sửa" size={32} /></Hien>
              <Hien a={at(23, 'xong')}><The a={at(23, 'xong')} c={BLU} n="🗑️" t="Xóa tài khoản người lạ, đọc lại Security Advisor" size={32} /></Hien>
              <Hien a={at(23, 'nút')}><The a={at(23, 'nút')} c={TEAL} n="🤖" t="Nút Hỏi AI về cây vẫn công khai" s="Vẫn được 4 lớp chống lạm dụng bảo vệ" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 24 hiểu lầm */}
          <Scene from={st(24)} to={en(24)}>
            <Giua a={st(24) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(24, 'có')}><The a={at(24, 'có')} c={RED} n="✗" t="“Có màn hình đăng nhập là an toàn”" s={f >= at(24, 'sai') ? 'Người lạ có khóa công khai gọi thẳng vào bảng · luật RLS mới chặn' : ''} size={36} ss={28} /></Hien>
              <Hien a={at(24, 'đổi')}><The a={at(24, 'đổi')} c={RED} n="✗" t="“Đổi luật trước cho chắc”" s={f >= at(24, 'sai', 1) ? 'Cả nhà thấy danh sách trống ngay lập tức' : ''} size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 25 mẹo */}
          <Scene from={st(25)} to={en(25)}>
            <Giua a={st(25) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['1️⃣', 'Đăng nhập trước', 'Đổi luật sau', TEAL, at(25, 'đăng')], ['🕵️', 'Thử vai người lạ có khóa công khai', 'Màn hình đăng nhập không chặn ai', BLU, at(25, 'thử')], ['🚫', 'Không phân quyền bằng user_metadata', 'Người dùng tự sửa được', TIM, at(25, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={460} from={st(25) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={84} />
            ))}
          </Scene>

          {/* 26 áp dụng */}
          <Scene from={st(26)} to={en(26)}>
            <Giua a={st(26) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={240} w={1320} gap={24}>
              <Hien a={at(26, 'đăng')}><The a={at(26, 'đăng')} c={U.teal} n="1" t="Đăng nhập: ai · Luật: được làm gì" s="Cần cả hai" size={38} ss={30} /></Hien>
              <Hien a={at(26, 'mỗi')}><The a={at(26, 'mỗi')} c={TIM} n="2" t="Mỗi lần đổi quyền, tự đóng vai người lạ để thử" size={38} /></Hien>
            </Cot>
          </Scene>

          {/* 27 đến lượt bạn */}
          <Scene from={st(27)} to={en(27)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Chuẩn bị trên Supabase', 'Tắt đăng ký, tạo tài khoản, địa chỉ chuyển hướng', at(27, 'một')], ['Đăng nhập rồi mới đổi luật', 'Đúng thứ tự', at(27, 'hai')], ['Tự thử đủ bốn vai', 'Kể cả người lạ có khóa', at(27, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(27, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: sửa, nâng cấp không làm gián đoạn</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(27, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Supabase, Vercel là thương hiệu của các công ty tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
