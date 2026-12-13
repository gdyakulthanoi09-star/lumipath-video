// Video Thực chiến lập trình với Claude Code 22 (09/12/2026): "Dự án thực tế: Mini CRM, làm song song bằng worktree và chuyển dần sang TypeScript", theo KICH-BAN-BAI-222.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Bốn ảnh lần chạy thật của bài.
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
import voJ from '../vo222.json';
import tlJ from '../timeline222.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Chia việc', 1, 4], ['Hook kiểu', 5, 6], ['Hai phiên', 7, 9], ['Gộp', 10, 12], ['Hook, dọn, tự làm', 13, 18]] as const;
const A = (n: string) => `bai222/${n}.webp`;
const CFG = [
  '"PostToolUse": [',
  '  {',
  '    "matcher": "Edit|Write",',
  '    "hooks": [',
  '      { "type": "command", "command": "node \\"$CLAUDE_PROJECT_DIR/.claude/hooks/kiem-tra-kieu.js\\"" }',
  '    ]',
  '  }',
  ']',
];

export type VideoProps = {mcDebug?: boolean};
export const Bai222Video: React.FC<VideoProps> = ({mcDebug = false}) => {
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
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 22 · Dự án thực tế</Nho><H1 size={48}>Mini CRM: song song bằng worktree, chuyển dần sang TypeScript</H1></div>
            <Hang y={330} gap={20}>
              {([['⇉', 'Hai phiên song song', at(1, 'giao')], ['🔀', 'Gộp hai nhánh', at(1, 'gộp')], ['🕳️', 'Bắt lỗi Git không báo', at(1, 'bắt')], ['🪝', 'Hook kiểm tra kiểu', at(1, 'và')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'khoảng')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 2 giờ · chia 2 buổi</Vien>
          </Scene>

          {/* 2 vấn đề */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Làm song song nhanh hơn" lon="Nhưng mỗi phiên không biết phiên kia làm gì" />
            <Vien at={at(2, 'bài')} x={960} y={250} c={CAM} size={32}>Bài học chính nằm ở bước gộp</Vien>
            <Hang x={120} y={340} gap={16}>
              <Hien a={at(2, 'cần')} flex><The a={at(2, 'cần')} c={TEAL} n="✓" t="Mini CRM xong phần một" s="30 test xanh" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              <Hien a={at(2, 'cần') + 25} flex><The a={at(2, 'cần') + 25} c={BLU} n="⬢" t="Node.js 22.18 trở lên" s="Chạy thẳng file .ts" size={30} ss={22} style={{minHeight: 140}} /></Hien>
            </Hang>
          </Scene>

          {/* 3–4 chia việc */}
          <Scene from={st(3)} to={en(4)}>
            <Tieu a={st(3) + 4} nho="Bước 1" lon="Chia việc, đoán chỗ đụng nhau" />
            <Hang x={120} y={190} gap={16}>
              <Hien a={at(3, 'phiên')} flex><The a={at(3, 'phiên')} c={BLU} n="A" t="ts-lib" s="phone.js, dates.js → TypeScript" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              <Hien a={at(3, 'phiên', 1)} flex><The a={at(3, 'phiên', 1)} c={TEAL} n="B" t="xuat-csv" s="npm run xuat · tùy chọn che số" size={30} ss={22} style={{minHeight: 140}} /></Hien>
            </Hang>
            {f < st(4) ? <TuMoi a={at(3, 'typescript', 1)} tu="TypeScript" nghia="JavaScript có thêm khai báo kiểu, để máy bắt lỗi sai kiểu trước khi chạy" x={120} y={400} w={1680} /> : (
              <Cot x={120} y={380} w={1680} gap={10}>
                {hang(at(4, 'câu'), CAM, '?', 'Có đụng cùng file, hay đổi tên file của nhau?')}
                {hang(at(4, 'một'), RED, '1', 'Cả hai thêm dòng vào scripts của package.json')}
                {hang(at(4, 'hai', 3), RED, '2', 'B cần maskPhone trong phone.js', 'File mà A sắp đổi thành phone.ts')}
              </Cot>
            )}
          </Scene>

          {/* 5–6 hook kiểm tra kiểu */}
          <Scene from={st(5)} to={en(6)}>
            <Tieu a={st(5) + 4} nho="Bước 2" lon="Hook kiểm tra kiểu" />
            {f < st(6) ? <>
              <Cot x={120} y={190} w={1680} gap={10}>
                {hang(at(5, 'sau'), BLU, '✎', 'Sửa file .ts → chạy tsc --noEmit')}
                {hang(at(5, 'sau') + 40, RED, '2', 'Có lỗi kiểu → báo lại Claude', 'Mã thoát 2')}
                {hang(at(5, 'hook', 2), TEAL, '…', 'Chưa có tsconfig.json → đứng yên')}
              </Cot>
              <TuMoi a={at(5, 'kiểm', 1)} tu="Kiểm tra kiểu" nghia="Trình biên dịch soát xem dữ liệu có đúng kiểu đã khai báo không" x={120} y={520} w={1680} />
            </> : <>
              <Code x={120} y={190} w={1300} file=".claude/settings.json (thêm vào mục hooks)" lines={CFG} from={at(6, 'gắn')} size={22} />
              <Vien at={at(6, 'rồi')} x={960} y={560} c={CAM} size={30}>Commit .claude/ trước khi mở worktree</Vien>
            </>}
          </Scene>

          {/* 7–8 hai prompt */}
          <Scene from={st(7)} to={en(8)}>
            <Tieu a={st(7) + 4} nho="Bước 3" lon="Mở hai phiên, mỗi phiên một worktree" />
            <Hang x={120} y={190} gap={16}>
              <Hien a={at(7, 'prompt')} flex><The a={at(7, 'prompt')} c={BLU} n="A" t="claude --worktree ts-lib" s="Cú pháp xóa được · typescript làm devDependency · script typecheck · không đổi hành vi" size={28} ss={21} style={{minHeight: 190}} /></Hien>
              <Hien a={at(7, 'prompt', 1)} flex><The a={at(7, 'prompt', 1)} c={TEAL} n="B" t="claude --worktree xuat-csv" s="Test trước · xuất xong nhập lại ra cùng danh bạ · chỉ sửa package.json" size={28} ss={21} style={{minHeight: 190}} /></Hien>
            </Hang>
            <Vien at={at(8, 'phiên')} x={960} y={470} c={RED} size={28}>npm i -D typescript @types/node: đọc kỹ tên gói rồi mới duyệt</Vien>
          </Scene>

          {/* 9 hai phiên thật */}
          <Scene from={st(9)} to={en(9)}>
            <Anh src={A('01-hai-phien')} a={st(9) + 4} x={80} y={120} w={1100} h={572} iw={1100}>
              <Hl a={at(9, 'phiên')} b={at(9, 'phiên', 1)} y={73} h={173} c={BLU} />
              <Hl a={at(9, 'phiên', 1)} b={at(9, 'worktree')} y={264} h={143} c={TEAL} />
              <Hl a={at(9, 'worktree')} y={425} h={115} c={TIM} />
            </Anh>
            {ben('Lần chạy thật', 'Hai phiên song song')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(9, 'phiên'), BLU, 'A', '.ts · 30 test · typecheck sạch')}
              {hang(at(9, 'phiên', 1), TEAL, 'B', 'Test đỏ trước · 36 test đạt')}
              {hang(at(9, 'worktree'), TIM, '⑂', 'Hai worktree, hai nhánh')}
              {hang(at(9, 'hết'), CAM, '■', 'Hết buổi 1')}
            </Cot>
          </Scene>

          {/* 10–12 gộp */}
          <Scene from={st(10)} to={en(12)}>
            <Anh src={A('02-gop-va-loi-import')} a={st(10) + 4} x={80} y={150} w={1100} h={488} iw={1100}>
              <Hl a={at(11, 'lần')} b={at(11, 'rồi')} y={122} h={115} c={CAM} />
              <Hl a={at(11, 'rồi')} b={at(11, 'claude', 1)} y={235} h={58} c={RED} />
              <Hl a={at(11, 'claude', 1)} b={at(11, 'sửa', 1)} y={369} h={85} c={BLU} />
              <Hl a={at(11, 'sửa', 1)} b={st(12)} y={292} h={58} c={TEAL} />
            </Anh>
            {ben('Bước 4 · lần chạy thật', 'Gộp hai nhánh')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {f < st(11) ? <>
                {hang(at(10, 'thoát'), TIM, '⏏', 'Thoát hai phiên, chọn giữ worktree')}
                {hang(at(10, 'ở'), BLU, '🔀', 'ts-lib trước, xuat-csv sau', 'Giữ cả hai · chạy test, typecheck · không push')}
              </> : f < st(12) ? <>
                {hang(at(11, 'lần'), CAM, '⚔', 'package.json xung đột', 'Git báo · giữ cả hai script')}
                {hang(at(11, 'rồi'), RED, '✗', 'ERR_MODULE_NOT_FOUND', 'B vẫn import phone.js')}
                {hang(at(11, 'git'), BLU, '?', 'Git không báo', 'Hai nhánh sửa hai file khác nhau')}
                {hang(at(11, 'sửa', 1), TEAL, '36', 'Sửa import, commit riêng')}
              </> : <>
                {hang(at(12, 'gộp'), TEAL, '✓', 'Gộp xong: chạy lại toàn bộ test, typecheck')}
                {hang(at(12, 'lỗi'), RED, '!', 'Lỗi Git không báo mới nguy hiểm')}
              </>}
            </Cot>
          </Scene>

          {/* 13–15 hook bắt gì, sót gì */}
          <Scene from={st(13)} to={en(15)}>
            {f < st(14) ? <>
              <Tieu a={st(13) + 4} nho="Bước 5" lon="Hook bắt được gì, sót gì" />
              <Cot x={120} y={200} w={1680} gap={10}>
                {hang(at(13, 'lần'), CAM, '1', 'Đổi tên hàm: Claude dùng một lệnh sed', 'Test xanh')}
                {hang(at(13, 'nhưng'), RED, '✗', 'Hook không chạy lần nào', 'sed đi qua Bash, hook chỉ nghe Edit và Write')}
              </Cot>
              <TuMoi a={at(13, 'sed', 2)} tu="sed" nghia="Lệnh sửa chữ hàng loạt trong file từ dòng lệnh" x={120} y={460} w={1680} />
            </> : <>
              <Anh src={A('03-hook-bat-loi-kieu')} a={st(14) + 4} x={80} y={130} w={1100} h={544} iw={1100}>
                <Hl a={at(14, 'ngay')} b={at(14, 'sửa', 2)} y={179} h={114} c={RED} />
                <Hl a={at(14, 'sửa', 2)} b={st(15)} y={406} h={30} c={TEAL} />
                <Hl a={at(14, 'đó')} b={at(14, 'sửa', 2)} y={452} h={59} c={BLU} />
              </Anh>
              {ben('Lần 2 · dùng Edit', 'Hook bắt lỗi kiểu')}
              <Cot x={1240} y={230} w={600} gap={12}>
                {f < st(15) ? <>
                  {hang(at(14, 'ngay'), RED, '!', 'TS2724 ngay sau lần sửa đầu', 'export-csv còn gọi tên cũ')}
                  {hang(at(14, 'đó'), BLU, '…', 'Trạng thái dở dang', 'Hook đang chạy đúng')}
                  {hang(at(14, 'sửa', 2), TEAL, '36', 'Sửa tiếp, 36 test đạt')}
                </> : <>
                  {hang(at(15, 'hook'), CAM, '🪝', 'Hook là trợ thủ, không phải bảo đảm', 'Tự chạy typecheck và test')}
                  {hang(at(15, 'ghi'), BLU, '📄', 'CLAUDE.md: sửa bằng Edit, Write', 'Không sed, không script sửa hàng loạt')}
                </>}
              </Cot>
            </>}
          </Scene>

          {/* 16 dọn */}
          <Scene from={st(16)} to={en(16)}>
            <Anh src={A('04-don-worktree')} a={st(16) + 4} x={80} y={130} w={1100} h={561} iw={1100}>
              <Hl a={at(16, 'remove')} b={at(16, 'xóa')} y={103} h={57} c={RED} />
              <Hl a={at(16, 'xóa') - 30} b={at(16, 'worktree', 2)} y={160} h={142} c={CAM} />
              <Hl a={at(16, 'worktree', 2)} y={357} h={173} c={TEAL} />
            </Anh>
            {ben('Bước 6 · lần chạy thật', 'Dọn worktree')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(16, 'thoát'), TIM, '⏏', 'Thoát mọi phiên trước')}
              {hang(at(16, 'remove'), RED, '🔒', 'locked: claude session', 'unlock rồi remove')}
              {hang(at(16, 'xóa'), CAM, '✂', 'git branch -d', 'Chỉ nhánh đã gộp')}
              {hang(at(16, 'worktree', 2), TEAL, '✓', 'Còn thư mục chính · test, typecheck sạch')}
            </Cot>
          </Scene>

          {/* 17 áp dụng */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Đoán chỗ đụng nhau trước khi chia việc', at(17, 'đoán')], ['2', 'Commit .claude/ trước khi mở worktree', at(17, 'commit')], ['3', 'Chuyển TypeScript từng phần', at(17, 'và')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 18 đến lượt bạn */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Hai phiên, gộp, kiểm lại', 'Chạy toàn bộ test và typecheck', at(18, 'một')], ['Thử hook kiểm tra kiểu', 'Đổi tên một hàm qua Edit', at(18, 'hai', 2)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(18, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={40} c={U.teal}>Bài sau: Bộ công cụ cho đội (phần một), viết MCP server và đóng gói plugin</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh lần chạy thật lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
