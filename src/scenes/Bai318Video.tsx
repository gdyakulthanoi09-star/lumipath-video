// Video Làm ứng dụng 18 (08/12/2026): "Kiểm tra trước khi mở cho người dùng", theo KICH-BAN-BAI-318.md.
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
import {BaNhip, card, Cot, Giua, Hang, Hien, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo318.json';
import tlJ from '../timeline318.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Hiểu trước', 1, 4], ['Bí mật', 5, 8], ['Quyền', 9, 10], ['Kiểm thử', 11, 13], ['Dọn và mở', 14, 17], ['Tự làm', 18, 22]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai318Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 18 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Kiểm tra trước khi mở cho người dùng</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'ứng')} c={BLU} size={34}>🌐 Đang chạy trên Vercel, Supabase có đăng nhập</Dau></div>
            <Hang y={390} gap={30}>
              <div style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${TEAL}`, opacity: V(f, at(1, 'sau')), transform: `translateY(${(1 - V(f, at(1, 'sau'))) * 24}px)`}}><H1 size={48} c={TEAL}>☑️</H1><Nho size={36} c={U.ink}>Đi hết bảng kiểm 4 phần trước khi gửi link cho người ngoài gia đình</Nho></div>
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={720} c={BLU} size={32}>Khoảng 50 phút</Vien>
          </Scene>

          {/* 2 cửa hàng */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Giống mở cửa hàng" lon="Trước ngày khai trương" />
            <Hang x={120} y={220} gap={16}>
              {([['🔑', 'Kiểm khóa cửa', at(2, 'kiểm')], ['🚪', 'Ai được vào kho', at(2, 'ai')], ['🧾', 'Thử bán vài đơn khó', at(2, 'thử')], ['🧹', 'Dọn đồ thừa', at(2, 'và')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 3 ba thứ hay sót */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Claude Code viết nhanh nhưng hay để lại" lon="Ba thứ" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(3, 'khóa')}><The a={at(3, 'khóa')} c={RED} n="🔑" t="Khóa bí mật dán tạm trong lúc thử" size={32} /></Hien>
              <Hien a={at(3, 'luật')}><The a={at(3, 'luật')} c={CAM} n="🚪" t="Luật quyền rộng hơn cần thiết" size={32} /></Hien>
              <Hien a={at(3, 'và')}><The a={at(3, 'và')} c={TIM} n="🧹" t="Mã thừa: hàm không còn dùng, file thử, đoạn lặp lại" size={32} /></Hien>
            </Cot>
            <Vien at={at(3, 'không', 1)} x={960} y={600} c={BLU} size={32}>Không cái nào làm ứng dụng ngừng chạy, nên bạn không tự thấy</Vien>
          </Scene>

          {/* 4 bảng 4 phần */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bảng kiểm" lon="Bốn phần" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['1. Bí mật', 'Có khóa nào lọt vào mã hay lịch sử Git?', 'Claude tìm, bạn xem', at(4, 'một')], ['2. Quyền', 'Người lạ đọc, sửa được gì?', 'Bạn thử cửa sổ ẩn danh', at(4, 'hai')], ['3. Kiểm thử', 'Ca khó có làm hỏng dữ liệu?', 'Claude bấm thử', at(4, 'ba')], ['4. Dọn mã', 'Có gì thừa, gỡ có hỏng không?', 'Claude liệt kê, bạn duyệt', at(4, 'bốn', 1)]] as const).map(([p, q, w, a], i) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 26px', borderLeft: `8px solid ${ACC[i]}`}}>
                  <span style={{width: 220, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: ACC[i]}}>{p}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: U.ink}}>{q}</span>
                  <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: '#7a8596'}}>{w}</span>
                </div></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 5 nhánh */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 0" lon="Làm trên nhánh riêng" />
            <div style={{position: 'absolute', left: 160, top: 220, width: 1600}}><Hien a={at(5, 'nhờ')}><Phim a={at(5, 'nhờ')} k="kiem-tra-truoc-khi-mo" t="nhánh mới từ nhánh chính · báo lệnh test · chưa sửa gì" c={TEAL} size={34} /></Hien></div>
            <Vien at={at(5, 'kết')} x={960} y={400} c={TEAL} size={30}>✓ Đang ở nhánh mới; Claude nói rõ dự án có test hay chưa</Vien>
            <TuMoi a={at(5, 'test', 2)} tu="Test" nghia="Đoạn mã tự kiểm ứng dụng còn chạy đúng" x={160} y={510} w={1600} />
          </Scene>

          {/* 6 tìm khóa */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 1 · mã và cả lịch sử Git" lon="Tìm khóa bí mật" />
            <Hang x={120} y={210} gap={14}>
              {([['sb_secret_', at(6, 'secret')], ['service_role', at(6, 'service')], ['eyJ…', at(6, 'chuỗi')], ['sk-ant-', at(6, 'ant')], ['password, api_key', at(6, 'password')]] as const).map(([k, a]) => (
                <Hien key={k} a={a} flex><Phim a={a} k={k} t="" c={RED} size={30} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(6, 'lịch', 1)} tu="Lịch sử Git" nghia="Bản lưu mọi lần commit trước đây, kể cả thứ đã xóa" x={120} y={420} w={1680} />
          </Scene>

          {/* 7 không in khóa */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 1" lon="Không in giá trị khóa" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(7, 'dặn')}><The a={at(7, 'dặn')} c={BLU} n="📍" t="Chỉ báo tên file, dòng, loại khóa" size={32} /></Hien>
              <Hien a={at(7, 'và', 1)}><The a={at(7, 'và', 1)} c={TIM} n="✓" t=".gitignore có .env chưa" size={32} /></Hien>
              <Hien a={at(7, 'kết')}><The a={at(7, 'kết')} c={TEAL} n="🌱" t="Vườn nhà mình: app.js chỉ có sb_publishable_" s="Khóa Anthropic chỉ ở biến môi trường Vercel" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 8 khi thấy khóa */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Tìm thấy khóa thật" lon="Coi như đã lộ" />
            <Hang x={120} y={220} gap={16}>
              {([['Tạo khóa mới', at(8, 'vào')], ['Thu hồi khóa cũ', at(8, 'thu')], ['Cập nhật biến môi trường Vercel', at(8, 'cập')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={32} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(8, 'xóa')} x={960} y={450} c={RED} size={32}>Chỉ xóa khỏi mã là chưa đủ: kho đã từng có nó</Vien>
          </Scene>

          {/* 9 vai người lạ */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2" lon="Thử vai người lạ" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(9, 'mở')}><The a={at(9, 'mở')} c={BLU} n="🕶️" t="Mở link bằng cửa sổ ẩn danh, không đăng nhập" size={32} /></Hien>
              <Hien a={at(9, 'rồi')}><The a={at(9, 'rồi')} c={TIM} n="🔎" t="Supabase MCP: advisors, liệt kê ERROR và WARN" size={32} /></Hien>
              <Hien a={at(9, 'và', 1)}><The a={at(9, 'và', 1)} c={TEAL} n="🛡️" t="Từng bảng: RLS bật chưa, anon được làm gì" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 10 kết quả */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Kết quả đúng" lon="Người lạ không thấy gì" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(10, 'kết')}><The a={at(10, 'kết')} c={TEAL} n="✓" t="Ẩn danh: chỉ màn hình đăng nhập, không thấy cây nào" size={32} /></Hien>
              <Hien a={at(10, 'mọi')}><The a={at(10, 'mọi')} c={TEAL} n="✓" t="Mọi bảng bật RLS · anon không có quyền trên bảng cây · không còn ERROR" size={30} /></Hien>
              <Hien a={at(10, 'có', 1)}><The a={at(10, 'có', 1)} c={BLU} n="💬" t="Có cảnh báo: nhờ giải thích bằng lời thường rồi mới cho sửa" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 11 ca khó */}
          <Scene from={st(11)} to={en(11)}>
            <BaNhip from={st(11)} so="Khái niệm" e="🧪" ten="Ca khó" muc={[['Cách dùng sai hoặc bất thường mà người thật vẫn làm', at(11, 'ca')], ['Viết sẵn danh sách, cho Claude bấm thử bằng Playwright', at(11, 'cách', 1)], ['Tìm ra lỗi trước khi người dùng gặp', at(11, 'áp')]]} />
            <TuMoi a={at(11, 'playwright', 1)} tu="Playwright" nghia="Công cụ điều khiển trình duyệt tự động để bấm thử" x={120} y={710} w={1680} />
          </Scene>

          {/* 12 5 ca */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 3" lon="Năm ca khó" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['Tên cây để trống', at(12, 'một')], ['Tên dài 300 ký tự (bảng chỉ nhận 1–60)', at(12, 'hai')], ['Số ngày tưới là -3 và là “abc”', at(12, 'số')], ['Bấm Lưu hai lần thật nhanh', at(12, 'bốn')], ['Màn hình 360 px', at(12, 'năm', 1)]] as const).map(([t, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={30} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 13 sửa từng ca */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 3" lon="Đạt hay không đạt" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(13, 'dặn')}><The a={at(13, 'dặn')} c={CAM} n="🏷️" t="Cây thử tên bắt đầu bằng THU-, xóa khi xong" s="Không xóa dữ liệu thật" size={32} ss={26} /></Hien>
              <Hien a={at(13, 'ca', 1)}><The a={at(13, 'ca', 1)} c={RED} n="✗" t="Ca không đạt (ví dụ Lưu hai lần ra hai cây trùng)" s="Sửa từng ca một, chạy lại cả 5 ca sau mỗi lần sửa" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 14 liệt kê mã thừa */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 4 · chỉ liệt kê, chưa sửa" lon="Dọn mã thừa" />
            <Hang x={120} y={210} gap={12}>
              {(['File không còn dùng', 'Hàm không ai gọi', 'Đoạn lặp lại', 'File > 300 dòng', 'console.log còn sót'] as const).map((t, i) => (
                <Hien key={t} a={at(14, 'nhờ') + i * 12} flex><The a={at(14, 'nhờ') + i * 12} c={ACC[i % ACC.length]} n="•" t={t} size={28} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(14, 'mỗi')} x={960} y={410} c={BLU} size={30}>Mỗi mục: mức rủi ro khi gỡ + cách kiểm sau khi gỡ</Vien>
            <TuMoi a={at(14, 'console', 1)} tu="console.log" nghia="Dòng in thông tin để dò lỗi, thường quên xóa" x={120} y={520} w={1680} />
          </Scene>

          {/* 15 từng mục */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 4" lon="Từng mục rủi ro thấp một" />
            <Hang x={120} y={210} gap={16}>
              {([['Chạy lại 5 ca', at(15, 'sau')], ['Mở ứng dụng bấm thử', at(15, 'sau') + 20], ['Commit riêng, thông điệp rõ', at(15, 'rồi')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={32} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(15, 'mục', 2)} x={960} y={440} c={CAM} size={30}>Rủi ro cao: để lại, ghi vào CLAUDE.md phần “cần xem sau”</Vien>
          </Scene>

          {/* 16 gộp và mở */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Bước 5" lon="Gộp và mở" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(16, 'đẩy')}><The a={at(16, 'đẩy')} c={BLU} n="1" t="Đẩy nhánh, mở bản xem trước, bấm thử lần cuối" size={32} /></Hien>
              <Hien a={at(16, 'gộp', 1)}><The a={at(16, 'gộp', 1)} c={TEAL} n="2" t="Gộp vào nhánh chính, nhớ cách quay lại bản trước" size={32} /></Hien>
              <Hien a={at(16, 'ứng')}><The a={at(16, 'ứng')} c={TIM} n="3" t="Có thu email: trang nói rõ thu gì, để làm gì, cách yêu cầu xóa" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 17 kết quả */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Kết quả đúng" lon="Sẵn sàng mở" />
            <Cot x={160} y={210} w={1600} gap={16}>
              <Hien a={at(17, 'kết')}><The a={at(17, 'kết')} c={TEAL} n="✓" t="Bản chính chạy đúng như bản xem trước" size={34} /></Hien>
              <Hien a={at(17, 'và')}><The a={at(17, 'và')} c={BLU} n="⏪" t="Nói được trong 1 câu cách quay lại bản cũ" size={34} /></Hien>
            </Cot>
          </Scene>

          {/* 18 hiểu lầm 1–2 */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(18, 'kho')}><The a={at(18, 'kho')} c={RED} n="✗" t="“Kho riêng tư thì để khóa trong mã cũng được”" s={f >= at(18, 'sai') ? 'Vẫn có thể bị chia sẻ nhầm · khóa chỉ ở biến môi trường' : ''} size={34} ss={28} /></Hien>
              <Hien a={at(18, 'xóa')}><The a={at(18, 'xóa')} c={RED} n="✗" t="“Xóa khóa khỏi mã là xong”" s={f >= at(18, 'sai', 1) ? 'Lịch sử Git vẫn giữ · thu hồi, tạo khóa mới' : ''} size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 19 hiểu lầm 3 */}
          <Scene from={st(19)} to={en(19)}>
            <Giua a={st(19) + 4}>Hiểu lầm <span style={{color: RED}}>thứ ba</span></Giua>
            <div style={{position: 'absolute', left: 260, top: 200, width: 1400}}><Hien a={at(19, 'dọn')}><The a={at(19, 'dọn')} c={RED} n="✗" t="“Cho Claude dọn một lượt cho nhanh”" s={f >= at(19, 'sai') ? 'Hỏng thì không biết do chỗ nào · mỗi lần một mục, một commit' : ''} size={34} ss={28} /></Hien></div>
          </Scene>

          {/* 20 mẹo */}
          <Scene from={st(20)} to={en(20)}>
            <Giua a={st(20) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🕵️', 'Hỏi bằng ví dụ người lạ', 'Có link và khóa công khai thì làm được gì?', TEAL, at(20, 'hỏi')], ['🤖', 'Giao ca khó cho subagent', 'Chỉ thử, không sửa', BLU, at(20, 'giao')], ['📝', 'Tóm tắt 5 dòng vào CLAUDE.md', 'Sau mỗi buổi kiểm', TIM, at(20, 'và', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(20) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
            <TuMoi a={at(20, 'subagent', 1)} tu="Subagent" nghia="Trợ lý phụ Claude giao riêng một việc" x={120} y={660} w={1680} />
          </Scene>

          {/* 21 áp dụng */}
          <Scene from={st(21)} to={en(21)}>
            <Giua a={st(21) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={220} w={1320} gap={20}>
              <Hien a={at(21, 'chép')}><The a={at(21, 'chép')} c={U.teal} n="1" t="Bảng 4 phần vào CLAUDE.md" s="Chạy lại trước mỗi lần mở cho nhóm mới" size={36} ss={28} /></Hien>
              <Hien a={at(21, 'viết')}><The a={at(21, 'viết')} c={TIM} n="2" t="5 ca khó riêng" s="Ô trống · số âm · chữ quá dài · bấm hai lần · màn hình nhỏ" size={36} ss={28} /></Hien>
              <Hien a={at(21, 'và')}><The a={at(21, 'và')} c={CAM} n="3" t="Dọn mã mỗi tháng một lần" size={36} /></Hien>
            </Cot>
          </Scene>

          {/* 22 đến lượt bạn */}
          <Scene from={st(22)} to={en(22)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tìm khóa, thử vai người lạ', 'Bí mật và quyền', at(22, 'một')], ['Bấm thử 5 ca khó', 'Sửa từng ca', at(22, 'hai')], ['Dọn mã từng mục', 'Rồi gộp và mở', at(22, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(22, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>🎉 Chúc mừng bạn đã đi hết khóa Làm ứng dụng</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(22, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. GitHub, Vercel, Supabase, Playwright là thương hiệu của các bên tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
