// Video Thực chiến lập trình với Claude Code 17 (09/12/2026): "Code Review tự động", theo KICH-BAN-BAI-217.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Hai ảnh phiên chạy thật của bài (tìm lỗi, sửa và rà lại).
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
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Lenh, Tieu, TuMoi} from './KhungUD';
import {MONO} from './KhungCC';
import voJ from '../vo217.json';
import tlJ from '../timeline217.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 3], ['Chạy', 4, 6], ['Phiên thật', 7, 11], ['--fix và cho đội', 12, 14], ['Tự làm', 15, 17]] as const;
const A1 = 'bai217/01-code-review-tim-loi.webp';
const A2 = 'bai217/02-sua-va-ra-soat-lai.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai217Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const pv = (a: number, c: string, cmd: string, y: string) => (
    <Hien key={cmd} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 28px', borderLeft: `8px solid ${c}`}}>
      <span style={{width: 760, fontFamily: MONO, fontVariantLigatures: 'none', fontSize: 28, fontWeight: 700, color: c}}>{cmd}</span>
      <span style={{flex: 1, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: U.ink}}>{y}</span>
    </div></Hien>
  );
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 17 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Code Review tự động</H1></div>
            <Hang y={330} gap={24}>
              {([['🔍', 'Rà soát bằng /code-review', at(1, 'rà')], ['🧪', 'Tự kiểm, sửa, rà lại', at(1, 'tự')], ['👥', 'Code Review của Anthropic cho đội', at(1, 'biết')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 25 phút</Vien>
          </Scene>

          {/* 2 vấn đề */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Test xanh chưa đủ" lon="Đúng với điều test kiểm, không hơn" />
            <Hang x={120} y={220} gap={18}>
              <Hien a={st(2) + 10} flex><The a={st(2) + 10} c={TEAL} n="✓" t="Test xanh" s="Chỉ kiểm điều đã viết trong test" size={32} style={{minHeight: 150}} /></Hien>
              <Hien a={at(2, 'lệnh')} flex><The a={at(2, 'lệnh')} c={BLU} n="🔍" t="/code-review" s="Thêm một lượt rà trước khi mã rời máy" size={32} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 3 là gì */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Là gì" lon="/code-review (tên khác: /review)" />
            <Hang x={120} y={190} gap={14}>
              <Hien a={at(3, 'mọi')} flex><The a={at(3, 'mọi')} c={TEAL} n="🎟️" t="Mọi gói dùng được" s="Tính vào hạn mức như phần còn lại của phiên" size={28} ss={21} style={{minHeight: 150}} /></Hien>
              <Hien a={at(3, 'nó')} flex><The a={at(3, 'nó')} c={TIM} n="🤖" t="Subagent nền" s="Ngữ cảnh riêng · đọc CLAUDE.md" size={28} ss={21} style={{minHeight: 150}} /></Hien>
              <Hien a={at(3, 'và')} flex><The a={at(3, 'và')} c={RED} n="🐞" t="Lỗi đúng sai" s="Kết quả sai, sót trường hợp biên, lỗ hổng bảo mật" size={28} ss={21} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(3, 'subagent', 1)} tu="Subagent nền" nghia="Trợ lý phụ chạy song song, có ngữ cảnh riêng" x={120} y={400} w={1680} />
            <TuMoi a={at(3, 'trường', 1)} tu="Trường hợp biên" nghia="Dữ liệu ở rìa, như chuỗi rỗng hay ký tự lạ" x={120} y={560} w={1680} />
          </Scene>

          {/* 4 bước 1 */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1" lon="Làm một thay đổi nhỏ" />
            <Lenh a={at(4, 'tạo')} nhan="Tạo nhánh mới từ thuc-hanh" t="thong-bao-loi" x={120} y={190} w={1000} size={30} />
            <Hien a={at(4, 'tạo') + 20}><div style={{position: 'absolute', left: 120, top: 340, width: 1680, ...card, padding: '22px 30px', fontFamily: FONT, fontSize: 30, fontWeight: 600, color: U.ink, lineHeight: 1.45}}>“Đường dẫn tra đơn theo số điện thoại đang trả mảng rỗng khi số sai định dạng. Sửa để trả lỗi 400 kèm thông báo tiếng Việt. Thêm test.”</div></Hien>
            <Vien at={at(4, 'chạy')} x={960} y={560} c={TEAL} size={30}>npm test xanh → commit</Vien>
          </Scene>

          {/* 5 phạm vi */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 2" lon="Chọn phạm vi" />
            <Cot x={120} y={180} w={1680} gap={10}>
              {pv(at(5, 'gõ'), TEAL, '/code-review', 'Cả nhánh so với nhánh mặc định + chưa commit')}
              {pv(at(5, 'thêm'), BLU, '/code-review thuc-hanh...thong-bao-loi', 'Chỉ phần việc mới')}
              {pv(at(5, 'thêm', 1), TIM, '/code-review 1234', 'Một pull request theo số')}
              {pv(at(5, 'thêm', 2), CAM, '/code-review src/auth', 'Một thư mục')}
            </Cot>
          </Scene>

          {/* 6 phạm vi mặc định, mức công sức */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Không ghi phạm vi: cả nhánh so với nhánh mặc định + phần chưa commit" lon="Ghi rõ phạm vi, thêm mức công sức" />
            <Lenh a={at(6, 'thêm')} nhan="low: chỉ điều chắc nhất, ít báo nhầm · tới max" t="/code-review low thuc-hanh...thong-bao-loi" x={120} y={200} w={1300} size={34} />
            <TuMoi a={at(6, 'nhánh', 2)} tu="Nhánh mặc định" nghia="Nhánh chính của kho, thường tên là main" x={120} y={420} w={1680} />
          </Scene>

          {/* 7–8 phát hiện thật */}
          <Scene from={st(7)} to={en(8)}>
            <Anh src={A1} a={st(7) + 4} x={80} y={100} w={1100} h={792} iw={1100}>
              <Hl a={at(7, 'npm')} b={at(7, 'lệnh')} y={78} h={48} c={TEAL} />
              <Hl a={at(7, 'lệnh')} b={at(7, 'decode')} y={150} h={36} c={BLU} />
              <Hl a={at(7, 'decode')} b={at(8, 'nó')} y={250} h={190} c={CAM} />
              <Hl a={at(8, 'nó')} b={at(8, 'tự')} y={468} h={180} c={TIM} />
              <Hl a={at(8, 'tự')} y={675} h={80} c={RED} />
            </Anh>
            <div style={{position: 'absolute', left: 1240, top: 110}}><Nho size={28} c={TEAL}>Phiên thật · tiệm bánh</Nho><H1 size={40}>Test xanh vẫn có lỗi</H1></div>
            <Cot x={1240} y={230} w={600} gap={12}>
              {f < st(8) ? <>
                {hang(at(7, 'npm'), TEAL, '✓', 'npm test 25/25')}
                {hang(at(7, 'lệnh'), BLU, '1', 'Một phát hiện', 'src/server.js:20')}
                {hang(at(7, 'decode'), CAM, '!', 'decodeURIComponent', 'Không có try/catch → URIError')}
              </> : <>
                {hang(at(8, 'nó'), TIM, '2', 'Hai cách sửa', '“No fix was applied”')}
                {hang(at(8, 'tự'), RED, '✗', 'curl …/%E0/orders', 'Máy chủ dừng hẳn')}
                {hang(at(8, 'test'), CAM, '⚠', 'Lỗi ở dòng Claude tự thêm')}
              </>}
            </Cot>
            <TuMoi a={at(8, 'curl', 1)} tu="curl" nghia="Lệnh gửi request tới máy chủ ngay từ terminal" x={1240} y={640} w={600} />
          </Scene>

          {/* 9 ba nhóm */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3" lon="Kiểm phát hiện, chia ba nhóm" />
            <Hang x={120} y={190} gap={14}>
              {([['🛠️', 'Sửa ngay', 'Nhờ Claude sửa, nói rõ phát hiện nào', TEAL, at(9, 'sửa')], ['📝', 'Sửa sau', 'Ghi issue', CAM, at(9, 'sửa', 1)], ['🙅', 'Không đồng ý', 'Ghi lý do', RED, at(9, 'không')]] as const).map(([e, t, s, c, a]) => (
                <Hien key={t} a={a} flex><The a={a} c={c} n={e} t={t} s={s} size={30} ss={22} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(9, 'báo')} x={960} y={420} c={BLU} size={28}>Báo cáo ra tiếng Anh? Thêm vào CLAUDE.md: “Trả lời bằng tiếng Việt”</Vien>
          </Scene>

          {/* 10–11 sửa và rà lại */}
          <Scene from={st(10)} to={en(11)}>
            <Anh src={A2} a={st(10) + 4} x={80} y={100} w={1100} h={792} iw={1100}>
              <Hl a={at(10, 'claude')} b={at(10, 'curl')} y={155} h={155} c={TEAL} />
              <Hl a={at(10, 'curl')} b={at(11, 'rà')} y={338} h={58} c={TEAL} />
              <Hl a={at(11, 'rà')} b={at(11, 'nhưng')} y={420} h={80} c={BLU} />
              <Hl a={at(11, 'nhưng')} y={680} h={70} c={CAM} />
            </Anh>
            <div style={{position: 'absolute', left: 1240, top: 110}}><Nho size={28} c={TEAL}>Bước 4 · phiên thật</Nho><H1 size={40}>Sửa và rà lại</H1></div>
            <Cot x={1240} y={230} w={600} gap={12}>
              {f < st(11) ? <>
                {hang(at(10, 'claude'), TEAL, '✓', 'Bỏ decodeURIComponent', 'Thêm test · 26/26 đạt')}
                {hang(at(10, 'curl'), TEAL, '✓', 'Trả 400, thông báo tiếng Việt', 'Máy chủ vẫn chạy')}
              </> : <>
                {hang(at(11, 'rà'), BLU, '0', 'Không còn phát hiện', 'Cùng phạm vi')}
                {hang(at(11, 'nhưng'), CAM, '!', 'Not verified', 'Chưa chạy được test')}
                {hang(at(11, 'không', 1), RED, '▶', 'Bạn vẫn tự chạy npm test')}
              </>}
            </Cot>
          </Scene>

          {/* 12 --fix */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Cẩn thận" lon="Cờ --fix" />
            <Hang x={120} y={190} gap={14}>
              <Hien a={at(12, 'fix', 1)} flex><The a={at(12, 'fix', 1)} c={CAM} n="🛠️" t="--fix" s="Claude sửa luôn theo phát hiện" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(12, 'nhưng')} flex><The a={at(12, 'nhưng')} c={RED} n="⏪" t="/rewind không khôi phục được" s="Bản sửa của lượt rà nền không nằm trong mốc" size={30} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(12, 'commit')} x={960} y={400} c={TEAL} size={32}>✓ Commit trước khi chạy --fix</Vien>
            <Hang x={120} y={480} gap={14}>
              <Hien a={at(12, 'cờ', 1)} flex><The a={at(12, 'cờ', 1)} c={BLU} n="💬" t="--comment" s="Đăng lên pull request GitHub" size={28} ss={22} /></Hien>
              <Hien a={at(12, 'cờ', 2)} flex><The a={at(12, 'cờ', 2)} c={TIM} n="#" t="--max-findings <n>" s="Giới hạn số phát hiện" size={28} ss={22} /></Hien>
            </Hang>
          </Scene>

          {/* 13 Code Review của Anthropic */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Cho đội" lon="Code Review của Anthropic" />
            <div style={{position: 'absolute', left: 120, top: 180, width: 820}}>
              <Cot x={0} y={0} w={820} gap={10}>
                {hang(at(13, 'nhiều'), BLU, '🤖', 'Nhiều agent đọc, kiểm chứng', '🔴 Important · 🟡 Nit · 🟣 Pre-existing')}
                {hang(at(13, 'chỉ'), TIM, '👑', 'Chỉ gói Team, Enterprise', 'Owner bật trong cài đặt quản trị')}
              </Cot>
            </div>
            <div style={{position: 'absolute', left: 980, top: 180, width: 820}}>
              <Cot x={0} y={0} w={820} gap={10}>
                {hang(at(13, 'nó'), TEAL, '✓', 'Không chặn merge', 'Check run không bao giờ báo thất bại')}
                {hang(at(13, 'tính'), CAM, '💳', 'Token qua usage credits', 'Đặt trần chi tiêu tháng trước')}
              </Cot>
            </div>
            <TuMoi a={at(13, 'check', 1)} tu="Check run" nghia="Ô kết quả kiểm tra hiện trên pull request" x={120} y={520} w={1680} />
          </Scene>

          {/* 14 so sánh */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="So ba cách" lon="Chọn cách rà phù hợp" />
            <Hang x={120} y={190} gap={14}>
              {([['/code-review', 'Mọi gói', 'Không phải duy trì gì', TEAL, at(14, 'lệnh')], ['Workflow tự dựng', 'Ai có khóa hoặc token', 'Giữ file workflow, secret', BLU, at(14, 'workflow')], ['Code Review của Anthropic', 'Team, Enterprise', 'Chỉ cài đặt quản trị', TIM, at(14, 'code', 1)]] as const).map(([t, g, d, c, a]) => (
                <Hien key={t} a={a} flex><The a={a} c={c} n="▸" t={t} s={`${g} · ${d}`} size={30} ss={23} style={{minHeight: 170}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(15, 'lệnh')}><The a={at(15, 'lệnh')} c={RED} n="✗" t="“/code-review không báo gì nghĩa là mã an toàn”" s={f >= at(15, 'sai') ? 'Vẫn cần test và người duyệt' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'code', 1)}><The a={at(15, 'code', 1)} c={RED} n="✗" t="“Code Review của Anthropic duyệt hoặc chặn PR”" s={f >= at(15, 'sai', 1) ? 'Chỉ bình luận · người trong đội quyết định merge' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Ghi rõ phạm vi khi rà', at(16, 'ghi')], ['2', 'Tự tái hiện từng phát hiện trước khi sửa', at(16, 'tự')], ['3', 'Commit trước --fix', at(16, 'và')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Rà một thay đổi thật', '/code-review low · phạm vi rõ ràng', at(17, 'một')], ['Tái hiện, sửa, rà lại', 'Cùng phạm vi', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Làm việc song song với worktree</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh phiên chạy thật lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
