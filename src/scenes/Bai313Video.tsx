// Video Làm ứng dụng 13 (08/12/2026): "Cơ sở dữ liệu Supabase: cả nhà dùng chung", theo KICH-BAN-BAI-313.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Hình: sơ đồ thật 01-hai-loai-khoa-va-rls (900×705), 02-ca-nha-dung-chung (900×909). Trang Supabase chỉ nêu bằng chữ.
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
import voJ from '../vo313.json';
import tlJ from '../timeline313.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 3], ['Giao việc', 4, 11], ['Kiểm tra', 12, 14], ['Thử 2 máy', 15, 17], ['Rủi ro', 18, 22], ['Tự làm', 23, 24]] as const;
const A = (n: string) => 'bai313/' + n + '.webp';
const mono: React.CSSProperties = {fontFamily: 'monospace', fontWeight: 700};

export type VideoProps = {mcDebug?: boolean};
export const Bai313Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 13 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Cơ sở dữ liệu Supabase: cả nhà dùng chung</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'supabase')} c={BLU} size={34}>🔌 Đã có dự án Supabase và MCP đã kết nối</Dau></div>
            <Hang y={390} gap={30}>
              {([['🗄️', 'Lịch tưới nằm trên Supabase', at(1, 'sau'), TEAL], ['🏠', 'Cả nhà thấy cùng một lịch', at(1, 'cả'), BLU], ['⚡', 'Tự cập nhật trên mọi máy', at(1, 'tự'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={720} c={BLU} size={32}>Khoảng 40 phút</Vien>
          </Scene>

          {/* 2 RLS */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="Khái niệm 1" e="🛡️" ten="RLS" muc={[['Bộ luật nằm ngay trong cơ sở dữ liệu', at(2, 'rls')], ['Ai đọc, ghi bằng khóa công khai: kiểm luật trước', at(2, 'cách')], ['Bật RLS mà chưa có luật: không ai đọc ghi được gì', at(2, 'áp')]]} />
            <TuMoi a={at(2, 'mỗi', 1)} tu="Policy" nghia="Một luật trong RLS, ví dụ: khách được xem bảng cây" x={120} y={710} w={1680} />
          </Scene>

          {/* 3 Realtime */}
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 2" e="⚡" ten="Realtime" muc={[['Thời gian thực: thay đổi tới ngay', at(3, 'realtime')], ['Bật cho bảng, ứng dụng đăng ký nhận thay đổi', at(3, 'cách')], ['Bố bấm Đã tưới, máy mẹ tự cập nhật sau 1–2 giây', at(3, 'áp')]]} />
          </Scene>

          {/* 4 ý 1: bảng cay */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1 · chế độ Plan · Ý 1" lon="Tạo bảng cay qua MCP Supabase" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['id', 'uuid tự sinh', at(4, 'mã')], ['ten', 'chữ, 1–60 ký tự', at(4, 'tên')], ['vi_tri', 'Ban công · Phòng khách · Sân thượng · Khác', at(4, 'vị')], ['so_ngay', 'số nguyên 1–30', at(4, 'số')], ['tuoi_luc', 'thời điểm tưới gần nhất', at(4, 'thời')]] as const).map(([k, t, a], i) => (
                <Hien key={k} a={a}><div style={{...card, display: 'flex', gap: 30, padding: '12px 26px', alignItems: 'center'}}><span style={{...mono, fontSize: 32, color: ACC[i % ACC.length], width: 200}}>{k}</span><span style={{fontFamily: FONT, fontSize: 32, fontWeight: 600, color: U.ink}}>{t}</span></div></Hien>
              ))}
            </Cot>
            <TuMoi a={at(4, 'uuid')} tu="uuid" nghia="Chuỗi định danh tự sinh, không bao giờ trùng" x={160} y={720} w={1600} />
          </Scene>

          {/* 5 ý 2: RLS và quyền */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Ý 2" lon="Bật RLS, thu hồi rồi cấp đúng quyền" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(5, 'bật')}><The a={at(5, 'bật')} c={TEAL} n="1" t="Bật Row Level Security" size={32} /></Hien>
              <Hien a={at(5, 'thu')}><The a={at(5, 'thu')} c={RED} n="2" t="Thu hồi mọi quyền mặc định của anon và authenticated" size={32} /></Hien>
              <Hien a={at(5, 'rồi')}><The a={at(5, 'rồi')} c={BLU} n="3" t="Cấp lại cho anon: xem · thêm · sửa · xóa" s="select · insert · update · delete, mỗi thao tác một policy" size={32} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(5, 'anon', 2)} b={at(5, 'authenticated', 1)} tu="anon" nghia="Khách chưa đăng nhập" x={160} y={660} w={1600} />
            <TuMoi a={at(5, 'authenticated', 1)} tu="authenticated" nghia="Người đã đăng nhập" x={160} y={660} w={1600} />
          </Scene>

          {/* 6 ý 3–4 */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Ý 3 – 4" lon="Realtime và sửa app.js" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(6, 'ý')}><The a={at(6, 'ý')} c={TIM} n="3" t="Bật Realtime cho bảng" size={32} /></Hien>
              <Hien a={at(6, 'ý', 1)}><The a={at(6, 'ý', 1)} c={TEAL} n="4" t="app.js dùng supabase-js: đọc, thêm, Đã tưới, xóa" s="Tự cập nhật khi người khác đổi" size={32} ss={26} /></Hien>
              <Hien a={at(6, 'cho', 1)}><The a={at(6, 'cho', 1)} c={BLU} n="✓" t="Cho phép tải supabase-js từ CDN chính thức" s="Giữ nguyên giao diện" size={32} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(6, 'cdn', 1)} tu="CDN" nghia="Mạng máy chủ phát sẵn thư viện, trang web tải về khi mở" x={160} y={700} w={1600} />
          </Scene>

          {/* 7 ý 5–6 */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Ý 5 – 6" lon="Chỉ khóa công khai, chuyển dữ liệu cũ" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(7, 'ý')}><The a={at(7, 'ý')} c={TEAL} n="5" t="Lấy địa chỉ dự án và publishable key qua MCP" size={32} /></Hien>
              <Hien a={at(7, 'chỉ')}><The a={at(7, 'chỉ')} c={RED} n="✗" t="Không dùng secret key hay service_role" size={32} /></Hien>
              <Hien a={at(7, 'ý', 1)}><The a={at(7, 'ý', 1)} c={CAM} n="6" t="Nút “Chuyển lịch tưới cũ lên”" s="Đưa các cây trong localStorage lên bảng một lần" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 8 ý 7–8 */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Ý 7 – 8" lon="Ghi nhớ và tự kiểm bảo mật" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(8, 'ý')}><The a={at(8, 'ý')} c={BLU} n="7" t="Cập nhật CLAUDE.md và skill tự kiểm" size={32} /></Hien>
              <Hien a={at(8, 'ý', 1)}><The a={at(8, 'ý', 1)} c={TIM} n="8" t="Xong chạy advisors của Supabase, báo lại" size={32} /></Hien>
              <Hien a={at(8, 'cuối')}><The a={at(8, 'cuối')} c={TEAL} n="📋" t="Lập kế hoạch, ghi rõ từng câu SQL sẽ chạy, chưa làm gì" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(8, 'advisors', 1)} tu="Advisors" nghia="Công cụ của Supabase tự tìm lỗ hổng bảo mật" x={160} y={660} w={1600} />
          </Scene>

          {/* 9 kiểm kế hoạch */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Đọc kế hoạch" lon="Kiểm ba điều" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(9, 'có')}><Phim a={at(9, 'có')} k="enable row level security" t="" c={TEAL} size={34} /></Hien>
              <Hien a={at(9, 'có', 1)}><Phim a={at(9, 'có', 1)} k="revoke … grant ×4" t="thu hồi rồi cấp đúng 4 quyền" c={BLU} size={34} /></Hien>
              <Hien a={at(9, 'và')}><Phim a={at(9, 'và')} k="sb_publishable_" t="khóa trong app.js" c={TIM} size={34} /></Hien>
            </Cot>
            <TuMoi a={at(9, 'tức')} b={at(9, 'chỉ')} tu="Revoke" nghia="Thu hồi quyền" x={160} y={600} w={1600} />
            <Vien at={at(9, 'chỉ')} x={960} y={640} c={CAM} size={32}>Chỉ thêm luật mà không thu hồi: chưa đủ chặt</Vien>
          </Scene>

          {/* 10 duyệt từng lệnh */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Cho Claude làm" lon="Duyệt từng lệnh SQL" />
            <Hang x={160} y={210} gap={24}>
              <Hien a={at(10, 'đọc')} flex><Phim a={at(10, 'đọc')} k="apply_migration" t="" c={BLU} size={36} /></Hien>
              <Hien a={at(10, 'đọc') + 20} flex><Phim a={at(10, 'đọc') + 20} k="execute_sql" t="" c={TIM} size={36} /></Hien>
            </Hang>
            <Vien at={at(10, 'khớp')} x={960} y={420} c={TEAL} size={34}>Tên công cụ và câu lệnh khớp kế hoạch → đồng ý</Vien>
            <TuMoi a={at(10, 'migration', 1)} tu="Migration" nghia="Một lần thay đổi cấu trúc cơ sở dữ liệu, có ghi lại" x={160} y={540} w={1600} />
          </Scene>

          {/* 11 kết quả */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Kết quả đúng" lon="Claude báo lại" />
            <div style={{position: 'absolute', left: 160, top: 210, width: 1600, display: 'flex', flexWrap: 'wrap', gap: 20}}>
              {([['Đã tạo bảng cay', at(11, 'tạo')], ['Bật RLS', at(11, 'rls')], ['4 policy', at(11, 'bốn')], ['Bật Realtime', at(11, 'realtime')], ['app.js đã đổi', at(11, 'app')], ['Advisors: không còn ERROR', at(11, 'advisors')]] as const).map(([t, a], i) => (
                <div key={t} style={{width: 790}}><Hien a={a}><The a={a} c={ACC[i % ACC.length]} n="✓" t={t} size={34} /></Hien></div>
              ))}
            </div>
          </Scene>

          {/* 12 kiểm trên Supabase */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 2" lon="Kiểm trên trang Supabase" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(12, 'table')}><The a={at(12, 'table')} c={TEAL} n="1" t="Table Editor → cay" s="Đủ cột, không có cảnh báo RLS đang tắt" size={34} ss={28} /></Hien>
              <Hien a={at(12, 'database')}><The a={at(12, 'database')} c={BLU} n="2" t="Database → Policies" s="Có 4 luật" size={34} ss={28} /></Hien>
              <Hien a={at(12, 'advisors')}><The a={at(12, 'advisors')} c={TIM} n="3" t="Advisors → Security Advisor" s="Đọc từng cảnh báo" size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 13 sơ đồ 01 */}
          <Scene from={st(13)} to={en(13)}>
            <Anh src={A('01-hai-loai-khoa-va-rls')} a={st(13) + 6} x={160} y={170} w={700} h={548} iw={700}>
              <Hl a={at(13, 'khóa')} b={at(13, 'khóa', 1)} x={47} w={607} y={140} h={120} c={TEAL} />
              <Hl a={at(13, 'khóa', 1)} b={at(13, 'rls', 1)} x={47} w={607} y={278} h={96} c={RED} />
              <Hl a={at(13, 'rls', 1)} x={47} w={607} y={393} h={118} c={BLU} />
            </Anh>
            <Tieu a={st(13) + 4} nho="Nhắc lại" lon="Hai loại khóa và RLS" />
            <Cot x={920} y={220} w={860} gap={18}>
              <Hien a={at(13, 'khóa')}><The a={at(13, 'khóa')} c={TEAL} n="🌐" t="Publishable: được nằm trong trang" s="Ai cũng đọc được → cần RLS chặn" size={32} ss={26} /></Hien>
              <Hien a={at(13, 'khóa', 1)}><The a={at(13, 'khóa', 1)} c={RED} n="🔒" t="Secret: toàn quyền" s="Không bao giờ đưa vào trang" size={32} ss={26} /></Hien>
              <Hien a={at(13, 'rls', 1)}><The a={at(13, 'rls', 1)} c={BLU} n="🛡️" t="RLS bật cho bảng cay" s="Đúng 4 quyền" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 14 chuyển dữ liệu cũ */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Trước khi đẩy lên" lon="Chuyển lịch tưới cũ lên" />
            <Hang x={120} y={210} gap={16}>
              {([['Mở bằng localhost', at(14, 'mở')], ['Bấm “Chuyển lịch tưới cũ lên” một lần', at(14, 'bấm')], ['Cây cũ hiện trong Table Editor', at(14, 'thấy')], ['Commit và đẩy lên', at(14, 'rồi')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <div style={{position: 'absolute', left: 120, top: 470, width: 1680}}><Hien a={at(14, 'rồi')}><Phim a={at(14, 'rồi')} k='commit "Chuyển lịch tưới sang Supabase"' t="" c={TEAL} size={32} /></Hien></div>
            <Vien at={at(14, 'vercel')} x={960} y={640} c={BLU} size={32}>Vercel tự cập nhật</Vien>
          </Scene>

          {/* 15 thử 2 máy */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 3" lon="Thử trên máy tính và điện thoại" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(15, 'thêm')}><The a={at(15, 'thêm')} c={TEAL} n="📱" t="Điện thoại thêm Lưỡi hổ" s="Máy tính hiện cây sau 1–2 giây, không tải lại" size={32} ss={26} /></Hien>
              <Hien a={at(15, 'bấm')}><The a={at(15, 'bấm')} c={BLU} n="💻" t="Máy tính bấm Đã tưới" s="Nhãn Cần tưới trên điện thoại tự mất" size={32} ss={26} /></Hien>
              <Hien a={at(15, 'xóa')}><The a={at(15, 'xóa')} c={CAM} n="🗑️" t="Xóa cây trên một máy" s="Máy kia mất cây" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 sơ đồ 02 */}
          <Scene from={st(16)} to={en(16)}>
            <Anh src={A('02-ca-nha-dung-chung')} a={st(16) + 6} x={160} y={180} w={640} h={646} iw={640}>
              <Hl a={at(16, 'bố')} b={at(16, 'hai')} x={43} w={554} y={128} h={90} c={TEAL} />
              <Hl a={at(16, 'hai')} b={at(16, 'ba')} x={43} w={554} y={268} h={112} c={BLU} />
              <Hl a={at(16, 'ba')} x={43} w={554} y={429} h={90} c={TIM} />
            </Anh>
            <Tieu a={st(16) + 4} nho="Đường đi" lon="Một lần tưới" />
            <Cot x={880} y={220} w={900} gap={18}>
              <Hien a={at(16, 'bố')}><The a={at(16, 'bố')} c={TEAL} n="1" t="Bố bấm Đã tưới trên điện thoại" s="Ứng dụng ghi vào bảng cay" size={32} ss={26} /></Hien>
              <Hien a={at(16, 'hai')}><The a={at(16, 'hai')} c={BLU} n="2" t="Supabase lưu, báo qua Realtime" size={32} /></Hien>
              <Hien a={at(16, 'ba')}><The a={at(16, 'ba')} c={TIM} n="3" t="Máy của mẹ cập nhật ngay" size={32} /></Hien>
            </Cot>
            <Vien at={at(16, 'không')} x={1330} y={700} c={TEAL} size={32}>Không ai tưới trùng nữa</Vien>
          </Scene>

          {/* 17 khi không đồng bộ */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Gặp lỗi" lon="Không tự cập nhật" />
            <div style={{...card, position: 'absolute', left: 160, top: 210, width: 1600, padding: '24px 30px', fontFamily: FONT, fontSize: 32, fontWeight: 600, lineHeight: 1.5, color: U.ink, opacity: V(f, at(17, 'kiểm'))}}>
              “Kiểm tra bảng cay đã nằm trong <span style={{...mono, color: TIM}}>publication supabase_realtime</span> chưa<span style={{opacity: V(f, at(17, 'và'))}}>, và app.js đã đăng ký nhận thay đổi chưa.</span>”
            </div>
            <TuMoi a={at(17, 'publication', 1)} tu="Publication" nghia="Danh sách bảng được phát thay đổi qua Realtime" x={160} y={480} w={1600} />
          </Scene>

          {/* 18 rủi ro */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Nói thật" lon="Rủi ro khi chưa có đăng nhập" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(18, 'chưa')}><The a={at(18, 'chưa')} c={RED} n="!" t="Luật cho anon (bất kỳ ai): đọc, thêm, sửa, xóa" size={32} /></Hien>
              <Hien a={at(18, 'ai', 1)}><The a={at(18, 'ai', 1)} c={RED} n="🔗" t="Ai có link đều sửa được lịch tưới" size={32} /></Hien>
              <Hien a={at(18, 'ai', 2)}><The a={at(18, 'ai', 2)} c={CAM} n="👁️" t="Xem nguồn trang: thấy địa chỉ và khóa công khai" size={32} /></Hien>
            </Cot>
            <Vien at={at(18, 'giấu')} x={960} y={680} c={RED} size={34}>Giấu link không phải bảo mật</Vien>
          </Scene>

          {/* 19 khi nào chấp nhận */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Với lịch tưới cây" lon="Thường chấp nhận được nếu" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(19, 'chỉ')}><The a={at(19, 'chỉ')} c={TEAL} n="✓" t="Chỉ gửi link trong nhóm gia đình" size={32} /></Hien>
              <Hien a={at(19, 'không')}><The a={at(19, 'không')} c={TEAL} n="✓" t="Không lưu thông tin riêng tư" s="Địa chỉ, số điện thoại, tiền bạc, lịch đi vắng" size={32} ss={26} /></Hien>
              <Hien a={at(19, 'bị')}><The a={at(19, 'bị')} c={CAM} n="↻" t="Bị phá: đổi khóa ở Settings → API Keys" s="Rồi cập nhật app.js" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 20 đừng tự đổi luật */}
          <Scene from={st(20)} to={en(20)}>
            <Tieu a={st(20) + 4} nho="Chặn người lạ thật sự" lon="Thêm đăng nhập, ở bài sau" />
            <Vien at={at(20, 'đừng')} x={960} y={300} c={RED} size={38}>Đừng tự đổi luật trước khi học bài đó</Vien>
            <div style={{position: 'absolute', left: 260, top: 420, width: 1400}}><Hien a={at(20, 'luật', 1)}><The a={at(20, 'luật', 1)} c={CAM} n="!" t="Luật có hiệu lực ngay" s="Đổi sai là cả nhà thấy lịch tưới trống" size={36} ss={28} /></Hien></div>
          </Scene>

          {/* 21 hiểu lầm */}
          <Scene from={st(21)} to={en(21)}>
            <Giua a={st(21) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(21, 'bật')}><The a={at(21, 'bật')} c={RED} n="✗" t="“Bật RLS là an toàn rồi”" s={f >= at(21, 'sai') ? 'RLS chỉ thực thi luật bạn viết · cho anon toàn quyền thì ai cũng sửa được' : ''} size={36} ss={28} /></Hien>
              <Hien a={at(21, 'không')}><The a={at(21, 'không')} c={RED} n="✗" t="“Không ai biết link nên không sao”" s={f >= at(21, 'sai', 1) ? 'Link có thể bị chuyển tiếp' : ''} size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 22 mẹo */}
          <Scene from={st(22)} to={en(22)}>
            <Giua a={st(22) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['↩️', 'Thu hồi rồi mới cấp', 'Revoke mặc định, grant đúng quyền cần', TEAL, at(22, 'thu')], ['🔎', 'Đọc Security Advisor', 'Sau mỗi lần đổi bảng', BLU, at(22, 'đọc')], ['🔐', 'Chưa đăng nhập', 'Không lưu thông tin riêng tư', TIM, at(22, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(22) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={84} />
            ))}
            <TuMoi a={at(22, 'grant', 1)} tu="Grant" nghia="Cấp quyền" x={120} y={660} w={1680} />
          </Scene>

          {/* 23 áp dụng */}
          <Scene from={st(23)} to={en(23)}>
            <Giua a={st(23) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={240} w={1320} gap={24}>
              <Hien a={at(23, 'mỗi')}><The a={at(23, 'mỗi')} c={U.teal} n="1" t="Mỗi bảng mới: bật RLS, thu hồi rồi cấp đúng quyền" s="Chạy Security Advisor" size={38} ss={30} /></Hien>
              <Hien a={at(23, 'và')}><The a={at(23, 'và')} c={TIM} n="2" t="Trước khi chia sẻ link, tự hỏi:" s="Người lạ có link thì làm được gì?" size={38} ss={30} /></Hien>
            </Cot>
          </Scene>

          {/* 24 đến lượt bạn */}
          <Scene from={st(24)} to={en(24)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Giao việc ở chế độ Plan', 'Đọc kỹ từng câu SQL', at(24, 'một')], ['Kiểm trên Supabase', 'Chuyển lịch tưới cũ lên', at(24, 'hai')], ['Thử trên hai máy', 'Thấy tự cập nhật', at(24, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(24, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Vườn nhà mình có đăng nhập</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(24, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Supabase, Vercel là thương hiệu của các công ty tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
