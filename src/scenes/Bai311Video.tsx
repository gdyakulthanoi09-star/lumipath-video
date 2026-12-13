// Video Làm ứng dụng 11 (07/12/2026): "Gọi AI trong ứng dụng, giữ khóa API an toàn", theo KICH-BAN-BAI-311.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Hình: sơ đồ thật 01-khoa-api-o-dau (900×940), ảnh thật 02-them-bien-moi-truong (1440×900, cắt phần hộp thoại). Console chỉ nêu bằng chữ.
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
import voJ from '../vo311.json';
import tlJ from '../timeline311.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 4], ['Giao việc', 5, 13], ['Rà và cất khóa', 14, 17], ['Thử', 18, 21], ['Chống lạm dụng', 22, 25], ['Tự làm', 26, 27]] as const;
const A = (n: string) => 'bai311/' + n + '.webp';
// Lời giao việc đúng như bài, chia theo cảnh
const LOI = [
  'Trong thẻ "Tra cách chăm", thêm ô "Cây đang bị sao?" và nút "Hỏi AI về cây": gửi tên cây và triệu chứng,',
  '  nhận tối đa 3 nguyên nhân có thể kèm cách xử lý ngắn.',
  'Giữ nguyên phần tra từ cay-canh.json và lịch tưới.',
  'Tôi đồng ý ngoại lệ với quy tắc "không thư viện": được tạo package.json, cài @anthropic-ai/sdk,',
  '  chỉ dùng trong hàm máy chủ. Ghi rõ ngoại lệ này vào CLAUDE.md.',
] as const;
const Y7 = [
  ['1', 'Gọi Claude API từ hàm máy chủ api/hoi-cay.js, @anthropic-ai/sdk, model claude-haiku-5-5'],
  ['2', 'Khóa chỉ đọc từ ANTHROPIC_API_KEY. Không ghi khóa vào file, không in ra log'],
  ['3', 'app.js chỉ fetch tới /api/hoi-cay, không gọi thẳng Claude API, không dangerouslyAllowBrowser'],
  ['4', 'Chỉ nhận POST, chuỗi 1–300 ký tự · max_tokens vừa đủ 3 ý ngắn · effort thấp'],
  ['5', 'Lời nhắn hệ thống: chỉ trả lời về chăm cây cảnh · bệnh nặng → cửa hàng cây'],
  ['6', 'Thêm .env* và node_modules vào .gitignore'],
  ['7', 'Dưới kết quả: “Câu trả lời do AI (Claude) tạo, có thể chưa chính xác.”'],
] as const;
// Ảnh 02: cắt phần hộp thoại (từ x 650), hiện ở 0,85
const DL = {l: 552, iw: 1224};

export type VideoProps = {mcDebug?: boolean};
export const Bai311Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const Y = (from: number, to: number, a: readonly number[]) => (
    <Cot x={120} y={190} w={1680} gap={12}>
      {Y7.slice(from, to).map(([n, t], i) => <Hien key={n} a={a[i]}><The a={a[i]} c={ACC[(from + i) % ACC.length]} n={n} t={t} size={30} /></Hien>)}
    </Cot>
  );
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 11 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Gọi AI trong ứng dụng, giữ khóa API an toàn</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'khóa')} c={BLU} size={34}>🔑 Đã có khóa API và hạn mức chi tiêu</Dau></div>
            <Hang y={390} gap={30}>
              {([['🌿', 'Nút Hỏi AI về cây gọi Claude thật', at(1, 'nút'), TEAL], ['🔒', 'Khóa API vẫn kín', at(1, 'khóa', 1), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={720} c={BLU} size={32}>Khoảng 40 phút</Vien>
          </Scene>

          {/* 2 sơ đồ */}
          <Scene from={st(2)} to={en(2)}>
            <Anh src={A('01-khoa-api-o-dau')} a={st(2) + 6} x={160} y={120} w={620} h={648} iw={620}>
              <Hl a={at(2, 'một')} b={at(2, 'hai')} x={41} w={537} y={124} h={88} c={TEAL} />
              <Hl a={at(2, 'hai')} b={at(2, 'ba')} x={41} w={537} y={260} h={108} c={RED} />
              <Hl a={at(2, 'ba')} x={41} w={537} y={416} h={108} c={TIM} />
            </Anh>
            <Cot x={860} y={170} w={900} gap={18}>
              <Hien a={at(2, 'một')}><The a={at(2, 'một')} c={TEAL} n="1" t="Trình duyệt → /api/hoi-cay" s="Chỉ gửi chữ, không có khóa" size={34} ss={28} /></Hien>
              <Hien a={at(2, 'hai')}><The a={at(2, 'hai')} c={RED} n="2" t="Hàm máy chủ trên Vercel" s="Đọc khóa từ biến môi trường, gọi Claude" size={34} ss={28} /></Hien>
              <Hien a={at(2, 'ba')}><The a={at(2, 'ba')} c={TIM} n="3" t="Claude trả gợi ý về" s="Vài nguyên nhân và cách xử lý" size={34} ss={28} /></Hien>
            </Cot>
            <Vien at={at(2, 'trình', 1)} x={1310} y={720} c={TEAL} size={30}>Người dùng không bao giờ thấy khóa</Vien>
          </Scene>

          {/* 3–4 khái niệm */}
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 1" e="⚙️" ten="Hàm máy chủ" muc={[['Đoạn mã nhỏ chạy trên máy chủ Vercel, không chạy trên máy người dùng', at(3, 'đó')], ['Đặt file trong thư mục api/, Vercel tự biến thành một đường dẫn', at(3, 'cách')], ['api/hoi-cay.js là người trung gian cầm khóa thay bạn', at(3, 'áp')]]} />
            <TuMoi a={at(3, 'không')} tu="Máy chủ" nghia="Máy tính của Vercel luôn bật, phục vụ trang web cho mọi người" x={120} y={710} w={1680} />
          </Scene>
          <Scene from={st(4)} to={en(4)}>
            <BaNhip from={st(4)} so="Khái niệm 2" e="🗝️" ten="Biến môi trường loại Secret" muc={[['Ô cất giá trị bí mật trong cài đặt Vercel', at(4, 'đó')], ['Hàm đọc theo tên: mã chỉ chứa tên, không chứa khóa', at(4, 'cách')], ['Lưu xong không ai xem lại được, kể cả bạn', at(4, 'áp')]]} />
            <TuMoi a={at(4, 'secret', 2)} tu="Secret" nghia="Nghĩa là “bí mật”" x={120} y={710} w={1680} />
          </Scene>

          {/* 5 chế độ Plan */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1" lon="Giao việc ở chế độ Plan" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <Phim a={at(5, 'mở')} k="claude" t="trong thư mục vuon-nha-minh" c={BLU} size={34} />
              <Phim a={at(5, 'shift')} k="Shift+Tab" t="tới khi thấy ⏸ plan mode on" c={TEAL} size={34} />
            </Cot>
            <TuMoi a={at(5, 'chế', 1)} tu="Chế độ Plan" nghia="Claude chỉ lập kế hoạch, chưa sửa file nào" x={160} y={520} w={1600} />
          </Scene>

          {/* 6–7 lời giao việc */}
          <Scene from={st(6)} to={en(7)}>
            <Loi a={st(6) + 4} x={100} y={60} w={1720} size={28} nhan="📝 Thêm hỏi AI về cây (đúng như bài, phần đầu)" noi={f >= at(7, 'câu') ? 3 : f >= at(6, 'giữ') ? 2 : 0} na={f >= at(7, 'câu') ? at(7, 'câu') : f >= at(6, 'giữ') ? at(6, 'giữ') : at(6, 'thêm')} dong={LOI} />
            <TuMoi a={at(7, 'thư', 1)} b={at(7, 'package', 1)} tu="Thư viện" nghia="Bộ mã người khác viết sẵn để dùng lại" x={100} y={560} w={1720} />
            <TuMoi a={at(7, 'package', 1)} tu="package.json" nghia="Danh sách thư viện dự án đang dùng" x={100} y={560} w={1720} />
          </Scene>

          {/* 8–11 bảy ý bảo mật */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bảo mật bắt buộc" lon="Bảy ý: 1 đến 3" />
            {Y(0, 3, [at(8, 'ý', 1), at(8, 'ý', 2), at(8, 'ý', 3)])}
            <TuMoi a={at(8, 'fetch', 1)} tu="fetch" nghia="Cách app.js gửi dữ liệu đi" x={120} y={560} w={1680} />
          </Scene>
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bảo mật bắt buộc" lon="Ý 4: giới hạn mỗi lượt" />
            {Y(3, 4, [at(9, 'ý')])}
            <TuMoi a={at(9, 'post', 1)} b={at(9, 'max', 1)} tu="POST" nghia="Kiểu gửi dữ liệu lên máy chủ" x={120} y={420} w={1680} />
            <TuMoi a={at(9, 'max', 1)} tu="max_tokens" nghia="Trần chữ Claude viết ra mỗi lần, tức trần chi phí mỗi lượt" x={120} y={420} w={1680} />
          </Scene>
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bảo mật bắt buộc" lon="Ý 5: đúng vai" />
            {Y(4, 5, [at(10, 'ý')])}
            <TuMoi a={at(10, 'lời', 1)} tu="Lời nhắn hệ thống (system)" nghia="Chỉ dẫn cố định gửi kèm mọi câu hỏi, giúp Claude giữ đúng vai" x={120} y={420} w={1680} />
          </Scene>
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bảo mật bắt buộc" lon="Ý 6, 7 và câu chốt" />
            {Y(5, 7, [at(11, 'ý'), at(11, 'ý', 1)])}
            <Vien at={at(11, 'cuối')} x={960} y={500} c={TIM} size={34}>Lập kế hoạch, liệt kê file sẽ tạo hoặc sửa. Chưa sửa gì.</Vien>
            <TuMoi a={at(11, 'ý')} b={at(11, 'ý', 1)} tu=".gitignore · .env" nghia=".gitignore: danh sách file không đưa lên GitHub · .env: file cất bí mật trên máy" x={120} y={600} w={1680} />
          </Scene>

          {/* 12 duyệt kế hoạch */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 1" lon="Đọc kế hoạch trước khi đồng ý" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(12, 'đọc')}><The a={at(12, 'đọc')} c={BLU} n="1" t="Đối chiếu đủ 7 ý, nhất là ý 2 và 3" size={34} /></Hien>
              <Hien a={at(12, 'đồng')}><The a={at(12, 'đồng')} c={TEAL} n="2" t="Đồng ý → Shift+Tab sang Accept edits" size={34} /></Hien>
              <Hien a={at(12, 'npm')}><The a={at(12, 'npm')} c={CAM} n="3" t="npm install: đọc đúng tên @anthropic-ai/sdk rồi mới đồng ý" size={34} /></Hien>
            </Cot>
            <TuMoi a={at(12, 'npm', 1)} tu="npm install" nghia="Lệnh tải thư viện về dự án" x={160} y={600} w={1600} />
          </Scene>

          {/* 13 kết quả, localhost */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Kết quả đúng" lon="Có hàm máy chủ và nút mới" />
            <Hang x={160} y={200} gap={18}>
              {(['api/hoi-cay.js', 'package.json'] as const).map((t, i) => (
                <div key={t} style={{...card, padding: '14px 28px', fontFamily: 'monospace', fontSize: 34, fontWeight: 700, color: ACC[i], opacity: V(f, at(13, 'kết') + i * 8)}}>{t}</div>
              ))}
            </Hang>
            <div style={{position: 'absolute', left: 160, top: 310, width: 1600}}><Hien a={at(13, 'kết') + 30}><The a={at(13, 'kết') + 30} c={TEAL} n="🌿" t="Thẻ Tra cách chăm: ô triệu chứng + nút Hỏi AI về cây" size={34} /></Hien></div>
            <Vien at={at(13, 'bình')} x={960} y={500} c={CAM} size={34}>Bấm trên máy báo lỗi: bình thường, hàm api/ chỉ chạy trên Vercel</Vien>
            <TuMoi a={at(13, 'máy', 1)} tu="localhost" nghia="Máy của bạn khi chạy thử ứng dụng" x={160} y={600} w={1600} />
          </Scene>

          {/* 14 rà bảo mật */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 100, top: 50}}><Phim a={at(14, 'gõ')} k="/clear" t="Claude nhìn bằng mắt mới" c={BLU} size={32} /></div>
            <Loi a={at(14, 'nhờ')} x={100} y={160} w={1720} size={29} nhan="📝 Rà bảo mật khóa API (đúng như bài)" noi={f >= at(14, 'hàm') ? 3 : f >= at(14, 'app') ? 2 : 1} na={f >= at(14, 'hàm') ? at(14, 'hàm') : f >= at(14, 'app') ? at(14, 'app') : at(14, 'có')} dong={['Rà toàn bộ thư mục và lịch sử git:', '1. Có chuỗi nào giống khóa API, token, mật khẩu không? (khóa Claude thường bắt đầu bằng sk-ant)', '2. index.html, app.js có gọi thẳng Claude API không?', '3. Hàm trong api/ có giới hạn độ dài đầu vào và chỉ nhận POST không?', 'Chỉ báo cáo, chưa sửa.']} />
            <TuMoi a={at(14, 'lệnh')} tu="/clear" nghia="Xóa cuộc trò chuyện cũ, bắt đầu mới" x={100} y={600} w={1720} />
          </Scene>

          {/* 15 đạt, commit */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Kết quả đúng" lon="Không có khóa nào trong mã" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(15, 'kết')}><The a={at(15, 'kết')} c={TEAL} n="✓" t="Không có chuỗi sk-ant nào" size={34} /></Hien>
              <Hien a={at(15, 'app')}><The a={at(15, 'app')} c={TEAL} n="✓" t="app.js chỉ nhắc tới /api/hoi-cay" size={34} /></Hien>
              <Hien a={at(15, 'gitignore')}><The a={at(15, 'gitignore')} c={TEAL} n="✓" t=".gitignore có .env*, node_modules" size={34} /></Hien>
            </Cot>
            <Vien at={at(15, 'đạt')} x={960} y={600} c={BLU} size={34}>Commit “Thêm hỏi AI về cây” → đẩy lên GitHub</Vien>
          </Scene>

          {/* 16 ảnh Vercel */}
          <Scene from={st(16)} to={en(16)}>
            <Anh src={A('02-them-bien-moi-truong')} a={st(16) + 6} x={120} y={110} w={672} h={765} iw={DL.iw} l={DL.l}>
              <Hl a={at(16, 'một')} b={at(16, 'hai')} x={18} w={316} y={84} h={84} c={TEAL} />
              <Hl a={at(16, 'hai')} b={at(16, 'ba')} x={18} w={634} y={196} h={46} c={BLU} />
              <Hl a={at(16, 'ba')} b={at(16, 'bốn')} x={18} w={634} y={256} h={48} c={TIM} />
              <Hl a={at(16, 'bốn')} b={at(16, 'năm')} x={18} w={634} y={464} h={46} c={CAM} />
              <Hl a={at(16, 'năm')} x={588} w={70} y={704} h={48} c={RED} />
            </Anh>
            <Cot x={850} y={120} w={950} gap={12}>
              <Hien a={at(16, 'vào')}><The a={at(16, 'vào')} c={U.ink} t="Settings → Environment Variables → Add" size={28} /></Hien>
              {([['1', 'Type: Secret', TEAL, at(16, 'một')], ['2', 'Key: ANTHROPIC_API_KEY', BLU, at(16, 'hai')], ['3', 'Value: dán khóa', TIM, at(16, 'ba')], ['4', 'Environments: Production', CAM, at(16, 'bốn')], ['5', 'Save', RED, at(16, 'năm')]] as const).map(([n, t, c, a]) => (
                <Hien key={n} a={a}><The a={a} c={c} n={n} t={t} size={28} /></Hien>
              ))}
            </Cot>
            <TuMoi a={at(16, 'production', 1)} tu="Production" nghia="Bản đang chạy thật cho người dùng" x={850} y={740} w={950} />
          </Scene>

          {/* 17 redeploy */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Quan trọng" lon="Biến mới chỉ có ở lần deploy mới" />
            <div style={{position: 'absolute', left: 160, top: 210}}><Phim a={at(17, 'vào')} k="Deployments → ⋯ → Redeploy" t="ở bản mới nhất" c={BLU} size={36} /></div>
            <Cot x={160} y={340} w={1600} gap={16}>
              <Hien a={at(17, 'kết')}><The a={at(17, 'kết')} c={TEAL} n="✓" t="Có dòng ANTHROPIC_API_KEY, giá trị hiện thành dấu chấm" size={32} /></Hien>
              <Hien a={at(17, 'kết') + 50}><The a={at(17, 'kết') + 50} c={TEAL} n="✓" t="Bản deploy mới chuyển Ready" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(17, 'redeploy', 1)} tu="Redeploy" nghia="Dựng lại trang với cài đặt mới" x={160} y={620} w={1600} />
          </Scene>

          {/* 18 thử đúng */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Bước 4" lon="Thử trên link Vercel" />
            <Hang x={160} y={210} gap={26}>
              <Hien a={at(18, 'nhập')} flex><The a={at(18, 'nhập')} c={BLU} n="🌿" t="Trầu bà" s="lá vàng, đất lúc nào cũng ướt" size={38} ss={30} /></Hien>
              <Hien a={at(18, 'vài')} flex><The a={at(18, 'vài')} c={TEAL} n="💬" t="Vài giây sau có câu trả lời" size={38} /></Hien>
            </Hang>
            <Vien at={at(18, 'nút')} x={960} y={480} c={TIM} size={34}>Nút Tra cũ vẫn chạy</Vien>
          </Scene>

          {/* 19 thử phá */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Bước 4" lon="Thử cả cách phá" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(19, 'dán')}><The a={at(19, 'dán')} c={RED} n="📜" t="Dán đoạn rất dài → báo “tối đa 300 ký tự”" size={34} /></Hien>
              <Hien a={at(19, 'nhập')}><The a={at(19, 'nhập')} c={CAM} n="✍" t="“Viết giúp tôi bài văn” → Claude từ chối ngắn" size={34} /></Hien>
              <Hien a={at(19, 'rồi')}><The a={at(19, 'rồi')} c={BLU} n="📊" t="Console → Usage: vài lượt gọi, chi phí rất nhỏ" size={34} /></Hien>
            </Cot>
            <Vien at={at(19, 'rồi') + 60} x={960} y={620} c={TEAL} size={30}>Dưới câu trả lời có dòng “do AI (Claude) tạo”</Vien>
          </Scene>

          {/* 20 khi lỗi */}
          <Scene from={st(20)} to={en(20)}>
            <Tieu a={st(20) + 4} nho="Báo lỗi, không có câu trả lời" lon="Xem Logs trên Vercel" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(20, 'mã')}><The a={at(20, 'mã')} c={RED} n="!" t="Mã 401: khóa sai hoặc chưa Redeploy" size={34} /></Hien>
              <Hien a={at(20, 'không', 1)}><The a={at(20, 'không', 1)} c={CAM} n="$" t="Console → Billing: hết tín dụng hay chạm hạn mức?" size={34} /></Hien>
            </Cot>
            <TuMoi a={at(20, 'logs', 1)} tu="Logs" nghia="Nhật ký máy chủ ghi lại từng lần chạy và lỗi" x={160} y={500} w={1600} />
          </Scene>

          {/* 21 luật AI */}
          <Scene from={st(21)} to={en(21)}>
            <Tieu a={st(21) + 4} nho="Đúng luật" lon="Cho người dùng biết đây là AI" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 1600}}><Hien a={at(21, 'luật', 1)}><The a={at(21, 'luật', 1)} c={TIM} n="§" t="Luật Trí tuệ nhân tạo 134/2025/QH15, Điều 11" s="AI tương tác với người dùng phải cho họ biết mình đang dùng AI" size={34} ss={28} /></Hien></div>
            <Hang x={160} y={380} gap={26}>
              <Hien a={at(21, 'nút')} flex><The a={at(21, 'nút')} c={TEAL} n="✓" t="Nút ghi chữ AI" size={32} /></Hien>
              <Hien a={at(21, 'nút') + 30} flex><The a={at(21, 'nút') + 30} c={TEAL} n="✓" t="Dòng chú thích dưới kết quả" size={32} /></Hien>
            </Hang>
            <Vien at={at(21, 'ứng')} x={960} y={580} c={BLU} size={32}>Chatbot trả lời khách: câu chào đầu ghi rõ là AI</Vien>
          </Scene>

          {/* 22 bốn lớp */}
          <Scene from={st(22)} to={en(22)}>
            <Giua a={st(22) + 4}>Bốn <span style={{color: TEAL}}>lớp</span> chống lạm dụng</Giua>
            <Vien at={at(22, 'link')} x={960} y={190} c={RED} size={30}>Link công khai: ai cũng gọi được /api/hoi-cay, mỗi lần là tiền của bạn</Vien>
            <Hang x={120} y={260} gap={18}>
              {([['📏', 'Giới hạn độ dài, max_tokens', at(22, 'giới')], ['🎭', 'Lời nhắn hệ thống', at(22, 'lời')], ['💧', 'Trả trước, không tự nạp', at(22, 'tín')], ['🧱', 'Hạn mức chi tiêu', at(22, 'hạn')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(22, 'lạm')} tu="Lạm dụng" nghia="Người lạ gọi liên tục để tiêu tiền của bạn" x={120} y={520} w={1680} />
          </Scene>

          {/* 23 nghi lộ */}
          <Scene from={st(23)} to={en(23)}>
            <Tieu a={st(23) + 4} nho="Nghi khóa bị lộ" lon="Coi như đã mất" />
            <Hang x={120} y={210} gap={14}>
              {(['Console → API keys', 'Vô hiệu hóa khóa đó', 'Tạo khóa mới', 'Cập nhật trên Vercel', 'Redeploy'] as const).map((t, i) => (
                <Hien key={t} a={at(23, 'vào') + i * 16} flex><The a={at(23, 'vào') + i * 16} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={26} style={{minHeight: 140}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(23, 'chỉ')} x={960} y={500} c={RED} size={32}>Chỉ xóa file trên GitHub là không đủ: khóa vẫn trong lịch sử</Vien>
          </Scene>

          {/* 24 hiểu lầm */}
          <Scene from={st(24)} to={en(24)}>
            <Giua a={st(24) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(24, 'lời')}><The a={at(24, 'lời')} c={RED} n="✗" t="“Lời nhắn hệ thống chặn được người phá”" s={f >= at(24, 'sai') ? 'Chỉ giúp đúng vai · chặn chi phí là tín dụng trả trước và hạn mức' : ''} size={36} ss={28} /></Hien>
              <Hien a={at(24, 'bấm')}><The a={at(24, 'bấm')} c={RED} n="✗" t="“Bấm nút trên máy lỗi là mã sai”" s={f >= at(24, 'sai', 2) ? 'Hàm chỉ chạy trên Vercel: thử trên link Vercel' : ''} size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 25 mẹo */}
          <Scene from={st(25)} to={en(25)}>
            <Giua a={st(25) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['📏', 'Giới hạn ở hàm máy chủ', 'Đầu vào và max_tokens: trần chi phí mỗi lượt', TEAL, at(25, 'giới')], ['🔍', 'Tìm “sk-ant” trước mỗi lần đẩy', 'Rẻ hơn mọi sự cố lộ khóa', BLU, at(25, 'tìm')], ['🤔', 'Chỉ thêm AI khi cần', 'AI tăng chi phí và rủi ro', TIM, at(25, 'và', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={460} from={st(25) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={84} />
            ))}
          </Scene>

          {/* 26 áp dụng */}
          <Scene from={st(26)} to={en(26)}>
            <Giua a={st(26) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Vien at={at(26, 'muốn')} x={960} y={240} c={TIM} size={34}>Gọi AI ở bất kỳ nút nào: giữ đúng khuôn này</Vien>
            <Hang x={160} y={340} gap={20}>
              {([['🌐', 'Trình duyệt chỉ gửi chữ', at(26, 'trình')], ['🔑', 'Hàm máy chủ cầm khóa', at(26, 'hàm')], ['📏', 'Giới hạn đầu vào', at(26, 'có')], ['🏷', 'Ghi rõ là AI', at(26, 'ghi')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={30} style={{minHeight: 140}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 27 đến lượt bạn */}
          <Scene from={st(27)} to={en(27)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Giao việc ở chế độ Plan', 'Đủ 7 ý bảo mật', at(27, 'một')], ['Rà khóa, cất vào Vercel', 'Secret · Redeploy', at(27, 'hai')], ['Thử trên link Vercel', 'Cả cách dùng đúng lẫn cách phá', at(27, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(27, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: cả nhà dùng chung dữ liệu với Supabase</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(27, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Vercel, GitHub là thương hiệu của các công ty tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
