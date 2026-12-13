// Video Làm website trên Desktop 3 (08/12/2026): "Cài ứng dụng Claude và mở tab Code", theo KICH-BAN-BAI-403.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Ảnh trang tải từ bài học.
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
import voJ from '../vo403.json';
import tlJ from '../timeline403.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Mục tiêu', 1, 2], ['Gói', 3, 3], ['Tải', 4, 5], ['Cài, đăng nhập', 6, 7], ['Tab Code', 8, 9], ['Sự cố', 10, 11], ['Tự làm', 12, 14]] as const;
const ANH = 'bai403/01-trang-tai-ung-dung.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai403Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 3 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Cài ứng dụng Claude và mở tab Code</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>💻 Đã biết Claude Code trên Desktop là gì</Dau></div>
            <Hang y={390} gap={30}>
              <div style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${TEAL}`, opacity: V(f, at(1, 'sau')), transform: `translateY(${(1 - V(f, at(1, 'sau'))) * 24}px)`}}><Nho size={36} c={U.ink}>Cài ứng dụng Claude, mở được tab Code</Nho></div>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 20 phút</Vien>
          </Scene>

          {/* 2 một mục tiêu */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Bài này chỉ có" lon="Một mục tiêu" />
            <div style={{position: 'absolute', left: 160, top: 220, width: 1600}}><Hien a={at(2, 'nhìn')}><The a={at(2, 'nhìn')} c={TEAL} n="🎯" t="Nhìn thấy ô nhập của tab Code trên máy bạn" size={36} /></Hien></div>
            <Cot x={160} y={360} w={1600} gap={14}>
              <Hien a={at(2, 'đừng')}><The a={at(2, 'đừng')} c={CAM} n="✋" t="Chưa để ý tính năng khác" size={30} /></Hien>
              <Hien a={at(2, 'bạn', 1)}><The a={at(2, 'bạn', 1)} c={BLU} n="✓" t="Không cài công cụ lập trình: Claude Code có sẵn bên trong" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 3 kiểm gói */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1" lon="Kiểm tra gói Claude" />
            <Hang x={120} y={200} gap={14}>
              {(['Pro', 'Max', 'Ultra', 'Team', 'Enterprise'] as const).map((t, i) => (
                <Hien key={t} a={at(3, 'tab') + i * 8} flex><The a={at(3, 'tab') + i * 8} c={TEAL} n="✓" t={t} size={32} /></Hien>
              ))}
              <Hien a={at(3, 'free')} flex><The a={at(3, 'free')} c={RED} n="✗" t="Free" size={32} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 120, top: 360, width: 1680}}><Hien a={at(3, 'mở')}><Phim a={at(3, 'mở')} k="claude.ai" t="đăng nhập → tên tài khoản góc dưới trái → xem dòng tên gói" c={BLU} size={32} /></Hien></div>
          </Scene>

          {/* 4–5 trang tải */}
          <Scene from={st(4)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(4) + 4)}}><Nho size={30} c={TEAL}>Bước 2 · chỉ tải ở trang này</Nho><H1 size={52}>claude.com/download</H1></div>
            <Anh src={ANH} a={st(4) + 6} x={120} y={200} w={1000} h={625} iw={1000}>
              <Hl a={at(4, 'windows')} b={at(4, 'windows', 2)} x={272} w={190} y={256} h={44} c={TEAL} />
              <Hl a={at(4, 'windows', 2)} b={at(4, 'muốn')} x={456} w={162} y={256} h={44} c={BLU} />
              <Hl a={at(4, 'muốn')} b={st(5)} x={613} w={116} y={256} h={44} c={TIM} />
              <Hl a={at(5, 'máy')} b={at(5, 'chỉ')} x={543} w={88} y={522} h={44} c={CAM} />
            </Anh>
            <Cot x={1170} y={200} w={630} gap={12}>
              {([['1', 'Windows thông thường', 'Download for Windows', TEAL, at(4, 'windows')], ['2', 'Windows chip ARM', 'Windows (arm64)', BLU, at(4, 'windows', 2)], ['3', 'Cài, cập nhật qua cửa hàng', 'Microsoft Store', TIM, at(4, 'muốn')], ['4', 'macOS (Intel và Apple)', 'Thẻ Desktop → Download', CAM, at(5, 'máy')]] as const).map(([n, t, s2, c, a]) => (
                <Hien key={n} a={a}><The a={a} c={c} n={n} t={t} s={s2} size={28} ss={24} /></Hien>
              ))}
            </Cot>
            <TuMoi a={at(5, 'chip', 1)} tu="Chip ARM" nghia="Loại chip tiết kiệm điện ở một số máy Windows mỏng nhẹ" x={1170} y={690} w={630} />
          </Scene>

          {/* 6 cài */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 3" lon="Cài ứng dụng" />
            {([['💻', 'Windows', 'Mở file trong Downloads, chờ cài xong, mở Claude từ menu Start', BLU, at(6, 'windows')], ['🍎', 'macOS', 'Mở file, kéo biểu tượng Claude vào Applications, mở từ đó', TIM, at(6, 'mac')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={400} from={st(6) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={84} />
            ))}
          </Scene>

          {/* 7 đăng nhập */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 3" lon="Đăng nhập đúng tài khoản" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(7, 'đăng')}><The a={at(7, 'đăng')} c={BLU} n="🔐" t="Tài khoản có gói trả phí, cách đăng nhập như claude.ai (Google hoặc email)" size={30} /></Hien>
              <Hien a={at(7, 'chọn')}><The a={at(7, 'chọn')} c={TIM} n="📧" t="Email: mở hộp thư, lấy mã hoặc bấm link Claude vừa gửi" size={30} /></Hien>
            </Cot>
            <Vien at={at(7, 'kết')} x={960} y={480} c={TEAL} size={32}>✓ Ứng dụng mở, thanh bên trái có tên tài khoản của bạn</Vien>
          </Scene>

          {/* 8 mở tab Code */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 4" lon="Mở tab Code" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(8, 'nhìn')}><The a={at(8, 'nhìn')} c={TEAL} n="👆" t="Đầu thanh bên trái → bấm Code" size={34} /></Hien>
              <Hien a={at(8, 'nếu')}><The a={at(8, 'nếu')} c={BLU} n="🖱️" t="Chỉ thấy biểu tượng: rê chuột lên để xem tên" size={34} /></Hien>
            </Cot>
          </Scene>

          {/* 9 bốn ô */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Kết quả đúng" lon="Ô nhập và hàng bốn ô" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 1600, opacity: V(f, at(9, 'kết'))}}>
              <div style={{...card, padding: '28px 34px', fontFamily: FONT, fontSize: 32, color: '#8a94a6'}}>Ô nhập yêu cầu…</div>
            </div>
            <Hang x={160} y={330} gap={14}>
              {([['Môi trường', at(9, 'môi')], ['Thư mục', at(9, 'thư')], ['Chế độ cho phép', at(9, 'chế')], ['Model', at(9, 'model')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={30} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(9, 'model', 1)} tu="Model" nghia="Phiên bản bộ não Claude bạn chọn để làm việc" x={160} y={480} w={1600} />
          </Scene>

          {/* 10–11 sự cố */}
          <Scene from={st(10)} to={en(11)}>
            <Tieu a={st(10) + 4} nho="Bạn thấy → cách xử lý" lon="Gặp sự cố" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['Lời mời nâng cấp', 'Chưa có gói hoặc đăng nhập nhầm: kiểm tra lại tài khoản', at(10, 'thấy')], ['Yêu cầu đăng nhập trên web', 'Đăng nhập xong rồi khởi động lại ứng dụng', at(10, 'thấy', 1)], ['Lỗi 403', 'Đăng xuất, đăng nhập lại, khởi động lại', at(11, 'thấy')], ['Môi trường nằm phía trên ô nhập', 'Bản cũ: Help → Check for Updates… (Mac: Claude → …)', at(11, 'thông')]] as const).map(([p, q, a], i) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 26px', borderLeft: `8px solid ${ACC[i]}`}}>
                  <span style={{width: 520, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: ACC[i]}}>{p}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: U.ink}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
            <TuMoi a={at(11, 'lỗi', 1)} tu="Lỗi 403" nghia="Máy chủ từ chối cho vào" x={160} y={620} w={1600} />
          </Scene>

          {/* 12 hiểu lầm */}
          <Scene from={st(12)} to={en(12)}>
            <Giua a={st(12) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(12, 'phải')}><The a={at(12, 'phải')} c={RED} n="✗" t="“Phải cài thêm phần mềm lập trình”" s={f >= at(12, 'sai') ? 'Tab Code có sẵn Claude Code · bài nào cần thêm sẽ nói rõ' : ''} size={34} ss={28} /></Hien>
              <Hien a={at(12, 'tab', 1)}><The a={at(12, 'tab', 1)} c={RED} n="✗" t="“Tab Code dùng tài khoản riêng”" s={f >= at(12, 'sai', 1) ? 'Cùng tài khoản, cùng hạn mức với Claude trên web' : ''} size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 13 mẹo */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🔄', 'Cập nhật trước mỗi buổi', 'Bố cục mới thường sửa luôn lỗi', TEAL, at(13, 'cập')], ['👤', 'Kiểm đúng tài khoản', 'Nhầm tài khoản Free hay gặp nhất', BLU, at(13, 'kiểm')], ['📌', 'Ghim lên thanh tác vụ', 'Mở nhanh là mở thường xuyên', TIM, at(13, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(13) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 14 đến lượt bạn */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Kiểm gói Claude', 'Pro trở lên', at(14, 'một')], ['Tải, cài, đăng nhập', 'Đúng trang, đúng tài khoản', at(14, 'hai')], ['Mở tab Code', 'Thấy hàng bốn ô dưới ô nhập', at(14, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(14, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: thư mục và file cho người mới</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(14, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là sản phẩm của Anthropic. Windows, Microsoft Store là thương hiệu của Microsoft; macOS của Apple. Giao diện tháng 11/2026.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
