// Video Thực chiến lập trình với Claude Code 16 (09/12/2026): "Claude trên GitHub: pull request và issue", theo KICH-BAN-BAI-216.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Không chạy thật trên GitHub (cần kho, secret, token của chủ dự án): dùng sơ đồ và file workflow của bài.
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
import voJ from '../vo216.json';
import tlJ from '../timeline216.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 4], ['Cài đặt', 5, 7], ['Giới hạn', 8, 9], ['Gọi và duyệt', 10, 13], ['Tự làm', 14, 16]] as const;
const A1 = 'bai216/01-luong-github.webp';
const WF = [
  'on:',
  '  issue_comment:',
  '    types: [created]',
  'jobs:',
  '  claude:',
  "    if: contains(github.event.comment.body, '@claude')",
  '    runs-on: ubuntu-latest',
  '    timeout-minutes: 20',
  '    permissions:',
  '      contents: write',
  '      pull-requests: write',
  '      issues: write',
  '    steps:',
  '      # … checkout, setup-node',
  '      - uses: anthropics/claude-code-action@v1',
  '        with:',
  '          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}',
  `          claude_args: '--max-turns 10 --allowedTools "Bash(npm test)"'`,
];

export type VideoProps = {mcDebug?: boolean};
export const Bai216Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 16 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Claude trên GitHub: pull request và issue</H1></div>
            <Hang y={330} gap={24}>
              {([['🔌', 'Bật Claude cho kho GitHub', at(1, 'bật')], ['💬', 'Gọi Claude trong issue', at(1, 'gọi')], ['🛡️', 'Giới hạn quyền, lượt, chi phí', at(1, 'có')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 vấn đề */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Làm việc qua đêm" lon="23 giờ mở issue, sáng ra có pull request" />
            <Hang x={120} y={220} gap={18}>
              <Hien a={at(2, 'đồng')} flex><The a={at(2, 'đồng')} c={BLU} n="🌙" t="Issue gắn @claude" s="Lúc 23 giờ" size={32} style={{minHeight: 150}} /></Hien>
              <Hien a={at(2, 'sáng')} flex><The a={at(2, 'sáng')} c={TEAL} n="☀️" t="Pull request kèm test" s="Chờ người duyệt" size={32} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(2, 'issue', 1)} tu="Issue" nghia="Phiếu ghi một lỗi hay một việc cần làm trên GitHub" x={120} y={430} w={1680} />
            <TuMoi a={at(2, 'pull', 1)} tu="Pull request (PR)" nghia="Đề nghị gộp phần mã đã sửa vào nhánh chính" x={120} y={590} w={1680} />
          </Scene>

          {/* 3 là gì */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Là gì" lon="Claude Code chạy trong GitHub Actions" />
            <Hang x={120} y={210} gap={16}>
              <Hien a={at(3, 'qua')} flex><The a={at(3, 'qua')} c={TIM} n="⚙️" t="anthropics/claude-code-action@v1" s="Action chạy Claude Code" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(3, 'và')} flex><The a={at(3, 'và')} c={TEAL} n="📄" t="Đọc CLAUDE.md của kho" s="Quy tắc của dự án vẫn áp dụng" size={30} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(3, 'github', 1)} tu="GitHub Actions" nghia="Dịch vụ chạy lệnh tự động trên máy của GitHub mỗi khi có sự kiện, như một bình luận mới" x={120} y={430} w={1680} />
          </Scene>

          {/* 4 sơ đồ luồng */}
          <Scene from={st(4)} to={en(4)}>
            <Anh src={A1} a={st(4) + 4} x={120} y={140} w={760} h={680} iw={760} t={177}>
              <Hl a={at(4, 'một')} b={at(4, 'hai')} y={13} h={112} c={CAM} />
              <Hl a={at(4, 'hai')} b={at(4, 'ba')} y={195} h={112} c={BLU} />
              <Hl a={at(4, 'ba')} b={at(4, 'bốn', 1)} y={377} h={112} c={TIM} />
              <Hl a={at(4, 'bốn', 1)} y={557} h={112} c={TEAL} />
            </Anh>
            <div style={{position: 'absolute', left: 960, top: 150}}><Nho size={28} c={TEAL}>Sơ đồ của bài</Nho><H1 size={44}>Từ issue đến pull request</H1></div>
            <Cot x={960} y={290} w={840} gap={12}>
              {hang(at(4, 'một'), CAM, '1', 'Bình luận @claude', 'Trong issue hoặc pull request')}
              {hang(at(4, 'hai'), BLU, '2', 'GitHub Actions chạy workflow')}
              {hang(at(4, 'ba'), TIM, '3', 'Claude đọc mã, sửa, tạo PR', 'Chỉ chạy lệnh được phép')}
              {hang(at(4, 'bốn', 1), TEAL, '4', 'Người duyệt quyết định merge', 'Đọc diff, chạy test trước')}
            </Cot>
          </Scene>

          {/* 5 cài đặt */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1" lon="Cài đặt" />
            <Lenh a={at(5, 'gõ')} nhan="Trong Claude Code" t="/install-github-app" x={120} y={190} w={700} size={36} />
            <Cot x={900} y={190} w={900} gap={12}>
              {hang(at(5, 'cài', 2), BLU, '1', 'Cài Claude GitHub App vào kho')}
              {hang(at(5, 'tạo'), CAM, '2', 'Tạo secret chứa khóa', 'ANTHROPIC_API_KEY hoặc CLAUDE_CODE_OAUTH_TOKEN')}
              {hang(at(5, 'rồi'), TIM, '3', 'Mở PR chứa file workflow')}
              {hang(at(5, 'bạn'), TEAL, '✓', 'Bạn duyệt và merge để bật')}
            </Cot>
          </Scene>

          {/* 6 chọn khóa */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Chọn loại khóa nào" lon="Token của gói hay khóa API" />
            <Hang x={120} y={200} gap={16}>
              <Hien a={at(6, 'kho')} flex><The a={at(6, 'kho')} c={BLU} n="👤" t="Kho cá nhân" s="CLAUDE_CODE_OAUTH_TOKEN · tạo bằng claude setup-token" size={30} ss={22} style={{minHeight: 160}} /></Hien>
              <Hien a={at(6, 'kho', 1)} flex><The a={at(6, 'kho', 1)} c={TIM} n="👥" t="Kho chung của đội" s="Khóa API từ Claude Console" size={30} ss={22} style={{minHeight: 160}} /></Hien>
            </Hang>
            <Vien at={at(6, 'khóa', 2)} x={960} y={430} c={RED} size={28}>🔒 Khóa trong GitHub Secrets · không ghi vào file · không đưa token cho người khác</Vien>
            <TuMoi a={at(6, 'secret')} tu="Secret" nghia="Ô cất khóa bí mật mà workflow gọi được nhưng không ai đọc lại được" x={120} y={530} w={1680} />
          </Scene>

          {/* 7 kết quả cài */}
          <Scene from={st(7)} to={en(7)}>
            <Giua a={st(7) + 4} size={56}>Kết quả <span style={{color: U.teal}}>đúng</span></Giua>
            <Hang x={120} y={220} gap={16}>
              <Hien a={at(7, 'kết') + 10} flex><The a={at(7, 'kết') + 10} c={TEAL} n="📄" t=".github/workflows/claude.yml" s="Có trong kho" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(7, 'và')} flex><The a={at(7, 'và')} c={BLU} n="🔑" t="Settings → Secrets and variables → Actions" s="Có secret của khóa" size={30} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 8–9 workflow */}
          <Scene from={st(8)} to={en(9)}>
            <Code x={80} y={90} w={1140} file=".github/workflows/claude.yml (rút gọn)" lines={WF} from={st(8) + 4} size={20}
              hl={[[6, 6, at(8, 'workflow', 1)], [8, 8, at(8, 'timeout')], [9, 12, at(8, 'permissions')], [18, 18, at(9, 'dòng')]]} />
            <Cot x={1260} y={110} w={580} gap={12}>
              {f < st(9) ? <>
                {hang(at(8, 'workflow', 1), BLU, '@', 'Chỉ chạy khi có @claude')}
                {hang(at(8, 'timeout'), CAM, '⏱', 'timeout-minutes', 'Giới hạn thời gian')}
                {hang(at(8, 'permissions'), RED, '🔐', 'Quyền tối thiểu', 'Không write-all')}
              </> : <>
                {hang(at(9, 'dòng'), TIM, '10', '--max-turns', 'Giới hạn số lượt')}
                {hang(at(9, 'allowed'), TEAL, '✓', '--allowedTools', 'Chỉ Bash(npm test), không Bash tự do')}
                {hang(at(9, 'chỉ', 1), BLU, '✍', 'Chỉ người có quyền ghi', 'Mới gọi được @claude')}
              </>}
            </Cot>
            <TuMoi a={at(9, 'một')} tu="Lượt" nghia="Một vòng Claude nghĩ rồi dùng công cụ" x={1260} y={560} w={580} />
          </Scene>

          {/* 10 gọi trong issue */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3" lon="Gọi @claude trong issue" />
            <Lenh a={at(10, 'tạo')} nhan="Bình luận trong issue" t="@claude Test mua 7 cái đang đỏ. Tìm nguyên nhân và tạo PR sửa, không sửa test." x={120} y={190} w={1680} size={32} />
            <Vien at={at(10, 'kết')} x={960} y={420} c={TEAL} size={30}>✓ Claude trả lời trong issue và mở pull request</Vien>
          </Scene>

          {/* 11 duyệt */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4" lon="Duyệt trước khi merge" />
            <Hang x={120} y={190} gap={14}>
              {([['Lint, CI', 'Cú pháp, test đỏ', BLU, at(11, 'lint')], ['Claude review', 'Logic, bảo mật, lệch CLAUDE.md', TIM, at(11, 'claude')], ['Người duyệt', 'Kiến trúc, nghiệp vụ · quyết định merge', TEAL, at(11, 'người')]] as const).map(([t, s, c, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={c} n={String(i + 1)} t={t} s={s} size={30} ss={22} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <Lenh a={at(11, 'muốn')} nhan="Sửa tiếp theo góp ý" t="claude --from-pr <số PR>" x={120} y={390} w={800} size={32} />
            <TuMoi a={at(11, 'diff')} tu="Diff" nghia="Phần so sánh dòng nào thêm, dòng nào bớt" x={120} y={590} w={1680} />
          </Scene>

          {/* 12 tự rà PR */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Tùy chọn" lon="Tự rà mỗi pull request" />
            <Lenh a={st(12) + 20} nhan="Plugin chính thức trong claude-code-review.yml" t="/code-review:code-review --comment …" x={120} y={190} w={1680} size={30} />
            <Hang x={120} y={380} gap={14}>
              <Hien a={at(12, 'thêm')} flex><The a={at(12, 'thêm')} c={TEAL} n="💬" t="--comment" s="Đăng nhận xét ngay trên PR" size={28} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(12, 'giữ')} flex><The a={at(12, 'giữ')} c={CAM} n="✓" t="Giữ dòng --allowedTools" s="Công cụ bình luận tại dòng mã mới bật" size={28} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(12, 'kho')} flex><The a={at(12, 'kho')} c={RED} n="⑂" t="Kho công khai" s="PR từ fork không nhận secret" size={28} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 13 chi phí */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Chi phí" lon="Phút chạy GitHub Actions + token" />
            <Hang x={120} y={200} gap={12}>
              {(['Yêu cầu cụ thể', 'CLAUDE.md gọn', '--max-turns', 'Lọc sự kiện', 'concurrency hủy lần chạy cũ'] as const).map((t, i) => (
                <Hien key={t} a={at(13, 'giữ') + i * 12} flex><The a={at(13, 'giữ') + i * 12} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={26} style={{minHeight: 140}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(14, 'claude')}><The a={at(14, 'claude')} c={RED} n="✗" t="“Claude tạo PR rồi thì merge luôn”" s={f >= at(14, 'sai') ? 'Vẫn phải qua người duyệt' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(14, 'cấp')}><The a={at(14, 'cấp')} c={RED} n="✗" t="“Cấp quyền ghi cho workflow cho tiện”" s={f >= at(14, 'sai', 1) ? 'Rà soát chỉ cần đọc và bình luận' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(14, 'đặt')}><The a={at(14, 'đặt')} c={RED} n="✗" t="“Đặt khóa API thẳng vào file workflow”" s={f >= at(14, 'sai', 2) ? 'Khóa luôn để trong GitHub Secrets' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 15 áp dụng */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Dùng kho riêng tư', at(15, 'dùng')], ['2', 'Giới hạn lượt, thời gian, công cụ trong workflow', at(15, 'đặt')], ['3', 'PR của Claude như PR của đồng nghiệp', at(15, 'và')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Cài Claude cho kho riêng tư', 'Thêm giới hạn vào workflow', at(16, 'một')], ['Gọi @claude trong issue nhỏ', 'Tự đọc diff trước khi merge', at(16, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(16, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Code Review tự động</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(16, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude, Claude Code là sản phẩm của Anthropic; GitHub là thương hiệu của GitHub, Inc. Sơ đồ và file workflow lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
