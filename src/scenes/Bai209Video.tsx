// Video Thực chiến lập trình với Claude Code 9 (09/12/2026): "Lệnh tùy chỉnh và skills", theo KICH-BAN-BAI-209.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ảnh lần chạy /giai-thich của bài; file lệnh dựng bằng Code.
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
import {Code, MONO} from './KhungCC';
import voJ from '../vo209.json';
import tlJ from '../timeline209.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Lệnh là gì', 1, 2], ['Tạo file', 3, 5], ['Chạy thử', 6, 7], ['Lệnh hay skill', 8, 10], ['Chia sẻ', 11, 12], ['Tự làm', 13, 15]] as const;
const A1 = 'bai209/01-lenh-giai-thich.webp';
const FILE = [
  '---',
  'description: Giải thích một file cho người mới vào dự án',
  'argument-hint: <đường dẫn file>',
  '---',
  'Giải thích file $ARGUMENTS cho một lập trình viên mới vào dự án.',
  '',
  '1. File này làm gì, được gọi từ đâu (tìm nơi import nó).',
  '2. Các hàm chính: đầu vào, đầu ra, mỗi hàm một dòng.',
  '3. Một chỗ dễ sai khi sửa file này.',
  '',
  'Trả lời bằng tiếng Việt, tối đa 12 dòng. Không sửa file nào.',
];

export type VideoProps = {mcDebug?: boolean};
export const Bai209Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const hl3: [number, number, number][] = [[2, 2, at(3, 'description')], [3, 3, at(3, 'argument')], [5, 5, at(4, 'arguments')], [7, 9, at(4, 'thân', 1)], [11, 11, at(4, 'cuối')]];
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 9 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Lệnh tùy chỉnh và skills</H1></div>
            <Hang y={330} gap={24}>
              {([['📦', 'Đóng gói thành /giai-thich', at(1, 'đóng')], ['🔤', 'Có tham số', at(1, 'tham')], ['👥', 'Dùng chung qua Git', at(1, 'dùng', 1)]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 15 phút</Vien>
            <Vien at={at(1, 'chuẩn')} x={960} y={640} c={BLU} size={28}>Chuẩn bị: một yêu cầu đã làm tay vài lần</Vien>
          </Scene>

          {/* 2 là gì */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Khái niệm · viết một lần, gọi bằng /tên-lệnh" lon="Lệnh tùy chỉnh" />
            <TheTo x={160} y={200} w={780} h={340} from={at(2, 'tuần')} a={at(2, 'tuần')} c={CAM} e="🔁" t="Gõ lại mỗi tuần" s="Cùng một đoạn yêu cầu dài" size={36} es={80} />
            <TheTo x={980} y={200} w={780} h={340} from={at(2, 'từ')} a={at(2, 'từ')} c={TEAL} e="⚡" t="/giai-thich" s="Viết một lần thành file Markdown" size={36} es={80} />
            <TuMoi a={at(2, 'markdown', 1)} tu="Markdown" nghia="Kiểu file chữ đơn giản, đuôi .md" x={160} y={600} w={1600} />
          </Scene>

          {/* 3–4 file lệnh */}
          <Scene from={st(3)} to={en(4)}>
            <Code x={120} y={130} w={1100} file=".claude/commands/giai-thich.md" lines={FILE} hl={hl3} from={at(3, 'tạo')} size={24} />
            <div style={{position: 'absolute', left: 1260, top: 110}}><Nho size={28} c={TEAL}>Bước 1</Nho><H1 size={40}>Tạo file lệnh</H1></div>
            <Cot x={1260} y={230} w={540} gap={12}>
              {f < st(4) ? <>
                {hang(at(3, 'tên'), BLU, '📄', 'Tên file = tên lệnh', 'giai-thich.md → /giai-thich')}
                {hang(at(3, 'description'), TEAL, '📝', 'description', 'Hiện khi gõ /')}
                {hang(at(3, 'argument'), TIM, '💡', 'argument-hint', 'Gợi ý tham số')}
              </> : <>
                {hang(at(4, 'arguments'), CAM, '$', '$ARGUMENTS', 'Toàn bộ phần gõ sau tên lệnh')}
                {hang(at(4, 'cần'), BLU, '#', '$0, $1…', 'Từng tham số riêng')}
                {hang(at(4, 'thân', 1), TEAL, '3', 'Ba ý cần trả lời')}
                {hang(at(4, 'cuối'), RED, '🚫', 'Tối đa 12 dòng · không sửa file')}
              </>}
            </Cot>
            {f < st(4) && <TuMoi a={at(3, 'tham', 1)} tu="Tham số" nghia="Phần bạn gõ thêm sau tên lệnh" x={1260} y={640} w={540} />}
          </Scene>

          {/* 5 kiểm danh sách */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · kết quả đúng" lon="Gõ / thấy lệnh mới" />
            <div style={{position: 'absolute', left: 160, top: 210, width: 1300, opacity: V(f, at(5, 'gõ'))}}>
              <div style={{background: '#14212b', borderRadius: 16, padding: '22px 30px', fontFamily: MONO, fontSize: 30, color: '#e7edf3'}}>
                <div><span style={{color: '#f0a03c'}}>&gt;</span> /</div>
                <div style={{marginTop: 14, padding: '8px 12px', background: 'rgba(31,163,154,0.25)', borderRadius: 8}}>/giai-thich <span style={{color: '#9fb0bf'}}>&lt;đường dẫn file&gt;</span>   <span style={{color: '#9fb0bf', fontFamily: FONT, fontSize: 22}}>Giải thích một file cho người mới vào dự án</span></div>
              </div>
            </div>
            <Vien at={at(5, 'chưa')} x={960} y={560} c={CAM} size={30}>Chưa thấy: /exit rồi mở lại claude</Vien>
          </Scene>

          {/* 6 chạy thật */}
          <Scene from={st(6)} to={en(6)}>
            <Anh src={A1} a={st(6) + 4} x={120} y={140} w={1100} h={742} iw={1100}>
              <Hl a={at(6, 'chạy')} b={at(6, 'claude')} y={350} h={28} c={BLU} />
              <Hl a={at(6, 'claude')} b={at(6, 'rồi')} y={400} h={82} c={TIM} />
              <Hl a={at(6, 'rồi')} b={at(6, 'ba', 1)} y={502} h={165} c={TEAL} />
              <Hl a={at(6, 'ba', 1)} y={690} h={26} c={CAM} />
            </Anh>
            <div style={{position: 'absolute', left: 1260, top: 110}}><Nho size={28} c={TEAL}>Bước 2</Nho><H1 size={40}>Chạy thử</H1></div>
            <Cot x={1260} y={230} w={540} gap={12}>
              {hang(at(6, 'chạy'), BLU, '⌨️', '/giai-thich src/services/order-service.js')}
              {hang(at(6, 'claude'), TIM, '🔎', 'Đọc file, tìm nơi import')}
              {hang(at(6, 'rồi'), TEAL, '✓', 'Đủ 3 ý', 'Vai trò · hàm chính · chỗ dễ sai')}
              {hang(at(6, 'ba', 1), CAM, '⏱️', '3 lượt · khoảng 10 giây', 'Không sửa file nào')}
            </Cot>
            <TuMoi a={at(6, 'import', 1)} tu="Import" nghia="Câu lệnh để một file dùng mã của file khác" x={1260} y={700} w={540} />
          </Scene>

          {/* 7 mẹo */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Mẹo · cho Claude dữ liệu thật trước khi suy luận" lon="Chèn kết quả lệnh vào yêu cầu" />
            <Lenh a={at(7, 'viết')} nhan="Viết trong file lệnh" t="!`git diff --stat`" x={160} y={210} w={700} size={34} />
            <Cot x={940} y={210} w={820} gap={12}>
              {hang(at(7, 'claude'), TEAL, '▶️', 'Claude Code chạy lệnh đó trước')}
              {hang(at(7, 'claude') + 20, BLU, '📥', 'Chèn kết quả vào yêu cầu')}
            </Cot>
          </Scene>

          {/* 8 lệnh và skill */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3 · lệnh tùy chỉnh đã gộp vào skills" lon="Hai cách tạo cùng một lệnh" />
            <Lenh a={at(8, 'file')} t=".claude/commands/ten.md" x={160} y={210} w={720} size={30} />
            <Lenh a={at(8, 'file', 1)} t=".claude/skills/ten/SKILL.md" x={1000} y={210} w={760} size={30} />
            <Vien at={at(8, 'đều')} x={960} y={380} c={TEAL} size={34}>Cả hai đều tạo /ten</Vien>
            <TuMoi a={at(8, 'skill', 2)} tu="Skill" nghia="Gói hướng dẫn, có thể kèm file, để Claude làm một việc theo cách của bạn" x={160} y={520} w={1600} />
          </Scene>

          {/* 9 skill hơn */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3" lon="Skill hơn ở ba chỗ" />
            <Hang x={120} y={200} gap={18}>
              <Hien a={at(9, 'có')} flex><The a={at(9, 'có')} c={BLU} n="📁" t="Thư mục riêng" s="Mẫu báo cáo, script, ví dụ" size={30} ss={23} style={{minHeight: 170}} /></Hien>
              <Hien a={at(9, 'claude')} flex><The a={at(9, 'claude')} c={TEAL} n="🤖" t="Claude tự dùng" s="Khi việc khớp mô tả" size={30} ss={23} style={{minHeight: 170}} /></Hien>
              <Hien a={at(9, 'và')} flex><The a={at(9, 'và')} c={RED} n="🔒" t="Chỉ bạn gọi được" s="Cho việc có tác động như triển khai" size={30} ss={23} style={{minHeight: 170}} /></Hien>
            </Hang>
            <Lenh a={at(9, 'disable')} t="disable-model-invocation: true" x={460} y={470} w={1000} size={32} />
          </Scene>

          {/* 10 chọn */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3" lon="Chọn lệnh hay skill" />
            <TheTo x={160} y={200} w={780} h={360} from={at(10, 'chọn')} a={at(10, 'chọn')} c={BLU} e="📄" t="File lệnh" s="Yêu cầu ngắn, bạn tự gọi" size={38} es={80} />
            <TheTo x={980} y={200} w={780} h={360} from={at(10, 'chọn', 1)} a={at(10, 'chọn', 1)} c={TIM} e="🧩" t="Skill" s="Nhiều bước · cần file kèm · muốn Claude tự dùng" size={38} es={80} />
          </Scene>

          {/* 11 chia sẻ */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4" lon="Chia sẻ cho đội" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {([['.claude/commands/ · .claude/skills/ (dự án)', 'Cả đội · commit vào Git', TEAL, at(11, 'đặt')], ['~/.claude/commands/ · ~/.claude/skills/', 'Chỉ bạn · mọi dự án', BLU, at(11, 'đặt', 1)], ['/plugin', 'Nhiều kho mã · cài plugin', TIM, at(11, 'dùng', 2)]] as const).map(([t, q, c, a]) => (
                <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{width: 900, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: c}}>{t}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: U.ink}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
            <TuMoi a={at(11, 'plugin', 2)} tu="Plugin" nghia="Gói cài thêm, gom nhiều lệnh và skill" x={120} y={560} w={1680} />
          </Scene>

          {/* 12 viết lệnh tốt */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Ba nguyên tắc" lon="Viết lệnh tốt" />
            <Hang x={120} y={200} gap={18}>
              <Hien a={at(12, 'lệnh', 1)} flex><The a={at(12, 'lệnh', 1)} c={TEAL} n="✅" t="Kết thúc bằng bước kiểm" s="Test, lint, kiểm tra kiểu" size={30} ss={23} style={{minHeight: 160}} /></Hien>
              <Hien a={at(12, 'mỗi')} flex><The a={at(12, 'mỗi')} c={BLU} n="1️⃣" t="Mỗi lệnh một việc" size={30} style={{minHeight: 160}} /></Hien>
              <Hien a={at(12, 'làm')} flex><The a={at(12, 'làm')} c={CAM} n="✋" t="Làm tay 3 lần trước" s="Rồi mới đóng gói" size={30} ss={23} style={{minHeight: 160}} /></Hien>
            </Hang>
            <TuMoi a={at(12, 'lint', 1)} tu="Lint" nghia="Công cụ soát lỗi cách viết mã" x={120} y={460} w={1680} />
          </Scene>

          {/* 13 hiểu lầm */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(13, 'lệnh')}><The a={at(13, 'lệnh')} c={RED} n="✗" t="“Lệnh sinh mã xong là đủ”" s={f >= at(13, 'sai') ? 'Thiếu bước kiểm thì lỗi lọt qua' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(13, 'một')}><The a={at(13, 'một')} c={RED} n="✗" t="“Một lệnh làm mọi thứ thì tiện hơn”" s={f >= at(13, 'sai', 1) ? 'Gộp nhiều việc, Claude dễ bỏ sót' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(13, 'thấy')}><The a={at(13, 'thấy')} c={RED} n="✗" t="“Thấy việc lặp là đóng gói ngay”" s={f >= at(13, 'sai', 2) ? 'Làm tay ít nhất 3 lần trước' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 14 áp dụng */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Chọn yêu cầu đã gõ tay 3 lần', at(14, 'chọn')], ['2', 'Viết file lệnh, thêm bước kiểm', at(14, 'viết')], ['3', 'Commit vào Git cho cả đội', at(14, 'rồi')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 15 đến lượt bạn */}
          <Scene from={st(15)} to={en(15)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tạo /giai-thich', 'Chạy với order-service.js · đủ 3 ý', at(15, 'một')], ['Chèn !`git diff --stat`', 'Xem Claude nhận kết quả thật', at(15, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(15, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Nối Claude Code với công cụ ngoài qua MCP</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(15, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh lần chạy /giai-thich lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
