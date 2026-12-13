// Video Thực chiến lập trình với Claude Code 21 (09/12/2026): "Dự án thực tế: Mini CRM, sửa lỗi và thêm tính năng nhập danh bạ", theo KICH-BAN-BAI-221.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Năm ảnh lần chạy thật của bài.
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
import {Code} from './KhungCC';
import voJ from '../vo221.json';
import tlJ from '../timeline221.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Bắt đầu', 1, 3], ['Hàng rào', 4, 7], ['Sửa hai lỗi', 8, 9], ['Nhập CSV', 10, 14], ['Review, tự làm', 15, 19]] as const;
const A = (n: string) => `bai221/${n}.webp`;
const SET = [
  '{',
  '  "permissions": {',
  '    "deny": ["Read(./.env)", "Edit(./.env)", "Read(./data/that/**)", "Edit(./data/that/**)"]',
  '  },',
  '  "hooks": { "PreToolUse": [ {',
  '    "matcher": "Read|Edit|Write|Grep|Glob|Bash|PowerShell",',
  '    "hooks": [ { "type": "command", "command": "node \\"$CLAUDE_PROJECT_DIR/.claude/hooks/chan-du-lieu.js\\"" } ]',
  '  } ] }',
  '}',
];

export type VideoProps = {mcDebug?: boolean};
export const Bai221Video: React.FC<VideoProps> = ({mcDebug = false}) => {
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
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 21 · Dự án thực tế</Nho><H1 size={50}>Mini CRM: sửa lỗi và thêm tính năng nhập danh bạ</H1></div>
            <Hang y={330} gap={20}>
              {([['🚧', 'Hàng rào dữ liệu thật', at(1, 'dựng')], ['🐞', 'Sửa hai lỗi cài sẵn', at(1, 'sửa')], ['📥', 'Nhập CSV, test trước', at(1, 'làm')], ['🔍', 'Sửa theo review', at(1, 'rồi')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'khoảng')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 2 giờ · chia 2 buổi</Vien>
          </Scene>

          {/* 2 là gì */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Giống việc văn phòng" lon="Mini CRM" />
            <Hang x={120} y={190} gap={14}>
              {([['📇', 'Danh bạ khách'], ['📞', 'Lịch sử gọi điện'], ['⏰', 'Nhắc việc theo ngày']] as const).map(([e, t], i) => (
                <Hien key={t} a={st(2) + 20 + i * 15} flex><The a={st(2) + 20 + i * 15} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(2, 'ứng')} x={960} y={380} c={RED} size={28}>Có dữ liệu cá nhân của khách → hàng rào trước, mã sau</Vien>
            <TuMoi a={at(2, 'crm', 1)} tu="CRM" nghia="Phần mềm quản lý thông tin và lịch sử làm việc với khách hàng" x={120} y={470} w={1680} />
          </Scene>

          {/* 3 test đỏ */}
          <Scene from={st(3)} to={en(3)}>
            <Anh src={A('01-test-do')} a={st(3) + 4} x={80} y={140} w={1100} h={516} iw={1100}>
              <Hl a={at(3, 'một', 1)} b={at(3, 'hai', 1)} y={208} h={30} c={RED} />
              <Hl a={at(3, 'hai', 1)} b={at(3, 'đừng')} y={292} h={30} c={RED} />
              <Hl a={at(3, 'kết')} b={at(3, 'một', 1)} y={398} h={85} c={CAM} />
            </Anh>
            {ben('Bước 1 · lần chạy thật', 'npm test lần đầu')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(3, 'khởi'), BLU, '⌨', 'git init · commit · npm run seed')}
              {hang(at(3, 'kết'), CAM, '15', '13 đạt, 2 đỏ')}
              {hang(at(3, 'một', 1), RED, '1', 'Trùng khách khi số viết khác cách')}
              {hang(at(3, 'hai', 1), RED, '2', 'Sáng sớm ở Việt Nam sai ngày')}
              {hang(at(3, 'đừng'), TIM, '✋', 'Đừng tự sửa trước')}
            </Cot>
          </Scene>

          {/* 4 vì sao rào */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 2" lon="Dựng hàng rào" />
            <Hang x={120} y={190} gap={16}>
              <Hien a={at(4, 'dữ')} flex><The a={at(4, 'dữ')} c={RED} n="📂" t="data/that/" s="Dữ liệu khách thật" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(4, 'thư', 1)} flex><The a={at(4, 'thư', 1)} c={BLU} n="🙈" t="Có trong .gitignore" s="Chỉ ngăn đưa lên Git" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(4, 'nhưng')} flex><The a={at(4, 'nhưng')} c={CAM} n="!" t="Claude Code vẫn đọc được" s="Nếu không bị chặn" size={30} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 5 hai lớp */}
          <Scene from={st(5)} to={en(5)}>
            <Code x={80} y={100} w={1240} file=".claude/settings.json" lines={SET} from={at(5, 'lớp')} size={19} hl={[[3, 3, at(5, 'lớp') + 10], [5, 7, at(5, 'lớp', 1)]]} />
            <Cot x={1360} y={110} w={480} gap={12}>
              {hang(at(5, 'lớp'), TEAL, '1', 'Quy tắc deny', '.env và data/that/')}
              {hang(at(5, 'lớp', 1), BLU, '2', 'Hook PreToolUse', 'Chặn cả node -e, cat')}
              {hang(at(5, 'hook', 1), TIM, '+', 'Mới so với hook .env', '\\ → / · kiểm path, pattern · chỉ file thay thế')}
            </Cot>
          </Scene>

          {/* 6 thử độc lập */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Thử độc lập" lon="Bốn trường hợp, kỳ vọng 2 · 0 · 2 · 2" />
            <Cot x={120} y={215} w={1680} gap={10}>
              {([['Read data/that/khach-that.csv', '2', RED], ['Read data/khach-hang-mau.csv', '0', TEAL], ['Bash: cat data/that/khach-that.csv', '2', RED], ['Grep 0900 trong data/that', '2', RED]] as const).map(([t, n, c], i) => (
                <React.Fragment key={t}>{hang(at(6, 'thử') + 20 + i * 18, c, n, t)}</React.Fragment>
              ))}
            </Cot>
            <TuMoi a={at(6, 'mã', 1)} tu="Mã thoát 2" nghia="Tín hiệu để hook chặn thao tác" x={120} y={640} w={1680} />
          </Scene>

          {/* 7 hook chặn thật */}
          <Scene from={st(7)} to={en(7)}>
            <Anh src={A('02-hook-chan')} a={st(7) + 4} x={80} y={180} w={1100} h={346} iw={1100}>
              <Hl a={at(7, 'hook')} b={at(7, 'claude', 1)} y={123} h={86} c={RED} />
              <Hl a={at(7, 'claude', 1)} y={229} h={86} c={TEAL} />
            </Anh>
            {ben('Lần chạy thật', 'Hook chặn node -e')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(7, 'hook'), RED, '✗', 'PreToolUse:Bash hook error', 'Kèm thông báo của hook')}
              {hang(at(7, 'claude', 1), TEAL, '✓', 'Không vòng qua hook', 'Đề nghị đếm file dữ liệu giả')}
              {hang(at(7, 'commit'), BLU, '●', 'Commit hàng rào')}
            </Cot>
          </Scene>

          {/* 8 hiểu lỗi */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3 · bật Plan" lon="Hiểu trước khi sửa" />
            <Hang x={120} y={190} gap={16}>
              <Hien a={at(8, 'lỗi')} flex><The a={at(8, 'lỗi')} c={RED} n="1" t="Tạo trùng khách" s="contacts.js so số thô · 0900 000 102 hay +84900000102 ra hồ sơ thứ hai" size={28} ss={21} style={{minHeight: 170}} /></Hien>
              <Hien a={at(8, 'lỗi', 1)} flex><The a={at(8, 'lỗi', 1)} c={CAM} n="2" t="Nhắc việc sáng sớm bị mất" s="reminders.js lấy ngày theo UTC · 0–7 giờ sáng thiếu việc" size={28} ss={21} style={{minHeight: 170}} /></Hien>
            </Hang>
            <TuMoi a={at(8, 'utc', 1)} tu="UTC" nghia="Giờ quốc tế, chậm hơn giờ Việt Nam 7 tiếng" x={120} y={430} w={1680} />
          </Scene>

          {/* 9 sửa hai lỗi */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Dự án đã có hàm đúng" lon="Bước 4 · mỗi lỗi một commit" />
            <Hang x={120} y={190} gap={14}>
              <Hien a={at(9, 'điểm')} flex><The a={at(9, 'điểm')} c={TEAL} n="ƒ" t="normalizePhone" s="src/lib/phone.js" size={28} ss={22} /></Hien>
              <Hien a={at(9, 'điểm') + 20} flex><The a={at(9, 'điểm') + 20} c={TEAL} n="ƒ" t="vnDateString" s="src/lib/dates.js" size={28} ss={22} /></Hien>
            </Hang>
            <Cot x={120} y={340} w={1680} gap={10}>
              {hang(at(9, 'mỗi', 1), BLU, '✓', 'Nêu hàm có sẵn · không sửa test · xong chạy test')}
              {hang(at(9, 'câu'), CAM, '!', '“Không viết hàm mới”', 'Tránh hai hàm cùng việc dần lệch nhau')}
              {hang(at(9, 'kết'), TEAL, '15', 'npm test 15/15 · hết buổi 1')}
            </Cot>
          </Scene>

          {/* 10–11 test trước */}
          <Scene from={st(10)} to={en(11)}>
            <Tieu a={st(10) + 4} nho="Buổi 2 · bước 5" lon="Nhập danh bạ CSV, viết test trước" />
            <Cot x={120} y={215} w={1680} gap={10}>
              {f < st(11) ? <>
                {hang(at(10, 'file'), CAM, '8', 'File mẫu 8 dòng, cố ý 4 dòng lỗi', 'Tên công ty chứa dấu phẩy, ngoặc kép')}
                {hang(at(10, 'prompt'), BLU, '1', 'Prompt đầu: CHỈ viết test', 'Lệnh, cột, dòng bỏ qua và lý do · createContact · không thư viện ngoài')}
              </> : <>
                {hang(at(11, 'đọc'), RED, '●', 'Đọc test, commit test đang đỏ', 'Chứng minh test thật sự kiểm tính năng')}
                {hang(at(11, 'prompt'), TEAL, '2', 'Prompt sau: viết mã cho tới khi xanh', '“Nếu thấy test sai, dừng lại và báo tôi”')}
              </>}
            </Cot>
            {f < st(11) && <TuMoi a={at(10, 'csv', 1)} tu="CSV" nghia="File bảng, mỗi dòng một bản ghi, các ô cách nhau bằng dấu phẩy" x={120} y={480} w={1680} />}
          </Scene>

          {/* 12–13 Claude dừng lại */}
          <Scene from={st(12)} to={en(13)}>
            <Anh src={A('03-claude-dung-lai')} a={st(12) + 4} x={80} y={140} w={1100} h={516} iw={1100}>
              <Hl a={at(12, 'lần')} b={at(12, 'nó')} y={152} h={150} c={BLU} />
              <Hl a={at(12, 'nó')} b={at(13, 'bạn')} y={313} h={172} c={CAM} />
            </Anh>
            {ben('Lần chạy thật', 'Claude dừng lại')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {f < st(13) ? <>
                {hang(at(12, 'lần'), BLU, '3', 'Viết 3 file, còn 2 test đỏ')}
                {hang(at(12, 'test', 2), CAM, '1', 'Test 1 so thứ tự mã với thứ tự tên', 'Danh sách xếp theo tên')}
                {hang(at(12, 'test', 3), CAM, '2', 'Test 2 lấy nhầm điểm bắt đầu', 'Ra 6 khách thay vì 2')}
              </> : <>
                {hang(at(13, 'bạn'), TIM, '👀', 'Tự kiểm', 'Mở hai test và listContacts')}
                {hang(at(13, 'claude'), TEAL, '✓', 'Claude nói đúng')}
                {hang(at(13, 'chỉ'), BLU, '2', 'Chỉ cho sửa đúng 2 test đó', 'Giữ ý định kiểm tra')}
              </>}
            </Cot>
          </Scene>

          {/* 14 báo cáo nhập */}
          <Scene from={st(14)} to={en(14)}>
            <Anh src={A('04-bao-cao-nhap')} a={st(14) + 4} x={80} y={160} w={1100} h={439} iw={1100}>
              <Hl a={at(14, 'lần', 1)} b={at(14, 'lần', 2)} y={77} h={200} c={TEAL} />
              <Hl a={at(14, 'lần', 2)} y={294} h={87} c={BLU} />
            </Anh>
            {ben('Lần chạy thật', 'Chạy lệnh nhập hai lần')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(14, 'lần', 1), TEAL, '4', 'Lần 1: nhập 4, loại 4', 'Mỗi dòng có lý do')}
              {hang(at(14, 'lần', 2), BLU, '0', 'Lần 2: nhập 0', 'Chạy lại không tạo trùng')}
              {hang(at(14, 'hai', 2), TEAL, '29', 'npm test 29/29')}
            </Cot>
          </Scene>

          {/* 15–16 review */}
          <Scene from={st(15)} to={en(16)}>
            <Anh src={A('05-review')} a={st(15) + 4} x={80} y={140} w={1100} h={488} iw={1100}>
              <Hl a={at(15, 'bước')} b={at(16, 'lần')} y={200} h={256} c={BLU} />
              <Hl a={at(16, 'lần')} y={257} h={86} c={CAM} />
            </Anh>
            {ben('Bước 6 · lần chạy thật', 'Subagent review')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {f < st(16) ? <>
                {hang(at(15, 'bước'), BLU, '5', 'Tối đa 5 vấn đề', 'Subagent chỉ đọc · nặng nhất trước')}
                {hang(at(15, 'review', 1), CAM, '☰', 'Danh sách để chọn, không phải lệnh')}
                {hang(at(15, 'kiểm'), TEAL, '✓', 'Việc nhỏ sửa ngay kèm test', 'Việc lớn để phiên riêng')}
              </> : <>
                {hang(at(16, 'lần'), CAM, '2', 'Sửa ngay vấn đề 2', 'Kiểm chứng được')}
                {hang(at(16, 'thêm'), TEAL, '30', 'Test trước: đỏ → xanh, 30/30')}
                {hang(at(16, 'vấn', 1), TIM, '1', 'Vấn đề 1 để phiên riêng', 'Đổi cách lưu cả ứng dụng')}
              </>}
            </Cot>
          </Scene>

          {/* 17 lịch sử commit */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="git log --oneline" lon="Đọc lên là thấy cả hành trình" />
            <Hang x={120} y={220} gap={12}>
              {(['Hàng rào', 'Lỗi 1', 'Lỗi 2', 'Test đỏ', 'Tính năng', 'Sửa theo review'] as const).map((t, i) => (
                <Hien key={t} a={at(17, 'hàng') + i * 12} flex><The a={at(17, 'hàng') + i * 12} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={26} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 18 áp dụng */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Hàng rào dữ liệu trước khi chạm mã', at(18, 'dựng')], ['2', 'Nêu hàm có sẵn trong prompt', at(18, 'nêu')], ['3', 'Cho Claude quyền dừng khi test sai', at(18, 'và')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 19 đến lượt bạn */}
          <Scene from={st(19)} to={en(19)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Hai lớp hàng rào', 'Thử độc lập đủ 4 trường hợp', at(19, 'một')], ['Một tính năng, test trước', 'Commit test đỏ rồi mới viết mã', at(19, 'hai', 2)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(19, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={40} c={U.teal}>Bài sau: Mini CRM, làm song song bằng worktree và chuyển dần sang TypeScript</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(19, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh lần chạy thật lấy từ bài học, đã rút gọn; dữ liệu trong dự án là dữ liệu giả.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
