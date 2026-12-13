// Video Thực chiến lập trình với Claude Code 5 (09/12/2026): "CLAUDE.md: sổ tay dự án cho Claude", theo KICH-BAN-BAI-205.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. CLAUDE.md và câu trả lời lấy từ lần chạy thật 09/12/2026.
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
import {card, Cot, Giua, Hang, Hien, Lenh, Tieu, TuMoi} from './KhungUD';
import {Code, dong, MONO, Term} from './KhungCC';
import voJ from '../vo205.json';
import tlJ from '../timeline205.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['CLAUDE.md', 1, 3], ['/init', 4, 6], ['Sửa, đặt chỗ', 7, 10], ['Chống bịa', 11, 12], ['Kiểm tra', 13, 14], ['Tự làm', 15, 17]] as const;

// Trích nguyên văn CLAUDE.md do /init tạo (lần chạy thật 09/12/2026), dòng dài cắt bằng “…”
const NHAP = [
  '**Dự án cố ý chứa vài lỗi** để học viên thực hành.',
  'Không tự sửa các lỗi ngoài phạm vi yêu cầu hiện tại.',
  '',
  '## Lệnh',
  'npm run seed   # tạo data/db.json từ data/products.json …',
  'npm start      # chạy server tại http://localhost:3030',
  'npm test       # node --test, chạy mọi file test/*.test.js',
  'node --test test/pricing.test.js   # chạy một file test',
  '',
  '## Kiến trúc',
  'Luồng request: src/server.js → src/routes/* →',
  '  src/services/* → src/db/store.js',
  '',
  '## Test',
  'Test nào đụng tới dữ liệu phải gọi useTempData()',
  '**trước** khi import module nguồn …',
];
const RULE = ['---', 'paths:', '  - "src/routes/**/*.js"', '---', '- Mọi route trả JSON qua hàm sendJson trong src/routes/respond.js.', '- Kiểm dữ liệu đầu vào bằng src/lib/validate.js trước khi gọi service.'];
const BIA = ['# Kiểm chứng nội dung', '- Thông tin sản phẩm (thành phần, dị ứng, dinh dưỡng) chỉ lấy', '  từ data/products.json. Không có nguồn thì ghi [CẦN ĐIỀN].', '- Không viết lời khuyên sức khỏe hay cam kết kiểu “không gluten”.', '- Dữ liệu mẫu phải trông rõ là giả.', '- Sau khi tạo nội dung, liệt kê từng khẳng định kèm nguồn.'];

export type VideoProps = {mcDebug?: boolean};
export const Bai205Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const T = dong([
    [at(13, 'rồi') , '> Lệnh chạy một file test riêng là gì?', 'you'],
    [at(13, 'lần'), 'Chạy một file test riêng:', 'claude'],
    [at(13, 'lần') + 4, '    node --test test/pricing.test.js', 'ok'],
    [at(13, 'lần') + 8, 'Thay test/pricing.test.js bằng đường dẫn tới file bạn muốn chạy.', 'claude'],
    [at(13, 'lần') + 12, 'Muốn chạy test theo tên thì thêm --test-name-pattern:', 'claude'],
    [at(13, 'lần') + 16, '    node --test --test-name-pattern="combo" test/', 'ok'],
    [at(13, 'một', 1), '1 lượt · khoảng 2 giây · không gọi công cụ nào', 'dim'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 5 · Thực chiến lập trình với Claude Code</Nho><H1 size={60}>CLAUDE.md: sổ tay dự án cho Claude</H1></div>
            <Hang y={330} gap={24}>
              {([['📝', 'Tạo bằng /init', at(1, 'tạo')], ['✂️', 'Sửa cho đúng', at(1, 'sửa')], ['🔎', 'Kiểm Claude đã đọc', at(1, 'kiểm')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={34} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 25 phút</Vien>
          </Scene>

          {/* 2 CLAUDE.md là gì */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Khái niệm" lon="Ghi chú bàn giao Claude đọc đầu mỗi phiên" />
            <Hang x={120} y={210} gap={16}>
              {([['❔', 'Lệnh test nào?', at(2, 'lệnh')], ['❔', 'Quy ước gì?', at(2, 'quy')], ['❔', 'Thư mục nào không được đụng?', at(2, 'thư')]] as const).map(([e, t, a]) => (
                <Hien key={t} a={a} flex><The a={a} c={CAM} n={e} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <TheTo x={460} y={400} w={1000} h={300} from={at(2, 'khái')} a={at(2, 'khái')} c={TEAL} e="📒" t="CLAUDE.md" s="Viết một lần, đỡ nhắc mãi" size={44} es={84} />
          </Scene>

          {/* 3 nên có */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Viết ngắn, dạng mệnh lệnh" lon="Nên có bốn thứ" />
            {([['⌨️', 'Lệnh', 'Chạy, test, chạy một test riêng', BLU, at(3, 'lệnh')], ['📏', 'Quy ước', '', TIM, at(3, 'quy')], ['🧭', 'Kiến trúc', 'Luồng xử lý đi qua file nào', TEAL, at(3, 'kiến')], ['⚠️', 'Bẫy', 'Chỗ Claude dễ sai', CAM, at(3, 'bẫy')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 427} y={210} w={400} h={380} from={a} a={a} c={c} e={e} t={t} s={s2} size={36} es={80} />
            ))}
          </Scene>

          {/* 4 /init */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1" lon="Tạo nháp bằng /init" />
            <Lenh a={at(4, 'chạy')} t="claude   →   /init" x={160} y={200} w={700} />
            <Cot x={160} y={370} w={1600} gap={12}>
              {hang(at(4, 'đọc'), BLU, '📖', 'Claude đọc cấu trúc, README, mã nguồn')}
              {hang(at(4, 'viết'), TEAL, '📝', 'Viết CLAUDE.md ở thư mục gốc')}
              {hang(at(4, 'đã'), CAM, '♻️', 'Đã có file: đề xuất cải tiến, không ghi đè')}
            </Cot>
          </Scene>

          {/* 5–6 chạy thật */}
          <Scene from={st(5)} to={en(6)}>
            <Code x={120} y={130} w={1120} file="CLAUDE.md · do /init tạo (lần chạy thật 09/12/2026, trích)" from={st(5) + 4} size={23} lines={NHAP} hl={[[4, 8, at(5, 'lệnh')], [8, 8, at(5, 'cách'), 'rgba(126,231,135,0.25)'], [10, 12, at(5, 'kiến')], [14, 16, at(6, 'bẫy'), 'rgba(255,123,114,0.25)'], [1, 2, at(6, 'và'), 'rgba(121,192,255,0.3)']]} />
            <Cot x={1280} y={130} w={520} gap={12}>
              {f < st(6) ? <>
                {hang(at(5, 'đây'), BLU, '🍰', 'Dự án Tiệm bánh', 'Chạy thật, claude -p')}
                {hang(at(5, 'init'), CAM, '⏱️', '5 lượt · ~37 giây')}
                {hang(at(5, 'lệnh'), TEAL, '⌨️', 'Phần Lệnh', 'Có cả cách chạy một file test')}
                {hang(at(5, 'kiến'), TIM, '🧭', 'Phần Kiến trúc', 'server → routes → services → store')}
              </> : <>
                {hang(at(6, 'bẫy'), RED, '⚠️', 'Bẫy khi viết test', 'useTempData() trước khi import')}
                {hang(at(6, 'và'), BLU, '🐞', 'Lỗi cố ý', 'Không sửa ngoài phạm vi')}
                {hang(at(6, 'nhưng'), CAM, '✏️', 'Mới là bản nháp', 'Bước 2: bạn sửa')}
              </>}
            </Cot>
          </Scene>

          {/* 7 sửa nháp */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2" lon="Sửa bản nháp" />
            <Cot x={120} y={180} w={1680} gap={10}>
              {hang(at(7, 'xóa'), RED, '🗑️', 'Xóa dòng hiển nhiên hoặc sai')}
              {hang(at(7, 'thêm'), TEAL, '➕', 'Thêm điều chỉ đội bạn biết', '“Không sửa file test để làm test xanh”')}
              {hang(at(7, 'giữ'), CAM, '📏', 'Giữ dưới 200 dòng')}
              {hang(at(7, 'cụ'), BLU, '🎯', 'Cụ thể', '“Theo mẫu ở src/routes/products.js” tốt hơn “theo chuẩn chung”')}
            </Cot>
            <Vien at={at(7, 'câu')} x={960} y={700} c={TIM} size={30}>Câu lọc: thiếu dòng này, Claude sẽ làm sai điều gì?</Vien>
          </Scene>

          {/* 8 ba vị trí */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3" lon="Đặt đúng chỗ" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {([['./CLAUDE.md', 'Cả đội · commit', 'Lệnh, kiến trúc, quy ước chung', BLU, at(8, 'claude')], ['./CLAUDE.local.md', 'Chỉ bạn · thêm vào .gitignore', 'Máy thử riêng, dữ liệu thử ưa dùng', TIM, at(8, 'claude', 1)], ['~/.claude/CLAUDE.md', 'Bạn · mọi dự án', 'Ngôn ngữ trả lời, thói quen cá nhân', TEAL, at(8, 'và')]] as const).map(([p, ai, q, c, a]) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{width: 480, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c}}>{p}</span>
                  <span style={{width: 480, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: U.ink}}>{ai}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: '#5b6573'}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
            <TuMoi a={at(8, 'commit', 1)} tu="Commit" nghia="Lưu một mốc thay đổi vào Git" x={120} y={600} w={1680} />
          </Scene>

          {/* 9 nối file */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3" lon="Các file được nối lại" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {hang(at(9, 'các'), BLU, '🔗', 'Nối lại, không ghi đè nhau', 'Đừng viết hai quy tắc trái nhau ở hai cấp')}
              {hang(at(9, 'không', 1), RED, '🔐', 'Không ghi mật khẩu, khóa API', 'Trong CLAUDE.md của dự án')}
              {hang(at(9, 'kho'), TIM, '📄', 'Có AGENTS.md, chưa có CLAUDE.md', 'Claude đọc AGENTS.md · có cả hai: thêm dòng @AGENTS.md')}
            </Cot>
          </Scene>

          {/* 10 nhập file, rules */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 4" lon="Nhập file, tách quy tắc" />
            <Lenh a={at(10, 'viết')} nhan="Trong CLAUDE.md · nhập nội dung, khỏi chép lại" t="@README.md" x={120} y={190} w={560} />
            <Code x={720} y={190} w={1080} file=".claude/rules/api.md" from={at(10, 'quy')} size={24} lines={RULE} hl={[[2, 3, at(10, 'paths'), 'rgba(121,192,255,0.3)']]} />
            <Vien at={at(10, 'quy', 1)} x={1260} y={520} c={TEAL} size={28}>Chỉ nạp khi Claude làm với file khớp mẫu</Vien>
          </Scene>

          {/* 11 chống bịa */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 5" lon="Ghi quy tắc chống bịa nội dung" />
            <div style={{position: 'absolute', left: 120, top: 190}}><Hien a={at(11, 'ví')}><The a={at(11, 'ví')} c={RED} n="✗" t="“Bánh mì nguyên cám không chứa gluten”" s="Đọc trơn tru, không test nào bắt được" size={30} ss={24} /></Hien></div>
            <Code x={120} y={350} w={1680} file="Thêm vào cuối CLAUDE.md" from={at(11, 'ghi')} size={26} lines={BIA} hl={[[2, 3, at(11, 'thông')], [4, 4, at(11, 'không', 3)]]} />
          </Scene>

          {/* 12 clear */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 5" lon="Xóa câu sai, rà lại" />
            <Hang x={120} y={210} gap={18}>
              <Hien a={at(12, 'gõ')} flex><The a={at(12, 'gõ')} c={BLU} n="🧹" t="/clear" s="Xóa câu sai khỏi cuộc trò chuyện" size={34} ss={24} style={{minHeight: 140}} /></Hien>
              <Hien a={at(12, 'nhờ')} flex><The a={at(12, 'nhờ')} c={TIM} n="🔍" t="Nhờ Claude rà lại" s="Theo quy tắc vừa ghi" size={34} ss={24} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(12, 'quy', 1)} x={960} y={440} c={CAM} size={32}>Quy tắc giảm sai, không loại hẳn: nội dung tới khách cần người duyệt</Vien>
          </Scene>

          {/* 13 kiểm tra */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 70}}><Nho size={28} c={TEAL}>Bước 6</Nho><H1 size={44}>Kiểm tra</H1></div>
            <Cot x={120} y={190} w={560} gap={12}>
              {hang(at(13, 'memory'), BLU, '📂', '/memory', 'Xem, mở các file hướng dẫn')}
              {hang(at(13, 'context'), TIM, '📊', '/context', 'File nào đã nạp trong phiên')}
              {hang(at(13, 'rồi'), TEAL, '🆕', 'Phiên mới, hỏi thử')}
            </Cot>
            <Term title="claude · tiem-banh · phiên mới, lần chạy thật 09/12/2026" from={at(13, 'rồi')} lines={T} x={720} y={170} w={1080} h={560} size={23} />
          </Scene>

          {/* 14 bộ nhớ tự động */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Đừng nhầm" lon="CLAUDE.md khác bộ nhớ tự động" />
            <TheTo x={160} y={200} w={780} h={340} from={at(14, 'do')} a={at(14, 'do')} c={BLU} e="📒" t="CLAUDE.md" s="Bạn viết, commit cho cả đội" size={40} es={80} />
            <TheTo x={980} y={200} w={780} h={340} from={at(14, 'bộ', 1)} a={at(14, 'bộ', 1)} c={TIM} e="🧠" t="Bộ nhớ tự động" s="Claude tự ghi khi bạn chỉnh nó, chỉ trên máy bạn" size={40} es={80} />
            <Vien at={at(14, 'việc')} x={960} y={610} c={RED} size={30}>Phải đúng mọi lần → dùng hook. CLAUDE.md là hướng dẫn, không phải cưỡng chế</Vien>
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(15, 'ghi')}><The a={at(15, 'ghi')} c={RED} n="✗" t="“Ghi vào CLAUDE.md là chắc chắn làm theo”" s={f >= at(15, 'sai') ? 'Đó là hướng dẫn; phải đúng mọi lần thì dùng hook' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'claude', 2)}><The a={at(15, 'claude', 2)} c={RED} n="✗" t="“CLAUDE.md càng dài càng tốt”" s={f >= at(15, 'sai', 1) ? 'Giữ dưới 200 dòng' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'bản')}><The a={at(15, 'bản')} c={RED} n="✗" t="“Bản /init tạo ra là dùng được luôn”" s={f >= at(15, 'sai', 2) ? 'Đọc, sửa, thêm điều chỉ đội bạn biết' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Chạy /init', at(16, 'chạy')], ['2', 'Đọc từng dòng với câu lọc', at(16, 'đọc')], ['3', 'Thêm 2 quy tắc chỉ đội bạn biết', at(16, 'thêm')], ['4', 'Trỏ tới một file mẫu', at(16, 'trỏ')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tạo và sửa CLAUDE.md', 'Dưới 200 dòng', at(17, 'một')], ['Phiên mới, hỏi thử', 'Lệnh chạy một file test riêng?', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Giao việc sửa mã</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Lần chạy thật ngày 09/12/2026, Claude Code 2.1.314, claude -p; CLAUDE.md và câu trả lời trích nguyên văn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
