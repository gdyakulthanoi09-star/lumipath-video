// Video Làm ứng dụng 12 (08/12/2026): "Supabase: tạo dự án, hai loại khóa và kết nối MCP", theo KICH-BAN-BAI-312.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Hình: ảnh thật 03-dang-nhap-supabase (1440×900, cắt nửa trái). Trang sau đăng nhập chỉ nêu bằng chữ.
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
import voJ from '../vo312.json';
import tlJ from '../timeline312.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 5], ['Tạo dự án', 6, 9], ['Hai loại khóa', 10, 13], ['Nối MCP', 14, 18], ['Tự làm', 19, 22]] as const;
const A = (n: string) => 'bai312/' + n + '.webp';
const BANG = [['id', 'ten', 'vi_tri', 'so_ngay', 'tuoi_luc'], ['1', 'Lưỡi hổ', 'Phòng khách', '14', '2026-11-20 07:15'], ['2', 'Trầu bà', 'Ban công', '3', '2026-11-22 06:40']] as const;
const LENH = 'claude mcp add --transport http supabase "https://mcp.supabase.com/mcp?project_ref=<ma-du-an>"';

export type VideoProps = {mcDebug?: boolean};
export const Bai312Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 12 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Supabase: tạo dự án, hai loại khóa và kết nối MCP</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'vercel')} c={BLU} size={34}>🌱 Vườn nhà mình đã lên Vercel</Dau></div>
            <Hang y={390} gap={30}>
              {([['🗄️', 'Cơ sở dữ liệu Supabase miễn phí', at(1, 'cơ'), TEAL], ['🔌', 'Claude Code nối vào, chỉ chạm một dự án', at(1, 'claude'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={720} c={BLU} size={32}>Khoảng 35 phút</Vien>
          </Scene>

          {/* 2 vấn đề */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Chuyện thường gặp" lon="Bố tưới rồi, máy mẹ vẫn báo cần tưới" />
            <Hang x={160} y={220} gap={34}>
              <Hien a={at(2, 'bố')} flex><The a={at(2, 'bố')} c={TEAL} n="📱" t="Máy bố: Đã tưới ✓" s="Lưỡi hổ" size={38} ss={30} /></Hien>
              <Hien a={at(2, 'máy')} flex><The a={at(2, 'máy')} c={RED} n="📱" t="Máy mẹ: Cần tưới" s="Lưỡi hổ" size={38} ss={30} /></Hien>
            </Hang>
            <Vien at={at(2, 'vì')} x={960} y={470} c={CAM} size={34}>Dữ liệu nằm riêng trong trình duyệt từng máy</Vien>
            <TuMoi a={at(2, 'chỗ')} tu="localStorage" nghia="Ngăn lưu trữ nhỏ của từng trình duyệt, máy khác không thấy" x={160} y={580} w={1600} />
          </Scene>

          {/* 3 cơ sở dữ liệu */}
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 1" e="🗄️" ten="Cơ sở dữ liệu" muc={[['Nơi lưu tập trung trên mạng', at(3, 'cơ')], ['Mọi máy cùng đọc và ghi vào một chỗ', at(3, 'cách')], ['Bố bấm Đã tưới, máy mẹ thấy ngay', at(3, 'áp')]]} />
            <TuMoi a={at(3, 'áp')} tu="Database" nghia="Tên tiếng Anh của cơ sở dữ liệu" x={120} y={710} w={1680} />
          </Scene>

          {/* 4 bảng */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Dữ liệu xếp thành" lon="Bảng, giống trang tính Excel" />
            <div style={{...card, position: 'absolute', left: 160, top: 210, width: 1600, padding: '10px 0', opacity: V(f, at(4, 'dữ'))}}>
              {BANG.map((r, i) => (
                <div key={i} style={{display: 'flex', borderTop: i ? '2px solid #e3e8ef' : 'none', opacity: i === 0 ? 1 : V(f, at(4, 'mỗi') + i * 10), background: i === 0 ? '#f1f5fb' : 'transparent'}}>
                  {r.map((c, k) => <div key={k} style={{flex: k === 4 ? 2 : 1, padding: '16px 24px', fontFamily: i === 0 ? 'monospace' : FONT, fontSize: 32, fontWeight: i === 0 ? 800 : 600, color: i === 0 ? ACC[k % ACC.length] : U.ink}}>{c}</div>)}
                </div>
              ))}
            </div>
            <Hang x={160} y={500} gap={26}>
              <Hien a={at(4, 'mỗi')} flex><The a={at(4, 'mỗi')} c={BLU} n="—" t="Mỗi dòng một cây" size={32} /></Hien>
              <Hien a={at(4, 'mỗi', 1)} flex><The a={at(4, 'mỗi', 1)} c={TIM} n="|" t="Mỗi cột một thông tin" size={32} /></Hien>
            </Hang>
            <TuMoi a={at(4, 'bảng', 1)} tu="Bảng (table)" nghia="Cách cơ sở dữ liệu sắp xếp thông tin thành hàng và cột" x={160} y={660} w={1600} />
          </Scene>

          {/* 5 Supabase */}
          <Scene from={st(5)} to={en(5)}>
            <BaNhip from={st(5)} so="Khái niệm 2" e="⚡" ten="Supabase" muc={[['Dịch vụ cơ sở dữ liệu có gói miễn phí, không cần tự cài máy chủ', at(5, 'supabase')], ['Tạo dự án ngay trên trang web của họ', at(5, 'cách')], ['Vườn nhà mình lưu danh sách cây ở đây', at(5, 'áp')]]} />
            <TuMoi a={at(5, 'không')} tu="Gói Free" nghia="Dùng không mất tiền, có giới hạn, đủ cho ứng dụng gia đình" x={120} y={710} w={1680} />
          </Scene>

          {/* 6 đăng nhập */}
          <Scene from={st(6)} to={en(6)}>
            <Anh src={A('03-dang-nhap-supabase')} a={st(6) + 6} x={160} y={190} w={448} h={660} iw={1152}>
              <Hl a={at(6, 'continue')} x={62} w={318} y={196} h={46} c={TEAL} />
            </Anh>
            <Tieu a={st(6) + 4} nho="Bước 1" lon="Đăng nhập Supabase" />
            <Cot x={700} y={220} w={1060} gap={18}>
              <Phim a={at(6, 'vào')} k="supabase.com" t="→ Sign in" c={TEAL} size={36} />
              <Hien a={at(6, 'continue')}><The a={at(6, 'continue')} c={TEAL} n="1" t="Continue with GitHub" size={36} /></Hien>
              <Hien a={at(6, 'ô')}><The a={at(6, 'ô')} c={CAM} n="–" t="Ô email, mật khẩu: không cần dùng" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 7 tạo dự án */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 1" lon="Tạo tổ chức và dự án" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(7, 'tạo')}><The a={at(7, 'tạo')} c={BLU} n="1" t="Organization: Personal · gói Free" size={32} /></Hien>
              <Hien a={at(7, 'tên')}><The a={at(7, 'tên')} c={TEAL} n="2" t="New project: vuon-nha-minh" size={32} /></Hien>
              <Hien a={at(7, 'đặt')}><The a={at(7, 'đặt')} c={TIM} n="3" t="Mật khẩu cơ sở dữ liệu mạnh → lưu vào trình quản lý mật khẩu" size={32} /></Hien>
              <Hien a={at(7, 'khu')}><The a={at(7, 'khu')} c={CAM} n="4" t="Khu vực: gần Việt Nam nhất" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(7, 'organization', 1)} tu="Organization" nghia="Nhóm chứa các dự án của bạn" x={160} y={660} w={1600} />
          </Scene>

          {/* 8 kết quả */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 1" lon="Create new project, chờ vài phút" />
            <Hang x={160} y={220} gap={20}>
              {(['Table Editor', 'SQL Editor', 'Authentication'] as const).map((t, i) => (
                <Hien key={t} a={at(8, 'kết') + i * 10} flex><The a={at(8, 'kết') + i * 10} c={ACC[i]} n="✓" t={t} size={34} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(8, 'table', 1)} b={at(8, 'sql', 1)} tu="Table Editor" nghia="Chỗ xem bảng như trang tính" x={160} y={420} w={1600} />
            <TuMoi a={at(8, 'sql', 1)} tu="SQL" nghia="Ngôn ngữ để ra lệnh cho cơ sở dữ liệu" x={160} y={420} w={1600} />
          </Scene>

          {/* 9 gói Free */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Cần biết" lon="Mật khẩu và gói Free" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(9, 'quên')}><The a={at(9, 'quên')} c={TEAL} n="🔑" t="Quên mật khẩu cơ sở dữ liệu: không sao" s="Claude không cần nó · đặt lại ở Settings → Database" size={32} ss={26} /></Hien>
              <Hien a={at(9, 'gói')}><The a={at(9, 'gói')} c={BLU} n="2" t="Gói Free: tối đa 2 dự án" size={32} /></Hien>
              <Hien a={at(9, 'dự', 1)}><The a={at(9, 'dự', 1)} c={CAM} n="⏸" t="Ít hoạt động 7 ngày → tạm dừng" s="Vào bảng điều khiển bấm khôi phục là chạy lại" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 10 hai loại khóa */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 2" lon="Khóa nào được ở trình duyệt?" />
            <Hang x={160} y={210} gap={34}>
              <Hien a={at(10, 'publishable')} flex><The a={at(10, 'publishable')} c={TEAL} n="🌐" t="Publishable key" s="sb_publishable_… · công khai · được ở app.js" size={38} ss={28} /></Hien>
              <Hien a={at(10, 'secret')} flex><The a={at(10, 'secret')} c={RED} n="🔒" t="Secret key" s="sb_secret_… · toàn quyền · chỉ ở máy chủ" size={38} ss={28} /></Hien>
            </Hang>
          </Scene>

          {/* 11 RLS */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Vườn nhà mình" lon="Chỉ cần khóa công khai" />
            <Vien at={at(11, 'nhưng')} x={960} y={280} c={CAM} size={36}>Khóa công khai chỉ an toàn khi bảng đã bật RLS</Vien>
            <TuMoi a={at(11, 'rls', 1)} tu="RLS (Row Level Security)" nghia="Bộ luật quy định ai được đọc, ai được ghi từng dòng dữ liệu" x={160} y={400} w={1600} />
          </Scene>

          {/* 12 khóa đời cũ */}
          <Scene from={st(12)} to={en(12)}>
            <Giua a={st(12) + 4}>Thấy những khóa này trong app.js: <span style={{color: RED}}>dừng ngay</span></Giua>
            <Hang x={160} y={220} gap={26}>
              <Hien a={at(12, 'ai')} flex><Phim a={at(12, 'ai')} k="service_role" t="" c={RED} size={40} /></Hien>
              <Hien a={at(12, 'ai') + 30} flex><Phim a={at(12, 'ai') + 30} k="eyJ…" t="khóa dài" c={RED} size={40} /></Hien>
            </Hang>
            <Vien at={at(12, 'đó')} x={960} y={440} c={RED} size={34}>Khóa bí mật đời cũ: ai có nó là làm gì cũng được</Vien>
          </Scene>

          {/* 13 mã dự án */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 3" lon="Lấy mã dự án" />
            <div style={{...card, position: 'absolute', left: 160, top: 220, width: 1600, padding: '22px 30px', fontFamily: 'monospace', fontSize: 38, fontWeight: 600, color: U.ink, opacity: V(f, at(13, 'mở'))}}>
              supabase.com/dashboard/project/<span style={{color: TEAL, fontWeight: 800, background: `${TEAL}${Math.round(V(f, at(13, 'phần'), 8) * 40).toString(16).padStart(2, '0')}`, borderRadius: 8, padding: '0 6px'}}>abcdefghijklmnopqrst</span>
            </div>
            <Cot x={160} y={380} w={1600} gap={16}>
              <Hien a={at(13, 'phần')}><The a={at(13, 'phần')} c={TEAL} n="✓" t="Mã dự án: khoảng 20 chữ cái thường, ngay sau /project/" size={32} /></Hien>
              <Hien a={at(13, 'mã', 2)}><The a={at(13, 'mã', 2)} c={BLU} n="i" t="Không phải bí mật: chỉ cho biết đang nói tới dự án nào" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 14 MCP */}
          <Scene from={st(14)} to={en(14)}>
            <BaNhip from={st(14)} so="Khái niệm 3" e="🔌" ten="MCP" muc={[['Cách cho Claude Code dùng thêm công cụ bên ngoài', at(14, 'mcp')], ['Cài một lần bằng lệnh claude mcp add', at(14, 'cách', 1)], ['Claude tạo bảng, đặt luật, xem dữ liệu thay bạn', at(14, 'áp')]]} />
          </Scene>

          {/* 15 lệnh cài */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 4 · PowerShell trong vuon-nha-minh" lon="Cài MCP Supabase cho một dự án" />
            <div style={{position: 'absolute', left: 120, top: 220, width: 1680, background: '#16202e', color: '#e8f0ff', borderRadius: 16, padding: '22px 28px', fontFamily: 'monospace', fontSize: 30, fontWeight: 600, lineHeight: 1.45, opacity: V(f, at(15, 'chạy'))}}>
              {LENH.split('project_ref=')[0]}<span style={{color: '#7ee3c3', fontWeight: 800}}>project_ref=&lt;ma-du-an&gt;</span>"
            </div>
            <Vien at={at(15, 'có', 1)} x={960} y={430} c={TEAL} size={34}>Có project_ref: chỉ thấy đúng dự án này</Vien>
            <Vien at={at(15, 'có', 1) + 50} x={960} y={520} c={RED} size={32}>Không tạo, không xóa được dự án nào khác</Vien>
          </Scene>

          {/* 16 sai cửa sổ */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Gặp lỗi" lon="Không nhận ra claude" />
            <div style={{position: 'absolute', left: 160, top: 220, width: 1600}}><Hien a={at(16, 'mở')}><The a={at(16, 'mở')} c={BLU} n="→" t="Mở PowerShell mới trong thư mục vuon-nha-minh" size={34} /></Hien></div>
            <TuMoi a={at(16, 'powershell', 1)} tu="PowerShell" nghia="Cửa sổ gõ lệnh có sẵn trên Windows" x={160} y={400} w={1600} />
          </Scene>

          {/* 17 /mcp */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Bước 4" lon="Xác nhận kết nối" />
            <Hang x={120} y={210} gap={16}>
              {([['/mcp', at(17, 'gõ')], ['supabase', at(17, 'chọn')], ['Authenticate', at(17, 'bấm')], ['Chọn đúng tổ chức → cho phép', at(17, 'trình')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(17, 'kết')} x={960} y={450} c={TEAL} size={34}>✓ /mcp hiện supabase đã kết nối</Vien>
            <TuMoi a={at(17, 'authenticate', 1)} tu="Authenticate" nghia="Xác nhận bạn là chủ tài khoản" x={120} y={560} w={1680} />
          </Scene>

          {/* 18 bản chỉ đọc */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Lưu ý" lon="MCP chạy bằng quyền của bạn" />
            <Cot x={120} y={200} w={1680} gap={16}>
              <Hien a={at(18, 'lưu')}><The a={at(18, 'lưu')} c={RED} n="!" t="Sửa, xóa được dữ liệu thật" size={32} /></Hien>
              <Hien a={at(18, 'duyệt')}><The a={at(18, 'duyệt')} c={TEAL} n="👀" t="Duyệt từng lệnh, đọc kỹ trước khi đồng ý" size={32} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 120, top: 440, width: 1680, background: '#16202e', color: '#e8f0ff', borderRadius: 16, padding: '18px 26px', fontFamily: 'monospace', fontSize: 24, fontWeight: 600, opacity: V(f, at(18, 'khi'))}}>
              claude mcp add --transport http supabase-xem "https://mcp.supabase.com/mcp?project_ref=&lt;ma-du-an&gt;<span style={{color: '#7ee3c3', fontWeight: 800}}>&amp;read_only=true</span>"
            </div>
            <TuMoi a={at(18, 'read', 1)} tu="read_only" nghia="Chỉ đọc, không sửa được gì" x={120} y={600} w={1680} />
          </Scene>

          {/* 19 hiểu lầm */}
          <Scene from={st(19)} to={en(19)}>
            <Giua a={st(19) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(19, 'khóa')}><The a={at(19, 'khóa')} c={RED} n="✗" t="“Khóa publishable cũng phải giấu”" s={f >= at(19, 'sai') ? 'Được nằm trong trang web · bảo vệ dữ liệu là luật RLS' : ''} size={36} ss={28} /></Hien>
              <Hien a={at(19, 'có')}><The a={at(19, 'có')} c={RED} n="✗" t="“Có MCP thì khỏi duyệt”" s={f >= at(19, 'sai', 1) ? 'Chạy bằng quyền của bạn trên dữ liệu thật: đọc từng lệnh SQL' : ''} size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 20 mẹo */}
          <Scene from={st(20)} to={en(20)}>
            <Giua a={st(20) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🎯', 'MCP chỉ chạm một dự án', 'Luôn có project_ref · chỉ xem thì read_only', TEAL, at(20, 'mcp')], ['🛡️', 'Khóa công khai an toàn nhờ RLS', 'Không nhờ giấu', BLU, at(20, 'khóa')], ['👀', 'Đọc từng lệnh SQL', 'Trước khi đồng ý', TIM, at(20, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={460} from={st(20) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={84} />
            ))}
          </Scene>

          {/* 21 áp dụng */}
          <Scene from={st(21)} to={en(21)}>
            <Giua a={st(21) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={240} w={1320} gap={24}>
              <Hien a={at(21, 'dữ')}><The a={at(21, 'dữ')} c={U.teal} n="1" t="Dùng chung giữa nhiều máy → cơ sở dữ liệu" size={38} /></Hien>
              <Hien a={at(21, 'trước')}><The a={at(21, 'trước')} c={TIM} n="2" t="Nối công cụ nào cũng hỏi: chạm được tới đâu?" s="Rồi giới hạn đúng một dự án" size={38} ss={30} /></Hien>
            </Cot>
          </Scene>

          {/* 22 đến lượt bạn */}
          <Scene from={st(22)} to={en(22)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tạo dự án Supabase', 'Gói Free', at(22, 'một')], ['Nhớ hai loại khóa', 'Chép mã dự án', at(22, 'hai')], ['Cài MCP có project_ref', 'Kiểm tra trong /mcp', at(22, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(22, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: cả nhà dùng chung lịch tưới</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(22, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Supabase, GitHub, Vercel là thương hiệu của các công ty tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
