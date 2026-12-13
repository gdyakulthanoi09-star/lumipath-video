// Video Thực chiến lập trình với Claude Code 15 (09/12/2026): "Các sự kiện hook khác, gỡ lỗi và 10 bẫy hay gặp", theo KICH-BAN-BAI-215.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Hai ảnh chạy thật của bài (thứ tự sự kiện, lỗi heredoc).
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
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Tieu, TuMoi} from './KhungUD';
import {Code, MONO} from './KhungCC';
import voJ from '../vo215.json';
import tlJ from '../timeline215.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Sự kiện khác', 1, 5], ['Thứ tự thật', 6, 8], ['Gỡ lỗi 6 bước', 9, 10], ['10 bẫy', 11, 14], ['Tự làm', 15, 17]] as const;
const A1 = 'bai215/01-thu-tu-su-kien.webp';
const A2 = 'bai215/02-loi-heredoc.webp';
const GHI = [
  "import { readFileSync, appendFileSync } from 'node:fs';",
  "const d = JSON.parse(readFileSync(0, 'utf8'));",
  'const pick = { event: d.hook_event_name, tool: d.tool_name, source: d.source,',
  '  reason: d.reason, stop_hook_active: d.stop_hook_active };',
  "appendFileSync(new URL('./su-kien.jsonl', import.meta.url), JSON.stringify(pick) + '\\n');",
];

export type VideoProps = {mcDebug?: boolean};
export const Bai215Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const sk = (a: number, c: string, t: string, khi: string, dung?: string) => (
    <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 28px', borderLeft: `8px solid ${c}`}}>
      <span style={{width: 520, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: c}}>{t}</span>
      <span style={{width: 440, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: U.ink}}>{khi}</span>
      <span style={{flex: 1, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: '#5b6573'}}>{dung}</span>
    </div></Hien>
  );
  const bay = (a: number, n: string, t: string, s: string, c: string) => <Hien key={n} a={a}><The a={a} c={c} n={n} t={t} s={s} size={26} ss={21} style={{padding: '10px 18px'}} /></Hien>;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 15 · Thực chiến lập trình với Claude Code</Nho><H1 size={52}>Các sự kiện hook khác, gỡ lỗi và 10 bẫy hay gặp</H1></div>
            <Hang y={330} gap={24}>
              {([['📜', 'Ghi thứ tự sự kiện thật', at(1, 'ghi')], ['🔧', 'Gỡ lỗi 6 bước', at(1, 'gỡ')], ['🪤', 'Rà theo 10 bẫy', at(1, 'rà')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 35 phút</Vien>
          </Scene>

          {/* 2 vấn đề */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Gom những chỗ hay hỏng nhất" lon="Máy bạn chạy, máy đồng nghiệp im lặng" />
            <Hang x={120} y={220} gap={18}>
              <Hien a={at(2, 'sang')} flex><The a={at(2, 'sang')} c={RED} n="🔇" t="Im lặng trên máy khác" size={32} style={{minHeight: 150}} /></Hien>
              <Hien a={at(2, 'hoặc')} flex><The a={at(2, 'hoặc')} c={CAM} n="🐢" t="Mọi thao tác chậm hẳn" size={32} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 3–4 sự kiện */}
          <Scene from={st(3)} to={en(4)}>
            <Tieu a={st(3) + 4} nho="Sự kiện · chạy khi · dùng để" lon="Ngoài công cụ" />
            <Cot x={120} y={205} w={1680} gap={10}>
              {f < st(4) ? <>
                {sk(at(3, 'sessionstart'), TEAL, 'SessionStart', 'Mở, tiếp tục, sau /clear, nén', 'In nhánh Git, việc dở')}
                {sk(at(3, 'userpromptsubmit'), BLU, 'UserPromptSubmit', 'Bạn gửi yêu cầu', 'Chặn dữ liệu nhạy cảm')}
                {sk(at(3, 'posttoolusefailure'), RED, 'PostToolUseFailure', 'Công cụ thất bại', 'Báo lỗi gọn')}
                {sk(at(3, 'permissionrequest'), TIM, 'PermissionRequest', 'Cần quyết định quyền', 'Duyệt, từ chối theo quy tắc')}
              </> : <>
                {sk(at(4, 'notification'), CAM, 'Notification', 'Claude chờ bạn', 'Báo cho bạn')}
                {sk(at(4, 'stop'), TEAL, 'Stop / SubagentStop', 'Trả lời xong', 'Kiểm test, báo xong')}
                {sk(at(4, 'precompact'), BLU, 'PreCompact / PostCompact', 'Trước, sau khi nén', 'Lưu bản ghi phiên')}
                {sk(at(4, 'sessionend'), TIM, 'SessionEnd', 'Phiên kết thúc', 'Dọn file tạm')}
              </>}
            </Cot>
          </Scene>

          {/* 5 dữ liệu riêng */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Mỗi sự kiện có dữ liệu riêng" lon="Trường đáng nhớ" />
            <Hang x={120} y={190} gap={14}>
              {([['Stop · Notification', 'Không có tool_name', RED, at(5, 'stop')], ['SessionStart', 'source: startup, resume, clear…', TEAL, at(5, 'sessionstart')], ['Stop', 'stop_hook_active', CAM, at(5, 'stop', 1)], ['SessionEnd', 'reason', TIM, at(5, 'sessionend')]] as const).map(([t, s, c, a]) => (
                <Hien key={t + s} a={a} flex><The a={a} c={c} n="🔑" t={t} s={s} size={26} ss={21} style={{minHeight: 140}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(5, 'với')} x={960} y={420} c={BLU} size={28}>SessionStart, UserPromptSubmit: stdout được thêm vào ngữ cảnh · giữ ngắn, nhanh</Vien>
            <TuMoi a={at(5, 'stdout', 1)} tu="Stdout" nghia="Kênh chương trình in kết quả bình thường" x={120} y={520} w={1680} />
          </Scene>

          {/* 6 hook ghi sự kiện */}
          <Scene from={st(6)} to={en(6)}>
            <Code x={120} y={110} w={1680} file=".claude/hooks/ghi-su-kien.js (tạm thời)" lines={GHI} from={at(6, 'hook')} size={24} hl={[[3, 4, at(6, 'hook') + 20], [5, 5, at(6, 'hook') + 50]]} />
            <Hang x={120} y={400} gap={16}>
              <Hien a={at(6, 'gắn')} flex><The a={at(6, 'gắn')} c={BLU} n="⚙️" t="settings.local.json" s="SessionStart · UserPromptSubmit · PreToolUse · PostToolUse (*) · Stop · SessionEnd" size={28} ss={21} style={{minHeight: 150}} /></Hien>
              <Hien a={at(6, 'mở')} flex><The a={at(6, 'mở')} c={TEAL} n="▶️" t="Phiên mới" s="Đọc hai file, chạy npm test, rồi thoát" size={28} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 7–8 thứ tự thật */}
          <Scene from={st(7)} to={en(8)}>
            <Anh src={A1} a={st(7) + 4} x={120} y={150} w={1000} h={550} iw={1000}>
              <Hl a={at(7, 'mở')} b={at(7, 'sau')} y={70} h={56} c={TEAL} />
              <Hl a={at(7, 'sau')} b={at(7, 'cuối')} y={128} h={250} c={BLU} />
              <Hl a={at(7, 'cuối')} b={at(8, 'để')} y={468} h={56} c={TIM} />
              <Hl a={at(8, 'hai', 1)} b={at(8, 'và')} y={186} h={104} c={CAM} />
              <Hl a={at(8, 'và')} y={410} h={56} c={RED} />
            </Anh>
            <div style={{position: 'absolute', left: 1180, top: 150}}><Nho size={28} c={TEAL}>Bước 1 · phiên thật</Nho><H1 size={40}>Thứ tự sự kiện</H1></div>
            <Cot x={1180} y={270} w={640} gap={12}>
              {f < st(8) ? <>
                {hang(at(7, 'mở'), TEAL, '1', 'SessionStart (startup) → UserPromptSubmit')}
                {hang(at(7, 'sau'), BLU, '2', 'PreToolUse → PostToolUse', 'Grep, Read, Edit')}
                {hang(at(7, 'cuối'), TIM, '3', 'Stop → SessionEnd')}
              </> : <>
                {hang(at(8, 'hai', 1), CAM, '⇉', 'Hai Read song song', 'Hai Pre liền nhau rồi hai Post')}
                {hang(at(8, 'và'), RED, '✗', 'Có Pre, không có Post', 'Lệnh không chạy · bị từ chối quyền')}
              </>}
            </Cot>
          </Scene>

          {/* 9–10 gỡ lỗi */}
          <Scene from={st(9)} to={en(10)}>
            <Tieu a={st(9) + 4} nho="Bước 2" lon="Gỡ lỗi hook: 6 bước" />
            <div style={{position: 'absolute', left: 120, top: 180, width: 820}}>
              <Cot x={0} y={0} w={820} gap={10}>
                {hang(at(9, 'một'), TEAL, '1', 'Ghi nhật ký stdin', 'Đúng tên trường')}
                {hang(at(9, 'hai', 1), BLU, '2', '/hooks', 'Hook nào hiệu lực, từ file nào')}
                {hang(at(9, 'ba'), TIM, '3', 'Ctrl+O', 'Lỗi không chặn: dòng “hook error”')}
              </Cot>
            </div>
            <div style={{position: 'absolute', left: 980, top: 180, width: 820}}>
              <Cot x={0} y={0} w={820} gap={10}>
                {hang(at(10, 'bốn'), CAM, '4', 'claude --debug', '~/.claude/debug/ · "disableAllHooks": true')}
                {hang(at(10, 'năm'), TEAL, '5', 'Thử độc lập', 'JSON lấy từ nhật ký')}
                {hang(at(10, 'sáu'), RED, '6', 'Gỡ hook ghi nhật ký', 'Kẻo file phình to, giữ dữ liệu nhạy cảm')}
              </Cot>
            </div>
          </Scene>

          {/* 11–12 mười bẫy */}
          <Scene from={st(11)} to={en(12)}>
            <Tieu a={st(11) + 4} nho="Bước 3" lon="Rà theo 10 bẫy" />
            <div style={{position: 'absolute', left: 120, top: 170, width: 820}}>
              <Cot x={0} y={0} w={820} gap={8}>
                {bay(at(11, 'một'), '1', 'Đường dẫn tuyệt đối, khoảng trắng', '"$CLAUDE_PROJECT_DIR/..." trong ngoặc kép', BLU)}
                {bay(at(11, 'hai'), '2', 'Windows dùng shell khác', 'Git Bash hoặc PowerShell · viết bằng Node', TEAL)}
                {bay(at(11, 'ba', 1), '3', 'Thoát mã 1', 'Chỉ mã 2 (hoặc deny) mới chặn', RED)}
                {bay(at(11, 'bốn'), '4', 'Hook chậm', 'Lọc sớm, "timeout", "async"', CAM)}
                {bay(at(11, 'năm'), '5', 'Nhiều hook khớp', 'Chạy song song · một hook chặn là chặn', TIM)}
              </Cot>
            </div>
            <div style={{position: 'absolute', left: 980, top: 170, width: 820}}>
              <Cot x={0} y={0} w={820} gap={8}>
                {bay(at(12, 'sáu'), '6', 'Quên đường vòng', 'Chặn Read mà quên cat, PowerShell', BLU)}
                {bay(at(12, 'bảy'), '7', 'Hook Stop lặp mãi', 'stop_hook_active là true thì thoát 0', TEAL)}
                {bay(at(12, 'tám'), '8', 'Hook trong kho mã lạ', 'claude -p chạy không hỏi · đọc .claude/ trước', RED)}
                {bay(at(12, 'chín'), '9', 'Tạo file hook bằng heredoc', 'Tạo bằng trình soạn thảo, thử độc lập', CAM)}
                {bay(at(12, 'mười'), '10', 'Hook cho việc không cần', 'Quy tắc mềm để ở CLAUDE.md', TIM)}
              </Cot>
            </div>
            <TuMoi a={at(12, 'heredoc', 1)} tu="Heredoc" nghia="Cách dán cả khối chữ vào file ngay trong dòng lệnh" x={120} y={760} w={1680} />
          </Scene>

          {/* 13–14 bẫy 9 thật */}
          <Scene from={st(13)} to={en(14)}>
            <Anh src={A2} a={st(13) + 4} x={120} y={150} w={1100} h={496} iw={1100}>
              <Hl a={at(13, 'heredoc')} b={at(14, 'tạo')} y={190} h={120} c={RED} />
              <Hl a={at(14, 'tạo')} y={345} h={120} c={TEAL} />
            </Anh>
            <div style={{position: 'absolute', left: 1280, top: 150}}><Nho size={28} c={TEAL}>Bẫy 9 · gặp thật</Nho><H1 size={40}>Heredoc làm hỏng ký tự</H1></div>
            <Cot x={1280} y={280} w={540} gap={12}>
              {f < st(14) ? <>
                {hang(at(13, 'heredoc'), RED, '\\', "'\\\\' thành '\\'", 'SyntaxError')}
                {hang(at(13, 'nếu'), CAM, '1', 'Thoát mã 1', 'Hook hỏng âm thầm, không chặn gì')}
              </> : <>
                {hang(at(14, 'file'), TEAL, '0', 'README → 0')}
                {hang(at(14, 'giá'), TEAL, '0', 'Giá đúng → 0')}
                {hang(at(14, 'giá', 1), RED, '2', 'Giá sai → 2', 'Kèm thông báo test đỏ')}
              </>}
            </Cot>
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(15, 'hook')}><The a={at(15, 'hook')} c={RED} n="✗" t="“Hook không báo lỗi là đang chạy đúng”" s={f >= at(15, 'sai') ? 'Mã 1 chỉ hiện một dòng nhỏ, không chặn gì' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'có')}><The a={at(15, 'có')} c={RED} n="✗" t="“Có hook chặn thì bỏ quy tắc deny”" s={f >= at(15, 'sai', 1) ? 'Hai lớp đỡ nhau' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'kho')}><The a={at(15, 'kho')} c={RED} n="✗" t="“Hook trong kho người khác không ảnh hưởng mình”" s={f >= at(15, 'sai', 2) ? 'Hook dự án chạy trên máy bạn' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Rà từng hook theo 10 bẫy', at(16, 'rà')], ['2', 'Giữ cả deny lẫn hook', at(16, 'giữ')], ['3', 'Đọc .claude/ của kho lạ trước', at(16, 'và', 1)]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Ghi thứ tự sự kiện', 'Một phiên thật · rồi gỡ hook', at(17, 'một')], ['Rà một hook', 'Theo 10 bẫy · sửa ít nhất một chỗ', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Claude trên GitHub, pull request và issue</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh nhật ký sự kiện và lỗi heredoc lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
