// Video Thực chiến lập trình với Claude Code 23 (09/12/2026): "Dự án thực tế: bộ công cụ cho đội (phần một), viết MCP server và đóng gói plugin", theo KICH-BAN-BAI-223.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ảnh 01 của bài; cảnh 11 và 15 là lần chạy thật 09/12/2026 trên bản tải bo-cong-cu-doi.zip.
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
import {Anh, Cot, Giua, Hang, Hien, Hl, Tieu, TuMoi} from './KhungUD';
import {Code, dong, Term} from './KhungCC';
import voJ from '../vo223.json';
import tlJ from '../timeline223.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Plugin, kho', 1, 4], ['MCP server', 5, 11], ['Đóng gói', 12, 15], ['Lỗi, tự làm', 16, 18]] as const;
const A = (n: string) => `bai223/${n}.webp`;
const CAY = [
  'bo-cong-cu-doi/',
  '├── .claude-plugin/',
  '│   └── marketplace.json        danh sách plugin của đội',
  '└── plugins/',
  '    └── crm-tools/',
  '        ├── .claude-plugin/',
  '        │   └── plugin.json     tên, phiên bản, mô tả',
  '        ├── hooks/hooks.json    hai hook của hai bài trước',
  '        ├── scripts/            chan-du-lieu.js, kiem-tra-kieu.js',
  '        ├── .mcp.json           khai báo MCP server crm',
  '        ├── mcp/crm-server.js   MCP server tự viết',
  '        ├── agents/reviewer.md  subagent review',
  '        ├── skills/sua-loi/     quy trình sửa lỗi của đội',
  '        └── package.json        "type": "module"',
];
const HANDLE = [
  'function handle(msg) {',
  '  const { id, method, params } = msg;',
  '  switch (method) {',
  "    case 'initialize':",
  '      return reply(id, {',
  '        protocolVersion: params?.protocolVersion || DEFAULT_PROTOCOL,',
  '        capabilities: { tools: {} },',
  '        serverInfo: SERVER_INFO,',
  '      });',
  "    case 'tools/list':",
  '      return reply(id, { tools: TOOLS });',
  "    case 'tools/call': {",
  '      const fn = Object.hasOwn(HANDLERS, params?.name) ? HANDLERS[params.name] : null;',
  '      if (!fn) return fail(id, -32602, `Công cụ không tồn tại: ${params?.name}`);',
  '      const data = fn(params.arguments || {});',
  "      return reply(id, { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] });",
  '    }',
  '    // ... ping, notifications/initialized, phương thức lạ',
  '  }',
  '}',
];
const HOOKS = [
  '{',
  '  "hooks": {',
  '    "PreToolUse": [',
  '      {',
  '        "matcher": "Read|Edit|Write|Grep|Glob|Bash|PowerShell",',
  '        "hooks": [{ "type": "command", "command": "node \\"${CLAUDE_PLUGIN_ROOT}/scripts/chan-du-lieu.js\\"" }]',
  '      }',
  '    ]',
  '  }',
  '}',
];

export type VideoProps = {mcDebug?: boolean};
export const Bai223Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const ben = (nho: string, lon: string) => <div style={{position: 'absolute', left: 1240, top: 110}}><Nho size={28} c={TEAL}>{nho}</Nho><H1 size={40}>{lon}</H1></div>;
  const T1 = dong([
    [at(11, 'test'), '$ node --test plugins/crm-tools/mcp/crm-server.test.js', 'cmd'],
    [at(11, 'đạt'), '✔ initialize, tools/list, ping, unknown method', 'ok'],
    [at(11, 'đạt') + 8, '✔ tim_khach: masks phone, no email, matches name/company/phone', 'ok'],
    [at(11, 'đạt') + 16, '✔ viec_hom_nay: due today and overdue only, with contact name', 'ok'],
    [at(11, 'đạt') + 24, '✔ refuses to read files under data/that', 'ok'],
    [at(11, 'đạt') + 32, 'ℹ tests 4 · pass 4 · fail 0', 'dim'],
    [at(11, 'gửi'), '$ (vài dòng JSON-RPC, dữ liệu giả) | node plugins/crm-tools/mcp/crm-server.js', 'cmd'],
    [at(11, 'tìm'), '← tim_khach {"q":"Hà"}: "ten": "Nguyễn Thu Hà", "congTy": "Tiệm bánh Hà", "soDienThoai": "0900***101"', 'ok'],
    [at(11, 'việc'), '← viec_hom_nay: "tenKhach": "Nguyễn Thu Hà", "hanChot": "2026-12-01", "quaHan": true', 'ok'],
    [at(11, 'phương'), '← xoa_khach: "error": {"code": -32601, "message": "Method not found: xoa_khach"}', 'err'],
  ]);
  const T2 = dong([
    [at(15, 'chạy'), '$ claude plugin validate plugins/crm-tools', 'cmd'],
    [at(15, 'mục'), '  ❯ README.md: README missing (README_MISSING)', 'dim'],
    [at(15, 'mục') + 8, '  ❯ LICENSE: License missing (LICENSE_MISSING)', 'dim'],
    [at(15, 'mục') + 16, '  ❯ .claude-plugin/plugin.json icon: No icon (ICON_MISSING)', 'dim'],
    [at(15, 'mục') + 24, 'These plugin directory checks do not change the result below.', 'dim'],
    [at(15, 'kết'), '✔ Validation passed', 'ok'],
    [at(15, 'kết') + 20, '$ claude plugin validate .', 'cmd'],
    [at(15, 'kết') + 45, 'Validating marketplace manifest: …\\bo-cong-cu-doi\\.claude-plugin\\marketplace.json', 'dim'],
    [at(15, 'kết') + 55, '✔ Validation passed', 'ok'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 23 · Dự án thực tế</Nho><H1 size={48}>Bộ công cụ cho đội (phần một): MCP server và plugin</H1></div>
            <Hang y={330} gap={20}>
              {([['🔌', 'MCP server chỉ đọc', at(1, 'viết')], ['🪝', 'Hook · subagent · skill', at(1, 'gói')], ['📦', 'Plugin crm-tools', at(1, 'plugin')], ['✔', 'claude plugin validate', at(1, 'kiểm')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'khoảng')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 1 giờ</Vien>
          </Scene>

          {/* 2 vấn đề, plugin là gì */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Sau hai bài Mini CRM" lon="Hai hook tốt, đồng nghiệp cũng muốn dùng" />
            <Hang x={120} y={210} gap={16}>
              <Hien a={at(2, 'chép')} flex><The a={at(2, 'chép')} c={RED} n="⎘" t="Chép thư mục qua lại" s="Mỗi nơi một bản, sửa chỗ này quên chỗ kia" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              <Hien a={at(2, 'plugin')} flex><The a={at(2, 'plugin')} c={TEAL} n="📦" t="Plugin" s="Cài bằng lệnh, cập nhật một chỗ" size={30} ss={22} style={{minHeight: 140}} /></Hien>
            </Hang>
            <TuMoi a={at(2, 'plugin', 1)} tu="Plugin" nghia="Một thư mục gói sẵn hook, subagent, skill và MCP server, cài bằng lệnh, cập nhật một chỗ" x={120} y={420} w={1680} />
          </Scene>

          {/* 3–4 kho */}
          <Scene from={st(3)} to={en(4)}>
            <Tieu a={st(3) + 4} nho="Bước 1" lon="Một kho riêng, đồng thời là marketplace" />
            {f < st(4) ? <>
              <Hang x={120} y={210} gap={16}>
                <Hien a={at(3, 'kho', 1)} flex><The a={at(3, 'kho', 1)} c={BLU} n="🗂" t="Kho riêng bo-cong-cu-doi" s="Nằm ngoài Mini CRM · nhiều dự án cùng cài" size={30} ss={22} style={{minHeight: 140}} /></Hien>
                <Hien a={at(3, 'marketplace')} flex><The a={at(3, 'marketplace')} c={TIM} n="🛒" t="Marketplace của đội" s="lumipath-doi" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              </Hang>
              <TuMoi a={at(3, 'marketplace', 1)} tu="Marketplace (chợ plugin)" nghia="Danh sách plugin để người khác thêm vào máy rồi chọn cài" x={120} y={420} w={1680} />
            </> : <>
              <Code x={120} y={200} w={1200} file="Cấu trúc kho bo-cong-cu-doi" lines={CAY} from={st(4)} size={21}
                hl={[[6, 7, at(4, 'plugin', 1)], [8, 8, at(4, 'hooks')], [9, 9, at(4, 'scripts')], [10, 11, at(4, 'file')], [12, 12, at(4, 'reviewer')], [13, 13, at(4, 'skill')], [14, 14, at(4, 'package')]]} />
              <Cot x={1360} y={260} w={480} gap={12}>
                {hang(at(4, 'chỉ'), CAM, '!', 'Chỉ plugin.json trong .claude-plugin/')}
                {hang(at(4, 'mọi'), TEAL, '⌂', 'Thư mục khác ở gốc plugin')}
              </Cot>
            </>}
          </Scene>

          {/* 5–6 mục tiêu MCP, nghĩ trước */}
          <Scene from={st(5)} to={en(6)}>
            <Tieu a={st(5) + 4} nho="Bước 2" lon="Viết MCP server chỉ đọc" />
            {f < st(6) ? <>
              <Hang x={120} y={210} gap={16}>
                <Hien a={at(5, 'mục')} flex><The a={at(5, 'mục')} c={BLU} n="?" t="“Hôm nay có việc gì với khách nào?”" s="Trả lời từ dữ liệu ứng dụng" size={30} ss={22} style={{minHeight: 140}} /></Hien>
                <Hien a={at(5, 'không')} flex><The a={at(5, 'không')} c={RED} n="✗" t="Không đọc thẳng file dữ liệu" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              </Hang>
              <TuMoi a={at(5, 'mcp', 1)} tu="MCP server" nghia="Chương trình nhỏ cung cấp thêm công cụ để Claude gọi" x={120} y={420} w={1680} />
            </> : <>
              <Cot x={120} y={210} w={1680} gap={10}>
                {hang(at(6, 'mọi'), CAM, '→', 'Mọi thứ công cụ trả về đi vào ngữ cảnh của Claude')}
                {hang(at(6, 'vì'), TEAL, '✂', 'Chỉ trả trường cần thiết')}
                {hang(at(6, 'che'), BLU, '***', 'Che số điện thoại · không trả email')}
              </Cot>
              <TuMoi a={at(6, 'ngữ', 1)} tu="Ngữ cảnh" nghia="Toàn bộ chữ Claude đang nhìn thấy trong phiên làm việc" x={120} y={500} w={1680} />
            </>}
          </Scene>

          {/* 7 prompt */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Prompt" lon="Hai công cụ chỉ đọc" />
            <Hang x={120} y={210} gap={16}>
              <Hien a={at(7, 'tìm')} flex><The a={at(7, 'tìm')} c={BLU} n="🔎" t="tim_khach(q)" s="Tối đa 10 khách · số đã che dạng 0900***101" size={30} ss={22} style={{minHeight: 130}} /></Hien>
              <Hien a={at(7, 'việc')} flex><The a={at(7, 'việc')} c={TEAL} n="🗓️" t="viec_hom_nay()" s="Đến hạn hoặc quá hạn · giờ Việt Nam (UTC+7)" size={30} ss={22} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Cot x={120} y={375} w={1680} gap={10}>
              {hang(at(7, 'không'), RED, '✗', 'Không thư viện ngoài · không đọc data/that')}
              {hang(at(7, 'in'), CAM, '⇥', 'stdout chỉ có thông điệp JSON-RPC · log ra stderr')}
              {hang(at(7, 'phải'), TIM, '✓', 'Có test bằng node:test')}
            </Cot>
            <TuMoi a={at(7, 'stdout', 1)} tu="stdout" nghia="Luồng chữ chương trình in ra; Claude Code đọc luồng này để nhận thông điệp" x={120} y={640} w={1680} />
          </Scene>

          {/* 8 vì sao viết tay */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Câu hỏi" lon="Vì sao không dùng thư viện MCP chính thức?" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(8, 'khi'), CAM, '📦', 'Cài từ marketplace: chép thư mục plugin', 'Không chạy npm install')}
              {hang(at(8, 'mcp', 1), BLU, '⇄', 'MCP qua stdio: các dòng JSON qua lại', 'Server nhỏ viết tay được')}
              {hang(at(8, 'server', 1), TEAL, 'SDK', 'Server lớn, dùng rộng: dùng SDK chính thức')}
            </Cot>
          </Scene>

          {/* 9–10 mã cốt lõi */}
          <Scene from={st(9)} to={en(10)}>
            <Code x={80} y={100} w={1150} file="plugins/crm-tools/mcp/crm-server.js (trích)" lines={HANDLE} from={st(9)} size={19}
              hl={[[4, 9, at(9, 'initialize')], [10, 11, at(9, 'tools')], [12, 17, at(9, 'tools', 1)], [6, 6, at(10, 'server', 1), 'rgba(155,108,255,0.3)']]} />
            {ben(f < st(10) ? 'Lần chạy mẫu' : 'Khi đọc lại', f < st(10) ? 'Hàm handle' : 'Để ý ba chỗ')}
            <Cot x={1290} y={230} w={560} gap={12}>
              {f < st(10) ? <>
                {hang(at(9, 'claude'), TEAL, '180', '180 dòng · 4 test')}
                {hang(at(9, 'phần'), BLU, '⇄', 'Nhận thông điệp, trả lời theo tên phương thức')}
              </> : <>
                {hang(at(10, 'mỗi'), TEAL, '👁', 'readOnlyHint: true', 'Công cụ chỉ đọc')}
                {hang(at(10, 'server'), RED, '2×', 'Kiểm data/that hai lần', 'Cả sau khi giải symlink')}
                {hang(at(10, 'server', 1), TIM, 'v', 'Nhận luôn phiên bản giao thức', 'Server nội bộ: chấp nhận được')}
              </>}
            </Cot>
            {f >= st(10) && <TuMoi a={at(10, 'symlink', 1)} tu="Symlink" nghia="Lối tắt trỏ tới một file hay thư mục khác" x={1290} y={600} w={560} />}
          </Scene>

          {/* 11 chạy thật server */}
          <Scene from={st(11)} to={en(11)}>
            <Term x={120} y={110} w={1680} h={500} title="PowerShell · bo-cong-cu-doi (bản tải của bài) · lần chạy thật 09/12/2026, dữ liệu giả (rút gọn)" lines={T1} from={st(11) + 4} size={22} />
            <Vien at={at(11, 'không')} x={960} y={680} c={TEAL} size={30}>Số đã che · không có email</Vien>
          </Scene>

          {/* 12–13 đóng gói */}
          <Scene from={st(12)} to={en(13)}>
            <Tieu a={st(12) + 4} nho="Bước 3" lon="Đóng gói plugin và marketplace" />
            {f < st(13) ? <>
              <Cot x={120} y={210} w={820} gap={10}>
                {hang(at(12, 'plugin'), BLU, '1', 'plugin.json · crm-tools 1.0.0')}
                {hang(at(12, 'hooks'), CAM, '2', 'hooks.json gọi hai script có sẵn')}
                {hang(at(12, 'server'), TIM, '3', '.mcp.json: server crm')}
                {hang(at(12, 'subagent'), TEAL, '4', 'agents/reviewer.md · chỉ đọc')}
              </Cot>
              <Cot x={980} y={210} w={820} gap={10}>
                {hang(at(12, 'skill'), BLU, '5', 'skills/sua-loi/SKILL.md')}
                {hang(at(12, 'marketplace'), TIM, '🛒', 'marketplace.json · lumipath-doi')}
                {hang(at(12, 'xong'), TEAL, '✔', 'claude plugin validate → sửa hết lỗi → commit')}
              </Cot>
            </> : <>
              <Code x={120} y={200} w={1680} file="plugins/crm-tools/hooks/hooks.json (trích)" lines={HOOKS} from={st(13)} size={20} hl={[[6, 6, at(13, 'claude')]]} />
              {f < at(13, 'nó') ? (
                <TuMoi a={at(13, 'là')} tu="${CLAUDE_PLUGIN_ROOT}" nghia="Đường dẫn tới nơi plugin được cài trên máy mỗi người" x={120} y={600} w={1680} />
              ) : (
                <Hang x={120} y={600} gap={16}>
                  <Hien a={at(13, 'nó')} flex><The a={at(13, 'nó')} c={RED} n="✗" t="Trước: $CLAUDE_PROJECT_DIR/.claude/hooks/…" s="Script nằm trong dự án" size={26} ss={21} style={{minHeight: 120}} /></Hien>
                  <Hien a={at(13, 'vì')} flex><The a={at(13, 'vì')} c={TEAL} n="✓" t="Giờ: ${CLAUDE_PLUGIN_ROOT}/scripts/…" s="Script nằm trong plugin" size={26} ss={21} style={{minHeight: 120}} /></Hien>
                </Hang>
              )}
            </>}
          </Scene>

          {/* 14 ảnh xin quyền */}
          <Scene from={st(14)} to={en(14)}>
            <Anh src={A('01-claude-hoi-quyen-mcp-json')} a={st(14) + 4} x={80} y={130} w={1100} h={516} iw={1100}>
              <Hl a={at(14, 'một')} b={at(14, 'claude')} y={208} h={58} c={RED} />
              <Hl a={at(14, 'claude')} b={at(14, 'hai', 1)} y={369} h={58} c={CAM} />
              <Hl a={at(14, 'hai', 1)} y={426} h={58} c={TEAL} />
            </Anh>
            {ben('Lần chạy mẫu', 'Hai điểm đáng học')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(14, 'một'), RED, '🔒', 'Ghi .mcp.json → xin quyền', 'Kể cả ở Accept edits')}
              {hang(at(14, 'claude'), CAM, '✗', 'Không ghi lách qua shell', 'Đọc nội dung rồi mới duyệt')}
              {hang(at(14, 'hai', 1), TEAL, '+', 'Tự thêm package.json', '"type": "module" cho Node cũ')}
              {hang(at(14, 'việc'), BLU, '👁', 'Ngoài yêu cầu nhưng đúng', 'Vẫn đọc trước khi commit')}
            </Cot>
          </Scene>

          {/* 15 validate thật */}
          <Scene from={st(15)} to={en(15)}>
            <Term x={120} y={110} w={1680} h={440} title="PowerShell · bo-cong-cu-doi · lần chạy thật 09/12/2026 (rút gọn)" lines={T2} from={st(15) + 4} size={22} />
            {f < at(15, 'mục') ? (
              <Vien at={at(15, 'lần')} x={960} y={630} c={CAM} size={28}>Lần đầu: thiếu author, mô tả marketplace → thêm vào là hết</Vien>
            ) : (
              <Vien at={at(15, 'mục')} x={960} y={630} c={BLU} size={28}>Directory checks: chỉ cần khi nộp lên danh bạ công khai</Vien>
            )}
          </Scene>

          {/* 16 lỗi hay gặp */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Khi làm" lon="Ba lỗi hay gặp" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(16, 'server'), RED, '1', 'Server bật rồi tắt ngay', 'Có chữ in ra stdout → log ra stderr')}
              {hang(at(16, 'script'), CAM, '2', 'Lỗi cú pháp import trên máy đồng đội', 'Thiếu package.json có "type": "module"')}
              {hang(at(16, 'validate'), BLU, '3', 'Validate: đường dẫn hook không tồn tại', 'Đổi sang ${CLAUDE_PLUGIN_ROOT}/scripts/…')}
            </Cot>
          </Scene>

          {/* 17 áp dụng */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Công cụ MCP trả ít trường nhất', at(17, 'công')], ['2', 'Test server trước khi đóng gói', at(17, 'viết')], ['3', 'Đọc mọi file Claude thêm ngoài yêu cầu', at(17, 'đọc')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 18 đến lượt bạn */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Dựng kho bộ công cụ', 'Theo cấu trúc trong bài', at(18, 'một')], ['Hai câu trước khi thêm MCP', 'Dữ liệu gì vào ngữ cảnh? Trường nào bỏ, che?', at(18, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(18, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={40} c={U.teal}>Bài sau: Bộ công cụ cho đội (phần hai), cài, dùng thử và cập nhật plugin</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh và kết quả lần chạy thật lấy từ bài học và bản tải về của bài, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
