// Video bài 7 "Bảo mật và quyền riêng tư dữ liệu": ba cài đặt, đèn giao thông, che bảng lương và đoán ngược (kết quả chạy thật).
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {The} from './Kho';
import {Background, Scene} from '../components/Stage';
import {C, FONT} from '../lib/tokens';
import {cl, easeInOut, ramp} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, Ic, Noi, PhuDe, SERIF, Spot, U, VH, VW} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Dap, Hoi, Khoi, may, OR, PUR, S, So, To, V} from './Khung';
import voJ from '../vo7.json';
import tlJ from '../timeline7.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 14, 15: 16};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);
const AM = '#e0a100';

// ---------- bảng lương che dở (hư cấu) ----------
const TEN = ['Nguyễn Thị Hoa', 'Trần Văn An', 'Lê Minh Đức', 'Phạm Thu Hà'];
const HANG = [['NV01', 'Đà Nẵng', 'Kế toán (duy nhất)', '12.350.000', 'Nghỉ thai sản từ 10/2026'], ['NV02', 'Hà Nội', 'Nhân viên bán hàng', '8.000.000', ''], ['NV03', 'Hà Nội', 'Giám đốc chi nhánh', '45.000.000', 'Chị Lan giới thiệu'], ['NV04', 'TP.HCM', 'Nhân viên bán hàng', '8.500.000', 'SĐT 0900000777']];
const RONG = [130, 190, 380, 240, 440];
type O = Record<string, number>; // 'hàng-cột' -> mốc tô
const Bang7: React.FC<{red?: number[]; ten?: number; o?: O; h?: number}> = ({red = [1e7, 1e7, 1e7, 1e7], ten, o = {}, h = 78}) => {
  const f = useCurrentFrame(); const k = ten === undefined ? 0 : 1 - V(f, ten, 22);
  const cot = (t: string, w: number, i: number, j: number, st2: React.CSSProperties = {}) => { const a = o[i + '-' + j]; const on = a !== undefined ? V(f, a, 8) : 0; return <div key={j} style={{width: w, flexShrink: 0, boxSizing: 'border-box', padding: '0 18px', display: 'flex', alignItems: 'center', justifyContent: j === 3 ? 'flex-end' : 'flex-start', whiteSpace: 'nowrap', overflow: 'hidden', ...st2}}><span style={{padding: '4px 10px', borderRadius: 10, background: on ? `rgba(229,72,77,${0.28 * on})` : undefined, boxShadow: on > 0.3 ? `0 0 0 3px ${U.red}` : undefined, fontWeight: on > 0.3 ? 700 : undefined}}>{t}</span></div>; };
  return (
    <div style={{display: 'inline-block', borderRadius: 22, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 60px rgba(20,40,80,0.18)', fontFamily: FONT, fontSize: 31, color: U.ink}}>
      <div style={{display: 'flex', height: h * 0.82, background: '#e9eef4', fontWeight: 700, fontSize: 28}}>{k > 0.01 && <div style={{width: 290 * k, overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', paddingLeft: 18 * k, boxSizing: 'border-box', opacity: k}}>Họ tên</div>}{['Mã', 'Chi nhánh', 'Chức danh', 'Lương', 'Ghi chú'].map((t, j) => <div key={t} style={{width: RONG[j], boxSizing: 'border-box', padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: j === 3 ? 'flex-end' : 'flex-start', whiteSpace: 'nowrap'}}>{t}</div>)}</div>
      {HANG.map((r, i) => { const b = V(f, red[i], 10); return <div key={i} style={{display: 'flex', height: h, borderTop: '2px solid #eef1f5', background: `rgba(229,72,77,${0.16 * b})`, boxShadow: b > 0.3 ? `inset 10px 0 0 ${U.red}` : undefined, fontWeight: 500}}>{k > 0.01 && <div style={{width: 290 * k, overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', paddingLeft: 18 * k, boxSizing: 'border-box', opacity: k, filter: `blur(${8 * (1 - k)}px)`}}>{TEN[i]}</div>}{r.map((t, j) => cot(t, RONG[j], i, j))}</div>; })}
    </div>
  );
};

const CongTac: React.FC<{on: number; s?: number}> = ({on, s = 1}) => <div style={{position: 'relative', width: 44 * s, height: 25 * s, borderRadius: 25 * s, background: on > 0.5 ? U.blue : '#b9c2cd', flexShrink: 0}}><div style={{position: 'absolute', left: (3 + 19 * on) * s, top: 3 * s, width: 19 * s, height: 19 * s, borderRadius: 19 * s, background: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.25)'}} /></div>;

// ---------- cửa sổ mô phỏng: cài đặt, ẩn danh ----------
const ACCT = at(4, 'trái') + 2, SETT = at(4, 'Settings'), PRIV = at(4, 'Privacy'), HELP = at(4, 'Help'), OFF = at(4, 'tắt') + 2, NOSEE = at(4, 'Không');
const GHO = at(5, 'bóng') + 8;
const SETI = ['Account', 'Billing', 'Usage', 'Appearance', 'Your Claude', 'Capabilities', 'Notifications', 'Privacy', 'Wellbeing', 'Customize', 'Code'];
const App7: React.FC = () => {
  const f = useCurrentFrame();
  const menu = f >= ACCT + 4 && f < SETT + 8; const modal = f >= SETT + 8 && f < en(4) + 6; const priv = f >= PRIV + 6; const gho = f >= GHO + 6;
  const tog = interpolate(f, [OFF, OFF + 8], [1, 0], cl);
  const rows: [string, string][] = [['plus', 'New'], ['search', 'Search'], ['proj', 'Projects'], ['art', 'Artifacts'], ['clock', 'Scheduled'], ['des', 'Design'], ['cus', 'Customize']];
  if (gho) return (
    <div style={{position: 'absolute', inset: 0, background: '#0b0b0c', fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 22, top: 12, display: 'flex', alignItems: 'center', gap: 8, color: '#fff', fontSize: 17, fontWeight: 600}}><Ic n="ghost" s={22} c="#fff" />Incognito</div>
      <div style={{position: 'absolute', right: 18, top: 11}}><Ic n="x" s={22} c="#fff" /></div>
      <div style={{position: 'absolute', left: 8, right: 8, top: 46, bottom: 8, borderRadius: 14, background: '#fff'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: SERIF, fontSize: 36, color: U.ink}}>You’re incognito</div>
        <div style={{position: 'absolute', left: 384, top: 194, width: 656, height: 105, borderRadius: 18, border: '2px dashed #b9b4a8', boxSizing: 'border-box'}}><div style={{position: 'absolute', left: 17, top: 16, fontSize: 18, color: '#8d8a83'}}>How can I help you today?</div><div style={{position: 'absolute', left: 14, bottom: 10}}><Ic n="plus" s={22} /></div><div style={{position: 'absolute', right: 16, bottom: 10, display: 'flex', gap: 22}}><Ic n="mic" s={22} /><Ic n="wave" s={22} /></div></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 318, textAlign: 'center', fontSize: 16, color: U.mute, lineHeight: 1.4}}>Incognito sessions stay out of your history, memory,<br />and search, and aren’t used to train Claude.</div>
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fff', fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 287, height: VH, background: '#fafafa', borderRight: '1px solid #e6e6e6'}}>
        <div style={{position: 'absolute', left: 18, top: 10, fontFamily: SERIF, fontWeight: 600, fontSize: 23}}>Claude</div>
        {rows.map(([ic, t], i) => <div key={t} style={{position: 'absolute', left: 8, top: 50 + i * 34, width: 269, height: 31, boxSizing: 'border-box', borderRadius: 8, padding: '0 10px', display: 'flex', alignItems: 'center', gap: 10, background: i === 0 ? '#e4e4e2' : undefined, fontSize: 16, fontWeight: 500}}><Ic n={ic} s={19} />{t}</div>)}
        <div style={{position: 'absolute', left: 18, top: 312, fontSize: 13, fontWeight: 600, color: U.mute}}>Recents</div>
        {['Bảng tạm ứng', 'Tóm tắt bảng giá', 'Email mời họp'].map((t, i) => <div key={t} style={{position: 'absolute', left: 18, top: 342 + i * 35, fontSize: 15, fontWeight: 500, color: '#55534e'}}>{t}</div>)}
        <div style={{position: 'absolute', left: 8, top: VH - 62, width: 269, height: 52, boxSizing: 'border-box', borderRadius: 10, padding: '0 10px', display: 'flex', alignItems: 'center', gap: 12, background: menu ? '#e4e4e2' : undefined}}><div style={{width: 34, height: 34, borderRadius: 17, background: '#2b2b2b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700}}>B</div><div style={{fontSize: 16, fontWeight: 600}}>Tên của bạn</div></div>
        {menu && <div style={{position: 'absolute', left: 12, top: VH - 250, width: 262, borderRadius: 14, background: '#fff', border: '1px solid ' + U.line, boxShadow: '0 14px 40px rgba(0,0,0,0.18)', padding: 8, boxSizing: 'border-box'}}><div style={{padding: '9px 12px', borderRadius: 8, background: f >= SETT - 14 ? '#eeece6' : undefined, fontSize: 17, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10}}><Ic n="cus" s={19} />Settings</div>{[170, 120, 150].map((w, i) => <div key={i} style={{padding: '12px 12px'}}><div style={{height: 12, width: w, borderRadius: 6, background: '#eceae4'}} /></div>)}</div>}
      </div>
      <div style={{position: 'absolute', left: 1400, top: 4, width: 36, height: 36, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', background: f >= GHO - 20 ? '#e8e5de' : undefined}}><Ic n="ghost" s={24} c={U.mute} /></div>
      <div style={{position: 'absolute', left: 535, top: 300, width: 658, textAlign: 'center', fontFamily: SERIF, fontSize: 35}}>Afternoon</div>
      <div style={{position: 'absolute', left: 535, top: 370, width: 658, height: 105, boxSizing: 'border-box', borderRadius: 18, border: '1.5px solid #dcd8cf'}}><div style={{position: 'absolute', left: 17, top: 14, fontSize: 18, color: '#8d8a83'}}>Type / for skills</div><div style={{position: 'absolute', left: 14, bottom: 10}}><Ic n="plus" s={22} /></div><div style={{position: 'absolute', right: 16, bottom: 10, display: 'flex', gap: 22}}><Ic n="mic" s={22} /><Ic n="wave" s={22} /></div></div>
      {modal && <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.42)', opacity: ramp(f, SETT + 8, 6)}}>
        <div style={{position: 'absolute', left: 208, top: 34, width: 1024, height: 740, borderRadius: 16, background: '#fff', overflow: 'hidden'}}>
          <div style={{height: 46, borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', fontSize: 17, fontWeight: 700}}>Settings<Ic n="x" s={22} /></div>
          <div style={{position: 'absolute', left: 0, top: 46, width: 211, bottom: 0, borderRight: '1px solid #eee'}}>{SETI.map((t, i) => <div key={t} style={{position: 'absolute', left: 14, top: 22 + i * 42, width: 183, height: 36, boxSizing: 'border-box', padding: '0 14px', borderRadius: 9, display: 'flex', alignItems: 'center', fontSize: 17, fontWeight: 500, background: (priv ? i === 7 : i === 0) ? '#e8e6e0' : undefined}}>{t}</div>)}</div>
          <div style={{position: 'absolute', left: 228, top: 64, right: 26}}>
            {!priv ? <>{[240, 480, 420, 520, 380].map((w, i) => <div key={i} style={{height: 18, width: w, borderRadius: 9, background: '#eceae4', marginTop: 34}} />)}</> : <>
              <div style={{fontSize: 18, fontWeight: 700}}>Privacy</div><div style={{marginTop: 10, fontSize: 15, color: U.mute, lineHeight: 1.4}}>Anthropic believes in transparent data practices.</div>
              <div style={{marginTop: 34, fontSize: 18, fontWeight: 700}}>Preferences</div>
              {([['Location metadata', 'Allow Claude to use coarse location metadata (city/region)…', -1], ['Help improve our AI models', 'Allow the use of your chats and coding sessions to train and improve Anthropic AI models.', tog]] as const).map(([t, n, v]) => <div key={t} style={{marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 30, height: 62}}><div><div style={{fontSize: 17, fontWeight: 600}}>{t}</div><div style={{fontSize: 15, color: U.mute, marginTop: 4}}>{n}</div></div><CongTac on={v < 0 ? 0.5 : v} /></div>)}
              <div style={{marginTop: 40, fontSize: 18, fontWeight: 700}}>Your data</div>{['Export data', 'Shared chats', 'Shared artifacts', 'Uploaded files', 'Your feedback'].map((t) => <div key={t} style={{marginTop: 16, display: 'flex', justifyContent: 'space-between', fontSize: 16, alignItems: 'center'}}>{t}<div style={{padding: '6px 16px', borderRadius: 9, background: '#f0eee8', fontSize: 15}}>{t === 'Export data' ? t : 'Manage'}</div></div>)}</>}
          </div>
        </div>
      </div>}
    </div>
  );
};
// toạ độ trong cửa sổ: hàng công tắc
const HY = 350;

const DEN: [string, string, string, string, [string, number][]][] = [
  ['Đỏ', 'Dừng', U.red, 'Đỏ', [['Căn cước', at(7, 'căn')], ['Số thẻ', at(7, 'số')], ['Mật khẩu', at(7, 'mật')], ['Mã OTP', at(7, 'mã')], ['Bệnh án', at(7, 'bệnh')]]],
  ['Vàng', 'Che rồi mới gửi', AM, 'Vàng', [['Bảng lương', at(7, 'bảng')], ['Danh sách khách', at(7, 'danh')], ['Hợp đồng có tên đối tác', at(7, 'hợp')]]],
  ['Xanh', 'Đi', U.green, 'Xanh', [['Tài liệu đã công bố', at(7, 'tài')], ['Quy trình chung', at(7, 'quy')]]],
];
const CHAP = [['Câu hỏi', 1, 1], ['Dữ liệu đi đâu', 2, 3], ['Ba cài đặt', 4, 6], ['Đèn', 7, 8], ['Che', 9, 9], ['Đoán ngược', 10, 11], ['Không gửi', 12, 12], ['Lỡ gửi', 13, 14], ['Tự làm', 15, 15]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai7Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const w0 = st(4), w1 = en(5);
  const cam = [[w0, 1, 720, 405], [at(4, 'Bấm'), 1, 720, 405], [at(4, 'Bấm') + 18, 1.55, 330, 660], [SETT + 6, 1.55, 330, 660], [SETT + 26, 1, 720, 405], [HELP - 8, 1, 720, 405], [HELP + 14, 1.35, 820, HY], [NOSEE - 4, 1.35, 820, HY], [NOSEE + 14, 1, 720, 405], [at(5, 'bấm') - 4, 1, 720, 405], [at(5, 'bấm') + 14, 1.5, 1180, 180], [GHO + 14, 1.5, 1180, 180], [GHO + 34, 1, 720, 405]];
  const cur = [[w0, 760, 560], [at(4, 'tên'), 760, 560], [at(4, 'tên') + 26, 120, VH - 30], [SETT - 16, 120, VH - 30], [SETT, 100, VH - 226], [PRIV - 14, 100, VH - 226], [PRIV, 296, 34 + 46 + 22 + 7 * 42 + 18], [HELP, 296, 34 + 46 + 22 + 7 * 42 + 18], [HELP + 18, 1090, HY + 66], [OFF - 16, 1090, HY + 66], [OFF - 2, 1184, HY - 4], [st(5), 1184, HY], [st(5) + 20, 900, 560], [GHO - 18, 900, 560], [GHO, 1418, 24], [GHO + 40, 1418, 60]];
  const spots: Spot[] = [
    {x: 8, y: VH - 62, w: 269, h: 52, at: at(4, 'tên'), out: ACCT + 6, label: 'Tên tài khoản', n: '1', side: 'right'},
    {x: 222, y: 34 + 46 + 22 + 7 * 42, w: 183, h: 36, at: PRIV - 4, out: HELP - 14, label: 'Privacy', n: '2', side: 'right'},
    {x: 428, y: HY - 36, w: 786, h: 72, at: HELP + 6, out: NOSEE - 4, label: f >= OFF ? 'Đã tắt' : 'Công tắc huấn luyện', n: '3', side: 'bottom', color: f >= OFF ? U.teal : OR},
    {x: 1400, y: 4, w: 36, h: 36, at: at(5, 'bóng') - 4, out: GHO + 6, label: 'Bóng ma', side: 'left'},
    {x: 16, y: 8, w: 120, h: 30, at: GHO + 34, out: at(5, 'lịch') - 4, label: 'Nhãn Incognito', side: 'right'},
  ];
  const don = V(f, at(3, 'Tắt'), 12), knob = interpolate(f, [at(3, 'Bật') - 4, at(3, 'Bật') + 6], [0, 1], cl) * (1 - interpolate(f, [at(3, 'Tắt') - 4, at(3, 'Tắt') + 6], [0, 1], cl));
  const p12 = at(12, 'Email') - 6;
  const bay = interpolate(f, [at(6, 'cả'), at(6, 'cả') + 34], [0, 1], {...cl, easing: easeInOut});
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80}}><Fade at={8}><Nho size={28}>Bài 7 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={48}>Bảo mật và quyền riêng tư dữ liệu</H1></Fade></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 232, textAlign: 'center', opacity: V(f, 14)}}><Bang7 ten={at(1, 'xóa')} red={[at(1, 'lộ') + 8, 1e7, at(1, 'lộ') + 16, at(1, 'lộ')]} /></div>
            <Vien at={at(1, 'An')} out={at(1, 'Lumipath') - 4} x={960} y={730} c="#0e1628" size={56}>An toàn chưa?</Vien>
            <div style={{position: 'absolute', left: 360, top: 668, width: 1200, opacity: V(f, at(1, 'Lumipath') + 2) * (1 - V(f, at(1, 'Xóa', 1) - 6))}}><Hoi size={34}>{may(f, at(1, 'Lumipath') + 4, 'Với vai người ngoài công ty, hãy chỉ ra dòng nào vẫn có thể đoán ra là ai, vì sao, và cần che thêm gì.', 40)}</Hoi></div>
            <Vien at={at(1, 'lộ') + 18} out={at(1, 'Xóa', 1) - 6} x={960} y={846} c={U.red} size={42}>4 dòng, lộ 3</Vien>
            <Vien at={at(1, 'Xóa', 1)} x={960} y={760} c={U.red} size={58}>Xóa tên chưa phải là che</Vien>
          </Scene>

          {/* 2 */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 200, top: 90, width: 1520, height: 280}}>
              <div style={{position: 'absolute', left: 0, top: 10, width: 300, textAlign: 'center', opacity: V(f, st(2) + 6)}}><div style={{fontSize: 140}}>💻</div><H1 size={36}>Máy bạn</H1></div>
              <div style={{position: 'absolute', left: 320, top: 116, width: 860, height: 12, borderRadius: 6, background: '#d5dde8', opacity: V(f, st(2) + 10)}} />
              {f >= at(2, 'Bấm') && [0, 1, 2].map((i) => { const p = ((f - at(2, 'Bấm') + i * 22) % 66) / 66; return <div key={i} style={{position: 'absolute', left: 320 + 820 * p, top: 98, padding: '6px 16px', borderRadius: 14, background: U.teal, opacity: Math.sin(p * Math.PI)}}><Ic n="chat" s={30} c="#fff" w={2} /></div>; })}
              <div style={{position: 'absolute', left: 1200, top: 10, width: 320, textAlign: 'center', opacity: V(f, at(2, 'máy'))}}><div style={{fontSize: 140}}>🗄️</div><H1 size={36}>Máy chủ Anthropic</H1></div>
            </div>
            <Vien at={at(2, 'tùy')} out={at(2, 'Free') - 6} x={960} y={450} c={U.teal} size={44}>Tùy loại tài khoản</Vien>
            <Vien at={at(2, 'tùy', 1)} out={at(2, 'Free') - 6} x={960} y={560} c={U.red} size={44}>✗ Không tùy giá gói</Vien>
            <Khoi x={120} y={400} w={980} h={440} at={at(2, 'Free') - 4} c={U.blue}><H1 size={40} c={U.blue}>Tài khoản cá nhân</H1><div style={{display: 'flex', gap: 18, marginTop: 24}}>{['Free', 'Pro', 'Max', 'Ultra'].map((t) => <div key={t} style={{flex: 1, padding: '18px 0', textAlign: 'center', borderRadius: 20, background: '#e8f1fb', opacity: V(f, at(2, t)), transform: `scale(${S(f, at(2, t))})`}}><H1 size={40} c={U.blue}>{t}</H1></div>)}</div><div style={{marginTop: 26, opacity: V(f, at(2, 'chung'))}}><H1 size={38}>Chung một cách xử lý dữ liệu</H1></div><div style={{marginTop: 16, opacity: V(f, at(2, 'Trả', 1))}}><H1 size={36} c={OR}>Trả thêm = thêm lượt dùng, không thêm bảo mật</H1></div></Khoi>
            <Khoi x={1140} y={400} w={660} h={440} at={at(2, 'Team')} c={PUR}><H1 size={40} c={PUR}>Doanh nghiệp</H1><div style={{display: 'flex', gap: 18, marginTop: 24}}>{['Team', 'Enterprise'].map((t) => <div key={t} style={{flex: 1, padding: '18px 0', textAlign: 'center', borderRadius: 20, background: '#efebfc'}}><H1 size={38} c={PUR}>{t}</H1></div>)}</div><div style={{marginTop: 26, opacity: V(f, at(2, 'mặc'))}}><H1 size={38}>Mặc định không dùng để huấn luyện</H1></div></Khoi>
          </Scene>

          {/* 3 công tắc */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 88, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40}}><H1 size={48}>Help improve our AI models</H1><CongTac on={knob} s={3.4} /></div>
            <Khoi x={120} y={220} w={820} h={310} at={at(3, 'Bật')} c={OR} style={{filter: don > 0.5 ? 'saturate(0.4)' : undefined}}><H1 size={42} c={OR}>Bật</H1><div style={{marginTop: 14}}>{([['Có thể dùng để huấn luyện', at(3, 'huấn')], ['Lưu tới 5 năm', at(3, 'năm')], ['Ở dạng đã tách danh tính', at(3, 'tách')]] as const).map(([t, a]) => <div key={t} style={{display: 'flex', gap: 16, alignItems: 'center', marginTop: 10, opacity: V(f, a)}}><So n="•" c={OR} s={36} /><H1 size={36}>{t}</H1></div>)}</div></Khoi>
            <Khoi x={980} y={220} w={820} h={310} at={at(3, 'Tắt')} c={U.teal}><H1 size={42} c={U.teal}>Tắt</H1><div style={{marginTop: 14}}>{([['Không dùng cho các lần huấn luyện sau', at(3, 'không'), U.teal, '✓'], ['Nhưng tắt ≠ không lưu', at(3, 'Nhưng'), U.red, '!']] as const).map(([t, a, c, n]) => <div key={t} style={{display: 'flex', gap: 16, alignItems: 'center', marginTop: 16, opacity: V(f, a)}}><So n={n} c={c} s={40} /><H1 size={33} c={c === U.red ? U.red : U.ink} style={{whiteSpace: 'nowrap'}}>{t}</H1></div>)}</div></Khoi>
            <div style={{position: 'absolute', left: 160, top: 610, width: 1600, opacity: V(f, at(3, 'lịch') - 6)}}>
              <div style={{position: 'absolute', left: 0, top: 70, width: 1600, height: 18, borderRadius: 9, background: '#d5dde8'}} />
              <div style={{position: 'absolute', left: 0, top: 70, width: 900 * V(f, at(3, 'lịch'), 30), height: 18, borderRadius: 9, background: U.blue}} /><div style={{position: 'absolute', left: 900, top: 70, width: 500 * V(f, at(3, 'Xóa', 1), 40), height: 18, background: U.amber}} />
              <div style={{position: 'absolute', left: 220, top: 10, opacity: V(f, at(3, 'lịch'))}}><H1 size={36} c={U.blue}>Nằm trong lịch sử trò chuyện</H1></div>
              <div style={{position: 'absolute', left: 878, top: 56, width: 46, height: 46, borderRadius: 23, background: U.red, opacity: V(f, at(3, 'xóa'))}} /><div style={{position: 'absolute', left: 800, top: 116, width: 200, textAlign: 'center', opacity: V(f, at(3, 'xóa'))}}><H1 size={36} c={U.red}>Bạn xóa</H1></div>
              <div style={{position: 'absolute', left: 1010, top: 10, opacity: V(f, at(3, 'trong', 1))}}><H1 size={36} c={OR}>trong vòng 30 ngày</H1></div>
              <div style={{position: 'absolute', left: 1378, top: 56, width: 46, height: 46, borderRadius: 23, background: U.teal, opacity: V(f, at(3, 'ba'))}} /><div style={{position: 'absolute', left: 1221, top: 116, width: 360, textAlign: 'center', opacity: V(f, at(3, 'ba'))}}><H1 size={36} c={U.teal}>Gỡ khỏi hệ thống</H1></div>
            </div>
            <div style={{position: 'absolute', left: 160, right: 160, top: 826, textAlign: 'center', opacity: V(f, at(3, 'Xóa', 1))}}><Nho size={23}>Theo Trung tâm quyền riêng tư của Anthropic, đọc ngày 25/11/2026. Nội dung bị gắn cờ vi phạm có thể lưu lâu hơn.</Nho></div>
          </Scene>

          {/* 4, 5 cửa sổ */}
          <Scene from={w0} to={w1}>
            <Cua win={[[w0, 0.96, 0, 0, 0, 0], [w0 + 30, 0.96, 0, 0, 0, 0]]} cam={cam} cur={cur} hide={[[GHO + 44, 1e7]]} clicks={[ACCT, SETT, PRIV, OFF, GHO]} spots={spots} url="Màn hình mô phỏng claude.ai, do Lumipath vẽ lại"><App7 /></Cua>
            <Noi at={NOSEE} out={en(4) - 8} x={420} y={560} w={1080} pad="26px 34px"><H1 size={40} c={PUR}>Không thấy dòng này?</H1><div style={{opacity: V(f, at(4, 'thường'))}}><H1 size={36}>Thường là tài khoản công ty, quản trị viên quyết định.</H1></div></Noi>
            <div style={{position: 'absolute', left: 330, top: 560, width: 1260, display: 'flex', gap: 22, justifyContent: 'center'}}>{([['Không vào lịch sử', 'lịch'], ['Không vào bộ nhớ', 'bộ'], ['Không huấn luyện', 'huấn']] as const).map(([t, w]) => <div key={t} style={{padding: '18px 28px', borderRadius: 22, background: '#e6f5f2', boxShadow: '0 14px 34px rgba(20,40,80,0.18)', opacity: V(f, at(5, w)), transform: `scale(${S(f, at(5, w))})`}}><H1 size={33} c={U.teal} style={{whiteSpace: 'nowrap'}}>✓ {t}</H1></div>)}</div>
            <div style={{position: 'absolute', left: 330, top: 670, width: 1260, display: 'flex', gap: 22, justifyContent: 'center'}}>{([['Vẫn giữ 30 ngày', at(5, 'vẫn')], ['Tài khoản công ty: xuất dữ liệu vẫn thấy', at(5, 'chủ')]] as const).map(([t, a]) => <div key={t} style={{padding: '18px 28px', borderRadius: 22, background: '#fdecec', boxShadow: '0 14px 34px rgba(20,40,80,0.18)', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={33} c={U.red} style={{whiteSpace: 'nowrap'}}>! {t}</H1></div>)}</div>
            <Vien at={at(5, 'Ẩn', 1)} x={960} y={828} c="#0e1628" size={46}>Ẩn danh không phải két sắt</Vien>
          </Scene>

          {/* 6 ngón cái */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 88}}><H1 size={50}>Cài đặt 3 · <span style={{color: OR}}>Nút ngón tay cái</span></H1></div>
            <div style={{position: 'absolute', left: 160 + 620 * bay, top: 200 + 40 * Math.sin(bay * Math.PI) * -2, width: 620, transform: `scale(${1 - 0.5 * bay}) rotate(${6 * bay}deg)`, transformOrigin: '100% 50%'}}><div style={{padding: 34, borderRadius: 30, background: '#fff', boxShadow: '0 24px 60px rgba(20,40,80,0.18)', opacity: V(f, st(6) + 6)}}><H1 size={34}>Cả cuộc trò chuyện</H1>{[0, 1, 2].map((i) => <React.Fragment key={i}><div style={{marginTop: 22, marginLeft: 180, height: 46, borderRadius: 18, background: U.bubble}} /><div style={{marginTop: 16, height: 18, borderRadius: 9, background: '#e8edf3', width: 440}} /><div style={{marginTop: 10, height: 18, borderRadius: 9, background: '#e8edf3', width: 340}} /></React.Fragment>)}</div></div>
            <div style={{position: 'absolute', left: 160, top: 690, width: 620, display: 'flex', justifyContent: 'center', gap: 60, opacity: V(f, at(6, 'ngón'))}}>{([['👍', 'thích', 0], ['👎', 'thích', 1]] as const).map(([e, w, k]) => { const a = at(6, w, k); return <div key={k} style={{fontSize: 120, transform: `scale(${1 + 0.35 * (V(f, a, 6) - V(f, a + 8, 10))})`}}>{e}</div>; })}</div>
            <div style={{position: 'absolute', left: 1200, top: 260, width: 560, textAlign: 'center', opacity: V(f, at(6, 'cả') - 8)}}><div style={{fontSize: 200}}>🗄️</div><div style={{opacity: V(f, at(6, 'năm')), transform: `scale(${S(f, at(6, 'năm'))})`, padding: '16px 34px', borderRadius: 24, background: OR, display: 'inline-block'}}><H1 size={52} c="#fff">Lưu tới 5 năm</H1></div></div>
            <div style={{position: 'absolute', left: 900, top: 700, width: 900, textAlign: 'center', opacity: V(f, at(6, 'đừng') - 14), transform: `scale(${S(f, at(6, 'đừng') - 14)})`}}><div style={{padding: '22px 34px', borderRadius: 26, background: U.red, display: 'inline-block'}}><H1 size={46} c="#fff">Có dữ liệu thật: đừng bấm</H1></div></div>
            <div style={{position: 'absolute', left: 900, top: 832, width: 900, textAlign: 'center', opacity: V(f, at(6, 'năm'))}}><Nho size={22}>Hình minh họa. Vị trí nút phản hồi tùy phiên bản Claude.</Nho></div>
          </Scene>

          {/* 7 đèn */}
          <Scene from={st(7)} to={en(7)}>
            {f < at(7, 'Trước') + 10 && <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: 1 - V(f, at(7, 'Trước') - 4, 10)}}><H1 size={52}>Ba cài đặt chỉ <span style={{color: OR}}>giảm</span> rủi ro</H1><div style={{marginTop: 30, opacity: V(f, at(7, 'Lớp')), transform: `scale(${S(f, at(7, 'Lớp'))})`}}><H1 size={64} c={U.teal}>Lớp chắc nhất: thứ bạn không gửi</H1></div></div>}
            <div style={{position: 'absolute', left: 130, top: 110, width: 280, height: 760, borderRadius: 60, background: '#26344d', boxShadow: '0 30px 70px rgba(20,40,80,0.3)', opacity: V(f, at(7, 'nhìn') - 6), transform: `translateY(${(1 - S(f, at(7, 'nhìn') - 6)) * 60}px)`}}>{DEN.map(([, , c, w], i) => { const a = at(7, w); const nx = i < 2 ? at(7, DEN[i + 1][3]) : 1e7; const on = V(f, a, 6) * (1 - 0.65 * V(f, nx, 8)); return <div key={i} style={{position: 'absolute', left: 50, top: 46 + i * 232, width: 180, height: 180, borderRadius: 90, background: c, opacity: 0.22 + 0.78 * on, boxShadow: `0 0 ${80 * on}px ${c}`}} />; })}</div>
            {DEN.map(([t, n, c, w, it], i) => <div key={t} style={{position: 'absolute', left: 470, top: 110 + i * 258, width: 1330, height: 240, boxSizing: 'border-box', padding: '24px 34px', borderRadius: 30, background: '#fff', borderLeft: `16px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.14)', opacity: V(f, at(7, w)), transform: `translateX(${(1 - S(f, at(7, w))) * 70}px)`}}><H1 size={44} c={c}>{t}: {n}</H1><div style={{display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 20}}>{it.map(([x, a]) => <div key={x} style={{padding: '12px 26px', borderRadius: 18, background: '#f2f5f9', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={36}>{x}</H1></div>)}</div></div>)}
          </Scene>

          {/* 8 bốn món */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 88, textAlign: 'center'}}><H1 size={54}>Đèn gì?</H1></div>
            {([['🏷️', 'Giá bán đã niêm yết', at(8, 'Giá'), at(8, 'Xanh'), U.green, 'Xanh'], ['📦', 'Giá nhập từng nhà cung cấp', at(8, 'Giá', 1), at(8, 'Vàng'), AM, 'Vàng'], ['📷', 'Ảnh căn cước nhân viên', at(8, 'Ảnh'), at(8, 'Đỏ'), U.red, 'Đỏ'], ['📇', 'Danh sách khách có số điện thoại', at(8, 'Danh'), at(8, 'Vàng', 1), AM, 'Vàng']] as const).map(([e, t, a, b, c, n], i) => { const on = V(f, b, 8); return <div key={t} style={{position: 'absolute', left: 120 + i * 430, top: 200, width: 400, height: 400, boxSizing: 'border-box', padding: '30px 24px', textAlign: 'center', borderRadius: 32, background: '#fff', borderTop: `14px solid ${on > 0.2 ? c : '#d5dde8'}`, boxShadow: on > 0.2 ? `0 24px 60px ${c}55` : '0 20px 50px rgba(20,40,80,0.14)', opacity: V(f, a), transform: `translateY(${(1 - S(f, a)) * 50}px)`}}><div style={{fontSize: 96}}>{e}</div><H1 size={36} style={{minHeight: 94}}>{t}</H1><div style={{marginTop: 18, display: 'inline-block', padding: '8px 40px', borderRadius: 999, background: on > 0.2 ? c : '#eef1f5', transform: `scale(${on > 0.2 ? S(f, b) : 1})`}}><H1 size={40} c={on > 0.2 ? '#fff' : '#9aa5b1'}>{on > 0.2 ? n : '?'}</H1></div></div>; })}
            <Khoi x={220} y={640} w={1480} h={150} at={at(8, 'Phân')} c="#0e1628"><div style={{textAlign: 'center'}}><H1 size={37} style={{whiteSpace: 'nowrap', lineHeight: 2}}>📰 “Đoạn này lên báo ngày mai, công ty tôi có gặp rắc rối không?”</H1></div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 816, textAlign: 'center', opacity: V(f, at(8, 'Xếp'))}}><H1 size={42} c={U.red}>Xếp theo hậu quả nếu lộ</H1></div>
          </Scene>

          {/* 9 che bốn thao tác */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 84, display: 'flex', alignItems: 'center', gap: 30}}><H1 size={50}>Che một dòng, bốn thao tác</H1><div style={{padding: '8px 24px', borderRadius: 999, background: U.blue, opacity: V(f, at(9, 'bản'))}}><H1 size={30} c="#fff">Trên bản sao: File → Save As</H1></div></div>
            {([['Trước', '#9aa5b1', 190], ['Sau', U.teal, 420]] as const).map(([t, c, y], r) => <div key={t} style={{position: 'absolute', left: 120, top: y, width: 1680, height: 190, boxSizing: 'border-box', borderRadius: 26, background: '#fff', borderLeft: `14px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.14)', opacity: V(f, st(9) + 6 + r * 8), fontFamily: FONT}}>
              <div style={{position: 'absolute', left: 30, top: 16}}><H1 size={30} c={c}>{t}</H1></div>
              {([['Họ tên', 'Nguyễn Thị Hoa', 'NV01', at(9, 'Thay'), 30, 350], ['Số điện thoại', '0900 000 123', '(xóa cột)', at(9, 'Xóa'), 380, 290], ['Chi nhánh', 'Đà Nẵng', 'Đà Nẵng', -1, 680, 220], ['Lương', '12.350.000', '12.000.000', at(9, 'Làm'), 900, 260], ['Ghi chú', 'Chị Hoa xin nghỉ thai sản', 'Nghỉ dài ngày', at(9, 'viết'), 1170, 480]] as const).map(([h, b, s, a, x, w], j) => { const on = a > 0 ? V(f, a, 8) : 0; const txt = r === 0 ? b : on > 0.5 || a < 0 ? s : b; return <div key={h} style={{position: 'absolute', left: x, top: 64, width: w}}><Nho size={24}>{h}</Nho><div style={{display: 'inline-block', marginTop: 6, padding: '6px 12px', marginLeft: -12, borderRadius: 14, background: r === 1 && on > 0.5 ? '#e6f5f2' : undefined, boxShadow: r === 1 && on > 0.5 ? `0 0 0 4px ${U.teal}` : undefined, transform: r === 1 && a > 0 && f >= a ? `scale(${0.8 + 0.2 * S(f, a)})` : undefined, transformOrigin: '0 50%'}}><H1 size={34} c={r === 1 && on > 0.5 ? (j === 1 ? '#9aa5b1' : U.teal) : U.ink} style={{whiteSpace: 'nowrap', textDecoration: r === 0 && on > 0.5 ? 'line-through' : undefined}}>{txt}</H1></div></div>; })}
            </div>)}
            <div style={{position: 'absolute', left: 120, right: 120, top: 660, display: 'flex', gap: 24}}>{([['Thay tên bằng mã', 'Thay', U.teal], ['Xóa cột không cần', 'Xóa', U.blue], ['Làm tròn số', 'Làm', PUR], ['Viết lại ghi chú', 'viết', OR]] as const).map(([t, w, c], i) => <div key={t} style={{flex: 1, padding: '24px 22px', borderRadius: 24, background: '#fff', borderTop: `10px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.13)', display: 'flex', alignItems: 'center', gap: 16, opacity: 0.3 + 0.7 * V(f, at(9, w))}}><So n={i + 1} c={c} s={50} /><H1 size={34} style={{whiteSpace: 'nowrap'}}>{t}</H1></div>)}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 812, textAlign: 'center', opacity: V(f, at(9, 'bảng'))}}><H1 size={36} c={U.red}>🔒 Bảng đối chiếu NV01 = ai: giữ ở máy, không gửi lên</H1></div>
          </Scene>

          {/* 10 vì sao lộ */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><Bang7 h={74} red={[at(10, 'Dòng', 2), 1e7, at(10, 'Dòng', 3), at(10, 'Dòng', 1)]} o={{'3-4': at(10, 'còn'), '0-1': at(10, 'Đà'), '0-2': at(10, 'kế'), '2-2': at(10, 'giám')}} /></div>
            {([['Dòng 4', 'Số điện thoại chỉ thẳng một người', at(10, 'còn'), U.red], ['Dòng 1', 'Đà Nẵng + kế toán duy nhất = tổ hợp hiếm', at(10, 'ghép'), OR], ['Dòng 3', 'Mỗi chi nhánh chỉ có một giám đốc', at(10, 'giám'), PUR]] as const).map(([t, x, a, c], i) => <div key={t} style={{position: 'absolute', left: 120 + i * 570, top: 520, width: 540, height: 220, boxSizing: 'border-box', padding: '24px 30px', borderRadius: 28, background: '#fff', borderTop: `12px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.15)', opacity: V(f, a), transform: `translateY(${(1 - S(f, a)) * 40}px)`}}><H1 size={36} c={c}>{t}</H1><H1 size={38}>{x}</H1></div>)}
            <Vien at={at(10, 'Và')} x={960} y={800} c="#0e1628" size={42}>Bảng quá ít dòng: che mấy cũng khó kín</Vien>
            <div style={{position: 'absolute', left: 0, right: 0, top: 866, textAlign: 'center'}}><Nho size={22}>Theo câu trả lời thật của Claude (Sonnet 5.5, 24/11/2026). Dữ liệu hư cấu.</Nho></div>
          </Scene>

          {/* 11 gộp */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 92, width: 860, opacity: V(f, st(11) + 6)}}><div style={{borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 60px rgba(20,40,80,0.18)', fontFamily: FONT}}>{[['Nhóm', 'Vùng', 'Số người', 'Lương trung bình'], ['A', 'Miền Bắc', '9', '11.000.000'], ['B', 'Miền Trung', '6', '10.500.000'], ['C', 'Miền Nam', '12', '11.500.000']].map((r, i) => { const hl = i === 2 ? V(f, at(11, 'sáu')) : 0; return <div key={i} style={{display: 'flex', height: 82, background: i === 0 ? '#e9eef4' : hl > 0.3 ? '#fff4dc' : '#fff', boxShadow: hl > 0.3 ? `inset 10px 0 0 ${U.amber}` : undefined, borderTop: i ? '2px solid #eef1f5' : undefined, opacity: i ? V(f, at(11, 'gộp') + i * 7) : 1}}>{r.map((x, j) => <div key={j} style={{width: [120, 250, 190, 300][j], display: 'flex', alignItems: 'center', justifyContent: j > 1 ? 'flex-end' : 'flex-start', padding: '0 24px', boxSizing: 'border-box', fontSize: i ? 35 : 29, fontWeight: i ? 500 : 700, whiteSpace: 'nowrap'}}>{x}</div>)}</div>; })}</div></div>
            <div style={{position: 'absolute', left: 120, top: 452, width: 860, textAlign: 'center', opacity: V(f, at(11, 'Mỗi'))}}><H1 size={37} c={U.teal} style={{whiteSpace: 'nowrap'}}>Mỗi dòng là một nhóm, không phải một người</H1></div>
            <Khoi x={1030} y={92} w={770} h={440} at={at(11, 'Claude')} c={U.teal} dx={50}><Nho size={24}>Claude đoán lại (câu trả lời thật, trích)</Nho><Dap size={38} mt={14}>“<To a={at(11, 'không', 1)} c="#0f9f8f">Không dòng nào lộ trực tiếp lương một người</To>, vì mỗi dòng chỉ có trung bình của cả nhóm.”</Dap><Dap size={34} o={V(f, at(11, 'sáu'))}><To a={at(11, 'sáu')} c="#f2b544">B (6 người)</To>, rủi ro “Cao nhất”: “Nhóm nhỏ nhất.” Nên “Gộp nhóm B với vùng khác”.</Dap></Khoi>
            <div style={{position: 'absolute', left: 120, top: 590, width: 1680, height: 250, boxSizing: 'border-box', padding: '30px 40px', borderRadius: 30, background: '#fff8e6', border: `5px solid ${U.amber}`, display: 'flex', alignItems: 'center', gap: 40, opacity: V(f, at(11, 'Mẹo')), transform: `scale(${S(f, at(11, 'Mẹo'))})`}}><div style={{fontSize: 110}}>💡</div><div><H1 size={44}>Nhờ đoán ngược: dùng <span style={{color: U.teal}}>dữ liệu giả cùng kiểu</span></H1><div style={{opacity: V(f, at(11, 'Đừng'))}}><H1 size={42} c={U.red}>✗ Đừng gửi bảng thật đang che dở</H1></div></div></div>
          </Scene>

          {/* 12 gửi cấu trúc */}
          <Scene from={st(12)} to={p12}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={52}>Gửi <span style={{color: U.teal}}>cấu trúc</span>, không gửi <span style={{color: U.red}}>dữ liệu</span></H1></div>
            <Khoi x={120} y={190} w={780} h={300} at={at(12, 'tên')} c={U.blue}><Nho size={26}>Bạn gửi: chỉ tên cột</Nho><div style={{display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 18}}>{['Họ tên', 'Số điện thoại', 'Chi nhánh', 'Lương cơ bản', 'Ngày vào làm'].map((t, i) => <div key={t} style={{padding: '10px 24px', borderRadius: 16, background: '#e8f1fb', opacity: V(f, at(12, 'tên') + i * 5)}}><H1 size={34} c={U.blue}>{t}</H1></div>)}</div></Khoi>
            <Khoi x={120} y={530} w={780} h={300} at={at(12, 'công')} c={U.teal}><Nho size={26}>Claude trả về (thật, trích)</Nho><div style={{marginTop: 18, padding: '20px 24px', borderRadius: 18, background: '#0e1628', color: '#7ee0d3', fontFamily: 'Consolas, monospace', fontSize: 31, whiteSpace: 'nowrap'}}>{may(f, at(12, 'công') + 4, '=AVERAGEIF($C$2:$C$31,G2,$D$2:$D$31)', 34)}</div><div style={{marginTop: 18}}><H1 size={32}>Lương trung bình theo chi nhánh</H1></div></Khoi>
            <div style={{position: 'absolute', left: 960, top: 190, width: 840, height: 640, borderRadius: 28, background: '#fff', boxShadow: '0 24px 60px rgba(20,40,80,0.18)', overflow: 'hidden', opacity: V(f, at(12, 'Dán') - 10), fontFamily: FONT}}>
              <div style={{height: 64, background: '#1f7a4d', display: 'flex', alignItems: 'center', padding: '0 26px'}}><H1 size={30} c="#fff">Bảng lương (ở máy bạn)</H1></div>
              {[['', 'G', 'H'], ['1', 'Chi nhánh', 'Lương TB'], ['2', 'Hà Nội', ''], ['3', 'Đà Nẵng', ''], ['4', 'TP.HCM', '']].map((r, i) => <div key={i} style={{display: 'flex', height: 80, borderTop: '2px solid #e3e9ef'}}>{r.map((x, j) => <div key={j} style={{width: j ? 360 : 90, borderRight: '2px solid #e3e9ef', display: 'flex', alignItems: 'center', justifyContent: j ? 'flex-start' : 'center', padding: j ? '0 24px' : 0, boxSizing: 'border-box', background: i === 0 || j === 0 ? '#f0f3f6' : i === 1 ? '#e9f5ee' : j === 2 && f >= at(12, 'Dán') + (i - 2) * 8 ? '#e6f5f2' : '#fff', fontSize: 34, fontWeight: i < 2 ? 700 : 500}}>{j === 2 && i > 1 && f >= at(12, 'Dán') + (i - 2) * 8 ? '●●.●●●.●●●' : x}</div>)}</div>)}
              <div style={{padding: '22px 30px', opacity: V(f, at(12, 'Không', 1))}}><H1 size={40} c={U.teal}>🔒 Không dòng lương nào rời máy</H1></div>
            </div>
          </Scene>
          <Scene from={p12} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Email cũng vậy: che rồi vẫn viết được</H1></div>
            <Khoi x={120} y={180} w={760} h={400} at={p12 + 6} c={U.blue}><Nho size={26}>Bạn gửi</Nho><div style={{marginTop: 18}}><Hoi size={36}>Khách (anh B.) mua tủ lạnh, giao trễ 5 ngày so với hẹn, rất bực (…). Viết email xin lỗi (…). Chỗ nào cần thông tin thật thì để trong ngoặc vuông.</Hoi></div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 610, width: 760, display: 'flex', gap: 20}}>{([['✗ Tên', at(12, 'Không', 2)], ['✗ Số điện thoại', at(12, 'không', 3)]] as const).map(([t, a]) => <div key={t} style={{flex: 1, padding: '22px 0', textAlign: 'center', borderRadius: 22, background: '#fdecec', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={38} c={U.red}>{t}</H1></div>)}</div>
            <Khoi x={930} y={180} w={870} h={640} at={at(12, 'Claude')} c={U.teal} dx={50}><Nho size={26}>Claude viết (thật, trích)</Nho><Dap size={36} mt={14}>Kính gửi anh B.,<br />Chúng tôi chân thành xin lỗi vì đơn hàng tủ lạnh <To a={at(12, 'Tên', 2)} c="#f2b544">[mã đơn hàng]</To> giao trễ 5 ngày so với hẹn (…). Đây hoàn toàn là lỗi của chúng tôi.<br />(…) Anh vui lòng liên hệ <To a={at(12, 'Tên', 2)} c="#f2b544">[tên người phụ trách]</To> qua <To a={at(12, 'Tên', 2)} c="#f2b544">[số điện thoại/email]</To> để chúng tôi xử lý ngay.</Dap><div style={{marginTop: 26, opacity: V(f, at(12, 'Tên', 2)), transform: `scale(${S(f, at(12, 'Tên', 2))})`, transformOrigin: '0 50%'}}><H1 size={42} c={OR}>✍️ Tên thì bạn tự điền ở máy</H1></div></Khoi>
          </Scene>

          {/* 13 lỡ gửi */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={60}>Lỡ gửi rồi thì sao?</H1></div>
            {([['🔑', 'Đổi mật khẩu ngay', 'nếu lỡ gửi mật khẩu', at(13, 'mật'), U.red], ['🗑️', 'Xóa cuộc trò chuyện', 'gỡ trong vòng 30 ngày', at(13, 'xóa'), U.blue], ['📣', 'Báo người phụ trách', 'dữ liệu ở công ty', at(13, 'báo'), U.teal]] as const).map(([e, t, n, a, c], i) => <div key={t} style={{position: 'absolute', left: 120 + i * 570, top: 220, width: 540, height: 360, boxSizing: 'border-box', padding: 30, textAlign: 'center', borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 60px rgba(20,40,80,0.16)', opacity: V(f, a), transform: `translateY(${(1 - S(f, a)) * 50}px)`}}><div style={{fontSize: 110}}>{e}</div><H1 size={44} c={c}>{i + 1}. {t}</H1><Nho size={32}>{n}</Nho></div>)}
            <div style={{position: 'absolute', left: 220, top: 640, width: 1480, boxSizing: 'border-box', padding: '30px 40px', borderRadius: 28, background: '#fff8e6', border: `5px solid ${U.amber}`, textAlign: 'center', opacity: V(f, at(13, 'Cũng')), transform: `scale(${S(f, at(13, 'Cũng'))})`}}><H1 size={46}>🔗 Chia sẻ link = chia sẻ <span style={{color: U.red}}>mọi thứ trong đó</span></H1><div style={{opacity: V(f, at(13, 'mọi', 1))}}><H1 size={36} c="#5f6b7a">kể cả file đính kèm</H1></div></div>
          </Scene>

          {/* 14 kết */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', transform: 'scale(0.86)', transformOrigin: '50% 0'}}><Bang7 h={70} red={[st(14) + 6, 1e7, st(14) + 6, st(14) + 6]} /></div>
            <Vien at={at(14, 'Chưa', 1)} x={960} y={300} c={U.red} size={90}>Chưa!</Vien>
            <div style={{position: 'absolute', left: 120, right: 120, top: 530, display: 'flex', gap: 40}}>{([['🕵️', 'Người ngoài đoán không ra ai', at(14, 'đoán') - 14, U.blue], ['🔒', 'Tốt hơn: chưa từng rời máy bạn', at(14, 'hoặc'), U.teal]] as const).map(([e, t, a, c]) => <div key={t} style={{flex: 1, padding: '30px 36px', borderRadius: 30, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 60px rgba(20,40,80,0.16)', display: 'flex', alignItems: 'center', gap: 30, opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 110}}>{e}</div><H1 size={48} c={c}>{t}</H1></div>)}</div>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>{([['Kiểm công tắc', 'Settings → Privacy', at(15, 'Một')], ['Xếp đèn từng cột', 'Chọn một file công việc', at(15, 'Hai')], ['Che bốn thao tác', 'Trên bản sao, nhờ đồng nghiệp đoán thử', at(15, 'Ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}</div>
            <Fade at={at(15, 'Hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 670, textAlign: 'center'}}><H1 size={44} c={U.teal}>Tiếp theo → Bài 8: Viết prompt hiệu quả</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 780, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: C.muted, opacity: V(f, at(15, 'tám'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Thông tin lưu dữ liệu theo trang trợ giúp của Anthropic, đọc ngày 25/11/2026, có thể thay đổi.<br />Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 24–25/11/2026, có rút gọn. Mọi tên và số điện thoại đều hư cấu.</div>
          </Scene>

          <Buoc at={st(2) + 4} out={en(3) - 6} n="?" text="Dữ liệu đi đâu" />
          <Buoc at={st(4) + 4} out={en(4) - 6} n="1" text="Công tắc huấn luyện" />
          <Buoc at={st(5) + 4} out={en(5) - 6} n="2" text="Chat ẩn danh" />
          <Buoc at={st(6) + 4} out={en(6) - 6} n="3" text="Ngón tay cái" />
          <Buoc at={st(7) + 4} out={en(8) - 6} n="🚦" text="Đèn giao thông" />
          <Buoc at={st(9) + 4} out={en(9) - 6} n="4" text="Che dữ liệu" />
          <Buoc at={st(10) + 4} out={en(11) - 6} n="🔍" text="Đoán ngược" />
          <Buoc at={st(12) + 4} out={en(12) - 6} n="🔒" text="Không gửi dữ liệu" />
          {/* CANH-MOI: cảnh 15 của bản 2: áp dụng (ảnh công tắc có sẵn của bài) */}
          <Scene from={st0(15)} to={en0(15)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st0(15) + 4)}}><H1 size={52}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, width: 960, height: 600, borderRadius: 24, overflow: 'hidden', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, at0(15, 'settings'))}}><Img src={staticFile('bai7/03-cong-tac-huan-luyen.webp')} style={{width: 960, display: 'block'}} /></div>
            <div style={{position: 'absolute', left: 1130, right: 100, top: 200, display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT}}>
              {([['1', 'Settings → Privacy', 'bật hay tắt Help improve our AI models', at0(15, 'settings')], ['2', 'Ba loại file hay gửi Claude', 'liệt kê ra giấy', at0(15, 'liệt')], ['3', 'Ghi sẵn cột xóa, cột thay mã', 'trước khi dán', at0(15, 'xóa')]] as const).map(([n, t, s2, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><The a={a} c={U.teal} n={n} t={t} s={s2} size={34} ss={26} /></div>
              ))}
            </div>
          </Scene>
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: name === 'Tự làm' ? st0(15) : st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
