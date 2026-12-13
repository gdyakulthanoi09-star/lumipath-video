// Video Làm ứng dụng 6 (06/12/2026): "Chống bịa dữ liệu và lệnh tùy chỉnh", theo KICH-BAN-BAI-306.md.
// Khuôn từng tính năng, từng nhánh; từ kỹ thuật có thẻ TỪ MỚI (dặn 06/12/2026). Giọng Google tạm để canh mốc.
// Hình: 3 ảnh chụp thật của bài (public/bai306) và thẻ chữ; lời giao việc đúng như bài.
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
import {BLU, CAM, Dau, RED, TEAL, The, TheTo, TIM} from './Kho';
import {Anh, BaNhip, card, Cot, Giua, Hang, Hien, Hl, Loi, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo306.json';
import tlJ from '../timeline306.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 5], ['Tách JSON', 6, 8], ['localhost', 9, 13], ['Quy tắc, rà soát', 14, 18], ['Lệnh /them-cay', 19, 23], ['Tự làm', 24, 27]] as const;
const A = (n: string) => 'bai306/' + n + '.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai306Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 6 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Chống bịa dữ liệu và lệnh tùy chỉnh</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260}}><Dau a={at(1, 'claude')} c={BLU} size={34}>📄 Dự án đã có CLAUDE.md</Dau></div>
            <Hang y={400} gap={30}>
              {([['🌿', 'Danh sách cây đáng tin', at(1, 'danh'), TEAL], ['🔎', 'Bắt lỗi Claude bịa, bỏ sót', at(1, 'bắt'), RED], ['⚡', 'Lệnh /them-cay', at(1, 'gói'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
          </Scene>

          {/* 2–3 khái niệm */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="Khái niệm 1" e="🤥" ten="Claude có thể bịa, rất giống thật" muc={[['Câu sai nghe hợp lý, hoặc thiếu điều lẽ ra phải có', at(2, 'câu')], ['Nghi ngờ đúng chỗ → rà lại ở phiên sạch với bộ quy tắc rõ', at(2, 'cách')], ['Dữ liệu AI soạn luôn gắn “chưa kiểm”; chỉ bạn đổi thành “đã kiểm”', at(2, 'áp')]]} />
          </Scene>
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 2" e="⚡" ten="Lệnh tùy chỉnh" muc={[['Một file chứa đoạn dặn dò hay dùng. Tên file = tên lệnh', at(3, 'file')], ['Gõ / + tên lệnh + phần muốn thêm: /them-cay Ngũ gia bì', at(3, 'cách')], ['Việc lặp lại → gói thành lệnh, lần nào cũng đủ bước', at(3, 'áp')]]} />
          </Scene>

          {/* 4 ba lỗi thật */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Lần soạn thật: 15 cây, rà lại ở phiên sạch" lon="Bịa rất giống thật" />
            <Cot x={160} y={210} w={1600} gap={20}>
              <Hien a={at(4, 'hoa')}><The a={at(4, 'hoa')} c={CAM} n="1" t="“Hoa lan: tưới 3 ngày một lần”" s="Lan hồ điệp trong nhà thường tưới thưa hơn, còn tùy chậu trồng bằng gì" size={36} ss={28} /></Hien>
              <Hien a={at(4, 'cỏ')}><The a={at(4, 'cỏ')} c={CAM} n="2" t="“Cỏ lan chi: nước máy nhiều clo làm cháy đầu lá”" s="Nghe hợp lý nhưng chưa chắc đúng" size={36} ss={28} /></Hien>
              <Hien a={at(4, 'lưỡi')}><The a={at(4, 'lưỡi')} c={RED} n="3" t="Lưỡi hổ, Trầu bà, Kim tiền: không có cảnh báo" s="Cây có thể làm trẻ nhỏ, chó mèo rát miệng hoặc nôn nếu ăn phải" size={36} ss={28} /></Hien>
            </Cot>
            <Vien at={at(4, 'thiếu')} x={960} y={820} c={RED} size={34}>Thiếu cảnh báo cũng nguy hiểm như ghi sai</Vien>
          </Scene>

          {/* 5 bảy chỗ nghi ngờ */}
          <Scene from={st(5)} to={en(5)}>
            <Giua a={st(5) + 4}>Nghi ngờ <span style={{color: RED}}>đúng chỗ</span></Giua>
            <div style={{position: 'absolute', left: 160, right: 160, top: 230, display: 'flex', flexWrap: 'wrap', gap: 22, justifyContent: 'center'}}>
              {([['🏷️', 'Tên riêng', at(5, 'tên')], ['📍', 'Nơi chốn', at(5, 'nơi')], ['🗓️', 'Năm tháng', at(5, 'năm')], ['🔢', 'Con số', at(5, 'con')], ['🔗', 'Đường link', at(5, 'đường')], ['🩺', 'Lời khuyên sức khỏe', at(5, 'lời')], ['⚠️', 'Chỗ lẽ ra có cảnh báo', at(5, 'chỗ', 2)]] as const).map(([e, t, a], i) => (
                <div key={t} style={{...card, padding: '22px 30px', borderBottom: `8px solid ${i === 6 ? RED : ACC[i % ACC.length]}`, opacity: V(f, a), transform: `scale(${0.9 + 0.1 * V(f, a)})`, fontSize: 38, fontWeight: 700, color: U.ink}}>{e} {t}</div>
              ))}
            </div>
            <Vien at={at(5, 'câu')} x={960} y={720} c={TIM} size={34}>Câu văn trôi chảy không chứng minh điều gì</Vien>
          </Scene>

          {/* 6 JSON, trạng thái */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 1" lon="Tách danh sách cây ra cay-canh.json" />
            <div style={{position: 'absolute', left: 120, top: 210, width: 820, opacity: V(f, at(6, 'mỗi'))}}>
              <div style={{...card, padding: '22px 28px', fontFamily: 'monospace', fontSize: 28, lineHeight: 1.5, color: U.ink}}>
                <div>{'{'}</div>
                <div style={{paddingLeft: 28}}>"ten": "Lưỡi hổ",</div>
                <div style={{paddingLeft: 28}}>"soNgayTuoi": 14,</div>
                <div style={{paddingLeft: 28}}>"luuY": "Tưới nhiều dễ thối gốc…",</div>
                <div style={{paddingLeft: 28, background: f >= at(6, 'mỗi') ? `${TEAL}33` : 'transparent', borderRadius: 8, fontWeight: 800}}>"trangThai": "chua-kiem"</div>
                <div>{'}'}</div>
              </div>
            </div>
            <Cot x={1000} y={210} w={800} gap={18}>
              <Hien a={at(6, 'claude')}><The a={at(6, 'claude')} c={TIM} n="🤖" t="Claude chỉ được ghi “chua-kiem”" size={34} /></Hien>
              <Hien a={at(6, 'bạn')}><The a={at(6, 'bạn')} c={TEAL} n="🙋" t="Chỉ bạn đổi thành “da-kiem”" s="Sau khi tự kiểm" size={34} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(6, 'json', 1)} b={at(6, 'trường')} tu="JSON" nghia="Cách ghi dữ liệu thành danh sách, mỗi mục có các ô đặt tên sẵn, như bảng tính viết bằng chữ" x={120} y={620} w={1680} />
            <TuMoi a={at(6, 'trường')} tu="Trường" nghia="Một ô có tên trong mỗi mục, ví dụ “ten”, “soNgayTuoi”, “trangThai”" x={120} y={620} w={1680} />
          </Scene>

          {/* 7 lời giao việc */}
          <Scene from={st(7)} to={en(7)}>
            <Loi a={st(7) + 4} x={100} y={70} w={1720} size={27} nhan="📝 Tách và mở rộng danh sách cây (đúng như bài)" noi={4} na={at(7, 'hai')} dong={['Tách danh sách cây trong app.js ra file cay-canh.json, mở rộng thành 15 cây cảnh trồng chậu trong nhà phổ biến ở Việt Nam.', 'Mỗi cây có: id (chữ thường không dấu, gạch ngang), ten, tenKhac (tên gọi khác, có thể để trống), anhSang, tuoi, soNgayTuoi (số), luuY (một câu), trangThai (luôn "chua-kiem").', 'Giữ cây "Lưỡi hổ". app.js đọc danh sách cây từ cay-canh.json.', 'Tôi đồng ý thêm file thứ tư cay-canh.json: sửa chỗ trong CLAUDE.md và PRD.md đang nói chỉ có 3 file cho khớp.', 'Tôi sẽ mở ứng dụng qua localhost, không cần hỗ trợ bấm đúp mở file.']} />
            <Vien at={at(7, 'claude')} x={960} y={820} c={CAM} size={32}>CLAUDE.md ghi “chỉ 3 file” → thiếu 2 dòng cuối, Claude dừng lại hỏi</Vien>
          </Scene>

          {/* 8 tự bỏ, tự thêm */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Kết quả đúng" lon="15 cây, cây nào cũng “chua-kiem”" />
            <Hang x={160} y={230} gap={34}>
              <Hien a={at(8, 'xương')} flex><The a={at(8, 'xương')} c={RED} n="−" t="Claude tự bỏ" s="Xương rồng, hoa hồng, ớt (cần nhiều nắng ngoài trời)" size={36} ss={28} /></Hien>
              <Hien a={at(8, 'phú')} flex><The a={at(8, 'phú')} c={TEAL} n="+" t="Claude tự thêm" s="Hồng môn, Phú quý, Bàng Singapore" size={36} ss={28} /></Hien>
            </Hang>
            <Vien at={at(8, 'đọc')} x={960} y={560} c={BLU} size={34}>Đọc kỹ những gì Claude tự bỏ, tự thêm</Vien>
            <div style={{position: 'absolute', left: 160, top: 660, width: 1600}}><Hien a={at(8, 'người')}><The a={at(8, 'người')} c={TIM} n="i" t="Claude tự ghi: lời khuyên cho 3 cây mới cần người am hiểu xem lại" size={34} /></Hien></div>
          </Scene>

          {/* 9 vì sao cần localhost */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2" lon="Mở ứng dụng qua localhost" />
            <Hang x={160} y={220} gap={34}>
              <Hien a={at(9, 'bấm')} flex><The a={at(9, 'bấm')} c={RED} n="✗" t="Bấm đúp mở file (file:///)" s="Trang không đọc được cay-canh.json" size={36} ss={28} /></Hien>
              <Hien a={at(9, 'cần')} flex><The a={at(9, 'cần')} c={TEAL} n="✓" t="Chạy máy chủ tạm trên máy" s="Mở bằng http://localhost:…" size={36} ss={28} /></Hien>
            </Hang>
            <TuMoi a={at(9, 'chương')} b={at(9, 'localhost', 1)} tu="Máy chủ tạm" nghia="Chương trình nhỏ đưa các file của ứng dụng cho trình duyệt, như một trang web thật" x={160} y={560} w={1600} />
            <TuMoi a={at(9, 'localhost', 1)} tu="localhost" nghia="“Chính máy này”: chỉ bạn mở được, người khác không vào được" x={160} y={560} w={1600} />
          </Scene>

          {/* 10 kiểm Node */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 2 · chuẩn bị" lon="Kiểm Node.js" />
            <Cot x={160} y={210} w={1000} gap={18}>
              <Phim a={at(10, 'exit')} k="/exit" t="thoát Claude" c={BLU} size={38} />
              <Phim a={at(10, 'version')} k="node --version" t="có số phiên bản là đã có" c={TEAL} size={38} />
              <Phim a={at(10, 'lts')} k="nodejs.org → LTS" t="cài xong mở terminal mới" c={TIM} size={38} />
            </Cot>
            <TuMoi a={at(10, 'phần')} b={at(10, 'lts', 1)} tu="Node.js" nghia="Phần mềm giúp máy chạy JavaScript ngoài trình duyệt; ở đây để bật máy chủ tạm" x={160} y={620} w={1600} />
            <TuMoi a={at(10, 'lts', 1)} tu="LTS" nghia="Bản hỗ trợ lâu dài: ổn định, hợp với người mới" x={160} y={620} w={1600} />
          </Scene>

          {/* 11 lời chạy máy chủ */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 100, top: 80}}><Phim a={at(11, 'continue')} k="claude --continue" t="trong thư mục vuon-nha-minh" c={BLU} size={38} /></div>
            <Loi a={at(11, 'gửi')} x={100} y={230} w={1720} size={34} nhan="📝 Chạy ứng dụng trên máy (đúng như bài)" dong={['Chạy máy chủ tạm bằng Node.js để tôi mở Vườn nhà mình qua localhost.', 'Không thêm file cấu hình hay thư viện. Không dùng Python. Cho tôi địa chỉ và cách dừng.']} />
            <div style={{position: 'absolute', left: 100, top: 560, width: 1720}}><Hien a={at(11, 'yes')}><The a={at(11, 'yes')} c={TEAL} n="✓" t="Claude xin chạy lệnh node → chọn Yes" size={36} /></Hien></div>
          </Scene>

          {/* 12 ảnh localhost */}
          <Scene from={st(12)} to={en(12)}>
            <Anh src={A('01-localhost')} a={st(12) + 6} x={160} y={150} w={520} h={718} iw={520}>
              <Hl a={at(12, 'localhost')} b={at(12, 'bấm')} x={88} w={404} y={56} h={32} c={TEAL} />
              <Hl a={at(12, 'bấm')} x={30} w={460} y={393} h={225} c={TEAL} />
            </Anh>
            <Cot x={760} y={170} w={1040} gap={18}>
              <Hien a={at(12, 'localhost')}><The a={at(12, 'localhost')} c={BLU} n="1" t="http://localhost:8080/" s="Địa chỉ Claude báo" size={34} ss={26} /></Hien>
              <Hien a={at(12, 'đúng')}><The a={at(12, 'đúng')} c={TEAL} n="2" t="Gõ “lưỡi hổ” → ra thẻ cách chăm" s="Kết quả đúng" size={34} ss={26} /></Hien>
              <Hien a={at(12, 'lịch')}><The a={at(12, 'lịch')} c={CAM} n="!" t="Lịch tưới lần đầu trống" s="Trình duyệt coi đây là nơi khác · dữ liệu cũ vẫn còn khi bấm đúp" size={34} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(12, 'cổng')} tu="Cổng (8080)" nghia="Con số sau dấu hai chấm, giống số phòng trong một tòa nhà" x={760} y={700} w={1040} />
          </Scene>

          {/* 13 dừng máy chủ */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Dừng <span style={{color: RED}}>máy chủ tạm</span></Giua>
            <Cot x={360} y={230} w={1200} gap={20}>
              <Phim a={at(13, 'control')} k="Ctrl + C" t="trong terminal đang chạy máy chủ" c={RED} size={42} />
              <Hien a={at(13, 'đóng')}><The a={at(13, 'đóng')} c={CAM} n="i" t="Đóng terminal cũng dừng" size={36} /></Hien>
            </Cot>
            <Vien at={at(13, 'áp')} x={960} y={640} c={TEAL} size={34}>Muốn xem ứng dụng thì bật · xem xong thì dừng</Vien>
          </Scene>

          {/* 14 tám quy tắc */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 100, top: 60}}><Phim a={at(14, 'memory')} k="/memory" t="chọn CLAUDE.md của dự án" c={TIM} size={34} /></div>
            <Loi a={at(14, 'thêm')} x={100} y={170} w={1720} size={25} nhan="📄 CLAUDE.md (thêm mục mới, đúng như bài)" noi={2} na={at(14, 'nhận')} dong={['## Quy tắc dữ liệu cây cảnh (cay-canh.json)', '1. Chỉ ghi điều phổ biến, dễ kiểm. Không ghi năm du nhập, người lai tạo, giai thoại, phong thủy.', '2. Nhận định còn tranh luận (ví dụ "lọc sạch không khí", "chữa bệnh"): không khẳng định như sự thật. Bỏ đi hoặc ghi "cần kiểm: …".', '3. Số ngày tưới là gợi ý cho cây trồng chậu trong nhà ở Việt Nam. Không chắc thì ghi "cần kiểm: …" vào luuY.', '4. Cây độc với trẻ nhỏ, chó mèo: ghi vào luuY khi chắc chắn; không chắc thì ghi "cần kiểm: độc tính".', '5. Không bịa nguồn, không ghi link chưa mở được.', '6. Cây mới luôn "chua-kiem". Không bao giờ tự đổi sang "da-kiem".', '7. Không thêm cây trùng tên.', '8. Sửa xong: kiểm file còn là JSON hợp lệ, báo tổng số cây và số cây "chua-kiem".']} />
          </Scene>

          {/* 15 ba điều chính */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba điều <span style={{color: TEAL}}>quan trọng nhất</span></Giua>
            <Cot x={260} y={200} w={1400} gap={18}>
              <Hien a={at(15, 'không')}><The a={at(15, 'không')} c={CAM} n="1" t="Không chắc → ghi “cần kiểm: …”" size={36} /></Hien>
              <Hien a={at(15, 'cây')}><The a={at(15, 'cây')} c={RED} n="2" t="Cây mới luôn “chua-kiem”, không tự đổi sang “da-kiem”" size={36} /></Hien>
              <Hien a={at(15, 'sửa')}><The a={at(15, 'sửa')} c={BLU} n="3" t="Sửa xong: kiểm JSON hợp lệ, báo số cây chưa kiểm" size={36} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 260, top: 560}}><Phim a={at(15, 'lưu')} k="Ctrl + S" t="lưu, rồi đóng cửa sổ soạn thảo" c={TIM} size={32} /></div>
            <TuMoi a={at(15, 'hợp', 1)} tu="Hợp lệ" nghia="File vẫn đúng cách ghi JSON. Sai một dấu phẩy là ứng dụng không đọc được" x={260} y={680} w={1400} />
          </Scene>

          {/* 16 rà ở phiên sạch */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Bước 4" lon="Rà soát với “con mắt mới”" />
            <div style={{position: 'absolute', left: 100, top: 200}}><Phim a={at(16, 'clear')} k="/clear" t="trước: Claude dễ bênh câu cũ" c={RED} size={36} /></div>
            <Loi a={at(16, 'nhờ')} x={100} y={330} w={1720} size={32} nhan="📝 Rà soát theo quy tắc (đúng như bài)" noi={1} na={at(16, 'chưa')} dong={['Đọc mục "Quy tắc dữ liệu cây cảnh" trong CLAUDE.md, rà soát cay-canh.json.', 'Lập bảng: tên cây | trường có vấn đề | vì sao vi phạm | đề xuất sửa. Chưa sửa file.']} />
            <TuMoi a={at(16, 'phiên')} tu="Phiên sạch" nghia="Cuộc trò chuyện mới: Claude không còn nhớ những gì mình vừa viết" x={100} y={640} w={1720} />
          </Scene>

          {/* 17 ảnh bảng rà soát */}
          <Scene from={st(17)} to={en(17)}>
            <Anh src={A('02-ra-soat-cay-canh')} a={st(17) + 6} x={80} y={150} w={1100} h={690} iw={1100} t={100}>
              <Hl a={at(17, 'mười')} b={at(17, 'nhiều')} y={106} h={78} c={BLU} />
              <Hl a={at(17, 'nhiều')} b={at(17, 'có')} y={228} h={62} c={RED} />
              <Hl a={at(17, 'có')} y={420} h={98} c={CAM} />
            </Anh>
            <Cot x={1220} y={170} w={620} gap={18}>
              <Hien a={at(17, 'mười')}><The a={at(17, 'mười')} c={BLU} t="11 vấn đề / 15 cây" s="Chính Claude tìm ra, trong cây nó soạn" size={34} ss={26} /></Hien>
              <Hien a={at(17, 'nhiều')}><The a={at(17, 'nhiều')} c={RED} t="Nhiều nhất: thiếu cảnh báo độc" s="Ví dụ Lưỡi hổ (1)" size={34} ss={26} /></Hien>
              <Hien a={at(17, 'có')}><The a={at(17, 'có')} c={CAM} t="Ngọc ngân (2)" s="Tên gọi cho hơn một loại cây" size={34} ss={26} /></Hien>
              <Hien a={at(17, 'chưa')}><The a={at(17, 'chưa')} c={TIM} n="!" t="Đề xuất theo hiểu biết chung, chưa tra nguồn" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 18 duyệt, tự kiểm */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4}>Duyệt <span style={{color: TEAL}}>từng dòng</span></Giua>
            <Cot x={300} y={210} w={1320} gap={20}>
              <Hien a={at(18, 'đồng')}><The a={at(18, 'đồng')} c={BLU} n="1" t="Nhắn: “Sửa theo dòng 1, 2, 5”" size={38} /></Hien>
              <Hien a={at(18, 'tự')}><The a={at(18, 'tự')} c={TEAL} n="2" t="Tự kiểm từng cây" s="Hỏi người bán cây lâu năm · đọc sách cây cảnh" size={38} ss={30} /></Hien>
              <Hien a={at(18, 'chắc')}><The a={at(18, 'chắc')} c={TIM} n="3" t="Chắc rồi mới đổi sang “da-kiem”" size={38} /></Hien>
            </Cot>
            <Vien at={at(18, 'người')} x={960} y={700} c={RED} size={36}>Người kiểm cuối vẫn là bạn</Vien>
          </Scene>

          {/* 19 file lệnh */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Bước 5" lon="Lệnh /them-cay" />
            <Loi a={at(19, 'nhờ')} x={100} y={190} w={1100} size={27} nhan="📄 .claude/commands/them-cay.md" dong={['---', 'description: Thêm một cây vào cay-canh.json theo quy tắc kiểm chứng', 'argument-hint: <tên cây>', '---', 'Thêm cây "$ARGUMENTS" vào cay-canh.json.', '… (5 bước, xem cảnh sau)']} noi={4} na={at(19, 'arguments')} />
            <Cot x={1240} y={190} w={580} gap={16}>
              <Hien a={at(19, 'description')}><The a={at(19, 'description')} c={BLU} t="description" s="Mô tả lệnh" size={32} ss={26} /></Hien>
              <Hien a={at(19, 'argument')}><The a={at(19, 'argument')} c={TEAL} t="argument-hint" s="Gợi ý hiện ra khi bạn gõ lệnh" size={32} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(19, 'arguments')} tu="$ARGUMENTS" nghia="Chỗ trống, được thay bằng chữ bạn gõ sau tên lệnh. Gõ /them-cay Ngũ gia bì → $ARGUMENTS = Ngũ gia bì" x={100} y={660} w={1720} />
          </Scene>

          {/* 20 năm bước */}
          <Scene from={st(20)} to={en(20)}>
            <Tieu a={st(20) + 4} nho="Thân lệnh" lon="Năm bước, đúng như bài" />
            <Cot x={200} y={190} w={1520} gap={14}>
              {([['Cây đã có (so tên không phân biệt hoa thường) → dừng, báo tôi', at(20, 'cây'), CAM], ['Soạn đủ các trường theo “Quy tắc dữ liệu cây cảnh”', at(20, 'soạn'), BLU], ['trangThai luôn “chua-kiem”. Không chắc thì “cần kiểm: …”', at(20, 'trạng'), RED], ['Hiện bản nháp dạng bảng, chờ tôi đồng ý rồi mới ghi', at(20, 'hiện'), TEAL], ['Ghi xong: kiểm JSON hợp lệ, báo tổng số cây', at(20, 'xong'), TIM]] as const).map(([t, a, c], i) => (
                <Hien key={t} a={a}><The a={a} c={c} n={String(i + 1)} t={t} size={32} /></Hien>
              ))}
            </Cot>
            <Vien at={at(20, 'bước', 1)} x={960} y={830} c={TEAL} size={32}>Bước chờ đồng ý giữ dữ liệu không bị ghi bừa</Vien>
          </Scene>

          {/* 21 ảnh /them-cay */}
          <Scene from={st(21)} to={en(21)}>
            <Hang x={80} y={60} gap={18}>
              <Phim a={st(21) + 6} k="Yes" t="khi Claude xin ghi vào .claude" c={TEAL} size={28} />
              <Phim a={at(21, 'exit')} k="/exit → claude" t="để lệnh được nạp" c={BLU} size={28} />
              <Phim a={at(21, 'gõ')} k="/them-cay Ngũ gia bì" t="" c={TIM} size={28} />
            </Hang>
            <Anh src={A('03-them-cay')} a={at(21, 'gõ')} x={80} y={180} w={1100} h={700} iw={1100} t={90}>
              <Hl a={at(21, 'báo')} b={at(21, 'hiện')} y={36} h={50} c={BLU} />
              <Hl a={at(21, 'hiện')} b={at(21, 'cần')} y={338} h={26} c={RED} />
              <Hl a={at(21, 'cần')} b={at(21, 'giải')} y={310} h={26} c={CAM} />
              <Hl a={at(21, 'giải')} b={at(21, 'chờ')} y={480} h={110} c={TEAL} />
              <Hl a={at(21, 'chờ')} y={631} h={56} c={TIM} />
            </Anh>
            <Cot x={1220} y={200} w={620} gap={14}>
              {([['Chưa có, kể cả tên gọi khác', at(21, 'báo'), BLU], ['Trạng thái “chua-kiem”', at(21, 'hiện'), RED], ['“cần kiểm: độc tính”', at(21, 'cần'), CAM], ['Giải thích vì sao 5 ngày tưới', at(21, 'giải'), TEAL], ['Chờ bạn đồng ý mới ghi', at(21, 'chờ'), TIM]] as const).map(([t, a, c]) => (
                <Hien key={t} a={a}><The a={a} c={c} n="✓" t={t} size={30} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 22 trùng tên, lệnh chưa nạp */}
          <Scene from={st(22)} to={en(22)}>
            <Tieu a={st(22) + 4} nho="Thử thêm" lon="/them-cay lưỡi hổ" />
            <Cot x={200} y={200} w={1520} gap={20}>
              <Hien a={at(22, 'thử')}><The a={at(22, 'thử')} c={TEAL} n="✓" t="Claude dừng, báo cây đã có, không sửa gì" s="Lần chạy thật" size={38} ss={28} /></Hien>
              <Hien a={at(22, 'gõ')}><The a={at(22, 'gõ')} c={BLU} n="/" t="Gõ / thấy /them-cay trong danh sách gợi ý" s="Lệnh đã được nạp" size={38} ss={28} /></Hien>
              <Hien a={at(22, 'nếu')}><The a={at(22, 'nếu')} c={RED} n="!" t="“Lệnh chưa có trong phiên này”?" s="Đừng để Claude tự làm bằng tay · kiểm file lệnh, thoát và mở lại" size={38} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 23 nhánh mở rộng */}
          <Scene from={st(23)} to={en(23)}>
            <Giua a={st(23) + 4}>Hai <span style={{color: TEAL}}>nhánh mở rộng</span></Giua>
            <Hang x={140} y={210} gap={36}>
              <Hien a={at(23, 'lệnh')} flex><The a={at(23, 'lệnh')} c={BLU} t="Nhiều phần: $0, $1" s="/doi-trang-thai &quot;Lan ý&quot; da-kiem → $0 = Lan ý · $1 = da-kiem" size={36} ss={28} /></Hien>
              <Hien a={at(23, 'lệnh', 1)} flex><The a={at(23, 'lệnh', 1)} c={TIM} t="Mọi dự án" s="Đặt file ở ~/.claude/commands/ (thư mục người dùng)" size={36} ss={28} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 140, top: 560, width: 1640}}><Hien a={at(23, 'theo')}><The a={at(23, 'theo')} c={CAM} n="📘" t="Tài liệu chính thức: lệnh tùy chỉnh nay gộp vào nhóm kỹ năng (skill)" s="File trong .claude/commands vẫn chạy bình thường · bài sau nói kỹ" size={34} ss={28} /></Hien></div>
          </Scene>

          {/* 24 hiểu lầm */}
          <Scene from={st(24)} to={en(24)}>
            <Giua a={st(24) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={300} y={220} w={1320} gap={24}>
              <Hien a={at(24, 'claude')}><The a={at(24, 'claude')} c={RED} n="✗" t="“Claude viết trôi chảy thì chắc đúng”" s="Câu sai thường nghe rất hợp lý" size={36} ss={28} /></Hien>
              <Hien a={at(24, 'bảo')}><The a={at(24, 'bảo')} c={RED} n="✗" t="“Bảo Claude tự kiểm lại là đủ”" s="Cùng cuộc trò chuyện, Claude dễ bênh câu cũ → /clear + quy tắc rõ, bạn duyệt cuối" size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 25 mẹo */}
          <Scene from={st(25)} to={en(25)}>
            <Giua a={st(25) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🏷️', 'Dữ liệu AI tạo: “chưa kiểm”', 'Chỉ người đổi sang “đã kiểm”', BLU, at(25, 'dữ')], ['🧼', 'Rà ở phiên sạch', '/clear trước khi nhờ kiểm', TEAL, at(25, 'rà')], ['✋', 'Lệnh ghi dữ liệu có bước duyệt', 'Hiện bản nháp, chờ đồng ý', TIM, at(25, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={230} w={540} h={440} from={st(25) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={90} />
            ))}
          </Scene>

          {/* 26 áp dụng */}
          <Scene from={st(26)} to={en(26)}>
            <Giua a={st(26) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={240} w={1320} gap={24}>
              <Hien a={at(26, 'thì')}><The a={at(26, 'thì')} c={U.teal} n="1" t="Dữ liệu Claude soạn (món ăn, địa điểm, giá cả)" s="Thêm ô trạng thái “chưa kiểm” + mục quy tắc trong CLAUDE.md" size={38} ss={30} /></Hien>
              <Hien a={at(26, 'việc')}><The a={at(26, 'việc')} c={TIM} n="2" t="Nhờ từ 3 lần trở lên → gói thành lệnh" size={38} /></Hien>
            </Cot>
          </Scene>

          {/* 27 đến lượt bạn */}
          <Scene from={st(27)} to={en(27)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tách ra JSON', 'Có ô trạng thái', at(27, 'một')], ['/clear rồi rà soát', 'Chưa sửa file', at(27, 'hai')], ['Lệnh /them-cay', 'Cây mới và cây đã có', at(27, 'ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(27, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Chúc bạn có bộ dữ liệu đáng tin</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(27, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Ảnh chụp từ lần chạy thật khi soạn bài.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
