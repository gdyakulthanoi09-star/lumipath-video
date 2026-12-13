// Video Làm ứng dụng 9 (06/12/2026): "Đưa ứng dụng lên mạng: GitHub và Vercel", theo KICH-BAN-BAI-309.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Hình: sơ đồ 01, 02 và ảnh thật 04 của bài (public/bai309); màn hình đăng nhập chỉ nêu bằng chữ.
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
import {Anh, BaNhip, card, Cot, Giua, Hang, Hien, Hl, Loi, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo309.json';
import tlJ from '../timeline309.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 6], ['Kiểm trước', 7, 8], ['GitHub', 9, 14], ['Vercel', 15, 18], ['Mỗi lần sửa', 19, 20], ['Tự làm', 21, 24]] as const;
const A = (n: string) => 'bai309/' + n + '.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai309Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 9 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Đưa ứng dụng lên mạng: GitHub và Vercel</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260}}><Dau a={at(1, 'vườn')} c={BLU} size={34}>🌱 Chạy được trên máy · đã kiểm thử</Dau></div>
            <Hang y={400} gap={30}>
              {([['🔒', 'Mã cất trong kho GitHub riêng tư', at(1, 'kho'), TIM], ['📱', 'Link https mở được trên điện thoại cả nhà', at(1, 'link'), TEAL]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
          </Scene>

          {/* 2–3 khái niệm */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="Khái niệm 1" e="🐙" ten="GitHub" muc={[['Nơi cất mã và ghi lại từng lần sửa', at(2, 'nơi')], ['Claude lưu thay đổi rồi đẩy lên một kho trên GitHub', at(2, 'cách')], ['Mọi lần sửa có dấu vết, lỡ hỏng thì quay lại được', at(2, 'áp')]]} />
            <TuMoi a={at(2, 'kho', 1)} tu="Kho (repository)" nghia="Một thư mục trên mạng chứa toàn bộ mã của một dự án" x={120} y={700} w={1680} />
          </Scene>
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 2" e="▲" ten="Vercel" muc={[['Lấy mã từ GitHub, đưa lên máy chủ, cấp link https', at(3, 'nơi')], ['Nối Vercel với kho một lần', at(3, 'cách')], ['Mỗi lần đẩy mã mới, trang web tự cập nhật', at(3, 'áp')]]} />
            <TuMoi a={at(3, 'https', 1)} tu="https 🔒" nghia="Link có ổ khóa trên thanh địa chỉ: đường truyền được mã hóa" x={120} y={700} w={1680} />
          </Scene>

          {/* 4 commit, push */}
          <Scene from={st(4)} to={en(4)}>
            <Giua a={st(4) + 4}>Hai chữ <span style={{color: TEAL}}>gặp nhiều nhất</span></Giua>
            <Hang x={160} y={200} gap={34}>
              <Hien a={at(4, 'commit')} flex><The a={at(4, 'commit')} c={BLU} t="Commit" s="Một lần lưu kèm ghi chú, như đánh dấu một trang nhật ký" size={40} ss={30} /></Hien>
              <Hien a={at(4, 'push')} flex><The a={at(4, 'push')} c={TIM} t="Push" s="Đẩy các lần lưu lên GitHub" size={40} ss={30} /></Hien>
            </Hang>
            <Hang x={160} y={470} gap={24}>
              {([['git add', 'thêm file vào lần lưu', at(4, 'thêm')], ['git commit', 'lưu kèm ghi chú', at(4, 'lưu', 1)], ['git push', 'đẩy lên', at(4, 'đẩy', 1)]] as const).map(([k, t, a], i) => (
                <Phim key={k} a={a} k={k} t={t} c={ACC[i]} size={34} />
              ))}
            </Hang>
            <Vien at={at(4, 'claude')} x={960} y={700} c={TEAL} size={34}>Claude gõ lệnh, bạn đọc và đồng ý</Vien>
          </Scene>

          {/* 5 sơ đồ ba chặng */}
          <Scene from={st(5)} to={en(5)}>
            <Anh src={A('01-tu-may-len-mang')} a={st(5) + 6} x={160} y={160} w={560} h={615} iw={560}>
              <Hl a={at(5, 'một')} b={at(5, 'hai')} x={34} w={492} y={110} h={84} c={TEAL} />
              <Hl a={at(5, 'hai')} b={at(5, 'ba')} x={34} w={492} y={232} h={104} c={BLU} />
              <Hl a={at(5, 'ba')} b={at(5, 'bạn')} x={34} w={492} y={373} h={104} c={TIM} />
            </Anh>
            <Cot x={820} y={200} w={960} gap={18}>
              <Hien a={at(5, 'một')}><The a={at(5, 'một')} c={TEAL} n="1" t="Máy của bạn" s="Claude ghi lại thay đổi (commit) rồi đẩy lên (push)" size={36} ss={28} /></Hien>
              <Hien a={at(5, 'hai')}><The a={at(5, 'hai')} c={BLU} n="2" t="GitHub: kho riêng tư" size={36} /></Hien>
              <Hien a={at(5, 'ba')}><The a={at(5, 'ba')} c={TIM} n="3" t="Vercel tự dựng và đăng trang" size={36} /></Hien>
            </Cot>
            <Vien at={at(5, 'bạn')} x={1300} y={700} c={CAM} size={30}>Bạn chỉ làm chặng 1 · chặng 2, 3 tự chạy</Vien>
          </Scene>

          {/* 6 kho riêng tư, web công khai */}
          <Scene from={st(6)} to={en(6)}>
            <Giua a={st(6) + 4}>Kho riêng tư <span style={{color: RED}}>≠</span> trang web riêng tư</Giua>
            <Hang x={160} y={200} gap={34}>
              <Hien a={at(6, 'private')} flex><The a={at(6, 'private')} c={TIM} n="🔒" t="Private: chỉ giấu mã trên GitHub" size={36} /></Hien>
              <Hien a={at(6, 'trang', 2)} flex><The a={at(6, 'trang', 2)} c={RED} n="🌐" t="Trang web vẫn công khai" s="Ai có link đều mở được, xem được mọi file trình duyệt tải về" size={36} ss={28} /></Hien>
            </Hang>
            <Vien at={at(6, 'vì')} x={960} y={500} c={RED} size={34}>Không bao giờ để mật khẩu, khóa bí mật trong index.html, app.js</Vien>
            <TuMoi a={at(6, 'xem', 2)} tu="Xem nguồn trang" nghia="Bấm chuột phải trên trang web → hiện toàn bộ mã trình duyệt nhận được" x={160} y={620} w={1600} />
          </Scene>

          {/* 7 lời kiểm tra */}
          <Scene from={st(7)} to={en(7)}>
            <Loi a={st(7) + 4} x={100} y={60} w={1720} size={28} nhan="📝 Kiểm tra trước khi đẩy (đúng như bài)" noi={3} na={at(7, 'trang')} dong={['Tôi sắp đưa thư mục này lên kho GitHub riêng tư rồi triển khai bằng Vercel.', 'Kiểm tra và báo cáo, chưa sửa file:', '1. Trang chính có tên index.html ở thư mục gốc không?', '2. Có file nào chứa mật khẩu, khóa API, token, thông tin cá nhân không?', '3. Có .gitignore chưa? Chưa thì đề xuất bỏ qua: .env*, node_modules, sao-luu/, kiem-thu/,', '   .playwright-mcp/, CLAUDE.local.md, .claude/settings.local.json, file nhật ký /export.']} />
            <Vien at={at(7, 'thiếu')} x={960} y={560} c={RED} size={34}>Thiếu index.html → lên mạng báo 404 Not Found</Vien>
            <TuMoi a={at(7, 'mã')} tu="404" nghia="Mã lỗi nghĩa là không tìm thấy trang" x={100} y={660} w={1720} />
          </Scene>

          {/* 8 gitignore */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 1" lon=".gitignore: những thứ không đưa lên" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 210, display: 'flex', flexWrap: 'wrap', gap: 18}}>
              {(['sao-luu/', 'kiem-thu/', '.playwright-mcp/', '.env*', 'CLAUDE.local.md', '.claude/settings.local.json'] as const).map((t, i) => (
                <div key={t} style={{...card, padding: '14px 24px', fontFamily: 'monospace', fontSize: 32, fontWeight: 700, color: ACC[i % ACC.length], opacity: V(f, at(8, 'gitignore') + i * 4)}}>{t}</div>
              ))}
            </div>
            <Cot x={160} y={420} w={1600} gap={18}>
              <Hien a={at(8, 'kết')}><The a={at(8, 'kết')} c={TEAL} n="✓" t="Có index.html · không có file bí mật · có danh sách bỏ qua" size={34} /></Hien>
              <Hien a={at(8, 'nếu')}><The a={at(8, 'nếu')} c={RED} n="!" t="Có file chứa bí mật → dừng" s="Xóa khỏi thư mục, đổi mật khẩu đó rồi mới đi tiếp" size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 9 tài khoản GitHub */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2" lon="Chuẩn bị GitHub" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <Phim a={at(9, 'tạo')} k="github.com → Sign up" t="tạo tài khoản" c={BLU} size={36} />
              <Phim a={at(9, 'bật')} k="Xác thực hai lớp" t="bật ngay" c={TEAL} size={36} />
            </Cot>
            <TuMoi a={at(9, 'nghĩa')} tu="Xác thực hai lớp" nghia="Đăng nhập phải có thêm mã từ điện thoại: kẻ gian biết mật khẩu cũng không vào được" x={160} y={480} w={1600} />
          </Scene>

          {/* 10 cài gh */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 2" lon="Cài công cụ dòng lệnh của GitHub" />
            <Cot x={160} y={200} w={1600} gap={18}>
              <Phim a={at(10, 'winget')} k="winget install --id GitHub.cli --source winget" t="" c={BLU} size={34} />
              <Hien a={at(10, 'báo')}><The a={at(10, 'báo')} c={CAM} n="!" t="Không nhận ra winget, hoặc máy Mac" s="Tải bộ cài ở cli.github.com" size={34} ss={28} /></Hien>
            </Cot>
            <TuMoi a={at(10, 'winget', 2)} b={at(10, 'công', 1)} tu="winget" nghia="Kho cài phần mềm có sẵn trên Windows: gõ một lệnh là cài xong" x={160} y={520} w={1600} />
            <TuMoi a={at(10, 'công', 1)} tu="Công cụ dòng lệnh (CLI)" nghia="Phần mềm điều khiển bằng gõ chữ trong terminal" x={160} y={520} w={1600} />
          </Scene>

          {/* 11 gh auth login */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Mở lại PowerShell" lon="gh auth login" />
            <Hang x={120} y={210} gap={16}>
              {(['GitHub.com', 'HTTPS', 'Yes', 'Login with a web browser'] as const).map((t, i) => (
                <Hien key={t} a={at(11, 'chọn') + i * 12} flex><The a={at(11, 'chọn') + i * 12} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={30} /></Hien>
              ))}
            </Hang>
            <div style={{position: 'absolute', left: 120, top: 400, width: 1680}}><Hien a={at(11, 'chép')}><The a={at(11, 'chép')} c={BLU} t="Chép mã ngắn → Enter → dán vào trang GitHub → Authorize" size={34} /></Hien></div>
            <Vien at={at(11, 'kết')} x={960} y={620} c={TEAL} size={36}>✓ PowerShell báo “Logged in as …”</Vien>
          </Scene>

          {/* 12 lời đẩy lên */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 100, top: 50}}><Phim a={at(12, 'continue')} k="claude --continue" t="trong vuon-nha-minh" c={BLU} size={32} /></div>
            <Loi a={at(12, 'giao')} x={100} y={160} w={1720} size={28} nhan="📝 Đẩy lên GitHub riêng tư (đúng như bài)" noi={4} na={at(12, 'tạo')} dong={['Đưa thư mục này lên GitHub:', '1. Chưa dùng Git thì khởi tạo. Kiểm .gitignore đủ các mục đã nêu, thiếu thì thêm.', '2. Git chưa có tên, email người commit thì hỏi tôi, đừng tự điền.', '3. Commit đầu tiên ghi chú "Phiên bản đầu tiên của Vườn nhà mình".', '4. Dùng GitHub CLI tạo kho RIÊNG TƯ tên vuon-nha-minh và đẩy mã lên.', 'Trước mỗi lệnh, giải thích ngắn lệnh đó làm gì. Xong cho tôi link kho.']} />
            <TuMoi a={at(12, 'git', 1)} tu="Git và GitHub" nghia="Git: chương trình trên máy ghi lịch sử sửa · GitHub: nơi cất lịch sử đó trên mạng" x={100} y={660} w={1720} />
          </Scene>

          {/* 13 kiểm kho */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Đọc từng lệnh" lon="Để ý chữ --private" />
            <div style={{position: 'absolute', left: 160, top: 210}}><Phim a={at(13, 'để')} k="gh repo create vuon-nha-minh --private …" t="thiếu --private là kho công khai" c={RED} size={34} /></div>
            <Cot x={160} y={360} w={1600} gap={18}>
              <Hien a={at(13, 'kết')}><The a={at(13, 'kết')} c={TIM} n="🔒" t="Cạnh tên kho có chữ Private" size={34} /></Hien>
              <Hien a={at(13, 'có', 1)}><The a={at(13, 'có', 1)} c={TEAL} n="✓" t="Có index.html, app.js, cay-canh.json…" size={34} /></Hien>
              <Hien a={at(13, 'không')}><The a={at(13, 'không')} c={RED} n="✗" t="Không có sao-luu, kiem-thu, .playwright-mcp" size={34} /></Hien>
            </Cot>
          </Scene>

          {/* 14 nhánh GitHub MCP */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Nhánh khác" lon="GitHub MCP thay công cụ dòng lệnh" />
            <Hang x={120} y={210} gap={16}>
              {([['Fine-grained', at(14, 'fine')], ['Chỉ kho vuon-nha-minh', at(14, 'chỉ')], ['Contents: Read and write', at(14, 'quyền')], ['Hạn ngắn', at(14, 'hạn')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} t={t} size={30} /></Hien>
              ))}
            </Hang>
            <Vien at={at(14, 'dán')} x={960} y={420} c={RED} size={34}>Dán vào lệnh cài trong terminal · không bao giờ dán vào khung chat</Vien>
            <div style={{position: 'absolute', left: 120, top: 500, width: 1680}}><Hien a={at(14, 'người')}><The a={at(14, 'người')} c={TEAL} n="✓" t="Người mới: dùng GitHub CLI như trên" size={34} /></Hien></div>
            <TuMoi a={at(14, 'token', 1)} tu="Token" nghia="Chuỗi ký tự dùng thay mật khẩu: ai có nó là vào được kho" x={120} y={660} w={1680} />
          </Scene>

          {/* 15 gói Hobby */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 4" lon="Vercel: gói Hobby miễn phí" />
            <Hang x={160} y={210} gap={34}>
              <Hien a={at(15, 'gói')} flex><The a={at(15, 'gói')} c={TEAL} n="✓" t="Cá nhân, phi thương mại" s="Vườn nhà mình: công cụ gia đình" size={38} ss={30} /></Hien>
              <Hien a={at(15, 'trang')} flex><The a={at(15, 'trang')} c={RED} n="$" t="Cần gói trả phí" s="Thanh toán, bán hàng, quảng cáo, hoặc bạn được trả tiền để làm" size={38} ss={30} /></Hien>
            </Hang>
          </Scene>

          {/* 16 ảnh Vercel Import */}
          <Scene from={st(16)} to={en(16)}>
            <Anh src={A('04-vercel-nhap-kho')} a={st(16) + 6} x={80} y={150} w={1100} h={688} iw={1100}>
              <Hl a={at(16, 'chưa')} b={at(16, 'rồi', 1)} x={14} w={174} y={316} h={40} c={BLU} />
              <Hl a={at(16, 'rồi', 1)} x={448} w={66} y={368} h={38} c={TEAL} />
            </Anh>
            <Cot x={1220} y={160} w={620} gap={14}>
              <Hien a={at(16, 'vào')}><The a={at(16, 'vào')} c={TIM} t="Sign Up → Hobby → Continue with GitHub" size={28} /></Hien>
              <Hien a={at(16, 'add')}><The a={at(16, 'add')} c={CAM} t="Add New… → Project" size={28} /></Hien>
              <Hien a={at(16, 'chưa')}><The a={at(16, 'chưa')} c={BLU} n="1" t="Chưa thấy kho: ô chọn tài khoản" s="Only select repositories → vuon-nha-minh → Install" size={28} ss={24} /></Hien>
              <Hien a={at(16, 'rồi', 1)}><The a={at(16, 'rồi', 1)} c={TEAL} n="2" t="Import cạnh kho" size={28} /></Hien>
            </Cot>
            <TuMoi a={at(16, 'nghĩa')} tu="Only select repositories" nghia="Chỉ cho Vercel thấy đúng kho bạn chọn" x={1220} y={680} w={620} />
          </Scene>

          {/* 17 deploy */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Bước 4" lon="Deploy" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(17, 'để')}><The a={at(17, 'để')} c={BLU} n="1" t="Để Vercel tự nhận dạng (thường là Other), không nhập lệnh build" size={32} /></Hien>
              <Hien a={at(17, 'bấm')}><The a={at(17, 'bấm')} c={TEAL} n="2" t="Bấm Deploy, chờ khoảng 1 phút" size={32} /></Hien>
              <Hien a={at(17, 'lấy')}><The a={at(17, 'lấy')} c={TIM} n="3" t="Link https://vuon-nha-minh-xxxx.vercel.app ở mục Domains" size={32} /></Hien>
            </Cot>
            <Vien at={at(17, 'kết')} x={960} y={560} c={TEAL} size={32}>✓ Trang chúc mừng · link mở ra Vườn nhà mình · có ổ khóa 🔒</Vien>
            <TuMoi a={at(17, 'deploy', 1)} tu="Deploy" nghia="Đưa phiên bản mới lên máy chủ để mọi người mở được" x={160} y={660} w={1600} />
          </Scene>

          {/* 18 thử trên điện thoại */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Bước 5" lon="Thử trên điện thoại" />
            <Hang x={160} y={210} gap={34}>
              <Hien a={at(18, 'mở')} flex><The a={at(18, 'mở')} c={BLU} n="📱" t="Điện thoại: thêm một cây" size={36} /></Hien>
              <Hien a={at(18, 'mở', 1)} flex><The a={at(18, 'mở', 1)} c={CAM} n="💻" t="Máy tính: cây đó không có" size={36} /></Hien>
            </Hang>
            <Cot x={160} y={420} w={1600} gap={18}>
              <Hien a={at(18, 'không', 1)}><The a={at(18, 'không', 1)} c={TEAL} n="✓" t="Không phải lỗi: dữ liệu lưu trong trình duyệt từng máy" size={34} /></Hien>
              <Hien a={at(18, 'muốn')}><The a={at(18, 'muốn')} c={TIM} n="→" t="Cả nhà thấy chung lịch tưới: cần cơ sở dữ liệu (bài Supabase)" size={34} /></Hien>
            </Cot>
          </Scene>

          {/* 19 vòng mỗi lần sửa */}
          <Scene from={st(19)} to={en(19)}>
            <Anh src={A('02-moi-lan-sua')} a={st(19) + 6} x={160} y={150} w={560} h={649} iw={560}>
              <Hl a={at(19, 'giao')} b={at(19, 'bấm')} x={34} w={492} y={110} h={86} c={TEAL} />
              <Hl a={at(19, 'bấm')} b={at(19, 'nhờ')} x={34} w={492} y={242} h={87} c={BLU} />
              <Hl a={at(19, 'nhờ')} b={at(19, 'vercel')} x={34} w={492} y={376} h={86} c={TIM} />
              <Hl a={at(19, 'vercel')} x={34} w={492} y={509} h={107} c={CAM} />
            </Anh>
            <Cot x={820} y={180} w={960} gap={16}>
              <Hien a={at(19, 'bản')}><The a={at(19, 'bản')} c={RED} n="↩" t="Bản lỗi: Deployments → quay về bản trước" size={32} /></Hien>
              <Hien a={at(19, 'mỗi')}><The a={at(19, 'mỗi')} c={TEAL} n="⚡" t="Mỗi lần push lên nhánh main → Vercel đưa bản mới lên" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(19, 'main', 1)} tu="Nhánh main" nghia="Dòng mã chính của dự án: bản đang chạy trên mạng" x={820} y={500} w={960} />
          </Scene>

          {/* 20 bốn sự cố */}
          <Scene from={st(20)} to={en(20)}>
            <Giua a={st(20) + 4}>Bốn <span style={{color: CAM}}>sự cố</span> thường gặp</Giua>
            <Cot x={160} y={170} w={1600} gap={12}>
              {([['404 Not Found', 'Trang chính chưa tên index.html: nhờ Claude đổi tên, đẩy lại', at(20, 'báo')], ['Deploy báo Error', 'Bấm dòng deploy, chép đoạn chữ đỏ gửi Claude', at(20, 'deploy')], ['Mất giao diện', 'Nhờ Claude kiểm đường dẫn tới style.css, ảnh', at(20, 'mở')], ['Đẩy rồi mà không đổi', 'Chờ deploy xong, tải lại bằng Ctrl+F5', at(20, 'đẩy')]] as const).map(([t, s2, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} s={s2} size={32} ss={26} /></Hien>
              ))}
            </Cot>
            <TuMoi a={at(20, 'control', 1)} tu="Ctrl + F5" nghia="Tải lại trang và bỏ bản cũ trình duyệt đang giữ" x={160} y={700} w={1600} />
          </Scene>

          {/* 21 hiểu lầm */}
          <Scene from={st(21)} to={en(21)}>
            <Giua a={st(21) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(21, 'kho')}><The a={at(21, 'kho')} c={RED} n="✗" t="“Kho Private thì web cũng riêng tư”" s="Ai có link đều mở được trang" size={36} ss={28} /></Hien>
              <Hien a={at(21, 'lỡ')}><The a={at(21, 'lỡ')} c={RED} n="✗" t="“Lỡ đẩy file bí mật thì xóa đi là xong”" s="Vẫn nằm trong lịch sử Git: đổi ngay mật khẩu đó" size={36} ss={28} /></Hien>
              <Hien a={at(21, 'lên')}><The a={at(21, 'lên')} c={RED} n="✗" t="“Lên mạng rồi thì cả nhà thấy chung danh sách”" s="Chưa: chờ bài Supabase" size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 22 mẹo */}
          <Scene from={st(22)} to={en(22)}>
            <Giua a={st(22) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['👀', 'Xem nguồn trang', 'Sau mỗi lần đưa lên', BLU, at(22, 'xem')], ['🔒', 'Đọc chữ --private', 'Trong lệnh tạo kho', TEAL, at(22, 'đọc')], ['🎯', 'Đúng gói, đúng mục đích', 'Gia đình: Hobby · kinh doanh: trả phí', TIM, at(22, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={230} w={540} h={440} from={st(22) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={90} />
            ))}
          </Scene>

          {/* 23 áp dụng */}
          <Scene from={st(23)} to={en(23)}>
            <Giua a={st(23) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={240} w={1320} gap={24}>
              <Hien a={at(23, 'trước')}><The a={at(23, 'trước')} c={U.teal} n="1" t="Lần đầu: rà file bí mật, lập .gitignore" size={38} /></Hien>
              <Hien a={at(23, 'sau')}><The a={at(23, 'sau')} c={TIM} n="2" t="Mỗi đợt sửa: vòng bốn nhịp + xem nguồn trang" size={38} /></Hien>
            </Cot>
          </Scene>

          {/* 24 đến lượt bạn */}
          <Scene from={st(24)} to={en(24)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Kiểm trước khi đẩy', 'Cài GitHub CLI', at(24, 'một')], ['Kho riêng tư', 'Kiểm chữ Private', at(24, 'hai')], ['Deploy bằng Vercel', 'Mở trên điện thoại', at(24, 'ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(24, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Chúc ứng dụng của bạn lên mạng suôn sẻ</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(24, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. GitHub, Vercel là thương hiệu của các công ty tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
