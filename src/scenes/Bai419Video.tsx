// Video Làm website trên Desktop 19 (09/12/2026): "Bảo mật và pháp lý cơ bản cho website nhỏ", theo KICH-BAN-BAI-419.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Số hiệu luật chép đúng chữ bài.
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
import {card, Cot, Giua, Hang, Hien, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo419.json';
import tlJ from '../timeline419.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Tài khoản', 1, 5], ['Bí mật', 6, 8], ['Ảnh, nội dung', 9, 11], ['Dữ liệu khách', 12, 15], ['Tự làm', 16, 18]] as const;

const Y = '#f2c94c';
const Lenh: React.FC<{a: number; lines: React.ReactNode[]; y?: number; size?: number; x?: number; w?: number}> = ({a, lines, y = 210, size = 26, x = 160, w = 1600}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: '20px 30px', background: '#0f2430', fontFamily: 'monospace', fontSize: size, lineHeight: 1.55, color: '#e6f1f5'}}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </div>
  );
};

// Nhãn luật: chép đúng số hiệu trong chữ bài
const Luat: React.FC<{a: number; x: number; y: number; w: number; ten: string; so: string; hl?: string; c: string}> = ({a, x, y, w, ten, so, hl, c}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: '18px 26px', borderLeft: `10px solid ${c}`}}>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c}}>⚖️ {ten}</div>
        <div style={{fontFamily: FONT, fontSize: 24, color: U.ink, marginTop: 4}}>{so}{hl && <span style={{marginLeft: 16, padding: '2px 12px', borderRadius: 8, background: `${c}1a`, color: c, fontWeight: 700}}>{hl}</span>}</div>
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai419Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 19 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Bảo mật và pháp lý cơ bản</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🌐 Website đang chạy</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'khóa')} flex><The a={at(1, 'khóa')} c={CAM} n="🔐" t="Khóa cửa tài khoản" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'kiểm')} flex><The a={at(1, 'kiểm')} c={TIM} n="🖼️" t="Quyền dùng ảnh" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'thêm')} flex><The a={at(1, 'thêm')} c={TEAL} n="📄" t="Trang chính sách" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 ba nỗi sợ, phạm vi */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Bảo vệ mọi thứ bạn đã xây" lon="Người làm nghề lâu năm sợ gì" />
            <Hang x={160} y={200} gap={18}>
              <Hien a={at(2, 'tài')} flex><The a={at(2, 'tài')} c={RED} n="🔓" t="Tài khoản bị chiếm" size={30} style={{minHeight: 110}} /></Hien>
              <Hien a={at(2, 'dữ')} flex><The a={at(2, 'dữ')} c={CAM} n="📤" t="Dữ liệu khách bị lộ" size={30} style={{minHeight: 110}} /></Hien>
              <Hien a={at(2, 'thư')} flex><The a={at(2, 'thư')} c={TIM} n="✉️" t="Thư khiếu nại bản quyền" size={30} style={{minHeight: 110}} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 160, right: 160, top: 380, opacity: V(f, at(2, 'lưu'))}}>
              <div style={{...card, padding: '18px 26px', background: '#fff6e5', borderLeft: `10px solid ${CAM}`, fontFamily: FONT, fontSize: 28, color: U.ink}}>
                <b style={{color: CAM}}>Phạm vi:</b> kiến thức chung, không phải tư vấn pháp lý. Quy định có thể thay đổi. Trước khi kinh doanh thật, hỏi cơ quan có thẩm quyền hoặc luật sư.
              </div>
            </div>
          </Scene>

          {/* 3 bốn tài khoản */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1 · mất một là có thể mất website" lon="Bốn tài khoản website phụ thuộc" />
            <Hang x={160} y={200} gap={16}>
              {([['🐙', 'GitHub'], ['🌐', 'Netlify'], ['🏷️', 'Nơi mua tên miền'], ['✳️', 'Claude']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(3, 'github') + i * 8} flex><The a={at(3, 'github') + i * 8} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(3, 'mỗi')} x={960} y={380} c={TEAL} size={30}>🔑 Mỗi tài khoản một mật khẩu riêng, lưu trong trình quản lý mật khẩu</Vien>
          </Scene>

          {/* 4 2FA */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1 · GitHub" lon="Bật xác thực hai lớp (2FA)" />
            <Hang x={160} y={200} gap={12}>
              {([['1', 'Ảnh đại diện → Settings', at(4, 'trên')], ['2', 'Password and authentication', at(4, 'trên') + 20], ['3', 'Enable two-factor authentication', at(4, 'enable')], ['4', 'Ứng dụng xác thực trên điện thoại', at(4, 'dùng')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={26} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(4, 'xác', 2)} tu="Xác thực hai lớp (2FA)" nghia="Ngoài mật khẩu, còn cần thêm một mã từ điện thoại của bạn" x={160} y={390} w={1600} />
          </Scene>

          {/* 5 mã khôi phục */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · tiếp" lon="Lưu mã khôi phục" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(5, 'lưu')}><The a={at(5, 'lưu')} c={RED} n="🧾" t="Recovery codes ở nơi an toàn" s="Mất điện thoại mà không có mã: có thể mất tài khoản" size={30} ss={25} /></Hien>
              <Hien a={at(5, 'dùng')}><The a={at(5, 'dùng')} c={BLU} n="📧" t="Email giữ lâu dài, chính bạn kiểm soát" size={30} /></Hien>
              <Hien a={at(5, 'không')}><The a={at(5, 'không')} c={TEAL} n="🤝" t="Không dùng chung tài khoản: mời người giúp bằng tính năng cộng tác" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 6 khóa bí mật */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2" lon="Không để lộ bí mật" />
            <TuMoi a={at(6, 'khóa')} tu="Khóa bí mật" nghia="Chuỗi ký tự để xác nhận quyền truy cập một dịch vụ, ví dụ khóa API" x={160} y={200} w={1600} />
            <Vien at={at(6, 'website')} x={960} y={380} c={TEAL} size={30}>Website tĩnh của khóa này: gần như không cần khóa nào</Vien>
          </Scene>

          {/* 7 bốn quy tắc */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2 · quy tắc vẫn cần nhớ" lon="Bốn điều không bao giờ" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 200, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              {([['💬', 'Không dán mật khẩu, khóa, mã OTP vào ô chat', at(7, 'không'), RED], ['📂', 'Không đưa khóa bí mật vào public', at(7, 'không', 1), CAM], ['🔄', 'Lỡ lộ: đổi ngay · xóa file không đủ, vẫn còn trong lịch sử Git', at(7, 'lỡ'), TIM], ['🔑', 'Tự đăng nhập trên trang chính thức của dịch vụ', at(7, 'claude'), TEAL]] as const).map(([n, t, a, c]) => (
                <Hien key={t} a={a}><The a={a} c={c} n={n} t={t} size={28} style={{minHeight: 120}} /></Hien>
              ))}
            </div>
          </Scene>

          {/* 8 prompt rà soát */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Trước mỗi lần ra mắt lớn" lon="Nhờ Claude rà soát" />
            <Lenh a={at(8, 'trước')} y={200} size={26} lines={[
              'Rà toàn bộ thư mục dự án và lịch sử Git hiện có.',
              <span style={{opacity: V(f, at(8, 'có'))}}>Có file nào giống mật khẩu, khóa API, thông tin khách, hoặc file nội bộ</span>,
              <span style={{opacity: V(f, at(8, 'có'))}}>nằm trong public hay đã được commit không?</span>,
              <span style={{opacity: V(f, at(8, 'chỉ'))}}><span style={{color: Y}}>Chỉ báo tên file và loại rủi ro, không in giá trị bí mật ra.</span></span>,
            ]} />
          </Scene>

          {/* 9 quyền dùng ảnh */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3" lon="Ảnh này dùng được không?" />
            <Cot x={160} y={190} w={1600} gap={12}>
              <Hien a={at(9, 'ảnh', 1)}><The a={at(9, 'ảnh', 1)} c={TEAL} n="✓" t="Ảnh tự chụp: được · có người trong ảnh thì xin phép" size={30} /></Hien>
              <Hien a={at(9, 'ảnh', 3)}><The a={at(9, 'ảnh', 3)} c={RED} n="✗" t="Ảnh từ Google, Facebook, website khác: mặc định là không" size={30} /></Hien>
              <Hien a={at(9, 'thư')}><The a={at(9, 'thư')} c={CAM} n="📜" t="Thư viện ảnh miễn phí: theo đúng giấy phép" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(9, 'giấy', 1)} tu="Giấy phép" nghia="Điều kiện chủ ảnh cho phép bạn dùng" x={160} y={500} w={1600} />
          </Scene>

          {/* 10 ảnh AI */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3" lon="Ảnh do AI tạo" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(10, 'kiểm')}><The a={at(10, 'kiểm')} c={BLU} n="📋" t="Kiểm tra điều khoản công cụ" size={30} /></Hien>
              <Hien a={at(10, 'ảnh', 1)}><The a={at(10, 'ảnh', 1)} c={RED} n="✗" t="Không tạo ảnh giả là sản phẩm thật" size={30} /></Hien>
              <Hien a={at(10, 'ảnh', 2)}><The a={at(10, 'ảnh', 2)} c={TIM} n="🏷️" t="Dễ gây nhầm là thật: ghi rõ do AI tạo" size={30} /></Hien>
            </Cot>
            <Luat a={at(10, 'luật')} x={160} y={560} w={1600} c={TIM} ten="Luật Trí tuệ nhân tạo 2025" so="Điều 11" />
          </Scene>

          {/* 11 chữ do Claude viết */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Trách nhiệm vẫn thuộc về bạn" lon="Chữ do Claude viết" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 200, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              {([['📦', 'Hàng thật khớp ảnh và lời giới thiệu', at(11, 'hàng'), BLU], ['⭐', 'Không đánh giá, số liệu, giải thưởng không có thật', at(11, 'không'), RED], ['™️', 'Không dùng logo, thương hiệu người khác gây hiểu lầm', at(11, 'không', 2), TIM], ['⏱️', 'Cam kết như “giao trong 2 giờ” phải làm được', at(11, 'cam'), CAM]] as const).map(([n, t, a, c]) => (
                <Hien key={t} a={a}><The a={a} c={c} n={n} t={t} size={28} style={{minHeight: 120}} /></Hien>
              ))}
            </div>
          </Scene>

          {/* 12 luật dữ liệu */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 4 · form đã thu tên, số điện thoại" lon="Bạn đang giữ dữ liệu cá nhân" />
            <Luat a={at(12, 'luật')} x={160} y={220} w={1600} c={BLU} ten="Luật Bảo vệ dữ liệu cá nhân" so="Số 91/2025/QH15" hl="Hiệu lực từ 01/01/2026" />
          </Scene>

          {/* 13 sáu việc */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 4 · tối thiểu" lon="Sáu việc nên làm" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoFlow: 'column', gridTemplateRows: 'repeat(3, auto)', gap: 12}}>
              {([['1', 'Chỉ thu điều cần thiết', at(13, 'chỉ')], ['2', 'Nói rõ mục đích ngay chỗ thu', at(13, 'nói')], ['3', 'Giới hạn người xem câu trả lời', at(13, 'giới')], ['4', 'Xóa khi không còn cần', at(13, 'xóa')], ['5', 'Có cách để khách xem, sửa, xóa', at(13, 'có')], ['6', 'Gửi quảng cáo: phải được đồng ý trước', at(13, 'muốn')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={27} style={{minHeight: 84}} /></Hien>
              ))}
            </div>
            <Luat a={at(13, 'muốn')} x={160} y={540} w={1600} c={CAM} ten="Nghị định 91/2020/NĐ-CP" so="Áp dụng khi gửi tin quảng cáo" />
          </Scene>

          {/* 14 prompt chính sách */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bản nháp để bạn đọc và chỉnh" lon="Nhờ Claude soạn trang chính sách" />
            <Lenh a={at(14, 'nhờ')} y={190} size={23} lines={[
              <>Tạo trang <span style={{color: Y}}>public/chinh-sach.html</span> (có liên kết ở chân trang cả 4 trang), dễ hiểu, gồm:</>,
              'thu thông tin gì, dùng làm gì, ai xem được, lưu ở đâu, giữ bao lâu, khách yêu cầu xóa bằng cách nào.',
              <span style={{opacity: V(f, at(14, 'ghi'))}}>Ghi [CẦN BỔ SUNG] cho tên chủ thể, địa chỉ, cách liên hệ.</span>,
              <span style={{opacity: V(f, at(14, 'đầu'))}}><span style={{color: Y}}>Đầu trang ghi đây là bản nháp, chưa được chuyên gia pháp lý rà soát.</span></span>,
            ]} />
            <TuMoi a={at(14, 'trang', 2)} tu="Trang chính sách" nghia="Trang nói rõ bạn làm gì với thông tin của khách" x={160} y={470} w={1600} />
          </Scene>

          {/* 15 người bán, TMĐT */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Công khai ai là người bán" lon="Thông tin người bán" />
            <Hang x={160} y={200} gap={14}>
              {([['🏪', 'Tên hộ kinh doanh / doanh nghiệp'], ['📍', 'Địa chỉ'], ['📞', 'Số điện thoại'], ['📧', 'Email']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(15, 'website') + 10 + i * 8} flex><The a={at(15, 'website') + 10 + i * 8} c={ACC[i]} n={e} t={t} size={26} style={{minHeight: 100}} /></Hien>
              ))}
            </Hang>
            <Luat a={at(15, 'luật')} x={160} y={360} w={1600} c={TIM} ten="Luật Thương mại điện tử" so="Số 122/2025/QH15" hl="Hiệu lực từ 01/07/2026" />
            <Vien at={at(15, 'đặt')} x={960} y={540} c={CAM} size={26}>Có đặt hàng, thanh toán trực tuyến: có thể phát sinh nghĩa vụ riêng · xác nhận lại trước khi bán</Vien>
          </Scene>

          {/* 16 hiểu lầm */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(16, 'website')}><The a={at(16, 'website')} c={RED} n="✗" t="“Website nhỏ không ai để ý”" s={f >= at(16, 'sai') ? 'Tấn công tự động quét hàng loạt' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'ảnh')}><The a={at(16, 'ảnh')} c={RED} n="✗" t="“Ảnh trên mạng thì ai dùng cũng được”" s={f >= at(16, 'sai', 1) ? 'Đăng công khai không có nghĩa là cho phép dùng' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'claude')}><The a={at(16, 'claude')} c={RED} n="✗" t="“Claude viết chính sách thì chắc đúng luật”" s={f >= at(16, 'sai', 2) ? 'Bản nháp phải được người có chuyên môn rà soát' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 17 mẹo */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🔐', '2FA + mã khôi phục', 'Cho mọi tài khoản website phụ thuộc', BLU, at(17, 'xác')], ['🗂️', 'Bảng nguồn gốc ảnh', 'Trả lời khiếu nại trong một phút', TIM, at(17, 'bảng')], ['📄', 'Chính sách theo việc thật', 'Sửa bản nháp cho khớp cách bạn làm', TEAL, at(17, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(17) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 18 đến lượt bạn */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['2FA cho GitHub', 'Lưu mã khôi phục', at(18, 'một')], ['Rà soát bí mật', 'Lập bảng nguồn gốc ảnh', at(18, 'hai')], ['Trang chính sách', 'Sửa cho khớp việc bạn làm', at(18, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(18, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: chọn nơi đặt website</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Nội dung là kiến thức chung, không phải tư vấn pháp lý. Claude, Claude Code là sản phẩm của Anthropic. GitHub, Netlify, Google, Facebook là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
