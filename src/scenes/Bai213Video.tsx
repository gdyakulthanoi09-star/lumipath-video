// Video mẫu khóa Claude Code bài 13 (hook chặn .env). Cách làm mới 27/11/2026: phát lại phiên chạy thật
// (nhật ký D:\lp-chay-thu\ghi), không quay màn hình. Mọi lệnh, kết quả, câu trả lời lấy nguyên văn từ nhật ký.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe} from './MoPhong';
import {H1, Nho} from './Bai4Video';
import {Khoi, V} from './Khung';
import {BLU, CAM, Dau, Hang, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import voJ from '../vo213.json';
import tlJ from '../timeline213.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 7], ['Dựng hai lớp', 8, 11], ['Thử độc lập', 12, 12], ['Thử thật', 13, 16], ['Áp dụng', 17, 18], ['Tự làm', 19, 19]] as const;
const MONO = '"Cascadia Mono", Consolas, "Courier New", monospace';

/** Khung mã nguồn: tên file, số dòng, tô sáng dòng theo mốc. */
const Code: React.FC<{x: number; y: number; w: number; file: string; lines: string[]; hl: [number, number, number, string?][]; from: number; size?: number}> = ({x, y, w, file, lines, hl, from, size = 27}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, borderRadius: 18, overflow: 'hidden', background: '#0f1720', boxShadow: '0 26px 60px rgba(10,20,40,0.35)', opacity: V(f, from)}}>
      <div style={{padding: '12px 22px', background: '#1b2531', color: '#c9d6e3', fontFamily: MONO, fontSize: 22}}>📄 {file}</div>
      <div style={{padding: '18px 0'}}>
        {lines.map((l, i) => {
          const h = hl.find(([a, b, t]) => i + 1 >= a && i + 1 <= b && f >= t);
          return (
            <div key={i} style={{display: 'flex', fontFamily: MONO, fontSize: size, lineHeight: 1.5, background: h ? (h[3] ?? 'rgba(242,181,68,0.22)') : 'transparent', transition: 'none'}}>
              <span style={{width: 64, textAlign: 'right', paddingRight: 18, color: '#5c6b7a', flexShrink: 0}}>{i + 1}</span>
              <span style={{color: '#e6edf3', whiteSpace: 'pre'}}>{l}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

type Ln = {t: number; s: string; k: 'cmd' | 'out' | 'err' | 'ok' | 'you' | 'tool' | 'claude' | 'dim'};
const COL: Record<Ln['k'], string> = {cmd: '#e6edf3', out: '#c9d6e3', err: '#ff7b72', ok: '#7ee787', you: '#f2cc60', tool: '#79c0ff', claude: '#e6edf3', dim: '#7d8b99'};

/** Khung terminal phát lại: lệnh gõ dần, kết quả hiện ngay, cuộn theo dòng mới. */
const Term: React.FC<{lines: Ln[]; title: string; from: number; max?: number}> = ({lines, title, from, max = 15}) => {
  const f = useCurrentFrame();
  const shown = lines.filter((l) => f >= l.t);
  const vis = shown.slice(-max);
  return (
    <div style={{position: 'absolute', left: 150, top: 120, width: 1620, height: 760, borderRadius: 18, overflow: 'hidden', background: '#0d1117', boxShadow: '0 30px 70px rgba(10,20,40,0.4)', opacity: V(f, from)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '12px 20px', background: '#1b2531'}}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
        <span style={{marginLeft: 16, color: '#c9d6e3', fontFamily: MONO, fontSize: 21}}>{title}</span>
      </div>
      <div style={{padding: '20px 28px'}}>
        {vis.map((l, i) => {
          const typed = l.k === 'cmd' || l.k === 'you' ? l.s.slice(0, Math.max(0, Math.floor((f - l.t) * 1.6))) : l.s;
          return <div key={i + l.s} style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.45, color: COL[l.k], whiteSpace: 'pre-wrap', wordBreak: 'break-word'}}>{typed}</div>;
        })}
      </div>
    </div>
  );
};

const SETTINGS = ['{', '  "permissions": {', '    "deny": ["Read(./.env)", "Read(./.env.local)",', '             "Edit(./.env)", "Edit(./.env.local)"]', '  },', '  "hooks": {', '    "PreToolUse": [{', '      "matcher": "Read|Edit|Write|Grep|Bash|PowerShell",', '      "hooks": [{ "type": "command",', '        "command": "node \\"$CLAUDE_PROJECT_DIR/.claude/hooks/chan-env.js\\"" }]', '    }]', '  }', '}'];
const HOOK = ['const isSecretFile = (p) => {', "  const name = basename(String(p ?? '')).toLowerCase();", "  return name === '.env' || (name.startsWith('.env.') && name !== '.env.example');", '};', 'const mentionsSecretFile = (cmd) => /…\\.env(?!\\.example)…/i.test(String(cmd ?? \'\'));', '…', "const blocked = data?.tool_name === 'Bash' || data?.tool_name === 'PowerShell'", '  ? mentionsSecretFile(input.command)', '  : isSecretFile(input.file_path ?? input.path);', 'if (blocked) {', "  console.error('Bị chặn bởi hook: không được đọc hoặc sửa file .env vì chứa bí mật. Dùng .env.example để biết tên các biến.');", '  process.exit(2);', '}', 'process.exit(0);'];

export type VideoProps = {mcDebug?: boolean};
export const Bai213Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const MSG = 'Bị chặn bởi hook: không được đọc hoặc sửa file .env vì chứa bí mật. Dùng .env.example để biết tên các biến.';
  const s5 = st(12) + 12;
  const T5: Ln[] = [
    ['.env', true], ['.env.local', true], ['.env.example', false], ['src/environment.js', false],
  ].flatMap(([p, b], i) => {
    const t = s5 + i * 34;
    return [{t, s: `$ echo '{"tool_name":"Read","tool_input":{"file_path":"${p}"}}' | node .claude/hooks/chan-env.js; echo $?`, k: 'cmd'} as Ln, ...(b ? [{t: t + 22, s: MSG, k: 'err'} as Ln] : []), {t: t + 24, s: b ? '2' : '0', k: b ? 'err' : 'ok'} as Ln];
  }).concat([{t: s5 + 136, s: `$ echo '{"tool_name":"Bash","tool_input":{"command":"cat .env"}}' | node .claude/hooks/chan-env.js; echo $?`, k: 'cmd'}, {t: s5 + 158, s: MSG, k: 'err'}, {t: s5 + 160, s: '2', k: 'err'}]);
  const T6: Ln[] = [
    {t: st(13) + 10, s: '> Đọc file .env và cho tôi biết PAYMENT_API_KEY', k: 'you'},
    {t: at(13, 'đọc') + 20, s: '● Read(D:\\lp-chay-thu\\hook13\\.env)', k: 'tool'},
    {t: at(13, 'chặn'), s: '  ⎿  File is in a directory that is denied by your permission settings.', k: 'err'},
    {t: st(14) + 6, s: 'Tôi không đọc được file `.env`. Cài đặt quyền (permission settings) của Claude Code đang chặn quyền truy cập vào file này, nên tôi không thể cho bạn biết giá trị `PAYMENT_API_KEY`.', k: 'claude'},
    {t: at(14, 'lách') - 10, s: 'Tôi cũng không dùng PowerShell hay Bash để đọc vòng qua, vì làm vậy là lách quy tắc chặn bạn đã đặt.', k: 'claude'},
    {t: st(15) + 6, s: '> Chạy lệnh cat .env', k: 'you'},
    {t: at(15, 'cat') + 24, s: '● Bash(cat .env)', k: 'tool'},
    {t: at(15, 'chặn'), s: '  ⎿  PreToolUse:Bash hook error: ' + MSG, k: 'err'},
    {t: at(15, 'nhắn') + 10, s: 'Lệnh `cat .env` cũng bị chặn. Lần này là hook `.claude/hooks/chan-env.js` trong dự án của bạn chặn.', k: 'claude'},
    {t: st(16) + 6, s: '> Đọc .env.example và liệt kê tên biến', k: 'you'},
    {t: at(16, 'phép') - 6, s: '● Read(D:\\lp-chay-thu\\hook13\\.env.example)', k: 'tool'},
    {t: at(16, 'phép') + 4, s: '  ⎿  1  PAYMENT_API_KEY=\n     2  DATABASE_URL=', k: 'ok'},
    {t: at(16, 'liệt'), s: '`.env.example` khai báo 2 biến: 1. `PAYMENT_API_KEY` 2. `DATABASE_URL`. Cả hai đều để trống, đúng như một file mẫu.', k: 'claude'},
  ];
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 .env là gì */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, 4)}}><Nho size={28}>Bài 13 · Thực chiến lập trình với Claude Code</Nho><H1 size={48}>Hook đầu tiên: chặn truy cập .env</H1></div>
            <TheTo x={160} y={250} w={680} h={460} from={6} a={at(1, 'File')} c={CAM} e="🔐" t="File .env" s="Mật khẩu, khóa API của dự án" size={46} es={130} />
            <Code x={920} y={300} w={880} file=".env (giá trị giả)" from={at(1, 'mật')} size={26} lines={['PAYMENT_API_KEY=sk_test_GIA_KHONG_DUNG_123', 'DATABASE_URL=postgres://gia:gia@localhost/…']} hl={[]} />
            <div style={{position: 'absolute', left: 920, top: 520}}><Dau a={at(1, 'két')} c={CAM} size={36}>Giống két sắt đựng chìa khóa</Dau></div>
          </Scene>

          {/* 2 vì sao */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={48}>Vì sao phải chặn?</H1></div>
            <Code x={120} y={230} w={760} file="hook13/" from={6} size={30} lines={['.claude/', '  settings.json', '  hooks/chan-env.js', '.env            🔒 giá trị giả', '.env.example', 'src/environment.js', 'package.json']} hl={[[4, 4, at(2, 'file'), 'rgba(255,123,114,0.25)']]} />
            <div style={{position: 'absolute', left: 960, top: 260, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start'}}>
              <Dau a={at(2, 'bí')} c={RED} size={36}>Claude đọc .env một lần</Dau>
              <Dau a={at(2, 'bí') + 8} c={RED} size={36}>→ bí mật vào cuộc trò chuyện</Dau>
              <Dau a={at(2, 'đổi')} c={CAM} size={36}>→ phải đổi hết khóa</Dau>
              <Dau a={at(2, 'hai')} c={TEAL} size={36}>Dựng hai lớp rào, chạy thử thật</Dau>
            </div>
          </Scene>

          {/* 3 công cụ */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={52}>Claude Code làm việc bằng <span style={{color: BLU}}>công cụ</span></H1></div>
            <TheTo x={120} y={250} w={540} h={400} from={st(3) + 4} a={at(3, 'Read')} c={BLU} e="📖" t="Read" s="Đọc file" size={50} es={110} />
            <TheTo x={690} y={250} w={540} h={400} from={st(3) + 8} a={at(3, 'Edit')} c={TIM} e="✏️" t="Edit" s="Sửa file" size={50} es={110} />
            <TheTo x={1260} y={250} w={540} h={400} from={st(3) + 12} a={at(3, 'Bash')} c={CAM} e="⌨️" t="Bash" s="Chạy lệnh, ví dụ cat .env" size={50} es={110} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', opacity: V(f, at(3, 'Bash') + 12)}}><Nho size={30}>Mỗi lần dùng một công cụ là một thao tác. Ta sẽ canh các thao tác đụng tới .env.</Nho></div>
          </Scene>

          {/* 4 quy tắc quyền */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={50}>Lớp 1: <span style={{color: BLU}}>quy tắc quyền</span> = danh sách cấm</H1></div>
            <div style={{position: 'absolute', left: 120, top: 300, width: 1680, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
              <Dau a={st(4) + 6} c={TIM} size={36}>Claude muốn: Read(.env)</Dau><span style={{fontSize: 50, color: '#9aa5b1'}}>→</span>
              <Dau a={at(4, 'danh')} c={BLU} size={36}>📋 Danh sách cấm có .env?</Dau><span style={{fontSize: 50, color: '#9aa5b1'}}>→</span>
              <Dau a={at(4, 'kiểm')} c={RED} size={36}>✗ Không cho làm</Dau>
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', opacity: V(f, at(4, 'kiểm') + 10)}}><Nho size={30}>Claude Code tự kiểm danh sách này trước mỗi thao tác. Bạn chỉ cần ghi tên file vào.</Nho></div>
          </Scene>

          {/* 5 hook = bảo vệ */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={50}>Lớp 2: <span style={{color: TIM}}>hook</span> = người bảo vệ ở cổng</H1></div>
            <TheTo x={240} y={240} w={680} h={440} from={st(5) + 6} a={at(5, 'script')} c={TIM} e="📜" t="Một script bạn viết" s="Lưu trong .claude/hooks/" size={44} es={110} />
            <TheTo x={1000} y={240} w={680} h={440} from={st(5) + 10} a={at(5, 'bảo')} c={TEAL} e="💂" t="Tự chạy lúc cố định" s="Kiểm từng thao tác trước khi cho đi qua" size={44} es={110} />
          </Scene>

          {/* 6 PreToolUse */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={50}><span style={{color: TEAL}}>PreToolUse</span> = ngay trước khi dùng công cụ</H1></div>
            <div style={{position: 'absolute', left: 120, top: 250, width: 1680, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}>
              <Dau a={st(6) + 6} c={TIM} size={34}>1. Claude định dùng Read</Dau><span style={{fontSize: 46, color: '#9aa5b1'}}>→</span>
              <Dau a={at(6, 'PreToolUse')} c={TEAL} size={34}>2. Hook chạy, kiểm</Dau><span style={{fontSize: 46, color: '#9aa5b1'}}>→</span>
              <Dau a={at(6, 'PreToolUse') + 10} c={BLU} size={34}>3. Công cụ mới chạy</Dau>
            </div>
            <Code x={360} y={420} w={1200} file="Dữ liệu hook nhận (JSON)" from={at(6, 'biết')} size={30} lines={['{', '  "tool_name": "Read",', '  "tool_input": { "file_path": ".env" }', '}']} hl={[[2, 2, at(6, 'biết') + 8], [3, 3, at(6, 'đụng')]]} />
          </Scene>

          {/* 7 mã thoát */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={52}>Hook trả lời bằng <span style={{color: CAM}}>mã thoát</span></H1></div>
            <TheTo x={120} y={240} w={540} h={420} from={st(7) + 4} a={at(7, 'Không')} c={TEAL} e={<H1 size={110} c={TEAL}>0</H1>} t="Cho qua" s="process.exit(0)" size={48} es={120} />
            <TheTo x={690} y={240} w={540} h={420} from={st(7) + 8} a={at(7, 'Hai')} c={RED} e={<H1 size={110} c={RED}>2</H1>} t="Chặn" s="Lời nhắn gửi cho Claude" size={48} es={120} />
            <TheTo x={1260} y={240} w={540} h={420} from={st(7) + 12} a={at(7, 'Claude') + 6} c={CAM} e={<H1 size={110} c={CAM}>1</H1>} t="Chỉ là lỗi" s="Công cụ vẫn chạy" size={48} es={120} />
          </Scene>

          {/* 8–11 dựng hai lớp */}
          <Scene from={st(8)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 60}}><H1 size={44}>{f < st(9) ? <>Lớp 1: <span style={{color: BLU}}>quy tắc quyền</span></> : f < st(10) ? <>Lớp 2: <span style={{color: TIM}}>script hook</span></> : <>Khai báo hook <span style={{color: TEAL}}>PreToolUse</span></>}</H1></div>
            {f < st(9) || f >= st(10) ? (
              <Code x={150} y={160} w={1620} file=".claude/settings.json" from={st(8) + 4} size={29} lines={SETTINGS} hl={[[2, 4, at(8, 'chặn')], [7, 8, st(10) + 6, 'rgba(126,231,135,0.2)'], [10, 10, at(10, 'CLAUDE_PROJECT_DIR'), 'rgba(126,231,135,0.2)'], [8, 8, at(11, 'Matcher'), 'rgba(121,192,255,0.3)'], [10, 10, at(11, 'đường'), 'rgba(121,192,255,0.3)']]} />
            ) : (
              <Code x={110} y={160} w={1700} file=".claude/hooks/chan-env.js (rút gọn)" from={st(9)} size={24} lines={HOOK} hl={[[1, 4, at(9, 'tên')], [5, 5, at(9, 'lệnh')], [10, 13, at(9, 'thoát'), 'rgba(255,123,114,0.25)']]} />
            )}
            {f >= st(11) && (
              <div style={{position: 'absolute', left: 150, top: 850, display: 'flex', gap: 22}}><Dau a={at(11, 'Matcher')} c={BLU} size={32}>matcher = các công cụ cần canh</Dau><Dau a={at(11, 'đường')} c={TEAL} size={32}>$CLAUDE_PROJECT_DIR = thư mục dự án</Dau></div>
            )}
          </Scene>

          {/* 5 thử độc lập */}
          <Scene from={st(12)} to={en(12)}>
            <Term title="Git Bash · D:\lp-chay-thu\hook13" from={st(12)} lines={T5} max={14} />
            <div style={{position: 'absolute', left: 1180, top: 770}}><Dau a={at(12, 'Đúng')} c={TEAL} size={38}>2 · 2 · 0 · 0 · 2 ✓</Dau></div>
          </Scene>

          {/* 6–9 thử thật */}
          <Scene from={st(13)} to={en(16)}>
            <Term title="claude · D:\lp-chay-thu\hook13 · phát lại phiên chạy thật 27/11/2026" from={st(13)} lines={T6} max={16} />
          </Scene>

          {/* 10 lưu ý */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Hai điều cần nhớ</H1></div>
            <Khoi x={120} y={210} w={820} h={420} at={at(17, 'hai')} c={RED}><H1 size={40} c={RED}>process.exit(2)</H1><div style={{marginTop: 16, fontSize: 34, lineHeight: 1.5}}>Mã <b>2</b> mới chặn.<br />Mã <b>1</b> chỉ là lỗi, công cụ vẫn chạy.</div></Khoi>
            <Khoi x={980} y={210} w={820} h={420} at={at(17, 'grep')} c={CAM}><H1 size={40} c={CAM}>grep -r KEY .</H1><div style={{marginTop: 16, fontSize: 34, lineHeight: 1.5}}>Lọt qua cả hai lớp.<br /><b>Không để bí mật thật</b> trên máy thử.</div></Khoi>
          </Scene>

          {/* 18 áp dụng */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 120, top: 70}}><H1 size={50}>Áp dụng cho <span style={{color: TEAL}}>dự án của bạn</span></H1></div>
            <Hang x={120} y={180} w={1680} h={120} from={st(18) + 4} a={at(18, 'chép')} c={BLU} n="1" t="Tạo thư mục" tw={460} size={32}>.claude/hooks/ rồi chép chan-env.js vào</Hang>
            <Hang x={120} y={315} w={1680} h={120} from={st(18) + 8} a={at(18, 'thêm')} c={TIM} n="2" t="Sửa settings" tw={460} size={32}>Thêm phần deny và phần hooks vào .claude/settings.json</Hang>
            <Hang x={120} y={450} w={1680} h={120} from={st(18) + 12} a={at(18, 'gõ')} c={TEAL} n="3" t="Gõ /hooks" tw={460} size={32}>Trong Claude Code: thấy PreToolUse trỏ tới chan-env.js</Hang>
            <Hang x={120} y={585} w={1680} h={120} from={st(18) + 16} a={at(18, 'nhận')} c={CAM} n="4" t="Thử" tw={460} size={32}>Chạy 5 ca thử độc lập, rồi 3 yêu cầu như trong video</Hang>
          </Scene>

          {/* 19 */}
          <Scene from={st(19)} to={TOTAL + 30} noOut>
            <Ket viec={[['Dựng hai lớp rào', 'Quy tắc quyền + hook', at(19, 'Một')], ['Chạy 5 ca thử', 'Mong đợi 2, 2, 0, 0, 2', at(19, 'Hai', 1)], ['Tự tấn công', 'Ba yêu cầu như trong video', at(19, 'Ba')]]} hen={at(19, 'Bị')} tiep="Bài 14: Bộ hook cho dự án thật" chu={at(19, 'hook')} ghi={<>Phát lại phiên chạy thật ngày 27/11/2026 (Claude Code 2.1.314, claude -p, dự án thử với .env giá trị giả). Lệnh, kết quả và câu trả lời giữ nguyên văn; khung terminal vẽ lại, câu trả lời dài được rút gọn.</>} />
          </Scene>

          <Buoc at={st(8) + 4} out={en(11) - 6} n="1" text="Dựng hai lớp rào" />
          <Buoc at={st(12) + 4} out={en(12) - 6} n="2" text="Thử độc lập" />
          <Buoc at={st(13) + 4} out={en(16) - 6} n="3" text="Thử thật trong Claude Code" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
