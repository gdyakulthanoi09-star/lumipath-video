// Video Làm website trên Desktop 10 (09/12/2026): "Thêm trang, menu, ảnh thật và file CLAUDE.md", theo KICH-BAN-BAI-410.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Bài không có ảnh.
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
import voJ from '../vo410.json';
import tlJ from '../timeline410.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['CLAUDE.md', 1, 6], ['Dấu @', 7, 7], ['Thêm trang', 8, 11], ['Ảnh thật', 12, 14], ['Tự làm', 15, 18]] as const;

const Y = '#f2c94c';
const Lenh: React.FC<{a: number; lines: React.ReactNode[]; y?: number; size?: number}> = ({a, lines, y = 210, size = 27}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 160, top: y, width: 1600, opacity: V(f, a)}}>
      <div style={{...card, padding: '22px 32px', background: '#0f2430', fontFamily: 'monospace', fontSize: size, lineHeight: 1.55, color: '#e6f1f5'}}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </div>
  );
};

// Một dòng dặn trong CLAUDE.md
const Dan: React.FC<{a: number; so: number; t: string}> = ({a, so, t}) => (
  <Hien a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 20, padding: '14px 24px', borderLeft: `8px solid ${ACC[(so - 1) % ACC.length]}`}}>
    <span style={{width: 42, height: 42, borderRadius: 21, background: ACC[(so - 1) % ACC.length], color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 800}}>{so}</span>
    <span style={{flex: 1, fontFamily: FONT, fontSize: 29, fontWeight: 700, color: U.ink}}>{t}</span>
  </div></Hien>
);

// Menu chung minh họa
const Menu: React.FC<{a: number; dang: number; nho?: boolean}> = ({a, dang, nho}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', gap: nho ? 5 : 10, opacity: V(f, a)}}>
      {['Trang chủ', 'Sản phẩm', 'Giới thiệu', 'Liên hệ'].map((m, i) => (
        <span key={m} style={{padding: nho ? '5px 7px' : '8px 18px', borderRadius: 8, whiteSpace: 'nowrap', fontFamily: FONT, fontSize: nho ? 16 : 24, fontWeight: 800, background: i === dang ? '#b5523b' : '#f3e6d8', color: i === dang ? '#fff' : '#8b3a2b'}}>{m}</span>
      ))}
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai410Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 10 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Thêm trang, menu, ảnh thật và CLAUDE.md</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🏠 Đã dựng xong trang chủ</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'tạo')} flex><The a={at(1, 'tạo')} c={TIM} n="📒" t="Tạo CLAUDE.md" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'thêm')} flex><The a={at(1, 'thêm')} c={TEAL} n="🧭" t="3 trang có menu chung" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'đưa')} flex><The a={at(1, 'đưa')} c={CAM} n="🌹" t="Ảnh sản phẩm thật" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 35 phút</Vien>
          </Scene>

          {/* 2 không nhớ */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Điều gây bất ngờ" lon="Phiên mới, Claude không nhớ phiên trước" />
            {([['🗣️', 'Hôm qua', '“Đừng dùng chữ in hoa toàn bộ”', BLU, at(2, 'hôm')], ['🤷', 'Hôm nay, phiên mới', 'Lời dặn đó không còn', RED, at(2, 'hôm', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={340} from={st(2) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={80} />
            ))}
            <TuMoi a={at(2, 'phiên', 3)} tu="Phiên" nghia="Một cuộc trò chuyện, bắt đầu khi bạn bấm tạo phiên mới" x={160} y={600} w={1600} />
          </Scene>

          {/* 3 CLAUDE.md là gì */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Cách giải" lon="CLAUDE.md: sổ tay của dự án" />
            <Hang x={160} y={210} gap={18}>
              <Hien a={at(3, 'đó')} flex><The a={at(3, 'đó')} c={TIM} n="📄" t="File chữ trong thư mục dự án" size={32} style={{minHeight: 150}} /></Hien>
              <Hien a={at(3, 'đọc')} flex><The a={at(3, 'đọc')} c={BLU} n="🔁" t="Claude đọc ở đầu mỗi phiên" size={32} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(3, 'hãy')} x={960} y={440} c={TEAL} size={32}>Như tờ dặn dò cho nhân viên mới vào làm</Vien>
          </Scene>

          {/* 4–5 sáu dòng dặn */}
          <Scene from={st(4)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 60, opacity: V(f, st(4) + 4)}}><Nho size={28} c={TEAL}>Bước 1 · chế độ Manual · thư mục gốc dự án · dưới 25 dòng</Nho><H1 size={48}>Sáu dòng dặn trong CLAUDE.md</H1></div>
            <Cot x={120} y={180} w={1680} gap={10}>
              <Dan a={at(4, 'dự', 1)} so={1} t="Website tĩnh của Tiệm hoa Mộc Miên, chỉ HTML và CSS" />
              <Dan a={at(4, 'mọi')} so={2} t="Mọi trang dùng chung style.css và cùng một menu" />
              <Dan a={at(4, 'phông')} so={3} t="Phông chữ hiển thị đúng dấu tiếng Việt" />
              <Dan a={at(5, 'thông')} so={4} t="Thông tin lấy từ MO-TA.md; không tự nghĩ giá, địa chỉ, đánh giá; thiếu thì [CẦN BỔ SUNG]" />
              <Dan a={at(5, 'không', 1)} so={5} t="Không thêm công cụ cần cài đặt nếu chưa đồng ý" />
              <Dan a={at(5, 'sửa')} so={6} t="Sửa xong báo: đã sửa file nào, cần kiểm tra chỗ nào" />
            </Cot>
            <Vien at={at(5, 'kết')} x={960} y={770} c={TEAL} size={30}>✓ Mở CLAUDE.md thấy đủ 6 dòng dặn</Vien>
          </Scene>

          {/* 6 giữ ngắn */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Sổ tay càng ngắn càng tốt" lon="Giữ CLAUDE.md ngắn" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(6, 'mỗi')}><The a={at(6, 'mỗi')} c={CAM} n="📦" t="Mỗi dòng chiếm một phần sức chứa của mọi phiên" s="Sổ tay dài: phiên đầy nhanh, Claude dễ bỏ sót" size={30} ss={26} /></Hien>
              <Hien a={at(6, 'quy')}><The a={at(6, 'quy')} c={TEAL} n="2️⃣" t="Claude mắc cùng một lỗi lần thứ hai thì thêm một dòng dặn" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(6, 'sức')} tu="Sức chứa của phiên" nghia="Lượng chữ Claude giữ được trong một phiên; đầy thì phải mở phiên mới" x={160} y={500} w={1600} />
          </Scene>

          {/* 7 @ */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2" lon="Chỉ đúng file bằng @" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 900, opacity: V(f, at(7, 'gõ'))}}>
              <div style={{...card, padding: '18px 24px', fontFamily: FONT, fontSize: 30, color: U.ink}}>Đổi màu nút trong <span style={{color: BLU, fontWeight: 800}}>@sty</span><span style={{opacity: 0.4}}>|</span></div>
              <div style={{...card, marginTop: 8, padding: 0, overflow: 'hidden', opacity: V(f, at(7, 'chọn'))}}>
                {['style.css', 'san-pham.html'].map((n, i) => <div key={n} style={{padding: '12px 24px', fontFamily: 'monospace', fontSize: 26, fontWeight: 700, background: i === 0 ? '#e8f4ff' : '#fff', color: i === 0 ? BLU : '#5b6475'}}>📄 {n}</div>)}
              </div>
            </div>
            <Cot x={1100} y={200} w={660} gap={14}>
              <Hien a={at(7, 'claude')}><The a={at(7, 'claude')} c={TEAL} n="🎯" t="Đọc đúng file" size={30} /></Hien>
              <Hien a={at(7, 'tránh')}><The a={at(7, 'tránh')} c={CAM} n="🛡️" t="Tránh sửa nhầm" size={30} /></Hien>
              <Hien a={at(7, 'đỡ')}><The a={at(7, 'đỡ')} c={BLU} n="⚡" t="Đỡ tốn lượt tìm kiếm" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 8 thêm 3 trang */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3 · phiên mới · Accept edits" lon="Thêm 3 trang còn lại" />
            <Vien at={at(8, 'mở')} x={960} y={225} c={TIM} size={28}>Phiên mới để thử CLAUDE.md có tác dụng</Vien>
            <Lenh a={at(8, 'nhờ')} y={290} lines={[
              <>Đọc <span style={{color: Y}}>@MO-TA.md</span> và xem <span style={{color: Y}}>@index.html</span> để nắm phong cách.</>,
              <span style={{opacity: V(f, at(8, 'rồi'))}}>Tạo 3 trang: san-pham.html, gioi-thieu.html, lien-he.html.</span>,
            ]} />
          </Scene>

          {/* 9 yêu cầu kèm */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3 · kèm theo" lon="Một menu chung cho cả 4 trang" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(9, 'dùng')}><The a={at(9, 'dùng')} c={BLU} n="🎨" t="Cùng style.css, giống hệt trang chủ" size={30} /></Hien>
              <Hien a={at(9, 'thêm')}><The a={at(9, 'thêm')} c={TEAL} n="🧭" t="Menu trên cùng ở CẢ 4 trang · trang đang xem được đánh dấu" size={30} /></Hien>
              <Hien a={at(9, 'dạng')}><The a={at(9, 'dạng')} c={CAM} n="▦" t="Sản phẩm dạng lưới: ảnh, tên, mô tả ngắn · tạm [CẦN BỔ SUNG]" size={30} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 160, top: 530}}><Menu a={at(9, 'đang')} dang={1} /></div>
            <TuMoi a={at(9, 'menu', 1)} tu="Menu" nghia="Hàng mục ở đầu trang để bấm sang trang khác" x={160} y={610} w={1600} />
          </Scene>

          {/* 10 tên file */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Đặt tên file" lon="Không dấu · không khoảng trắng · chữ thường" />
            <Hang x={160} y={210} gap={18}>
              <Hien a={at(10, 'tên')} flex><The a={at(10, 'tên')} c={RED} n="✗" t="Sản Phẩm.html" size={36} style={{minHeight: 130}} /></Hien>
              <Hien a={at(10, 'như')} flex><The a={at(10, 'như')} c={TEAL} n="✓" t="san-pham.html" size={36} style={{minHeight: 130}} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: V(f, at(10, 'vì'))}}>
              <span style={{padding: '14px 32px', borderRadius: 12, background: '#fff', border: `3px solid ${BLU}`, fontFamily: 'monospace', fontSize: 40, fontWeight: 800, color: BLU}}>ten-mien.vn/<span style={{color: TEAL}}>san-pham.html</span></span>
            </div>
            <Vien at={at(10, 'vì') + 15} x={960} y={540} c={BLU} size={28}>Tên file là một phần địa chỉ website sau này</Vien>
          </Scene>

          {/* 11 kiểm menu */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Khung Browser · cả 4 trang" lon="Bấm thử từng mục menu" />
            <Hang x={160} y={200} gap={14}>
              {[0, 1, 2, 3].map(i => (
                <Hien key={i} a={at(11, 'xong') + i * 12} flex><div style={{...card, padding: 16, minHeight: 120}}>
                  <Menu a={0} dang={i} nho />
                  <div style={{marginTop: 14, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: i === 2 && f >= at(11, 'lỗi') ? RED : TEAL}}>{i === 2 && f >= at(11, 'lỗi') ? '✗ menu hỏng ở trang con' : '✓ sang được 3 trang'}</div>
                </div></Hien>
              ))}
            </Hang>
            <Lenh a={at(11, 'menu', 2)} y={400} size={26} lines={['Ở trang [tên trang], bấm [mục] thì [điều xảy ra].', 'Sửa menu cho giống các trang khác.']} />
            <TuMoi a={at(11, 'con')} tu="Trang con" nghia="Các trang ngoài trang chủ: Sản phẩm, Giới thiệu, Liên hệ" x={160} y={590} w={1600} />
          </Scene>

          {/* 12 ba bước ảnh */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 4 · ảnh làm website trông thật hay giả" lon="Đưa ảnh thật vào" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(12, 'một')}><The a={at(12, 'một')} c={BLU} n="1" t="Chép ảnh sản phẩm vào thư mục anh" size={30} /></Hien>
              <Hien a={at(12, 'hai')}><The a={at(12, 'hai')} c={TEAL} n="2" t="Đổi tên không dấu, có nghĩa: bo-hong-do.jpg" s={f >= at(12, 'img') ? 'Không phải IMG_20261108.jpg' : ''} size={30} ss={26} /></Hien>
              <Hien a={at(12, 'ba')}><The a={at(12, 'ba')} c={TIM} n="3" t="Mở trang Sản phẩm và giao việc" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 13 prompt ảnh */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 4 · thay bằng sản phẩm của bạn" lon="Giao việc thay ảnh" />
            <Lenh a={at(13, 'thay')} y={200} size={26} lines={[
              <>Trong <span style={{color: Y}}>@san-pham.html</span>, thay các sản phẩm mẫu bằng:</>,
              '1. Bó hồng đỏ - ảnh anh/bo-hong-do.jpg - Bó 20 bông, hợp sinh nhật.',
              '2. Giỏ hoa cúc - ảnh anh/gio-hoa-cuc.jpg - Giỏ để bàn, tông vàng.',
              '3. Bó baby trắng - ảnh anh/bo-baby-trang.jpg - Nhẹ nhàng, hợp kỷ niệm.',
              <span style={{color: f >= at(13, 'mỗi', 1) ? Y : '#e6f1f5'}}>Mỗi ảnh có mô tả thay thế (alt) đúng nội dung ảnh.</span>,
            ]} />
            <TuMoi a={at(13, 'alt')} tu="Mô tả thay thế (alt)" nghia="Dòng chữ tả ảnh, dùng cho người khiếm thị và công cụ tìm kiếm" x={160} y={560} w={1600} />
          </Scene>

          {/* 14 ảnh vỡ, kéo thả */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Kiểm kết quả" lon="Trang Sản phẩm hiện đúng 3 ảnh" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(14, 'vỡ')}><The a={at(14, 'vỡ')} c={RED} n="🖼️" t="Ảnh hiện ô vỡ: tên file trong prompt khác tên file thật" s=".jpg khác .jpeg · kiểm tên trong thư mục anh rồi báo Claude" size={30} ss={26} /></Hien>
              <Hien a={at(14, 'kéo')}><The a={at(14, 'kéo')} c={BLU} n="👀" t="Kéo thả ảnh vào ô nhập: chỉ để Claude nhìn" size={30} /></Hien>
              <Hien a={at(14, 'muốn')}><The a={at(14, 'muốn')} c={TEAL} n="📁" t="Muốn hiện trên website: file ảnh phải nằm trong thư mục dự án" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 15–16 hiểu lầm */}
          <Scene from={st(15)} to={en(16)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(15, 'đã')}><The a={at(15, 'đã')} c={RED} n="✗" t="“Đã dặn trong chat rồi thì lần sau Claude sẽ nhớ”" s={f >= at(15, 'sai') ? 'Lời dặn lâu dài phải nằm trong CLAUDE.md' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(15, 'có')}><The a={at(15, 'có')} c={RED} n="✗" t="“Có thể lấy ảnh đẹp trên Google về dùng”" s={f >= at(15, 'sai', 1) ? 'Hầu hết có bản quyền: dùng ảnh tự chụp hoặc có giấy phép rõ ràng' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'thấy')}><The a={at(16, 'thấy')} c={RED} n="✗" t="“Trang chủ chạy đúng là cả website đúng”" s={f >= at(16, 'sai') ? 'Mỗi trang là một file riêng, bấm thử từng trang' : ''} size={30} ss={25} /></Hien>
            </Cot>
            <TuMoi a={at(15, 'bản')} tu="Bản quyền" nghia="Quyền của người chụp hoặc làm ra ảnh; dùng khi chưa được phép là vi phạm" x={200} y={700} w={1520} />
          </Scene>

          {/* 17 mẹo */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['📒', 'CLAUDE.md lớn dần theo lỗi', 'Sai lần hai thì thêm một dòng', TIM, at(17, 'claude')], ['@', 'Dùng @ cho mọi file', 'Đọc đúng file, đỡ tốn lượt', BLU, at(17, 'dùng')], ['🧭', 'Kiểm menu từng trang', 'Lỗi hay chỉ hiện ở trang con', TEAL, at(17, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(17) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 18 đến lượt bạn */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tạo CLAUDE.md', 'Sáu dòng dặn', at(18, 'một')], ['Thêm 3 trang', 'Phiên mới · kiểm menu cả 4 trang', at(18, 'hai')], ['Đưa 3 ảnh thật', 'Vào trang Sản phẩm', at(18, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(18, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: sửa giao diện bằng ảnh và nhận xét</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Google là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
