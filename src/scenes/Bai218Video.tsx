// Video Thực chiến lập trình với Claude Code 18 (09/12/2026): "Làm việc song song với worktree", theo KICH-BAN-BAI-218.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Hai ảnh phiên chạy thật của bài (hai phiên song song, gộp và dọn).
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
import voJ from '../vo218.json';
import tlJ from '../timeline218.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 4], ['Chuẩn bị', 5, 7], ['Hai phiên', 8, 11], ['Rà, gộp, dọn', 12, 16], ['Tự làm', 17, 19]] as const;
const A1 = 'bai218/01-hai-phien-song-song.webp';
const A2 = 'bai218/02-gop-va-don-dep.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai218Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 18 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Làm việc song song với worktree</H1></div>
            <Hang y={330} gap={24}>
              {([['⇉', 'Hai phiên song song', at(1, 'chạy')], ['📁', 'Mỗi phiên một worktree, một việc', at(1, 'mỗi')], ['🧹', 'Gộp về một nhánh, dọn dẹp', at(1, 'rồi')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 40 phút</Vien>
          </Scene>

          {/* 2 là gì */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Là gì" lon="Worktree: thư mục làm việc thứ hai" />
            <Hang x={120} y={210} gap={16}>
              <Hien a={at(2, 'hai')} flex><The a={at(2, 'hai')} c={RED} n="✗" t="Hai phiên, một thư mục" s="Ghi đè file của nhau" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(2, 'worktree')} flex><The a={at(2, 'worktree')} c={TEAL} n="📁" t="Mỗi phiên một worktree" s="File và nhánh riêng" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(2, 'nhưng')} flex><The a={at(2, 'nhưng')} c={BLU} n="🔗" t="Chung lịch sử commit" s="Không tốn gấp đôi chỗ" size={30} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(2, 'worktree') + 10} tu="Worktree" nghia="Thư mục làm việc thứ hai của cùng kho mã Git, có file và nhánh riêng" x={120} y={420} w={1680} />
          </Scene>

          {/* 3–4 nên / không nên */}
          <Scene from={st(3)} to={en(4)}>
            <Tieu a={st(3) + 4} nho="Chọn việc để làm song song" lon="Nên và không nên" />
            <div style={{position: 'absolute', left: 120, top: 180, width: 820}}>
              <Cot x={0} y={0} w={820} gap={10}>
                {hang(at(3, 'hai'), TEAL, '✓', 'Hai việc sửa file khác nhau', 'Lỗi ở src/routes · mục README')}
                {hang(at(3, 'một'), TEAL, '✓', 'Tính năng + test phần đã ổn định')}
                {hang(at(3, 'hoặc'), TEAL, '✓', 'Thử hai cách cho cùng vấn đề')}
              </Cot>
            </div>
            <div style={{position: 'absolute', left: 980, top: 180, width: 820}}>
              <Cot x={0} y={0} w={820} gap={10}>
                {hang(at(4, 'hai'), RED, '✗', 'Cùng sửa một file, một hàm')}
                {hang(at(4, 'việc', 1), RED, '✗', 'Việc sau cần kết quả việc trước')}
                {hang(at(4, 'hoặc'), RED, '✗', 'Chưa kịp duyệt phiên trước')}
              </Cot>
            </div>
            <Hang x={120} y={560} gap={14}>
              <Hien a={at(4, 'hai', 1)} flex><The a={at(4, 'hai', 1)} c={CAM} n="2" t="Hai phiên là đủ" s="Tốn hạn mức nhanh gấp đôi" size={26} ss={21} /></Hien>
              <Hien a={at(4, 'chỉ')} flex><The a={at(4, 'chỉ')} c={TIM} n="🔎" t="Chỉ tìm hiểu, không sửa" s="Dùng subagent là đủ" size={26} ss={21} /></Hien>
            </Hang>
          </Scene>

          {/* 5 gitignore */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · chuẩn bị một lần" lon="Thêm vào .gitignore" />
            <Code x={120} y={190} w={800} file=".gitignore (thêm dòng)" lines={['.claude/worktrees/']} from={at(5, 'thêm')} size={32} />
            <Vien at={at(5, 'để')} x={1360} y={280} c={TEAL} size={28}>git status ở thư mục chính sạch</Vien>
            <TuMoi a={at(5, 'gitignore', 1)} tu=".gitignore" nghia="Danh sách file mà Git bỏ qua, không theo dõi" x={120} y={460} w={1680} />
          </Scene>

          {/* 6 worktreeinclude */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Chép file bị Git bỏ qua" lon=".worktreeinclude" />
            <Code x={120} y={190} w={800} file=".worktreeinclude" lines={['.env', 'CLAUDE.local.md']} from={at(6, 'ghi')} size={32} />
            <Cot x={1000} y={190} w={800} gap={12}>
              {hang(at(6, 'để'), TEAL, '⇢', 'Claude Code tự chép sang worktree mới')}
              {hang(at(6, 'worktree', 2), RED, '!', 'Worktree mới không có sẵn .env')}
            </Cot>
          </Scene>

          {/* 7 baseRef */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Đã đẩy lên GitHub, main còn lỗi?" lon="Tách worktree từ chỗ bạn đang đứng" />
            <Code x={120} y={200} w={1000} file=".claude/settings.json" lines={['{ "worktree": { "baseRef": "head" } }']} from={at(7, 'thêm')} size={32} />
            <Vien at={at(7, 'rồi')} x={960} y={420} c={TEAL} size={30}>✓ Commit · git status sạch · có .worktreeinclude</Vien>
          </Scene>

          {/* 8 hai lệnh */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 2" lon="Mở hai phiên" />
            <Lenh a={at(8, 'terminal')} nhan="Terminal 1" t="claude --worktree bao-gia" x={120} y={190} w={820} size={32} />
            <Lenh a={at(8, 'terminal', 1)} nhan="Terminal 2" t="claude --worktree tai-lieu-api" x={980} y={190} w={820} size={32} />
            <Cot x={120} y={380} w={1680} gap={12}>
              {hang(at(8, 'mỗi'), BLU, '📁', 'Tạo .claude/worktrees/<tên>/', 'Trên nhánh mới worktree-<tên> · -w là viết tắt')}
              {hang(at(8, 'npm'), CAM, '📦', 'npm install lại trong worktree mới', 'Nếu dự án có thư viện')}
            </Cot>
          </Scene>

          {/* 9 hai yêu cầu */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Mỗi phiên một việc" lon="Ghi rõ được sửa file nào" />
            <Hang x={120} y={190} gap={16}>
              <Hien a={at(9, 'phiên')} flex><The a={at(9, 'phiên')} c={TEAL} n="1" t="Chặn số lượng sai ở báo giá" s="Chỉ sửa src/routes, src/services, src/lib và test" size={30} ss={22} style={{minHeight: 170}} /></Hien>
              <Hien a={at(9, 'phiên', 1)} flex><The a={at(9, 'phiên', 1)} c={BLU} n="2" t="Viết mục API trong README" s="Chỉ sửa README.md · lấy từ mã thật" size={30} ss={22} style={{minHeight: 170}} /></Hien>
            </Hang>
            <Vien at={at(9, 'mỗi')} x={960} y={430} c={CAM} size={28}>Cả hai: chưa commit</Vien>
          </Scene>

          {/* 10–11 hai phiên thật */}
          <Scene from={st(10)} to={en(11)}>
            <Anh src={A1} a={st(10) + 4} x={80} y={100} w={1100} h={799} iw={1100}>
              <Hl a={at(10, 'hai')} b={at(10, 'ở')} y={76} h={198} c={TEAL} />
              <Hl a={at(10, 'ở')} b={at(10, 'trong')} y={322} h={113} c={BLU} />
              <Hl a={at(10, 'trong')} b={at(11, 'phiên')} y={435} h={113} c={TIM} />
              <Hl a={at(11, 'phiên')} b={at(11, 'phiên', 1)} y={569} h={84} c={TEAL} />
              <Hl a={at(11, 'phiên', 1)} b={at(11, 'sau')} y={653} h={57} c={RED} />
              <Hl a={at(11, 'sau')} y={710} h={56} c={TEAL} />
            </Anh>
            <div style={{position: 'absolute', left: 1240, top: 110}}><Nho size={28} c={TEAL}>Lần chạy thật · tiệm bánh</Nho><H1 size={40}>Hai phiên cùng lúc</H1></div>
            <Cot x={1240} y={230} w={600} gap={12}>
              {f < st(11) ? <>
                {hang(at(10, 'hai'), TEAL, '⇉', 'Hai terminal, hai worktree')}
                {hang(at(10, 'ở'), BLU, '📋', 'git worktree list', 'Thêm hai thư mục, mỗi cái một nhánh')}
                {hang(at(10, 'trong'), TIM, '✓', '.env có sẵn', 'Nhờ .worktreeinclude')}
              </> : <>
                {hang(at(11, 'phiên'), TEAL, '2', 'Phiên 2 xong sau 65 giây')}
                {hang(at(11, 'phiên', 1), RED, '⏸', 'Phiên 1 chạm hạn mức 5 giờ', 'Việc dở vẫn nằm trong thư mục riêng')}
                {hang(at(11, 'sau'), TEAL, '▶', 'claude --resume trong worktree', '29/29 test đạt')}
              </>}
            </Cot>
          </Scene>

          {/* 12 rà soát */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 3" lon="Rà soát trong từng worktree" />
            <Lenh a={at(12, 'rồi')} nhan="Nhờ Claude commit, rồi chỉ rà việc mới" t="/code-review thuc-hanh...worktree-bao-gia" x={120} y={190} w={1300} size={34} />
            <Vien at={at(12, 'xử')} x={960} y={400} c={TEAL} size={30}>Xử lý phát hiện → chạy test → commit tiếp</Vien>
          </Scene>

          {/* 13–16 gộp và dọn */}
          <Scene from={st(13)} to={en(16)}>
            <Anh src={A2} a={st(13) + 4} x={80} y={100} w={1100} h={780} iw={1100}>
              <Hl a={at(13, 'lần')} b={at(13, 'nhánh', 3)} y={104} h={141} c={TEAL} />
              <Hl a={at(13, 'nhánh', 3)} b={at(13, 'hai', 1)} y={246} h={85} c={BLU} />
              <Hl a={at(13, 'hai', 1)} b={at(14, 'gặp')} y={332} h={55} c={TEAL} />
              <Hl a={at(16, 'git')} b={at(16, 'chắc')} y={407} h={56} c={RED} />
              <Hl a={at(16, 'chắc')} b={at(16, 'rồi', 1)} y={493} h={112} c={CAM} />
              <Hl a={at(16, 'rồi', 1)} b={at(16, 'cuối')} y={605} h={85} c={TIM} />
              <Hl a={at(16, 'cuối')} y={691} h={55} c={TEAL} />
            </Anh>
            <div style={{position: 'absolute', left: 1240, top: 110}}><Nho size={28} c={TEAL}>Bước 4 · lần chạy thật</Nho><H1 size={40}>Gộp và dọn</H1></div>
            <Cot x={1240} y={230} w={600} gap={12}>
              {f < st(14) ? <>
                {hang(at(13, 'ở'), BLU, '⌂', 'Thư mục chính, nhánh thuc-hanh', 'git merge --no-edit worktree-…')}
                {hang(at(13, 'lần'), TEAL, '1', 'bao-gia: gộp thẳng, 3 file')}
                {hang(at(13, 'nhánh', 3), BLU, '2', 'tai-lieu-api: README.md')}
                {hang(at(13, 'hai', 1), TEAL, '✓', 'npm test 29/29')}
              </> : f < st(15) ? <>
                {hang(at(14, 'gặp'), CAM, '⚔', 'Xung đột', 'Nhờ Claude ở thư mục chính giải quyết, giữ cả hai, chạy test')}
                {hang(at(14, 'gặp') + 40, TEAL, '👀', 'Rồi tự đọc diff')}
              </> : f < st(16) ? <>
                {hang(at(15, 'không'), TEAL, '🗑', 'Không có thay đổi', 'Claude tự xóa worktree')}
                {hang(at(15, 'còn'), RED, '!', 'Còn commit chưa gộp', 'Claude hỏi giữ hay xóa → chọn giữ')}
              </> : <>
                {hang(at(16, 'git'), RED, '✗', 'cannot remove a locked working tree')}
                {hang(at(16, 'chắc'), CAM, '🔓', 'git worktree unlock', 'Khi chắc không còn phiên nào mở')}
                {hang(at(16, 'rồi', 1), TIM, '✂', 'git branch -d', 'Chỉ xóa nhánh đã gộp')}
                {hang(at(16, 'cuối'), TEAL, '✓', 'Chỉ còn thư mục chính')}
              </>}
            </Cot>
            {f >= at(13, 'merge', 1) && f < st(14) + 0 && <TuMoi a={at(13, 'merge', 1)} tu="Merge" nghia="Gộp các commit của nhánh khác vào nhánh đang đứng" x={1240} y={720} w={600} />}
            {f >= st(14) && f < st(15) && <TuMoi a={at(14, 'xung', 1)} tu="Xung đột" nghia="Hai nhánh sửa cùng một chỗ, Git không tự chọn được" x={1240} y={560} w={600} />}
          </Scene>

          {/* 17 hiểu lầm */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(17, 'worktree')}><The a={at(17, 'worktree')} c={RED} n="✗" t="“Worktree là bản sao toàn bộ kho mã”" s={f >= at(17, 'sai') ? 'Dùng chung lịch sử Git, chỉ file đang làm là riêng' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(17, 'mở')}><The a={at(17, 'mở')} c={RED} n="✗" t="“Hai terminal cùng thư mục là đủ song song”" s={f >= at(17, 'sai', 1) ? 'Hai phiên ghi đè file của nhau' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(17, 'worktree', 1)}><The a={at(17, 'worktree', 1)} c={RED} n="✗" t="“Worktree mới có sẵn .env”" s={f >= at(17, 'sai', 2) ? 'Cần .worktreeinclude hoặc tự chép' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 18 áp dụng */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Đoán chỗ đụng nhau trước', at(18, 'đoán')], ['2', 'Gộp xong: chạy toàn bộ test, kiểm kiểu', at(18, 'gộp')], ['3', 'Khai báo file bị bỏ qua trong .worktreeinclude', at(18, 'và', 1)]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 19 đến lượt bạn */}
          <Scene from={st(19)} to={en(19)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Hai việc, hai worktree', 'Sửa file khác nhau · chạy song song', at(19, 'một')], ['Gộp, test, dọn sạch', 'worktree list chỉ còn thư mục chính', at(19, 'gộp')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(19, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Claude Agent SDK, chạy Claude Code bằng mã</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(19, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh lần chạy thật lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
