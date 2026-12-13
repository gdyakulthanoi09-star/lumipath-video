// Video Thực chiến lập trình với Claude Code 25 (09/12/2026): "Dự án thực tế: tự động viết ghi chú phát hành bằng claude -p", theo KICH-BAN-BAI-225.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ba ảnh lần chạy thật của bài; mã trích nguyên văn từ bài.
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
import {Code} from './KhungCC';
import voJ from '../vo225.json';
import tlJ from '../timeline225.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Đề bài', 1, 3], ['Viết script', 4, 7], ['Hai lỗi', 8, 11], ['Đọc lại', 12, 14], ['GitHub Actions', 15, 21], ['Tự làm', 22, 23]] as const;
const A = (n: string) => `bai225/${n}.webp`;
const TAG = ['git tag v1.0.0 <mã commit cuối bài phần một>', 'git tag v1.1.0'];
const GOI = [
  "const dauRa = chay('claude', [",
  "  '-p',",
  "  '--output-format', 'json',",
  "  '--json-schema', JSON.stringify(SCHEMA),",
  "  '--max-turns', '5',",
  "  '--tools', 'Read,Grep,Glob',",
  "  '--allowedTools', 'Read,Grep,Glob',",
  '], prompt);   // prompt (kèm git log) đi qua stdin',
];
const CI = [
  'name: CI',
  '',
  'on:',
  '  pull_request:',
  '  push:',
  '    branches: [main]',
  '',
  'permissions:',
  '  contents: read',
  '',
  'jobs:',
  '  kiem-tra:',
  '    runs-on: ubuntu-latest',
  '    steps:',
  '      - uses: actions/checkout@v4',
  '      - uses: actions/setup-node@v4',
  '        with:',
  '          node-version: 22',
  '          cache: npm',
  '      - run: npm ci',
  '      - run: npm test',
  '      - run: npm run typecheck',
];
const KHOA = [
  '- name: Kiểm tra khóa ANTHROPIC_API_KEY',
  '  id: khoa',
  '  env:',
  '    ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}',
  '  run: |',
  '    if [ -z "$ANTHROPIC_API_KEY" ]; then',
  '      echo "has_key=false" >> "$GITHUB_OUTPUT"',
  '      echo "::warning title=Thiếu ANTHROPIC_API_KEY::Bỏ qua bước tạo ghi chú bằng Claude."',
  '    else',
  '      echo "has_key=true" >> "$GITHUB_OUTPUT"',
  '    fi',
];
const PHAT = [
  '- name: Tạo ghi chú và GitHub Release',
  "  if: steps.khoa.outputs.has_key == 'true'",
  '  env:',
  '    ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}',
  '    GH_TOKEN: ${{ github.token }}',
  '    TAG: ${{ github.ref_name }}',
  '  run: |',
  '    set -euo pipefail',
  "    if ! PREV=$(git describe --tags --abbrev=0 --match 'v*' \"$TAG^\" 2>/dev/null); then",
  '      PREV=$(git rev-list --max-parents=0 "$TAG" | tail -n 1)',
  '    fi',
  '    npm run --silent ghi-chu -- "$PREV" "$TAG" > ghi-chu.md',
  '    gh release create "$TAG" --verify-tag --title "$TAG" --notes-file ghi-chu.md',
];

export type VideoProps = {mcDebug?: boolean};
export const Bai225Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const ben = (nho: string, lon: string) => <div style={{position: 'absolute', left: 1240, top: 110}}><Nho size={28} c={TEAL}>{nho}</Nho><H1 size={40}>{lon}</H1></div>;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 25 · Dự án thực tế</Nho><H1 size={48}>Tự động viết ghi chú phát hành bằng claude -p</H1></div>
            <Hang y={330} gap={20}>
              {([['🤖', 'Script gọi claude -p', at(1, 'nhờ')], ['📝', 'Ghi chú giữa hai phiên bản', at(1, 'tự')], ['🔧', 'Sửa hai lỗi hay gặp', at(1, 'sửa')], ['⚙', 'Đưa lên GitHub Actions', at(1, 'đưa')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'khoảng')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 90 phút</Vien>
          </Scene>

          {/* 2 vấn đề */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Mỗi lần phát hành" lon="Việc lặp lại, có khuôn, dễ bị bỏ qua" />
            <Hang x={120} y={215} gap={16}>
              <Hien a={at(2, 'mỗi')} flex><The a={at(2, 'mỗi')} c={CAM} n="📚" t="Đọc hàng chục commit" s="Viết lại cho người dùng hiểu" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              <Hien a={at(2, 'đúng')} flex><The a={at(2, 'đúng')} c={TEAL} n="🤖" t="Giao cho claude -p" s="Chạy trong script" size={30} ss={22} style={{minHeight: 140}} /></Hien>
            </Hang>
            <TuMoi a={at(2, 'ghi')} tu="Ghi chú phát hành" nghia="Đoạn chữ báo cho người dùng phiên bản mới có gì thay đổi" x={120} y={420} w={1680} />
          </Scene>

          {/* 3 đề bài */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Đề bài" lon="Ghi chú cho Mini CRM v1.1.0" />
            <Code x={120} y={190} w={1100} file="Gắn tag phiên bản" lines={TAG} from={at(3, 'gắn')} size={24} />
            <Lenh a={at(3, 'mục')} t="npm run ghi-chu -- v1.0.0 v1.1.0" x={120} y={360} w={1100} size={28} nhan="Mục tiêu: cho nhân viên văn phòng" />
            <Hang x={120} y={480} gap={12}>
              {(['Tóm tắt', 'Tính năng mới', 'Sửa lỗi', 'Lưu ý kỹ thuật'] as const).map((t, i) => (
                <Hien key={t} a={at(3, 'gồm') + i * 8} flex><The a={at(3, 'gồm') + i * 8} c={ACC[i]} n={String(i + 1)} t={t} size={26} style={{padding: '12px 18px'}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(3, 'tag', 1)} tu="Tag" nghia="Nhãn gắn vào một commit để đánh dấu phiên bản" x={120} y={610} w={1680} />
          </Scene>

          {/* 4–6 bước 1 */}
          <Scene from={st(4)} to={en(6)}>
            <Tieu a={st(4) + 4} nho="Bước 1" lon="Nhờ Claude viết script" />
            {f < st(5) ? <>
              <Cot x={120} y={210} w={1680} gap={10}>
                {hang(at(4, 'một', 1), BLU, '1', '.github/workflows/ci.yml', 'Test và kiểm tra kiểu cho mỗi pull request')}
                {hang(at(4, 'một', 2), TEAL, '2', 'scripts/ghi-chu-phat-hanh.js', 'Script npm "ghi-chu"')}
                {hang(at(4, 'một', 3), TIM, '3', '.github/workflows/release.yml', 'Khi đẩy tag v*')}
              </Cot>
              <Vien at={at(4, 'dặn')} x={960} y={545} c={RED} size={28}>Chưa push, chưa chạy workflow</Vien>
              <TuMoi a={at(4, 'workflow', 3)} tu="Workflow" nghia="File mô tả các bước GitHub Actions tự chạy khi có một sự kiện, như có pull request" x={120} y={610} w={1680} />
            </> : f < st(6) ? <>
              <Cot x={120} y={210} w={1680} gap={10}>
                {hang(at(5, 'script'), BLU, '⎇', 'git log giữa hai tag')}
                {hang(at(5, 'gọi'), TEAL, '🤖', 'claude -p --output-format json --json-schema', '--max-turns 5 · chỉ Read, Grep, Glob')}
                {hang(at(5, 'rồi'), TIM, 'Md', 'Ghép thành Markdown → stdout')}
                {hang(at(5, 'lỗi'), RED, '1', 'Lỗi → báo ra stderr, thoát mã 1')}
              </Cot>
              <TuMoi a={at(5, 'json', 1)} tu="JSON schema" nghia="Khuôn quy định câu trả lời phải có những trường nào, kiểu gì" x={120} y={590} w={1680} />
            </> : <>
              <Hang x={120} y={230} gap={16}>
                <Hien a={at(6, 'tự')} flex><The a={at(6, 'tự')} c={CAM} n="⚠" t="Claude tự nêu rủi ro chưa kiểm chứng" s="Gọi claude trực tiếp, không qua shell → trên Windows có thể cần claude.exe" size={30} ss={23} style={{minHeight: 170}} /></Hien>
              </Hang>
              <Vien at={at(6, 'ghi')} x={960} y={480} c={TIM} size={30}>Ghi nhớ câu này</Vien>
            </>}
          </Scene>

          {/* 7 lệnh gọi dạng mảng */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Trích script, bản đầu" lon="Lệnh gọi claude, tham số dạng mảng" />
            <Code x={120} y={190} w={1100} file="scripts/ghi-chu-phat-hanh.js (trích)" lines={GOI} from={st(7) + 8} size={23} hl={[[2, 7, at(7, 'tham')], [8, 8, at(7, 'prompt')]]} />
            <Cot x={1270} y={200} w={570} gap={12}>
              {hang(at(7, 'tham'), BLU, '[ ]', 'Tham số dạng mảng', 'Ký tự lạ không bị shell hiểu sai')}
              {hang(at(7, 'prompt'), TIM, '⇢', 'Prompt + git log qua stdin')}
              {hang(at(7, 'script'), TEAL, '✓', 'Tự kiểm 4 trường của structured_output', 'Không tin hẳn vào schema')}
            </Cot>
            <TuMoi a={at(7, 'stdin', 1)} tu="stdin" nghia="Luồng chữ đưa vào chương trình, ngược chiều với stdout" x={120} y={610} w={1680} />
          </Scene>

          {/* 8–10 hai lỗi */}
          <Scene from={st(8)} to={en(10)}>
            <Anh src={A('01-loi-windows-va-ngu-canh')} a={st(8) + 4} x={80} y={130} w={1100} h={544} iw={1100}>
              <Hl a={at(8, 'lỗi', 1)} b={st(9)} y={75} h={115} c={RED} />
              <Hl a={st(9)} b={st(10)} y={209} h={171} c={CAM} />
              <Hl a={st(10)} y={398} h={115} c={RED} />
            </Anh>
            {f < st(9) ? ben('Bước 2 · lần chạy thật', 'Lỗi 1: không thấy claude') : f < st(10) ? ben('Claude tìm nguyên nhân', 'File trung gian .cmd') : ben('Lỗi 2', 'Prompt is too long')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {f < st(9) ? <>
                {hang(at(8, 'lỗi', 1), RED, '✗', 'Không tìm thấy lệnh "claude"')}
                {hang(at(8, 'dù'), TEAL, '✓', 'claude --version vẫn chạy', '2.1.314 (Claude Code)')}
                {hang(at(8, 'đưa'), BLU, '→', 'Đưa đúng thông báo lỗi', 'Windows lẫn Linux · không ghép chuỗi lệnh')}
              </> : f < st(10) ? <>
                {hang(at(9, 'trên'), CAM, '.cmd', 'claude là file trung gian claude.cmd')}
                {hang(at(9, 'và'), RED, '✗', 'spawnSync không chạy .cmd nếu không qua shell')}
                {hang(at(9, 'claude', 3), TEAL, '✓', 'Đọc file .cmd → chạy thẳng claude.exe')}
                {hang(at(9, 'chính'), TIM, '!', 'Phụ thuộc dạng file npm sinh ra', 'Chắc hơn: Git Bash hoặc WSL')}
              </> : <>
                {hang(at(10, 'nhận'), RED, '✗', '"Prompt is too long"', '113.615 token · 0,91 USD')}
                {hang(at(10, 'lịch'), CAM, '?', 'Commit chỉ vài chục dòng')}
                {hang(at(10, 'vì'), BLU, '⇣', 'Không --bare: nạp như phiên thường', 'Hàng chục MCP, plugin, cài đặt')}
              </>}
            </Cot>
            {f >= st(10) && <TuMoi a={at(10, 'token', 1)} tu="Token" nghia="Đơn vị đo lượng chữ model đọc và viết" x={1240} y={590} w={600} />}
          </Scene>

          {/* 11 bốn cờ */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Sửa bằng bốn cờ" lon="Nên có trong mọi script gọi claude -p" />
            <Cot x={120} y={210} w={1680} gap={10}>
              {hang(at(11, 'strict'), BLU, '1', '--strict-mcp-config', 'Không truyền gì thì không nạp MCP nào')}
              {hang(at(11, 'model'), TIM, '2', '--model sonnet', 'Chọn model rõ ràng')}
              {hang(at(11, 'max'), CAM, '3', '--max-budget-usd 0.5', 'Dừng khi chạm ngân sách')}
              {hang(at(11, 'bare'), TEAL, '4', '--bare (chỉ trong CI)', 'Bỏ qua hook, plugin, CLAUDE.md của máy · cần ANTHROPIC_API_KEY')}
            </Cot>
            {f < at(11, 'ci', 1) ? (
              <Vien at={at(11, 'kết')} x={960} y={680} c={TEAL} size={30}>✓ Thoát mã 0, in ghi chú Markdown</Vien>
            ) : (
              <TuMoi a={at(11, 'ci', 1)} tu="CI" nghia="Việc tự chạy kiểm tra trên máy chủ mỗi khi có mã mới" x={120} y={645} w={1680} />
            )}
          </Scene>

          {/* 12–14 đọc lại */}
          <Scene from={st(12)} to={en(14)}>
            <Anh src={A('02-ghi-chu-v1-1-0')} a={st(12) + 4} x={80} y={150} w={1100} h={505} iw={1100}>
              <Hl a={at(12, 'bản')} b={st(13)} y={132} h={341} c={TEAL} />
              <Hl a={at(13, 'một')} b={at(13, 'hai')} y={415} h={29} c={RED} />
              <Hl a={at(13, 'hai')} b={at(13, 'ba')} y={415} h={29} c={CAM} />
              <Hl a={at(13, 'ba')} b={st(14)} y={386} h={29} c={BLU} />
            </Anh>
            {ben('Bước 3', f < st(14) ? 'Đọc lại trước khi phát hành' : 'Quy tắc của bài')}
            <Cot x={1240} y={270} w={600} gap={12}>
              {f < st(13) ? <>
                {hang(at(12, 'bản'), TEAL, '✓', 'Đúng khuôn, tiếng Việt', 'Phần cho người dùng không nhắc tên hàm')}
                {hang(at(12, 'nhưng'), CAM, '3', 'Ba chỗ cần biên tập')}
              </> : f < st(14) ? <>
                {hang(at(13, 'một'), RED, '1', 'Lỗi chính tả', '“chế” phải là “che”')}
                {hang(at(13, 'hai'), CAM, '2', 'Chi tiết thừa', 'Hai lần đổi tên hàm; chỉ cần tên cuối')}
                {hang(at(13, 'ba'), BLU, '3', 'Thiếu việc cần làm', 'Cần Node.js 22.18 trở lên')}
              </> : <>
                {hang(at(14, 'ghi'), TIM, '✎', 'Ghi chú AI viết là bản nháp', 'Đọc, sửa rồi mới dán')}
                {hang(at(14, 'muốn'), TEAL, '✓', 'Viết commit rõ ràng hơn ngay từ đầu')}
              </>}
            </Cot>
          </Scene>

          {/* 15 lưu ý */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 4" lon="Đưa lên GitHub Actions" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(15, 'lưu'), RED, '!', 'Hai workflow chưa chạy trên máy chủ GitHub', 'Lệnh đẩy bị từ chối vì thiếu quyền workflow')}
              {hang(at(15, 'lumipath'), TEAL, '✓', 'Lumipath chạy lại từng lệnh shell trên máy')}
            </Cot>
          </Scene>

          {/* 16 ci.yml */}
          <Scene from={st(16)} to={en(16)}>
            <Code x={80} y={100} w={900} file=".github/workflows/ci.yml" lines={CI} from={st(16) + 4} size={19} hl={[[3, 6, at(16, 'pull')], [21, 22, at(16, 'test')]]} />
            {ben('Workflow kiểm tra', 'ci.yml')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(16, 'test'), BLU, '✓', 'npm test · typecheck')}
              {hang(at(16, 'pull'), TIM, '⇄', 'Mỗi pull request, mỗi lần đẩy lên main')}
              {hang(at(16, 'không'), TEAL, '🔓', 'Không gọi Claude, không cần khóa')}
            </Cot>
          </Scene>

          {/* 17 release.yml */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Workflow phát hành · khi đẩy tag v*" lon="release.yml (trích)" />
            {f < at(17, 'có') ? <>
              <Code x={120} y={190} w={1680} file=".github/workflows/release.yml (trích): kiểm tra khóa" lines={KHOA} from={st(17) + 8} size={20} hl={[[6, 8, at(17, 'thiếu')]]} />
              <Vien at={at(17, 'không')} x={960} y={640} c={CAM} size={28}>Thiếu khóa: in cảnh báo, bỏ qua, workflow không đỏ</Vien>
            </> : <>
              <Code x={120} y={190} w={1680} file=".github/workflows/release.yml (trích): tạo ghi chú và Release" lines={PHAT} from={at(17, 'có')} size={20}
                hl={[[9, 11, at(17, 'tìm')], [12, 12, at(17, 'viết')], [13, 13, at(17, 'tạo')], [6, 6, at(17, 'tên'), 'rgba(155,108,255,0.3)']]} />
              <Vien at={at(17, 'tên')} x={960} y={700} c={TIM} size={28}>TAG qua biến môi trường: tên tag lạ không chèn được lệnh vào shell</Vien>
            </>}
          </Scene>

          {/* 18 thêm khóa */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Trước khi chạy thật" lon="Thêm khóa API vào GitHub" />
            <Cot x={120} y={210} w={1680} gap={10}>
              {hang(at(18, 'tạo'), CAM, '1', 'Tạo khóa ở Claude Console', 'Đặt hạn mức chi tiêu trước')}
              {hang(at(18, 'trên'), BLU, '2', 'Settings → Secrets and variables → Actions', 'New repository secret: ANTHROPIC_API_KEY')}
              {hang(at(18, 'không'), RED, '✗', 'Không dán khóa vào workflow, không dán vào chat')}
            </Cot>
            <TuMoi a={at(18, 'secret', 1)} tu="Secret" nghia="Giá trị bí mật cất trong kho GitHub, để workflow dùng mà không ghi vào file" x={120} y={540} w={1680} />
          </Scene>

          {/* 19–20 chạy lại trên máy */}
          <Scene from={st(19)} to={en(20)}>
            <Anh src={A('03-chay-lai-buoc-workflow')} a={st(19) + 4} x={80} y={130} w={1100} h={516} iw={1100}>
              <Hl a={at(19, 'ci')} b={at(19, 'release')} y={103} h={115} c={TEAL} />
              <Hl a={at(19, 'release')} b={at(19, 'tìm')} y={236} h={115} c={CAM} />
              <Hl a={at(19, 'tìm')} b={st(20)} y={369} h={115} c={BLU} />
            </Anh>
            {ben(f < st(20) ? 'Lần chạy của bài' : 'Giới hạn', f < st(20) ? 'Chạy lại trên máy' : 'Chưa phải GitHub thật')}
            <Cot x={1240} y={270} w={600} gap={12}>
              {f < st(20) ? <>
                {hang(at(19, 'ci'), TEAL, '36', 'CI: 36 test · typecheck exit 0')}
                {hang(at(19, 'release'), CAM, '⚠', 'Thiếu khóa: has_key=false', 'Workflow vẫn xanh')}
                {hang(at(19, 'tìm'), BLU, '✓', 'Tag liền trước đúng', 'gh release create chỉ in ra')}
              </> : <>
                {hang(at(20, 'cách'), RED, '!', 'Không kiểm được on:, uses:, quyền token', 'Lần đẩy đầu: xem tab Actions')}
                {hang(at(20, 'mỗi'), CAM, '$', 'Mỗi tag là một lần gọi Claude', 'Tối đa 0,5 USD')}
              </>}
            </Cot>
          </Scene>

          {/* 21 lỗi hay gặp */}
          <Scene from={st(21)} to={en(21)}>
            <Tieu a={st(21) + 4} nho="Khi làm" lon="Hai lỗi nữa hay gặp" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(21, 'đẩy'), RED, '1', 'Đẩy bị từ chối: thiếu quyền workflow', 'Chủ tài khoản: gh auth refresh -h github.com -s workflow')}
              {hang(at(21, 'bare'), CAM, '2', '--bare báo chưa đăng nhập', 'Chỉ dùng --bare khi có ANTHROPIC_API_KEY')}
            </Cot>
          </Scene>

          {/* 22 áp dụng */}
          <Scene from={st(22)} to={en(22)}>
            <Giua a={st(22) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Bốn cờ giới hạn trong mọi script claude -p', at(22, 'mọi')], ['2', 'Bước gọi Claude trong CI tự bỏ qua khi thiếu khóa', at(22, 'bước')], ['3', 'Commit rõ ràng thì ghi chú rõ ràng', at(22, 'và')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 23 đến lượt bạn */}
          <Scene from={st(23)} to={en(23)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Script ghi chú cho dự án của bạn', 'Bốn cờ giới hạn · đọc, sửa bản nháp', at(23, 'một')], ['Chạy thử bước workflow', 'Chép ra Git Bash trước khi đẩy', at(23, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(23, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={40} c={U.teal}>Bài sau: Từ issue đến pull request (phần một), kế hoạch và test trước</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(23, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh lần chạy thật lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
