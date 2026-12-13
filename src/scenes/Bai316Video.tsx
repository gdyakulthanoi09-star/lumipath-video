// Video Làm ứng dụng 16 (08/12/2026): "Gắn tên miền riêng cho ứng dụng", theo KICH-BAN-BAI-316.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Hình: sơ đồ thật 01-ten-mien-tro-ve-dau (1400×477). Trang Vercel, nơi mua tên miền, Supabase chỉ nêu bằng chữ.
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
import {Anh, BaNhip, card, Cot, Giua, Hang, Hien, Hl, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo316.json';
import tlJ from '../timeline316.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Tên miền', 1, 5], ['DNS', 6, 7], ['Trỏ DNS', 8, 14], ['Supabase', 15, 16], ['Tự làm', 17, 20]] as const;
const A = (n: string) => 'bai316/' + n + '.webp';
const mono: React.CSSProperties = {fontFamily: 'monospace', fontWeight: 700};

export type VideoProps = {mcDebug?: boolean};
export const Bai316Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 16 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Gắn tên miền riêng cho ứng dụng</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'ứng')} c={BLU} size={34}>🔐 Ứng dụng đã có đăng nhập</Dau></div>
            <Hang y={390} gap={30}>
              <div style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${CAM}`, opacity: V(f, at(1, 'sau'))}}><Nho size={26} c="#7a8596">Trước</Nho><div style={{...mono, fontSize: 34, color: U.ink}}>vuon-nha-minh-xxxx.vercel.app</div></div>
              <div style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${TEAL}`, opacity: V(f, at(1, 'thay'))}}><Nho size={26} c="#7a8596">Sau</Nho><div style={{...mono, fontSize: 34, color: TEAL}}>ten-mien-cua-ban.id.vn</div></div>
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={660} c={BLU} size={32}>Khoảng 30 phút, chưa tính lúc chờ mua</Vien>
            <Vien at={at(1, 'việc')} x={960} y={750} c={CAM} size={30}>Không bắt buộc · tốn phí hằng năm</Vien>
          </Scene>

          {/* 2 tên miền */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="Khái niệm 1" e="🏷️" ten="Tên miền" muc={[['Địa chỉ website người dùng gõ vào trình duyệt', at(2, 'tên')], ['Mua ở nhà đăng ký, trả phí theo năm', at(2, 'cách')], ['Cả nhà gõ một tên ngắn, không nhớ link dài', at(2, 'áp')]]} />
            <TuMoi a={at(2, 'nhà', 2)} tu="Nhà đăng ký" nghia="Công ty được phép bán tên miền" x={120} y={710} w={1680} />
          </Scene>

          {/* 3 .vn .com */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1" lon="Chọn và mua tên miền" />
            <Hang x={160} y={210} gap={34}>
              <Hien a={at(3, 'tên')} flex><The a={at(3, 'tên')} c={TEAL} n=".vn" t="Nhà đăng ký trong nước" s="Có tên trong danh sách VNNIC · khai thông tin, xác thực danh tính" size={36} ss={28} /></Hien>
              <Hien a={at(3, 'tên', 2)} flex><The a={at(3, 'tên', 2)} c={BLU} n=".com" t="Nhà đăng ký quốc tế" s="Hoặc mua ngay trên Vercel" size={36} ss={28} /></Hien>
            </Hang>
            <TuMoi a={at(3, 'vnnic', 1)} tu="VNNIC" nghia="Trung tâm Internet Việt Nam, quản lý tên miền .vn" x={160} y={520} w={1600} />
          </Scene>

          {/* 4 chọn tên */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1" lon="Chọn tên" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(4, 'người')}><The a={at(4, 'người')} c={TEAL} n="🇻🇳" t="Địa chỉ ở Việt Nam: .vn đăng ký ở nhà đăng ký trong nước" size={32} /></Hien>
              <Hien a={at(4, 'cá')}><The a={at(4, 'cá')} c={BLU} n="👤" t="Cá nhân còn có ten.id.vn, phí thấp hơn" size={32} /></Hien>
              <Hien a={at(4, 'chọn')}><The a={at(4, 'chọn')} c={TIM} n="✓" t="Ngắn, không dấu, dễ đọc qua điện thoại" s="So cả giá gia hạn" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 5 gia hạn, Hobby */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Cần nhớ" lon="Gia hạn và gói Hobby" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <Hien a={at(5, 'đặt')}><The a={at(5, 'đặt')} c={RED} n="🗓️" t="Đặt lịch gia hạn: hết hạn là mất địa chỉ" size={34} /></Hien>
              <Hien a={at(5, 'gói')}><The a={at(5, 'gói')} c={BLU} n="i" t="Gói Hobby của Vercel cho gắn tên miền riêng" s="Vẫn chỉ dùng cá nhân, phi thương mại" size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 6 DNS */}
          <Scene from={st(6)} to={en(6)}>
            <BaNhip from={st(6)} so="Khái niệm 2" e="📖" ten="DNS" muc={[['Danh bạ của Internet: chỉ tên miền về đúng máy chủ', at(6, 'dns')], ['Thêm bản ghi ở nơi mua tên miền', at(6, 'cách')], ['Khách gõ tên miền → Vercel → website có ổ khóa', at(6, 'áp')]]} />
            <TuMoi a={at(6, 'bản', 1)} tu="Bản ghi" nghia="Một dòng trong danh bạ DNS" x={120} y={710} w={1680} />
          </Scene>

          {/* 7 sơ đồ */}
          <Scene from={st(7)} to={en(7)}>
            <Anh src={A('01-ten-mien-tro-ve-dau')} a={st(7) + 6} x={120} y={190} w={1680} h={572} iw={1680}>
              <Hl a={at(7, 'một')} b={at(7, 'hai')} x={58} w={326} y={182} h={282} c={TEAL} />
              <Hl a={at(7, 'hai')} b={at(7, 'ba')} x={470} w={326} y={182} h={282} c={BLU} />
              <Hl a={at(7, 'ba')} b={at(7, 'bốn')} x={883} w={326} y={182} h={282} c={TIM} />
              <Hl a={at(7, 'bốn')} x={1296} w={326} y={182} h={282} c={CAM} />
            </Anh>
            <Tieu a={st(7) + 4} nho="Đường đi" lon="Tên miền trỏ về website" />
          </Scene>

          {/* 8 Vercel Domains */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 2" lon="Thêm tên miền vào Vercel" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(8, 'vào', 1)}><The a={at(8, 'vào', 1)} c={BLU} n="1" t="Dự án → Settings → Domains → Add Domain" s="Gõ tên miền" size={32} ss={26} /></Hien>
              <Hien a={at(8, 'đồng')}><The a={at(8, 'đồng')} c={TEAL} n="2" t="Đồng ý thêm cả bản có www" size={32} /></Hien>
              <Hien a={at(8, 'vercel', 1)}><The a={at(8, 'vercel', 1)} c={TIM} n="3" t="Vercel hiện bản ghi DNS cần thêm" s="Để nguyên trang này" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 9 A và CNAME */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2" lon="Hai bản ghi Vercel hiện cho bạn" />
            <div style={{...card, position: 'absolute', left: 160, top: 210, width: 1600, padding: '6px 0'}}>
              {([['Gắn', 'Loại', 'Tên', 'Giá trị', 0], ['Tên miền gốc', 'A', '@', 'Địa chỉ IP Vercel hiện cho bạn', at(9, 'tên')], ['www', 'CNAME', 'www', 'Chuỗi Vercel hiện cho bạn', at(9, 'bản', 1)]] as const).map((r, i) => (
                <div key={i} style={{display: 'flex', borderTop: i ? '2px solid #e3e8ef' : 'none', background: i === 0 ? '#f1f5fb' : 'transparent', opacity: i === 0 ? 1 : V(f, r[4])}}>
                  {r.slice(0, 4).map((c, k) => <div key={k} style={{flex: k === 3 ? 2.4 : 1, padding: '16px 24px', fontFamily: k === 1 || k === 2 ? 'monospace' : FONT, fontSize: 32, fontWeight: i === 0 || k === 1 ? 800 : 600, color: i === 0 ? '#7a8596' : k === 1 ? ACC[i] : U.ink}}>{c}</div>)}
                </div>
              ))}
            </div>
            <Vien at={at(9, 'chép')} x={960} y={490} c={RED} size={30}>Chép đúng giá trị Vercel hiện cho dự án của bạn</Vien>
            <TuMoi a={at(9, 'bản', 2)} b={at(9, 'bản', 3)} tu="Bản ghi A" nghia="Chỉ tên miền về một địa chỉ IP (số nhà của máy chủ)" x={160} y={590} w={1600} />
            <TuMoi a={at(9, 'bản', 3)} tu="Bản ghi CNAME" nghia="Chỉ tên miền về một tên khác" x={160} y={590} w={1600} />
          </Scene>

          {/* 10 xóa bản ghi trùng */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3 · nơi mua tên miền" lon="Trỏ DNS" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(10, 'đăng')}><The a={at(10, 'đăng')} c={BLU} n="1" t="Đăng nhập trang quản lý tên miền → Quản lý DNS" size={32} /></Hien>
              <Hien a={at(10, 'có')}><The a={at(10, 'có')} c={RED} n="2" t="Xóa bản ghi A, AAAA, CNAME có sẵn cho @ hoặc www" size={32} /></Hien>
            </Cot>
            <Vien at={at(10, 'bản', 1)} x={960} y={460} c={CAM} size={34}>Bản ghi trùng tên: lỗi hay gặp nhất</Vien>
          </Scene>

          {/* 11 thêm bản ghi */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3" lon="Thêm bản ghi" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(11, 'thêm')}><The a={at(11, 'thêm')} c={TEAL} n="3" t="Thêm A và CNAME như Vercel hiện" size={32} /></Hien>
              <Hien a={at(11, 'ô')}><The a={at(11, 'ô')} c={BLU} n="✎" t="Ô tên chỉ gõ @ hoặc www, không gõ cả tên miền" size={32} /></Hien>
              <Hien a={at(11, 'giữ')}><The a={at(11, 'giữ')} c={CAM} n="✉️" t="Giữ nguyên MX, TXT nếu đang dùng email theo tên miền" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(11, 'mx', 1)} b={at(11, 'txt', 1)} tu="MX" nghia="Bản ghi chỉ đường cho email" x={160} y={600} w={1600} />
            <TuMoi a={at(11, 'txt', 1)} tu="TXT" nghia="Bản ghi chữ, thường dùng để xác minh" x={160} y={600} w={1600} />
          </Scene>

          {/* 12 Mắt Bão */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Ví dụ" lon="Ở Mắt Bão" />
            <Hang x={120} y={210} gap={14}>
              {([['Mở tên miền', at(12, 'mở')], ['Bản ghi DNS', at(12, 'phần')], ['Tạo bản ghi', at(12, 'tạo')], ['Host · Loại · Giá trị', at(12, 'điền')], ['Thêm bản ghi', at(12, 'thêm')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={28} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(12, 'ttl', 1)} tu="TTL" nghia="Thời gian các máy khác nhớ tạm bản ghi trước khi hỏi lại. Để nguyên" x={120} y={420} w={1680} />
          </Scene>

          {/* 13 chờ https */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 4" lon="Chờ https" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(13, 'quay')}><The a={at(13, 'quay')} c={BLU} n="1" t="Vercel → Settings → Domains: trạng thái hợp lệ" size={32} /></Hien>
              <Hien a={at(13, 'vercel', 1)}><The a={at(13, 'vercel', 1)} c={TEAL} n="🔒" t="Vercel tự xin chứng chỉ https, tự gia hạn" s="Bạn không phải mua" size={32} ss={26} /></Hien>
            </Cot>
            <Vien at={at(13, 'kết')} x={960} y={470} c={TEAL} size={32}>✓ Mở tên miền thấy ổ khóa</Vien>
            <TuMoi a={at(13, 'https', 2)} tu="https" nghia="Kết nối mã hóa; ổ khóa trên thanh địa chỉ cho biết điều đó" x={160} y={580} w={1600} />
          </Scene>

          {/* 14 chờ */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Chưa thấy ngay?" lon="Kiểm lại rồi chờ" />
            <Hang x={260} y={230} gap={30}>
              <Hien a={at(14, 'chưa')} flex><The a={at(14, 'chưa')} c={BLU} n="🔍" t="Kiểm lại giá trị" size={36} /></Hien>
              <Hien a={at(14, 'có')} flex><The a={at(14, 'có')} c={CAM} n="⏳" t="Vài giờ, tối đa ~1 ngày" size={36} /></Hien>
            </Hang>
            <Vien at={at(14, 'đừng')} x={960} y={460} c={RED} size={34}>Đừng sửa đi sửa lại trong lúc chờ</Vien>
          </Scene>

          {/* 15 Supabase */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 5 · Authentication → URL Configuration" lon="Cập nhật Supabase" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(15, 'đổi')}><The a={at(15, 'đổi')} c={BLU} n="1" t="Site URL → tên miền mới" size={32} /></Hien>
              <Hien a={at(15, 'thêm')}><The a={at(15, 'thêm')} c={TEAL} n="2" t="Redirect URLs thêm https://ten-mien-cua-ban.vn/** → Save" size={32} /></Hien>
              <Hien a={at(15, 'mở')}><The a={at(15, 'mở')} c={TIM} n="3" t="Mở tên miền mới, đăng nhập lại" s="Trình duyệt lưu đăng nhập theo từng địa chỉ" size={32} ss={26} /></Hien>
              <Hien a={at(15, 'rồi', 1)}><The a={at(15, 'rồi', 1)} c={CAM} n="4" t="Gửi link mới cho cả nhà" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 16 khi lỗi */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Gặp lỗi" lon="Bị chuyển về link .vercel.app" />
            <div style={{position: 'absolute', left: 160, top: 210, width: 1600}}><Hien a={at(16, 'site')}><The a={at(16, 'site')} c={CAM} n="?" t="Site URL hoặc Redirect URLs chưa đổi, hoặc chưa bấm Save" size={32} /></Hien></div>
            <Vien at={at(16, 'nhớ')} x={960} y={400} c={BLU} size={32}>Tên miền riêng không làm ứng dụng riêng tư hơn</Vien>
            <Vien at={at(16, 'thứ')} x={960} y={490} c={TEAL} size={32}>Chặn người lạ vẫn là đăng nhập và luật RLS</Vien>
          </Scene>

          {/* 17 hiểu lầm */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(17, 'nhờ')}><The a={at(17, 'nhờ')} c={RED} n="✗" t="“Nhờ người quen đăng ký cho nhanh”" s={f >= at(17, 'sai') ? 'Chủ tên miền là người có quyền · đăng ký bằng thông tin của bạn' : ''} size={36} ss={28} /></Hien>
              <Hien a={at(17, 'trỏ')}><The a={at(17, 'trỏ')} c={RED} n="✗" t="“Trỏ DNS xong là có ngay”" s={f >= at(17, 'sai', 1) ? 'Có thể mất vài giờ, tối đa khoảng một ngày' : ''} size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 18 mẹo */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🗓️', 'Đứng tên bạn, đặt lịch gia hạn', 'Hết hạn là mất địa chỉ', TEAL, at(18, 'tên')], ['🔁', 'Cập nhật Site URL, Redirect URLs', 'Ngay sau khi gắn', BLU, at(18, 'cập')], ['🛡️', 'Không riêng tư hơn', 'Đăng nhập và RLS mới chặn', TIM, at(18, 'và', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={460} from={st(18) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={84} />
            ))}
          </Scene>

          {/* 19 áp dụng */}
          <Scene from={st(19)} to={en(19)}>
            <Giua a={st(19) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={240} w={1320} gap={24}>
              <Hien a={at(19, 'tên')}><The a={at(19, 'tên')} c={U.teal} n="1" t="Địa chỉ lâu dài, đứng tên bạn" s="Gia hạn đúng hẹn" size={38} ss={30} /></Hien>
              <Hien a={at(19, 'mỗi')}><The a={at(19, 'mỗi')} c={TIM} n="2" t="Đổi địa chỉ: đổi theo mọi nơi ghi địa chỉ cũ" s="Như cài đặt đăng nhập" size={38} ss={30} /></Hien>
            </Cot>
          </Scene>

          {/* 20 đến lượt bạn */}
          <Scene from={st(20)} to={en(20)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Mua tên miền', 'Đứng tên bạn', at(20, 'một')], ['Thêm vào Vercel, trỏ DNS', 'Ở nơi mua', at(20, 'hai')], ['Cập nhật Supabase', 'Gửi link mới cho cả nhà', at(20, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(20, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: dự án thực tế, ứng dụng của bạn</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(20, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Vercel, Supabase, Mắt Bão là thương hiệu của các công ty tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
