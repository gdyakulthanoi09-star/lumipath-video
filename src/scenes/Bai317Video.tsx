// Video Làm ứng dụng 17 (08/12/2026): "Dự án thực tế: ứng dụng của bạn", theo KICH-BAN-BAI-317.md.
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
import voJ from '../vo317.json';
import tlJ from '../timeline317.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Chọn việc', 1, 5], ['Con đường', 6, 10], ['An toàn', 11, 15], ['Dùng thử', 16, 17], ['Tự làm', 18, 20]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai317Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const o = (t: string, a: number, c: string) => (
    <Hien a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 18, padding: '14px 24px', borderLeft: `8px solid ${c}`}}>
      <span style={{width: 34, height: 34, borderRadius: 8, border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, color: c, fontWeight: 900}}>{f >= a + 20 ? '✓' : ''}</span>
      <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: U.ink}}>{t}</span>
    </div></Hien>
  );
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 17 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Dự án thực tế: ứng dụng của bạn</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'học')} c={BLU} size={34}>🎓 Đã học xong các bài trước của khóa</Dau></div>
            <Hang y={390} gap={30}>
              {([['🛠️', 'Ứng dụng web nhỏ cho việc thật của bạn', at(1, 'sau'), TEAL], ['🌱', 'Đi lại đúng con đường của Vườn nhà mình', at(1, 'đi'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
            <Vien at={at(1, 'chia')} x={960} y={720} c={BLU} size={32}>3–4 buổi · không bắt buộc</Vien>
          </Scene>

          {/* 2 tự quyết */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Khác với các bài trước" lon="Bạn tự quyết" />
            <Hang x={160} y={230} gap={24}>
              {([['Làm gì', at(2, 'ở')], ['Bỏ gì', at(2, 'bỏ')], ['Khi nào là xong', at(2, 'khi')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n="?" t={t} size={38} /></Hien>
              ))}
            </Hang>
            <Vien at={at(2, 'chọn')} x={960} y={450} c={TEAL} size={34}>Việc thật → người thật dùng → phản hồi thật</Vien>
          </Scene>

          {/* 3 chọn việc */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1" lon="Chọn việc nhỏ" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(3, 'một', 1)}><The a={at(3, 'một', 1)} c={BLU} n="📝" t="Đang làm bằng giấy, tin nhắn hay Excel" size={32} /></Hien>
              <Hien a={at(3, 'lặp')}><The a={at(3, 'lặp')} c={TEAL} n="🔁" t="Lặp lại hằng tuần" size={32} /></Hien>
              <Hien a={at(3, 'nhỏ', 1)}><The a={at(3, 'nhỏ', 1)} c={TIM} n="⏱️" t="Làm xong bản đầu trong một buổi" size={32} /></Hien>
              <Hien a={at(3, 'không')}><The a={at(3, 'không')} c={RED} n="✗" t="Không dính tới tiền, sức khỏe, giấy tờ pháp lý, thông tin nhạy cảm" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 4 gợi ý */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Vài gợi ý" lon="Có cần dữ liệu dùng chung?" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['🏪 Chủ shop', 'Danh sách hàng sắp hết cần nhập', 'Có, nếu nhiều người cập nhật', at(4, 'chủ')], ['🏢 Văn phòng', 'Lịch trực nhật, đăng ký cơm trưa', 'Có', at(4, 'văn')], ['🧑 Giáo viên', 'Bốc thăm thứ tự thuyết trình', 'Không', at(4, 'giáo')], ['🏠 Gia đình', 'Chia việc nhà', 'Có', at(4, 'gia')]] as const).map(([w, t, c, a], i) => (
                <Hien key={w} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '14px 26px', borderLeft: `8px solid ${ACC[i]}`}}>
                  <span style={{width: 260, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: ACC[i]}}>{w}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: U.ink}}>{t}</span>
                  <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 700, color: c === 'Không' ? '#7a8596' : TEAL, opacity: V(f, at(4, 'nhiều'))}}>{c}</span>
                </div></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 5 làm cho công việc */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Làm cho công việc?" lon="Lưu ý điều khoản" />
            <Cot x={160} y={210} w={1600} gap={16}>
              <Hien a={at(5, 'gói')}><The a={at(5, 'gói')} c={CAM} n="i" t="Gói Hobby của Vercel: cá nhân, phi thương mại" s="Công cụ phục vụ kinh doanh có thể cần gói trả phí" size={32} ss={26} /></Hien>
              <Hien a={at(5, 'hỏi')}><The a={at(5, 'hỏi')} c={BLU} n="🏢" t="Hỏi quy định công ty" s="Trước khi đưa dữ liệu công việc lên dịch vụ ngoài" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 6 con đường 1–4 */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2" lon="Đi đúng con đường đã học" />
            <Hang x={120} y={210} gap={16}>
              {([['PRD 1 trang, chia 4–6 prompt', at(6, 'một')], ['Bản thử bằng Artifact', at(6, 'hai')], ['Bản chạy trên máy, có CLAUDE.md', at(6, 'ba')], ['Kiểm chứng dữ liệu mẫu', at(6, 'bốn', 1)]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(6, 'prd', 1)} tu="PRD" nghia="Bản mô tả sản phẩm: làm gì, cho ai, khi nào là xong" x={120} y={460} w={1680} />
          </Scene>

          {/* 7 con đường 5–7 */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2" lon="Đưa lên mạng, rồi tùy chọn" />
            <Hang x={120} y={210} gap={16}>
              {([['5', 'Kiểm thử, GitHub riêng tư, Vercel', at(7, 'năm'), TEAL], ['6', '(Tùy chọn) Thêm AI', at(7, 'sáu'), TIM], ['7', '(Tùy chọn) Dữ liệu dùng chung, Supabase', at(7, 'bảy'), BLU]] as const).map(([n, t, a, c]) => (
                <Hien key={n} a={a} flex><The a={a} c={c} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(7, 'chỉ')} x={960} y={470} c={CAM} size={32}>Chỉ thêm AI khi nút bấm thường không làm được</Vien>
          </Scene>

          {/* 8 prompt PRD */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Mở đầu" lon="Prompt soạn PRD" />
            <div style={{...card, position: 'absolute', left: 160, top: 210, width: 1600, padding: '22px 30px', fontFamily: FONT, fontSize: 30, fontWeight: 600, lineHeight: 1.55, color: U.ink}}>
              <div style={{opacity: V(f, at(8, 'mở'))}}>Tôi muốn tự làm một ứng dụng web nhỏ (HTML, CSS, JavaScript thuần) bằng Claude Code.</div>
              <div style={{opacity: V(f, at(8, 'ghi'))}}>Ý tưởng: <span style={{color: TIM}}>[2–3 câu]</span>. Người dùng: <span style={{color: TIM}}>[ai, điện thoại hay máy tính, bao nhiêu người]</span>.</div>
              <div style={{opacity: V(f, at(8, 'nhờ'))}}>Hỏi tôi tối đa 5 câu, rồi soạn PRD 1 trang…</div>
            </div>
          </Scene>

          {/* 9 nội dung PRD */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="PRD gồm" lon="Đủ để tự bấm thử" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(9, 'prd')}><The a={at(9, 'prd')} c={TEAL} n="4" t="Tính năng bản đầu (tối đa 4) · mục Để sau" size={30} /></Hien>
              <Hien a={at(9, 'dữ')}><The a={at(9, 'dữ')} c={BLU} n="?" t="Dữ liệu cần lưu · có cần dùng chung · có cần AI" size={30} /></Hien>
              <Hien a={at(9, 'và')}><The a={at(9, 'và')} c={TIM} n="✓" t="Tiêu chí hoàn thành bạn tự bấm thử được" size={30} /></Hien>
              <Hien a={at(9, 'rồi')}><The a={at(9, 'rồi')} c={CAM} n="→" t="Chia 4–6 prompt, mỗi prompt có phần Kiểm tra" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 10 ví dụ */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Ví dụ" lon="Lịch trực nhật phòng 8 người" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(10, 'cả')}><The a={at(10, 'cả')} c={TEAL} n="✓" t="Cả phòng thấy cùng lịch → cần dùng chung → làm bước 7" size={32} /></Hien>
              <Hien a={at(10, 'xoay')}><The a={at(10, 'xoay')} c={RED} n="✗" t="Xoay vòng là quy tắc cố định → không cần AI → bỏ bước 6" size={32} /></Hien>
              <Hien a={at(10, 'không', 1)}><The a={at(10, 'không', 1)} c={RED} n="✗" t="Không lưu số điện thoại" size={32} /></Hien>
            </Cot>
            <Vien at={at(10, 'một')} x={960} y={600} c={BLU} size={34}>Một nửa giá trị kế hoạch nằm ở các quyết định “không”</Vien>
          </Scene>

          {/* 11 rà 1–2 */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3 · phiên mới" lon="Nhờ Claude rà, chỉ báo cáo" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(11, 'có')}><The a={at(11, 'có')} c={RED} n="1" t="Có khóa API, token, mật khẩu, secret key, service_role ở file nào?" size={30} /></Hien>
              <Hien a={at(11, 'file', 1)}><The a={at(11, 'file', 1)} c={CAM} n="2" t="File chạy ở trình duyệt có gì người lạ không nên đọc?" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 12 rà 3–5 */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 3" lon="Rà tiếp ba điều" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(12, 'hàm')}><The a={at(12, 'hàm')} c={TIM} n="3" t="Hàm api/: đúng phương thức, giới hạn đầu vào, max_tokens?" size={30} /></Hien>
              <Hien a={at(12, 'bảng')}><The a={at(12, 'bảng')} c={BLU} n="4" t="Supabase: bảng nào chưa bật RLS, luật nào cho anon ghi?" size={30} /></Hien>
              <Hien a={at(12, 'và', 1)}><The a={at(12, 'và', 1)} c={TEAL} n="5" t=".gitignore có .env* và node_modules chưa?" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(12, 'gitignore', 1)} tu=".gitignore" nghia="Danh sách file git bỏ qua, không đẩy lên GitHub" x={160} y={600} w={1600} />
          </Scene>

          {/* 13 danh sách 1–3 */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Tự đánh dấu" lon="Danh sách an toàn" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {o('Kho GitHub có nhãn Private', at(13, 'kho'), TEAL)}
              {o('Không có sk-ant, sb_secret_, service_role trong mã', at(13, 'không'), TEAL)}
              {o('Khóa API chỉ ở biến môi trường Vercel loại Secret; tắt Auto-reload, có spend limit', at(13, 'khóa'), TEAL)}
            </Cot>
            <TuMoi a={at(13, 'auto', 1)} tu="Auto-reload" nghia="Tự nạp thêm tiền khi hết tín dụng. Tắt để chặn chi phí bất ngờ" x={160} y={560} w={1600} />
          </Scene>

          {/* 14 danh sách 4–5, 8 */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Tự đánh dấu" lon="Dữ liệu và điều khoản" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {o('Mọi bảng Supabase bật RLS; nói được ai đọc, ai ghi', at(14, 'mọi'), BLU)}
              {o('Không lưu thông tin nhạy cảm, hoặc đã có đăng nhập đúng', at(14, 'không'), BLU)}
              {o('Đúng điều khoản gói đang dùng', at(14, 'đúng', 1), BLU)}
            </Cot>
          </Scene>

          {/* 15 hai ô theo luật */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Tự đánh dấu" lon="Hai ô theo luật" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(15, 'có')}><The a={at(15, 'có')} c={TIM} n="🤖" t="Có AI trả lời, tạo nội dung: ghi rõ là AI" s="Luật Trí tuệ nhân tạo 2025, Điều 11" size={32} ss={26} /></Hien>
              <Hien a={at(15, 'có', 1)}><The a={at(15, 'có', 1)} c={TEAL} n="🔏" t="Có thu thông tin người dùng: nói rõ mục đích, có cách yêu cầu xóa" s="Luật Bảo vệ dữ liệu cá nhân" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 dùng thử */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Bước 4" lon="Cho người thật dùng thử" />
            <Hang x={120} y={210} gap={16}>
              {([['Gửi link cho 1–2 người chưa biết dự án', at(16, 'gửi')], ['“Giả sử bạn cần [việc chính], thử dùng xem”', at(16, 'giả')], ['Im lặng quan sát, đừng giải thích', at(16, 'rồi')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(16, 'chỗ')} x={960} y={470} c={CAM} size={34}>Chỗ họ khựng lại là chỗ cần sửa</Vien>
          </Scene>

          {/* 17 sửa an toàn */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Sửa" lon="Như bài Sửa và nâng cấp" />
            <Hang x={260} y={230} gap={24}>
              {([['🌿', 'Nhánh riêng', at(17, 'sửa')], ['👀', 'Bản xem trước', at(17, 'thử')], ['✅', 'Rồi mới gộp', at(17, 'rồi')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={38} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 18 hiểu lầm */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(18, 'càng')}><The a={at(18, 'càng')} c={RED} n="✗" t="“Càng nhiều tính năng càng tốt”" s={f >= at(18, 'sai') ? 'Bản đầu tối đa 4 · mỗi tính năng thêm là thêm việc kiểm và bảo trì' : ''} size={36} ss={28} /></Hien>
              <Hien a={at(18, 'thêm', 2)}><The a={at(18, 'thêm', 2)} c={RED} n="✗" t="“Thêm AI cho hiện đại”" s={f >= at(18, 'sai', 1) ? 'AI tăng chi phí và rủi ro · chỉ thêm khi nút bấm thường không làm được' : ''} size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 19 mẹo */}
          <Scene from={st(19)} to={en(19)}>
            <Giua a={st(19) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['4️⃣', 'Bản đầu tối đa 4 tính năng', 'Ít thứ phải kiểm, bảo trì', TEAL, at(19, 'bản')], ['🚫', 'Quyết định “không” quan trọng như “có”', 'Ghi rõ lý do', BLU, at(19, 'quyết')], ['☑️', 'Qua danh sách an toàn', 'Ô chưa đánh dấu là rủi ro bạn chấp nhận', TIM, at(19, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={460} from={st(19) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={84} />
            ))}
          </Scene>

          {/* 20 đến lượt bạn */}
          <Scene from={st(20)} to={en(20)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Chọn việc nhỏ, thật', 'Soạn PRD', at(20, 'một')], ['Đi đúng con đường', 'Tới khi có link Vercel', at(20, 'hai')], ['Qua danh sách an toàn', 'Cho 1–2 người dùng thử', at(20, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(20, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: kiểm tra trước khi mở cho người dùng</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(20, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. GitHub, Vercel, Supabase là thương hiệu của các công ty tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
