// Video Làm ứng dụng 15 (08/12/2026): "Sửa và nâng cấp ứng dụng đã lên mạng", theo KICH-BAN-BAI-315.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Bài không có ảnh; trang Vercel cần đăng nhập nên chỉ nêu bằng chữ.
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
import {BaNhip, card, Cot, Giua, Hang, Hien, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo315.json';
import tlJ from '../timeline315.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 5], ['Nhánh riêng', 6, 12], ['Xem trước và gộp', 13, 16], ['Rollback và Logs', 17, 20], ['Tự làm', 21, 24]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai315Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const cot = (t: string, c: string, rows: [string, string, number][], x: number) => (
    <div style={{position: 'absolute', left: x, top: 210, width: 780}}>
      <div style={{...card, padding: '18px 26px', borderTop: `10px solid ${c}`}}>
        <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: c, marginBottom: 10}}>{t}</div>
        {rows.map(([k, v, a]) => (
          <div key={k} style={{display: 'flex', gap: 16, padding: '10px 0', borderTop: '2px solid #e3e8ef', opacity: V(f, a)}}>
            <span style={{width: 250, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: '#7a8596'}}>{k}</span>
            <span style={{flex: 1, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: U.ink}}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 15 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Sửa và nâng cấp ứng dụng đã lên mạng</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'cả')} c={BLU} size={34}>🏠 Cả nhà đã đăng nhập, dùng hằng ngày</Dau></div>
            <Hang y={390} gap={30}>
              {([['🌿', 'Thêm tính năng, cả nhà không bị gián đoạn', at(1, 'sau'), TEAL], ['⏪', 'Quay lại bản cũ trong vài giây khi lỡ hỏng', at(1, 'quay'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
            <Vien at={at(1, 'chia')} x={960} y={720} c={BLU} size={32}>Chia 2 buổi</Vien>
          </Scene>

          {/* 2 vấn đề */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Từ giờ" lon="Sửa trên cửa hàng đang mở" />
            <Hang x={260} y={230} gap={34}>
              <Hien a={at(2, 'một')} flex><The a={at(2, 'một')} c={RED} n="🐞" t="Một lỗi nhỏ" s="Trang trắng" size={38} ss={30} /></Hien>
              <Hien a={at(2, 'bố')} flex><The a={at(2, 'bố')} c={CAM} n="🛒" t="Bố đứng ở chợ" s="Không xem được danh sách" size={38} ss={30} /></Hien>
            </Hang>
          </Scene>

          {/* 3 nhánh */}
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm" e="🌿" ten="Nhánh (branch)" muc={[['Bản nháp của cả dự án', at(3, 'nhánh')], ['Sửa trên nháp, thử trên link xem trước', at(3, 'cách')], ['Ổn rồi mới gộp vào main, tức nhánh chính', at(3, 'áp')]]} />
            <TuMoi a={at(3, 'gộp', 1)} tu="Gộp (merge)" nghia="Đưa thay đổi từ nhánh nháp vào bản chính" x={120} y={710} w={1680} />
          </Scene>

          {/* 4 Production, Preview */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Vercel có" lon="Hai loại bản" />
            {cot('Bản chính · Production', RED, [['Tạo ra khi', 'Đẩy lên main', at(4, 'tạo')], ['Link', 'Cả nhà đang dùng', at(4, 'là')], ['Ảnh hưởng cả nhà', 'Ngay lập tức', at(4, 'ảnh')]], 160)}
            {cot('Bản xem trước · Preview', TEAL, [['Tạo ra khi', 'Đẩy lên nhánh khác', at(4, 'tạo', 1)], ['Link', 'Link riêng', at(4, 'có', 1)], ['Ảnh hưởng cả nhà', 'Không', at(4, 'không')]], 980)}
          </Scene>

          {/* 5 dùng chung dữ liệu */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Cảnh báo" lon="Bản xem trước dùng chung dữ liệu" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(5, 'cảnh')}><The a={at(5, 'cảnh')} c={RED} n="🗄️" t="Đọc ghi cùng bảng cay với bản chính" size={32} /></Hien>
              <Hien a={at(5, 'thêm')}><The a={at(5, 'thêm')} c={RED} n="!" t="Thêm, xóa cây khi thử là thêm, xóa thật" size={32} /></Hien>
              <Hien a={at(5, 'thử', 1)}><The a={at(5, 'thử', 1)} c={TEAL} n="🧪" t="Thử bằng cây tên “CÂY THỬ”, xong thì xóa" size={32} /></Hien>
              <Hien a={at(5, 'đổi')}><The a={at(5, 'đổi')} c={CAM} n="⚡" t="Đổi bảng hay luật RLS: hiệu lực ngay cho bản chính" s="Không chờ gộp" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 6 ý 1 */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 1 · chế độ Plan" lon="Giao việc trên nhánh riêng" />
            <Vien at={at(6, 'ví')} x={960} y={240} c={BLU} size={34}>Ví dụ: nút Sửa để đổi số ngày giữa hai lần tưới</Vien>
            <div style={{position: 'absolute', left: 160, top: 330, width: 1600}}><Hien a={at(6, 'ý')}><The a={at(6, 'ý')} c={TEAL} n="1" t="Kiểm tra không có thay đổi chưa commit" s="Tạo nhánh sua-so-ngay từ main, chuyển sang đó" size={34} ss={28} /></Hien></div>
          </Scene>

          {/* 7 ý 2–3 */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Ý 2 – 3" lon="Nút Sửa" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(7, 'ý')}><The a={at(7, 'ý')} c={BLU} n="2" t="Bấm Sửa: ô nhập số ngày, nút Lưu và Hủy" s="Chỉ nhận số từ 1 đến 30" size={32} ss={26} /></Hien>
              <Hien a={at(7, 'ý', 1)}><The a={at(7, 'ý', 1)} c={TIM} n="3" t="Danh sách tự cập nhật lúc đang gõ" s="Ô đang sửa vẫn giữ chữ đã gõ" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 8 ý 4–5 */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Ý 4 – 5" lon="Giữ nguyên phần cũ, chỉ đẩy nhánh" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(8, 'ý')}><The a={at(8, 'ý')} c={CAM} n="4" t="Không đổi bảng, luật RLS, đăng nhập, nút Hỏi AI về cây" size={32} /></Hien>
              <Hien a={at(8, 'ý', 1)}><The a={at(8, 'ý', 1)} c={TEAL} n="5" t="Commit “Thêm nút sửa số ngày tưới”, đẩy nhánh lên GitHub" size={32} /></Hien>
              <Hien a={at(8, 'không', 1)}><The a={at(8, 'không', 1)} c={RED} n="✗" t="Không gộp, không đẩy lên main" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 9 kiểm kế hoạch */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Đọc kế hoạch" lon="Lệnh git phải có" />
            <Hang x={160} y={210} gap={24}>
              <Hien a={at(9, 'git')} flex><Phim a={at(9, 'git')} k="git switch -c sua-so-ngay" t="" c={TEAL} size={32} /></Hien>
              <Hien a={at(9, 'git', 1)} flex><Phim a={at(9, 'git', 1)} k="git push -u origin sua-so-ngay" t="" c={BLU} size={32} /></Hien>
            </Hang>
            <Vien at={at(9, 'không')} x={960} y={390} c={RED} size={32}>Không được có đẩy lên main</Vien>
            <Vien at={at(9, 'đồng')} x={960} y={480} c={TEAL} size={30}>Accept edits · lệnh git vẫn hỏi: đọc tên nhánh từng lệnh</Vien>
            <TuMoi a={at(9, 'git', 3)} tu="git switch" nghia="Lệnh chuyển sang nhánh khác (thêm -c là tạo nhánh mới)" x={160} y={590} w={1600} />
          </Scene>

          {/* 10 kết quả */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Kết quả đúng" lon="Đang ở nhánh sua-so-ngay" />
            <div style={{position: 'absolute', left: 160, top: 220, width: 1600}}><Hien a={at(10, 'trên')}><The a={at(10, 'trên')} c={TEAL} n="✓" t="GitHub → branches: có thêm sua-so-ngay" size={34} /></Hien></div>
            <TuMoi a={at(10, 'branches', 1)} tu="Branches" nghia="Danh sách các nhánh của dự án" x={160} y={400} w={1600} />
          </Scene>

          {/* 11 thử trên máy */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 2" lon="Thử trên máy" />
            <Hang x={120} y={200} gap={16}>
              {([['localhost, đăng nhập', at(11, 'mở')], ['Thêm “CÂY THỬ”', at(11, 'thêm')], ['Sửa → 9 → Lưu', at(11, 'bấm')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={32} /></Hien>
              ))}
            </Hang>
            <Hang x={120} y={380} gap={30}>
              <Hien a={at(11, 'gõ')} flex><The a={at(11, 'gõ')} c={BLU} n="⌨️" t="Tab này: gõ dở" size={32} /></Hien>
              <Hien a={at(11, 'bấm', 1)} flex><The a={at(11, 'bấm', 1)} c={CAM} n="💧" t="Tab kia: Đã tưới cây khác" size={32} /></Hien>
            </Hang>
            <Vien at={at(11, 'chữ')} x={960} y={560} c={TEAL} size={32}>Chữ đang gõ phải còn nguyên</Vien>
          </Scene>

          {/* 12 kết quả */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Kết quả đúng" lon="Tưới mỗi 9 ngày, trên cả hai tab" />
            <Cot x={160} y={210} w={1600} gap={16}>
              <Hien a={at(12, 'hủy')}><The a={at(12, 'hủy')} c={BLU} n="↩" t="Hủy: giữ số cũ" size={32} /></Hien>
              <Hien a={at(12, 'đăng')}><The a={at(12, 'đăng')} c={CAM} n="!" t="Đăng nhập bị chuyển đi nơi khác" s="Thêm http://localhost:<cổng>/** vào Redirect URLs của Supabase" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 13 bản xem trước */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 3" lon="Thử trên bản xem trước" />
            <Hang x={120} y={200} gap={16}>
              {([['Deployments: dòng Preview + tên nhánh, chờ Ready', at(13, 'vercel')], ['Bấm dòng đó → bấm ảnh xem trước', at(13, 'bấm')], ['Mở trên điện thoại, thử lại', at(13, 'mở', 1)]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={30} style={{minHeight: 140}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(13, 'deployments', 1)} b={at(13, 'ready', 1)} tu="Deployments" nghia="Danh sách các lần dựng trang" x={120} y={460} w={1680} />
            <TuMoi a={at(13, 'ready', 1)} tu="Ready" nghia="Đã dựng xong, mở được" x={120} y={460} w={1680} />
          </Scene>

          {/* 14 có thể gặp */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Có thể gặp" lon="Hai điều bình thường" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(14, 'trang')}><The a={at(14, 'trang')} c={TEAL} n="🔒" t="Trang đòi đăng nhập Vercel" s="Dự án bật bảo vệ bản xem trước. Tốt: người ngoài không xem được" size={32} ss={26} /></Hien>
              <Hien a={at(14, 'nút')}><The a={at(14, 'nút')} c={BLU} n="🤖" t="Nút Hỏi AI về cây báo lỗi" s="Khóa API chỉ đặt cho Production. Bình thường" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 15 gộp */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 4" lon="Gộp vào bản chính" />
            <div style={{...card, position: 'absolute', left: 160, top: 210, width: 1600, padding: '22px 30px', fontFamily: FONT, fontSize: 30, fontWeight: 600, lineHeight: 1.5, color: U.ink, opacity: V(f, at(15, 'gửi'))}}>
              “Tôi đã thử nhánh sua-so-ngay, mọi thứ đạt. Gộp nhánh vào main, đẩy main lên GitHub. Giải thích từng lệnh trước khi chạy.<span style={{color: RED, opacity: V(f, at(15, 'có'))}}> Có xung đột thì dừng, báo tôi, không tự chọn.</span>”
            </div>
            <TuMoi a={at(15, 'xung', 1)} tu="Xung đột (conflict)" nghia="Hai nơi sửa cùng một chỗ, cần người quyết giữ bản nào" x={160} y={480} w={1600} />
          </Scene>

          {/* 16 kết quả */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Deployments" lon="Dòng mới ghi Production, chờ Ready" />
            <Cot x={160} y={210} w={1600} gap={16}>
              <Hien a={at(16, 'thử')}><The a={at(16, 'thử')} c={BLU} n="📱" t="Thử lại trên điện thoại, rồi xóa “CÂY THỬ”" size={32} /></Hien>
              <Hien a={at(16, 'kết')}><The a={at(16, 'kết')} c={TEAL} n="✓" t="Link cả nhà đang dùng có nút Sửa" s="Mọi thứ cũ vẫn chạy" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 17 Instant Rollback */}
          <Scene from={st(17)} to={en(17)}>
            <BaNhip from={st(17)} so="Khi bản chính bị lỗi" e="⏪" ten="Instant Rollback" muc={[['Quay lại bản trước ngay lập tức', at(17, 'instant')], ['Production Deployment → Instant Rollback → chọn bản trước → Continue → Confirm Rollback', at(17, 'cách')], ['Vài giây là cả nhà dùng lại được', at(17, 'áp')]]} />
            <Vien at={at(17, 'ưu')} x={960} y={740} c={RED} size={32}>Ưu tiên số một: cả nhà dùng lại được. Tìm lỗi sau.</Vien>
          </Scene>

          {/* 18 cần biết */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Instant Rollback" lon="Cần biết ba điều" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(18, 'gói')}><The a={at(18, 'gói')} c={BLU} n="1" t="Gói Hobby chỉ lùi được một bản" size={32} /></Hien>
              <Hien a={at(18, 'sau')}><The a={at(18, 'sau')} c={CAM} n="2" t="Sau khi lùi, Vercel ngừng tự cập nhật bản chính" s="Sửa xong trên nhánh mới, đã thử → Undo Rollback" size={32} ss={26} /></Hien>
              <Hien a={at(18, 'và')}><The a={at(18, 'và')} c={RED} n="3" t="Dữ liệu không quay lại" s="Cây bị xóa nhầm vẫn mất" size={32} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(18, 'hobby', 1)} tu="Gói Hobby" nghia="Gói miễn phí của Vercel" x={160} y={680} w={1600} />
          </Scene>

          {/* 19 tìm lỗi */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Tìm lỗi" lon="Xem ở đâu" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(19, 'lỗi', 1)}><The a={at(19, 'lỗi', 1)} c={BLU} n="1" t="Vercel dựng bản mới lỗi" s="Deployments → dòng Error → nhật ký dựng" size={32} ss={26} /></Hien>
              <Hien a={at(19, 'lỗi', 2)}><The a={at(19, 'lỗi', 2)} c={TIM} n="2" t="Hàm api/hoi-cay.js lỗi" s="Logs → lọc Error → bật Live mode" size={32} ss={26} /></Hien>
              <Hien a={at(19, 'lỗi', 3)}><The a={at(19, 'lỗi', 3)} c={CAM} n="3" t="app.js trên trình duyệt lỗi" s="F12 → thẻ Console" size={32} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(19, 'console', 1)} tu="Console" nghia="Bảng ghi lỗi của trình duyệt, mở bằng phím F12" x={160} y={680} w={1600} />
          </Scene>

          {/* 20 Logs 1 giờ */}
          <Scene from={st(20)} to={en(20)}>
            <Tieu a={st(20) + 4} nho="Gói Hobby" lon="Logs chỉ giữ 1 giờ" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(20, 'người')}><The a={at(20, 'người')} c={BLU} n="1" t="Người nhà báo lỗi: nhờ họ bấm lại, mở Logs ngay" size={32} /></Hien>
              <Hien a={at(20, 'chép')}><The a={at(20, 'chép')} c={TEAL} n="2" t="Chép dòng lỗi (che email, khóa) gửi Claude" s="Nhờ tìm nguyên nhân trên một nhánh mới" size={32} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(20, 'live')} tu="Live mode" nghia="Chế độ xem nhật ký ngay khi nó được ghi" x={160} y={560} w={1600} />
          </Scene>

          {/* 21 hiểu lầm */}
          <Scene from={st(21)} to={en(21)}>
            <Giua a={st(21) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(21, 'bản')}><The a={at(21, 'bản')} c={RED} n="✗" t="“Bản xem trước là hộp cát, thử gì cũng được”" s={f >= at(21, 'sai') ? 'Dùng chung cơ sở dữ liệu với bản chính · xóa ở đó là xóa thật' : ''} size={36} ss={28} /></Hien>
              <Hien a={at(21, 'rollback')}><The a={at(21, 'rollback')} c={RED} n="✗" t="“Rollback cứu được cả dữ liệu”" s={f >= at(21, 'sai', 1) ? 'Chỉ đổi mã đang chạy, không trả lại cây đã xóa' : ''} size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 22 mẹo */}
          <Scene from={st(22)} to={en(22)}>
            <Giua a={st(22) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🧪', 'Thử bằng dữ liệu tên “THỬ”', 'Xóa ngay sau đó', TEAL, at(22, 'thử')], ['❓', 'Xóa thì hỏi xác nhận', 'Rollback không trả lại dữ liệu', BLU, at(22, 'thao')], ['📜', 'Mở Logs ngay', 'Khi người dùng báo lỗi', TIM, at(22, 'và', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={460} from={st(22) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={84} />
            ))}
          </Scene>

          {/* 23 áp dụng */}
          <Scene from={st(23)} to={en(23)}>
            <Giua a={st(23) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={240} w={1320} gap={24}>
              <Hien a={at(23, 'mọi')}><The a={at(23, 'mọi')} c={U.teal} n="1" t="Mọi thay đổi đi qua nhánh" s="Thử trên bản xem trước rồi mới gộp" size={38} ss={30} /></Hien>
              <Hien a={at(23, 'lỗi')}><The a={at(23, 'lỗi')} c={TIM} n="2" t="Bản chính lỗi: Rollback trước, tìm lỗi sau" size={38} /></Hien>
            </Cot>
          </Scene>

          {/* 24 đến lượt bạn */}
          <Scene from={st(24)} to={en(24)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Nút Sửa trên nhánh riêng', 'Thử trên máy', at(24, 'một')], ['Thử bản xem trước', 'Trên điện thoại, rồi gộp', at(24, 'hai')], ['Nhớ chỗ Rollback và Logs', 'Trước khi có sự cố', at(24, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(24, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: gắn tên miền riêng cho ứng dụng</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(24, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. GitHub, Vercel, Supabase là thương hiệu của các công ty tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
