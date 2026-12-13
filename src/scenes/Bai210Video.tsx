// Video Thực chiến lập trình với Claude Code 10 (09/12/2026): "Nối Claude Code với công cụ ngoài qua MCP", theo KICH-BAN-BAI-210.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Sơ đồ MCP của bài; lệnh mcp add, mcp list chạy thật; bước mở trình duyệt dựng bằng thẻ.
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
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Lenh, Tieu, TuMoi} from './KhungUD';
import {Code, dong, Term} from './KhungCC';
import voJ from '../vo210.json';
import tlJ from '../timeline210.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['MCP là gì', 1, 4], ['Thêm server', 5, 7], ['Phạm vi', 8, 9], ['Thử', 10, 13], ['Ngữ cảnh', 14, 14], ['Tự làm', 15, 17]] as const;
const A1 = 'bai210/01-mcp-ket-noi.webp';
const MCPJ = ['{', '  "mcpServers": {', '    "playwright": {', '    "type": "stdio",', '    "command": "npx",', '    "args": ["@playwright/mcp@latest"],', '    "env": {}', '    }', '  }', '}'];
const A2 = 'bai210/02-pw-chup.webp';
const SET = ['{', '  "permissions": {', '    "allow": ["mcp__playwright"]', '  }', '}'];

export type VideoProps = {mcDebug?: boolean};
export const Bai210Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const T1 = dong([
    [at(6, 'lần'), '> claude mcp add --scope project playwright -- npx @playwright/mcp@latest', 'cmd'],
    [at(6, 'claude'), 'Added stdio MCP server playwright with command: npx @playwright/mcp@latest to project config', 'ok'],
    [at(6, 'claude') + 12, 'File modified: D:\\lp-chay-thu\\tiem-banh-208\\.mcp.json', 'dim'],
    [at(6, 'kết'), '> claude mcp list', 'cmd'],
    [at(6, 'kết') + 10, 'Checking MCP server health…', 'dim'],
    [at(7, 'server'), 'playwright: npx @playwright/mcp@latest - ⏸ Pending approval (run `claude` to approve)', 'err'],
  ]);
  const T2 = dong([
    [at(12, 'gọi'), 'mcp__playwright__browser_navigate {"url":"http://localhost:3030"}', 'tool'],
    [at(12, 'chụp'), 'mcp__playwright__browser_take_screenshot {"scale":"css","fullPage":true}', 'tool'],
    [at(12, 'câu'), 'Nút “Thêm vào đơn” rất khó đọc:', 'claude'],
    [at(12, 'chữ'), 'chữ #ffffff trên nền #f3e6cf, tương phản ≈ 1,23:1', 'claude'],
    [at(12, 'trong'), 'WCAG AA cần 4,5:1. Cỡ chữ 16px, cao 42px: ổn.', 'claude'],
    [at(12, 'đề'), 'Sửa public/index.html dòng 16: color:#3b2a1a (≈ 11:1)', 'claude'],
    [at(12, 'chưa'), 'Không sửa file nào.', 'dim'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 10 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Nối Claude Code với công cụ ngoài qua MCP</H1></div>
            <Hang y={330} gap={24}>
              {([['🔌', 'Nối với trình duyệt', at(1, 'nối')], ['🌐', 'Claude tự mở trang, chụp ảnh', at(1, 'tự')], ['💬', 'Nhận xét giao diện', at(1, 'nhận')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 20 phút</Vien>
            <Vien at={at(1, 'chuẩn')} x={960} y={640} c={BLU} size={28}>Chuẩn bị: dự án mẫu Tiệm bánh</Vien>
          </Scene>

          {/* 2–3 MCP, server */}
          <Scene from={st(2)} to={en(3)}>
            <Anh src={A1} a={st(2) + 4} x={1180} y={110} w={640} h={600} iw={640}>
              <Hl a={at(3, 'tên')} y={196} h={34} c={CAM} />
              <Hl a={at(3, 'như')} b={at(3, 'tên')} y={300} h={90} c={TEAL} />
              <Hl a={at(3, 'như') + 10} b={at(3, 'tên')} y={398} h={90} c={TEAL} />
              <Hl a={at(3, 'như') + 20} b={at(3, 'tên')} y={497} h={90} c={TEAL} />
            </Anh>
            <div style={{position: 'absolute', left: 120, top: 110}}><Nho size={28} c={TEAL}>Khái niệm · Model Context Protocol</Nho><H1 size={48}>MCP là gì</H1></div>
            <Cot x={120} y={250} w={980} gap={12}>
              {f < st(3) ? <>
                {hang(at(2, 'mcp'), TEAL, '🔗', 'Giao thức mở', 'Để ứng dụng AI nối với công cụ, dữ liệu bên ngoài')}
                {hang(at(2, 'giống'), BLU, '🔌', 'Như cổng USB-C cho AI')}
              </> : <>
                {hang(at(3, 'một'), TIM, '📦', 'MCP server', 'Đóng gói một hệ thống thành công cụ Claude gọi được')}
                {hang(at(3, 'như'), TEAL, '🌐', 'Trình duyệt · cơ sở dữ liệu · Sentry · Linear')}
                {hang(at(3, 'tên'), CAM, '🏷️', 'mcp__tên-server__tên-công-cụ')}
              </>}
            </Cot>
            {f < st(3) && <TuMoi a={at(2, 'giao', 1)} tu="Giao thức" nghia="Bộ quy tắc chung để hai bên nói chuyện với nhau" x={120} y={520} w={980} />}
          </Scene>

          {/* 4 có cần MCP */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Trước tiên" lon="Có cần MCP không?" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {([['Đã có dòng lệnh tốt: git, gh, docker, psql', 'Dùng qua Bash', TEAL, at(4, 'đã')], ['Không có dòng lệnh: trình duyệt, Figma, công cụ nội bộ có API', 'MCP', BLU, at(4, 'không', 1)], ['Dạy Claude quy trình dùng các công cụ trên', 'Skill', TIM, at(4, 'dạy')]] as const).map(([t, q, c, a]) => (
                <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: U.ink}}>{t}</span>
                  <span style={{width: 300, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c}}>→ {q}</span>
                </div></Hien>
              ))}
            </Cot>
            <TuMoi a={at(4, 'api', 1)} tu="API" nghia="Cổng để chương trình này gọi chương trình khác" x={120} y={540} w={1680} />
          </Scene>

          {/* 5 thêm server */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · server chạy trên máy (stdio)" lon="Thêm server" />
            <Lenh a={at(5, 'gõ')} nhan="Phần sau -- là lệnh khởi chạy server" t="claude mcp add playwright -- npx @playwright/mcp@latest" x={120} y={190} w={1680} size={32} />
            <Lenh a={at(5, 'server', 2)} nhan="Server từ xa" t="claude mcp add --transport http ten-server https://dia-chi/mcp" x={120} y={360} w={1680} size={30} />
            <Vien at={at(5, 'hoặc')} x={960} y={600} c={TIM} size={30}>Hoặc cài plugin playwright@claude-plugins-official</Vien>
          </Scene>

          {/* 6–7 chạy thật */}
          <Scene from={st(6)} to={en(7)}>
            <Term x={120} y={110} w={1680} h={360} title="PowerShell · tiem-banh · lần chạy thật 09/12/2026" lines={T1} from={st(6)} size={24} />
            <Code x={120} y={500} w={780} file=".mcp.json" lines={MCPJ} from={at(6, 'claude') + 12} size={21} hl={[[3, 6, at(6, 'claude') + 12]]} />
            <Cot x={960} y={500} w={840} gap={12}>
              {f < st(7) ? <>
                {hang(at(6, 'claude'), TEAL, '✓', 'Đã thêm vào cấu hình project', 'Ghi file .mcp.json')}
                {hang(at(6, 'kết'), BLU, '📋', 'claude mcp list', 'Hiện server vừa thêm')}
              </> : <>
                {hang(at(7, 'server'), CAM, '⏸', 'Chờ duyệt', 'Chạy claude để duyệt')}
                {hang(at(7, 'file'), RED, '🛡️', '.mcp.json đến từ Git', 'Bạn duyệt trước, Claude mới dùng')}
              </>}
            </Cot>
          </Scene>

          {/* 8 phạm vi */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 2 · chọn bằng --scope" lon="Ba phạm vi" />
            <Hang x={120} y={200} gap={18}>
              <Hien a={at(8, 'local')} flex><The a={at(8, 'local')} c={TEAL} n="🏠" t="local (mặc định)" s="Chỉ bạn · dự án này · ~/.claude.json" size={30} ss={23} style={{minHeight: 170}} /></Hien>
              <Hien a={at(8, 'project')} flex><The a={at(8, 'project')} c={CAM} n="👥" t="project" s="Cả đội · .mcp.json · commit" size={30} ss={23} style={{minHeight: 170}} /></Hien>
              <Hien a={at(8, 'user')} flex><The a={at(8, 'user')} c={TIM} n="👤" t="user" s="Chỉ bạn · mọi dự án · ~/.claude.json" size={30} ss={23} style={{minHeight: 170}} /></Hien>
            </Hang>
            <Lenh a={at(8, 'chọn', 1)} t="claude mcp add --scope project playwright -- npx @playwright/mcp@latest" x={120} y={470} w={1680} size={28} />
          </Scene>

          {/* 9 không ghi khóa */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2 · .mcp.json nằm trong Git" lon="Không ghi khóa vào file" />
            <TheTo x={160} y={200} w={780} h={320} from={at(9, 'không')} a={at(9, 'không')} c={RED} e="🔑" t="Khóa bí mật" s="Không ghi thẳng vào .mcp.json" size={36} es={80} />
            <TheTo x={980} y={200} w={780} h={320} from={at(9, 'dùng')} a={at(9, 'dùng')} c={TEAL} e="🧩" t="${TEN_BIEN}" s="Biến môi trường" size={36} es={80} />
            <TuMoi a={at(9, 'biến', 2)} tu="Biến môi trường" nghia="Giá trị cài trên máy, không nằm trong mã" x={160} y={580} w={1600} />
          </Scene>

          {/* 10 kiểm và thử */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3" lon="Kiểm và thử" />
            <Hang x={120} y={190} gap={16}>
              {([['1', 'npm run seed · npm start', at(10, 'chạy')], ['2', '/mcp xem trạng thái', at(10, 'trong')], ['3', 'Gửi yêu cầu', at(10, 'rồi', 1)]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Lenh a={at(10, 'rồi', 1)} t="Mở http://localhost:3030, chụp ảnh trang, cho biết nút Thêm vào đơn có dễ đọc không." x={120} y={400} w={1680} size={28} />
            <Vien at={at(10, 'server', 1)} x={960} y={640} c={BLU} size={28}>Server cần đăng nhập: làm trong /mcp</Vien>
          </Scene>

          {/* 11 quyền */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3 · lần đầu Claude xin quyền gọi công cụ" lon="Cho phép cả server" />
            <Code x={120} y={200} w={820} file=".claude/settings.local.json" lines={SET} from={at(11, 'muốn')} size={28} hl={[[3, 3, at(11, 'muốn') + 10]]} />
            <Cot x={1000} y={200} w={800} gap={12}>
              {hang(at(11, 'muốn'), BLU, '✅', 'mcp__playwright', 'Mọi công cụ của server này')}
              {hang(at(11, 'kết'), TEAL, '📸', 'Kết quả đúng', 'Claude mở trang, chụp ảnh, nhận xét được về nút')}
            </Cot>
          </Scene>

          {/* 12 kết quả chạy thật */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Chạy thật 12/12/2026 · Tiệm bánh" lon="Claude mở trang và chụp ảnh" />
            <Anh src={A2} a={at(12, 'chụp')} x={120} y={190} w={880} h={275} iw={880}>
              <Hl a={at(12, 'câu')} x={115} w={200} y={207} h={41} c={RED} />
              <Hl a={at(12, 'câu') + 8} x={338} w={198} y={207} h={41} c={RED} />
              <Hl a={at(12, 'câu') + 16} x={563} w={202} y={183} h={41} c={RED} />
            </Anh>
            <Term x={120} y={500} w={880} h={290} title="claude -p · Playwright MCP" lines={T2} from={st(12)} size={20} />
            <Cot x={1040} y={190} w={760} gap={12}>
              {hang(at(12, 'chữ'), RED, '⚠️', 'Tương phản ≈ 1,23:1', 'Chữ trắng trên nền kem; chuẩn WCAG AA cần 4,5:1')}
              {hang(at(12, 'đề'), BLU, '🎨', 'Đề xuất: chữ nâu đậm #3b2a1a', 'Khoảng 11:1, dễ đọc')}
              {hang(at(12, 'chưa'), TEAL, '✋', 'Chưa sửa file nào', 'Bạn duyệt rồi mới sửa')}
            </Cot>
            <TuMoi a={at(12, 'tương', 1)} tu="Tương phản" nghia="Độ chênh giữa màu chữ và màu nền" x={1040} y={620} w={760} />
          </Scene>

          {/* 13 server đáng tin */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Cảnh báo" lon="Chỉ dùng server đáng tin" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {hang(at(13, 'mcp'), RED, '⚠️', 'Server chạy với quyền của bạn', 'Chỉ cài từ nguồn chính thức')}
              {hang(at(13, 'server', 2), CAM, '🌐', 'Nội dung từ internet có thể chứa chỉ dẫn độc hại', 'Xem kỹ trước khi cho thao tác có tác động')}
            </Cot>
            <TuMoi a={at(13, 'prompt')} tu="Prompt injection" nghia="Chữ cài sẵn để lừa AI làm theo" x={120} y={460} w={1680} />
          </Scene>

          {/* 13 ngữ cảnh */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 4 · định nghĩa công cụ nạp trì hoãn, vẫn chiếm chỗ" lon="Giữ ngữ cảnh gọn" />
            <Lenh a={at(14, 'gõ')} nhan="Xem dòng MCP tools" t="/context" x={160} y={220} w={700} size={36} />
            <Lenh a={at(14, 'gỡ')} nhan="Gỡ server không dùng" t="claude mcp remove ten-server" x={940} y={220} w={820} size={32} />
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(15, 'việc')}><The a={at(15, 'việc')} c={RED} n="✗" t="“Việc gì cũng nên qua MCP”" s={f >= at(15, 'sai') ? 'Có dòng lệnh tốt thì dùng qua Bash' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'phạm')}><The a={at(15, 'phạm')} c={RED} n="✗" t="“Project an toàn, ghi khóa vào .mcp.json cũng được”" s={f >= at(15, 'sai', 1) ? 'File được commit vào Git · dùng ${TEN_BIEN}' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'server')}><The a={at(15, 'server')} c={RED} n="✗" t="“Server chính thức thì khỏi xem quyền”" s={f >= at(15, 'sai', 2) ? 'Server chạy với quyền của bạn' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 15 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Liệt kê công cụ hay dùng', at(16, 'liệt')], ['2', 'Có dòng lệnh tốt: để Bash', at(16, 'cái')], ['3', 'Không có: MCP local để thử, ổn rồi chuyển project', at(16, 'cái', 1)]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Thêm Playwright MCP', 'Mở Tiệm bánh, chụp ảnh, nhận xét nút', at(17, 'một')], ['Xem và gỡ', '/context dòng MCP tools · mcp remove', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Subagent, chia việc cho trợ lý chuyên biệt</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Playwright là dự án của Microsoft. Lệnh mcp add, mcp list chạy thật ngày 09/12/2026; Claude mở trang qua Playwright MCP chạy thật ngày 12/12/2026.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
