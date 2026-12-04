// Video bài 6 "Claude khác gì chatbot thông thường": hai cách hỏi, ba thói quen tốn nhất; mọi câu trả lời là kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {C, FONT} from '../lib/tokens';
import {cl, ramp} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Dap, Hoi, Khoi, may, Ngoac, OR, PUR, S, So, To, V} from './Khung';
import voJ from '../vo6.json';
import tlJ from '../timeline6.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);

// ---------- câu trả lời thật (trích) ----------
const E1 = ['Tiêu đề: Phản hồi về ý kiến của Quý khách – [Mã đơn hàng/Vấn đề]', 'Kính gửi Anh/Chị [Tên khách hàng],', 'Cảm ơn Anh/Chị đã (…) chia sẻ với [Tên công ty]. Chúng tôi thành thật xin lỗi vì [nêu ngắn gọn vấn đề: …]', 'Nguyên nhân: (…) [giải thích ngắn gọn, trung thực nguyên nhân].', '• [Giải pháp 1: đổi sản phẩm / hoàn tiền…]', '• [Giải pháp 2: ưu đãi hoặc quà tặng bù đắp…]', '• Thời gian xử lý dự kiến: [thời hạn cụ thể]', 'Chúng tôi cũng đã [biện pháp phòng ngừa, ví dụ: …]', 'liên hệ [Tên người phụ trách] qua số [số điện thoại]', '[Họ tên] · [Chức vụ] – [Tên công ty] · [Số điện thoại] | [Email]'];
const E2A = ['Kính gửi anh Minh,', 'Chúng tôi chân thành xin lỗi anh vì chiếc máy xay sinh tố anh nhận ngày 8/11 không hoạt động, và đặc biệt vì anh đã gọi đến hai lần mà chưa được hỗ trợ. (…)', '1. Đổi máy mới: giao máy mới đến anh trong vòng 2 ngày.', '2. Hoàn tiền 100%: trong vòng 3 ngày làm việc.'];
const E2KY = ['[Họ tên], Trưởng bộ phận Chăm sóc khách hàng', '[Tên cửa hàng] | [Số điện thoại/Hotline]'];

const ChuKy: React.FC<{a: number; w?: number}> = ({a, w = 300}) => { const f = useCurrentFrame(); const p = interpolate(f, [a, a + 34], [0, 1], cl); return <svg width={w} height={w * 0.36} viewBox="0 0 300 108"><path d="M14 78 C30 10 52 8 48 44 C46 74 22 92 30 60 C40 26 84 34 78 62 C74 84 60 70 80 52 C96 38 110 44 104 64 C100 80 118 72 126 52 C132 38 146 40 142 60 C138 82 160 64 170 48 C184 26 190 50 180 64 C172 78 200 70 216 56 C232 44 252 52 284 40" fill="none" stroke={U.blue} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /></svg>; };

const May: React.FC<{press: number; drop: number}> = ({press, drop}) => {
  const f = useCurrentFrame(); const cols = ['#e5484d', '#2b7fd4', '#0f9f8f', '#f2b544', '#6a4fd8', '#d9822b']; const on = f >= press && f < press + 24; const d = interpolate(f, [drop - 10, drop + 4], [0, 1], cl);
  return (
    <div style={{position: 'relative', width: 420, height: 560, borderRadius: 34, background: '#26344d', boxShadow: '0 30px 70px rgba(20,40,80,0.3)', padding: 22, boxSizing: 'border-box'}}>
      <div style={{width: 270, height: 400, borderRadius: 20, background: '#eef5fc', padding: 16, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14}}>{Array.from({length: 12}).map((_, i) => <div key={i} style={{borderRadius: 14, background: cols[i % 6], opacity: i === 7 ? 1 - d : 1, boxShadow: 'inset 8px 0 0 rgba(255,255,255,0.35)'}} />)}</div>
      <div style={{position: 'absolute', right: 24, top: 40, display: 'flex', flexDirection: 'column', gap: 14}}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{width: 78, height: 44, borderRadius: 12, background: i === 2 && on ? U.amber : '#4b5c7a', boxShadow: i === 2 && on ? `0 0 28px ${U.amber}` : undefined, transform: i === 2 && on ? 'scale(0.92)' : undefined}} />)}</div>
      <div style={{position: 'absolute', left: 22, bottom: 24, width: 376, height: 92, borderRadius: 18, background: '#131c2c', overflow: 'hidden'}}><div style={{position: 'absolute', left: 150, top: -90 + 112 * d, width: 48, height: 74, borderRadius: 12, background: cols[1], transform: `rotate(${80 * d}deg)`, boxShadow: 'inset 8px 0 0 rgba(255,255,255,0.35)', opacity: d > 0.02 ? 1 : 0}} /></div>
    </div>
  );
};

const CHAP = [['Hai người', 1, 1], ['Khác gì', 2, 2], ['Hai cách hỏi', 3, 5], ['Tám thói quen', 6, 6], ['Góp ý', 7, 8], ['Chia bước', 9, 10], ['Bắt lỗi', 11, 12], ['Điểm dừng', 13, 14], ['Tự làm', 15, 15]] as const;
const TQ: {t: string; c: string; it: [string, number, number][]}[] = [
  {t: 'Lúc nói', c: U.teal, it: [['Gõ một câu, mong hoàn hảo', 1, at(6, 'gõ')], ['Dán cả bảng dài vào ô chat', 2, at(6, 'dán')], ['Nhồi nhiều việc một lúc', 3, at(6, 'nhồi')]]},
  {t: 'Lúc trao đổi', c: U.blue, it: [['Một cuộc cho mọi việc', 4, at(6, 'một', 1)], ['Góp ý mơ hồ', 5, at(6, 'góp')], ['Lần nào cũng giải thích lại', 6, at(6, 'lần')]]},
  {t: 'Lúc dùng', c: PUR, it: [['Một model cho tất cả', 7, at(6, 'một', 2)], ['Tin vì nghe chuyên nghiệp', 8, at(6, 'tin')]]},
];
const NX = ['TP HCM: 1.240 → 1.185 → 1.010, tổng cộng -230 (-18,5%).', 'Tổng doanh số: 2.575 → 2.495, tức -80 (-3,1%).', 'Hà Nội: 820 → 790, rồi tăng vọt lên 905 (+115, +14,6%).', 'Đà Nẵng: 310 → 365 → 352 (-13, -3,6%).', 'Cần Thơ thiếu T9. Ba khu vực còn lại: 2.370 (T8) → 2.340 (T9, -1,3%) → 2.267 (T10, -3,1% so với T8).'];
const SOS = ['1.240', '1.185', '1.010', '-4,4%', '-14,8%', '-18,5%', '2.575', '2.495', '-80', '-3,1%', '+85', '+42', '+23', '820', '905', '+14,6%', '31,8%', '36,3%', '40,5%', '365', '+17,7%', '-3,6%', '205', '228', '+11,2%', '2.340', '-1,3%', '-3,1%'];

export type VideoProps = {mcDebug?: boolean};
export const Bai6Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const n3 = Math.round(interpolate(f, [at(3, 'tên'), at(3, 'trống') + 10], [0, 16], cl));
  const n1 = Math.round(interpolate(f, [at(1, 'mười'), at(1, 'trống') + 6], [0, 16], cl));
  const q7 = at(7, 'Giờ') - 6, big11 = at(11, 'một', 3) - 6;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 hai người */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 78}}><Fade at={8}><Nho size={28}>Bài 6 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={48}>Claude khác gì chatbot thông thường</H1></Fade></div>
            {f < at(1, 'Người', 1) + 10 && <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', gap: 60, opacity: 1 - V(f, at(1, 'Người', 1) - 4, 10)}}>{[['🧑🧑', 'Hai người', 'hai'], ['💬', 'Cùng một Claude', 'Claude'], ['😠', 'Cùng một khách đang bực', 'trả']].map(([e, t, w], i) => { const a = i === 0 ? 8 : at(1, w); return <div key={t} style={{textAlign: 'center', width: 420, opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 150}}>{e}</div><H1 size={44}>{t}</H1></div>; })}</div>}
            <Khoi x={120} y={206} w={830} h={690} at={at(1, 'Người', 1)} c={U.red} dx={-50}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}><H1 size={32} c={U.red}>Người thứ nhất</H1><div style={{padding: '4px 22px', borderRadius: 999, background: U.red, opacity: V(f, at(1, 'mười'))}}><H1 size={30} c="#fff">{n1} chỗ trống</H1></div></div><Ngoac lines={E1} n={n1} size={24} gap={8} /></Khoi>
            <Khoi x={980} y={206} w={830} h={690} at={at(1, 'Người', 2)} c={U.teal} dx={50}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}><H1 size={32} c={U.teal}>Người thứ hai</H1><div style={{padding: '4px 22px', borderRadius: 999, background: U.teal, opacity: V(f, at(1, 'gần'))}}><H1 size={30} c="#fff">gần như gửi được ngay</H1></div></div><Ngoac lines={[...E2A, '(…)', ...E2KY]} n={3} size={28} gap={14} /></Khoi>
            <Vien at={at(1, 'Khác')} out={at(1, 'Xem') - 4} x={960} y={560} c="#0e1628" size={54}>Khác nhau ở đâu?</Vien>
          </Scene>

          {/* 2 máy bán nước và đồng nghiệp */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 200, top: 96, opacity: V(f, st(2) + 4)}}><H1 size={44} style={{marginBottom: 20}}>Chatbot soạn sẵn</H1><May press={at(2, 'Bấm')} drop={at(2, 'lon')} /></div>
            <div style={{position: 'absolute', left: 650, top: 300, width: 280}}><div style={{opacity: V(f, at(2, 'Bấm'))}}><H1 size={38} c={OR}>Bấm đúng nút</H1></div><div style={{opacity: V(f, at(2, 'lon') - 6), marginTop: 18}}><H1 size={38} c={OR}>↳ ra đúng lon</H1></div></div>
            <Khoi x={980} y={100} w={820} h={640} at={at(2, 'Claude')} c={U.teal} dx={60}>
              <div style={{display: 'flex', alignItems: 'center', gap: 34}}><div style={{fontSize: 150, transform: `rotate(${Math.sin(f / 14) * 3}deg)`}}>🧑‍💻</div><div><H1 size={46} c={U.teal}>Claude</H1><H1 size={36}>Đồng nghiệp giỏi,<br />vừa vào công ty sáng nay</H1></div></div>
              <div style={{marginTop: 26, display: 'flex', gap: 18}}>{([['Đọc được', 'Đọc'], ['Viết được', 'viết'], ['Sửa theo góp ý', 'sửa']] as const).map(([t, w]) => <div key={t} style={{padding: '12px 18px', borderRadius: 18, background: '#e6f5f2', opacity: V(f, at(2, w)), transform: `scale(${S(f, at(2, w))})`}}><H1 size={30} c={U.teal} style={{whiteSpace: 'nowrap'}}>✓ {t}</H1></div>)}</div>
              <div style={{marginTop: 34, padding: '24px 30px', borderRadius: 24, background: '#fdecec', border: `4px solid ${U.red}`, opacity: V(f, at(2, 'Nhưng')), transform: `scale(${S(f, at(2, 'Nhưng'))})`, transformOrigin: '0 0'}}><H1 size={42} c={U.red}>Chưa biết khách của bạn là ai</H1></div>
            </Khoi>
            <div style={{position: 'absolute', left: 120, right: 120, top: 770, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, opacity: V(f, at(2, 'Còn'))}}><H1 size={42}>Ta quen với máy bán nước:</H1><div style={{padding: '12px 34px', borderRadius: 22, background: U.bubble, opacity: V(f, at(2, 'nói'))}}><H1 size={38}>“Viết email.”</H1></div><div style={{opacity: V(f, at(2, 'chờ'))}}><H1 size={46} c={OR}>rồi chờ{'.'.repeat(1 + (Math.floor(f / 8) % 3))}</H1></div></div>
          </Scene>

          {/* 3 hỏi ngắn */}
          <Scene from={st(3)} to={en(3)}>
            <Khoi x={120} y={100} w={640} h={330} at={st(3) + 6} c={U.red}><H1 size={34} c={U.red}>Người thứ nhất</H1><div style={{marginTop: 26}}><Hoi size={36}>{may(f, at(3, 'viết') - 4, 'Viết email trả lời khách hàng phàn nàn.', 22)}<span style={{opacity: Math.floor(f / 12) % 2 && f < at(3, 'Chỉ') ? 1 : 0}}>|</span></Hoi></div></Khoi>
            {([['Khách tên gì?', 'tên'], ['Phàn nàn chuyện gì?', 'chuyện'], ['Đền bù ra sao?', 'đền']] as const).map(([t, w], i) => <div key={t} style={{position: 'absolute', left: 120, top: 468 + i * 92, width: 640, boxSizing: 'border-box', padding: '16px 30px', borderRadius: 22, background: '#fff', borderLeft: `10px solid ${U.amber}`, boxShadow: '0 14px 34px rgba(20,40,80,0.13)', opacity: V(f, at(3, w)), transform: `translateX(${(1 - S(f, at(3, w))) * -60}px)`}}><H1 size={38}>{t} <span style={{color: U.red}}>để trống</span></H1></div>)}
            <Khoi x={810} y={100} w={990} h={690} at={at(3, 'Claude')} c={OR} dx={50}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12}}><Nho size={26}>Câu trả lời thật (trích)</Nho><div style={{padding: '4px 24px', borderRadius: 999, background: U.red}}><H1 size={34} c="#fff">{n3} / 16</H1></div></div><Ngoac lines={E1} n={n3} size={28} gap={9} /></Khoi>
            <Vien at={at(3, 'Mỗi')} x={960} y={852} c="#0e1628" size={42}>Mỗi ngoặc vuông: một điều bạn biết mà chưa nói</Vien>
          </Scene>

          {/* 4 năm ý */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={54}>Giao việc đủ <span style={{color: U.teal}}>năm ý</span></H1></div>
            {([['Tôi là ai', 'Tôi là trưởng bộ phận chăm sóc khách hàng của một cửa hàng đồ gia dụng online.', at(4, 'Tôi'), U.teal], ['Chuyện gì đã xảy ra', 'Anh Minh mua máy xay sinh tố ngày 5/11, nhận 8/11 thì máy không chạy. Đã gọi 2 lần, chưa ai xử lý.', at(4, 'Chuyện'), U.blue], ['Tôi muốn gì', 'Xin lỗi, nhận trách nhiệm. Hai lựa chọn: đổi máy mới trong 2 ngày, hoặc hoàn tiền 100% trong 3 ngày làm việc.', at(4, 'Tôi', 1), PUR], ['Giới hạn thế nào', 'Lịch sự, ấm áp, xưng “chúng tôi”, gọi “anh”. Dưới 150 chữ, có tiêu đề.', at(4, 'Giới'), OR], ['Nhờ kiểm', 'Cuối cùng liệt kê những điểm tôi cần kiểm tra trước khi gửi.', at(4, 'Và'), U.red]] as const).map(([t, x, a, c], i) => { const hl = i === 4 ? 0.5 + 0.5 * Math.sin((f - a) / 8) : 0; return (
              <div key={t} style={{position: 'absolute', left: 120, top: 182 + i * 142, width: 1680, height: 126, boxSizing: 'border-box', padding: '0 34px', display: 'flex', alignItems: 'center', gap: 28, borderRadius: 26, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: i === 4 ? `0 0 ${20 + 26 * hl}px ${U.red}66` : '0 16px 40px rgba(20,40,80,0.13)', opacity: V(f, a), transform: `translateX(${(1 - S(f, a)) * -80}px)`}}>
                <So n={i + 1} c={c} s={60} /><div style={{width: 360, flexShrink: 0}}><H1 size={36} c={c}>{t}</H1>{i === 4 && <Nho size={24}>ít người dùng</Nho>}</div><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 500, lineHeight: 1.35, color: U.ink}}>{x}</div></div>); })}
          </Scene>

          {/* 5 email thật và danh sách kiểm */}
          <Scene from={st(5)} to={en(5)}>
            <Khoi x={120} y={90} w={900} h={770} at={st(5) + 6} c={U.teal} dx={-40}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}><H1 size={32} c={U.teal}>Email Claude viết</H1><Nho size={24}>Sonnet 5.5, 25/11/2026, trích</Nho></div>
              <Ngoac lines={E2A} n={0} size={30} gap={13} />
              <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 500, lineHeight: 1.42, marginBottom: 14}}>(…) chúng tôi sẽ xử lý ngay và <To a={at(5, 'có')} c="#e5484d">có nhân viên phụ trách riêng liên hệ</To> để theo dõi đến khi hoàn tất.</div>
              <div style={{padding: 8, borderRadius: 14, outline: f >= at(5, 'ba') && f < at(5, 'Nhưng') ? `4px solid ${U.amber}` : 'none'}}><Ngoac lines={E2KY} n={f >= at(5, 'ba') ? 3 : 0} size={30} gap={8} /></div></Khoi>
            <div style={{position: 'absolute', left: 1070, top: 120, width: 730}}>
              <div style={{padding: '24px 32px', borderRadius: 26, background: '#fdecec', border: `4px solid ${U.red}`, opacity: V(f, at(5, 'Bạn')), transform: `scale(${S(f, at(5, 'Bạn'))})`, transformOrigin: '0 0'}}><H1 size={44} c={U.red}>Bạn đâu có dặn</H1><div style={{opacity: V(f, at(5, 'Claude'))}}><H1 size={36}>Claude tự hứa thay bạn</H1></div></div>
            </div>
            <Khoi x={1070} y={352} w={730} h={508} at={at(5, 'May')} c={U.red} dx={60}><H1 size={32} c={U.red}>Những điểm cần kiểm tra</H1><Nho size={22}>Câu trả lời thật có 10 điểm, trích 4</Nho>
              <div style={{marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14}}>{([['2', 'Còn máy cùng mẫu để đổi không?'], ['3', 'Ai chịu phí giao máy mới?'], ['5', 'Có khớp chính sách đổi trả không?'], ['7', 'Email hứa có nhân viên liên hệ nên cần có người nhận việc thật.']] as const).map(([n, t], i) => { const on = n === '7' ? V(f, at(5, 'email', 1)) : 0; return <div key={n} style={{display: 'flex', gap: 18, alignItems: 'center', padding: '12px 18px', borderRadius: 18, background: on > 0.3 ? '#e6f5f2' : '#f5f7fa', boxShadow: on > 0.3 ? `0 0 0 4px ${U.teal}` : undefined, opacity: V(f, at(5, 'May') + 6 + i * 6)}}><So n={n} c={on > 0.3 ? U.teal : '#9aa5b1'} s={42} /><div style={{fontFamily: FONT, fontSize: 30, fontWeight: 600, lineHeight: 1.32}}>{t}</div></div>; })}</div></Khoi>
          </Scene>

          {/* 6 tám thói quen */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 88, textAlign: 'center'}}><H1 size={56}>Tám thói quen làm Claude trả lời kém</H1></div>
            {TQ.map((g, i) => <Khoi key={g.t} x={110 + i * 580} y={200} w={545} h={520} at={at(6, 'Lúc', i)} c={g.c}><H1 size={42} c={g.c}>{g.t}</H1>
              <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 18}}>{g.it.map(([t, n, a]) => { const key = n === 3 || n === 5 || n === 8; const e = at(6, 'Ta'); const hl = key ? V(f, e) : 0; const dim = !key && f >= e ? 0.35 : 1; return <div key={n} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 20px', borderRadius: 20, background: hl > 0.3 ? '#fff4dc' : '#f5f7fa', boxShadow: hl > 0.3 ? `0 0 0 5px ${U.amber}` : undefined, opacity: V(f, a) * dim, transform: `translateX(${(1 - S(f, a)) * -40}px) scale(${1 + 0.02 * hl})`}}><So n={n} c={g.c} /><H1 size={32}>{t}</H1></div>; })}</div></Khoi>)}
            <Vien at={at(6, 'Ta')} x={960} y={800} c={OR} size={44}>Sửa kỹ ba thói quen tốn nhất</Vien>
          </Scene>

          {/* 7 góp ý */}
          <Scene from={st(7)} to={q7}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Thói quen 5 · <span style={{color: U.blue}}>Góp ý mơ hồ</span></H1></div>
            <Khoi x={120} y={180} w={700} h={560} at={at(7, 'Nhờ')} c="#9aa5b1"><H1 size={32} c="#7a8594">Bản 1</H1><Dap size={34}>Kính gửi quý khách hàng thân mến,<br /><br />Nhân dịp Tết Nguyên Đán, tiệm xin thông báo lịch nghỉ Tết từ ngày 4/2 đến hết ngày 12/2/2027. (…) Kính chúc quý khách một năm mới an khang (…)</Dap></Khoi>
            <div style={{position: 'absolute', left: 830, top: 380, width: 230, textAlign: 'center', opacity: V(f, at(7, 'nhắn'))}}><div style={{padding: '14px 18px', borderRadius: 22, background: U.bubble}}><H1 size={32}>{may(f, at(7, 'viết', 1) - 4, '“Viết hay hơn.”', 22)}</H1></div><H1 size={60} c={U.blue}>→</H1></div>
            <Khoi x={1070} y={180} w={730} h={560} at={at(7, 'Claude') + 4} c={U.red} dx={50}><H1 size={32} c={U.red}>Bản 2</H1><Dap size={34}>Gửi những người bạn thân thương của tiệm,<br /><br /><To a={at(7, 'xuân')} c="#e5484d">Xuân sắp về</To>, tiệm xin phép nghỉ Tết từ 4/2 đến hết 12/2/2027 để <To a={at(7, 'sum')} c="#e5484d">sum vầy</To> cùng gia đình. (…) Cảm ơn <To a={at(7, 'quý')} c="#e5484d">quý khách</To> đã đồng hành suốt năm qua. (…)</Dap></Khoi>
            <Vien at={at(7, 'đoán')} x={960} y={810} c="#0e1628" size={42}>“Hay” là gì? Claude phải đoán</Vien>
          </Scene>
          <Scene from={q7} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Góp ý đủ <span style={{color: U.teal}}>ba phần</span></H1></div>
            {([['Chỗ nào', 'Câu đầu trang trọng quá', at(7, 'Chỗ'), U.blue], ['Sửa thế nào', 'Viết thân mật như nhắn cho khách quen, gọi “cả nhà mình”', at(7, 'Sửa'), PUR], ['Giữ gì', 'Giữ nguyên ngày nghỉ và ngày mở lại', at(7, 'Giữ'), U.teal]] as const).map(([t, x, a, c], i) => <div key={t} style={{position: 'absolute', left: 120, top: 190 + i * 196, width: 740, height: 172, boxSizing: 'border-box', padding: '20px 30px', borderRadius: 26, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, q7 + 6) * (0.22 + 0.78 * V(f, a)), transform: `scale(${1 + 0.03 * (V(f, a) - V(f, a + 12))})`}}><H1 size={40} c={c}>{i + 1}. {t}</H1><div style={{fontFamily: FONT, fontSize: 32, fontWeight: 500, lineHeight: 1.35, marginTop: 6}}>{x}</div></div>)}
            {f < at(7, 'Một') && <Khoi x={920} y={190} w={880} h={566} at={q7 + 8} c="#9aa5b1" style={{opacity: V(f, q7 + 8) * 0.9 * (1 - V(f, at(7, 'Một') - 12))}}><H1 size={34} c="#7a8594">Bản 2 (chưa đạt)</H1><Dap size={38}><To a={at(7, 'Chỗ')} c="#2b7fd4">Gửi những người bạn thân thương của tiệm,</To><br /><br />Xuân sắp về, tiệm xin phép nghỉ Tết từ <To a={at(7, 'Giữ')} c="#0f9f8f">4/2 đến hết 12/2/2027</To> để sum vầy cùng gia đình. Tiệm sẽ trở lại thơm lừng mùi bánh mới từ <To a={at(7, 'Giữ')} c="#0f9f8f">13/2</To>. (…)</Dap></Khoi>}
            <Khoi x={920} y={190} w={880} h={566} at={at(7, 'Một') - 8} c={U.teal} dx={60}><div style={{display: 'flex', justifyContent: 'space-between'}}><H1 size={34} c={U.teal}>Bản 3: một vòng là xong</H1><Nho size={24}>câu trả lời thật, trích</Nho></div><Dap size={38}><To a={at(7, 'Một') + 6} c="#6a4fd8">Cả nhà mình ơi</To>, Tết đến nơi rồi! Tiệm xin nghỉ Tết từ <To a={at(7, 'Một') + 14} c="#0f9f8f"><b>4/2 đến hết 12/2/2027</b></To> để sum vầy cùng gia đình, và sẽ trở lại thơm lừng mùi bánh mới từ <To a={at(7, 'Một') + 20} c="#0f9f8f"><b>13/2</b></To> nhé.</Dap></Khoi>
          </Scene>

          {/* 8 ba vòng */}
          <Scene from={st(8)} to={en(8)}>
            {[0, 1, 2].map((i) => { const a = st(8) + 6 + i * 12; const k = V(f, at(8, 'đầy'), 16); return <div key={i} style={{position: 'absolute', left: 150 + i * 270 - k * i * 130, top: 210 + i * 40, width: 420, height: 400, boxSizing: 'border-box', padding: 28, borderRadius: 26, background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.18)', opacity: V(f, a), transform: `rotate(${(i - 1) * (3 + 5 * k)}deg)`}}><H1 size={38} c={U.red}>Vòng {i + 1} ✗</H1>{[300, 340, 220, 330, 260].map((w, j) => <div key={j} style={{height: 20, width: w, borderRadius: 10, background: j === (i + 1) % 5 ? '#f7c9cb' : '#e8edf3', marginTop: 22}} />)}</div>; })}
            <Vien at={at(8, 'dừng')} x={560} y={770} c={U.red} size={50}>✋ Dừng</Vien>
            <div style={{position: 'absolute', left: 1010, top: 390, opacity: V(f, at(8, 'Mở'))}}><H1 size={90} c={U.teal}>→</H1></div>
            <Khoi x={1150} y={190} w={620} h={470} at={at(8, 'Mở')} c={U.teal} dx={60}><H1 size={44} c={U.teal}>Cuộc mới</H1><div style={{marginTop: 24, opacity: V(f, at(8, 'viết'))}}><H1 size={38}>Viết lại yêu cầu</H1></div><div style={{marginTop: 22}}>{['Câu đầu thân mật', 'Giữ nguyên ngày', 'Dưới 80 chữ'].map((t, i) => <div key={t} style={{marginTop: 14, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: U.teal, opacity: V(f, at(8, 'gộp') + i * 8)}}>＋ {t}</div>)}</div></Khoi>
          </Scene>

          {/* 9 nhồi việc */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Thói quen 3 · <span style={{color: U.teal}}>Nhồi việc</span></H1></div>
            <Khoi x={120} y={172} w={1680} h={178} at={st(9) + 6}><Hoi size={34}><To a={at(9, 'Phân')} c="#2b7fd4">Phân tích bảng doanh số này</To> rồi <To a={at(9, 'làm')} c="#6a4fd8">làm luôn slide báo cáo</To> và <To a={at(9, 'viết')} c="#0f9f8f">email gửi giám đốc</To>, nhớ <To a={at(9, 'thêm')} c="#e5484d">thêm số liệu thị trường</To>.</Hoi></Khoi>
            {([['📊 Phân tích', U.blue, at(9, 'Claude'), at(9, 'một')], ['🖥️ Slide', PUR, at(9, 'Claude') + 8, at(9, 'slide', 1)], ['✉️ Email', U.teal, at(9, 'Claude') + 16, at(9, 'email', 1)]] as const).map(([t, c, a, b], i) => <React.Fragment key={t}><Khoi x={120 + i * 590} y={396} w={500} h={330} at={a} c={c}><H1 size={40} c={c}>{t}</H1>{[380, 300, 410].map((w, j) => <div key={j} style={{height: 22, width: w, borderRadius: 11, background: '#e8edf3', marginTop: 22}} />)}<div style={{position: 'absolute', right: 30, bottom: 28, padding: '10px 26px', borderRadius: 18, background: U.red, opacity: V(f, b), transform: `scale(${S(f, b)})`}}><H1 size={36} c="#fff">✗ số sai</H1></div></Khoi>{i < 2 && <div style={{position: 'absolute', left: 632 + i * 590, top: 510, opacity: V(f, i === 0 ? at(9, 'nằm') : at(9, 'email', 1) - 4)}}><H1 size={66} c={U.red}>→</H1></div>}</React.Fragment>)}
            <Vien at={at(9, 'trước')} out={at(9, 'nhồi', 1) - 4} x={960} y={800} c={OR} size={42}>Sai ở đầu, lan tới cuối, trước khi bạn kịp soát</Vien>
            <Vien at={at(9, 'nhồi', 1)} x={960} y={800} c="#0e1628" size={42}>Nhồi việc = tự lấy mất cơ hội kiểm</Vien>
          </Scene>

          {/* 10 bước một */}
          <Scene from={st(10)} to={en(10)}>
            <Khoi x={120} y={90} w={1680} h={190} at={st(10) + 6} c={U.blue}><Hoi size={33}>Bước này chỉ phân tích: <To a={at(10, 'năm')} c="#2b7fd4">5 nhận xét quan trọng nhất</To>, mỗi nhận xét kèm <To a={at(10, 'mỗi')} c="#0f9f8f">con số lấy từ bảng</To>. <To a={at(10, 'không')} c="#e5484d">Không dùng số liệu ngoài bảng.</To> Dữ liệu thiếu hay bất thường thì nói rõ.</Hoi></Khoi>
            {f < at(10, 'Claude') + 4 && <div style={{position: 'absolute', left: 360, top: 330, width: 1200, borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.16)', opacity: V(f, st(10) + 14) * (1 - V(f, at(10, 'Claude') - 8))}}>{[['Triệu đồng', 'Tháng 8', 'Tháng 9', 'Tháng 10'], ['Hà Nội', '820', '790', '905'], ['Đà Nẵng', '310', '365', '352'], ['TP HCM', '1.240', '1.185', '1.010'], ['Cần Thơ', '205', '(trống)', '228']].map((row, i) => <div key={i} style={{display: 'flex', background: i === 0 ? '#eef1f5' : '#fff', borderTop: i ? '2px solid #eef1f5' : undefined}}>{row.map((x, j) => <div key={j} style={{flex: j === 0 ? 1.5 : 1, padding: '20px 30px', fontFamily: FONT, fontSize: 36, fontWeight: i === 0 || j === 0 ? 700 : 500, textAlign: j ? 'right' : 'left', color: x === '(trống)' ? U.red : U.ink}}>{x}</div>)}</div>)}</div>}
            {NX.map((t, i) => { const a = at(10, 'Claude') + i * 7; return <div key={i} style={{position: 'absolute', left: 120, top: 306 + i * 94, width: 1680, height: 82, boxSizing: 'border-box', padding: '0 28px', display: 'flex', alignItems: 'center', gap: 24, borderRadius: 20, background: '#fff', boxShadow: '0 12px 30px rgba(20,40,80,0.12)', opacity: V(f, a), transform: `translateY(${(1 - S(f, a)) * 24}px)`}}><So n={i + 1} c={U.blue} s={46} /><div style={{fontFamily: SERIF, fontSize: 32, color: U.ink, whiteSpace: 'nowrap'}}>{t}</div></div>; })}
            <div style={{position: 'absolute', left: 1500, top: 306, opacity: V(f, at(10, 'Trong')), transform: `scale(${S(f, at(10, 'Trong'))})`, padding: '10px 26px', borderRadius: 999, background: U.red}}><H1 size={34} c="#fff">1 số sai 🔍</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 786, textAlign: 'center', opacity: V(f, at(10, 'Bạn'))}}><H1 size={54} c={OR} style={{transform: `scale(${1 + 0.03 * Math.sin(f / 6)})`}}>Bạn có thấy không?</H1></div>
          </Scene>

          {/* 11 bắt lỗi */}
          <Scene from={st(11)} to={big11}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Thói quen 8 · <span style={{color: PUR}}>Tin vì nghe chuyên nghiệp</span></H1></div>
            <Khoi x={120} y={176} w={1680} h={170} at={at(11, 'Nhận')} c={PUR}><div style={{fontFamily: SERIF, fontSize: 40, lineHeight: 1.45}}>(…) tổng đi từ <To a={at(11, 'từ')} c="#f2b544">2.370 (T8)</To> xuống 2.340 (T9, -1,3%) rồi <To a={at(11, 'còn')} c="#f2b544">2.267</To> (T10, <To a={at(11, 'giảm')} c="#e5484d">-3,1% so với T8</To>).</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 386, width: 560, height: 470, borderRadius: 34, background: '#26344d', padding: 26, boxSizing: 'border-box', opacity: V(f, at(11, 'từ')) * (0.3 + 0.7 * V(f, at(11, 'Lấy'))), transform: `translateY(${(1 - S(f, at(11, 'Lấy'))) * 30}px)`, boxShadow: '0 30px 70px rgba(20,40,80,0.3)'}}>
              <div style={{height: 130, borderRadius: 18, background: '#d9ead3', padding: '12px 22px', boxSizing: 'border-box', textAlign: 'right', fontFamily: FONT, fontWeight: 700, color: '#1c2b16'}}><div style={{fontSize: 30, opacity: 0.7}}>{f >= at(11, 'bốn') - 4 ? '103 ÷ 2.370' : f >= at(11, 'Lấy') ? '2.370 − 2.267' : ''}</div><div style={{fontSize: 56, lineHeight: 1.15}}>{f >= at(11, 'bốn') ? '4,3%' : f >= at(11, 'giảm', 1) ? '103' : ''}</div></div>
              <div style={{marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14}}>{'789÷456×123−0.=+'.split('').map((k, i) => <div key={i} style={{height: 58, borderRadius: 14, background: '+-−×÷='.includes(k) ? OR : '#4b5c7a', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: Math.floor((f - at(11, 'Lấy')) / 5) % 16 === i && f < at(11, 'bốn') ? 'scale(0.88)' : undefined}}>{k}</div>)}</div>
            </div>
            <div style={{position: 'absolute', left: 740, top: 400, width: 1060, display: 'flex', flexDirection: 'column', gap: 24}}>
              <div style={{padding: '26px 34px', borderRadius: 26, background: '#fff', borderLeft: `12px solid ${U.blue}`, boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, at(11, 'giảm', 1))}}><H1 size={44}>2.370 − 2.267 = <span style={{color: U.blue}}>103</span></H1></div>
              <div style={{padding: '26px 34px', borderRadius: 26, background: '#e6f5f2', borderLeft: `12px solid ${U.teal}`, boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, at(11, 'bốn')), transform: `scale(${S(f, at(11, 'bốn'))})`, transformOrigin: '0 50%'}}><H1 size={48} c={U.teal}>So với tháng 8: -4,3% ✓</H1></div>
              <div style={{padding: '26px 34px', borderRadius: 26, background: '#fdecec', borderLeft: `12px solid ${U.red}`, boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, at(11, 'ba', 4)), transform: `scale(${S(f, at(11, 'ba', 4))})`, transformOrigin: '0 50%'}}><H1 size={48} c={U.red}>-3,1% là so với tháng 9 ✗</H1></div>
            </div>
          </Scene>
          <Scene from={big11} to={en(11)}>
            <div style={{position: 'absolute', left: 150, right: 150, top: 190, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 22}}>{SOS.map((t, i) => { const bad = i === SOS.length - 1; const on = bad ? V(f, big11 + 22) : 0; return <div key={i} style={{width: 206, padding: '18px 0', textAlign: 'center', borderRadius: 22, background: on > 0.4 ? U.red : '#fff', boxShadow: on > 0.4 ? `0 0 40px ${U.red}99` : '0 12px 28px rgba(20,40,80,0.12)', opacity: V(f, big11 + i * 0.8), transform: `scale(${1 + 0.16 * on})`}}><H1 size={40} c={on > 0.4 ? '#fff' : '#1f9d63'}>{t} {bad && on > 0.4 ? '✗' : '✓'}</H1></div>; })}</div>
            <Vien at={at(11, 'giọng')} x={960} y={790} c="#0e1628" size={48}>Giọng văn y như nhau</Vien>
          </Scene>

          {/* 12 báo lỗi */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Báo lỗi cũng phải <span style={{color: U.teal}}>cụ thể</span></H1></div>
            <Khoi x={120} y={176} w={1680} h={176} at={st(12) + 6} c={U.blue}><Hoi size={33}>Nhận xét 5: <To a={at(12, 'số')} c="#2b7fd4">2.267 so với T8 (2.370)</To> là <To a={at(12, 'đúng')} c="#0f9f8f">giảm 4,3%, không phải 3,1%</To>. Con số 3,1% là so với T9. Sửa lại, và <To a={at(12, 'rà')} c="#6a4fd8">rà xem còn chỗ nào nhầm kỳ so sánh không</To>.</Hoi></Khoi>
            {f < at(12, 'Claude') + 2 && <div style={{position: 'absolute', left: 120, right: 120, top: 470, display: 'flex', justifyContent: 'center', gap: 34, opacity: 1 - V(f, at(12, 'Claude') - 8, 8)}}>{([['1', 'Số nào sai', 'số', U.blue], ['2', 'Đúng là bao nhiêu', 'đúng', U.teal], ['3', 'Rà chỗ giống vậy', 'rà', PUR]] as const).map(([n, t, w, c]) => <div key={n} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '30px 36px', borderRadius: 26, background: '#fff', borderTop: `10px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.15)', opacity: V(f, at(12, w)), transform: `scale(${S(f, at(12, w))})`}}><So n={n} c={c} s={60} /><H1 size={42}>{t}</H1></div>)}</div>}
            <Khoi x={120} y={390} w={1680} h={450} at={at(12, 'Claude')} c={U.teal}><Nho size={24}>Câu trả lời thật, trích</Nho><Dap size={38} mt={10}>Anh/chị đúng. Tôi đã tính -3,1% theo T9 nhưng <To a={at(12, 'nhận')} c="#0f9f8f">ghi nhầm là so với T8</To>. 2.267 so với 2.370 (T8) là -103, tức <b><To a={at(12, 'sửa')} c="#0f9f8f">-4,3%</To></b>. (…)</Dap>
              <div style={{marginTop: 26, padding: '22px 28px', borderRadius: 22, background: '#fff4dc', border: `4px solid ${U.amber}`, opacity: V(f, at(12, 'tự')), transform: `scale(${S(f, at(12, 'tự'))})`, transformOrigin: '0 50%'}}><div style={{fontFamily: SERIF, fontSize: 38, lineHeight: 1.45}}>Cụm <To a={at(12, 'cụm')} c="#e5484d">“ba khu vực còn lại”</To> dùng với <To a={at(12, 'hai')} c="#e5484d">hai nghĩa</To>. Ở nhận xét 2, nó chỉ ba khu vực ngoài TP HCM. Ở nhận xét 5, nó chỉ ba khu vực ngoài Cần Thơ.</div></div></Khoi>
          </Scene>

          {/* 13 điểm dừng */}
          <Scene from={st(13)} to={en(13)}>
            {([['1', 'Phân tích', '✓ đã kiểm', U.teal, st(13) + 6, 0], ['2', 'Dàn ý slide', '✋ chờ tôi duyệt', OR, at(13, 'lập'), 1], ['3', 'Email giám đốc', '🔒 chưa làm', '#9aa5b1', at(13, 'chờ'), 2]] as const).map(([n, t, s, c, a, i]) => <div key={n} style={{position: 'absolute', left: 150 + i * 550, top: 430 - i * 110, width: 520, height: 420 + i * 110 - 60, boxSizing: 'border-box', padding: '34px 36px', borderRadius: '30px 30px 0 0', background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.16)', opacity: V(f, a) * (i === 2 ? 0.75 : 1), transform: `translateY(${(1 - S(f, a)) * 60}px)`}}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><So n={n} c={c} s={62} /><H1 size={42}>{t}</H1></div><div style={{marginTop: 24}}><H1 size={38} c={c}>{s}</H1></div><div style={{marginTop: 18, fontFamily: FONT, fontSize: 30, fontWeight: 500, lineHeight: 1.5, color: '#5f6b7a'}}>{i === 0 ? ['5 nhận xét kèm số', '1 số sai đã sửa'].map((x) => <div key={x}>• {x}</div>) : i === 1 ? ['Slide 1: Tổng quan', 'Slide 2: TP HCM', 'Slide 3: Hà Nội', '… đến slide 6'].map((x) => <div key={x}>• {x}</div>) : ['Dưới 150 chữ', 'Chỉ viết sau khi duyệt', 'Số lấy từ phần đã kiểm'].map((x) => <div key={x}>• {x}</div>)}</div></div>)}
            <div style={{position: 'absolute', left: 150, top: 92, width: 1060, boxSizing: 'border-box', padding: '20px 34px', borderRadius: '30px 30px 30px 8px', background: '#fff', boxShadow: '0 24px 60px rgba(20,40,80,0.2)', border: `4px solid ${U.teal}`, opacity: V(f, at(13, 'hỏi')), transform: `scale(${S(f, at(13, 'hỏi'))})`, transformOrigin: '0 100%'}}><Nho size={24}>Claude hỏi (thật)</Nho><div style={{fontFamily: SERIF, fontSize: 37, lineHeight: 1.35}}>“Giám đốc muốn xem <To a={at(13, 'phần')} c="#f2b544">tỷ lệ %</To> hay <To a={at(13, 'số')} c="#f2b544">số tuyệt đối</To> nhiều hơn?”</div></div>
            <Vien at={at(13, 'Điểm')} x={960} y={830} c="#0e1628" size={42}>Điểm dừng: Claude hỏi bạn, thay vì đoán thay bạn</Vien>
          </Scene>

          {/* 14 kết */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={60}>Khác nhau ở đâu?</H1><div style={{opacity: V(f, at(14, 'Không'))}}><H1 size={50} c={U.teal}>Không phải ở Claude</H1></div></div>
            <Khoi x={190} y={300} w={740} h={330} at={at(14, 'Một')} c={U.red}><div style={{display: 'flex', gap: 30, alignItems: 'center', height: '100%'}}><div style={{fontSize: 130}}>🥤</div><H1 size={48}>Một người bấm máy bán nước</H1></div></Khoi>
            <Khoi x={990} y={300} w={740} h={330} at={at(14, 'Một', 1)} c={U.teal}><div style={{display: 'flex', gap: 30, alignItems: 'center', height: '100%'}}><div style={{fontSize: 130}}>🤝</div><div><H1 size={44}>Một người giao việc cho đồng nghiệp</H1><H1 size={40} c={U.teal} style={{opacity: V(f, at(14, 'kiểm')), marginTop: 10}}>rồi kiểm bản nháp</H1></div></div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 60}}><div style={{opacity: V(f, at(14, 'Claude', 1))}}><H1 size={66}>Claude viết.</H1></div><div style={{opacity: V(f, at(14, 'Bạn'))}}><H1 size={66} c={U.blue}>Bạn ký tên.</H1></div><ChuKy a={at(14, 'Bạn') + 4} /></div>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>{([['Gửi một câu thật ngắn', 'Đếm số ngoặc vuông', at(15, 'Một')], ['Cuộc mới, gửi đủ năm ý', 'Trả lời từng ngoặc vuông', at(15, 'Hai')], ['Chọn một con số', 'Tự tính lại bằng máy tính', at(15, 'Ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}</div>
            <Fade at={at(15, 'Hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 670, textAlign: 'center'}}><H1 size={44} c={U.teal}>Tiếp theo → Bài 7: Bảo mật và quyền riêng tư dữ liệu</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 780, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: C.muted, opacity: V(f, at(15, 'bảy'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 24–25/11/2026, có rút gọn.<br />Phần doanh số trích từ nhiều lượt trong cùng một cuộc trò chuyện. Dữ liệu là hư cấu.</div>
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="?" text="Khác gì" />
          <Buoc at={st(3) + 4} out={en(5) - 6} n="2" text="Hai cách hỏi" />
          <Buoc at={st(6) + 4} out={en(6) - 6} n="8" text="Thói quen" />
          <Buoc at={st(7) + 4} out={en(8) - 6} n="1" text="Góp ý" />
          <Buoc at={st(9) + 4} out={en(10) - 6} n="2" text="Chia bước" />
          <Buoc at={st(11) + 4} out={en(12) - 6} n="3" text="Bắt lỗi" />
          <Buoc at={st(13) + 4} out={en(14) - 6} n="✋" text="Điểm dừng" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
