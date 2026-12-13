// Video Làm website trên Desktop 4 (08/12/2026): "Thư mục và file cho người mới", theo KICH-BAN-BAI-404.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Ảnh File Explorer từ bài học.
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
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo404.json';
import tlJ from '../timeline404.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Thư mục', 1, 6], ['Đuôi file', 7, 8], ['Loại file', 9, 11], ['Tự làm', 12, 15]] as const;
const ANH = 'bai404/01-bat-duoi-file.webp';

const Loai: React.FC<{a: number; duoi: string; vai: string; vd: string; e: string; c: string}> = ({a, duoi, vai, vd, e, c}) => (
  <Hien a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 28, padding: '22px 30px', borderLeft: `10px solid ${c}`}}>
    <span style={{width: 330, fontFamily: 'monospace', fontSize: 40, fontWeight: 800, color: c}}>{duoi}</span>
    <span style={{flex: 1, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: U.ink}}>{vai}</span>
    <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, color: '#5b6475'}}>{e} {vd}</span>
  </div></Hien>
);

export type VideoProps = {mcDebug?: boolean};
export const Bai404Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 4 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Thư mục và file cho người mới</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>💻 Đã cài ứng dụng, mở được tab Code</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'tạo')} flex><The a={at(1, 'tạo')} c={TEAL} n="📁" t="Tạo thư mục riêng cho website" size={34} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'nhận')} flex><The a={at(1, 'nhận')} c={TIM} n="📄" t="Nhận ra các loại file" size={34} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 15 phút</Vien>
          </Scene>

          {/* 2 vì sao */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Sự cố hay gặp nhất của người mới" lon="Mở nhầm thư mục" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(2, 'claude')}><The a={at(2, 'claude')} c={BLU} n="📍" t="Claude Code chỉ làm việc trong thư mục bạn chỉ định" size={32} /></Hien>
              <Hien a={at(2, 'nên')}><The a={at(2, 'nên')} c={TEAL} n="🛡️" t="Đúng thư mục: Claude không đụng tài liệu khác của bạn" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 3 ngăn tủ */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Khái niệm" lon="Thư mục giống một ngăn tủ" />
            <Hang x={160} y={220} gap={20}>
              {([['🗄️', 'Ngăn: tiem-hoa', 'Mọi thứ của website này', TEAL, at(3, 'mỗi')], ['🗄️', 'Ngăn: website khác', 'Để riêng', '#8a94a6', at(3, 'mỗi') + 20]] as const).map(([e, t, s2, c, a]) => (
                <Hien key={t} a={a} flex><The a={a} c={c} n={e} t={t} s={s2} size={34} ss={26} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(3, 'khi')} x={960} y={470} c={TEAL} size={32}>Mở thư mục trong tab Code: Claude làm việc trong đúng ngăn đó</Vien>
          </Scene>

          {/* 4 Windows */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1 · Windows" lon="Tạo thư mục dự án" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['File Explorer (Windows + E)', at(4, 'mở')], ['Documents ở cột trái', at(4, 'bấm')], ['Chuột phải chỗ trống → New → Folder', at(4, 'bấm', 1)], ['Đặt tên tiem-hoa, nhấn Enter', at(4, 'đặt')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={32} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 5 Mac, kết quả */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · macOS" lon="Finder → Documents → New Folder" />
            <div style={{position: 'absolute', left: 160, top: 210, width: 1600}}><Hien a={at(5, 'mở')}><Phim a={at(5, 'mở')} k="tiem-hoa" t="chuột phải chỗ trống → New Folder → đặt tên" c={TIM} size={34} /></Hien></div>
            <Vien at={at(5, 'kết')} x={960} y={370} c={TEAL} size={32}>✓ Trong Documents có thư mục tiem-hoa, đang trống</Vien>
            <TuMoi a={at(5, 'file')} tu="File Explorer, Finder" nghia="Ứng dụng xem thư mục trên Windows và Mac" x={160} y={470} w={1600} />
          </Scene>

          {/* 6 nguyên tắc vàng */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Nguyên tắc vàng" lon="Đặt tên và chọn thư mục" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(6, 'tên')}><The a={at(6, 'tên')} c={TEAL} n="✓" t="Không dấu, chữ thường, gạch ngang thay dấu cách" s="tiem-hoa ✓   Tiệm Hoa ✗" size={32} ss={28} /></Hien>
              <Hien a={at(6, 'mỗi')}><The a={at(6, 'mỗi')} c={BLU} n="✓" t="Mỗi website một thư mục" size={32} /></Hien>
              <Hien a={at(6, 'không', 1)}><The a={at(6, 'không', 1)} c={RED} n="✗" t="Không bao giờ chọn cả Documents hay Desktop" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 7 đuôi file */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2" lon="Bật hiện đuôi file" />
            <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', opacity: V(f, at(7, 'đuôi', 1))}}>
              <span style={{fontFamily: 'monospace', fontSize: 110, fontWeight: 800, color: U.ink}}>index</span>
              <span style={{fontFamily: 'monospace', fontSize: 110, fontWeight: 800, color: CAM, opacity: V(f, at(7, 'đuôi', 1) + 24)}}>.html</span>
            </div>
            <Vien at={at(7, 'đuôi', 1) + 24} x={1180} y={400} c={CAM} size={30}>Đuôi file: phần sau dấu chấm, cho biết loại file</Vien>
            <Vien at={at(7, 'windows')} x={960} y={520} c={RED} size={30}>Windows thường giấu phần này, dễ nhầm</Vien>
          </Scene>

          {/* 8 bật đuôi */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(8) + 4)}}><Nho size={30} c={TEAL}>Bước 2 · Windows 10</Nho><H1 size={52}>View → File name extensions</H1></div>
            <Anh src={ANH} a={st(8) + 6} x={120} y={200} w={1680} h={340} iw={1680}>
              <Hl a={at(8, 'view')} b={at(8, 'đánh')} x={207} w={82} y={25} h={36} c={TEAL} />
              <Hl a={at(8, 'đánh')} x={880} w={182} y={86} h={36} c={CAM} />
            </Anh>
            <Hang x={120} y={580} gap={16}>
              <Hien a={at(8, 'windows', 1)} flex><The a={at(8, 'windows', 1)} c={BLU} n="💻" t="Windows 11" s="View → Show → File name extensions" size={28} ss={24} /></Hien>
              <Hien a={at(8, 'mac')} flex><The a={at(8, 'mac')} c={TIM} n="🍎" t="macOS" s="Finder → Settings → Advanced → Show all filename extensions" size={28} ss={24} /></Hien>
            </Hang>
            <Vien at={at(8, 'sau')} x={960} y={790} c={CAM} size={28}>index → index.html</Vien>
          </Scene>

          {/* 9–10 loại file */}
          <Scene from={st(9)} to={en(10)}>
            <Tieu a={st(9) + 4} nho="Bước 3 · chỉ cần nhận ra" lon="Các loại file" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Loai a={at(9, 'chấm')} duoi=".html" vai="Nội dung, bố cục trang" vd="Khung nhà, đồ đạc" e="🏠" c={TEAL} />
              <Loai a={at(9, 'chấm', 1)} duoi=".css" vai="Màu, phông chữ, khoảng cách" vd="Sơn tường, rèm cửa" e="🎨" c={BLU} />
              <Loai a={at(10, 'chấm')} duoi=".js" vai="Hành động khi bấm" vd="Công tắc đèn" e="💡" c={TIM} />
              <Loai a={at(10, 'chấm', 1)} duoi=".jpg .png .webp" vai="Hình ảnh" vd="Tranh treo tường" e="🖼️" c={CAM} />
            </Cot>
          </Scene>

          {/* 11 index.html */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="File đặc biệt" lon="index.html" />
            <div style={{position: 'absolute', left: 160, top: 220, width: 1600}}><Hien a={at(11, 'đó')}><The a={at(11, 'đó')} c={TEAL} n="🚪" t="Trang mở đầu tiên khi ai đó vào website của bạn" size={36} /></Hien></div>
          </Scene>

          {/* 12–13 hiểu lầm */}
          <Scene from={st(12)} to={en(13)}>
            <Giua a={st(12) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(12, 'mở')}><The a={at(12, 'mở')} c={RED} n="✗" t="“Mở file .html là đang sửa website”" s={f >= at(12, 'sai') ? 'Bấm đúp chỉ để xem · muốn sửa thì giao việc cho Claude' : ''} size={34} ss={28} /></Hien>
              <Hien a={at(13, 'thấy')}><The a={at(13, 'thấy')} c={RED} n="✗" t="“Thấy trên trình duyệt là đã lên mạng”" s={f >= at(13, 'sai') ? 'file:/// nghĩa là vẫn nằm trên máy · phần 3 mới lên mạng' : ''} size={34} ss={28} /></Hien>
            </Cot>
            <TuMoi a={at(13, 'đường', 1)} tu="Đường dẫn" nghia="Dòng địa chỉ trên cùng trình duyệt" x={260} y={520} w={1400} />
          </Scene>

          {/* 14 mẹo */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🔗', 'Tên thư mục là địa chỉ web sau này', 'Không dấu, không khoảng trắng từ đầu', TEAL, at(14, 'tên')], ['📁', 'Một dự án một thư mục', 'Không mở thư mục cha chứa nhiều dự án', BLU, at(14, 'một')], ['🖼️', 'Ảnh gốc để chỗ khác', 'Thư mục dự án chỉ chứa ảnh đã chọn', TIM, at(14, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(14) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 15 đến lượt bạn */}
          <Scene from={st(15)} to={en(15)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tạo thư mục', 'tiem-hoa hoặc tên website của bạn', at(15, 'một')], ['Bật hiện đuôi file', 'Thấy index.html', at(15, 'hai')], ['Nói vai trò', '.html · .css · .js', at(15, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(15, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: phiên làm việc đầu tiên</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(15, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là sản phẩm của Anthropic. Windows là thương hiệu của Microsoft; macOS, Finder của Apple.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
