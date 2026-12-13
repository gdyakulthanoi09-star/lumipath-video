// Video Thực chiến lập trình với Claude Code 11 (09/12/2026): "Subagent: chia việc cho trợ lý chuyên biệt", theo KICH-BAN-BAI-211.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ba ảnh chạy thật của bài; file code-reviewer.md dựng bằng Code.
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
import voJ from '../vo211.json';
import tlJ from '../timeline211.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Subagent là gì', 1, 4], ['Tạo', 5, 7], ['Thay đổi sạch', 8, 10], ['Thay đổi lỗi', 11, 14], ['Chia sẻ', 15, 16], ['Tự làm', 17, 19]] as const;
const A1 = 'bai211/01-review-thay-doi-sach.webp';
const A2 = 'bai211/02-khong-tu-goi-subagent.webp';
const A3 = 'bai211/03-review-loi-co-y.webp';
const AG = [
  '---',
  'name: code-reviewer',
  'description: Review thay đổi mã gần đây về chất lượng, bảo mật và quy ước dự án.',
  '  Use proactively sau khi sửa mã, hoặc khi người dùng yêu cầu review.',
  'tools: Read, Grep, Glob, Bash',
  'model: sonnet',
  'color: purple',
  '---',
  'Bạn là người review mã cho dự án này.',
  'Chạy git diff, đọc file liên quan, tìm lỗi chất lượng, rủi ro bảo mật',
  '(lộ khóa bí mật, injection, bỏ qua xác thực) và chỗ lệch quy ước trong CLAUDE.md.',
  'Quy tắc:',
  '- Chỉ đọc và báo cáo. KHÔNG sửa file nào. Bash chỉ dùng cho git diff, git log, chạy test.',
  '- Lỗi nghiêm trọng (CRITICAL, HIGH) trước. Mỗi vấn đề ghi: file, dòng, vì sao, cách sửa.',
  'Kết quả đúng 6 phần:',
  '1. Tóm tắt thay đổi',
  '2. Lỗi bảo mật nghiêm trọng',
  '3. Chất lượng và dễ đọc',
  '4. Test: đủ chưa, thiếu trường hợp nào',
  '5. Trở ngại gặp phải (điều bạn không kiểm tra được)',
  '6. Kết luận: APPROVED hoặc REQUIRES_CHANGES',
];

export type VideoProps = {mcDebug?: boolean};
export const Bai211Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const hlAg: [number, number, number][] = [[2, 7, at(5, 'phần')], [9, 11, at(5, 'thân')], [13, 14, at(6, 'quy')], [15, 21, at(6, 'kết')], [5, 5, at(7, 'dòng')], [3, 4, at(7, 'description')]];
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 11 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Subagent: chia việc cho trợ lý chuyên biệt</H1></div>
            <Hang y={330} gap={24}>
              {([['🕵️', 'Tạo subagent review chỉ đọc', at(1, 'tạo')], ['🧪', 'Thử với thay đổi sạch và thay đổi lỗi', at(1, 'thử')], ['👥', 'Chia sẻ cho cả đội', at(1, 'chia')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 là gì */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Khái niệm · trợ lý chạy trong ngữ cảnh riêng" lon="Subagent" />
            <Hang x={120} y={200} gap={18}>
              {([['🧠', 'Ngữ cảnh riêng', at(2, 'subagent')], ['📜', 'Hướng dẫn riêng', at(2, 'có')], ['🔧', 'Chỉ công cụ bạn cho phép', at(2, 'chỉ')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <TheTo x={120} y={380} w={1680} h={240} from={at(2, 'làm')} a={at(2, 'làm')} c={TEAL} e="📨" t="Chỉ gửi bản tóm tắt về phiên chính" s="Không mang theo cả quá trình tìm kiếm 40 file" size={36} es={64} />
          </Scene>

          {/* 3 nên / không */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Khi nào giao subagent" lon="Nên và không nên" />
            <div style={{position: 'absolute', left: 120, top: 190, width: 820}}>
              <Cot x={0} y={0} w={820} gap={10}>
                {hang(at(3, 'nên'), TEAL, '✓', 'Đọc nhiều, kết quả ngắn')}
                {hang(at(3, 'khi', 1), TEAL, '✓', 'Review cần góc nhìn mới')}
                {hang(at(3, 'hoặc'), TEAL, '✓', 'Việc song song độc lập')}
              </Cot>
            </div>
            <div style={{position: 'absolute', left: 980, top: 190, width: 820}}>
              <Cot x={0} y={0} w={820} gap={10}>
                {hang(at(3, 'không'), RED, '✗', 'Cần trao đổi qua lại')}
                {hang(at(3, 'việc', 2), RED, '✗', 'Việc vài giây')}
                {hang(at(3, 'hay'), RED, '✗', 'Chạy test để gỡ lỗi', 'Tóm tắt làm mất chi tiết')}
              </Cot>
            </div>
            <TuMoi a={at(3, 'review', 1)} tu="Review" nghia="Đọc lại mã để tìm lỗi trước khi gộp" x={120} y={580} w={1680} />
          </Scene>

          {/* 4 có sẵn */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Thường Claude tự chọn" lon="Ba subagent có sẵn" />
            <Hang x={120} y={200} gap={18}>
              <Hien a={at(4, 'explore')} flex><The a={at(4, 'explore')} c={TEAL} n="🔎" t="Explore" s="Chỉ đọc, tìm nhanh" size={32} ss={24} style={{minHeight: 160}} /></Hien>
              <Hien a={at(4, 'plan')} flex><The a={at(4, 'plan')} c={CAM} n="📋" t="Plan" s="Chạy khi ở chế độ Plan" size={32} ss={24} style={{minHeight: 160}} /></Hien>
              <Hien a={at(4, 'general')} flex><The a={at(4, 'general')} c={TIM} n="🧰" t="general-purpose" s="Mọi công cụ" size={32} ss={24} style={{minHeight: 160}} /></Hien>
            </Hang>
            <Lenh a={at(4, 'thường')} nhan="Muốn chủ động" t="Dùng subagent Explore tìm…" x={460} y={460} w={1000} size={32} />
          </Scene>

          {/* 5–7 file code-reviewer */}
          <Scene from={st(5)} to={en(7)}>
            <Code x={100} y={100} w={1160} file=".claude/agents/code-reviewer.md" lines={AG} hl={hlAg} from={at(5, 'tạo')} size={19} />
            <div style={{position: 'absolute', left: 1300, top: 100}}><Nho size={28} c={TEAL}>Bước 1</Nho><H1 size={40}>Tạo subagent review</H1></div>
            <Cot x={1300} y={220} w={520} gap={12}>
              {f < st(6) ? <>
                {hang(at(5, 'tạo'), BLU, '📁', '.claude/agents/', 'Hoặc nhờ Claude tạo')}
                {hang(at(5, 'phần'), TIM, '🏷️', 'name · description · tools · model')}
                {hang(at(5, 'thân'), TEAL, '🔍', 'Chất lượng · bảo mật · quy ước')}
              </> : f < st(7) ? <>
                {hang(at(6, 'quy'), RED, '🚫', 'Chỉ đọc, không sửa file')}
                {hang(at(6, 'lỗi'), CAM, '⚠️', 'Lỗi nghiêm trọng trước')}
                {hang(at(6, 'kết'), TEAL, '6', 'Đúng 6 phần', 'Kết luận APPROVED hoặc REQUIRES_CHANGES')}
              </> : <>
                {hang(at(7, 'dòng'), RED, '✗', 'Không có Edit, Write', 'Người review không được sửa')}
                {hang(at(7, 'bash'), BLU, '⌨️', 'Giữ Bash', 'Chạy git diff, test')}
                {hang(at(7, 'description'), TIM, '🎯', 'description', 'Quyết định khi nào Claude tự gọi')}
                {hang(at(7, 'ngoài'), CAM, '➕', 'disallowedTools · model')}
              </>}
            </Cot>
          </Scene>

          {/* 8–10 thay đổi sạch */}
          <Scene from={st(8)} to={en(10)}>
            <Anh src={A1} a={st(8) + 4} x={120} y={110} w={1000} h={786} iw={1000}>
              <Hl a={at(8, 'gõ')} b={at(8, 'subagent')} y={62} h={28} c={BLU} />
              <Hl a={at(8, 'subagent')} b={at(8, 'rồi')} y={115} h={72} c={TIM} />
              <Hl a={at(8, 'rồi')} b={at(9, 'mục')} y={632} h={28} c={TEAL} />
              <Hl a={at(9, 'mục')} b={at(9, 'mục', 1)} y={372} h={104} c={CAM} />
              <Hl a={at(9, 'mục', 1)} b={at(10, 'để')} y={553} h={78} c={RED} />
              <Hl a={at(10, 'để')} b={at(10, 'kết')} y={682} h={78} c={BLU} />
            </Anh>
            <div style={{position: 'absolute', left: 1180, top: 110}}><Nho size={28} c={TEAL}>Bước 2 · chạy thật</Nho><H1 size={40}>Thay đổi sạch</H1></div>
            <Cot x={1180} y={230} w={640} gap={12}>
              {f < st(9) ? <>
                {hang(at(8, 'gõ'), BLU, '⌨️', '@agent-code-reviewer', 'Xem thay đổi chưa commit')}
                {hang(at(8, 'subagent'), TIM, '🔧', 'Bash, Read', 'git diff, test, đọc pricing.js')}
                {hang(at(8, 'rồi'), TEAL, '✓', 'Đủ 6 mục · APPROVED')}
              </> : f < st(10) ? <>
                {hang(at(9, 'mục'), CAM, '3', 'Lỗi có từ trước', 'Không kiểm số lượng âm')}
                {hang(at(9, 'mục', 1), RED, '5', 'Trở ngại', 'Chưa đọc quote')}
                {hang(at(9, 'đó'), BLU, '👀', 'Chỗ bạn tự mở ra xem')}
              </> : <>
                {hang(at(10, 'để'), CAM, '💬', 'Phiên chính kể lại bằng lời của nó')}
                {hang(at(10, 'muốn'), BLU, '📋', '“Chép nguyên văn báo cáo 6 phần”')}
                {hang(at(10, 'kết'), TEAL, '✓', 'git status', 'Subagent không sửa file nào')}
              </>}
            </Cot>
          </Scene>

          {/* 11 thay đổi lỗi */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3 · tự thêm một dòng lỗi" lon="Thay đổi cố ý lỗi" />
            <Lenh a={at(11, 'thêm')} nhan="Đầu hàm lineTotal" t="log(..., config.paymentApiKey)" x={120} y={200} w={900} size={32} />
            <Lenh a={at(11, 'rồi')} nhan="Không nhắc tên subagent" t="Review giúp thay đổi chưa commit" x={120} y={360} w={900} size={32} />
            <TuMoi a={at(11, 'log', 1)} tu="Log" nghia="Dòng chương trình ghi lại để theo dõi" x={1080} y={200} w={720} />
          </Scene>

          {/* 12 không tự gọi */}
          <Scene from={st(12)} to={en(12)}>
            <Anh src={A2} a={st(12) + 4} x={120} y={130} w={1100} h={552} iw={1100}>
              <Hl a={at(12, 'claude')} b={at(12, 'nhưng')} y={298} h={165} c={RED} />
              <Hl a={at(12, 'nhưng')} y={468} h={55} c={CAM} />
            </Anh>
            <div style={{position: 'absolute', left: 1280, top: 130}}><Nho size={28} c={TEAL}>Bước 3 · chạy thật</Nho><H1 size={40}>Không tự gọi</H1></div>
            <Cot x={1280} y={250} w={540} gap={12}>
              {hang(at(12, 'claude'), RED, '🔑', 'Bắt được lỗi', 'Lộ khóa ở pricing.js:6')}
              {hang(at(12, 'nhưng'), CAM, '🙅', 'Tự review', 'Không có dòng code-reviewer')}
              {hang(at(12, 'với'), BLU, '⚡', 'Một dòng: tự làm nhanh hơn')}
            </Cot>
          </Scene>

          {/* 13–14 gọi đích danh */}
          <Scene from={st(13)} to={en(14)}>
            <Anh src={A3} a={st(13) + 4} x={120} y={110} w={1000} h={708} iw={1000}>
              <Hl a={at(13, 'muốn')} b={at(13, 'lần')} y={62} h={28} c={BLU} />
              <Hl a={at(13, 'lần')} b={at(14, 'để')} y={322} h={128} c={RED} />
              <Hl a={at(13, 'lần') + 30} b={at(14, 'để')} y={556} h={50} c={RED} />
              <Hl a={at(13, 'lần') + 50} b={at(14, 'để')} y={632} h={52} c={TEAL} />
              <Hl a={at(14, 'để')} b={at(14, 'xong')} y={452} h={50} c={CAM} />
            </Anh>
            <div style={{position: 'absolute', left: 1180, top: 110}}><Nho size={28} c={TEAL}>Bước 3 · chạy thật</Nho><H1 size={40}>Gọi đích danh</H1></div>
            <Cot x={1180} y={230} w={640} gap={12}>
              {f < st(14) ? <>
                {hang(at(13, 'muốn'), BLU, '⌨️', '@agent-code-reviewer')}
                {hang(at(13, 'lần'), RED, '🚨', 'CRITICAL', 'pricing.js:6')}
                {hang(at(13, 'lần') + 30, RED, '⛔', 'REQUIRES_CHANGES')}
                {hang(at(13, 'lần') + 50, TEAL, '✓', 'Không sửa file nào')}
              </> : <>
                {hang(at(14, 'để'), CAM, '🟢', '6 test vẫn đạt', 'Không test nào kiểm log')}
                {hang(at(14, 'đó'), BLU, '🔍', 'Lý do cần review')}
                {hang(at(14, 'xong'), RED, '🧹', 'Xóa đúng dòng log', 'Đừng checkout cả file')}
              </>}
            </Cot>
          </Scene>

          {/* 15 chia sẻ */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 4" lon="Chia sẻ cho đội" />
            <TheTo x={160} y={200} w={780} h={320} from={at(15, 'lưu')} a={at(15, 'lưu')} c={TEAL} e="👥" t=".claude/agents/" s="Trong dự án · commit vào Git · cả đội" size={36} es={70} />
            <TheTo x={980} y={200} w={780} h={320} from={at(15, 'lưu', 1)} a={at(15, 'lưu', 1)} c={BLU} e="👤" t="~/.claude/agents/" s="Chỉ bạn" size={36} es={70} />
            <Vien at={at(15, 'đồng')} x={960} y={600} c={CAM} size={30}>Đồng đội không thấy: lưu nhầm chỗ hoặc chưa commit</Vien>
          </Scene>

          {/* 16 song song */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Mỗi subagent tóm tắt 10 dòng" lon="Chạy song song" />
            <Hang x={120} y={200} gap={18}>
              {([['💰', 'Module giá'], ['🧾', 'Module đơn hàng'], ['📦', 'Module tồn kho']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(16, 'chạy') + i * 8} flex><The a={at(16, 'chạy') + i * 8} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(16, 'việc')} x={960} y={430} c={RED} size={30}>Việc quan trọng: tự mở lại vài dòng để đối chiếu</Vien>
            <TuMoi a={at(16, 'module', 1)} tu="Module" nghia="Một phần mã lo một việc" x={120} y={540} w={1680} />
          </Scene>

          {/* 17 hiểu lầm */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Bốn <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={170} w={1520} gap={12}>
              <Hien a={at(17, 'cho')}><The a={at(17, 'cho')} c={RED} n="✗" t="“Cho reviewer quyền sửa cho nhanh”" s={f >= at(17, 'sai') ? 'Vai kiểm lẫn vai viết, dễ sửa nhầm' : ''} size={30} ss={24} /></Hien>
              <Hien a={at(17, 'subagent', 1)}><The a={at(17, 'subagent', 1)} c={RED} n="✗" t="“Subagent là cấu hình riêng của tôi”" s={f >= at(17, 'sai', 1) ? 'Không commit thì đồng đội không dùng được' : ''} size={30} ss={24} /></Hien>
              <Hien a={at(17, 'việc')}><The a={at(17, 'việc')} c={RED} n="✗" t="“Việc gì cũng giao subagent”" s={f >= at(17, 'sai', 2) ? 'Việc vài giây làm luôn còn nhanh hơn' : ''} size={30} ss={24} /></Hien>
              <Hien a={at(17, 'subagent', 3)}><The a={at(17, 'subagent', 3)} c={RED} n="✗" t="“Subagent đã tóm tắt thì tin được”" s={f >= at(17, 'sai', 3) ? 'Kiểm lại các điểm quan trọng' : ''} size={30} ss={24} /></Hien>
            </Cot>
          </Scene>

          {/* 18 áp dụng */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Subagent review chỉ đọc, có mục “trở ngại”', at(18, 'tạo')], ['2', 'Gọi đích danh khi cần góc nhìn mới', at(18, 'gọi')], ['3', 'Commit .claude/agents/', at(18, 'và')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 19 đến lượt bạn */}
          <Scene from={st(19)} to={en(19)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tạo code-reviewer', 'Thử trên thay đổi sạch', at(19, 'một')], ['Thử dòng log lộ khóa', 'REQUIRES_CHANGES rồi xóa dòng log', at(19, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(19, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Hooks, biến lời dặn thành quy tắc luôn chạy</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(19, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh các lần chạy subagent lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
