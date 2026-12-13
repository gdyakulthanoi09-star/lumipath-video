// Video Thực chiến lập trình với Claude Code 7 (09/12/2026): "Quy trình bốn nhịp", theo KICH-BAN-BAI-207.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Bốn pha phát lại lần chạy thật 09/12/2026 (D:\lp-chay-thu\ghi\b207-*).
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
import {card, Cot, Giua, Hang, Hien, Lenh, Tieu, TuMoi} from './KhungUD';
import {Code, dong, Term} from './KhungCC';
import voJ from '../vo207.json';
import tlJ from '../timeline207.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Giao việc', 1, 4], ['Explore', 5, 6], ['Plan', 7, 10], ['Code', 11, 13], ['Commit', 14, 15], ['Tự làm', 16, 18]] as const;
const TT = 'claude -p · tiem-banh · lần chạy thật 09/12/2026';
const DIFF = ['src/lib/validate.js', '+ export const NOTE_MAX = 200;', "+ if (input.note !== undefined && input.note !== null) {", "+   if (typeof input.note !== 'string') errors.push('Ghi chú phải là chuỗi ký tự');", '+   else if (input.note.length > NOTE_MAX) errors.push(`Ghi chú không được quá ${NOTE_MAX} ký tự`);', '+ }', 'src/services/order-service.js', '+ const note = input.note?.trim();', '+ if (note) order.note = note;'];
const MSG = ['Them ghi chu cho don hang', '', '- validate.js: ghi chu (note) khong bat buoc, phai la chuoi,', '  toi da NOTE_MAX = 200 ky tu', '- order-service.js: cat khoang trang dau/cuoi; chi luu truong note', '  khi co noi dung, don khong ghi chu giu nguyen dang cu', '- Them test cho validate va createOrder (luu va tra lai theo so', '  dien thoai, qua 200 ky tu, khong co note)'];

export type VideoProps = {mcDebug?: boolean};
export const Bai207Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const T1 = dong([
    [st(6) + 4, '⏸ plan mode', 'dim'],
    [st(6) + 6, '> Tôi sắp thêm trường ghi chú (note) cho đơn hàng. Trước khi sửa gì, trả lời: 1. … file nào? 2. … kiểm dữ liệu đầu vào bằng cách nào? 3. Lệnh chạy test? Chưa sửa file nào.', 'you'],
    [at(6, 'tìm'), '● Glob({src,test,testing}/**/*.js)', 'tool'],
    [at(6, 'đọc'), '● Read(src/services/order-service.js)', 'tool'],
    [at(6, 'validate'), '● Read(src/lib/validate.js)', 'tool'],
    [at(6, 'route'), '● Read(src/routes/orders.js)', 'tool'],
    [at(6, 'nó'), 'Tôi chưa sửa file nào. Trả lời ba câu:', 'claude'],
    [at(6, 'đơn', 1), '1. src/services/order-service.js: hàm createOrder (dòng 23) … Trường note sẽ được thêm vào object order này.', 'claude'],
    [at(6, 'dữ'), '2. src/lib/validate.js, hàm validateOrderInput(input): trả về mảng thông báo lỗi bằng tiếng Việt. Mảng rỗng nghĩa là dữ liệu hợp lệ.', 'claude'],
    [at(6, 'lệnh'), '3. npm test   ·   node --test test/validate.test.js', 'ok'],
    [at(6, 'sáu'), '6 lượt · khoảng 16 giây · git status: không file nào bị sửa', 'dim'],
  ]);
  const T2 = dong([
    [st(8) + 4, '● Bash(ls -R src test testing public … cat src/services/order-service.js src/lib/validate.js)', 'tool'],
    [st(8) + 8, '● Bash(cat test/validate.test.js test/order-service.test.js src/routes/orders.js …)', 'tool'],
    [st(8) + 12, '● Bash(npm test 2>&1 | grep …)', 'tool'],
    [at(8, 'sửa'), 'File sẽ sửa: 1. src/lib/validate.js: thêm NOTE_MAX = 200 … 2. src/services/order-service.js: lưu note đã bỏ khoảng trắng thừa … 3. test/validate.test.js và test/order-service.test.js: chỉ thêm test mới, không sửa test cũ.', 'claude'],
    [at(8, 'thứ'), 'Thứ tự: validate → order-service → thêm test → chạy test.', 'claude'],
    [at(8, 'bảy'), 'Test sẽ thêm: đúng 200 ký tự → không có lỗi · 201 ký tự → 1 lỗi · note là số → lỗi · đơn không có ghi chú → không có trường note …', 'claude'],
    [at(9, 'claude'), 'Cần anh/chị quyết trước: npm test hiện đang đỏ sẵn ở 2 test giá combo … Vì vậy chỉ thêm note thì npm test vẫn không xanh hết.', 'err'],
    [at(9, 'claude') + 30, 'Cho tôi biết có làm theo kế hoạch này không, và có cần sửa luôn 2 test giá đang đỏ không.', 'you'],
    [at(9, 'đây'), '6 lượt · khoảng 45 giây · không sửa file nào', 'dim'],
  ]);
  const T3 = dong([
    [st(12) + 4, '> Làm theo @PLAN.md. Chạy test sau khi sửa, đỏ thì tự sửa.', 'you'],
    [st(12) + 30, '● Read(src/lib/validate.js) · Read(src/services/order-service.js) · Read(test/…) ×2', 'tool'],
    [st(12) + 40, '● Edit(src/lib/validate.js) ×2 · Edit(src/services/order-service.js)', 'tool'],
    [st(12) + 48, '● Edit(test/validate.test.js) · Edit(test/order-service.test.js)', 'tool'],
    [at(12, 'powershell'), '● PowerShell(npm test)', 'tool'],
    [at(12, 'powershell') + 6, '  ⎿  … requires approval: npm test', 'err'],
    [at(12, 'claude'), '● Bash(npm test 2>&1 | grep -E "^(✔|✖|ℹ)"; git diff --stat …)', 'tool'],
    [at(12, 'kết'), '  ⎿  4 files changed, 48 insertions(+) · ℹ tests 28 · ℹ pass 26 · ℹ fail 2', 'ok'],
    [at(12, 'hai', 2), '2 test đỏ còn lại đúng là 2 test giá combo cũ mà kế hoạch cho phép đỏ ("mua 7 cái", "mua 10 cái").', 'claude'],
    [at(13, 'claude'), 'Chưa làm: bước thử tay POST /api/orders … ghi chú 201 ký tự phải trả về 400, ghi chú hợp lệ phải trả về 201. … việc route trả đúng mã 400/201 thì chưa ai thử.', 'err'],
    [at(13, 'báo'), '15 lượt · khoảng 46 giây', 'dim'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 7 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Quy trình bốn nhịp: tìm hiểu, lên kế hoạch, viết mã, commit</H1></div>
            <Hang y={330} gap={16}>
              {([['🔎', 'Explore', 'Tìm hiểu', at(1, 'tìm')], ['📋', 'Plan', 'Lên kế hoạch', at(1, 'lên')], ['✏️', 'Code', 'Viết mã', at(1, 'viết')], ['✅', 'Commit', 'Lưu thay đổi', at(1, 'commit')]] as const).map(([e, t, s2, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={e} t={t} s={s2} size={34} ss={24} style={{minHeight: 140}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={560} c={TEAL} size={30}>Ví dụ: thêm trường ghi chú cho đơn hàng Tiệm bánh · khoảng 35 phút</Vien>
          </Scene>

          {/* 2 bản giao việc */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Viết như giao cho kỹ sư giỏi mới vào đội" lon="Câu lệnh khác bản giao việc" />
            <Cot x={160} y={200} w={1600} gap={14}>
              {hang(at(2, 'thêm'), RED, '✗', '“Thêm mã giảm giá”', 'Một câu lệnh')}
              {hang(at(2, 'thêm', 1), TEAL, '✓', '“Thêm mã giảm giá theo phần trăm, không áp cho hàng đã giảm, có test cho 3 trường hợp biên”', 'Một bản giao việc')}
            </Cot>
            <TuMoi a={at(2, 'trường', 1)} tu="Trường hợp biên" nghia="Tình huống ở mép: rỗng, số âm, vượt giới hạn" x={160} y={520} w={1600} />
          </Scene>

          {/* 3 ba câu */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Yêu cầu tốt trả lời" lon="Ba câu" />
            {([['📄', 'Đọc file nào?', 'src/services/pricing.js, test/pricing.test.js', BLU, at(3, 'đọc')], ['🚧', 'Ràng buộc gì?', 'Không thêm thư viện; không sửa test', TIM, at(3, 'ràng')], ['🏁', 'Thế nào là xong?', 'npm test xanh hết, có test trường hợp biên', TEAL, at(3, 'thế')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={190} w={540} h={340} from={a} a={a} c={c} e={e} t={t} s={s2} size={34} es={76} />
            ))}
            <Vien at={at(3, 'logic')} x={960} y={600} c={CAM} size={28}>Ví dụ vào → ra: mua 7 cái, combo 5 cái 110.000đ, lẻ 25.000đ → tổng 160.000đ</Vien>
          </Scene>

          {/* 4 chọn mức */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Không phải việc nào cũng đủ 4 pha" lon="Chọn mức quy trình" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {([['Rất nhỏ', 'Sửa chính tả trên nút', 'Yêu cầu cụ thể, xem diff; không cần đủ 4 pha', TEAL, at(4, 'rất')], ['Vừa', 'Tính năng nhỏ, đụng vài file', 'Đủ 4 pha', BLU, at(4, 'vừa')], ['Khó', 'Đổi kiến trúc', 'Kế hoạch nhiều vòng, nhiều commit nhỏ', RED, at(4, 'khó')]] as const).map(([t, v, q, c, a]) => (
                <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{width: 200, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c}}>{t}</span>
                  <span style={{width: 560, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: U.ink}}>{v}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: '#5b6573'}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 5 Explore */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Pha 1 · để Claude tìm hiểu, đừng để đoán" lon="Explore" />
            <Lenh a={at(5, 'bật')} nhan="Bật Plan, gửi" t="Trước khi sửa gì, trả lời: 1. Xử lý đơn hàng ở file nào? 2. Kiểm dữ liệu bằng cách nào? 3. Lệnh test? Chưa sửa file nào." x={120} y={200} w={1680} size={28} />
            <Vien at={at(5, 'bỏ')} x={960} y={480} c={RED} size={30}>Bỏ pha này: Claude dễ cài thư viện trùng, sửa nhầm chỗ</Vien>
          </Scene>

          {/* 6 Explore thật */}
          <Scene from={st(6)} to={en(6)}>
            <Term title={TT + ' · Explore'} from={st(6)} lines={T1} x={120} y={110} w={1680} h={780} size={24} max={18} />
          </Scene>

          {/* 7 Plan */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Pha 2 · chỗ rẻ nhất để sửa sai" lon="Plan: bản giao việc đủ ba câu" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {hang(at(7, 'thêm'), BLU, '📝', 'Thêm trường tùy chọn note, tối đa 200 ký tự')}
              {hang(at(7, 'ràng'), TIM, '🚧', 'Ràng buộc', 'Dùng lại cách kiểm đang có · không thêm thư viện · không đổi test cũ')}
              {hang(at(7, 'xong'), TEAL, '🏁', 'Xong khi', 'npm test xanh · test cho ghi chú hợp lệ, quá 200 ký tự, đơn không có ghi chú')}
            </Cot>
          </Scene>

          {/* 8–9 Plan thật */}
          <Scene from={st(8)} to={en(9)}>
            <Term title={TT + ' · Plan'} from={st(8)} lines={T2} x={120} y={110} w={1120} h={780} size={22} max={16} />
            <Cot x={1280} y={110} w={520} gap={12}>
              {f < st(9) ? <>
                {hang(at(8, 'sửa'), BLU, '📄', '4 file', '2 file mã, 2 file test (chỉ thêm)')}
                {hang(at(8, 'thứ'), TIM, '🔢', 'Thứ tự bước')}
                {hang(at(8, 'bảy'), TEAL, '🧪', '7 test mới', '200 · 201 ký tự · không ghi chú')}
              </> : <>
                {hang(at(9, 'claude'), RED, '❓', 'Hỏi lại', '“xanh hết” mâu thuẫn 2 test giá đỏ sẵn')}
                {hang(at(9, 'đọc'), TEAL, '✓', 'Đọc trước')}
                {hang(at(9, 'dùng'), TEAL, '✓', 'Dùng lại thứ có sẵn')}
                {hang(at(9, 'hỏi', 1), TEAL, '✓', 'Hỏi lại chỗ chưa rõ')}
                {hang(at(9, 'câu'), CAM, '🧑‍💼', 'Bạn quyết', 'Không sửa lỗi giá')}
              </>}
            </Cot>
          </Scene>

          {/* 10 tự kiểm */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Pha 2" lon="Tự kiểm kế hoạch rồi mới duyệt" />
            <Cot x={160} y={190} w={1600} gap={12}>
              {hang(at(10, 'có'), CAM, '❓', 'Có sót trường hợp biên?', 'Rỗng, chỉ khoảng trắng, số âm')}
              {hang(at(10, 'thứ'), BLU, '🔢', 'Thứ tự bước hợp lý không?')}
              {hang(at(10, 'góp'), TIM, '💬', 'Góp ý tới khi đúng rồi mới duyệt')}
            </Cot>
            <Lenh a={at(10, 'mẹo')} nhan="Mẹo: lưu kế hoạch đã duyệt vào file" t="PLAN.md   →   phiên sau: “Làm theo @PLAN.md”" x={160} y={580} w={1100} size={30} />
          </Scene>

          {/* 11 Code */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Pha 3 · làm theo kế hoạch, có kiểm tra" lon="Code" />
            <Hang x={120} y={200} gap={16}>
              <Hien a={at(11, 'mã')} flex><The a={at(11, 'mã')} c={RED} n="🔒" t="Mã quan trọng" s="Manual" size={30} ss={26} style={{minHeight: 140}} /></Hien>
              <Hien a={at(11, 'việc')} flex><The a={at(11, 'việc')} c={TEAL} n="⚡" t="Việc đã rõ" s="Accept edits hoặc Auto" size={30} ss={26} style={{minHeight: 140}} /></Hien>
              <Hien a={at(11, 'nói')} flex><The a={at(11, 'nói')} c={BLU} n="🧪" t="Nói rõ lệnh kiểm tra" s="Claude tự chạy, tự sửa khi đỏ" size={30} ss={26} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(11, 'đi')} x={960} y={450} c={CAM} size={30}>Đi sai: Esc dừng · Esc hai lần hoặc /rewind để quay lại</Vien>
          </Scene>

          {/* 12–13 Code thật */}
          <Scene from={st(12)} to={en(13)}>
            <Term title={TT + ' · Accept edits'} from={st(12)} lines={T3} x={120} y={110} w={1680} h={500} size={22} max={13} />
            <Code x={120} y={630} w={1680} file="git diff src/ (trích)" from={at(12, 'kết')} size={19} lines={DIFF.slice(0, 6)} hl={[[2, 6, at(12, 'kết'), 'rgba(126,231,135,0.18)']]} />
          </Scene>

          {/* 14 Commit */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Pha 4 · kiểm độc lập trước khi đẩy" lon="Commit" />
            <Cot x={160} y={190} w={1600} gap={12}>
              {hang(at(14, 'tự'), BLU, '1', 'Tự đọc git diff', 'Có file nào ngoài kế hoạch không?')}
              {hang(at(14, 'nhờ'), TIM, '2', 'Nhờ một subagent review', 'Trong ngữ cảnh mới, không bênh mã vừa viết')}
              {hang(at(14, 'nhờ', 1), TEAL, '3', 'Nhờ Claude đọc git log', 'Viết commit message đúng phong cách dự án')}
            </Cot>
            <TuMoi a={at(14, 'subagent', 1)} tu="Subagent" nghia="Trợ lý phụ chạy trong ngữ cảnh riêng" x={160} y={600} w={1600} />
          </Scene>

          {/* 15 Commit thật */}
          <Scene from={st(15)} to={en(15)}>
            <Code x={120} y={110} w={1120} file="Commit message Claude đề xuất (lần chạy thật, 2 lượt, ~12 giây)" from={st(15) + 4} size={23} lines={MSG} hl={[[1, 1, at(15, 'thấy')]]} />
            <Cot x={1280} y={110} w={520} gap={12}>
              {hang(at(15, 'claude'), BLU, '📜', 'Đọc git log', 'Chỉ có commit “Ban dau”')}
              {hang(at(15, 'thấy'), TIM, '🔤', 'Theo đúng kiểu', 'Tiếng Việt không dấu, ngắn')}
              {hang(at(15, 'nhắc'), CAM, '⚠️', 'Chỉ stage 4 file đã sửa', 'Không kèm CLAUDE.md, PLAN.md')}
            </Cot>
            <TuMoi a={at(15, 'stage', 1)} tu="Stage" nghia="Chọn file sẽ đưa vào commit (git add)" x={1280} y={560} w={520} />
          </Scene>

          {/* 16 hiểu lầm */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Bốn <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={170} w={1520} gap={12}>
              <Hien a={at(16, 'bỏ')}><The a={at(16, 'bỏ')} c={RED} n="✗" t="“Bỏ qua Plan cho nhanh”" s={f >= at(16, 'sai') ? 'Vài phút tiết kiệm thường trả bằng nhiều thời gian sửa' : ''} size={30} ss={24} /></Hien>
              <Hien a={at(16, 'việc')}><The a={at(16, 'việc')} c={RED} n="✗" t="“Việc nào cũng đủ 4 pha”" s={f >= at(16, 'sai', 1) ? 'Chọn mức theo việc' : ''} size={30} ss={24} /></Hien>
              <Hien a={at(16, 'không')}><The a={at(16, 'không')} c={RED} n="✗" t="“Không cần test, tôi tự xem”" s={f >= at(16, 'sai', 2) ? 'Không có lệnh kiểm, Claude không tự biết đúng sai' : ''} size={30} ss={24} /></Hien>
              <Hien a={at(16, 'claude', 1)}><The a={at(16, 'claude', 1)} c={RED} n="✗" t="“Claude báo xong là xong”" s={f >= at(16, 'sai', 3) ? 'Luôn đọc diff, chạy lại test' : ''} size={30} ss={24} /></Hien>
            </Cot>
          </Scene>

          {/* 17 áp dụng */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={14}>
              {([['1', 'Chọn tính năng nhỏ', at(17, 'chọn')], ['2', 'Bản giao việc đủ 3 câu', at(17, 'viết')], ['3', 'Chạy đủ 4 pha', at(17, 'chạy')], ['4', 'Lưu PLAN.md', at(17, 'lưu')], ['5', 'Đọc diff rồi commit', at(17, 'đọc')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={28} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 18 đến lượt bạn */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Thêm trường ghi chú', 'Qua đủ 4 pha', at(18, 'một')], ['Ghi lại câu hỏi lại', 'Câu Claude hỏi ở pha Plan và câu bạn trả lời', at(18, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(18, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Giữ ngữ cảnh gọn</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Bốn pha phát lại lần chạy thật ngày 09/12/2026 (Claude Code 2.1.314, claude -p); câu trả lời dài được rút gọn bằng “…”.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
