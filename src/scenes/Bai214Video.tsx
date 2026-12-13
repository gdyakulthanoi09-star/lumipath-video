// Video Thực chiến lập trình với Claude Code 14 (09/12/2026): "Bộ hook cho dự án thật", theo KICH-BAN-BAI-214.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ảnh phiên thật của bài; mã hook và cấu hình dựng bằng Code.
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
import {Anh, Cot, Giua, Hang, Hien, Hl, Lenh, Tieu, TuMoi} from './KhungUD';
import {Code} from './KhungCC';
import voJ from '../vo214.json';
import tlJ from '../timeline214.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Vì sao', 1, 2], ['Viết hook', 3, 4], ['Cấu hình, thử', 5, 6], ['Thử thật', 7, 10], ['3 hook khác', 11, 13], ['Tự làm', 14, 16]] as const;
const A1 = 'bai214/01-hook-chay-test.webp';
const HOOK = [
  String.raw`// PostToolUse: sau khi Claude sửa file .js trong src/, chạy bộ test. Test đỏ thì báo lại (mã 2).`,
  String.raw`import { readFileSync } from 'node:fs';`,
  String.raw`import { spawnSync } from 'node:child_process';`,
  String.raw`let data;`,
  String.raw`try { data = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }`,
  String.raw`const file = String(data?.tool_input?.file_path ?? '').replaceAll('\\', '/');`,
  String.raw`if (!/\/src\/.+\.js$/.test(file)) process.exit(0);`,
  String.raw`const run = spawnSync(process.execPath, ['--test', '--test-reporter=spec'],`,
  String.raw`  { cwd: process.env.CLAUDE_PROJECT_DIR || data.cwd, encoding: 'utf8', timeout: 60_000 });`,
  String.raw`if (run.status === 0) process.exit(0);`,
  String.raw`const failed = [...new Set((run.stdout ?? '').split('\n')`,
  String.raw`  .filter((l) => l.startsWith('✖') && !l.includes('failing tests')))].slice(0, 5);`,
  String.raw`console.error(${'`'}Test đỏ sau khi sửa ${'$'}{...}:\n${'$'}{failed.join('\n')}`,
  String.raw`Hãy xem lại thay đổi, hoặc cập nhật test nếu yêu cầu đã đổi.${'`'});`,
  String.raw`process.exit(2);`,
];
const CFG = [
  '"PostToolUse": [',
  '  {',
  '    "matcher": "Edit|Write",',
  '    "hooks": [',
  '      { "type": "command",',
  '        "command": "node \\"$CLAUDE_PROJECT_DIR/.claude/hooks/chay-test-sau-khi-sua.js\\"",',
  '        "timeout": 90 }',
  '    ]',
  '  }',
  ']',
];

export type VideoProps = {mcDebug?: boolean};
export const Bai214Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 14 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Bộ hook cho dự án thật</H1></div>
            <Hang y={330} gap={24}>
              {([['🧪', 'Hook chạy test sau khi sửa', at(1, 'dựng')], ['🔁', 'Claude tự thấy test đỏ, tự sửa', at(1, 'claude', 1)], ['➕', 'Ba hook nên biết thêm', at(1, 'kèm')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 30 phút</Vien>
            <Vien at={at(1, 'chuẩn')} x={960} y={640} c={BLU} size={28}>Chuẩn bị: hook chặn .env từ bài trước</Vien>
          </Scene>

          {/* 2 vấn đề */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Sửa một chỗ, vỡ chỗ khác" lon="Claude báo xong, test vẫn đỏ" />
            <TheTo x={160} y={200} w={780} h={320} from={at(2, 'claude')} a={at(2, 'claude')} c={RED} e="✖✖✖" t="Đỏ ba test" s="Bạn chỉ thấy khi tự chạy" size={36} es={60} />
            <TheTo x={980} y={200} w={780} h={320} from={at(2, 'hook')} a={at(2, 'hook')} c={TEAL} e="🔁" t="Hook" s="Đưa kết quả vào ngay vòng làm việc của Claude" size={36} es={70} />
            <TuMoi a={at(2, 'phản', 1)} tu="Phản hồi tự động" nghia="Kết quả kiểm tra máy tự gửi lại, không cần bạn nhắc" x={160} y={580} w={1600} />
          </Scene>

          {/* 3–4 viết hook */}
          <Scene from={st(3)} to={en(4)}>
            <Code x={80} y={100} w={1240} file=".claude/hooks/chay-test-sau-khi-sua.js" lines={HOOK} from={at(3, 'bước')} size={17} hl={[[5, 7, at(3, 'hook', 1)], [8, 10, at(3, 'rồi')], [11, 15, at(3, 'test', 2)]]} />
            <div style={{position: 'absolute', left: 1360, top: 100}}><Nho size={28} c={TEAL}>Bước 1</Nho><H1 size={40}>Hook chạy test</H1></div>
            <Cot x={1360} y={220} w={460} gap={12}>
              {f < st(4) ? <>
                {hang(at(3, 'sự'), BLU, '⚙️', 'PostToolUse', 'Edit|Write')}
                {hang(at(3, 'hook', 1), TIM, '📥', 'Chỉ file .js trong src/')}
                {hang(at(3, 'rồi'), TEAL, '🧪', 'Chạy test ở gốc dự án')}
                {hang(at(3, 'test', 2), RED, '2', 'Đỏ: thoát mã 2', 'Danh sách test đỏ qua stderr')}
              </> : <>
                {hang(at(4, 'phản'), TEAL, '✂️', 'Ngắn, nêu test cụ thể')}
                {hang(at(4, 'hook'), BLU, '5', 'Tối đa 5 dòng test đỏ', 'Kèm gợi ý hướng sửa')}
                {hang(at(4, 'không'), RED, '🚫', 'Không đổ cả log 500 dòng')}
              </>}
            </Cot>
            {f < st(4) && <TuMoi a={at(3, 'stderr', 1)} tu="Stderr" nghia="Kênh chương trình in thông báo lỗi" x={1360} y={700} w={460} />}
          </Scene>

          {/* 5 cấu hình */}
          <Scene from={st(5)} to={en(5)}>
            <Code x={120} y={110} w={1180} file=".claude/settings.json (phần hooks)" lines={CFG} from={at(5, 'bước')} size={22} hl={[[1, 1, at(5, 'bước') + 10], [7, 7, at(5, 'đặt')]]} />
            <div style={{position: 'absolute', left: 1340, top: 110}}><Nho size={28} c={TEAL}>Bước 2</Nho><H1 size={40}>Cấu hình</H1></div>
            <Cot x={1340} y={230} w={480} gap={12}>
              {hang(at(5, 'bước'), BLU, '↔️', 'Cùng cấp PreToolUse cũ')}
              {hang(at(5, 'đừng'), RED, '🚫', 'Đừng thay mục cũ')}
              {hang(at(5, 'đặt'), CAM, '⏱️', 'timeout 90 giây')}
              {hang(at(5, 'kết'), TEAL, '✓', '/hooks hiện cả hai')}
            </Cot>
          </Scene>

          {/* 6 thử độc lập */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 3 · không cần Claude" lon="Thử độc lập" />
            <Lenh a={at(6, 'bước')} t={`echo '{"tool_input":{"file_path":"./src/services/pricing.js"}}' | node .claude/hooks/chay-test-sau-khi-sua.js; echo $?`} x={120} y={190} w={1680} size={22} />
            <Hang x={120} y={340} gap={18}>
              <Hien a={at(6, 'đường')} flex><The a={at(6, 'đường')} c={CAM} n="./" t="Phải có ./ ở đầu" s="Viết src/... thì thoát 0 mà chưa chạy test" size={28} ss={22} style={{minHeight: 160}} /></Hien>
              <Hien a={at(6, 'test', 1)} flex><The a={at(6, 'test', 1)} c={TEAL} n="0" t="Test xanh" size={28} style={{minHeight: 160}} /></Hien>
              <Hien a={at(6, 'tạm')} flex><The a={at(6, 'tạm')} c={RED} n="2" t="Tạm sửa sai giá" s="Rồi hoàn tác" size={28} ss={22} style={{minHeight: 160}} /></Hien>
            </Hang>
          </Scene>

          {/* 7–9 thử thật */}
          <Scene from={st(7)} to={en(9)}>
            <Anh src={A1} a={st(7) + 4} x={120} y={140} w={1100} h={573} iw={1100}>
              <Hl a={at(7, 'phiên')} b={at(7, 'claude')} y={62} h={48} c={BLU} />
              <Hl a={at(7, 'claude')} b={at(8, 'ngay')} y={140} h={50} c={TIM} />
              <Hl a={at(8, 'ngay')} b={at(8, 'claude')} y={190} h={72} c={RED} />
              <Hl a={at(8, 'claude')} b={at(9, 'phiên')} y={266} h={52} c={TEAL} />
              <Hl a={at(9, 'phiên')} b={at(9, 'sau')} y={318} h={48} c={CAM} />
              <Hl a={at(9, 'sau')} y={496} h={52} c={TEAL} />
            </Anh>
            <div style={{position: 'absolute', left: 1280, top: 120}}><Nho size={28} c={TEAL}>Bước 4 · chạy thật</Nho><H1 size={40}>Đổi chính sách</H1></div>
            <Cot x={1280} y={240} w={540} gap={12}>
              {f < st(8) ? <>
                {hang(at(7, 'phiên'), BLU, '💬', 'Miễn phí giao từ 4 sản phẩm', 'Không nhắc tới test')}
                {hang(at(7, 'claude'), TIM, '✏️', 'Sửa pricing.js', 'totalItems >= 5 → >= 4')}
              </> : f < st(9) ? <>
                {hang(at(8, 'ngay'), RED, '✖', 'Hook báo test đỏ', '“miễn phí giao từ 5 sản phẩm”')}
                {hang(at(8, 'claude'), TEAL, '✏️', 'Sửa test theo chính sách mới')}
                {hang(at(8, 'và'), BLU, '🖥️', 'Sửa cả chữ trên trang')}
              </> : <>
                {hang(at(9, 'phiên'), CAM, '⏸', 'npm test của Claude bị chặn', 'Phiên -p chưa cho phép')}
                {hang(at(9, 'nhưng'), TIM, '⚙️', 'Hook vẫn chạy test', 'Không qua hệ thống quyền')}
                {hang(at(9, 'sau'), TEAL, '✓', 'Sau phiên: 21/21 đạt')}
              </>}
            </Cot>
          </Scene>

          {/* 10 ngôn ngữ khác */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Thay lệnh test bằng lệnh kiểm tra của ngôn ngữ" lon="Ngôn ngữ khác" />
            <Hang x={120} y={200} gap={16}>
              {([['TypeScript', 'npx tsc --noEmit'], ['Python', 'mypy'], ['Go', 'go build ./...'], ['Rust', 'cargo check']] as const).map(([t, s], i) => (
                <Hien key={t} a={at(10, 'typescript') + i * 12} flex><The a={at(10, 'typescript') + i * 12} c={ACC[i % ACC.length]} n="⌨️" t={t} s={s} size={30} ss={24} style={{minHeight: 140}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(10, 'dự')} x={960} y={460} c={CAM} size={30}>Dự án lớn: chỉ chạy test liên quan file vừa sửa</Vien>
          </Scene>

          {/* 11 Stop */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Hook nên biết thêm · 1" lon="Stop: không cho dừng khi test đỏ" />
            <Cot x={120} y={190} w={820} gap={12}>
              {hang(at(11, 'khi'), BLU, '🏁', 'Claude định báo xong', 'Hook chạy test')}
              {hang(at(11, 'khi') + 30, RED, '2', 'Đỏ: thoát mã 2', 'Claude làm tiếp')}
            </Cot>
            <Code x={1000} y={190} w={820} file="Phần đầu hook Stop" lines={["const data = JSON.parse(readFileSync(0, 'utf8'));", 'if (data.stop_hook_active) process.exit(0);', '// ... chạy test; đỏ thì process.exit(2)']} from={at(11, 'bắt')} size={20} hl={[[2, 2, at(11, 'bắt')]]} />
            <TuMoi a={at(11, 'lặp', 1)} tu="Lặp vô tận" nghia="Vòng chạy mãi không dừng" x={120} y={520} w={1680} />
          </Scene>

          {/* 12 agent */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Hook nên biết thêm · 2 · còn thử nghiệm" lon={'Hook "type": "agent"'} />
            <Hang x={120} y={200} gap={18}>
              <Hien a={at(12, 'hook')} flex><The a={at(12, 'hook')} c={TIM} n="🤖" t="Việc cần phán đoán" s="Rà soát hàm trùng lặp" size={30} ss={23} style={{minHeight: 150}} /></Hien>
              <Hien a={at(12, 'một')} flex><The a={at(12, 'một')} c={BLU} n="📤" t={'{"ok": false, "reason": "..."}'} s="Agent con trả kết quả" size={28} ss={23} style={{minHeight: 150}} /></Hien>
              <Hien a={at(12, 'nó')} flex><The a={at(12, 'nó')} c={CAM} n="💸" t="Tốn token, vài chục giây" s={'Giới hạn bằng "if": "Edit(src/queries/**)"'} size={28} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 13 Notification */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Hook nên biết thêm · 3" lon="Notification: báo khi Claude cần bạn" />
            <Hang x={120} y={200} gap={18}>
              <Hien a={at(13, 'matcher')} flex><The a={at(13, 'matcher')} c={CAM} n="🔐" t="permission_prompt" s="Chờ cấp quyền" size={30} ss={24} style={{minHeight: 140}} /></Hien>
              <Hien a={at(13, 'matcher') + 20} flex><The a={at(13, 'matcher') + 20} c={BLU} n="⌨️" t="idle_prompt" s="Chờ bạn nhập" size={30} ss={24} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Cot x={120} y={400} w={1680} gap={12}>
              {hang(at(13, 'gửi'), TEAL, '🔔', 'Thông báo hệ điều hành hoặc tin nhắn cho đội')}
              {hang(at(13, 'thêm'), TIM, '⚡', '"async": true', 'Không làm chậm phiên')}
            </Cot>
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(14, 'hook')}><The a={at(14, 'hook')} c={RED} n="✗" t="“Hook chạy test rồi thì khỏi tự chạy lại”" s={f >= at(14, 'sai') ? 'Hook chỉ chạy khi file khớp điều kiện' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(14, 'test', 1)}><The a={at(14, 'test', 1)} c={RED} n="✗" t="“Test đỏ sau khi sửa là Claude làm sai”" s={f >= at(14, 'sai', 2) ? 'Chính sách đổi thì test cũ phải đổi · đọc diff của test' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(14, 'hook', 2)}><The a={at(14, 'hook', 2)} c={RED} n="✗" t="“Hook agent dùng cho mọi kiểm tra”" s={f >= at(14, 'sai', 3) ? 'Tốn token, chậm, còn thử nghiệm' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 15 áp dụng */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Hook chạy lệnh kiểm tra nhanh nhất sau mỗi lần sửa', at(15, 'viết')], ['2', 'Phản hồi ngắn, cụ thể', at(15, 'phản')], ['3', 'Vẫn tự đọc diff', at(15, 'hook', 1)]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Hook chạy test', 'Thử độc lập: ra 0, rồi ra 2', at(16, 'một')], ['Thử thật', 'Miễn phí giao từ 4 sản phẩm · đọc diff test', at(16, 'hai', 2)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(16, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Các sự kiện hook khác, gỡ lỗi và 10 bẫy hay gặp</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(16, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh phiên hook chạy test lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
