// Video Thực chiến lập trình với Claude Code 12 (09/12/2026): "Hooks: biến lời dặn thành quy tắc luôn chạy", theo KICH-BAN-BAI-212.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Sơ đồ hook và dữ liệu stdin thật của bài; lần thử hook ghi log chạy thật.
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
import {Code, dong, MONO, Term} from './KhungCC';
import voJ from '../vo212.json';
import tlJ from '../timeline212.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Hook là gì', 1, 3], ['Chen vào đâu', 4, 5], ['Cấu hình', 6, 8], ['Thiết kế 4 bước', 9, 13], ['Thử', 14, 14], ['Tự làm', 15, 17]] as const;
const A1 = 'bai212/01-hook-chen-vao-dau.webp';
const A2 = 'bai212/02-du-lieu-stdin.webp';
const CFG = [
  '{',
  '  "hooks": {',
  '    "PostToolUse": [',
  '      {',
  '        "matcher": "Edit|Write",',
  '        "hooks": [',
  '          { "type": "command",',
  '            "command": "node \\"$CLAUDE_PROJECT_DIR/.claude/hooks/dinh-dang.js\\"" }',
  '        ]',
  '      }',
  '    ]',
  '  }',
  '}',
];
const LOG = [
  "import { readFileSync, appendFileSync } from 'node:fs';",
  "appendFileSync(new URL('./hook-log.jsonl', import.meta.url),",
  "  readFileSync(0, 'utf8').trim() + '\\n');",
];

export type VideoProps = {mcDebug?: boolean};
export const Bai212Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const T1 = dong([
    [at(14, 'rồi'), `> echo '{"tool_name":"Read","tool_input":{"file_path":".env"}}' | node .claude/hooks/ghi-log.js`, 'cmd'],
    [at(14, 'rồi') + 8, '> echo $?', 'cmd'],
    [at(14, 'lần'), '0', 'ok'],
    [at(14, 'lần') + 10, '> cat .claude/hooks/hook-log.jsonl', 'cmd'],
    [at(14, 'lần') + 18, '{"tool_name":"Read","tool_input":{"file_path":".env"}}', 'out'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 12 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Hooks: biến lời dặn thành quy tắc luôn chạy</H1></div>
            <Hang y={330} gap={24}>
              {([['⚖️', 'Khi nào cần hook', at(1, 'khi')], ['⚙️', 'Cấu hình ở đâu', at(1, 'hook', 1)], ['🧭', 'Thiết kế 4 bước', at(1, 'thiết')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 lời dặn và hook */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="“Phần lớn thời gian” không đủ cho bí mật" lon="Lời dặn và hook" />
            <TheTo x={160} y={200} w={780} h={340} from={at(2, 'claude', 2)} a={at(2, 'claude', 2)} c={CAM} e="📘" t="CLAUDE.md" s="Lời dặn · Claude thường làm theo" size={38} es={80} />
            <TheTo x={980} y={200} w={780} h={340} from={at(2, 'hook')} a={at(2, 'hook')} c={TEAL} e="⚙️" t="Hook" s="Lệnh luôn tự chạy khi sự kiện xảy ra · Claude không được chọn" size={38} es={80} />
            <TuMoi a={at(2, 'env', 1)} tu=".env" nghia="File chứa khóa bí mật của dự án" x={160} y={600} w={1600} />
          </Scene>

          {/* 3 so sánh */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Việc phải đúng mọi lần thì đừng để ở lời dặn" lon="Ba công cụ" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {([['CLAUDE.md', 'Lời dặn · thường được làm theo', 'Quy ước có ngoại lệ', CAM, at(3, 'claude')], ['Quy tắc quyền', 'allow · ask · deny · chắc chắn', 'Cấm đơn giản: Read(./.env)', BLU, at(3, 'quy', 1)], ['Hook', 'Lệnh máy tự chạy · chắc chắn', 'Việc cần logic', TEAL, at(3, 'hook')]] as const).map(([t, q, k, c, a]) => (
                <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{width: 320, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c}}>{t}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: U.ink}}>{q}</span>
                  <span style={{width: 520, fontFamily: FONT, fontSize: 25, fontWeight: 700, color: '#5b6573'}}>Hợp với: {k}</span>
                </div></Hien>
              ))}
            </Cot>
            <Vien at={at(3, 'việc', 1)} x={960} y={560} c={RED} size={30}>Bảo vệ bí mật: dùng cả quy tắc quyền lẫn hook</Vien>
          </Scene>

          {/* 4 sơ đồ */}
          <Scene from={st(4)} to={en(4)}>
            <Anh src={A1} a={st(4) + 4} x={120} y={150} w={600} h={530} iw={600} t={165}>
              <Hl a={at(4, 'claude')} b={at(4, 'pretooluse')} y={8} h={82} c={BLU} />
              <Hl a={at(4, 'pretooluse')} b={at(4, 'công', 1)} y={142} h={82} c={CAM} />
              <Hl a={at(4, 'công', 1)} b={at(4, 'posttooluse')} y={278} h={84} c={TEAL} />
              <Hl a={at(4, 'posttooluse')} y={416} h={104} c={TIM} />
            </Anh>
            <div style={{position: 'absolute', left: 780, top: 110}}><Nho size={28} c={TEAL}>Một lần dùng công cụ</Nho><H1 size={44}>Hook chen vào đâu</H1></div>
            <Cot x={780} y={240} w={1020} gap={12}>
              {hang(at(4, 'claude'), BLU, '1', 'Claude muốn dùng công cụ', 'Edit(src/services/pricing.js)')}
              {hang(at(4, 'pretooluse'), CAM, '2', 'PreToolUse: chạy trước', 'Thoát mã 2 → chặn, lý do gửi cho Claude')}
              {hang(at(4, 'công', 1), TEAL, '3', 'Công cụ chạy')}
              {hang(at(4, 'posttooluse'), TIM, '4', 'PostToolUse: chạy sau', 'Không chặn được · định dạng, chạy test, báo lỗi')}
            </Cot>
          </Scene>

          {/* 5 sự kiện khác */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Ngoài PreToolUse, PostToolUse" lon="Các sự kiện khác" />
            <div style={{position: 'absolute', left: 120, top: 200, width: 1680, display: 'flex', flexWrap: 'wrap', gap: 18}}>
              {['SessionStart', 'UserPromptSubmit', 'Notification', 'Stop', 'PreCompact', 'SessionEnd'].map((t, i) => (
                <div key={t} style={{...card, padding: '16px 28px', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: ACC[i % ACC.length], opacity: V(f, at(5, 'còn') + i * 8)}}>{t}</div>
              ))}
            </div>
            <TuMoi a={at(5, 'sự', 1)} tu="Sự kiện" nghia="Thời điểm cố định trong phiên, như lúc mở phiên hay lúc Claude dừng" x={120} y={460} w={1680} />
          </Scene>

          {/* 6 cấu hình */}
          <Scene from={st(6)} to={en(6)}>
            <Code x={120} y={110} w={1120} file=".claude/settings.json" lines={CFG} from={at(6, 'cấu')} size={21} hl={[[2, 3, at(6, 'cấu') + 15], [5, 5, at(6, 'cấu') + 40], [7, 8, at(6, 'ví')]]} />
            <div style={{position: 'absolute', left: 1290, top: 110}}><Nho size={28} c={TEAL}>Cấu hình</Nho><H1 size={40}>settings.json</H1></div>
            <Cot x={1290} y={230} w={530} gap={12}>
              {hang(at(6, 'cấu'), BLU, '🧱', 'hooks → sự kiện → matcher → lệnh')}
              {hang(at(6, 'ví'), TEAL, '✏️', 'Sau Edit hoặc Write', 'Chạy file định dạng')}
              {hang(at(6, 'biến'), CAM, '📍', '$CLAUDE_PROJECT_DIR', 'Thư mục gốc dự án')}
            </Cot>
          </Scene>

          {/* 7 ba file */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Gõ /hooks xem hook đang hiệu lực" lon="Đặt hook ở đâu" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {([['.claude/settings.json', 'Dự án · commit cho cả đội', TEAL, at(7, 'đặt')], ['.claude/settings.local.json', 'Dự án · chỉ máy bạn', BLU, at(7, 'settings', 1)], ['~/.claude/settings.json', 'Mọi dự án của bạn', TIM, at(7, 'settings', 2)]] as const).map(([t, q, c, a]) => (
                <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{width: 760, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c}}>{t}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: U.ink}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
            <Lenh a={at(7, 'gõ')} t="/hooks" x={760} y={540} w={400} size={36} />
          </Scene>

          {/* 8 cảnh báo */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Cảnh báo" lon="Hook chạy với toàn quyền của bạn" />
            <Cot x={120} y={200} w={1680} gap={12}>
              {hang(at(8, 'cảnh'), RED, '⚠️', 'Không qua hệ thống quyền của Claude')}
              {hang(at(8, 'đọc'), CAM, '🔍', 'Đọc kỹ từng hook trước khi thêm', 'Nhất là hook từ kho mã người khác')}
            </Cot>
          </Scene>

          {/* 9 bước 1–2 */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Thiết kế hook" lon="Bước 1 sự kiện · Bước 2 matcher" />
            <Hang x={120} y={190} gap={18}>
              <Hien a={at(9, 'một')} flex><The a={at(9, 'một')} c={CAM} n="1" t="Sự kiện" s="Chặn trước: PreToolUse · phản ứng sau: PostToolUse" size={30} ss={23} style={{minHeight: 160}} /></Hien>
              <Hien a={at(9, 'hai')} flex><The a={at(9, 'hai')} c={BLU} n="2" t="Matcher" s={'"*" mọi công cụ · "Bash", "Edit|Write" đúng tên · ký tự khác: biểu thức chính quy'} size={30} ss={23} style={{minHeight: 160}} /></Hien>
            </Hang>
            <TuMoi a={at(9, 'matcher', 1)} tu="Matcher" nghia="Mẫu để lọc công cụ nào kích hoạt hook" x={120} y={440} w={1680} />
          </Scene>

          {/* 10 lỗ hổng */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 2" lon="Chỉ bắt Read là lỗ hổng" />
            <TheTo x={160} y={200} w={780} h={320} from={at(10, 'chặn')} a={at(10, 'chặn')} c={TEAL} e="🛑" t={'"Read"'} s="Đã chặn công cụ đọc" size={38} es={80} />
            <TheTo x={980} y={200} w={780} h={320} from={at(10, 'claude')} a={at(10, 'claude')} c={RED} e="🐚" t="Bash: cat .env" s="Vẫn đọc được" size={38} es={80} />
            <Vien at={at(10, 'hãy')} x={960} y={600} c={BLU} size={30}>Liệt kê mọi công cụ chạm được file</Vien>
          </Scene>

          {/* 11 stdin */}
          <Scene from={st(11)} to={en(11)}>
            <Anh src={A2} a={st(11) + 4} x={120} y={150} w={1100} h={467} iw={1100}>
              <Hl a={at(11, 'hook', 1)} y={240} h={28} c={CAM} />
              <Hl a={at(11, 'tool')} y={269} h={28} c={BLU} />
              <Hl a={at(11, 'tool', 1)} y={298} h={72} c={TEAL} />
            </Anh>
            <div style={{position: 'absolute', left: 1280, top: 130}}><Nho size={28} c={TEAL}>Bước 3 · dữ liệu thật</Nho><H1 size={40}>Đọc stdin</H1></div>
            <Cot x={1280} y={250} w={540} gap={12}>
              {hang(at(11, 'hook', 1), CAM, '📣', 'hook_event_name', 'PreToolUse')}
              {hang(at(11, 'tool'), BLU, '🔧', 'tool_name', 'Read')}
              {hang(at(11, 'tool', 1), TEAL, '📄', 'tool_input.file_path', '…\\.env')}
            </Cot>
            <TuMoi a={at(11, 'stdin', 2)} tu="Stdin" nghia="Đường dữ liệu đưa vào chương trình" x={120} y={680} w={1100} />
          </Scene>

          {/* 12 phòng thủ */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 3 · tool_input khác theo công cụ" lon="Viết phòng thủ" />
            <Hang x={120} y={190} gap={18}>
              {([['Read · Edit · Write', 'file_path'], ['Grep', 'pattern, path'], ['Bash', 'command']] as const).map(([t, s], i) => (
                <Hien key={t} a={at(12, 'tool') + i * 10} flex><The a={at(12, 'tool') + i * 10} c={ACC[i]} n="🔧" t={t} s={s} size={30} ss={24} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Lenh a={at(12, 'viết')} nhan="Thiếu trường thì coi là rỗng · bọc try/catch" t="data?.tool_input?.file_path ?? ''" x={120} y={400} w={1100} size={32} />
            <Vien at={at(12, 'hook')} x={960} y={640} c={TEAL} size={30}>Hook hỏng thì không chặn nhầm</Vien>
          </Scene>

          {/* 13 mã thoát */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 4 · trả kết quả" lon="Mã thoát" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {([['0', 'Cho đi tiếp', TEAL, at(13, 'mã')], ['2', 'Chặn · công cụ không chạy · stderr gửi cho Claude', RED, at(13, 'mã', 1)], ['Khác (1)', 'Lỗi không chặn · công cụ vẫn chạy', CAM, at(13, 'mã', 2)]] as const).map(([t, q, c, a]) => (
                <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{width: 220, fontFamily: MONO, fontSize: 36, fontWeight: 800, color: c}}>{t}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: U.ink}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
            <Vien at={at(13, 'chặn', 2)} x={960} y={540} c={RED} size={30}>Chặn bằng mã 1 là lỗi kinh điển</Vien>
            <TuMoi a={at(13, 'mã', 4)} tu="Mã thoát" nghia="Con số chương trình trả về khi kết thúc" x={120} y={630} w={1680} />
          </Scene>

          {/* 14 thử trước */}
          <Scene from={st(14)} to={en(14)}>
            <Code x={120} y={100} w={1680} file=".claude/hooks/ghi-log.js (tạm thời)" lines={LOG} from={at(14, 'hook')} size={24} />
            <Term x={120} y={320} w={1680} h={300} title="Thử hook không cần Claude · lần chạy thật 09/12/2026" lines={T1} from={at(14, 'rồi')} size={24} />
            <Vien at={at(14, 'giữ')} x={960} y={690} c={CAM} size={28}>Giữ hook nhanh: không gọi mạng, không chạy cả bộ test mỗi lần sửa</Vien>
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(15, 'quy')}><The a={at(15, 'quy')} c={RED} n="✗" t="“Quy tắc nào cũng nên làm thành hook”" s={f >= at(15, 'sai') ? 'Quy ước có ngoại lệ thì để ở CLAUDE.md' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'posttooluse')}><The a={at(15, 'posttooluse')} c={RED} n="✗" t="“PostToolUse chặn được thao tác”" s={f >= at(15, 'sai', 1) ? 'Công cụ đã chạy rồi · chặn phải dùng PreToolUse' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Liệt kê lời dặn trong CLAUDE.md', at(16, 'liệt')], ['2', 'Phải đúng mọi lần: quy tắc quyền hoặc hook', at(16, 'cái')], ['3', 'Ghi nhật ký stdin trước', at(16, 'trước')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Hook ghi log', 'Thử với JSON giả · kiểm mã thoát', at(17, 'một')], ['Xếp ba quy tắc', 'CLAUDE.md · quy tắc quyền · hook', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Hook đầu tiên, chặn truy cập .env</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Sơ đồ và dữ liệu stdin lấy từ bài học; lần thử hook ghi log chạy thật ngày 09/12/2026.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
