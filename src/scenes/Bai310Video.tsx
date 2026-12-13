// Video Làm ứng dụng 10 (07/12/2026): "Claude API: chi phí, khóa API và tài khoản an toàn", theo KICH-BAN-BAI-310.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Hình: sơ đồ thật 01-khoa-chi-o-may-chu (1400×505) của bài; màn hình Console cần đăng nhập nên chỉ nêu bằng thẻ chữ.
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
import {Anh, BaNhip, card, Cot, Giua, Hang, Hien, Hl, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo310.json';
import tlJ from '../timeline310.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 4], ['Chi phí', 5, 9], ['Khóa ở đâu', 10, 14], ['Tài khoản an toàn', 15, 21], ['Tự làm', 22, 25]] as const;
const A = (n: string) => 'bai310/' + n + '.webp';
// Sơ đồ 1400×505 hiện ở 1680 (×1,2): bốn ô cùng hàng
const SD = {x: 120, y: 130, w: 1680, h: 606};
const O = [59, 472, 883, 1296].map((x) => ({x, y: 176, w: 330, h: 324}));

export type VideoProps = {mcDebug?: boolean};
export const Bai310Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 10 · Làm ứng dụng với Claude Code</Nho><H1 size={58}>Claude API: chi phí, khóa API và tài khoản an toàn</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'vercel')} c={BLU} size={34}>🌱 Vườn nhà mình đã lên Vercel</Dau></div>
            <Hang y={390} gap={26}>
              {([['💧', 'Nạp ít', at(1, 'nạp'), TEAL], ['🧱', 'Có hạn mức chi tiêu', at(1, 'hạn'), TIM], ['🔑', 'Khóa API cất đúng chỗ', at(1, 'khóa'), CAM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
            <Vien at={at(1, 'chưa')} x={960} y={720} c={BLU} size={32}>Video này chưa viết mã</Vien>
          </Scene>

          {/* 2 mục đích */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Bài sau" lon="Nút “Hỏi AI về cây”" />
            <Hang x={160} y={220} gap={30}>
              <Hien a={at(2, 'nhập')} flex><The a={at(2, 'nhập')} c={BLU} n="🌿" t="Bạn nhập" s="Tên cây và triệu chứng: lá vàng, héo rũ…" size={38} ss={30} /></Hien>
              <Hien a={at(2, 'claude')} flex><The a={at(2, 'claude')} c={TEAL} n="💬" t="Claude gợi ý" s="Nguyên nhân có thể và cách xử lý" size={38} ss={30} /></Hien>
            </Hang>
            <Vien at={at(2, 'trước')} x={960} y={560} c={CAM} size={34}>Trước đó: chuẩn bị tài khoản</Vien>
            <Vien at={at(2, 'quyết')} x={960} y={660} c={TIM} size={34}>Số tiền tối đa có thể mất do chính bạn quyết định</Vien>
          </Scene>

          {/* 3–4 khái niệm */}
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 1" e="🍽️" ten="API" muc={[['Người phục vụ giữa ứng dụng của bạn và Claude', at(3, 'ở')], ['Ứng dụng gửi câu hỏi qua API, nhận câu trả lời về', at(3, 'cách')], ['Nút Hỏi AI về cây là một lần gọi API', at(3, 'áp')]]} />
            <TuMoi a={at(3, 'api', 1)} tu="API" nghia="Cửa giao tiếp để phần mềm này nhờ phần mềm khác làm việc, như gọi món qua người phục vụ" x={120} y={710} w={1680} />
          </Scene>
          <Scene from={st(4)} to={en(4)}>
            <BaNhip from={st(4)} so="Khái niệm 2" e="🔑" ten="Khóa API" muc={[['Chuỗi ký tự bí mật cho biết yêu cầu thuộc tài khoản nào', at(4, 'chuỗi')], ['Gửi kèm mỗi yêu cầu để tính tiền: ai cầm khóa là dùng tiền của bạn', at(4, 'ai')], ['Khóa chỉ nằm ở hai nơi an toàn', at(4, 'áp')]]} />
            <TuMoi a={at(4, 'hãy')} tu="Coi khóa API như…" nghia="Thẻ ATM kèm mã PIN: lộ ra là người khác tiêu tiền của bạn" x={120} y={710} w={1680} />
          </Scene>

          {/* 5 Pro khác API */}
          <Scene from={st(5)} to={en(5)}>
            <Giua a={st(5) + 4}>Gói Claude Pro <span style={{color: RED}}>≠</span> Claude API</Giua>
            <Hang x={160} y={200} gap={34}>
              <Hien a={at(5, 'gói')} flex><The a={at(5, 'gói')} c={BLU} n="💬" t="Claude Pro" s="Gói trò chuyện trên claude.ai" size={38} ss={30} /></Hien>
              <Hien a={at(5, 'api', 1)} flex><The a={at(5, 'api', 1)} c={TIM} n="⚙️" t="Claude API" s="Tính phí riêng, tài khoản Claude Console" size={38} ss={30} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 160, top: 450}}><Phim a={at(5, 'platform')} k="platform.claude.com" t="Claude Console" c={TIM} size={36} /></div>
            <TuMoi a={at(5, 'console', 1)} tu="Console" nghia="Trang quản lý cho người làm ứng dụng: nạp tiền, xem chi phí, tạo khóa" x={160} y={620} w={1600} />
          </Scene>

          {/* 6 trả trước, token */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Cách tính tiền" lon="Trả trước, tính theo token" />
            <Hang x={160} y={210} gap={26}>
              <Hien a={at(6, 'trả')} flex><The a={at(6, 'trả')} c={TEAL} n="💳" t="Trả trước bằng tín dụng" size={34} /></Hien>
              <Hien a={at(6, 'hết')} flex><The a={at(6, 'hết')} c={RED} n="⏹" t="Hết tín dụng → API dừng" size={34} /></Hien>
              <Hien a={at(6, 'tiền')} flex><The a={at(6, 'tiền')} c={BLU} n="🔤" t="Tính theo chữ gửi, nhận" s="Mỗi model một giá" size={34} ss={28} /></Hien>
            </Hang>
            <TuMoi a={at(6, 'tín', 2)} b={at(6, 'token', 1)} tu="Tín dụng" nghia="Số tiền bạn nạp trước vào tài khoản" x={160} y={520} w={1600} />
            <TuMoi a={at(6, 'token', 1)} tu="Token" nghia="Mẩu chữ nhỏ AI dùng để đếm, khoảng vài ký tự một token" x={160} y={520} w={1600} />
          </Scene>

          {/* 7 giá Haiku */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Khóa học dùng" lon="Claude Haiku 5.5: nhanh, rẻ nhất" />
            <div style={{position: 'absolute', left: 160, top: 200, opacity: V(f, at(7, 'giá'))}}><Nho size={28} c={U.ink}>Giá tháng 11/2026 (khi mỗi lần gửi không quá 100.000 token)</Nho></div>
            <Hang x={160} y={260} gap={34}>
              <Hien a={at(7, 'không', 1)} flex><The a={at(7, 'không', 1)} c={BLU} n="↑" t="0,10 USD" s="mỗi 1 triệu token gửi đi" size={44} ss={30} /></Hien>
              <Hien a={at(7, 'không', 2)} flex><The a={at(7, 'không', 2)} c={TIM} n="↓" t="0,50 USD" s="mỗi 1 triệu token nhận về" size={44} ss={30} /></Hien>
            </Hang>
            <Vien at={at(7, 'mỗi', 2)} x={960} y={560} c={TEAL} size={34}>Mỗi lượt hỏi tối đa khoảng 0,001 USD</Vien>
            <Vien at={at(7, 'tức')} x={960} y={660} c={CAM} size={34}>1 USD ≈ 1.000 lượt hỏi</Vien>
          </Scene>

          {/* 8 không hoàn, hết hạn */}
          <Scene from={st(8)} to={en(8)}>
            <Giua a={st(8) + 4}>Hai <span style={{color: CAM}}>lưu ý</span> về tiền</Giua>
            <Cot x={260} y={200} w={1400} gap={22}>
              <Hien a={at(8, 'tín')}><The a={at(8, 'tín')} c={RED} n="1" t="Không hoàn lại · hết hạn sau một năm" s="Chỉ nạp ít" size={36} ss={30} /></Hien>
              <Hien a={at(8, 'chi')}><The a={at(8, 'chi')} c={BLU} n="2" t="Chi phí thật: trang Usage trong Console" size={36} /></Hien>
            </Cot>
            <TuMoi a={at(8, 'usage', 1)} tu="Usage" nghia="Trang thống kê đã dùng bao nhiêu token và bao nhiêu tiền" x={260} y={560} w={1400} />
          </Scene>

          {/* 9 tín dụng kèm gói */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Nhánh khác" lon="Gói Max, Ultra, Team có kèm tín dụng API" />
            <Hang x={160} y={220} gap={26}>
              {([['Max', '100 USD/tháng', at(9, 'max', 1), BLU], ['Ultra', '200 USD/tháng', at(9, 'ultra', 1), TIM], ['Team', 'tối đa 500 USD, dùng chung', at(9, 'team', 1), TEAL]] as const).map(([t, s2, a, c]) => (
                <Hien key={t} a={a} flex><The a={a} c={c} t={t} s={s2} size={40} ss={28} /></Hien>
              ))}
            </Hang>
            <Cot x={160} y={430} w={1600} gap={16}>
              <Hien a={at(9, 'hết')}><The a={at(9, 'hết')} c={RED} n="✗" t="Hết chu kỳ thanh toán là mất, không cộng dồn" size={32} /></Hien>
              <Hien a={at(9, 'gói', 2)}><The a={at(9, 'gói', 2)} c={CAM} n="–" t="Free, Pro: không có khoản này" size={32} /></Hien>
              <Hien a={at(9, 'dù')}><The a={at(9, 'dù')} c={TEAL} n="✓" t="Hạn mức chi tiêu vẫn áp dụng" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 10 khóa không ở trình duyệt */}
          <Scene from={st(10)} to={en(10)}>
            <Giua a={st(10) + 4}>Khóa <span style={{color: RED}}>không bao giờ</span> ở trình duyệt</Giua>
            <Hang x={160} y={200} gap={22}>
              {(['index.html', 'app.js'] as const).map((t, i) => (
                <div key={t} style={{...card, padding: '14px 28px', fontFamily: 'monospace', fontSize: 36, fontWeight: 700, color: ACC[i], opacity: V(f, at(10, 'mọi') + i * 6)}}>{t}</div>
              ))}
            </Hang>
            <Cot x={160} y={330} w={1600} gap={18}>
              <Hien a={at(10, 'mọi')}><The a={at(10, 'mọi')} c={BLU} n="👀" t="Mọi file trình duyệt tải về, ai cũng đọc được" size={34} /></Hien>
              <Hien a={at(10, 'dán')}><The a={at(10, 'dán')} c={RED} n="✗" t="Khóa trong app.js → ai ghé trang cũng chép được" size={34} /></Hien>
              <Hien a={at(10, 'kho')}><The a={at(10, 'kho')} c={TIM} n="🔒" t="Kho GitHub riêng tư không che được điều này" size={34} /></Hien>
            </Cot>
          </Scene>

          {/* 11–12 sơ đồ bốn bước */}
          <Scene from={st(11)} to={en(12)}>
            <Anh src={A('01-khoa-chi-o-may-chu')} a={st(11) + 6} x={SD.x} y={SD.y} w={SD.w} h={SD.h} iw={1680}>
              <Hl a={at(11, 'một', 2)} b={at(11, 'hai')} {...O[0]} c={TEAL} />
              <Hl a={at(11, 'hai')} b={at(12, 'ba')} {...O[1]} c={RED} />
              <Hl a={at(12, 'ba')} b={at(12, 'bốn')} {...O[2]} c={TIM} />
              <Hl a={at(12, 'bốn')} {...O[3]} c={CAM} />
            </Anh>
            <Vien at={at(11, 'cách')} out={at(11, 'một', 2)} x={960} y={790} c={TEAL} size={32}>Cách đúng: người trung gian trên máy chủ Vercel</Vien>
            <TuMoi a={at(11, 'hàm', 1)} b={st(12)} tu="Hàm (trên máy chủ)" nghia="Đoạn mã nhỏ chạy trên máy chủ, người dùng không tải về được" x={120} y={750} w={1680} />
            <Vien at={at(12, 'ở')} x={960} y={790} c={CAM} size={32}>Bước 1 và 4: không có khóa</Vien>
          </Scene>

          {/* 13 biến môi trường */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Hàm đọc khóa từ" lon="Biến môi trường" />
            <div style={{position: 'absolute', left: 160, top: 220}}><Phim a={at(13, 'anthropic')} k="ANTHROPIC_API_KEY" t="tên biến" c={RED} size={40} /></div>
            <Cot x={160} y={360} w={1600} gap={16}>
              <Hien a={at(13, 'hàm', 1)}><The a={at(13, 'hàm', 1)} c={TEAL} n="✓" t="Hàm đọc được" size={32} /></Hien>
              <Hien a={at(13, 'không')}><The a={at(13, 'không')} c={BLU} n="✗" t="Không nằm trong mã, không lên GitHub" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(13, 'biến', 1)} tu="Biến môi trường" nghia="Chỗ cất giá trị bí mật trong phần cài đặt của Vercel" x={160} y={640} w={1600} />
          </Scene>

          {/* 14 dangerouslyAllowBrowser */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Dấu hiệu cần dừng lại" lon="Thấy chữ này trong mã của bạn" />
            <div style={{position: 'absolute', left: 160, top: 220}}><Phim a={at(14, 'thấy')} k="dangerouslyAllowBrowser" t="" c={RED} size={44} /></div>
            <Cot x={160} y={370} w={1600} gap={16}>
              <Hien a={at(14, 'đó')}><The a={at(14, 'đó')} c={CAM} n="⚠" t="Cờ bật gọi API thẳng từ trình duyệt" size={34} /></Hien>
              <Hien a={at(14, 'thấy', 1)}><The a={at(14, 'thấy', 1)} c={TEAL} n="?" t="Hỏi Claude vì sao nó ở đó" size={34} /></Hien>
            </Cot>
            <TuMoi a={at(14, 'dangerously', 1)} tu="Dangerously" nghia="Nghĩa là “nguy hiểm”: chính tên cờ đã cảnh báo" x={160} y={640} w={1600} />
          </Scene>

          {/* 15 bước 1 tạo tài khoản */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 1" lon="Tạo tài khoản, nạp ít tiền" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Phim a={at(15, 'vào')} k="platform.claude.com" t="đăng ký bằng email hoặc Google" c={TIM} size={34} />
              <Hien a={at(15, 'đây')}><The a={at(15, 'đây')} c={CAM} n="!" t="Tài khoản riêng với claude.ai, kể cả cùng email" size={32} /></Hien>
              <Hien a={at(15, 'làm')}><The a={at(15, 'làm')} c={BLU} n="1" t="Làm theo bước xác minh" size={32} /></Hien>
              <Hien a={at(15, 'billing')}><The a={at(15, 'billing')} c={TEAL} n="2" t="Billing → Buy credits → nạp một khoản nhỏ" size={32} /></Hien>
            </Cot>
            <Vien at={at(15, 'vài')} x={960} y={740} c={TEAL} size={34}>Vài USD là đủ cho cả khóa</Vien>
          </Scene>

          {/* 16 không Auto-reload */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Bước 1" lon="Nhập thẻ đúng chỗ, tắt tự nạp" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(16, 'nhập')}><The a={at(16, 'nhập')} c={RED} n="🛡" t="Chỉ nhập thẻ trên platform.claude.com" s="Không nhập ở trang lạ gửi qua tin nhắn" size={32} ss={26} /></Hien>
              <Hien a={at(16, 'và')}><The a={at(16, 'và')} c={CAM} n="⏻" t="Không bật Auto-reload" s="Số tiền tối đa có thể mất = số dư" size={32} ss={26} /></Hien>
            </Cot>
            <Vien at={at(16, 'kết')} x={960} y={540} c={TEAL} size={32}>✓ Billing hiện số dư vừa nạp · Auto-reload đang tắt</Vien>
            <TuMoi a={at(16, 'auto', 2)} tu="Auto-reload" nghia="Tự động nạp thêm khi tài khoản sắp hết tiền" x={160} y={640} w={1600} />
          </Scene>

          {/* 17 bước 2 hạn mức */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Bước 2" lon="Đặt hạn mức chi tiêu" />
            <Hang x={160} y={210} gap={16}>
              {([['Billing', at(17, 'vẫn')], ['Spend limits', at(17, 'spend')], ['Set limit', at(17, 'set')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={34} /></Hien>
              ))}
            </Hang>
            <div style={{position: 'absolute', left: 160, top: 380, width: 1600}}><Hien a={at(17, 'set') + 20}><The a={at(17, 'set') + 20} c={BLU} t="Mức tối đa mỗi tháng, ví dụ bằng số đã nạp" size={34} /></Hien></div>
            <Vien at={at(17, 'chạm')} x={960} y={560} c={RED} size={34}>Chạm mức → API ngừng tới tháng sau</Vien>
            <TuMoi a={at(17, 'spend', 1)} tu="Spend limit (hạn mức chi tiêu)" nghia="Trần chi tiêu: quá trần là hệ thống tự chặn" x={160} y={640} w={1600} />
          </Scene>

          {/* 18 hai lớp chặn */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4}>Hai <span style={{color: TEAL}}>lớp chặn</span></Giua>
            {([['💧', 'Hết số dư', 'Thì dừng', TEAL, at(18, 'hết')], ['🧱', 'Chạm hạn mức tháng', 'Cũng dừng', TIM, at(18, 'chạm')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={260 + i * 720} y={200} w={680} h={340} from={st(18) + 4} a={a} c={c} e={e} t={t} s={s2} size={42} es={84} />
            ))}
            <Vien at={at(18, 'ứng')} x={960} y={620} c={CAM} size={32}>Bị gọi liên tục: mất tối đa con số nhỏ đã đặt</Vien>
            <Vien at={at(18, 'lời')} x={960} y={720} c={RED} size={32}>Lời dặn trong mã không chặn được chi phí</Vien>
          </Scene>

          {/* 19 bước 3 tạo khóa */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Bước 3" lon="Tạo khóa API" />
            <Hang x={160} y={200} gap={16}>
              <Hien a={at(19, 'vào')} flex><The a={at(19, 'vào')} c={BLU} n="1" t="API keys" size={34} /></Hien>
              <Hien a={at(19, 'create')} flex><The a={at(19, 'create')} c={TEAL} n="2" t="Create key" size={34} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 160, top: 350}}><Phim a={at(19, 'create') + 24} k="vuon-nha-minh-vercel" t="tên khóa" c={TIM} size={34} /></div>
            <Cot x={160} y={460} w={1600} gap={14}>
              <Hien a={at(19, 'khóa')}><The a={at(19, 'khóa')} c={RED} n="!" t="Chỉ hiện một lần · bắt đầu bằng sk-ant-" size={32} /></Hien>
              <Hien a={at(19, 'bấm', 1)}><The a={at(19, 'bấm', 1)} c={TEAL} n="⧉" t="Bấm nút chép → dán ngay vào trình quản lý mật khẩu" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(19, 'trình', 1)} tu="Trình quản lý mật khẩu" nghia="Ứng dụng cất mật khẩu có khóa bảo vệ, như cái két nhỏ" x={160} y={700} w={1600} />
          </Scene>

          {/* 20 lỡ đóng, nghi lộ */}
          <Scene from={st(20)} to={en(20)}>
            <Tieu a={st(20) + 4} nho="Bước 3" lon="Khi khóa có chuyện" />
            <Hang x={160} y={220} gap={34}>
              <Hien a={at(20, 'lỡ')} flex><The a={at(20, 'lỡ')} c={CAM} n="1" t="Lỡ đóng mà chưa chép" s="Không xem lại được: tạo khóa mới, xóa khóa cũ" size={36} ss={28} /></Hien>
              <Hien a={at(20, 'nghi')} flex><The a={at(20, 'nghi')} c={RED} n="2" t="Nghi khóa bị lộ" s="Dán nhầm vào chat, đẩy lên GitHub: xóa ngay, tạo khóa mới" size={36} ss={28} /></Hien>
            </Hang>
            <TuMoi a={at(20, 'việc')} tu="Thu hồi khóa" nghia="Xóa khóa trong API keys: khóa cũ hết tác dụng ngay lập tức" x={160} y={560} w={1600} />
          </Scene>

          {/* 21 không đưa khóa cho Claude Code */}
          <Scene from={st(21)} to={en(21)}>
            <Giua a={st(21) + 4}>Đừng đưa khóa cho <span style={{color: RED}}>Claude Code</span></Giua>
            <Cot x={260} y={200} w={1400} gap={18}>
              <Hien a={at(21, 'claude', 1)}><The a={at(21, 'claude', 1)} c={TEAL} n="✓" t="Hàm chỉ đọc tên biến ANTHROPIC_API_KEY" s="Claude không cần thấy khóa để viết hàm" size={34} ss={28} /></Hien>
              <Hien a={at(21, 'bạn')}><The a={at(21, 'bạn')} c={BLU} n="→" t="Bạn tự dán khóa vào Vercel ở bài sau" size={34} /></Hien>
              <Hien a={at(21, 'không', 1)}><The a={at(21, 'không', 1)} c={RED} n="✗" t="Không gõ vào chat · không lưu trong file trên Drive" size={34} /></Hien>
            </Cot>
          </Scene>

          {/* 22 hiểu lầm */}
          <Scene from={st(22)} to={en(22)}>
            <Giua a={st(22) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(22, 'có')}><The a={at(22, 'có')} c={RED} n="✗" t="“Có gói Claude Pro là dùng API miễn phí”" s={f >= at(22, 'sai') ? 'API tính phí riêng, trả trước trong Console' : ''} size={36} ss={28} /></Hien>
              <Hien a={at(22, 'kho')}><The a={at(22, 'kho')} c={RED} n="✗" t="“Kho GitHub riêng tư thì để khóa trong app.js cũng được”" s={f >= at(22, 'sai', 1) ? 'Trình duyệt của mọi người ghé trang đều tải file đó về' : ''} size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 23 mẹo */}
          <Scene from={st(23)} to={en(23)}>
            <Giua a={st(23) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🧱', 'Hạn mức là lớp bảo vệ thật', 'Lời dặn trong mã không chặn được chi phí', TEAL, at(23, 'hạn')], ['🔑', 'Khóa chỉ ở hai nơi', 'Trình quản lý mật khẩu · biến môi trường Vercel', BLU, at(23, 'khóa')], ['⚡', 'Nghi lộ thì thu hồi ngay', 'Tạo khóa mới mất một phút', RED, at(23, 'và', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={460} from={st(23) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={84} />
            ))}
          </Scene>

          {/* 24 áp dụng */}
          <Scene from={st(24)} to={en(24)}>
            <Giua a={st(24) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Vien at={at(24, 'đặt')} x={960} y={250} c={TIM} size={36}>Số tiền tối đa có thể mất là bao nhiêu?</Vien>
            <Hang x={160} y={360} gap={20}>
              {([['💧', 'Nạp ít'], ['⏻', 'Tắt tự nạp'], ['🧱', 'Đặt hạn mức'], ['🔑', 'Khóa ở máy chủ']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(24, 'nạp') + i * 14} flex><The a={at(24, 'nạp') + i * 14} c={ACC[i % ACC.length]} n={e} t={t} size={32} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 25 đến lượt bạn */}
          <Scene from={st(25)} to={en(25)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tài khoản Console', 'Nạp ít · tắt Auto-reload', at(25, 'một')], ['Hạn mức chi tiêu', 'Spend limits', at(25, 'hai')], ['Tạo khóa API', 'Cất vào trình quản lý mật khẩu', at(25, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(25, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Vườn nhà mình biết hỏi AI về cây</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(25, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Vercel, GitHub là thương hiệu của các công ty tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
