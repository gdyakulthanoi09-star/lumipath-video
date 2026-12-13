// Video Làm website trên Desktop 7 (08/12/2026): "Bốn chế độ cho phép", theo KICH-BAN-BAI-407.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Dựng bằng thẻ (ảnh có sẵn là menu Cowork, không dùng).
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
import voJ from '../vo407.json';
import tlJ from '../timeline407.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Bốn chế độ', 1, 5], ['Thử ba chế độ', 6, 8], ['Từ chối, dừng', 9, 11], ['Tự làm', 12, 14]] as const;

// Ô chế độ mô phỏng: chữ chế độ đang chọn
const OCheDo: React.FC<{a: number; ten: string; c: string; y?: number}> = ({a, ten, c, y = 200}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 160, top: y, width: 1600, opacity: V(f, a)}}>
    <div style={{...card, padding: '20px 28px', fontFamily: FONT, fontSize: 28, color: '#8a94a6'}}>Ô nhập yêu cầu…</div>
    <div style={{display: 'flex', gap: 14, marginTop: 12}}>
      {['Local', 'tiem-hoa'].map((t) => <div key={t} style={{...card, padding: '12px 22px', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: '#7a8596'}}>{t}</div>)}
      <div style={{...card, padding: '12px 22px', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: '#fff', background: c}}>{ten}</div>
    </div>
  </div>;
};

export type VideoProps = {mcDebug?: boolean};
export const Bai407Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 7 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Bốn chế độ cho phép</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🗺️ Đã đọc được màn hình làm việc</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'thử')} flex><The a={at(1, 'thử')} c={TEAL} n="🎚️" t="Thử ba chế độ cho phép trên website của bạn" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'biết')} flex><The a={at(1, 'biết')} c={RED} n="⏹️" t="Biết cách dừng Claude" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 20 phút</Vien>
          </Scene>

          {/* 2 cần gạt */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Khái niệm" lon="Chế độ cho phép: cái cần gạt" />
            <div style={{position: 'absolute', left: 200, top: 300, width: 1520, height: 16, borderRadius: 8, background: `linear-gradient(90deg, ${TEAL}, ${CAM})`, opacity: V(f, at(2, 'khái'))}} />
            <div style={{position: 'absolute', left: 1520 * (0.2 + 0.5 * V(f, at(2, 'khái') + 20, 50)) + 170, top: 278, width: 60, height: 60, borderRadius: 30, background: '#fff', border: `6px solid ${U.ink}`, opacity: V(f, at(2, 'khái'))}} />
            <div style={{position: 'absolute', left: 160, top: 380, width: 600, opacity: V(f, at(2, 'hỏi'))}}><The a={at(2, 'hỏi')} c={TEAL} n="🐢" t="Hỏi trước mọi việc" s="An toàn nhưng chậm" size={32} ss={26} /></div>
            <div style={{position: 'absolute', left: 1160, top: 380, width: 600, opacity: V(f, at(2, 'cho'))}}><The a={at(2, 'cho')} c={CAM} n="🐇" t="Cho tự làm hết" s="Nhanh nhưng dễ đi xa ý bạn" size={32} ss={26} /></div>
            <Vien at={at(2, 'bạn', 1)} x={960} y={600} c={BLU} size={30}>Đổi bất cứ lúc nào ở ô chế độ dưới ô nhập</Vien>
          </Scene>

          {/* 3–4 bốn chế độ */}
          <Scene from={st(3)} to={en(4)}>
            <Tieu a={st(3) + 4} nho="Dùng trong khóa này" lon="Bốn chế độ" />
            {([['✋', 'Manual', 'Hỏi trước khi sửa file, chạy lệnh · mới làm quen, việc quan trọng', TEAL, at(3, 'chế')], ['⚡', 'Accept edits', 'Tự sửa file, lệnh khác vẫn hỏi · đã thống nhất việc', BLU, at(3, 'chế', 1)], ['🗺️', 'Plan', 'Chỉ tìm hiểu, đề xuất kế hoạch, chưa sửa · việc lớn', TIM, at(4, 'chế')], ['🤖', 'Auto', 'Làm liên tục, bộ kiểm tra chạy nền xét hành động · đã quen', CAM, at(4, 'chế', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <div key={t} style={{position: 'absolute', left: 160 + (i % 2) * 810, top: 200 + Math.floor(i / 2) * 230, width: 790}}><Hien a={a}><The a={a} c={c} n={e} t={t} s={s2} size={36} ss={26} style={{minHeight: 190}} /></Hien></div>
            ))}
            <Vien at={at(4, 'auto', 1)} x={1370} y={700} c={CAM} size={26}>Auto chỉ hiện khi tài khoản và model hỗ trợ</Vien>
          </Scene>

          {/* 5 tên cũ, Bypass */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Lưu ý" lon="Tên cũ và Bypass permissions" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(5, 'bản')}><The a={at(5, 'bản')} c={BLU} n="🕰️" t="Bản cũ: Ask permissions · Auto accept edits · Plan mode" size={30} /></Hien>
              <Hien a={at(5, 'ô')}><The a={at(5, 'ô')} c={RED} n="⛔" t="Bypass permissions: bỏ qua gần như mọi bước hỏi" s={f >= at(5, 'tài') ? 'Tài liệu chính thức: chỉ dùng trong môi trường cách ly · người mới không cần' : ''} size={30} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(5, 'môi', 1)} tu="Môi trường cách ly" nghia="Máy tách riêng, hỏng cũng không ảnh hưởng máy thật" x={160} y={480} w={1600} />
          </Scene>

          {/* 6 Plan */}
          <Scene from={st(6)} to={en(6)}>
            <OCheDo a={st(6) + 4} ten="Plan" c={TIM} y={80} />
            <div style={{position: 'absolute', left: 160, top: 260, width: 1600, opacity: V(f, at(6, 'chọn'))}}>
              <div style={{...card, padding: '22px 30px', background: '#0f2430', fontFamily: 'monospace', fontSize: 28, lineHeight: 1.5, color: '#e6f1f5'}}>
                <div>Tôi muốn thêm phần "Giờ mở cửa" vào cuối trang index.html.</div>
                <div>Hãy cho biết bạn định thêm gì và đặt ở đâu. Chưa sửa file.</div>
              </div>
            </div>
            <Hang x={160} y={430} gap={16}>
              <Hien a={at(6, 'claude')} flex><The a={at(6, 'claude')} c={TIM} n="🗺️" t="Claude trả lời bằng kế hoạch" s="Changes trống: chưa file nào bị sửa" size={30} ss={24} /></Hien>
              <Hien a={at(6, 'muốn', 1)} flex><The a={at(6, 'muốn', 1)} c={BLU} n="💬" t="Muốn đổi thì trả lời ngay" s="“Ghi 8h–20h, mở cả tuần”" size={30} ss={24} /></Hien>
            </Hang>
          </Scene>

          {/* 7 Manual */}
          <Scene from={st(7)} to={en(7)}>
            <OCheDo a={st(7) + 4} ten="Manual" c={TEAL} y={80} />
            <Cot x={160} y={260} w={1600} gap={14}>
              <Hien a={at(7, 'chọn')}><The a={at(7, 'chọn')} c={TEAL} n="💬" t="“Làm theo kế hoạch trên”" size={32} /></Hien>
              <Hien a={at(7, 'claude')}><The a={at(7, 'claude')} c={BLU} n="📄" t="Khung xin phép: đọc tên file index.html → Đồng ý" size={32} /></Hien>
            </Cot>
            <Vien at={at(7, 'kết')} x={960} y={520} c={TEAL} size={32}>✓ Trang có phần Giờ mở cửa</Vien>
          </Scene>

          {/* 8 Accept edits */}
          <Scene from={st(8)} to={en(8)}>
            <OCheDo a={st(8) + 4} ten="Accept edits" c={BLU} y={80} />
            <Cot x={160} y={260} w={1600} gap={14}>
              <Hien a={at(8, 'chọn')}><The a={at(8, 'chọn')} c={BLU} n="💬" t="“Thêm số điện thoại vào phần Giờ mở cửa”" size={32} /></Hien>
              <Hien a={at(8, 'lần')}><The a={at(8, 'lần')} c={CAM} n="⚡" t="Không có khung xin phép: file được sửa luôn" size={32} /></Hien>
              <Hien a={at(8, 'mở')}><The a={at(8, 'mở')} c={TEAL} n="🔍" t="Mở Changes xem lại Claude đã đổi gì" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 9 từ chối */}
          <Scene from={st(9)} to={en(9)}>
            <OCheDo a={st(9) + 4} ten="Manual" c={TEAL} y={80} />
            <Cot x={160} y={260} w={1600} gap={14}>
              <Hien a={at(9, 'bấm')}><The a={at(9, 'bấm')} c={RED} n="1" t="Bấm Từ chối" size={32} /></Hien>
              <Hien a={at(9, 'rồi')}><The a={at(9, 'rồi')} c={BLU} n="2" t="Gõ lý do và điều bạn muốn" s="“Đừng dùng chữ in hoa toàn bộ, chỉ viết hoa chữ đầu”" size={32} ss={26} /></Hien>
            </Cot>
            <Vien at={at(9, 'từ', 2)} x={960} y={560} c={TEAL} size={30}>Từ chối kèm lý do: lần sau Claude sửa đúng hướng</Vien>
          </Scene>

          {/* 10 dừng, chỉnh hướng */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 5 · khi thấy Claude đi sai" lon="Dừng và chỉnh hướng" />
            {([['⏹️', 'Dừng ngay', 'Bấm nút dừng trong ô nhập · khi đang làm hỏng, đi quá xa', RED, at(10, 'dừng', 1)], ['🧭', 'Chỉnh hướng', 'Gõ lời chỉnh, Enter, không cần dừng · Claude đọc sau thao tác đang làm', BLU, at(10, 'chỉnh', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={420} from={st(10) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={84} />
            ))}
          </Scene>

          {/* 11 nguyên tắc vàng */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Nguyên tắc vàng" lon="Càng khó đảo ngược, càng ít tự động" />
            <Hang x={160} y={220} gap={20}>
              <Hien a={at(11, 'sửa')} flex><The a={at(11, 'sửa')} c={BLU} n="🎨" t="Sửa màu chữ" s="Accept edits được" size={34} ss={28} style={{minHeight: 160}} /></Hien>
              <Hien a={at(11, 'đẩy')} flex><The a={at(11, 'đẩy')} c={RED} n="🚀" t="Đưa lên mạng, xóa dữ liệu" s="Manual, đọc kỹ" size={34} ss={28} style={{minHeight: 160}} /></Hien>
            </Hang>
          </Scene>

          {/* 12 hiểu lầm */}
          <Scene from={st(12)} to={en(12)}>
            <Giua a={st(12) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(12, 'auto')}><The a={at(12, 'auto')} c={RED} n="✗" t="“Auto nghĩa là luôn đúng”" s={f >= at(12, 'sai') ? 'Chỉ giúp chặn hành động rủi ro, không đảm bảo đúng ý' : ''} size={34} ss={28} /></Hien>
              <Hien a={at(12, 'chọn')}><The a={at(12, 'chọn')} c={RED} n="✗" t="“Chọn một lần là xong”" s={f >= at(12, 'sai', 1) ? 'Nhớ theo từng thư mục · Plan chỉ cho phiên hiện tại' : ''} size={34} ss={28} /></Hien>
            </Cot>
            <Vien at={at(12, 'nhìn')} x={960} y={520} c={BLU} size={30}>Nhìn lại ô chế độ trước khi giao việc</Vien>
          </Scene>

          {/* 13 mẹo */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🗺️', 'Plan cho việc lớn', 'Accept edits cho việc đã duyệt', TIM, at(13, 'plan')], ['💬', 'Từ chối kèm lý do', 'Sửa đúng hướng ngay lần sau', BLU, at(13, 'từ')], ['✋', 'Khó đảo ngược: Manual', 'Đưa lên mạng, xóa file, đổi DNS', TEAL, at(13, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={400} from={st(13) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
            <TuMoi a={at(13, 'dns', 1)} tu="DNS" nghia="Bảng chỉ đường từ tên miền tới máy chủ; học ở phần 3" x={120} y={640} w={1680} />
          </Scene>

          {/* 14 đến lượt bạn */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Plan', 'Hỏi kế hoạch phần Giờ mở cửa', at(14, 'một')], ['Manual → Accept edits', 'Làm theo kế hoạch, thêm số điện thoại', at(14, 'hai')], ['Từ chối, chỉnh hướng', 'Kèm lý do; gõ lời chỉnh', at(14, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(14, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: từ ý tưởng đến bản mô tả sản phẩm</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(14, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Hình minh họa dựng lại, không phải ảnh chụp ứng dụng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
