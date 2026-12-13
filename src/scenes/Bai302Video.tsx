// Video Làm ứng dụng 2 (06/12/2026): "Bản mô tả ứng dụng (PRD) và bản thử bằng Artifacts", theo KICH-BAN-BAI-302.md.
// Khuôn từng tính năng, từng nhánh (dặn 06/12/2026). Giọng Google Chirp 3 HD "Achird".
// Hình: ảnh chụp tay Settings → Capabilities của bài (public/bai302) và thẻ chữ: lời giao việc đúng như bài, kết quả chạy thật ghi trong bài.
// Không tự động claude.ai, không vẽ giả giao diện.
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
import {Bang, BLU, CAM, Dau, RED, TEAL, The, TheTo, TIM} from './Kho';
import {Anh, BaNhip, card, Cot, Giua, Hang, Hien, Hl, Lenh, Loi, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo302.json';
import tlJ from '../timeline302.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 4], ['Viết PRD', 5, 11], ['Bản thử', 12, 16], ['Sửa, chia sẻ', 17, 21], ['Tự làm', 22, 24]] as const;
const SET = 'bai302/01-bat-artifacts.webp';
// Ảnh Settings 1440×900 phóng 1,0694, cắt từ (230, 100)
const SetAnh: React.FC<{a: number; children?: React.ReactNode}> = ({a, children}) => <Anh src={SET} a={a} x={100} y={190} w={1100} h={450} iw={1540} l={230} t={100}>{children}</Anh>;

export type VideoProps = {mcDebug?: boolean};
export const Bai302Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 2 · Làm ứng dụng với Claude Code</Nho><H1 size={56}>Bản mô tả ứng dụng (PRD) và bản thử bằng Artifacts</H1></div>
            <div style={{position: 'absolute', left: 120, top: 290, display: 'flex', gap: 24}}>
              <Dau a={at(1, 'người')} c={BLU} size={34}>🌱 Muốn làm ứng dụng đầu tiên</Dau>
              <Dau a={at(1, 'cài')} c={TEAL} size={34}>Chưa cần cài gì · chỉ cần claude.ai</Dau>
            </div>
            <Hang y={470} gap={30}>
              {([['1', 'PRD “Vườn nhà mình”', at(1, 'bản'), BLU], ['2', 'Bản thử bấm được ngay', at(1, 'thử'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
          </Scene>

          {/* 2–3 hai khái niệm */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="Khái niệm 1" e="📐" ten="PRD: bản mô tả sản phẩm một trang" muc={[['Như bản vẽ trước khi xây nhà: nghĩ xong rồi mới giao việc', at(2, 'prd')], ['Trả lời 6 câu hỏi → nhờ Claude viết thành một trang', at(2, 'cách')], ['Mọi bài sau trong khóa đều dựa vào file PRD này', at(2, 'áp')]]} />
            <TuMoi a={at(2, 'tắt')} tu="PRD" nghia="Viết tắt tiếng Anh của “tài liệu yêu cầu sản phẩm”" x={1240} y={730} w={580} />
          </Scene>
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 2" e="🧪" ten="Artifact: bản thử bấm được" muc={[['Sản phẩm Claude làm ở khung bên cạnh cuộc trò chuyện', at(3, 'artifact')], ['Nhìn thấy ứng dụng trước khi làm bản thật', at(3, 'dùng')], ['Sai ở bản thử: sửa PRD còn rẻ · sai khi dựng xong: đắt', at(3, 'áp')]]} />
          </Scene>

          {/* 4 HTML, CSS, JavaScript */}
          <Scene from={st(4)} to={en(4)}>
            <Giua a={st(4) + 4}>Ứng dụng web có <span style={{color: TEAL}}>ba phần</span></Giua>
            {([['🧱', 'HTML', 'Khung nhà: trang có ô nhập, nút nào', BLU, at(4, 'html')], ['🎨', 'CSS', 'Sơn, nội thất: màu, cỡ chữ, sắp xếp', CAM, at(4, 'css')], ['💡', 'JavaScript', 'Điện nước: bấm nút thì chuyện gì xảy ra', TIM, at(4, 'javascript')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={500} from={st(4) + 4} a={a} c={c} e={e} t={t} s={s2} size={44} es={110} />
            ))}
          </Scene>

          {/* 5 sáu câu hỏi */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1" lon="Viết PRD theo 6 câu hỏi" />
            <div style={{position: 'absolute', left: 140, top: 200}}>
              <Bang from={st(5) + 6} w={[400, 1240]} size={30} h={86} rows={[['Câu hỏi', '“Vườn nhà mình”'], ['Why · vì sao', 'Quên tưới hoặc hai người tưới trùng'], ['Who · cho ai', 'Gia đình 3–5 người, có người lớn tuổi'], ['What · làm gì', 'Lịch tưới từng cây; tra cách chăm'], ['When · khi nào', 'Mỗi sáng xem cây cần tưới; khi mua cây mới'], ['Where · ở đâu', 'Trình duyệt trên điện thoại'], ['How · làm thế nào', 'Đơn giản nhất, không cài đặt, không thư viện ngoài']]} noi={[[1, 0, at(5, 'vì'), BLU], [2, 0, at(5, 'cho'), BLU], [3, 0, at(5, 'làm'), TEAL], [4, 0, at(5, 'khi'), BLU], [5, 0, at(5, 'ở'), BLU], [6, 0, at(5, 'làm', 1), TEAL]]} />
            </div>
          </Scene>

          {/* 6 What, How */}
          <Scene from={st(6)} to={en(6)}>
            <Giua a={st(6) + 4}>Hai câu <span style={{color: TEAL}}>quan trọng nhất</span></Giua>
            <Hang x={220} y={230} gap={40}>
              <Hien a={at(6, 'làm')} flex><The a={at(6, 'làm')} c={TEAL} t="What · làm gì" s="Lịch tưới, tra cách chăm" size={42} ss={32} /></Hien>
              <Hien a={at(6, 'làm', 1)} flex><The a={at(6, 'làm', 1)} c={TEAL} t="How · làm thế nào" s="Đơn giản nhất, không thư viện ngoài" size={42} ss={32} /></Hien>
            </Hang>
            <Vien at={at(6, 'phức')} x={960} y={560} c={RED} size={38}>Không nói How → Claude có thể chọn công nghệ bạn không quản nổi</Vien>
          </Scene>

          {/* 7 lời giao việc PRD */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 1 · gửi trên claude.ai" lon="Lời giao việc viết PRD" />
            <Loi a={at(7, 'gửi')} x={120} y={190} w={1680} size={25} noi={6} na={at(7, 'trước')} dong={['Tôi muốn làm ứng dụng web “Vườn nhà mình” cho gia đình 4 người, nhà có khoảng 10 chậu cây.', '1. Lịch tưới: thêm cây (tên, vị trí, cứ mấy ngày tưới một lần), bấm "Đã tưới", xóa cây; cây đến hạn hiện lên đầu…', '2. “Tra cách chăm”: gõ tên cây, xem cách chăm (ánh sáng, tưới, lưu ý) từ danh sách cây có sẵn.', 'Người dùng có người lớn tuổi: chữ to, nút dễ bấm. Dùng chủ yếu trên điện thoại.', 'Cách làm: đơn giản nhất, HTML, CSS, JavaScript thuần, không thư viện ngoài; dữ liệu lưu trên trình duyệt.', 'Viết PRD tối đa 1 trang gồm: mục tiêu, người dùng, tính năng (bắt buộc / để sau), giao diện, cách làm, tiêu chí hoàn thành.', 'Trước khi viết, hỏi tôi tối đa 5 câu về điểm còn thiếu.']} />
          </Scene>

          {/* 8 Claude hỏi lại */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 1" lon="Claude hỏi lại, kèm đề xuất" />
            <Cot x={120} y={210} w={1100} gap={20}>
              {([['Cây mới thêm có tính là vừa tưới không?', BLU], ['Có cần nhắc tưới không?', BLU], ['Cả nhà dùng chung một máy hay mỗi người một máy?', BLU]] as const).map(([t, c], i) => (
                <Hien key={t} a={at(8, 'ví') + i * 20}><The a={at(8, 'ví') + i * 20} c={c} n="?" t={t} size={36} /></Hien>
              ))}
            </Cot>
            <Cot x={1280} y={210} w={520} gap={20}>
              <Hien a={at(8, 'trả')}><The a={at(8, 'trả')} c={TEAL} t="Trả lời ngắn từng câu" size={34} /></Hien>
              <Hien a={at(8, 'chưa')}><The a={at(8, 'chưa')} c={CAM} t="Chưa biết?" s="“Đồng ý đề xuất của bạn”" size={34} ss={30} /></Hien>
            </Cot>
          </Scene>

          {/* 9 kiểm 1, 2 */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2 · đọc PRD trước khi dùng" lon="Kiểm ba điều (1, 2)" />
            <Cot x={120} y={210} w={1680}>
              <Hien a={at(9, 'một')}><The a={at(9, 'một')} c={RED} n="1" t="Có tính năng bạn không yêu cầu? (đăng nhập, thanh toán)" s="Nhờ bỏ, hoặc chuyển vào mục Để sau" size={36} ss={30} /></Hien>
              <Hien a={at(9, 'hai')}><The a={at(9, 'hai')} c={TEAL} n="2" t="Mục Để sau có rõ không?" s="Lần chạy thật khi soạn bài, Claude tự đưa vào:" size={36} ss={30} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 200, top: 560, display: 'flex', gap: 20}}>
              {['Nhắc tưới', 'Lịch sử tưới', 'Ảnh cây', 'Đồng bộ giữa các máy'].map((t, i) => <Dau key={t} a={at(9, 'nhắc') + i * 8} c={TIM} size={32}>{t}</Dau>)}
            </div>
          </Scene>

          {/* 10 kiểm 3 */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 2" lon="Kiểm (3): tiêu chí hoàn thành bấm thử được" />
            <Hang y={240} gap={36}>
              <Hien a={at(10, 'chạy')} flex><The a={at(10, 'chạy')} c={RED} n="✗" t="“Chạy tốt”" s="Không kiểm được" size={42} ss={32} /></Hien>
              <Hien a={at(10, 'gõ')} flex><The a={at(10, 'gõ')} c={TEAL} n="✓" t="Gõ ‘luoi ho’ hay ‘Lưỡi hổ’ đều ra cách chăm cây Lưỡi hổ" s="Bấm thử là biết đạt hay chưa" size={38} ss={30} /></Hien>
            </Hang>
          </Scene>

          {/* 11 giả định, lưu file */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 2" lon="Đọc mục Giả định, rồi lưu PRD" />
            <Cot x={120} y={210} w={1680}>
              <Hien a={at(11, 'giả')}><The a={at(11, 'giả')} c={CAM} t="Giả định = chỗ Claude tự quyết thay bạn" s="Lần chạy thật: “cây mới thêm được tính là vừa tưới hôm nay”" size={38} ss={30} /></Hien>
            </Cot>
            <Lenh a={at(11, 'chép')} x={120} y={470} w={1200} nhan="Notepad → dán PRD → lưu vào Documents" t="ke-hoach-vuon-nha-minh.txt" />
          </Scene>

          {/* 12 Settings: hai công tắc cần bật */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 3 · tên tài khoản → Settings → Capabilities" lon="Bật hai công tắc" />
            <SetAnh a={at(12, 'settings')}>
              <Hl a={at(12, 'capabilities')} b={at(12, 'artifacts')} x={4} w={206} y={258} h={46} c={BLU} />
              <Hl a={at(12, 'artifacts')} x={222} w={856} y={54} h={98} c={TEAL} />
              <Hl a={at(12, 'create')} x={222} w={856} y={304} h={120} c={TEAL} />
            </SetAnh>
            <Cot x={1250} y={200} w={570}>
              <Hien a={at(12, 'artifacts')}><The a={at(12, 'artifacts')} c={TEAL} n="✓" t="Artifacts" s="Sản phẩm mở ở khung riêng cạnh cuộc trò chuyện" size={34} ss={26} /></Hien>
              <Hien a={at(12, 'create')}><The a={at(12, 'create')} c={TEAL} n="✓" t="Create and edit files" s="Tạo, sửa file tải về được" size={34} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(12, 'mục')} tu="Settings · Capabilities" nghia="Settings: trang cài đặt · Capabilities: các khả năng của Claude" x={1250} y={640} w={570} />
          </Scene>

          {/* 13 Settings: hai công tắc khác */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 3" lon="Hai công tắc khác bạn sẽ thấy" />
            <SetAnh a={st(13) + 4}>
              <Hl a={at(13, 'artifacts')} b={at(13, 'charts')} x={222} w={856} y={163} h={68} c={CAM} />
              <Hl a={at(13, 'charts')} x={222} w={856} y={238} h={64} c={BLU} />
            </SetAnh>
            <Cot x={1250} y={200} w={570}>
              <Hien a={at(13, 'artifacts')}><The a={at(13, 'artifacts')} c={CAM} n="–" t="Artifacts that use Claude" s="Bản thử tự hỏi Claude khi dùng · bài này chưa cần" size={32} ss={26} /></Hien>
              <Hien a={at(13, 'charts')}><The a={at(13, 'charts')} c={BLU} n="–" t="Charts and diagrams in chat" s="Vẽ biểu đồ trong chat · bật hay tắt đều được" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 14 lời tạo bản thử */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 3 · trong cuộc trò chuyện có PRD" lon="Lời tạo bản thử" />
            <Loi a={at(14, 'gửi')} x={120} y={200} w={1680} size={30} noi={4} na={at(14, 'liệt')} dong={['Dựa trên PRD, tạo bản thử “Vườn nhà mình” dạng Artifact, một trang.', 'Đủ hai khu “Lịch tưới” và “Tra cách chăm”; 6 cây mẫu; nút Thêm, Đã tưới, Xóa bấm được.', 'Chưa cần lưu dữ liệu. Tiếng Việt, chữ to, dùng tốt trên điện thoại.', '', 'Cuối câu trả lời, liệt kê những điểm bạn tự quyết mà PRD không nói tới.']} />
          </Scene>

          {/* 15 xin phép */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 3" lon="Chế độ Manual: Claude xin phép trước" />
            <Cot x={300} y={220} w={1320}>
              <Hien a={at(15, 'manual')}><The a={at(15, 'manual')} c={BLU} t="Ô chế độ dưới ô nhập: Manual" s="“Claude wants to use Publish files…”" size={38} ss={30} /></Hien>
              <Hien a={at(15, 'allow')}><The a={at(15, 'allow')} c={TEAL} n="✓" t="Đúng tiêu đề “Vườn nhà mình” → Allow once" s="Cho phép lần này" size={38} ss={30} /></Hien>
              <Hien a={at(15, 'khoảng')}><The a={at(15, 'khoảng')} c={TIM} t="1–2 phút sau: bản thử hiện ở khung bên phải" size={38} /></Hien>
            </Cot>
          </Scene>

          {/* 16 kiểm bản thử */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Bước 3 · kết quả đúng" lon="Kiểm bản thử" />
            <Cot x={120} y={200} w={900} gap={18}>
              <Hien a={at(16, 'thêm')}><Dau a={at(16, 'thêm')} c={TEAL} size={34}>✓ Bấm được Thêm, Đã tưới, Xóa</Dau></Hien>
              <Hien a={at(16, 'chuyển')}><Dau a={at(16, 'chuyển')} c={TEAL} size={34}>✓ Chuyển được giữa hai khu</Dau></Hien>
              <Hien a={at(16, 'only')}><Dau a={at(16, 'only')} c={TEAL} size={34}>✓ Góc trên thẻ ghi “Only you”</Dau></Hien>
            </Cot>
            <div style={{...card, position: 'absolute', left: 1080, top: 200, width: 720, padding: '28px 32px', borderTop: `10px solid ${CAM}`, opacity: V(f, at(16, 'đọc'))}}>
              <H1 size={36} c={CAM}>Điểm Claude tự quyết</H1>
              {['Cách tính ngày đến hạn', 'Cách xếp cây', 'Màu, cỡ chữ'].map((t, i) => <div key={t} style={{marginTop: 12, fontSize: 32, fontWeight: 600, color: U.ink, opacity: V(f, at(16, 'đọc') + 10 + i * 10)}}>• {t}</div>)}
              <div style={{marginTop: 18, opacity: V(f, at(16, 'ghi'))}}><Nho size={28} c={CAM}>Muốn khác → ghi lại để sửa</Nho></div>
            </div>
          </Scene>

          {/* 17 công thức góp ý */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Bước 4" lon="Sửa mỗi lần một điểm" />
            <Hang y={210} gap={20}>
              {([['Chỗ nào', BLU, 'chỗ'], ['Vấn đề gì', RED, 'vấn'], ['Muốn thế nào', TEAL, 'muốn'], ['“Không đổi gì khác.”', TIM, 'không']] as const).map(([t, c, w]) => <Phim key={t} a={at(17, w)} k={t} t="" c={c} size={36} />)}
            </Hang>
            <Loi a={at(17, 'ví')} x={120} y={380} w={1680} size={32} nhan="📝 Ví dụ góp ý (đúng như bài)" dong={['Nút Đã tưới quá nhỏ, khó bấm trên điện thoại: làm to gấp đôi, màu xanh lá đậm, chữ trắng. Không đổi gì khác.']} />
          </Scene>

          {/* 18 ba vòng */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Bước 4" lon="Ba vòng, mỗi vòng một tin" />
            <Cot x={120} y={200} w={1680} gap={20}>
              <Hien a={at(18, 'một')}><The a={at(18, 'một')} c={BLU} n="1" t="Bố cục" s="Trên điện thoại: khu Lịch tưới lên trước, Tra cách chăm bên dưới" size={36} ss={28} /></Hien>
              <Hien a={at(18, 'hai')}><The a={at(18, 'hai')} c={CAM} n="2" t="Dễ dùng cho người lớn tuổi" s="Cây cần tưới: nhãn cam “Cần tưới”, nằm đầu nhóm; chữ to hơn một bậc" size={36} ss={28} /></Hien>
              <Hien a={at(18, 'ba', 1)}><The a={at(18, 'ba', 1)} c={TIM} n="3" t="Trường hợp lạ" s="Tên cây trống thì không thêm được; tên rất dài vẫn hiển thị gọn" size={36} ss={28} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 120, top: 700}}><Phim a={at(18, 'try')} k="Try fixing with Claude" t="khi bản thử báo lỗi" c={RED} /></div>
          </Scene>

          {/* 19 đối chiếu PRD */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Áp dụng quan trọng nhất" lon="Đối chiếu PRD với bản thử" />
            <div style={{position: 'absolute', left: 140, top: 200}}>
              <Bang from={at(19, 'mở')} w={[700, 400]} size={30} h={74} rows={[['Tính năng bắt buộc (ví dụ)', 'Bản thử'], ['Thêm cây', '✓'], ['Bấm Đã tưới', '✓'], ['Tra cách chăm theo tên', '✓'], ['Sửa số ngày tưới?', 'PRD chưa nói']]} noi={[[4, 1, at(19, 'thấy'), CAM]]} />
            </div>
            <div style={{...card, position: 'absolute', left: 1320, top: 230, width: 480, padding: '28px 30px', borderLeft: `12px solid ${CAM}`, opacity: V(f, at(19, 'thấy'))}}><H1 size={36} c={CAM}>Sửa PRD ngay</H1><Nho size={28} c={U.ink}>Giá trị lớn nhất của bản thử</Nho></div>
          </Scene>

          {/* 20 Share: hai nhánh */}
          <Scene from={st(20)} to={en(20)}>
            <Tieu a={st(20) + 4} nho="Bước 5" lon="Gửi người nhà xem: Share → General access" />
            <Hang y={220} gap={30}>
              <Hien a={at(20, 'only')} flex><The a={at(20, 'only')} c={BLU} t="Only you" s="Chỉ mình bạn xem được" size={40} ss={30} /></Hien>
              <Hien a={at(20, 'anyone')} flex><The a={at(20, 'anyone')} c={TEAL} n="✓" t="Anyone with the link" s="Ai có đường link đều mở được → chép link" size={40} ss={30} /></Hien>
            </Hang>
            <Cot x={120} y={470} w={1680} gap={18}>
              <Hien a={at(20, 'free')}><Dau a={at(20, 'free')} c={CAM} size={32}>Gói Free không chia sẻ được</Dau></Hien>
              <Hien a={at(20, 'đừng')}><Dau a={at(20, 'đừng')} c={RED} size={32}>Không đưa địa chỉ, số điện thoại thật vào bản thử rồi chia sẻ</Dau></Hien>
            </Cot>
          </Scene>

          {/* 21 Artifact và Claude Code */}
          <Scene from={st(21)} to={en(21)}>
            <Giua a={st(21) + 4}>Vì sao bản thật làm bằng <span style={{color: TEAL}}>Claude Code</span>?</Giua>
            <Hang x={160} y={220} gap={40}>
              <div style={{...card, flex: 1, padding: '30px 34px', borderTop: `12px solid ${CAM}`, opacity: V(f, at(21, 'artifact'))}}>
                <H1 size={42} c={CAM}>Artifact · thử, chốt ý</H1>
                {['Cả nhà không cùng ghi một lịch tưới', 'Mã nằm trong cuộc trò chuyện', 'Không giữ kín được khóa API'].map((t, i) => <div key={t} style={{marginTop: 14, fontSize: 32, fontWeight: 500, color: U.ink, opacity: V(f, at(21, 'artifact') + 12 + i * 14)}}>✗ {t}</div>)}
              </div>
              <div style={{...card, flex: 1, padding: '30px 34px', borderTop: `12px solid ${TEAL}`, opacity: V(f, at(21, 'claude', 1))}}>
                <H1 size={42} c={TEAL}>Claude Code · bản thật</H1>
                {['Thư mục file trên máy bạn', 'Có lịch sử thay đổi', 'Đưa lên mạng được'].map((t, i) => <div key={t} style={{marginTop: 14, fontSize: 32, fontWeight: 500, color: U.ink, opacity: V(f, at(21, 'claude', 1) + 12 + i * 14)}}>✓ {t}</div>)}
              </div>
            </Hang>
            <TuMoi a={at(21, 'mật')} tu="Khóa API" nghia="Giống mật khẩu để phần mềm dùng dịch vụ trả tiền; lộ ra là người khác dùng tiền của bạn" x={160} y={640} w={1600} />
          </Scene>

          {/* 22 hiểu lầm */}
          <Scene from={st(22)} to={en(22)}>
            <Giua a={st(22) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span> hay gặp</Giua>
            <Cot x={300} y={220} w={1320} gap={24}>
              <Hien a={at(22, 'bản')}><The a={at(22, 'bản')} c={RED} n="✗" t="“Bản thử chạy được là xong ứng dụng”" s="Dữ liệu mẫu, chưa lưu: chỉ để chốt bố cục, tìm chỗ thiếu" size={36} ss={28} /></Hien>
              <Hien a={at(22, 'gửi')}><The a={at(22, 'gửi')} c={RED} n="✗" t="“Gửi link là người nhận dùng đầy đủ”" s="Họ mở được bản thử, không phải ứng dụng thật" size={36} ss={28} /></Hien>
              <Hien a={at(22, 'sửa')}><The a={at(22, 'sửa')} c={RED} n="✗" t="“Sửa nhiều điểm một lần cho nhanh”" s="Hỏng thì không biết do điểm nào" size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 23 áp dụng */}
          <Scene from={st(23)} to={en(23)}>
            <Giua a={st(23) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={340} y={240} w={1240} gap={24}>
              {([['1', 'Ý tưởng ở bài trước → 6 câu hỏi', 'nhớ ghi rõ How · làm thế nào', U.teal, at(23, 'lấy')], ['2', 'Nhờ Claude viết PRD', 'có mục Để sau, tiêu chí bấm thử được', BLU, at(23, 'nhờ')], ['3', 'Làm một bản thử', 'để tìm chỗ thiếu trong PRD', TIM, at(23, 'rồi')]] as const).map(([n, t, s2, c, a]) => (
                <Hien key={n} a={a}><The a={a} c={c} n={n} t={t} s={s2} size={40} ss={30} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 24 đến lượt bạn */}
          <Scene from={st(24)} to={en(24)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Viết PRD, lưu file', 'ke-hoach-vuon-nha-minh.txt', at(24, 'một')], ['Bản thử + 3 vòng sửa', 'Mỗi vòng một điểm', at(24, 'hai')], ['Đối chiếu PRD', 'Sửa chỗ thiếu', at(24, 'ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(24, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Chúc bạn làm bản thử vui</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(24, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Ảnh Settings chụp tay; lời giao việc và kết quả lấy từ lần chạy thật khi soạn bài.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
