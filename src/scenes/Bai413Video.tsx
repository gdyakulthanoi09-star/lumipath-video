// Video Làm website trên Desktop 13 (09/12/2026): "Kiểm tra trên điện thoại và dọn dẹp trước ngày ra mắt", theo KICH-BAN-BAI-413.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Bài không có ảnh; dựng bằng thẻ.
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
import voJ from '../vo413.json';
import tlJ from '../timeline413.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Điện thoại', 1, 5], ['Liên kết', 6, 7], ['Nén ảnh', 8, 9], ['Tách public', 10, 13], ['Rà cuối', 14, 16], ['Tự làm', 17, 20]] as const;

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

// Điện thoại minh họa
const DienThoai: React.FC<{a: number; x: number; y: number; loi?: boolean}> = ({a, x, y, loi}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300, height: 560, borderRadius: 40, background: '#1b2330', padding: 14, opacity: V(f, a)}}>
      <div style={{width: '100%', height: '100%', borderRadius: 28, background: '#fff', overflow: 'hidden', position: 'relative', padding: 16, boxSizing: 'border-box'}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#8b3a2b', whiteSpace: 'nowrap'}}>{loi ? 'Tiệm hoa Mộc Miên — hoa tươi mỗi ngày' : 'Tiệm hoa Mộc Miên'}</div>
        <div style={{display: 'flex', flexWrap: loi ? 'nowrap' : 'wrap', gap: 5, marginTop: 10}}>
          {['Trang chủ', 'Sản phẩm', 'Giới thiệu', 'Liên hệ'].map(m => <span key={m} style={{padding: '4px 8px', borderRadius: 6, background: '#f3e6d8', fontFamily: FONT, fontSize: 15, fontWeight: 700, color: '#8b3a2b', whiteSpace: 'nowrap'}}>{m}</span>)}
        </div>
        <div style={{marginTop: 16, padding: loi ? '6px 10px' : '14px 0', width: loi ? 90 : '100%', textAlign: 'center', borderRadius: 10, background: '#b5523b', color: '#fff', fontFamily: FONT, fontSize: loi ? 14 : 22, fontWeight: 800}}>Nhắn Zalo</div>
        <div style={{marginTop: 16, height: 150, width: loi ? 420 : '100%', borderRadius: 10, background: '#f3e6d8'}} />
        {loi && <div style={{position: 'absolute', left: 16, right: 16, bottom: 10, height: 8, borderRadius: 4, background: '#e7ebf0'}}><div style={{width: '55%', height: '100%', borderRadius: 4, background: RED}} /></div>}
      </div>
    </div>
  );
};

const Loai: React.FC<{a: number; ten: string; vd: string[]; co: boolean}> = ({a, ten, vd, co}) => (
  <Hien a={a} flex><div style={{...card, padding: '22px 28px', minHeight: 260, borderTop: `8px solid ${co ? TEAL : RED}`}}>
    <div style={{fontFamily: FONT, fontSize: 34, fontWeight: 800, color: co ? TEAL : RED}}>{ten}</div>
    {vd.map(v => <div key={v} style={{marginTop: 10, fontFamily: 'monospace', fontSize: 28, fontWeight: 700, color: U.ink}}>📄 {v}</div>)}
    <div style={{marginTop: 14, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: co ? TEAL : RED}}>{co ? '✓ Đưa lên mạng' : '✗ Không đưa lên'}</div>
  </div></Hien>
);

export type VideoProps = {mcDebug?: boolean};
export const Bai413Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 13 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Kiểm tra trên điện thoại, dọn dẹp trước ra mắt</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🧭 Đã có website bốn trang sửa xong</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'kiểm')} flex><The a={at(1, 'kiểm')} c={BLU} n="📱" t="Kiểm trên màn hình điện thoại" size={30} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'nén')} flex><The a={at(1, 'nén')} c={CAM} n="🗜️" t="Nén ảnh" size={30} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'tách')} flex><The a={at(1, 'tách')} c={TIM} n="🔒" t="Tách file nội bộ" size={30} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 35 phút</Vien>
          </Scene>

          {/* 2 khách dùng điện thoại */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Khách mở link trên Zalo, Facebook" lon="Khách xem bằng điện thoại" />
            <DienThoai a={at(2, 'nhưng')} x={300} y={200} />
            <DienThoai a={at(2, 'vỡ')} x={760} y={200} loi />
            <Cot x={1160} y={260} w={600} gap={16}>
              <Hien a={at(2, 'nhưng')}><The a={at(2, 'nhưng')} c={TEAL} n="✓" t="Gọn trên điện thoại" size={30} /></Hien>
              <Hien a={at(2, 'vỡ')}><The a={at(2, 'vỡ')} c={RED} n="✗" t="Vỡ trên điện thoại = trang hỏng" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 3 nhờ Claude */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1 · Browser chưa có nút giả lập điện thoại" lon="Cách 1: nhờ Claude kiểm" />
            <Lenh a={at(3, 'cách', 1)} y={200} lines={[
              <>Kiểm tra cả 4 trang ở <span style={{color: Y}}>chiều rộng 360px</span> (điện thoại phổ thông).</>,
              <span style={{opacity: V(f, at(3, 'tìm'))}}>Tìm và sửa: nội dung tràn ngang, chữ quá nhỏ,</span>,
              <span style={{opacity: V(f, at(3, 'tìm'))}}>nút khó bấm, menu không dùng được, ảnh bị méo.</span>,
              <span style={{opacity: V(f, at(3, 'tìm'))}}>Báo lại trang nào có lỗi gì và đã sửa thế nào.</span>,
            ]} />
          </Scene>

          {/* 4 tự xem */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1" lon="Cách 2: tự kéo hẹp mà xem" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(4, 'cách')}><The a={at(4, 'cách')} c={BLU} n="↔️" t="Kéo hẹp khung Browser hoặc cửa sổ hết cỡ, cuộn thử từng trang" size={30} /></Hien>
              <Hien a={at(4, 'sau')}><The a={at(4, 'sau')} c={TEAL} n="📱" t="Bài 15: mở trên điện thoại thật, phép thử cuối cùng" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(4, 'ba')} tu="360 điểm ảnh (360px)" nghia="Chiều rộng màn hình của điện thoại phổ thông" x={160} y={440} w={1600} />
          </Scene>

          {/* 5 ba thứ cần nhìn */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Trên điện thoại" lon="Ba thứ cần nhìn" />
            <DienThoai a={st(5) + 4} x={160} y={200} />
            <Cot x={560} y={220} w={1200} gap={16}>
              <Hien a={at(5, 'một')}><The a={at(5, 'một')} c={BLU} n="1" t="Không có thanh cuộn ngang" s="Trang chỉ cuộn lên xuống" size={32} ss={26} /></Hien>
              <Hien a={at(5, 'hai')}><The a={at(5, 'hai')} c={TEAL} n="2" t="Nút dùng được bằng ngón tay" s="Nút Zalo to, không sát nút khác" size={32} ss={26} /></Hien>
              <Hien a={at(5, 'ba', 1)}><The a={at(5, 'ba', 1)} c={TIM} n="3" t="Menu đọc được" s="Không vừa thì xuống dòng hoặc thu gọn" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 6 rà liên kết */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2" lon="Rà liên kết hỏng" />
            <Lenh a={at(6, 'nhờ')} y={200} lines={[
              'Rà tất cả liên kết và đường dẫn ảnh trong 4 trang.',
              <span style={{opacity: V(f, at(6, 'liệt'))}}>Liệt kê chỗ trỏ tới file không tồn tại, hoặc <span style={{color: Y}}>sai chữ hoa chữ thường</span></span>,
              <span style={{opacity: V(f, at(6, 'liệt'))}}>so với tên file thật. Sửa rồi báo lại.</span>,
            ]} />
            <TuMoi a={at(6, 'liên', 2)} tu="Liên kết" nghia="Chỗ bấm vào để sang trang khác hay mở một file" x={160} y={470} w={1600} />
          </Scene>

          {/* 7 chữ hoa thường */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Lỗi rất đáng chú ý" lon="Chữ hoa, chữ thường" />
            <Hang x={160} y={200} gap={20}>
              <Hien a={at(7, 'máy')} flex><The a={at(7, 'máy')} c={BLU} n="💻" t="Máy Windows" s="Anh.jpg = anh.jpg (một file)" size={32} ss={28} style={{minHeight: 150}} /></Hien>
              <Hien a={at(7, 'nhưng')} flex><The a={at(7, 'nhưng')} c={RED} n="🌐" t="Máy chủ trên mạng" s="Anh.jpg ≠ anh.jpg (hai file)" size={32} ss={28} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(7, 'website')} x={960} y={420} c={CAM} size={30}>Chạy tốt trên máy bạn, mất ảnh khi lên mạng</Vien>
            <TuMoi a={at(7, 'máy', 3)} tu="Máy chủ" nghia="Máy tính luôn bật để phục vụ website cho mọi người" x={160} y={500} w={1600} />
          </Scene>

          {/* 8 dung lượng */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3" lon="Giảm dung lượng ảnh" />
            <Hang x={160} y={200} gap={20}>
              <Hien a={at(8, 'ảnh', 1)} flex><The a={at(8, 'ảnh', 1)} c={RED} n="🐢" t="Ảnh điện thoại: vài MB" s="Mạng di động mở rất chậm" size={32} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(8, 'mục')} flex><The a={at(8, 'mục')} c={TEAL} n="🎯" t="Mục tiêu: dưới ~300 KB" s="Rộng tối đa ~1600 điểm ảnh" size={32} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(8, 'xem')} x={960} y={420} c={BLU} size={28}>Xem dung lượng: File Explorer → thư mục anh → chế độ Details</Vien>
            <TuMoi a={at(8, 'dung', 1)} tu="Dung lượng: MB, KB" nghia="Độ nặng của file; 1 MB = 1000 KB, càng nặng tải càng lâu" x={160} y={500} w={1600} />
          </Scene>

          {/* 9 nén ảnh */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Không cần cài gì" lon="Nén ảnh trên web" />
            <Hang x={160} y={200} gap={14}>
              {([['1', 'Vào squoosh.app, kéo ảnh vào', at(9, 'kéo')], ['2', 'Chọn WebP hoặc JPEG, tải về', at(9, 'kéo') + 25], ['3', 'Thay vào thư mục anh', at(9, 'kéo') + 50]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(9, 'giữ')} x={960} y={400} c={TIM} size={28}>Giữ bản gốc trong thư mục anh-goc</Vien>
            <TuMoi a={at(9, 'webp', 1)} tu="WebP" nghia="Định dạng ảnh nhẹ, hợp cho website" x={160} y={480} w={1600} />
          </Scene>

          {/* 10 hai loại file */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 4 · đừng bỏ qua" lon="Hai loại file trong tiem-hoa" />
            <Hang x={160} y={200} gap={20}>
              <Loai a={at(10, 'phần', 1)} ten="Phần khách xem" vd={['index.html …', 'style.css', 'anh/ (đã nén)']} co />
              <Loai a={at(10, 'phần', 2)} ten="Phần nội bộ" vd={['MO-TA.md', 'CLAUDE.md', 'anh-goc/']} co={false} />
            </Hang>
          </Scene>

          {/* 11 vì sao public */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Nếu đưa cả thư mục lên" lon="Ai cũng đọc được ghi chú nội bộ" />
            <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', opacity: V(f, at(11, 'nếu'))}}>
              <span style={{padding: '14px 32px', borderRadius: 12, background: '#fff', border: `3px solid ${RED}`, fontFamily: 'monospace', fontSize: 40, fontWeight: 800, color: RED}}>ten-mien.vn/MO-TA.md 👀</span>
            </div>
            <Vien at={at(11, 'vì')} x={960} y={360} c={TEAL} size={32}>Chuyển phần công khai vào thư mục con public</Vien>
            <TuMoi a={at(11, 'thư', 2)} tu="Thư mục public" nghia="Phần duy nhất sẽ đưa lên mạng; file nội bộ để ở ngoài" x={160} y={450} w={1600} />
          </Scene>

          {/* 12 prompt public */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 4 · chế độ Manual" lon="Tách thư mục public" />
            <Lenh a={at(12, 'nhờ')} y={200} lines={[
              <>Tạo thư mục <span style={{color: Y}}>public</span>. Chuyển vào đó: 4 file .html, style.css và thư mục anh.</>,
              <span style={{opacity: V(f, at(12, 'giữ'))}}>Giữ MO-TA.md, CLAUDE.md, anh-goc ở ngoài.</span>,
              <span style={{opacity: V(f, at(12, 'cập'))}}>Cập nhật đường dẫn nếu cần để website vẫn chạy đúng.</span>,
              <span style={{opacity: V(f, at(12, 'thêm'))}}>Thêm vào CLAUDE.md: "Toàn bộ file công khai nằm trong public/".</span>,
            ]} />
          </Scene>

          {/* 13 kiểm public */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Mở public/index.html trong Browser" lon="Bấm thử lại 4 trang" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 760, opacity: V(f, at(13, 'kết'))}}>
              <div style={{...card, padding: '22px 28px', fontFamily: 'monospace', fontSize: 27, lineHeight: 1.6, color: U.ink}}>
                <div>📁 tiem-hoa</div>
                <div style={{paddingLeft: 36, color: TEAL, fontWeight: 800}}>📁 public</div>
                <div style={{paddingLeft: 72, color: TEAL}}>📄 4 file .html · style.css</div>
                <div style={{paddingLeft: 72, color: TEAL}}>📁 anh</div>
                <div style={{paddingLeft: 36, color: RED}}>📄 MO-TA.md · CLAUDE.md</div>
                <div style={{paddingLeft: 36, color: RED}}>📁 anh-goc</div>
              </div>
            </div>
            <Cot x={980} y={200} w={780} gap={14}>
              <Hien a={at(13, 'kết')}><The a={at(13, 'kết')} c={TEAL} n="✓" t="Cả 4 trang vẫn chạy, ảnh vẫn hiện" size={30} /></Hien>
              <Hien a={at(13, 'ảnh', 1)}><The a={at(13, 'ảnh', 1)} c={CAM} n="🖼️" t="Ảnh mất: “Sau khi chuyển vào public, ảnh không hiện. Kiểm lại đường dẫn ảnh.”" size={28} /></Hien>
            </Cot>
          </Scene>

          {/* 14 rà cuối */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 5 · chỉ báo cáo, chưa sửa gì" lon="Rà thư mục public lần cuối" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(14, 'còn')}><The a={at(14, 'còn')} c={CAM} n="1" t="Còn [CẦN BỔ SUNG] hoặc nội dung mẫu không?" size={30} /></Hien>
              <Hien a={at(14, 'file')}><The a={at(14, 'file')} c={BLU} n="2" t="File nào không được trang nào dùng tới?" size={30} /></Hien>
              <Hien a={at(14, 'mỗi')}><The a={at(14, 'mỗi')} c={TIM} n="3" t="Mỗi trang đã có tiêu đề riêng chưa?" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 15 điền thông tin */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Gom vào một lần gửi" lon="Điền nốt thông tin thật" />
            <Lenh a={at(15, 'địa')} y={200} lines={[
              'Thay các chỗ [CẦN BỔ SUNG] trong thư mục public bằng:',
              'Địa chỉ: [địa chỉ thật] · Tên các mẫu: [...] · Giới thiệu: [vài câu]',
              <span style={{color: f >= at(15, 'thêm') ? Y : '#e6f1f5'}}>Thông tin nào tôi chưa ghi thì bỏ hẳn dòng đó, đừng tự nghĩ ra.</span>,
              <span style={{opacity: V(f, at(15, 'link'))}}>Link Zalo cứ giữ nguyên, tôi sẽ nối ở bước sau.</span>,
            ]} />
          </Scene>

          {/* 16 tám ô */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 120, top: 60, opacity: V(f, st(16) + 4)}}><Nho size={28} c={TEAL}>Tự kiểm bằng mắt sau khi Claude rà</Nho><H1 size={48}>Danh sách 8 ô trước ra mắt</H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoFlow: 'column', gridTemplateRows: 'repeat(4, auto)', gap: 12}}>
              {([['Tên, số điện thoại, địa chỉ đúng từng ký tự', at(16, 'tên')], ['Giá, thông tin sản phẩm đúng thực tế', at(16, 'giá')], ['Không còn [CẦN BỔ SUNG]', at(16, 'không')], ['Không còn lời khen, số liệu không thật', at(16, 'không', 1)], ['Menu và liên kết bấm được', at(16, 'menu')], ['Xem được trên điện thoại', at(16, 'xem')], ['Ảnh đã nén, có quyền sử dụng', at(16, 'ảnh')], ['File nội bộ nằm ngoài public', at(16, 'file')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 18, padding: '18px 24px', minHeight: 70}}>
                  <span style={{width: 40, height: 40, borderRadius: 8, border: `3px solid ${TEAL}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: TEAL}}>{f >= a + 15 ? '✓' : ''}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: U.ink}}>{t}</span>
                </div></Hien>
              ))}
            </div>
          </Scene>

          {/* 17–18 hiểu lầm */}
          <Scene from={st(17)} to={en(18)}>
            <Giua a={st(17) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(17, 'đẹp')}><The a={at(17, 'đẹp')} c={RED} n="✗" t="“Đẹp trên máy tính thì trên điện thoại cũng ổn”" s={f >= at(17, 'sai') ? 'Hai bố cục rất khác nhau, phải kiểm riêng' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(17, 'ảnh')}><The a={at(17, 'ảnh')} c={RED} n="✗" t="“Ảnh càng nặng càng đẹp”" s={f >= at(17, 'sai', 1) ? 'Nén đúng cách: mắt gần như không thấy khác, trang nhanh hơn rõ rệt' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(18, 'thư')}><The a={at(18, 'thư')} c={RED} n="✗" t="“Thư mục nào đưa lên cũng được”" s={f >= at(18, 'sai') ? 'Mọi thứ trong phần đưa lên đều có thể bị người khác mở' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 19 mẹo */}
          <Scene from={st(19)} to={en(19)}>
            <Giua a={st(19) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['📱', 'Kiểm trên điện thoại thật', 'Thu hẹp cửa sổ không bắt hết lỗi', BLU, at(19, 'kiểm')], ['🔒', 'Tách public trước lần đầu', 'Đưa nhầm một lần là đã công khai', TIM, at(19, 'tách')], ['☑️', 'Giữ danh sách 8 ô', 'Dùng cho mọi website sau', TEAL, at(19, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(19) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 20 đến lượt bạn */}
          <Scene from={st(20)} to={en(20)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Kiểm 4 trang', 'Ở chiều rộng điện thoại', at(20, 'một')], ['Nén ảnh', 'Dưới 300 KB, giữ bản gốc', at(20, 'hai')], ['Tách public', 'Đánh dấu đủ 8 ô', at(20, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(20, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: lưu website bằng GitHub Desktop</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(20, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Zalo, Facebook, Windows, Squoosh, GitHub là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
