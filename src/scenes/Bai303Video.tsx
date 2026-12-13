// Video Làm ứng dụng 3 (06/12/2026): "Dựng ứng dụng đầu tiên theo prompt từng bước", theo KICH-BAN-BAI-303.md.
// Khuôn từng tính năng, từng nhánh (dặn 06/12/2026). Giọng Google Chirp 3 HD "Achird".
// Hình: 8 ảnh chụp thật của bài (public/bai303, lần chạy thật khi soạn bài, khung số đỏ có sẵn trong ảnh) và thẻ chữ.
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
import {BLU, CAM, Dau, RED, TEAL, The, TIM} from './Kho';
import {Anh, BaNhip, card, Cot, Giua, Hang, Hien, Lenh, Loi, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo303.json';
import tlJ from '../timeline303.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 3], ['Chuẩn bị, xin phép', 4, 11], ['Bước 1–3', 12, 17], ['Bước 4–6', 18, 23], ['Tự làm', 24, 26]] as const;
const A = (n: string) => 'bai303/' + n + '.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai303Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 3 · Làm ứng dụng với Claude Code</Nho><H1 size={56}>Dựng ứng dụng đầu tiên theo prompt từng bước</H1></div>
            <div style={{position: 'absolute', left: 120, top: 290, display: 'flex', gap: 24}}>
              <Dau a={at(1, 'prd')} c={BLU} size={34}>📄 Đã có PRD Vườn nhà mình</Dau>
              <Dau a={at(1, 'prd') + 10} c={TEAL} size={34}>⌨️ Đã cài Claude Code</Dau>
              <Dau a={at(1, 'hai')} c={CAM} size={34}>🕑 Chia 2 buổi</Dau>
            </div>
            <Hang y={470} gap={30}>
              {([['6', 'Sáu lời giao việc, mỗi lời một bước', at(1, 'sáu'), BLU], ['✓', 'Bấm thử sau từng bước', at(1, 'bấm'), TEAL], ['▶', 'Ứng dụng chạy thật trên máy', at(1, 'dựng'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
          </Scene>

          {/* 2–3 hai khái niệm */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="Khái niệm 1" e="📋" ten="Giao việc từng bước" muc={[['Không dán cả PRD rồi bảo “làm hết đi”', at(2, 'giao')], ['Khung → từng tính năng → giao diện → rà soát. Mỗi bước có phần Kiểm tra', at(2, 'cách')], ['Lỗi phát hiện sớm thì sửa rẻ hơn nhiều', at(2, 'áp')]]} />
          </Scene>
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 2" e="🗄️" ten="localStorage và “khóa”" muc={[['Ngăn nhớ nhỏ của trình duyệt, tải lại trang vẫn còn. Khóa = tên ngăn', at(3, 'localstorage')], ['Dặn một tên khóa cố định từ đầu: vuon-nha-minh:cay', at(3, 'cách')], ['Đổi khóa = mất dữ liệu cũ → bước sau luôn dặn “không đổi khóa”', at(3, 'áp')]]} />
          </Scene>

          {/* 4 bước 0: thư mục, tin tưởng */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 0" lon="Chuẩn bị thư mục" />
            <Anh src={A('00-tin-tuong-thu-muc')} a={at(4, 'khi')} x={100} y={190} w={1100} h={481} iw={1100} />
            <Cot x={1250} y={190} w={560} gap={18}>
              <Hien a={at(4, 'tạo')}><The a={at(4, 'tạo')} c={BLU} n="1" t="Documents\vuon-nha-minh" s="Mở terminal trong đó, gõ claude" size={32} ss={26} /></Hien>
              <Hien a={at(4, 'khi')}><The a={at(4, 'khi')} c={TEAL} n="2" t="↓ Yes, I trust this folder → Enter" size={32} /></Hien>
              <Hien a={at(4, 'nhấn', 1)}><The a={at(4, 'nhấn', 1)} c={RED} n="!" t="Enter ngay: Claude thoát" s="Gõ lại claude" size={32} ss={26} /></Hien>
              <Hien a={at(4, 'nếu')}><The a={at(4, 'nếu')} c={CAM} n="?" t="Hỏi dùng trình duyệt" s="No, keep browser tools off" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 5 PRD.md */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 0" lon="Đưa PRD vào thư mục" />
            <Loi a={at(5, 'đưa')} x={120} y={210} w={1680} size={34} dong={['Tạo file PRD.md, nội dung đúng y đoạn dưới, không sửa chữ nào. Chỉ tạo file này.', '[dán PRD của bạn]']} />
            <Vien at={at(5, 'từ')} x={960} y={560} c={TEAL} size={38}>Từ giờ chỉ cần nói “theo PRD.md”, Claude tự đọc</Vien>
            <TuMoi a={at(5, 'notepad')} tu="PRD.md" nghia="File chữ thường (đuôi .md), mở được bằng Notepad" x={120} y={680} w={1100} />
          </Scene>

          {/* 6 chế độ: hai nhánh dùng trong bài */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Shift + Tab · hiện ở dòng dưới ô nhập" lon="Chế độ xin phép trong bài này" />
            <Anh src={A('02-che-do-manual')} a={at(6, 'shift')} x={100} y={200} w={1100} h={366} iw={1100} />
            <Cot x={1250} y={200} w={560}>
              <Hien a={at(6, 'manual')}><The a={at(6, 'manual')} c={TEAL} t="Bước 1: manual mode on" s="Hỏi trước mỗi việc, bạn thấy nó định làm gì" size={32} ss={26} /></Hien>
              <Hien a={at(6, 'accept')}><The a={at(6, 'accept')} c={CAM} t="Từ bước 2: accept edits on" s="Tự sửa file; lệnh khác vẫn hỏi" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 7 hộp xin phép: ba nhánh */}
          <Scene from={st(7)} to={en(7)}>
            <Giua a={st(7) + 4}>Hộp xin phép: <span style={{color: TEAL}}>ba kiểu lựa chọn</span></Giua>
            <Cot x={300} y={210} w={1320} gap={22}>
              <Hien a={at(7, 'yes')}><The a={at(7, 'yes')} c={TEAL} n="1" t="Yes" s="Cho làm lần này" size={40} ss={30} /></Hien>
              <Hien a={at(7, 'yes', 1)}><The a={at(7, 'yes', 1)} c={CAM} n="2" t="Yes, and don't ask again…" s="Không hỏi lại việc tương tự" size={40} ss={30} /></Hien>
              <Hien a={at(7, 'no')}><The a={at(7, 'no')} c={RED} n="3" t="No" s="Không cho, kèm lời dặn làm khác" size={40} ss={30} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 300, top: 700}}><Phim a={at(7, 'chọn')} k="↑ ↓ Enter · hoặc nhấn số" t="để chọn" c={BLU} /></div>
          </Scene>

          {/* 8 xin chạy lệnh */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Ảnh chụp lần chạy thật" lon="Hộp xin chạy lệnh" />
            <Anh src={A('09-xin-phep-chay-lenh')} a={st(8) + 6} x={100} y={180} w={1200} h={605} iw={1200} />
            <Cot x={1340} y={180} w={470} gap={16}>
              <Hien a={at(8, 'đầu')}><The a={at(8, 'đầu')} c={BLU} n="1" t="Loại việc + lệnh" s="Bash command, node…" size={30} ss={24} /></Hien>
              <Hien a={at(8, 'bốn')}><The a={at(8, 'bốn')} c={TEAL} n="2" t="Bốn lựa chọn" s="Yes · không hỏi lại cho node · chuyển auto mode · No" size={30} ss={24} /></Hien>
              <Hien a={at(8, 'esc')}><The a={at(8, 'esc')} c={CAM} n="3" t="Esc: hủy · Tab: sửa yêu cầu" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(8, 'ngầm')} tu="Auto mode" nghia="Claude tự làm không hỏi; bộ kiểm tra chạy ngầm chặn việc rủi ro" x={1340} y={600} w={470} />
          </Scene>

          {/* 9 xin sửa file */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Ảnh chụp lần chạy thật" lon="Hộp xin sửa file" />
            <Anh src={A('10-xin-phep-sua-file')} a={st(9) + 6} x={100} y={170} w={1200} h={653} iw={1200} />
            <Cot x={1340} y={170} w={470} gap={16}>
              <Hien a={at(9, 'đầu')}><The a={at(9, 'đầu')} c={BLU} n="1" t="Tên file" s="Edit file style.css" size={30} ss={24} /></Hien>
              <Hien a={at(9, 'cộng')}><The a={at(9, 'cộng')} c={TEAL} n="2" t="+ thêm · − bỏ" s="Đọc chú thích tiếng Việt là đủ" size={30} ss={24} /></Hien>
              <Hien a={at(9, 'lựa')}><The a={at(9, 'lựa')} c={CAM} n="3" t="Lựa chọn 2" s="Chuyển accept edits cho cả phiên" size={30} ss={24} /></Hien>
            </Cot>
          </Scene>

          {/* 10 nhánh No, hiểu lầm */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Áp dụng" lon="Khi nào chọn No, khi nào cẩn thận" />
            <Loi a={at(10, 'react')} x={120} y={200} w={1680} size={30} nhan="Claude đề nghị cài React, tạo package.json? → No, dặn:" dong={['Không cài gì, làm bằng HTML, CSS, JavaScript thuần như PRD.md.']} />
            <Hang y={450} gap={30}>
              <Hien a={at(10, 'hai')} flex><The a={at(10, 'hai')} c={RED} n="✗" t="“Don't ask again cho mọi thứ”" s="Lệnh lạ: hỏi “lệnh này làm gì?” trước" size={34} ss={28} /></Hien>
              <Hien a={at(10, 'auto')} flex><The a={at(10, 'auto')} c={RED} n="✗" t="“Auto là không làm sai”" s="Chỉ chặn việc rủi ro; vẫn phải bấm thử" size={34} ss={28} /></Hien>
            </Hang>
            <TuMoi a={at(10, 'react', 1)} tu="React · package.json" nghia="React: bộ công cụ làm web người khác viết sẵn · package.json: danh sách bộ công cụ cần tải. Vườn nhà mình không cần" x={120} y={660} w={1680} />
          </Scene>

          {/* 11 vòng làm việc */}
          <Scene from={st(11)} to={en(11)}>
            <Giua a={st(11) + 4}>Vòng làm việc <span style={{color: TEAL}}>cho mỗi bước</span></Giua>
            <Hang y={240} gap={20}>
              {([['1', 'Dán lời giao việc', at(11, 'dán'), BLU], ['2', 'Chờ Claude báo xong', at(11, 'chờ'), BLU], ['3', 'Mở index.html / F5', at(11, 'mở'), TEAL], ['4', 'Bấm thử phần Kiểm tra', at(11, 'bấm'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '26px 26px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={32} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
            <Vien at={at(11, 'đạt')} x={960} y={560} c={TEAL} size={36}>Đạt rồi mới sang bước sau</Vien>
            <Vien at={at(11, 'xong', 2)} x={960} y={660} c={CAM} size={36}>Xong = bạn bấm thử và thấy đúng</Vien>
            <TuMoi a={at(11, 'chính')} tu="index.html · F5" nghia="index.html: trang chính của ứng dụng · F5: tải lại trang" x={120} y={740} w={1680} />
          </Scene>

          {/* 12 bước 1 lời */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 1 · Manual" lon="Dựng khung, chưa làm chức năng" />
            <Loi a={at(12, 'dựng')} x={120} y={190} w={1680} size={25} noi={7} na={at(12, 'rộng')} dong={['Bước 1: Dựng khung ứng dụng "Vườn nhà mình" theo PRD.md. Chưa làm chức năng.', '1. Chỉ tạo index.html, style.css, app.js. HTML, CSS, JavaScript thuần, không thư viện. Bấm đúp index.html là chạy.', '2. Chữ hiển thị tiếng Việt có dấu. Đầu trang: tiêu đề "Vườn nhà mình".', '3. Hai thẻ bấm để chuyển: "Lịch tưới" (mặc định) và "Tra cách chăm".', '4. Thẻ "Lịch tưới" có chỗ cho: ô tên cây, ô "Tưới mỗi … ngày", ô chọn vị trí, nút "Thêm", vùng danh sách.', '5. Thẻ "Tra cách chăm" có chỗ cho: ô tên cây, nút "Tra", vùng kết quả.', '', '6. Rộng tối đa 600px, căn giữa, chữ tối thiểu 16px.', 'Kiểm tra: bấm đúp index.html, thấy tiêu đề, chuyển qua lại được hai thẻ.']} />
            <TuMoi a={at(12, 'tải')} tu="Thư viện" nghia="Phần mã người khác viết sẵn, phải tải về mới dùng được" x={1300} y={720} w={520} />
          </Scene>

          {/* 13 bước 1 kết quả */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 1 · lần chạy thật" lon="Bấm đúp index.html" />
            <Anh src={A('01-buoc-1-khung')} a={st(13) + 6} x={100} y={170} w={1150} h={727} iw={1150} />
            <Cot x={1290} y={180} w={520} gap={18}>
              <Hien a={at(13, 'thanh')}><Dau a={at(13, 'thanh')} c={TEAL} size={30}>✓ file:/// · chuyển được 2 thẻ</Dau></Hien>
              <div style={{...card, padding: '24px 26px', borderLeft: `12px solid ${CAM}`, opacity: V(f, at(13, 'khác'))}}>
                <H1 size={32} c={CAM}>“Khác với yêu cầu”</H1>
                <Nho size={26} c={U.ink}>Lời giao việc: chữ 16px · PRD: 20px</Nho>
                <div style={{marginTop: 10, opacity: V(f, at(13, 'claude'))}}><Nho size={26} c={TEAL}>Claude chọn theo PRD và nói rõ → đọc, đồng ý hoặc sửa</Nho></div>
              </div>
            </Cot>
          </Scene>

          {/* 14 bước 2 lời */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 2 · Accept edits" lon="Lịch tưới" />
            <Loi a={at(14, 'thêm')} x={120} y={190} w={1680} size={25} noi={3} na={at(14, 'lưu')} dong={['1. Thêm cây bằng nút "Thêm" hoặc Enter. Tên trống hoặc toàn dấu cách thì không thêm. Ô số ngày trống thì lấy 3.', '2. Mỗi cây hiện tên, "Tưới mỗi N ngày", lần tưới gần nhất. Chưa tưới hoặc quá N ngày: nhãn "Cần tưới".', '3. Mỗi cây có nút "Đã tưới" (ghi thời điểm bấm) và nút xóa.', '4. Lưu bằng localStorage với khóa "vuon-nha-minh:cay". Mỗi cây lưu dạng { id, ten, viTri, soNgay, tuoiLuc, taoLuc }.', 'Kiểm tra: thêm 3 cây, bấm "Đã tưới" 1 cây, F5 vẫn còn đúng 3 cây, đúng trạng thái.']} />
            <div style={{position: 'absolute', left: 120, top: 680}}><Phim a={at(14, 'kiểm')} k="F5" t="tải lại: vẫn còn đúng 3 cây" c={TEAL} /></div>
          </Scene>

          {/* 15 Claude báo khác PRD */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 2 · lần chạy thật" lon="Claude báo: “chỗ này khác PRD”" />
            <Hang y={210} gap={30}>
              <Hien a={at(15, 'prd')} flex><The a={at(15, 'prd')} c={BLU} t="PRD" s="Cây mới = vừa tưới hôm nay" size={38} ss={30} /></Hien>
              <Hien a={at(15, 'prd') + 15} flex><The a={at(15, 'prd') + 15} c={CAM} t="Lời giao việc bước 2" s="Có trạng thái “Chưa tưới lần nào”" size={38} ss={30} /></Hien>
            </Hang>
            <Loi a={at(15, 'áp')} x={120} y={420} w={1680} size={30} nhan="📝 Sửa PRD ngay (đúng như bài)" dong={['Cập nhật PRD.md theo đúng cách bước 2 vừa làm (khóa lưu, cấu trúc cây, cây mới chưa tưới). Không sửa file khác.']} />
            <Vien at={at(15, 'bỏ')} x={960} y={720} c={RED} size={32}>Bỏ qua: bước rà soát kéo ứng dụng về theo PRD cũ</Vien>
          </Scene>

          {/* 16 bước 3 lời */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Bước 3" lon="Nhóm theo vị trí" />
            <Loi a={at(16, 'tiêu')} x={120} y={190} w={1680} size={26} noi={4} na={at(16, 'câu')} dong={['1. Nhóm Ban công, Phòng khách, Sân thượng, Khác. Tiêu đề kèm số cây cần tưới, ví dụ "Ban công (2 cần tưới)". Nhóm trống thì ẩn.', '2. Trong nhóm: cây cần tưới ở trên, cây vừa tưới xuống dưới.', '3. Nút "Tưới hết cây cần tưới", hỏi xác nhận trước.', '4. Thêm cây trùng tên (không phân biệt hoa thường): báo "Cây này đã có trong vườn", không thêm.', 'Không đổi khóa localStorage, không đổi cấu trúc cây.']} />
            <TuMoi a={at(16, 'ghi')} tu="Cấu trúc cây" nghia="Cách ứng dụng ghi thông tin một cây: tên, vị trí, ngày tưới" x={1300} y={720} w={520} />
          </Scene>

          {/* 17 bước 3 bấm thử, sự cố */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Bước 3" lon="Bấm thử, và hai điều cần để ý" />
            <Hang y={200} gap={20}>
              {(['3 vị trí → đúng nhóm, số đếm', '“Lưỡi Hổ” viết hoa → báo trùng', 'Tưới hết → chọn hủy, rồi đồng ý'] as const).map((t, i) => <Hien key={t} a={at(17, 'thêm') + i * 25} flex><Dau a={at(17, 'thêm') + i * 25} c={TEAL} size={30}>✓ {t}</Dau></Hien>)}
            </Hang>
            <Hang y={340} gap={30}>
              <Hien a={at(17, 'claude')} flex><The a={at(17, 'claude')} c={CAM} t="Claude tự báo giới hạn" s="So trùng không bỏ qua dấu: “luoi ho” ≠ “lưỡi hổ” → bạn quyết định" size={34} ss={28} /></Hien>
              <Hien a={at(17, 'nếu')} flex><The a={at(17, 'nếu')} c={RED} t="Dữ liệu cũ biến mất?" s="Claude đổi khóa: nhắn “Dùng lại đúng khóa vuon-nha-minh:cay, không đổi cấu trúc cây.”" size={34} ss={28} /></Hien>
            </Hang>
          </Scene>

          {/* 18 bước 4 lời */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Bước 4" lon="Tra cách chăm" />
            <Loi a={at(18, 'tạm')} x={120} y={190} w={1680} size={26} noi={4} na={at(18, 'gọi')} dong={['1. Tạm đặt danh sách 8 cây cảnh trồng trong nhà phổ biến ở Việt Nam trong app.js. Phải có "Lưỡi hổ".', '2. Gõ tên rồi bấm "Tra" hoặc Enter: không phân biệt hoa thường, khớp một phần tên.', '3. Mỗi thẻ có nút "+ Thêm vào vườn"; cây đã có thì nút ghi "Đã có trong vườn".', '4. Không tìm thấy: "Chưa có cây này trong danh sách, thử tên khác".', 'Không gọi dịch vụ AI hay trang web nào.']} />
          </Scene>

          {/* 19 bước 4 kết quả */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Bước 4 · kết quả đúng" lon="Gõ không dấu vẫn tìm được" />
            <Anh src={A('04-tra-cach-cham')} a={st(19) + 6} x={140} y={175} w={535} h={740} iw={535} />
            <Cot x={760} y={200} w={1040} gap={22}>
              <Hien a={at(19, 'gõ')}><The a={at(19, 'gõ')} c={TEAL} t="① “luoi” · ② ánh sáng, tưới nước, lưu ý · ③ + Thêm vào vườn" size={32} /></Hien>
              <Hien a={at(19, 'lần')}><The a={at(19, 'lần')} c={BLU} t="Claude tự làm thêm tìm không dấu" s="và nói rõ cách bỏ nếu bạn không muốn" size={32} ss={26} /></Hien>
              <Hien a={at(19, 'lưu')}><The a={at(19, 'lưu')} c={RED} n="!" t="Danh sách cây do Claude soạn, chưa ai kiểm" s="Bài “Chống bịa dữ liệu” xử lý việc này" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 20 bước 5 lời */}
          <Scene from={st(20)} to={en(20)}>
            <Tieu a={st(20) + 4} nho="Bước 5" lon="Giao diện điện thoại" />
            <Loi a={at(20, 'rộng')} x={120} y={190} w={1680} size={26} dong={['1. Rộng 360px không có thanh cuộn ngang; màn hình hẹp thì ô nhập và nút xếp dọc.', '2. Chữ to, nút cao tối thiểu 44px, tông xanh lá dịu, đủ tương phản cho người lớn tuổi. Nhãn "Cần tưới" màu cam.', '3. Vườn trống: "Vườn chưa có cây nào. Thêm cây đầu tiên nhé!". 4. Thêm cây xong, con trỏ về ô tên cây.', 'Không đổi chức năng và dữ liệu.']} />
            <div style={{position: 'absolute', left: 120, top: 640, display: 'flex', gap: 20}}>
              <Phim a={at(20, 'xem')} k="F12" t="mở công cụ" c={BLU} />
              <Phim a={at(20, 'xem') + 20} k="Ctrl + Shift + M" t="khổ điện thoại ~360px" c={TEAL} />
            </div>
            <TuMoi a={at(20, 'bảng')} tu="F12" nghia="Mở bảng công cụ của người làm web; ở đây chỉ để xem khổ điện thoại" x={120} y={740} w={1680} />
          </Scene>

          {/* 21 bước 5 kết quả */}
          <Scene from={st(21)} to={en(21)}>
            <Tieu a={st(21) + 4} nho="Kết quả đúng (sau bước 6)" lon="Lịch tưới, và trên khổ điện thoại" />
            <Anh src={A('03-lich-tuoi')} a={at(21, 'cây')} x={140} y={175} w={482} h={740} iw={482} />
            <Anh src={A('05-tren-dien-thoai')} a={at(21, 'trên')} x={690} y={175} w={340} h={740} iw={340} />
            <Cot x={1110} y={200} w={700} gap={18}>
              <Hien a={at(21, 'cây')}><Dau a={at(21, 'cây')} c={CAM} size={30}>① Khối “Cần tưới hôm nay”</Dau></Hien>
              <Hien a={at(21, 'cây') + 25}><Dau a={at(21, 'cây') + 25} c={CAM} size={30}>② Trạng thái có màu lẫn chữ</Dau></Hien>
              <Hien a={at(21, 'cây') + 50}><Dau a={at(21, 'cây') + 50} c={CAM} size={30}>③ Tưới hết: hỏi xác nhận</Dau></Hien>
              <Hien a={at(21, 'trên')}><Dau a={at(21, 'trên')} c={TEAL} size={30}>Điện thoại: vạch màu theo vị trí, nút to</Dau></Hien>
            </Cot>
          </Scene>

          {/* 22 bước 6 */}
          <Scene from={st(22)} to={en(22)}>
            <Tieu a={st(22) + 4} nho="Bước 6" lon="Rà soát theo PRD" />
            <Loi a={at(22, 'nhờ')} x={120} y={190} w={1000} size={24} dong={['1. Đối chiếu từng tính năng bắt buộc và tiêu chí hoàn thành: mục nào đạt, mục nào chưa.', '2. Tìm lỗi: tên rất dài, toàn dấu cách, bấm "Thêm" liên tục, số ngày âm hoặc bằng 0, dữ liệu localStorage hỏng.', '3. Sửa những gì chưa đạt, giải thích bằng lời thường.', '4. Đưa tôi danh sách bấm thử để tự kiểm tra toàn bộ.']} />
            <Cot x={1170} y={190} w={630} gap={16}>
              {([['14', 'mục PRD được đối chiếu', BLU], ['9', 'mục chưa đạt → Claude sửa hết', RED], ['25', 'việc bấm thử cho bạn', TEAL]] as const).map(([n, t, c], i) => (
                <div key={n} style={{...card, padding: '18px 26px', borderLeft: `12px solid ${c}`, display: 'flex', alignItems: 'center', gap: 20, opacity: V(f, at(22, 'lần') + i * 18)}}><H1 size={56} c={c}>{n}</H1><Nho size={30} c={U.ink}>{t}</Nho></div>
              ))}
            </Cot>
            <Vien at={at(22, 'đừng')} x={960} y={770} c={CAM} size={34}>Đừng bỏ bước này vì “mọi thứ có vẻ chạy”</Vien>
            <TuMoi a={at(22, 'ngờ')} tu="Trường hợp lạ" nghia="Người dùng làm điều không ai ngờ: để trống tên, gõ tên rất dài" x={120} y={530} w={1000} />
          </Scene>

          {/* 23 nghỉ giữa chừng */}
          <Scene from={st(23)} to={en(23)}>
            <Giua a={st(23) + 4}>Nghỉ giữa chừng</Giua>
            <Lenh a={at(23, 'exit')} x={360} y={260} w={1200} nhan="Thoát" t="/exit" />
            <Lenh a={at(23, 'hôm')} x={360} y={460} w={1200} nhan="Hôm sau, terminal trong vuon-nha-minh: làm tiếp đúng cuộc trò chuyện cũ" t="claude --continue" />
          </Scene>

          {/* 24 mẹo */}
          <Scene from={st(24)} to={en(24)}>
            <Giua a={st(24) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            <Cot x={300} y={220} w={1320} gap={24}>
              <Hien a={at(24, 'một')}><The a={at(24, 'một')} c={TEAL} n="1" t="Một lời giao việc một bước" s="Bấm thử xong mới sang bước sau" size={38} ss={30} /></Hien>
              <Hien a={at(24, 'dặn')}><The a={at(24, 'dặn')} c={BLU} n="2" t="Dặn khóa lưu dữ liệu ngay bước đầu" size={38} /></Hien>
              <Hien a={at(24, 'và')}><The a={at(24, 'và')} c={TIM} n="3" t="Không bỏ bước rà soát theo PRD" s="Lỗi lạ chỉ lộ khi người khác dùng" size={38} ss={30} /></Hien>
            </Cot>
          </Scene>

          {/* 25 áp dụng */}
          <Scene from={st(25)} to={en(25)}>
            <Giua a={st(25) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={340} y={240} w={1240} gap={24}>
              {([['1', 'Chia PRD của bạn', 'khung → từng tính năng → giao diện → rà soát', U.teal, at(25, 'chia')], ['2', 'Mỗi lời kết thúc bằng “Kiểm tra: …”', 'việc bấm thử cụ thể', BLU, at(25, 'mỗi')], ['3', 'Câu chốt mỗi bước', '“Không đổi khóa, không đổi cấu trúc dữ liệu.”', TIM, at(25, 'câu')]] as const).map(([n, t, s2, c, a]) => (
                <Hien key={n} a={a}><The a={a} c={c} n={n} t={t} s={s2} size={40} ss={30} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 26 đến lượt bạn */}
          <Scene from={st(26)} to={en(26)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Thư mục + PRD.md', 'vuon-nha-minh', at(26, 'một')], ['Đủ 6 bước', 'Bấm thử sau mỗi bước', at(26, 'hai')], ['Danh sách bấm thử', 'Làm hết ở bước rà soát', at(26, 'ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(26, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Chúc bạn dựng ứng dụng suôn sẻ</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(26, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Ảnh và số liệu từ lần chạy thật khi soạn bài.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
