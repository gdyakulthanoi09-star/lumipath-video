// Video Thực chiến lập trình với Claude Code 19 (09/12/2026): "Claude Agent SDK: chạy Claude Code bằng mã", theo KICH-BAN-BAI-219.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ảnh chạy thật của bài (--json-schema) + lần chạy thật --max-turns 1 ngày 09/12/2026.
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
import {BLU, CAM, RED, TEAL, The, TIM} from './Kho';
import {Anh, Cot, Giua, Hang, Hien, Hl, Lenh, Tieu, TuMoi} from './KhungUD';
import {Code, dong, Term} from './KhungCC';
import voJ from '../vo219.json';
import tlJ from '../timeline219.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 2], ['claude -p', 3, 7], ['Giới hạn', 8, 11], ['Gói SDK', 12, 14], ['Tự làm', 15, 17]] as const;
const A1 = 'bai219/01-claude-p-json-schema.webp';
const JS = [
  "import { query } from '@anthropic-ai/claude-agent-sdk';",
  '',
  'for await (const message of query({',
  "  prompt: 'Liệt kê các hàm trong src/services chưa có test. Không sửa file.',",
  "  options: { allowedTools: ['Read', 'Grep', 'Glob'], maxTurns: 10 },",
  '})) {',
  "  if (message.type === 'result' && message.subtype === 'success') console.log(message.result);",
  '}',
];

export type VideoProps = {mcDebug?: boolean};
export const Bai219Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const T1 = dong([
    [at(3, 'hỏi'), '$ claude -p "Module xử lý đơn hàng làm gì?"', 'cmd'],
    [at(3, 'hoặc'), '$ cat build-error.txt | claude -p "Giải thích ngắn nguyên nhân lỗi build này" > giai-thich.txt', 'cmd'],
  ]);
  const T2 = dong([
    [at(11, 'thử'), '> claude -p "Liệt kê các hàm export trong src/services" --output-format json --allowedTools "Read,Grep,Glob" --max-turns 1', 'cmd'],
    [at(11, 'lệnh'), '"subtype": "error_max_turns",', 'err'],
    [at(11, 'lệnh') + 30, '"is_error": true,', 'err'],
    [at(11, 'lệnh') + 55, '"errors": ["Reached maximum number of turns (1)"],', 'err'],
    [at(11, 'lệnh') + 75, '"terminal_reason": "max_turns",', 'dim'],
    [at(11, 'lệnh') + 95, '"num_turns": 2, "total_cost_usd": 0.31872', 'dim'],
    [at(11, 'claude') - 20, 'Exit code 1', 'err'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 19 · Thực chiến lập trình với Claude Code</Nho><H1 size={52}>Claude Agent SDK: chạy Claude Code bằng mã</H1></div>
            <Hang y={330} gap={20}>
              {([['⌨️', 'claude -p trong script', at(1, 'chạy')], ['🧩', 'JSON đúng cấu trúc', at(1, 'lấy')], ['🛡️', 'Giới hạn quyền, chi phí', at(1, 'có')], ['📦', 'Chương trình đầu tiên với SDK', at(1, 'rồi')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 là gì */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Việc nên chạy khi bạn ngủ" lon="Claude Agent SDK (tên cũ: Claude Code SDK)" />
            <Hang x={120} y={200} gap={14}>
              {([['🔍', 'Rà mỗi pull request'], ['⏰', 'Quét việc quá hạn'], ['📝', 'Ghi chú phát hành sau mỗi lần đẩy']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(2, 'rà') + i * 15} flex><The a={at(2, 'rà') + i * 15} c={ACC[i]} n={e} t={t} size={28} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(2, 'cùng')} x={960} y={390} c={BLU} size={28}>Cùng vòng lặp, công cụ của Claude Code · qua claude -p hoặc gói TypeScript, Python</Vien>
            <TuMoi a={at(2, 'sdk', 2)} tu="SDK" nghia="Bộ thư viện để gọi một dịch vụ từ mã của bạn" x={120} y={480} w={1680} />
          </Scene>

          {/* 3 claude -p */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1" lon="claude -p: chạy một lần rồi thoát" />
            <Term x={120} y={180} w={1680} h={200} title="Cơ bản (lệnh trong bài)" lines={T1} from={at(3, 'hỏi')} size={24} />
            <Vien at={at(3, 'thành')} x={960} y={430} c={TEAL} size={28}>Đọc qua ống, in ra stdout · thành công trả mã thoát 0</Vien>
            <TuMoi a={at(3, 'ống', 1)} tu="Ống ( | )" nghia="Nối đầu ra của lệnh này vào đầu vào của lệnh kia" x={120} y={510} w={1680} />
          </Scene>

          {/* 4 output format */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="--output-format" lon="Ba kiểu kết quả" />
            <Hang x={120} y={190} gap={14}>
              <Hien a={at(4, 'text')} flex><The a={at(4, 'text')} c={TEAL} n="T" t="text" s="Mặc định" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(4, 'json')} flex><The a={at(4, 'json')} c={BLU} n="{ }" t="json" s="result, session_id, num_turns, total_cost_usd" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(4, 'stream')} flex><The a={at(4, 'stream')} c={TIM} n="≋" t="stream-json" s="Từng sự kiện · kèm --verbose" size={30} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(4, 'kết')} x={960} y={410} c={TEAL} size={28}>✓ In câu trả lời rồi tự thoát về dấu nhắc</Vien>
          </Scene>

          {/* 5 json schema */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 2" lon="Kết quả đúng cấu trúc" />
            <Lenh a={at(5, 'thêm')} nhan="Thêm vào lệnh" t='--output-format json --json-schema "$(cat schema.json)"' x={120} y={190} w={1300} size={32} />
            <Vien at={at(5, 'rồi')} x={960} y={380} c={BLU} size={30}>Đọc trường structured_output</Vien>
            <TuMoi a={at(5, 'schema', 1)} tu="Schema" nghia="Bản mô tả JSON cần có những trường nào, kiểu gì" x={120} y={470} w={1680} />
          </Scene>

          {/* 6–7 chạy thật schema */}
          <Scene from={st(6)} to={en(7)}>
            <Anh src={A1} a={st(6) + 4} x={80} y={150} w={1100} h={548} iw={1100}>
              <Hl a={at(6, 'đây')} b={at(6, 'structured')} y={63} h={102} c={BLU} />
              <Hl a={at(6, 'structured')} b={at(6, 'các')} y={190} h={256} c={TEAL} />
              <Hl a={at(6, 'các')} b={at(7, 'trên')} y={472} h={50} c={CAM} />
            </Anh>
            <div style={{position: 'absolute', left: 1240, top: 150}}><Nho size={28} c={TEAL}>Lần chạy thật · tiệm bánh</Nho><H1 size={40}>structured_output</H1></div>
            <Cot x={1240} y={270} w={600} gap={12}>
              {f < st(7) ? <>
                {hang(at(6, 'đây'), BLU, '🔒', 'Read, Grep, Glob · tối đa 8 lượt')}
                {hang(at(6, 'structured'), TEAL, '7', 'Bảy hàm export', 'Mỗi hàm: file, tested')}
                {hang(at(6, 'các'), CAM, '$', 'success · 7 lượt', 'total_cost_usd ≈ 0,32')}
              </> : <>
                {hang(at(7, 'kiểm'), RED, '!', 'Kiểm structured_output có tồn tại', 'Lần chạy lỗi thì không có')}
                {hang(at(7, 'trên'), CAM, '⊞', 'PowerShell 5.1 mất dấu ngoặc kép', 'Dùng Git Bash hoặc PowerShell 7')}
              </>}
            </Cot>
          </Scene>

          {/* 8 cho phép cụ thể */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3 · không ai bấm “cho phép”" lon="Quyết định quyền từ trước" />
            <Vien at={at(8, 'mặc')} x={960} y={250} c={RED} size={30}>Mặc định: thao tác cần xin quyền bị từ chối</Vien>
            <Cot x={120} y={330} w={1680} gap={12}>
              {hang(at(8, 'cho', 1), TEAL, '✓', '--allowedTools "Read,Grep,Glob"')}
              {hang(at(8, 'cho', 1) + 25, TEAL, '✓', '--allowedTools "Bash(npm test)"')}
              {hang(at(8, 'viết'), BLU, '*', 'Bash(git diff *)', 'Mọi lệnh bắt đầu bằng “git diff ”')}
            </Cot>
          </Scene>

          {/* 9 chế độ, ngân sách */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="--permission-mode" lon="Chế độ quyền và giới hạn chi phí" />
            <Hang x={120} y={190} gap={14}>
              <Hien a={at(9, 'chế')} flex><The a={at(9, 'chế')} c={BLU} n="✎" t="acceptEdits" size={30} style={{minHeight: 120}} /></Hien>
              <Hien a={at(9, 'chế') + 30} flex><The a={at(9, 'chế') + 30} c={TEAL} n="🚫" t="dontAsk" s="Từ chối hết thứ chưa cho · hợp CI" size={30} ss={22} style={{minHeight: 120}} /></Hien>
              <Hien a={at(9, 'giới') - 20} flex><The a={at(9, 'giới') - 20} c={TIM} n="A" t="auto" size={30} style={{minHeight: 120}} /></Hien>
            </Hang>
            <Lenh a={at(9, 'giới')} nhan="Giới hạn chi phí" t="--max-turns <số lượt> --max-budget-usd <số đô la>" x={120} y={380} w={1000} size={32} />
            <TuMoi a={at(9, 'ngân')} tu="Ngân sách (--max-budget-usd)" nghia="Số đô la tối đa cho một lần chạy" x={120} y={560} w={1680} />
          </Scene>

          {/* 10 bare */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Trong CI" lon="Dùng --bare" />
            <Hang x={120} y={190} gap={16}>
              <Hien a={at(10, 'không')} flex><The a={at(10, 'không')} c={RED} n="✗" t="Không có --bare" s="Nạp hook, MCP, CLAUDE.md của máy và dự án · hook dự án chạy cả ở thư mục chưa tin" size={30} ss={22} style={{minHeight: 190}} /></Hien>
              <Hien a={at(10, 'bare', 2)} flex><The a={at(10, 'bare', 2)} c={TEAL} n="✓" t="Có --bare" s="Không nạp những thứ đó · chạy giống nhau mọi nơi" size={30} ss={22} style={{minHeight: 190}} /></Hien>
            </Hang>
            <Vien at={at(10, 'cần')} x={960} y={450} c={CAM} size={28}>Cần ANTHROPIC_API_KEY · tự truyền --settings, --mcp-config nếu cần</Vien>
          </Scene>

          {/* 11 chạy thật max-turns */}
          <Scene from={st(11)} to={en(11)}>
            <Term x={120} y={110} w={1680} h={400} title="PowerShell · tiem-banh · lần chạy thật 09/12/2026 (rút gọn)" lines={T2} from={at(11, 'thử')} size={23} />
            <Hang x={120} y={560} gap={14}>
              <Hien a={at(11, 'claude')} flex><The a={at(11, 'claude')} c={TEAL} n="✓" t="Dừng đúng giới hạn" s="Lệnh chạy xong chưa chắc thành công: kiểm is_error, mã thoát" size={28} ss={22} style={{minHeight: 140}} /></Hien>
              <Hien a={at(11, 'muốn')} flex><The a={at(11, 'muốn')} c={BLU} n="↻" t="Tiếp phiên" s="--continue · --resume <session_id>" size={28} ss={22} style={{minHeight: 140}} /></Hien>
            </Hang>
          </Scene>

          {/* 12 gói SDK */}
          <Scene from={st(12)} to={en(12)}>
            <Lenh a={at(12, 'cài')} nhan="Bước 4 · cài gói" t="npm install @anthropic-ai/claude-agent-sdk   ·   pip install claude-agent-sdk" x={120} y={100} w={1680} size={26} />
            <Code x={120} y={290} w={1680} file="kiem-tra-test.mjs" lines={JS} from={at(12, 'trong')} size={24} hl={[[3, 4, at(12, 'trong') + 25], [5, 5, at(12, 'trong') + 60], [7, 7, at(12, 'duyệt')]]} />
          </Scene>

          {/* 13 python, xác thực */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bản Python làm y hệt" lon="Xác thực" />
            <Hang x={120} y={190} gap={14}>
              <Hien a={at(13, 'xác')} flex><The a={at(13, 'xác')} c={BLU} n="🔑" t="ANTHROPIC_API_KEY" s="Hoặc Bedrock, Google Cloud Agent Platform, Microsoft Foundry" size={28} ss={21} style={{minHeight: 160}} /></Hien>
              <Hien a={at(13, 'sdk')} flex><The a={at(13, 'sdk')} c={CAM} n="!" t="Không tự đọc .env" size={28} style={{minHeight: 160}} /></Hien>
              <Hien a={at(13, 'xây')} flex><The a={at(13, 'xây')} c={RED} n="👥" t="Sản phẩm cho người khác" s="Dùng khóa API, không dùng đăng nhập claude.ai" size={28} ss={21} style={{minHeight: 160}} /></Hien>
            </Hang>
          </Scene>

          {/* 14 lặp lại */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Không cần script" lon="Lặp lại tự động" />
            <Hang x={120} y={190} gap={16}>
              <Hien a={at(14, 'lệnh')} flex><The a={at(14, 'lệnh')} c={TEAL} n="↻" t="/loop trong phiên" s="Chạy trên máy, phiên đang mở · dừng khi đóng phiên, tự hết hạn sau 30 ngày" size={30} ss={22} style={{minHeight: 180}} /></Hien>
              <Hien a={at(14, 'tác')} flex><The a={at(14, 'tác')} c={TIM} n="☁" t="Tác vụ theo lịch trên đám mây" s="Chạy trên máy chủ, không cần bật máy · tới khi bạn tắt" size={30} ss={22} style={{minHeight: 180}} /></Hien>
            </Hang>
            <Lenh a={at(14, 'lệnh') + 30} nhan="Ví dụ" t="/loop 10m kiểm tra test của nhánh này, báo nếu đỏ" x={120} y={430} w={1300} size={30} />
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Năm hiểu lầm" lon="Chạy tự động vẫn cần người giữ" />
            <Cot x={120} y={210} w={1680} gap={8}>
              {([['“Chạy tự động thì khỏi đặt giới hạn”', 'Luôn đặt giới hạn lượt và ngân sách', at(15, 'chạy'), 0], ['“Cho Bash không giới hạn”', 'Chỉ cho đúng công cụ việc cần', at(15, 'cho'), 1], ['“Lệnh chạy xong là thành công”', 'Kiểm mã thoát và is_error', at(15, 'lệnh'), 2], ['“CI dùng chung cấu hình máy mình”', 'Dùng --bare', at(15, 'ci'), 3], ['“Kết quả tự động vào thẳng nhánh chính”', 'Vẫn qua pull request và người duyệt', at(15, 'kết'), 4]] as const).map(([t, s, a, k]) => (
                <Hien key={t} a={a}><The a={a} c={RED} n="✗" t={t} s={f >= at(15, 'sai', k) ? s : ''} size={27} ss={22} style={{padding: '10px 18px'}} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Lenh a={at(16, 'mọi')} nhan="Bốn cờ cho mọi script claude -p" t="--strict-mcp-config --model … --max-budget-usd …  (+ --bare trong CI)" x={120} y={190} w={1680} size={30} />
            <Hang x={120} y={380} gap={16}>
              <Hien a={at(16, 'kiểm')} flex><The a={at(16, 'kiểm')} c={BLU} n="✓" t="Kiểm lại structured_output" s="Đủ trường, đúng kiểu" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(16, 'truyền')} flex><The a={at(16, 'truyền')} c={TIM} n="[ ]" t="Tham số dạng mảng" s="Không ghép chuỗi lệnh · nội dung lạ không chèn được lệnh" size={30} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['claude -p với --json-schema', 'Chỉ công cụ đọc · có --max-turns', at(17, 'một')], ['Chương trình nhỏ bằng gói SDK', 'In kết quả khi thành công', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Kế hoạch áp dụng 30/60/90 ngày</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude, Claude Code và Claude Agent SDK là sản phẩm của Anthropic. Ảnh chạy thật lấy từ bài học; lần chạy --max-turns 1 ghi ngày 09/12/2026, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
