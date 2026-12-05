// Video bài 11 "Claude với Excel và số liệu": hơn năm triệu đi đâu; công thức thật; dọn bảng nhập tay; rà công thức; kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {The as TheK} from './Kho';
import {Background, Scene} from '../components/Stage';
import {C, FONT} from '../lib/tokens';
import {cl} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, may, OR, PUR, S, So, To, V} from './Khung';
import voJ from '../vo11.json';
import tlJ from '../timeline11.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10, 10: 11, 11: 12, 12: 13, 13: 14, 14: 15, 15: 17};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);
const RED = '#e5484d', TEAL = '#0f9f8f', YEL = '#f2b544', BLU = '#2b7fd4', TIM = '#6a4fd8', XL = '#1d7a46';
const vnd = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- bảng tính vẽ lại ----------
type O = {bg?: string; c?: string; b?: boolean; bd?: string; st?: boolean; op?: number; t?: React.ReactNode};
const Sheet: React.FC<{x: number; y: number; w: number; cols: number[]; rows: string[][]; rh?: number; fs?: number; op?: number; fx?: React.ReactNode; ten?: string; tabs?: [string, boolean][]; o?: (r: number, c: number) => O | undefined; right?: number[]; start?: number}> = ({x, y, w, cols, rows, rh = 46, fs = 28, op = 1, fx, ten, tabs, o, right = [], start = 1}) => {
  const tot = cols.reduce((a, b) => a + b, 0); const L = 'ABCDEFGH';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, borderRadius: 18, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.2)', opacity: op, fontFamily: FONT, color: U.ink}}>
      {ten && <div style={{background: XL, color: '#fff', padding: '8px 22px', fontWeight: 700, fontSize: 25}}>{ten}</div>}
      {fx !== undefined && <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '8px 18px', borderBottom: '2px solid #e2e8ee', fontSize: 29, minHeight: 44}}><span style={{color: XL, fontWeight: 700, fontStyle: 'italic'}}>fx</span><span style={{fontFamily: 'Consolas, monospace'}}>{fx}</span></div>}
      <div style={{display: 'flex', background: '#eef2f5', fontSize: 22, color: '#5f6b7a'}}><div style={{width: 52}} />{cols.map((cw, i) => <div key={i} style={{width: ((w - 52) * cw) / tot, textAlign: 'center', padding: '3px 0'}}>{L[i]}</div>)}</div>
      {rows.map((r, i) => <div key={i} style={{display: 'flex', borderTop: '1px solid #e2e8ee', height: rh}}><div style={{width: 52, background: '#eef2f5', textAlign: 'center', fontSize: 21, color: '#5f6b7a', lineHeight: rh + 'px'}}>{i + start}</div>{cols.map((cw, j) => { const s = o?.(i, j) ?? {}; return <div key={j} style={{width: ((w - 52) * cw) / tot, boxSizing: 'border-box', padding: '0 14px', borderLeft: '1px solid #e2e8ee', lineHeight: rh + 'px', fontSize: fs, fontWeight: i === 0 || s.b ? 700 : 500, textAlign: right.includes(j) && i ? 'right' : 'left', whiteSpace: 'nowrap', background: s.bg ?? (i === 0 ? '#dcefe3' : undefined), color: s.c, boxShadow: s.bd ? `inset 0 0 0 4px ${s.bd}` : undefined, textDecoration: s.st ? 'line-through' : undefined, opacity: s.op}}>{s.t ?? r[j]}</div>; })}</div>)}
      {tabs && <div style={{display: 'flex', gap: 4, padding: '6px 14px 0', background: '#eef2f5', borderTop: '2px solid #e2e8ee'}}>{tabs.map(([t, on]) => <div key={t} style={{padding: '6px 26px', borderRadius: '10px 10px 0 0', background: on ? '#fff' : 'transparent', color: on ? XL : '#5f6b7a', fontWeight: on ? 700 : 500, fontSize: 25}}>{t}</div>)}</div>}
    </div>
  );
};
const Dau: React.FC<{a: number; c: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({a, c, children, size = 34, style}) => { const f = useCurrentFrame(); return <div style={{display: 'inline-block', padding: '8px 26px', borderRadius: 999, background: c, opacity: V(f, a, 6), transform: `scale(${S(f, a)})`, ...style}}><H1 size={size} c="#fff" style={{whiteSpace: 'nowrap'}}>{children}</H1></div>; };
const The: React.FC<{a: number; c: string; n?: React.ReactNode; t: React.ReactNode; s?: React.ReactNode; size?: number}> = ({a, c, n, t, s, size = 36}) => { const f = useCurrentFrame(); return <div style={{padding: '20px 26px', borderRadius: 24, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, a), transform: `translateX(${(1 - S(f, a)) * 40}px)`, display: 'flex', gap: 20, alignItems: 'center'}}>{n !== undefined && <So n={n} c={c} s={52} />}<div><H1 size={size} c={c}>{t}</H1>{s && <Nho size={29} c={U.ink}>{s}</Nho>}</div></div>; };

const BAN: string[][] = [['Ngày', 'Chi nhánh', 'Món', 'Số lượng', 'Tiền (đồng)'],
  ['05/10/2026', 'Quận 3', 'Bánh mì nguyên cám', '12', '420.000'], ['05/10/2026', 'Thủ Đức', 'Bánh quy yến mạch', '20', '1.100.000'], ['06/10/2026', 'Q3', 'Bánh quy yến mạch', '25', '1.375.000'], ['06/10/2026', 'Thủ Đức', 'Bánh mì đen hạt', '10', '420.000'], ['6/10/2026', 'quận 3', 'Bánh mì sandwich', '8', '304.000'], ['10/07/2026', 'Quận 3', 'Bánh mì đen hạt', '15', '630.000'], ['07/10/2026', 'Thủ Đức', 'Bánh mì nguyên cám', '14', '490.000'], ['07/10/2026', 'Thủ Đức', 'Bánh mì nguyên cám', '14', '490.000'], ['08/10/2026', 'Quận 3', 'Bánh mì sandwich', '10', '380.000'], ['08/10/2026', 'TĐ', 'Bánh mì sandwich', '9', '342.000'], ['09/10/2026', 'Quận 3', 'Bánh quy yến mạch', '18', '990k'], ['09/10/2026', 'Thủ Đức', 'Bánh mì đen hạt', '11', '462.000'], ['10/10/2026', 'Quận 3', 'Bánh mì nguyên cám', '16', '560.000'], ['10/10/2026', 'Thủ Đức', 'Bánh quy yến mạch', '', '605.000'], ['11/10/2026', 'Quận 3', 'Bánh mì đen hạt', '13', '5.460.000']];
const CW = [1.25, 1.1, 2.1, 1, 1.4];
const DS = [['Ngày', 'Quận 3', 'Thủ Đức', 'Tổng ngày'], ['19/10', '2.600.000', '2.623.000', '5.223.000'], ['20/10', '3.356.000', '2.004.000', '5.360.000'], ['21/10', '3.072.000', '2.670.000', '5.742.000'], ['22/10', '2.868.000', '2.495.000', '5.363.000'], ['23/10', '3.044.000', '2.508.000', '5.552.000'], ['24/10', '3.169.000', '2.612.000', '5.781.000'], ['25/10', '3.664.000', '1.709.000', '5.373.000'], ['Tổng', '21.773.000', '16.621.000', '38.394.000']];
const DL = [['ngay', 'chi_nhanh', 'san_pham', 'so_luong', 'don_gia', 'thanh_tien'], ['19/10/2026', 'Quận 3', 'Bánh mì nguyên cám', '19', '35000', '665000'], ['19/10/2026', 'Quận 3', 'Bánh mì đen hạt', '20', '42000', '840000'], ['19/10/2026', 'Quận 3', 'Bánh mì sandwich', '10', '38000', '380000'], ['19/10/2026', 'Quận 3', 'Bánh quy yến mạch', '13', '55000', '715000'], ['19/10/2026', 'Thủ Đức', 'Bánh mì nguyên cám', '15', '35000', '525000'], ['19/10/2026', 'Thủ Đức', 'Bánh mì đen hạt', '13', '42000', '546000'], ['…', '', '', '', '', '']];
const NK = [['Dòng', 'Cột', 'Giá trị cũ', 'Giá trị mới', 'Lý do'], ['4', 'Chi nhánh', 'Q3', 'Quận 3', 'Thống nhất tên'], ['6', 'Ngày', '6/10/2026', '06/10/2026', 'Đủ dd/mm/yyyy'], ['6', 'Chi nhánh', 'quận 3', 'Quận 3', 'Thống nhất tên'], ['11', 'Chi nhánh', 'TĐ', 'Thủ Đức', 'Thống nhất tên'], ['12', 'Tiền (đồng)', '990k', '990000', '“k” = nghìn đồng'], ['16', 'Tiền (đồng)', '5.460.000', '5460000', 'Bỏ dấu chấm'], ['…', '', '', '', '']];
const CP = [['Khoản', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Cả quý'], ['Thuê mặt bằng', '18.000.000', '18.000.000', '18.000.000', '=SUM(B2:D2)'], ['Lương', '42.000.000', '43.500.000', '45.000.000', '=SUM(B3:D3)'], ['Nguyên liệu', '27.300.000', '29.150.000', '31.200.000', '=SUM(B4:C4)'], ['Điện nước', '4.100.000', '4.650.000', '4.300.000', '=SUM(B5:D5)'], ['Quảng cáo', '5.000.000', '6.500.000', '7.200.000', '18.200.000'], ['Giao hàng', '3.200.000', '3.350.000', '3.900.000', '=SUM(B7:D7)'], ['Tổng', '=SUM(B2:B7)', '=SUM(C2:C6)', '=SUM(D2:D7)', '=SUM(E2:E7)']];

// Bản 2: số cảnh mới (dùng st0/en0)
const CHAP = [['Năm triệu đi đâu?', 1, 1], ['Chuẩn bị', 2, 2], ['Hỏi số liệu', 3, 5], ['Công thức thật', 6, 8], ['Biểu đồ', 9, 9], ['Bảng bẩn', 10, 11], ['Dọn kỹ', 12, 13], ['Rà công thức', 14, 14], ['Kiểm ba lớp', 15, 15], ['Tự làm', 16, 17]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai11Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const bua = st(13) + 0, b13 = at(13, 'Dặn') - 6;
  const s7 = at(7, 'Sang'), q7 = at(7, 'Quay'), z7 = at(7, 'Control'), e7 = at(7, 'sửa');
  const ed = f >= e7 && f < z7; const B2 = ed ? 2935000 : 2600000, B9 = ed ? 22108000 : 21773000;
  const onDL = f >= s7 && f < q7;
  const jump = f >= q7 && f < z7 ? Math.max(0, 1 - (f - at(7, 'nhảy')) / 20) : 0;
  const g10 = (w: string) => V(f, at(10, w));
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 năm triệu đi đâu */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 76}}><Fade at={4}><Nho size={28}>Bài 11 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={48}>Claude với Excel và số liệu</H1></Fade></div>
            <Sheet x={120} y={214} w={740} cols={[1.55, 1.15, 2, 1.1, 1.45]} rows={BAN.map((q, i) => (i ? q : ['Ngày', 'Chi nhánh', 'Món', 'SL', 'Tiền']))} rh={39} fs={20} op={V(f, 10)} right={[3, 4]} ten="ban-hang-nhap-tay.csv · 15 dòng" />
            <Khoi x={900} y={214} w={430} h={330} at={at(1, 'Dặn')} c={RED}><Nho size={26}>Dặn một câu</Nho><H1 size={32}>“Dọn cho sạch giúp tôi”</H1><H1 size={54} c={U.red} style={{marginTop: 26, opacity: V(f, at(1, 'Tổng'))}}>{vnd(interpolate(f, [at(1, 'tám'), at(1, 'tám') + 40], [0, 8624000], cl))}đ</H1></Khoi>
            <Khoi x={1370} y={214} w={430} h={330} at={at(1, 'Dặn', 1)} c={TEAL}><Nho size={26}>Dặn kỹ hơn</Nho><H1 size={32}>Giữ mọi dòng, báo chỗ lạ</H1><H1 size={54} c={U.teal} style={{marginTop: 26, whiteSpace: 'nowrap', opacity: V(f, at(1, 'tổng', 1))}}>{vnd(interpolate(f, [at(1, 'tổng', 1) + 6, at(1, 'tổng', 1) + 46], [0, 14028000], cl))}đ</H1></Khoi>
            <Vien at={at(1, 'Lệch')} x={1335} y={630} c="#0e1628" size={52}>Lệch 5.404.000đ</Vien>
            <div style={{position: 'absolute', left: 870, width: 930, top: 700, textAlign: 'center', opacity: V(f, at(1, 'không', 1))}}><H1 size={40}>Claude không hề cộng sai</H1></div>
            <div style={{position: 'absolute', left: 870, width: 930, top: 770, textAlign: 'center', opacity: V(f, at(1, 'Vậy'))}}><H1 size={62} c={OR} style={{transform: `scale(${1 + 0.03 * Math.sin(f / 7)})`}}>Vậy năm triệu đi đâu?</H1></div>
          </Scene>

          {/* 2 chuẩn bị */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Chuẩn bị file: <span style={{color: U.teal}}>bốn việc</span></H1></div>
            <Sheet x={120} y={190} w={980} cols={[1.35, 1.3, 2, 1.25, 1.05, 1.35]} rows={DL.slice(0, 7)} rh={64} fs={24} op={V(f, st(2) + 8)} right={[3, 4, 5]} ten="doanh-so-tuan-mau.csv" o={(r) => (r === 0 && f >= at(2, 'Một') ? {bg: '#bfe6cd', b: true, bd: f < at(2, 'gộp') ? TEAL : undefined} : undefined)} />
            <div style={{position: 'absolute', left: 1150, top: 190, width: 650, display: 'flex', flexDirection: 'column', gap: 24}}>
              <The a={at(2, 'Một')} c={TEAL} n="1" t="Một hàng tiêu đề" s="Tên cột rõ nghĩa" />
              <The a={at(2, 'gộp')} c={BLU} n="2" t="Không gộp ô" />
              <The a={at(2, 'Che')} c={RED} n="3" t="Che họ tên, số điện thoại" />
              <The a={at(2, 'bật')} c={OR} n="4" t="Bật Create and edit files" s="Settings → Capabilities" />
            </div>
            <div style={{position: 'absolute', left: 120, width: 980, top: 730, padding: '18px 28px', boxSizing: 'border-box', borderRadius: 20, background: '#0e1628', opacity: V(f, at(2, 'mã') - 4)}}><div style={{fontFamily: 'Consolas, monospace', fontSize: 31, color: '#9fe3c4', whiteSpace: 'nowrap'}}>{may(f, at(2, 'mã'), 'df.groupby("chi_nhanh")["thanh_tien"].sum()', 26)}</div></div>
          </Scene>

          {/* 3 prompt bốn phần */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Buổi 1 · Hỏi số liệu: <span style={{color: U.teal}}>bốn phần</span></H1></div>
            {([['File là gì', 'File là doanh số 7 ngày của tiệm bánh, 2 chi nhánh. Cột thanh_tien là doanh thu, đơn vị đồng.', at(3, 'File'), BLU], ['Hỏi đánh số', '1. Tổng doanh thu từng chi nhánh và cả tiệm. 2. Loại bánh nhiều tiền nhất, ít nhất. 3. Các ngày Thủ Đức dưới 2.500.000đ.', at(3, 'Hỏi', 1), TIM], ['Trình bày', 'Bảng, số tiền kiểu Việt Nam (1.250.000đ).', at(3, 'Trình'), OR], ['Cách tính', 'Cuối câu trả lời nói rõ đã cộng cột nào, lọc điều kiện gì. Chỉ dùng số trong file.', at(3, 'nói'), TEAL]] as const).map(([t, x, a, c], i) => <div key={t} style={{position: 'absolute', left: 120, top: 180 + i * 172, width: 1680, height: 154, boxSizing: 'border-box', padding: '0 36px', display: 'flex', alignItems: 'center', gap: 30, borderRadius: 28, background: '#fff', borderLeft: `14px solid ${c}`, boxShadow: i === 3 && f >= a ? `0 0 ${24 + 14 * Math.sin(f / 8)}px ${TEAL}88` : '0 16px 40px rgba(20,40,80,0.13)', opacity: V(f, st(3) + 6 + i * 4) * (0.22 + 0.78 * V(f, a)), transform: `translateX(${(1 - S(f, a)) * -24}px)`}}><So n={i + 1} c={c} s={62} /><div style={{width: 270, flexShrink: 0}}><H1 size={38} c={c}>{t}</H1></div><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 500, lineHeight: 1.38, color: U.ink, opacity: V(f, a)}}>{x}</div></div>)}
          </Scene>

          {/* 4 kết quả, bẫy */}
          <Scene from={st(4)} to={en(4)}>
            <Khoi x={120} y={90} w={700} h={370} at={st(4) + 6} c={BLU} dx={-40}><Nho size={25}>1. Tổng doanh thu tuần (câu trả lời thật)</Nho><div style={{marginTop: 14}}>{([['Quận 3', '21.773.000đ', 'Quận'], ['Thủ Đức', '16.621.000đ', 'Thủ'], ['Cả tiệm', '38.394.000đ', 'Thủ']] as const).map(([t, x, w], i) => <div key={t} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 4px', borderTop: i ? '2px solid #eef1f5' : undefined}}><H1 size={40}>{t}</H1><H1 size={42} c={i === 2 ? U.teal : U.ink}><To a={at(4, w) + (i === 2 ? 16 : 0)} c={TEAL}>{x}</To></H1></div>)}</div></Khoi>
            <Khoi x={120} y={490} w={700} h={370} at={at(4, 'Bẫy')} c={OR} dx={-40}><Nho size={25}>3. Ngày Thủ Đức dưới 2.500.000đ</Nho>{([['20/10/2026', '2.004.000đ'], ['22/10/2026', '2.495.000đ'], ['25/10/2026', '1.709.000đ']] as const).map(([t, x], i) => <div key={t} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 14px', borderRadius: 14, background: i === 1 && f >= at(4, 'Ngày') ? '#fff4dc' : undefined, marginTop: 6}}><H1 size={38}>{t}</H1><H1 size={38}>{x}</H1></div>)}</Khoi>
            <div style={{position: 'absolute', left: 880, top: 120, width: 920, height: 480, borderRadius: 28, background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, at(4, 'Bẫy'))}}>
              <div style={{position: 'absolute', left: 40, right: 40, top: 130, borderTop: `6px dashed ${RED}`}} /><div style={{position: 'absolute', right: 50, top: 78}}><H1 size={32} c={U.red}>mốc 2.500.000đ</H1></div>
              {([['20/10', 2004], ['21/10', 2670], ['22/10', 2495], ['23/10', 2508], ['24/10', 2612], ['25/10', 1709]] as const).map(([t, n], i) => { const h = (n / 2500) * 250; const k = i === 2 ? V(f, at(4, 'Ngày')) : i === 3 ? V(f, at(4, 'ngày', 1)) : 0; const g = interpolate(f, [at(4, 'Bẫy') + i * 3, at(4, 'Bẫy') + 24 + i * 3], [0, 1], cl); return <div key={t} style={{position: 'absolute', left: 60 + i * 140, bottom: 34, width: 110, textAlign: 'center'}}><div style={{height: h * g, borderRadius: '14px 14px 0 0', background: n < 2500 ? OR : '#cfd8e2', boxShadow: k > 0.2 ? `0 0 0 6px ${i === 2 ? RED : TEAL}` : undefined}} /><H1 size={28} style={{marginTop: 6}}>{t}</H1></div>; })}
            </div>
            <Vien at={at(4, 'kém')} out={at(4, 'bắt') - 4} x={1340} y={680} c={U.red} size={44}>22/10: chỉ kém mốc 5.000đ</Vien>
            <div style={{position: 'absolute', left: 880, width: 920, top: 640, padding: '22px 30px', boxSizing: 'border-box', borderRadius: 24, background: '#e6f5f2', opacity: V(f, at(4, 'bắt')), transform: `scale(${S(f, at(4, 'bắt'))})`}}><div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.45}}>“Ngày 22/10 chỉ thấp hơn mốc 5.000đ. <To a={at(4, 'ngày', 1)} c={TEAL}>Ngày 23/10 (2.508.000đ) vừa đủ trên mốc nên không lọt vào danh sách.</To>”</div></div>
          </Scene>

          {/* 5 cách tính */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Đừng bỏ qua phần <span style={{color: U.teal}}>Cách tính</span></H1></div>
            <Khoi x={120} y={180} w={1060} h={500} at={st(5) + 8} c={TEAL} dx={-40}><Nho size={25}>Trích nguyên văn</Nho><div style={{fontFamily: SERIF, fontSize: 40, lineHeight: 1.55, marginTop: 12}}>• Đã cộng cột <To a={at(5, 'cột')} c={TEAL}><b>thanh_tien</b></To> (đơn vị đồng), không dùng cột nào khác.<br />• (…) lấy các dòng có <To a={at(5, 'lọc')} c={BLU}><b>chi_nhanh = Thủ Đức</b></To>, cộng theo từng ngày,<br />• rồi giữ ngày có tổng <To a={at(5, 'giữ')} c={OR}><b>nhỏ hơn 2.500.000đ</b></To>.</div></Khoi>
            <div style={{position: 'absolute', left: 1230, top: 190, width: 570, display: 'flex', flexDirection: 'column', gap: 26}}>
              <The a={at(5, 'Bạn')} c={TEAL} n="?" t="Đúng cột chưa?" />
              <The a={at(5, 'Bạn') + 10} c={BLU} n="?" t="Lọc đủ chưa?" />
              <The a={at(5, 'Bạn') + 20} c={OR} n="?" t="Mốc có tính dấu bằng không?" />
            </div>
            <Vien at={at(5, 'Sai')} x={960} y={790} c="#0e1628" size={46}>Sai phần lớn ở chỗ hiểu nhầm, không ở phép cộng</Vien>
          </Scene>

          {/* 6 số cứng và công thức */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 88, textAlign: 'center'}}><H1 size={54}>Buổi 2 · Đòi <span style={{color: XL}}>công thức thật</span></H1></div>
            <Khoi x={160} y={200} w={760} h={400} at={at(6, 'Số')} c={RED} dx={-40}><H1 size={40} c={U.red}>Số gõ sẵn</H1><div style={{marginTop: 20, padding: '16px 22px', border: '3px solid #dfe5ec', borderRadius: 12, fontFamily: 'Consolas, monospace', fontSize: 38}}>21773000</div><div style={{display: 'flex', gap: 24, alignItems: 'center', marginTop: 26}}><div style={{fontSize: 100}}>📷</div><div><H1 size={38} style={{opacity: V(f, at(6, 'đẹp'))}}>Như tấm ảnh: đẹp</H1><H1 size={38} c={U.red} style={{opacity: V(f, at(6, 'chết'))}}>nhưng chết</H1></div></div></Khoi>
            <Khoi x={1000} y={200} w={760} h={400} at={at(6, 'Công', 1)} c={XL} dx={40}><H1 size={40} c={XL}>Công thức</H1><div style={{marginTop: 20, padding: '16px 22px', border: '3px solid #dfe5ec', borderRadius: 12, fontFamily: 'Consolas, monospace', fontSize: 38, color: XL}}>=SUM(B2:B8)</div><div style={{display: 'flex', gap: 24, alignItems: 'center', marginTop: 26}}><div style={{fontSize: 100, transform: `scale(${1 + 0.06 * Math.sin(f / 6)})`}}>💚</div><div><H1 size={38} c={XL}>Sống</H1><H1 size={36} style={{opacity: V(f, at(6, 'sửa'))}}>sửa dữ liệu, tổng đổi theo</H1></div></div></Khoi>
            <Khoi x={160} y={640} w={1600} h={200} at={at(6, 'Dặn')} c={BLU}><Hoi size={38}>Mọi ô tổng hợp là <To a={at(6, 'mọi')} c={TEAL}>công thức (SUMIFS, SUM)</To> tham chiếu trang “Dữ liệu”, <To a={at(6, 'không')} c={RED}>không điền số cứng</To>.</Hoi></Khoi>
          </Scene>

          {/* 7 thử ba cú bấm */}
          <Scene from={st(7)} to={en(7)}>
            {!onDL ? <Sheet x={120} y={90} w={1180} cols={[1, 1.3, 1.3, 1.3]} rows={DS.map((r, i) => (i === 1 ? ['19/10', vnd(B2), r[2], vnd(B2 + 2623000)] : i === 8 ? ['Tổng', vnd(B9), r[2], vnd(B9 + 16621000)] : r))} rh={60} fs={33} op={V(f, st(7) + 4)} right={[1, 2, 3]} ten="tong-hop.xlsx" fx={f >= at(7, 'Bấm', 1) ? <span style={{color: XL}}>{may(f, at(7, 'Bấm', 1) + 4, "=SUMIFS('Dữ liệu'!$F:$F, 'Dữ liệu'!$A:$A, $A2, 'Dữ liệu'!$B:$B, B$1)", 40)}</span> : ''} tabs={[['Dữ liệu', false], ['Tổng hợp', true]]} o={(r, c) => { const sel = c === 1 && r === 1 && f >= at(7, 'Bấm', 1); const ch = jump > 0 && ((r === 1 && (c === 1 || c === 3)) || (r === 8 && (c === 1 || c === 3))); return {bd: sel ? XL : undefined, bg: ch ? `rgba(242,181,68,${0.25 + 0.6 * jump})` : r === 8 ? '#eaf6ee' : undefined, b: r === 8}; }} />
              : <Sheet x={120} y={90} w={1180} cols={[1.2, 1, 1.9, 0.9, 0.9, 1.2]} rows={DL} rh={64} fs={28} right={[3, 4, 5]} ten="tong-hop.xlsx" fx={ed ? '1000000' : '665000'} tabs={[['Dữ liệu', true], ['Tổng hợp', false]]} o={(r, c) => (r === 1 && c === 5 ? {bd: XL, bg: ed ? '#fff4dc' : undefined, b: true, t: ed ? '1000000' : '665000'} : undefined)} />}
            <div style={{position: 'absolute', left: 1340, top: 110, width: 460, display: 'flex', flexDirection: 'column', gap: 24}}>
              <The a={at(7, 'Bấm', 1)} c={XL} n="1" t="Bấm ô tổng" s="Thanh fx phải hiện =SUMIFS" />
              <The a={s7} c={BLU} n="2" t="Sửa thử một số" s="665000 → 1000000" />
              <The a={q7} c={OR} n="3" t="Ô tổng nhảy theo" s="21.773.000 → 22.108.000" />
              <The a={z7 - 8} c={TIM} n="↩" t="Ctrl + Z" s="Trả lại số cũ" />
            </div>
          </Scene>

          {/* 8 hai lỗi ngày */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Hai lỗi <span style={{color: OR}}>ngày tháng</span> hay gặp</H1></div>
            <Khoi x={120} y={180} w={820} h={600} at={st(8) + 10} c={RED} dx={-40}><H1 size={38} c={U.red}>Ngày dạng chữ</H1><div style={{marginTop: 22, display: 'flex', gap: 24, alignItems: 'center'}}><div style={{padding: '14px 22px', border: '3px solid #dfe5ec', borderRadius: 12, fontFamily: 'Consolas, monospace', fontSize: 38}}>'19/10/2026</div><H1 size={54}>→</H1><div style={{opacity: V(f, at(8, 'SUMIFS'))}}><H1 size={42} c={U.red}>SUMIFS = 0</H1></div></div><div style={{fontFamily: SERIF, fontSize: 37, lineHeight: 1.48, marginTop: 34}}>“Nếu dán từ CSV mà Excel để <To a={at(8, 'chữ')} c={RED}>ngày dạng chữ</To>, <To a={at(8, 'SUMIFS')} c={RED}>SUMIFS sẽ ra 0</To>. Khi đó hãy chọn cột A rồi đổi sang định dạng Date.”</div><div style={{marginTop: 16}}><Nho size={25}>Claude dặn, trích nguyên văn</Nho></div></Khoi>
            <Khoi x={980} y={180} w={820} h={600} at={at(8, 'Còn', 1)} c={OR} dx={40}><H1 size={38} c={OR}>Ngày thành con số</H1><div style={{marginTop: 14, height: 216, display: 'flex', alignItems: 'flex-end', gap: 24, borderBottom: '4px solid #cfd8e2', padding: '0 20px'}}>{[150, 210, 180, 170, 190].map((h, i) => <div key={i} style={{width: 112, height: h, borderRadius: '12px 12px 0 0', background: XL}} />)}</div><div style={{display: 'flex', gap: 24, padding: '8px 20px'}}>{[46314, 46315, 46316, 46317, 46318].map((n, i) => <div key={n} style={{width: 112, textAlign: 'center'}}><H1 size={30} c={f >= at(8, 'định') ? U.teal : U.red}>{f >= at(8, 'định') ? `${19 + i}/10` : n}</H1></div>)}</div><div style={{marginTop: 12, opacity: V(f, at(8, 'Đó'))}}><H1 size={36}>46314 cũng là 19/10/2026</H1></div><div style={{marginTop: 14, opacity: V(f, at(8, 'Nhờ'))}}><Hoi size={31}>Định dạng cột ngày trong biểu đồ thành dd/mm.</Hoi></div></Khoi>
          </Scene>

          {/* 9 bảng bẩn */}
          <Scene from={st(9)} to={en(9)}>
            <Sheet x={120} y={84} w={1180} cols={CW} rows={BAN} rh={47} fs={28} op={V(f, st(9) + 4)} right={[3, 4]} ten="ban-hang-nhap-tay.csv (hư cấu)" o={(r, c) => { const h = (a: number, k: string) => (f >= a ? {bg: k + '33', bd: k, b: true} : undefined); if (c === 1 && [3, 5, 10].includes(r)) return h(at(9, 'Tên'), BLU); if (c === 4 && r === 11) return h(at(9, 'Tiền'), OR); if (c === 0 && r === 6) return h(at(9, 'ngày'), TIM); if (r === 7 || r === 8) return f >= at(9, 'Hai') ? {bg: '#fdecec', b: true} : undefined; if (c === 3 && r === 14) return h(at(9, 'Một', 1), RED); if (r === 15 && (c === 4 || c === 3)) return h(at(9, 'lạ'), RED); return undefined; }} />
            <div style={{position: 'absolute', left: 1340, top: 96, width: 460, display: 'flex', flexDirection: 'column', gap: 18}}>
              <The a={at(9, 'Tên')} c={BLU} n="1" t="Tên ba kiểu" s="Q3, quận 3, TĐ" size={34} />
              <The a={at(9, 'Tiền')} c={OR} n="2" t="990k" size={34} />
              <The a={at(9, 'ngày')} c={TIM} n="3" t="Ngày ngược" s="10/07/2026" size={34} />
              <The a={at(9, 'Hai')} c={RED} n="4" t="Hai dòng giống hệt" size={34} />
              <The a={at(9, 'Một', 1)} c={RED} n="5" t="Một ô trống" size={34} />
              <The a={at(9, 'lạ')} c={RED} n="6" t="13 ổ = 5.460.000đ?" size={34} />
            </div>
          </Scene>

          {/* 10 bốn chỗ Claude tự quyết */}
          <Scene from={st(10)} to={en(10)}>
            <Sheet x={120} y={84} w={1080} cols={CW} rows={BAN} rh={47} fs={27} op={V(f, st(10) + 4)} right={[3, 4]} ten="Dặn: “Dọn cho sạch giúp tôi”" o={(r, c) => { if (r === 8) return g10('Xóa') > 0.3 ? {bg: '#fdecec', st: true, op: 0.45} : undefined; if (r === 6 && c === 0 && g10('Đảo') > 0.3) return {bg: '#fff4dc', bd: YEL, b: true, t: '07/10/2026'}; if (r === 14 && c === 3 && g10('Điền') > 0.3) return {bg: '#fff4dc', bd: YEL, b: true, t: '11'}; if (r === 15 && c === 4 && g10('sửa') > 0.3) return {bg: '#fff4dc', bd: RED, b: true, t: '546.000'}; return undefined; }} />
            <div style={{position: 'absolute', left: 1240, top: 96, width: 560, display: 'flex', flexDirection: 'column', gap: 20}}>
              <The a={at(10, 'Xóa')} c={RED} n="1" t="Xóa một dòng trùng" s="−490.000đ" />
              <The a={at(10, 'Đảo')} c={OR} n="2" t="Đảo lại ngày" s="10/07 → 07/10" />
              <The a={at(10, 'Điền')} c={OR} n="3" t="Điền 11 vào ô trống" />
              <The a={at(10, 'sửa')} c={RED} n="4" t="5.460.000 → 546.000" s="−4.914.000đ" />
              <div style={{padding: '16px 26px', borderRadius: 22, background: '#e6f5f2', opacity: V(f, at(10, 'khai')), display: f < at(10, 'Nhưng') - 2 ? 'block' : 'none'}}><H1 size={34} c={U.teal}>Nó khai đủ, đoán hợp lý</H1></div>
              <div style={{padding: '20px 26px', borderRadius: 22, background: '#fff4dc', border: `4px solid ${YEL}`, display: f < at(10, 'Nhưng') - 2 ? 'none' : 'block', opacity: V(f, at(10, 'Nhưng')), transform: `scale(${S(f, at(10, 'Nhưng'))})`}}><H1 size={35}>Biết đâu là hai đơn thật?</H1><H1 size={35} c={OR} style={{opacity: V(f, at(10, 'Bốn', 3))}}>Bốn quyết định đó là của bạn</H1></div>
            </div>
          </Scene>

          {/* 11 dọn kỹ */}
          <Scene from={st(11)} to={en(11)}>
            {f < at(11, 'Giờ') + 2 && <div style={{opacity: 1 - V(f, at(11, 'Giờ') - 6, 8)}}><div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center'}}><H1 size={56}>5.404.000đ nằm ở đây</H1></div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 320, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40}}><div style={{opacity: V(f, at(11, 'một')), transform: `scale(${S(f, at(11, 'một'))})`, padding: '40px 50px', borderRadius: 32, background: '#fff', borderTop: `14px solid ${RED}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center'}}><H1 size={72} c={U.red}>490.000</H1><H1 size={38}>một dòng bị xóa</H1></div><H1 size={90}>+</H1><div style={{opacity: V(f, at(11, 'một', 1)), transform: `scale(${S(f, at(11, 'một', 1))})`, padding: '40px 50px', borderRadius: 32, background: '#fff', borderTop: `14px solid ${RED}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center'}}><H1 size={72} c={U.red}>4.914.000</H1><H1 size={38}>một số bị sửa</H1></div></div></div>}
            <div style={{opacity: V(f, at(11, 'Giờ'))}}>
              <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Giờ dặn kỹ: <span style={{color: U.teal}}>chưa chắc thì hỏi</span></H1></div>
              <div style={{position: 'absolute', left: 120, top: 180, width: 700, display: 'flex', flexDirection: 'column', gap: 22}}>
                <The a={at(11, 'Liệt')} c={BLU} n="1" t="Liệt kê dòng trùng, chưa xóa" />
                <The a={at(11, 'Ngày')} c={TIM} n="2" t="Ngày không chắc: đánh dấu" s="Không tự đoán" />
                <The a={at(11, 'Số', 1)} c={RED} n="3" t="Số bất thường: báo, đừng sửa" />
                <The a={at(11, 'Nhật')} c={TEAL} n="4" t="Trang Nhật ký sửa" s="Giá trị cũ, giá trị mới" />
                <div style={{padding: '18px 26px', borderRadius: 22, background: '#e6f5f2', border: `4px solid ${TEAL}`, opacity: V(f, at(11, 'giữ')), transform: `scale(${S(f, at(11, 'giữ'))})`}}><H1 size={38} c={U.teal}>✓ Giữ đủ 15 dòng</H1></div>
              </div>
              <Sheet x={860} y={180} w={940} cols={[1.5, 1.1, 2.1, 0.7, 1.2]} rows={[['Ngày', 'Chi nhánh', 'Món', 'SL', 'Tiền'], ['07/10/2026', 'Thủ Đức', 'Bánh mì nguyên cám', '14', '490000'], ['07/10/2026', 'Thủ Đức', 'Bánh mì nguyên cám', '14', '490000'], ['10/07/2026', 'Quận 3', 'Bánh mì đen hạt', '15', '630000'], ['10/10/2026', 'Thủ Đức', 'Bánh quy yến mạch', '', '605000'], ['11/10/2026', 'Quận 3', 'Bánh mì đen hạt', '13', '5460000']]} rh={66} fs={27} op={V(f, at(11, 'Claude'))} right={[3, 4]} ten="ban-hang-da-don.xlsx · dòng Claude nghi" o={(r) => (r && f >= at(11, 'tô') ? {bg: '#ffeeba'} : undefined)} />
              <div style={{position: 'absolute', left: 860, top: 690, width: 940, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 22, background: '#fff', boxShadow: '0 16px 40px rgba(20,40,80,0.14)', opacity: V(f, at(11, 'tô') - 4)}}><div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.42}}>“5.460.000 đồng cho 13 cái (…) có vẻ thừa một số 0 (…). <b><To a={at(11, 'tô')} c={TEAL}>Tôi giữ nguyên số bạn nhập.</To></b>”</div></div>
            </div>
          </Scene>

          {/* 12 nhật ký sửa */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Thứ quý nhất: <span style={{color: U.teal}}>Nhật ký sửa</span></H1></div>
            <Sheet x={120} y={180} w={1240} cols={[0.7, 1.1, 1.2, 1.2, 1.7]} rows={NK} rh={68} fs={32} op={V(f, st(12) + 8)} ten="Trang Nhật ký sửa (trích, kết quả thật)" o={(r, c) => { if (r === 1 && (c === 2 || c === 3) && f >= at(12, 'Q')) return {bg: c === 2 ? '#fdecec' : '#e6f5f2', b: true}; if (r === 5 && (c === 2 || c === 3) && f >= at(12, 'k')) return {bg: c === 2 ? '#fdecec' : '#e6f5f2', b: true}; return undefined; }} />
            <div style={{position: 'absolute', left: 1400, top: 200, width: 400, textAlign: 'center'}}><div style={{opacity: V(f, at(12, 'Mười')), transform: `scale(${S(f, at(12, 'Mười'))})`}}><H1 size={150} c={TEAL} style={{lineHeight: 1}}>19</H1><H1 size={40}>ô đã đổi</H1></div><div style={{marginTop: 40, padding: '24px', borderRadius: 24, background: '#fff4dc', opacity: V(f, at(12, 'Ai')), transform: `scale(${S(f, at(12, 'Ai'))})`}}><H1 size={36}>“Vì sao số khác?”</H1><H1 size={34} c={OR}>Mở ra là trả lời được</H1></div></div>
          </Scene>

          {/* 13 rà công thức */}
          <Scene from={bua} to={en(13)}>
            <Sheet x={120} y={80} w={1060} cols={[1.3, 1.2, 1.2, 1.2, 1.25]} rows={CP} rh={54} fs={24} op={V(f, st(13) + 4)} right={[1, 2, 3, 4]} ten="chi-phi-quy-3.xlsx (hư cấu)" o={(r, c) => { const bad = (r === 3 && c === 4) || (r === 7 && c === 2); if (bad && f >= at(13, 'hai')) return {bg: '#fdecec', bd: RED, b: true}; if (r === 5 && c === 4 && f >= at(13, 'quảng')) return {bg: f >= at(13, 'bắt') ? '#fdecec' : '#fff4dc', bd: f >= at(13, 'bắt') ? RED : YEL, b: true}; if (r === 5 && c > 0 && c < 4 && f >= at(13, 'Bấm') && f < b13) return {bg: '#e6f0fb'}; return undefined; }} />
            <Khoi x={1220} y={80} w={580} h={330} at={at(13, 'Hỏi')} c={RED} dx={40}><H1 size={32} c={U.red}>“Xem giúp file có ổn không”</H1><div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.42, marginTop: 10}}>✓ 2 công thức cộng thiếu<br />“E6 (Quảng cáo, cả quý): số gõ tay 18.200.000. <b><To a={at(13, 'đúng')} c={RED} k={0.5}>Nó đúng</To></b> (5,0 + 6,5 + 7,2 triệu) (…)”</div></Khoi>
            <div style={{position: 'absolute', left: 1220, top: 440, width: 580, opacity: V(f, at(13, 'Bấm')) * (1 - V(f, b13 - 4)), padding: '26px 32px', boxSizing: 'border-box', borderRadius: 28, background: '#26344d'}}><div style={{background: '#d9ead3', borderRadius: 16, padding: '14px 24px', textAlign: 'right', fontFamily: FONT, color: '#1c2b16'}}><div style={{fontSize: 34, opacity: 0.75, fontWeight: 700}}>5 + 6,5 + 7,2</div><div style={{fontSize: 76, fontWeight: 800, lineHeight: 1.15}}>{f >= at(13, 'bảy', 1) - 6 ? '18,7' : '='}</div></div></div>
            <Khoi x={120} y={626} w={1680} h={236} at={b13} c={TEAL}><Nho size={25}>Dặn kỹ từng loại lỗi: ô khác cột, ô gõ số tay, vùng cộng bỏ sót</Nho><div style={{fontFamily: SERIF, fontSize: 38, lineHeight: 1.45, marginTop: 8}}>“E6 (…) Tổng thực tế B6:D6 là 5.000.000 + 6.500.000 + 7.200.000 = <b>18.700.000</b>, nên số gõ tay đang <b><To a={at(13, 'lệch')} c={TEAL} k={0.5}>lệch 500.000</To></b>.”</div></Khoi>
          </Scene>

          {/* 14 ba lớp kiểm */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Trước khi gửi: <span style={{color: U.teal}}>kiểm ba lớp</span></H1></div>
            {([['Đòi cách tính', 'Cột nào, lọc gì, bao nhiêu dòng', '📝', at(14, 'Một'), BLU], ['So với Sum', 'Bôi đen cột trong file gốc', '🔎', at(14, 'Hai'), OR], ['Khớp tổng', '21.773.000 + 16.621.000 = 38.394.000', '⚖️', at(14, 'Ba', 1), TEAL]] as const).map(([t, n, e, a, c], i) => <div key={t} style={{position: 'absolute', left: 140 + i * 560, top: 230, width: 520, height: 430, boxSizing: 'border-box', padding: '34px 30px', borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', opacity: V(f, st(14) + 8 + i * 5) * (0.28 + 0.72 * V(f, a)), transform: `translateY(${(1 - S(f, a)) * 20}px)`}}><div style={{fontSize: 120}}>{e}</div><H1 size={48} c={c}>{i + 1}. {t}</H1><div style={{marginTop: 14}}><Nho size={i === 2 ? 25 : 32} c={U.ink}>{n}</Nho></div>{i === 1 && <div style={{marginTop: 16, display: 'inline-block', padding: '8px 22px', borderRadius: 10, background: '#e9edf2', opacity: V(f, at(14, 'Sum'))}}><H1 size={30}>Sum: 38.394.000</H1></div>}</div>)}
            <Vien at={at(14, 'Con')} x={960} y={780} c="#0e1628" size={46}>Con số mang tên bạn: bạn đã tự kiểm</Vien>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>{([['File doanh số mẫu', 'Hỏi ba câu, dò đủ ba ngày', at(15, 'Một')], ['File có công thức', 'Thử ba cú bấm', at(15, 'Hai')], ['Bảng nhập tay của bạn', 'Dặn dọn, kèm Nhật ký sửa', at(15, 'Ba', 3)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}</div>
            <Fade at={at(15, 'Hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 650, textAlign: 'center'}}><H1 size={44} c={U.teal}>Tiếp theo → Bài 12: Cho Claude nghĩ kỹ hơn</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 760, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: C.muted, opacity: V(f, at(15, 'mười'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Câu trả lời trong video là kết quả chạy thật bằng Claude Code, Sonnet 5.5, ngày 25/11/2026, có rút gọn; mỗi cách chạy một lần.<br />Bảng tính là hình vẽ lại từ file thật. Dữ liệu là hư cấu.</div>
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="0" text="Chuẩn bị" />
          <Buoc at={st(3) + 4} out={en(5) - 6} n="1" text="Hỏi số liệu" />
          <Buoc at={st(6) + 4} out={en(8) - 6} n="2" text="Công thức thật" />
          <Buoc at={st(9) + 4} out={en(12) - 6} n="3" text="Dọn bảng nhập tay" />
          <Buoc at={st(13) + 4} out={en(13) - 6} n="4" text="Rà công thức" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="✓" text="Kiểm ba lớp" />
          {/* CANH-MOI: cảnh 9 của bản 2: biểu đồ (chưa có đoạn quay CB11-B1: dùng ảnh biểu đồ thật của bài) */}
          <Scene from={st0(9)} to={en0(9)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st0(9) + 4)}}><H1 size={52}>Xem nhanh bằng <span style={{color: TEAL}}>biểu đồ</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, width: 800, height: 705, borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, st0(9) + 8)}}>
              <Img src={staticFile('bai11/03-bieu-do.webp')} style={{position: 'absolute', width: 2016, left: -1218, top: -70}} />
              <div style={{position: 'absolute', left: 140, top: 664, width: 610, height: 46, borderRadius: 10, border: `4px solid ${RED}`, opacity: V(f, at0(9, 'kiểm'))}} />
            </div>
            <div style={{position: 'absolute', left: 120, top: 898, fontFamily: FONT, fontSize: 22, color: '#7a8596', opacity: V(f, st0(9) + 8)}}>Ảnh của bài: biểu đồ trong file Claude tạo (Sonnet 5.5).</div>
            <div style={{position: 'absolute', left: 1000, right: 100, top: 190, display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT}}>
              {([['1', 'Nhờ vẽ biểu đồ', 'ngay trong câu trả lời', at0(9, 'vẽ')], ['2', 'Bấm, kéo xem được', 'xem nhanh từng cột', at0(9, 'bấm')], ['3', 'Muốn giữ lại', 'lưu thành Artifact', at0(9, 'lưu')]] as const).map(([n, t, s2, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><TheK a={a} c={TEAL} n={n} t={t} s={s2} size={34} ss={26} /></div>
              ))}
              <div style={{marginTop: 10, padding: '20px 26px', borderRadius: 22, background: '#fdecec', border: `4px solid ${RED}`, opacity: V(f, at0(9, 'kiểm')), transform: `scale(${S(f, at0(9, 'kiểm'))})`}}>
                <div style={{fontSize: 36, fontWeight: 800, color: RED}}>Đẹp vẫn phải kiểm số</div>
                <div style={{fontSize: 27, fontWeight: 600, color: '#16181d', marginTop: 6}}>Trục ngày ra “46314…” thay vì 19/10</div>
              </div>
            </div>
          </Scene>
          {/* cảnh 16 của bản 2: áp dụng (ảnh file có công thức thật của bài) */}
          <Scene from={st0(16)} to={en0(16)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st0(16) + 4)}}><H1 size={52}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, width: 800, height: 360, borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, st0(16) + 8)}}>
              <Img src={staticFile('bai11/02-file-excel-cong-thuc.webp')} style={{position: 'absolute', width: 2016, left: -1218, top: -168}} />
            </div>
            <div style={{position: 'absolute', left: 120, top: 580, fontFamily: FONT, fontSize: 22, color: '#7a8596', opacity: V(f, st0(16) + 8)}}>Ảnh của bài: file doanh số có công thức thật.</div>
            <div style={{position: 'absolute', left: 1000, right: 100, top: 200, display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT}}>
              {([['1', 'Chọn một bảng', 'bạn làm mỗi tuần', at0(16, 'chọn')], ['2', 'Ghi trước 2 con số', 'biết chắc, làm đáp án kiểm', at0(16, 'ghi')], ['3', 'File có công thức thật', 'lần sau chỉ thay dữ liệu', at0(16, 'file')]] as const).map(([n, t, s2, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><TheK a={a} c={U.teal} n={n} t={t} s={s2} size={34} ss={26} /></div>
              ))}
            </div>
          </Scene>
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st0(a), to: en0(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void Dau; void PUR;
