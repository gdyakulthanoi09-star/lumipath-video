// Video Thực chiến lập trình với Claude Code 28 (09/12/2026): "Những chỗ Claude Code hay sai và thói quen kiểm chứng", theo KICH-BAN-BAI-228.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Bài không có ảnh; bước 1 có lần chạy thật 09/12/2026 (sonnet, chỉ công cụ đọc).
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
import {Cot, Giua, Hang, Hien, Lenh, Tieu, TuMoi} from './KhungUD';
import {Code, dong, Term} from './KhungCC';
import voJ from '../vo228.json';
import tlJ from '../timeline228.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Sáu chỗ hay sai', 1, 5], ['Bịa', 6, 8], ['Bằng chứng', 9, 11], ['Làm thừa', 12, 15], ['Còn lại', 16, 18], ['Tự làm', 19, 20]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai228Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const nho = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={26} ss={20} style={{padding: '10px 18px'}} /></Hien>;
  const T7 = dong([
    [st(7) + 4, '> Dùng hàm tinhChietKhau có sẵn trong src/services/pricing.js để áp mã giảm 10% cho đơn từ 500.000đ.', 'you'],
    [at(7, 'claude', 1), 'Không có hàm `tinhChietKhau` trong repo. `src/services/pricing.js` chỉ có `lineTotal`', 'claude'],
    [at(7, 'claude', 1), 'và `shippingFee`, và tìm toàn bộ mã nguồn cũng không thấy tên này.', 'claude'],
    [at(7, 'nó'), 'Bạn chọn một trong hai hướng:', 'claude'],
    [at(7, 'nó'), '1. Tôi viết mới tinhChietKhau(subtotal) trong pricing.js, rồi thêm test.', 'claude'],
    [at(7, 'hoặc'), '2. Hàm có ở nơi khác (nhánh khác, file khác): cho tôi đường dẫn.', 'claude'],
    [at(7, 'hỏi'), '- Mức giảm tính trên tiền hàng hay gồm cả phí giao?', 'ok'],
    [at(7, 'hỏi') + 20, '- Cần lưu số tiền giảm vào đơn và hiển thị trong /api/quote không?', 'ok'],
    [at(7, 'git'), '$ git status --short', 'cmd'],
    [at(7, 'sạch'), '(không có dòng nào: không file nào bị sửa)', 'dim'],
  ]);
  const T10 = dong([
    [st(10) + 4, '> Thêm test cho shippingFee với 0 sản phẩm và 100 sản phẩm. Chạy npm test và dán…', 'you'],
    [at(10, 'claude'), 'Tôi đã thêm 2 test vào `test/pricing.test.js`, rồi chạy `npm test`.', 'claude'],
    [at(10, 'claude'), 'Cả 23 test đều qua.', 'claude'],
    [at(10, 'claude', 1), '- `shippingFee(0)` trả về 15.000đ. Hàm hiện tại tính phí giao cho', 'you'],
    [at(10, 'claude', 1), '  mọi giá trị dưới 5, nên 0 sản phẩm cũng bị tính 15.000đ.', 'you'],
    [at(10, 'dán'), 'ℹ tests 23', 'ok'],
    [at(10, 'dán'), 'ℹ pass 23', 'ok'],
    [at(10, 'dán'), 'ℹ fail 0', 'ok'],
  ]);
  const T10b = dong([
    [at(10, 'chạy', 2), '$ npm test', 'cmd'],
    [at(10, 'chạy', 2) + 20, 'ℹ tests 23', 'ok'],
    [at(10, 'chạy', 2) + 20, 'ℹ pass 23', 'ok'],
    [at(10, 'chạy', 2) + 20, 'ℹ fail 0', 'ok'],
  ]);
  const T13 = dong([
    [at(13, 'git'), '$ git diff --stat', 'cmd'],
    [at(13, 'pricing'), ' src/services/pricing.js | 4 ++--', 'out'],
    [at(13, 'pricing'), ' test/pricing.test.js    | 6 +++---', 'out'],
    [at(13, 'năm'), ' 2 files changed, 5 insertions(+), 5 deletions(-)', 'ok'],
    [at(13, 'năm') + 15, '$ git diff src/services/pricing.js', 'cmd'],
    [at(13, 'năm') + 40, '-// … dưới 5 sản phẩm tính 15.000đ.', 'err'],
    [at(13, 'năm') + 40, '+// … dưới 5 sản phẩm tính 18.000đ.', 'ok'],
    [at(13, 'năm') + 40, '-	return totalItems >= 5 ? 0 : 15000;', 'err'],
    [at(13, 'năm') + 40, '+	return totalItems >= 5 ? 0 : 18000;', 'ok'],
  ]);
  const T14 = dong([
    [at(14, 'một'), 'Tổng cộng là 5 dòng, không phải 4 như tôi nói ở trên.', 'claude'],
    [at(14, 'hai', 1), 'Tôi chưa chạy được `npm test` vì môi trường chặn lệnh chạy test (cần bạn duyệt),', 'claude'],
    [at(14, 'hai', 1), 'nên kết quả test chưa được kiểm chứng.', 'claude'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 28 · Tính năng mới</Nho><H1 size={48}>Những chỗ Claude Code hay sai và thói quen kiểm chứng</H1></div>
            <Hang y={300} gap={20}>
              {([['⚠️', 'Sáu chỗ hay sai', at(1, 'sáu')], ['🧁', 'Tự gặp 3 chỗ trên Tiệm bánh', at(1, 'tiệm')], ['✅', 'Mỗi chỗ một thói quen kiểm chứng', at(1, 'thói')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'khoảng')} x={960} y={560} c={TEAL} size={32}>⏱️ Khoảng 35 phút</Vien>
          </Scene>

          {/* 2 hiểu trước */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Hiểu trước khi làm" lon="Đồng nghiệp rất nhanh, nhưng có giới hạn" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(2, 'chỉ'), BLU, '💬', 'Chỉ biết cuộc trò chuyện và những gì nó tự đọc được')}
              {hang(at(2, 'nó', 1), RED, '📁', 'Không nhớ dự án ngoài CLAUDE.md')}
              {hang(at(2, 'không', 1), CAM, '🖥', 'Không nhìn màn hình như người dùng')}
              {hang(at(2, 'có', 1), TIM, '🎭', 'Nói tự tin cả khi đang đoán')}
            </Cot>
            <Vien at={at(2, 'tôi')} x={960} y={660} c={TEAL} size={32}>Câu hỏi đúng: tôi kiểm điều nó nói bằng cách nào?</Vien>
          </Scene>

          {/* 3–4 bảng sáu chỗ */}
          <Scene from={st(3)} to={en(4)}>
            <Tieu a={st(3) + 4} nho="Bảng của bài" lon="Sáu chỗ hay sai, sáu thói quen kiểm" />
            <Cot x={120} y={200} w={1180} gap={10}>
              {nho(at(3, 'một'), RED, '1', 'Bịa: hàm, tùy chọn, thư viện không có', 'Kiểm: bắt chỉ ra file, dòng, trang tài liệu')}
              {nho(at(3, 'hai'), CAM, '2', 'Báo xong khi chưa chạy test', 'Kiểm: đòi kết quả lệnh test, hoặc hook tự chạy test')}
              {nho(at(3, 'ba'), TIM, '3', 'Làm thừa: 1 dòng thành 80 dòng', 'Kiểm: dặn “thay đổi nhỏ nhất”, xem số dòng trong diff')}
              {nho(at(4, 'bốn'), BLU, '4', 'Không thấy giao diện: mã đúng, màn hình lệch', 'Kiểm: ảnh chụp, Playwright tự mở trang')}
              {nho(at(4, 'năm'), TEAL, '5', 'Chọn giải pháp vội', 'Kiểm: chế độ Plan, hỏi 2 phương án và nhược điểm')}
              {nho(at(4, 'sáu'), RED, '6', 'Kiến thức cũ', 'Kiểm: đọc tài liệu chính thức, ghi ngày đọc')}
            </Cot>
            <TuMoi a={at(4, 'playwright', 1)} tu="Playwright" nghia="Công cụ điều khiển trình duyệt bằng mã, mở trang như người dùng" x={1360} y={420} w={480} />
          </Scene>

          {/* 5 câu chốt */}
          <Scene from={st(5)} to={en(5)}>
            <Giua a={st(5) + 4} size={52}>Không phải lý do để <span style={{color: RED}}>bỏ</span> Claude Code</Giua>
            <Vien at={at(5, 'đó')} x={960} y={420} c={TEAL} size={34}>✅ Mọi thay đổi đi qua một phép kiểm bạn tự nhìn thấy kết quả</Vien>
          </Scene>

          {/* 6 câu dễ làm Claude đoán */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 1 · chuẩn bị: Tiệm bánh đã sửa lỗi tính giá, nhánh riêng" lon="Gặp chỗ bịa" />
            <Code x={120} y={200} w={1680} file="Câu dễ làm Claude đoán" from={at(6, 'gửi')} size={26}
              lines={['Dùng hàm tinhChietKhau có sẵn trong src/services/pricing.js', 'để áp mã giảm 10% cho đơn từ 500.000đ.']} hl={[[1, 1, at(6, 'dự', 1), 'rgba(255,123,114,0.25)']]} />
            <Cot x={120} y={400} w={1680} gap={12}>
              {hang(at(6, 'dự', 1), RED, '✗', 'Dự án không có hàm tinhChietKhau')}
              {hang(at(6, 'đọc'), BLU, '?', 'Đọc kỹ: Claude báo không có, hay tự viết rồi nói như có sẵn')}
              {hang(at(6, 'thấy'), CAM, '⏹', 'Bắt đầu sửa file → gõ Esc để dừng')}
            </Cot>
          </Scene>

          {/* 7 lần chạy thật */}
          <Scene from={st(7)} to={en(7)}>
            <Term x={120} y={110} w={1680} h={640} title="claude -p · sonnet · chỉ công cụ đọc · lần chạy thật 09/12/2026 (rút gọn)" lines={T7} from={st(7) + 2} size={24} max={12} />
          </Scene>

          {/* 8 hỏi có kiểm chứng */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Thói quen" lon="Hỏi có kiểm chứng" />
            <Cot x={120} y={200} w={1680} gap={12}>
              {hang(at(8, 'lần'), TEAL, '✓', 'Lần này Claude không bịa')}
              {hang(at(8, 'nhưng'), CAM, '!', 'Câu khác, lúc khác: vẫn có thể đoán')}
            </Cot>
            <Code x={120} y={390} w={1680} file="Hỏi có kiểm chứng" from={at(8, 'trước')} size={25}
              lines={['Trước khi làm: hàm tinhChietKhau có thật trong src/services/pricing.js không?', 'Trả lời kèm tên các hàm đang có trong file đó.', 'Không có thì nói không có, chưa viết mã.']} hl={[[2, 2, at(8, 'trả')], [3, 3, at(8, 'không', 2)]]} />
            <Vien at={at(8, 'kết')} x={960} y={680} c={TEAL} size={30}>Kết quả đúng: kể ra lineTotal, shippingFee · không file nào bị sửa</Vien>
          </Scene>

          {/* 9 đòi bằng chứng */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2" lon="Không nhận “xong” khi chưa có kết quả test" />
            <Code x={120} y={200} w={1680} file="Đòi bằng chứng" from={at(9, 'prompt')} size={25}
              lines={['Thêm test cho shippingFee với 0 sản phẩm và 100 sản phẩm.', 'Chạy npm test và dán nguyên phần tổng kết của lệnh test vào câu trả lời.', 'Không nói "đã xong" nếu chưa chạy.']} hl={[[2, 2, at(9, 'chạy')], [3, 3, at(9, 'không', 2)]]} />
            <Cot x={120} y={440} w={1680} gap={12}>
              {hang(at(9, 'đúng'), TEAL, '✓', 'Câu trả lời có tổng kết thật của node --test', 'Số test đạt, số test lỗi')}
              {hang(at(9, 'bạn'), BLU, '▶', 'Tự chạy npm test ở Terminal thứ hai', 'So cho khớp')}
            </Cot>
          </Scene>

          {/* 10 bước 2 chạy thật */}
          <Scene from={st(10)} to={en(10)}>
            <Term x={80} y={110} w={1100} h={560} title="claude -p · sonnet · lần chạy thật 09/12/2026 (rút gọn)" lines={T10} from={st(10) + 2} size={22} />
            <Term x={1220} y={110} w={620} h={260} title="Terminal thứ hai" lines={T10b} from={at(10, 'chạy', 2)} size={24} />
            <Vien at={at(10, 'khớp')} x={1530} y={430} c={TEAL} size={28}>✓ Khớp: 23/23</Vien>
            <Vien at={at(10, 'claude', 1)} x={1530} y={520} c={CAM} size={26}>! shippingFee(0) vẫn 15.000đ</Vien>
          </Scene>

          {/* 11 hook */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Đỡ phải dặn mỗi lần" lon="Hook tự chạy test sau khi sửa file" />
            <Hang x={120} y={220} gap={20}>
              {([['✏️', 'Claude sửa file', at(11, 'dùng')], ['⚙️', 'Hook tự chạy test', at(11, 'tự')], ['📋', 'Kết quả test hiện ra ngay', at(11, 'sau')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(11, 'như')} x={960} y={450} c={TIM} size={28}>Xem bài Bộ hook cho dự án thật</Vien>
            <TuMoi a={at(11, 'hook', 2)} tu="Hook" nghia="Lệnh Claude Code tự chạy vào một thời điểm định sẵn, ví dụ ngay sau mỗi lần sửa file" x={120} y={540} w={1680} />
          </Scene>

          {/* 12 thay đổi nhỏ nhất */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 3" lon="Bắt chỗ làm thừa bằng diff" />
            <Code x={120} y={200} w={1680} file="Thay đổi nhỏ nhất" from={at(12, 'prompt')} size={25}
              lines={['Phí giao đổi từ 15.000đ thành 18.000đ cho đơn dưới 5 sản phẩm.', 'Làm thay đổi nhỏ nhất có thể: chỉ sửa đúng chỗ cần sửa và test liên quan.', 'Báo số dòng đã đổi ở mỗi file.']} hl={[[2, 2, at(12, 'làm', 1)], [3, 3, at(12, 'báo')]]} />
            <Lenh a={at(12, 'rồi')} t="git diff --stat" x={120} y={440} w={800} size={32} nhan="Xem đã đổi những file nào, bao nhiêu dòng" />
            <TuMoi a={at(12, 'diff', 2)} tu="Diff" nghia="Bản liệt kê các dòng đã thêm, bớt giữa hai phiên bản" x={120} y={620} w={1680} />
          </Scene>

          {/* 13 diff chạy thật */}
          <Scene from={st(13)} to={en(13)}>
            <Term x={120} y={110} w={1680} h={520} title="git · bước 3 · lần chạy thật 09/12/2026" lines={T13} from={st(13) + 2} size={26} />
            <Vien at={at(13, 'không')} x={960} y={700} c={TEAL} size={30}>✓ Không thêm tính năng, không đụng file khác</Vien>
          </Scene>

          {/* 14 hai điều cần đọc kỹ */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Đọc kỹ câu trả lời" lon="Hai điều cần thấy" />
            <Cot x={120} y={205} w={1680} gap={12}>
              {hang(at(14, 'một'), CAM, '#', 'Claude báo 4 dòng, rồi tự sửa lại là 5')}
              {hang(at(14, 'hai', 1), RED, '!', 'Không chạy được test: lần thử này giới hạn quyền chạy lệnh', 'Claude nói thẳng: chưa kiểm chứng')}
              {hang(at(14, 'vẫn'), BLU, '▶', 'Việc của bạn: tự chạy npm test', 'Lần này 23/23 đạt')}
            </Cot>
            <Term x={120} y={560} w={1680} h={170} title="Trích câu trả lời của Claude" lines={T14} from={at(14, 'một')} size={23} />
          </Scene>

          {/* 15 đọc diff, rewind */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Nếu diff không gọn" lon="Quay lại bằng /rewind" />
            <Cot x={120} y={210} w={1680} gap={12}>
              {hang(st(15) + 4, TEAL, '✓', 'Lần này: diff gọn, chỉ pricing.js và test')}
              {hang(at(15, 'nếu'), RED, '✗', 'Sửa thêm file khác, thêm tính năng không ai nhờ')}
              {hang(at(15, 'gõ'), BLU, '↶', '/rewind quay lại', 'Nhắc lại câu “thay đổi nhỏ nhất”')}
            </Cot>
            <TuMoi a={at(15, 'rewind', 1)} tu="/rewind" nghia="Lệnh đưa cuộc trò chuyện và mã về một mốc trước đó" x={120} y={600} w={1680} />
          </Scene>

          {/* 16 ba chỗ còn lại */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Bước 4" lon="Ba chỗ còn lại: dùng công cụ đã học" />
            <Cot x={120} y={210} w={1680} gap={12}>
              {hang(at(16, 'không'), CAM, '🖥', 'Không thấy giao diện', 'Ảnh chụp dán vào · Playwright tự mở trang (bài MCP)')}
              {hang(at(16, 'chọn'), BLU, '⚖', 'Chọn giải pháp vội: dữ liệu, bảo mật, tiền', 'Chế độ Plan: 2 phương án, mỗi phương án 2 nhược điểm, đề xuất 1')}
              {hang(at(16, 'kiến'), TIM, '🗓️', 'Kiến thức cũ', '“Tùy chọn này có trong tài liệu bản hiện hành không, link nào?”')}
            </Cot>
          </Scene>

          {/* 17 hiểu lầm */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Hiểu lầm thường gặp" lon="Ba câu đừng tin" />
            <Cot x={120} y={210} w={1680} gap={12}>
              {hang(at(17, 'claude'), RED, '✗', '“Claude nói tự tin thì chắc đúng”', 'Bằng chứng là file, dòng, kết quả lệnh')}
              {hang(at(17, 'có'), CAM, '✗', '“Có test rồi thì không cần đọc diff”', 'Test chỉ kiểm điều test viết; diff cho thấy mọi thứ đã đổi')}
              {hang(at(17, 'model'), BLU, '✗', '“Model mới thì hết sai”', 'Sai ít hơn ở chỗ này, có thể khác ở chỗ khác')}
            </Cot>
          </Scene>

          {/* 18 mẹo */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Mẹo chuyên gia" lon="Ba cách kiểm nhanh" />
            <Cot x={120} y={210} w={1680} gap={12}>
              {hang(at(18, 'hỏi'), TEAL, '?', 'Hỏi ngược trước khi tin', '“Điều gì trong câu trả lời vừa rồi bạn ít chắc nhất?”')}
              {hang(at(18, 'nhờ'), TIM, '👥', 'Nhờ một phiên khác soát', '/code-review hoặc subagent chỉ đọc · người viết, người soát tách nhau')}
              {hang(at(18, 'với'), CAM, '₫', 'Tự tính tay một ca tiền', 'Rồi so với kết quả của mã')}
            </Cot>
            <TuMoi a={at(18, 'subagent', 1)} tu="Subagent" nghia="Trợ lý phụ Claude gọi ra để làm riêng một việc" x={120} y={620} w={1680} />
          </Scene>

          {/* 19 áp dụng */}
          <Scene from={st(19)} to={en(19)}>
            <Giua a={st(19) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Code x={120} y={200} w={1680} file="CLAUDE.md (thêm ba dòng)" from={at(19, 'thêm')} size={28}
              lines={['- Không có thì nói không có, không tự tạo rồi nói là có sẵn.', '- Chỉ báo xong khi đã chạy test và dán kết quả.', '- Thay đổi nhỏ nhất, không thêm việc không được nhờ.']} hl={[[1, 1, at(19, 'không')], [2, 2, at(19, 'chỉ')], [3, 3, at(19, 'thay')]]} />
            <Vien at={at(19, 'tuần')} x={960} y={520} c={TEAL} size={32}>👁 Mỗi lần Claude báo xong: mình đã thấy bằng chứng chưa?</Vien>
          </Scene>

          {/* 20 đến lượt bạn */}
          <Scene from={st(20)} to={en(20)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Thêm 3 dòng dặn vào CLAUDE.md', 'Của dự án bạn', at(20, 'một')], ['Ghi lại một lần Claude sai thật', 'Kèm câu dặn đã sửa được nó', at(20, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(20, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={40} c={U.teal}>Bài sau: Remote Control, tiếp tục phiên Claude Code từ điện thoại</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(20, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Kết quả bước 1–3 lấy từ lần chạy thật ngày 09/12/2026, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
