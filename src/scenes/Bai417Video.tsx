// Video Làm website trên Desktop 17 (09/12/2026): "Tên miền riêng, SEO cơ bản và Google Search Console", theo KICH-BAN-BAI-417.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Netlify, nơi mua tên miền, Search Console cần đăng nhập nên dựng bằng thẻ.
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
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo417.json';
import tlJ from '../timeline417.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const ANH = 'bai417/01-ten-mien-tro-ve-dau.webp';
const CHAP = [['Tên miền', 1, 4], ['Netlify và DNS', 5, 9], ['SEO', 10, 12], ['Search Console', 13, 15], ['Tự làm', 16, 18]] as const;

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

// Bảng bản ghi DNS minh họa
const BangDns: React.FC<{a: number; x: number; y: number; w: number; rows: {t: string; n: string; v: string; a: number; c?: string; note?: string}[]}> = ({a, x, y, w, rows}) => {
  const f = useCurrentFrame();
  const cell: React.CSSProperties = {padding: '14px 20px', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: U.ink};
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: 0, overflow: 'hidden'}}>
        <div style={{display: 'grid', gridTemplateColumns: '200px 220px 1fr', background: '#eef2f7'}}>
          {['Loại', 'Tên / Host', 'Giá trị'].map(h => <div key={h} style={{...cell, fontSize: 24, color: '#5b6475'}}>{h}</div>)}
        </div>
        {rows.map(r => (
          <div key={r.t + r.n} style={{display: 'grid', gridTemplateColumns: '200px 220px 1fr', borderTop: '2px solid #eef1f5', opacity: V(f, r.a), background: r.c ? `${r.c}14` : '#fff'}}>
            <div style={{...cell, color: r.c ?? U.ink}}>{r.t}</div>
            <div style={{...cell, fontFamily: 'monospace'}}>{r.n}</div>
            <div style={{...cell, fontFamily: 'monospace', fontSize: 26}}>{r.v}{r.note && <span style={{fontFamily: FONT, fontSize: 22, color: r.c, marginLeft: 14}}>{r.note}</span>}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop: 8, fontFamily: FONT, fontSize: 18, color: '#9aa3b2'}}>Hình minh họa dựng lại · luôn chép đúng giá trị Netlify hiện cho dự án của bạn</div>
    </div>
  );
};

// Một kết quả tìm kiếm minh họa
const KetQua: React.FC<{a: number; x: number; y: number; w: number; tieu: string; mo: string}> = ({a, x, y, w, tieu, mo}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: '20px 28px'}}>
        <div style={{fontFamily: FONT, fontSize: 20, color: '#3c6e47'}}>https://www.ten-tiem-cua-ban.vn</div>
        <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 700, color: '#1a4fbf', marginTop: 4}}>{tieu}</div>
        <div style={{fontFamily: FONT, fontSize: 22, color: '#4a5263', marginTop: 6}}>{mo}</div>
        <div style={{marginTop: 8, fontFamily: FONT, fontSize: 16, color: '#9aa3b2'}}>Hình minh họa dựng lại</div>
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai417Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 17 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Tên miền riêng, SEO và Search Console</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🌐 Đã có website trên Netlify</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'gắn')} flex><The a={at(1, 'gắn')} c={CAM} n="🏷️" t="Gắn tên miền riêng" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'khai')} flex><The a={at(1, 'khai')} c={TEAL} n="🔎" t="Khai báo với Google" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={600} c={BLU} size={32}>Khoảng 40 phút</Vien>
            <Vien at={at(1, 'chưa')} x={960} y={690} c={TIM} size={28}>Chưa mua tên miền: vẫn làm SEO với .netlify.app</Vien>
          </Scene>

          {/* 2 đứng tên bạn */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Tên miền riêng là tài sản của doanh nghiệp" lon="Tên miền phải đứng tên chính bạn" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(2, 'khó')} flex><The a={at(2, 'khó')} c={CAM} n="🔗" t=".netlify.app" s="Thử thì tốt · khách khó nhớ, kém tin hơn" size={32} ss={26} style={{minHeight: 160}} /></Hien>
              <Hien a={at(2, 'lời')} flex><The a={at(2, 'lời')} c={TEAL} n="👤" t="Đứng tên bạn" s="Email do chính bạn quản lý" size={32} ss={26} style={{minHeight: 160}} /></Hien>
            </Hang>
            <Vien at={at(2, 'nhờ')} x={960} y={470} c={RED} size={30}>Nhờ đăng ký hộ rồi mất liên lạc: có thể không lấy lại được</Vien>
          </Scene>

          {/* 3 chọn tên miền */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1 · tùy chọn, có tốn phí" lon="Chọn tên miền" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(3, 'ngắn')}><The a={at(3, 'ngắn')} c={BLU} n="📞" t="Ngắn, dễ đọc qua điện thoại, tránh dấu gạch ngang" size={30} /></Hien>
              <Hien a={at(3, 'đuôi')}><The a={at(3, 'đuôi')} c={TEAL} n=".vn" t=".vn hoặc .com.vn cho khách Việt · .com cho phạm vi rộng hơn" size={30} /></Hien>
              <Hien a={at(3, 'đăng')}><The a={at(3, 'đăng')} c={CAM} n="🪪" t="Đăng ký .vn cần thông tin định danh của chủ thể" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(3, 'tên', 1)} tu="Tên miền" nghia="Địa chỉ bằng chữ khách gõ để mở website, như www.ten-tiem.vn" x={160} y={540} w={1600} />
          </Scene>

          {/* 4 mua, gia hạn */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1 · mua" lon="Mua nơi uy tín, nhớ gia hạn" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(4, 'mua')}><The a={at(4, 'mua')} c={BLU} n="🏢" t="Đơn vị đăng ký uy tín" s="Ví dụ: Mắt Bão, PA Việt Nam, Nhân Hòa" size={30} ss={26} /></Hien>
              <Hien a={at(4, 'so')}><The a={at(4, 'so')} c={CAM} n="💰" t="So cả phí gia hạn, không chỉ giá năm đầu" size={30} /></Hien>
              <Hien a={at(4, 'bật')}><The a={at(4, 'bật')} c={RED} n="⏰" t="Bật tự gia hạn hoặc đặt lịch nhắc" s="Hết hạn thì website ngừng hoạt động" size={30} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 5 netlify */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 2 · Domain management → Production domains" lon="Thêm tên miền vào Netlify" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 200, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              {([['1', 'Domain management → Production domains', at(5, 'vào', 1)], ['2', 'Add a domain', at(5, 'bấm')], ['3', 'Add a domain you already own', at(5, 'chọn')], ['4', 'Nhập tên miền có www', at(5, 'nhập')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 96}} /></Hien>
              ))}
            </div>
            <Vien at={at(5, 'bấm', 1)} x={960} y={470} c={TIM} size={30}>Pending DNS verification: Netlify hiện đúng bản ghi cho bạn</Vien>
            <Vien at={at(5, 'luôn')} x={960} y={550} c={CAM} size={26}>Bản ghi Netlify hiện luôn ưu tiên hơn ví dụ trong bài</Vien>
          </Scene>

          {/* 6 sơ đồ DNS */}
          <Scene from={st(6)} to={en(6)}>
            <Anh src={ANH} a={st(6) + 4} x={120} y={140} w={1680} h={572} iw={1680}>
              <Hl a={at(6, 'khách')} b={at(6, 'dns', 2)} x={52} w={338} y={176} h={294} c={TEAL} />
              <Hl a={at(6, 'dns', 2)} b={at(6, 'máy', 1)} x={464} w={338} y={176} h={294} c={BLU} />
              <Hl a={at(6, 'máy', 1)} b={at(6, 'website')} x={877} w={338} y={176} h={294} c={TIM} />
              <Hl a={at(6, 'website')} x={1290} w={338} y={176} h={294} c={CAM} />
            </Anh>
            <TuMoi a={at(6, 'giống')} tu="DNS" nghia="Danh bạ của internet: cho biết tên miền ứng với máy chủ nào" x={160} y={730} w={1600} />
          </Scene>

          {/* 7 hai bản ghi */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 3 · ở nơi mua tên miền, mục có chữ DNS" lon="Thêm hai bản ghi" />
            <BangDns a={at(7, 'thêm')} x={160} y={200} w={1600} rows={[
              {t: 'A', n: '@', v: '75.2.60.5', a: at(7, 'a')},
              {t: 'CNAME', n: 'www', v: 'tiem-hoa-moc-mien.netlify.app', a: at(7, 'cname')},
            ]} />
            <Vien at={at(7, 'tìm')} x={960} y={520} c={BLU} size={26}>Không tìm thấy mục DNS: hỏi bộ phận hỗ trợ cách thêm bản ghi A và CNAME</Vien>
          </Scene>

          {/* 8 giữ email */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3 · trước khi lưu" lon="Sửa trỏ cũ, giữ bản ghi email" />
            <BangDns a={st(8) + 4} x={160} y={200} w={1600} rows={[
              {t: 'A', n: '@', v: '75.2.60.5', a: st(8) + 4, note: '@ = tên miền chính, không www'},
              {t: 'A cũ', n: '@', v: 'trỏ chỗ khác', a: at(8, 'có'), c: RED, note: 'sửa hoặc xóa'},
              {t: 'MX, TXT', n: '…', v: 'bản ghi email', a: at(8, 'riêng'), c: TEAL, note: 'giữ nguyên'},
            ]} />
            <TuMoi a={at(8, 'bản', 2)} tu="Bản ghi" nghia="Một dòng trong danh bạ DNS, nói tên này đi tới đâu" x={160} y={560} w={1600} />
          </Scene>

          {/* 9 chờ, https */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Đừng sửa đi sửa lại trong lúc chờ" lon="Chờ tới 24 giờ" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 210, opacity: V(f, at(9, 'kết'))}}>
              <div style={{...card, padding: '18px 28px', display: 'flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontSize: 32, color: U.ink}}>
                <span style={{fontSize: 34}}>🔒</span><span style={{fontFamily: 'monospace'}}>https://www.ten-tiem-cua-ban.vn</span>
              </div>
            </div>
            <Vien at={at(9, 'kết')} x={960} y={350} c={TEAL} size={30}>✓ Mở tên miền thấy website, có ổ khóa</Vien>
            <Vien at={at(9, 'netlify')} x={960} y={430} c={BLU} size={28}>Netlify tự cấp chứng chỉ HTTPS · sau một ngày chưa có: xem Domain management</Vien>
            <TuMoi a={at(9, 'https', 2)} tu="HTTPS" nghia="Kết nối được mã hóa, trình duyệt hiện bằng hình ổ khóa" x={160} y={520} w={1600} />
          </Scene>

          {/* 10 prompt SEO 1 */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 4 · Accept edits · thay bằng tên miền thật" lon="SEO cơ bản" />
            <Lenh a={at(10, 'trong')} y={200} size={25} lines={[
              <>Với 4 trang trong public và tên miền <span style={{color: Y}}>https://www.ten-tiem-cua-ban.vn</span>:</>,
              <span style={{opacity: V(f, at(10, 'mỗi'))}}>1. Mỗi trang có &lt;title&gt; riêng (dưới 60 ký tự) và meta description riêng (dưới 155 ký tự),</span>,
              <span style={{opacity: V(f, at(10, 'tiếng'))}}>   bằng tiếng Việt tự nhiên, nêu rõ loại hình và khu vực. <span style={{color: Y}}>Không nhồi từ khóa.</span></span>,
            ]} />
            <TuMoi a={at(10, 'seo', 1)} tu="SEO" nghia="Cách làm website dễ được tìm thấy trên Google" x={160} y={440} w={1600} />
          </Scene>

          {/* 11 prompt SEO 2 */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4 · kèm theo" lon="h1, alt, sitemap, robots" />
            <Lenh a={at(11, 'kèm')} y={200} size={25} lines={[
              '2. Mỗi trang có đúng một thẻ h1.',
              <span style={{opacity: V(f, at(11, 'mọi'))}}>3. Kiểm tra mọi ảnh đều có alt mô tả đúng ảnh.</span>,
              <span style={{opacity: V(f, at(11, 'tạo'))}}>4. Tạo <span style={{color: Y}}>public/sitemap.xml</span> liệt kê 4 trang và <span style={{color: Y}}>public/robots.txt</span> trỏ tới sitemap.</span>,
              <span style={{opacity: V(f, at(11, 'báo'))}}>Báo lại tiêu đề và mô tả của từng trang để tôi duyệt.</span>,
            ]} />
            <TuMoi a={at(11, 'sitemap', 2)} tu="Sitemap" nghia="Danh sách các trang, giúp Google biết website có những trang nào" x={160} y={480} w={1600} />
          </Scene>

          {/* 12 đọc tiêu đề */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Dòng chữ khách thấy khi tìm" lon="Tự đọc lại các tiêu đề" />
            <KetQua a={at(12, 'đọc')} x={160} y={200} w={1100} tieu="Hoa sinh nhật Đà Lạt - Tiệm hoa Mộc Miên" mo="Bó hoa, lẵng hoa sinh nhật đặt trong ngày, nhắn Zalo để chọn mẫu." />
            <Cot x={1300} y={200} w={460} gap={14}>
              <Hien a={at(12, 'hoa')}><The a={at(12, 'hoa')} c={TIM} n="?" t="“hoa sinh nhật Đà Lạt” hay “đặt hoa tươi Đà Lạt”?" size={26} /></Hien>
              <Hien a={at(12, 'duyệt')}><The a={at(12, 'duyệt')} c={TEAL} n="✓" t="Duyệt xong: commit và push" size={26} /></Hien>
            </Cot>
          </Scene>

          {/* 13 search console 1-4 */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 5 · search.google.com/search-console" lon="Khai báo với Google Search Console" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 200, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              {([['1', 'Đăng nhập Google', at(13, 'vào')], ['2', 'Add property → URL prefix, địa chỉ có https', at(13, 'chọn')], ['3', 'Xác minh: HTML tag, chép thẻ meta', at(13, 'ở')], ['4', 'Nhờ Claude thêm vào head trang chủ, commit, push', at(13, 'nhờ')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i]} n={n} t={t} size={27} style={{minHeight: 96}} /></Hien>
              ))}
            </div>
            <TuMoi a={at(13, 'search', 3)} tu="Search Console" nghia="Công cụ miễn phí của Google để theo dõi website trên kết quả tìm kiếm" x={160} y={480} w={1600} />
          </Scene>

          {/* 14 search console 5-7 */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 5 · tiếp" lon="Verify, gửi sitemap, xin lập chỉ mục" />
            <Hang x={160} y={200} gap={14}>
              {([['5', 'Verify', at(14, 'quay')], ['6', 'Sitemaps → sitemap.xml → Submit', at(14, 'mở')], ['7', 'Dán trang chủ → Request indexing', at(14, 'ở')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(14, 'kết')} x={960} y={430} c={TEAL} size={30}>✓ Mục Sitemaps báo đã nhận: Success</Vien>
          </Scene>

          {/* 15 kỳ vọng */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Vài ngày đến vài tuần · không ai đảm bảo thứ hạng" lon="Kỳ vọng đúng về SEO" />
            <Hang x={160} y={220} gap={20}>
              <Hien a={at(15, 'tạo')} flex><The a={at(15, 'tạo')} c={BLU} n="📍" t="Hồ sơ doanh nghiệp trên Google" s="Google Business Profile" size={32} ss={26} style={{minHeight: 160}} /></Hien>
              <Hien a={at(15, 'đặt')} flex><The a={at(15, 'đặt')} c={CAM} n="🔗" t="Link website ở Zalo OA, Facebook" s="Của chính tiệm" size={32} ss={26} style={{minHeight: 160}} /></Hien>
            </Hang>
            <Vien at={at(15, 'với')} x={960} y={460} c={TEAL} size={28}>Cửa hàng địa phương: hai việc này thường có kết quả sớm hơn</Vien>
          </Scene>

          {/* 16 hiểu lầm */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(16, 'nhờ')}><The a={at(16, 'nhờ')} c={RED} n="✗" t="“Nhờ người quen đăng ký tên miền cho nhanh”" s={f >= at(16, 'sai') ? 'Chủ tên miền là người có quyền quyết định' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'trỏ')}><The a={at(16, 'trỏ')} c={RED} n="✗" t="“Trỏ DNS xong là có ngay”" s={f >= at(16, 'sai', 1) ? 'Có thể mất đến một ngày' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'seo')}><The a={at(16, 'seo')} c={RED} n="✗" t="“SEO là nhét nhiều từ khóa”" s={f >= at(16, 'sai', 2) ? 'Google ưu tiên nội dung hữu ích · cam kết “lên top” nhanh cần nghi ngờ' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 17 mẹo */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🏷️', 'Đứng tên bạn, tự gia hạn', 'Tên miền là tài sản', CAM, at(17, 'tên')], ['🔎', 'Tiêu đề theo cách khách tìm', 'Hỏi khách quen họ gõ gì', BLU, at(17, 'viết')], ['📍', 'Làm cả hồ sơ trên Google', 'Đừng chỉ chờ thứ hạng', TEAL, at(17, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(17) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 18 đến lượt bạn */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tên miền đứng tên bạn', 'Hoặc tạm dùng .netlify.app', at(18, 'một')], ['Tiêu đề, mô tả, sitemap', 'Tự đọc lại tiêu đề', at(18, 'hai')], ['Search Console', 'Gửi sitemap', at(18, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(18, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: sửa website đã lên mạng</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Google, Google Search Console, Netlify, Zalo, Facebook và các nhà đăng ký tên miền nêu tên là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
