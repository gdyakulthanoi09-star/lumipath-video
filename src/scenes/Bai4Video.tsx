// Video bài 4 "Dùng Claude trên điện thoại": ba hóa đơn thành bảng tạm ứng, câu trả lời là kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {C, FONT, FPS} from '../lib/tokens';
import {cl, ramp, spr} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Ic, kf, Noi, PhuDe, SERIF, U} from './MoPhong';
import voJ from '../vo4.json';
import tlJ from '../timeline4.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const HD = (i: number) => staticFile(`bai4/hoa-don-${i}.jpg`);
const OR = '#c9761c';

export const H1: React.FC<{children: React.ReactNode; size?: number; c?: string; style?: React.CSSProperties}> = ({children, size = 34, c = U.ink, style}) => <div style={{fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.28, color: c, ...style}}>{children}</div>;
export const Nho: React.FC<{children: React.ReactNode; size?: number; c?: string}> = ({children, size = 24, c = '#5f6b7a'}) => <div style={{fontFamily: FONT, fontWeight: 500, fontSize: size, lineHeight: 1.4, color: c}}>{children}</div>;
export const Vien: React.FC<{at: number; out?: number; x: number; y: number; c: string; children: React.ReactNode; size?: number}> = ({at: a, out = 1e7, x, y, c, children, size = 30}) => {
  const f = useCurrentFrame(); const s = spr(f, a, {damping: 12, stiffness: 190, mass: 0.5});
  if (f < a - 1 || f > out + 10) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, opacity: 1 - ramp(f, out, 8), padding: '10px 26px', borderRadius: 999, background: c, color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: size, whiteSpace: 'nowrap', boxShadow: '0 12px 28px rgba(20,40,80,0.2)'}}>{children}</div>;
};
const V = (f: number, a: number, len = 10) => ramp(f, a, len);

// ---------- điện thoại ----------
const PW = 410, PH = 806;
export const DT: React.FC<{x: number; y?: number; s?: number; r?: number; children: React.ReactNode; dark?: boolean}> = ({x, y = 64, s = 1, r = 0, children, dark}) => (
  <div style={{position: 'absolute', left: x, top: y, width: PW, height: PH, transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: '50% 50%', borderRadius: 58, background: '#15171c', boxShadow: '0 34px 80px rgba(20,40,80,0.32), inset 0 0 0 3px #3b4049', padding: 12, boxSizing: 'border-box'}}>
    <div style={{position: 'relative', width: PW - 24, height: PH - 24, borderRadius: 48, overflow: 'hidden', background: dark ? '#0b0c0f' : '#fff'}}>
      {children}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 44, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 30px', fontFamily: FONT, fontWeight: 600, fontSize: 18, color: dark ? '#fff' : U.ink}}><span>21:04</span><span style={{fontSize: 14}}>5G ▮▮▮</span></div>
      <div style={{position: 'absolute', left: 138, top: 10, width: 110, height: 28, borderRadius: 16, background: '#15171c'}} />
    </div>
  </div>
);
const Anh: React.FC<{i: number; w: number; h?: number; style?: React.CSSProperties}> = ({i, w, h = w * 1.27, style}) => <Img src={HD(i)} style={{width: w, height: h, objectFit: 'cover', borderRadius: 12, ...style}} />;

// Ứng dụng trên điện thoại (mô phỏng)
const AppDT: React.FC<{chips: number; text: string; sheet: number; sent?: boolean; children?: React.ReactNode; hot?: string}> = ({chips, text, sheet, sent, children, hot}) => {
  const btn = (k: string, n: string) => <div style={{width: 42, height: 42, borderRadius: 21, display: 'flex', alignItems: 'center', justifyContent: 'center', background: hot === k ? 'rgba(15,159,143,0.18)' : 'transparent', boxShadow: hot === k ? '0 0 0 4px ' + U.teal : 'none'}}><Ic n={n} s={25} /></div>;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fff', fontFamily: FONT}}>
      <div style={{position: 'absolute', top: 54, left: 0, right: 0, textAlign: 'center', fontFamily: SERIF, fontWeight: 600, fontSize: 22, color: U.ink}}>Claude</div>
      {children}
      <div style={{position: 'absolute', left: 14, right: 14, bottom: 22, borderRadius: 26, border: '1.5px solid #d9d5cb', background: '#fff', padding: '12px 10px 6px', boxShadow: '0 -4px 20px rgba(0,0,0,0.05)'}}>
        {chips > 0 && !sent && <div style={{display: 'flex', gap: 8, marginBottom: 8, paddingLeft: 6}}>{[1, 2, 3].map((i) => <div key={i} style={{opacity: Math.max(0, Math.min(1, chips - i + 1)), transform: `scale(${0.6 + 0.4 * Math.max(0, Math.min(1, chips - i + 1))})`}}><Anh i={i} w={82} h={92} /></div>)}</div>}
        <div style={{minHeight: 26, padding: '0 10px', fontSize: 17, lineHeight: 1.4, color: text && !sent ? U.ink : '#8d8a83', maxHeight: 150, overflow: 'hidden'}}>{!sent && text ? text : 'Nhắn cho Claude'}</div>
        <div style={{display: 'flex', alignItems: 'center', marginTop: 4}}>{btn('plus', 'plus')}<div style={{flex: 1}} />{btn('mic', 'mic')}{text && !sent ? <div style={{width: 40, height: 40, borderRadius: 20, background: U.acc, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 6}}><Ic n="up" s={22} c="#fff" w={2} /></div> : btn('wave', 'wave')}</div>
      </div>
      {sheet > 0 && <div style={{position: 'absolute', left: 0, right: 0, bottom: -240 + 240 * sheet, height: 240, borderRadius: '30px 30px 0 0', background: '#f5f4f1', boxShadow: '0 -14px 50px rgba(0,0,0,0.25)', padding: 22, boxSizing: 'border-box'}}><div style={{display: 'flex', gap: 14}}>{[['ghost', 'Máy ảnh'], ['art', 'Ảnh'], ['file', 'File']].map(([n, t], i) => <div key={t} style={{flex: 1, height: 104, borderRadius: 18, background: i === 1 ? '#e3f4f1' : '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 17, fontWeight: 600}}><Ic n={n === 'ghost' ? 'des' : n} s={32} />{t}</div>)}</div></div>}
    </div>
  );
};

// ---------- bảng thật ----------
const ROW = [['1', '18/11/2026', 'Siêu thị Mini An Phú', 'Giấy A4, bút bi, kẹp giấy', '466.000'], ['2', '19/11/2026', 'Quán cơm Bà Năm', 'Cơm trưa tiếp khách', '280.000'], ['3', '20/11/2026', 'Bãi xe tòa nhà Mẫu', 'Vé gửi xe tháng', 'không đọc được']];
const Bang: React.FC<{a: number; step?: number; upd?: number; tot?: number; hlCell?: number; hlTot?: number; legend?: number; w?: number}> = ({a, step = 8, upd, tot, hlCell, hlTot, legend, w = 1120}) => {
  const f = useCurrentFrame(); const u = upd !== undefined ? V(f, upd, 12) : 0;
  const W = [60, 172, 270, w - 60 - 172 - 270 - 270, 270];
  const cell = (t: React.ReactNode, i: number, st2: React.CSSProperties = {}) => <div key={i} style={{width: W[i], boxSizing: 'border-box', padding: '15px 14px', textAlign: i === 4 ? 'right' : 'left', ...st2}}>{t}</div>;
  const T = tot !== undefined ? Math.round(interpolate(f, [tot, tot + 22], [746, 896], cl)) : 746;
  return (
    <div style={{width: w, fontFamily: FONT, fontSize: 25, color: U.ink, borderRadius: 20, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 60px rgba(20,40,80,0.18)'}}>
      <div style={{display: 'flex', background: '#eef2f7', fontWeight: 700, fontSize: 22, opacity: V(f, a)}}>{['STT', 'Ngày', 'Nơi bán', 'Nội dung', 'Số tiền (đồng)'].map((t, i) => cell(t, i))}</div>
      {ROW.map((r, k) => {
        const red = k === 2 && u < 0.5; const lg = legend !== undefined ? V(f, legend + k * 4, 10) : 0;
        return <div key={k} style={{display: 'flex', alignItems: 'center', borderTop: '1px solid #e8edf3', opacity: V(f, a + 6 + k * step), transform: `translateX(${(1 - V(f, a + 6 + k * step)) * 40}px)`, background: lg > 0 ? (k === 2 ? `rgba(201,118,28,${0.14 * lg})` : `rgba(15,159,143,${0.1 * lg})`) : '#fff'}}>
          {r.map((t, i) => {
            if (k === 2 && i === 3) return cell(<>{t}{u > 0 && <span style={{color: OR, fontWeight: 600, opacity: u}}>; số tiền do người nộp xác nhận</span>}</>, i);
            if (k === 2 && i === 4) { const h = hlCell !== undefined ? V(f, hlCell) : 0; return cell(<b style={{color: red ? U.red : OR, background: red ? `rgba(229,72,77,${0.16 * h})` : 'transparent', padding: '4px 8px', borderRadius: 8, boxShadow: red && h ? `0 0 0 ${3 * h}px ${U.red}` : 'none', whiteSpace: 'nowrap'}}>{red ? t : '150.000'}</b>, i); }
            return cell(i === 4 ? <b>{t}</b> : t, i);
          })}</div>;
      })}
      <div style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center', borderTop: '2px solid #cfd7e2', padding: '16px 14px', fontWeight: 700, opacity: V(f, a + 10 + 3 * step), background: hlTot !== undefined ? `rgba(242,181,68,${0.28 * V(f, hlTot)})` : '#fff'}}>Tổng cộng<span style={{marginLeft: 24, fontSize: 32, color: u >= 0.5 ? U.teal : U.ink}}>{T}.000</span>{u < 0.5 && <span style={{marginLeft: 12, color: OR}}>(chưa tính hóa đơn 3)</span>}</div>
    </div>
  );
};

const may = (f: number, a: number, t: string, cps = 22) => t.slice(0, Math.max(0, Math.floor(((f - a) / FPS) * cps)));
const CHAP = [['Vì sao', 1, 2], ['Chụp', 3, 4], ['Gửi và dặn', 5, 6], ['Đọc kết quả', 7, 7], ['Soát', 8, 9], ['Máy tính', 10, 10], ['Nói thay gõ', 11, 11], ['An toàn', 12, 12], ['Tự làm', 13, 14]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai4Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  // cảnh 3: khung ngắm
  const sang = at(3, 'sáng'), song = at(3, 'song'), bon = at(3, 'bốn'), tong = at(3, 'tổng'), moi = at(3, 'mỗi');
  const br = kf(f, [[sang - 4, 0.6], [sang + 12, 1]], 1), tilt = kf(f, [[song - 4, 1], [song + 14, 0]], 1), shift = kf(f, [[bon - 4, 1], [bon + 14, 0]], 1);
  // cảnh 5
  const PL = at(5, 'dấu') + 10, CH = at(5, 'chọn'), chips = kf(f, [[at(5, 'ba') - 2, 0], [at(5, 'ba') + 22, 3]], 1);
  const sheet = V(f, PL + 6, 10) * (1 - V(f, CH + 10, 8));
  const c6 = {a: at(6, 'một'), b: at(6, 'hai'), c: at(6, 'ba', 1), t: at(6, 'sáu'), n: at(6, 'Nhưng'), m: at(6, 'Một', 1)};
  const L6 = [['Lập bảng tạm ứng từ 3 hóa đơn đính kèm.', c6.a, U.teal, 'Số lượng'], ['Cột: STT | Ngày | Nơi bán | Nội dung | Số tiền (đồng). Cuối bảng có dòng Tổng cộng.', c6.b, U.blue, 'Các cột'], ['Chỗ nào mờ, bị che, không chắc thì ghi “không đọc được”, không tự đoán.', c6.c, OR, 'Lối thoát']] as const;
  const cong = at(8, 'Cộng');
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 */}
          <Scene from={0} to={en(1)} noIn>
            {[1, 2, 3].map((i) => { const s = spr(f, at(1, 'ba') - 10 + i * 6, {damping: 13, stiffness: 110, mass: 0.9}); return <div key={i} style={{position: 'absolute', left: 150 + (i - 1) * 300, top: 330 + (1 - s) * -420, transform: `rotate(${[-9, 5, 12][i - 1]}deg) scale(${0.9 + 0.1 * s})`, opacity: V(f, at(1, 'ba') - 10 + i * 6, 5)}}><Anh i={i} w={290} style={{boxShadow: '0 20px 40px rgba(20,40,80,0.28)'}} /></div>; })}
            <DT x={1330} r={kf(f, [[0, 8], [40, 2]], 1)}>
              <div style={{position: 'absolute', inset: 0, background: '#eef3f9', padding: '90px 18px', boxSizing: 'border-box', fontFamily: FONT}}>
                <div style={{fontWeight: 700, fontSize: 24, marginBottom: 20}}>Kế toán</div>
                <div style={{background: '#fff', borderRadius: '22px 22px 22px 6px', padding: '16px 20px', fontSize: 24, lineHeight: 1.4, opacity: V(f, at(1, 'Kế')), transform: `scale(${spr(f, at(1, 'Kế'), {damping: 12, stiffness: 180, mass: 0.5})})`, transformOrigin: '0 0'}}>Em gửi bảng tạm ứng <b style={{color: U.red}}>tối nay</b> nhé. Nhớ đủ hóa đơn.</div>
                <div style={{marginTop: 30, background: '#dfe6ef', borderRadius: 20, padding: '18px', fontSize: 22, opacity: V(f, at(1, 'còn')), color: '#5f6b7a'}}>💻 Máy tính: ở cơ quan</div>
              </div>
            </DT>
            <div style={{position: 'absolute', left: 150, top: 110, width: 1100}}><Fade at={8}><Nho size={30}>Bài 4 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={72}>Dùng Claude trên điện thoại</H1></Fade></div>
            <Vien at={at(1, 'chỉ')} x={760} y={800} c={U.teal} size={38}>Ba tờ giấy → một bảng, chỉ bằng điện thoại</Vien>
          </Scene>

          {/* 2 */}
          <Scene from={st(2)} to={en(2)}>
            <DT x={250} s={0.86}><AppDT chips={0} text="" sheet={0}>{['Tóm tắt bảng giá', 'Email mời họp', 'Bảng tạm ứng'].map((t, i) => <div key={t} style={{margin: i ? '14px 22px' : '110px 22px 14px', padding: '16px 18px', borderRadius: 16, background: '#f3f5f8', fontSize: 20, fontWeight: 600, opacity: V(f, at(2, 'chung', 1) - 4 + i * 5)}}>{t}</div>)}</AppDT></DT>
            <div style={{position: 'absolute', left: 1040, top: 160, width: 640, height: 430, borderRadius: 24, background: '#1d2027', padding: 14, boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(20,40,80,0.25)'}}><div style={{width: '100%', height: '100%', borderRadius: 14, background: '#fff', padding: 26, boxSizing: 'border-box'}}>{['Tóm tắt bảng giá', 'Email mời họp', 'Bảng tạm ứng'].map((t, i) => <div key={t} style={{marginBottom: 16, padding: '18px 22px', borderRadius: 14, background: '#f3f5f8', fontFamily: FONT, fontSize: 26, fontWeight: 600, opacity: V(f, at(2, 'lịch') + i * 5)}}>{t}</div>)}</div></div>
            <div style={{position: 'absolute', left: 980, top: 590, width: 760, height: 26, borderRadius: '0 0 30px 30px', background: '#2b303a'}} />
            <svg width={420} height={80} style={{position: 'absolute', left: 640, top: 330}}><line x1={10} y1={40} x2={10 + 380 * V(f, at(2, 'chung'), 16)} y2={40} stroke={U.teal} strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" />{[0, 1, 2].map((k) => { const p = ((f + k * 22) % 66) / 66; return <circle key={k} cx={20 + 370 * (k % 2 ? 1 - p : p)} cy={40} r={11} fill={U.teal} opacity={V(f, at(2, 'chung') + 14)} />; })}</svg>
            <Vien at={at(2, 'tài')} out={at(2, 'Nhớ') - 4} x={850} y={290} c={U.teal}>Một tài khoản, một lịch sử</Vien>
            <Vien at={at(2, 'thu')} x={455} y={866} c={U.teal} size={44}>Điện thoại để THU</Vien>
            <Vien at={at(2, 'soát')} x={1360} y={720} c={U.blue} size={44}>Máy tính để SOÁT</Vien>
            <Vien at={at(2, 'ảnh')} x={790} y={520} c="#6b7686" size={26}>máy ảnh, luôn bên bạn</Vien>
            <Vien at={at(2, 'màn')} x={1360} y={800} c="#6b7686" size={26}>màn hình lớn, dò từng số</Vien>
          </Scene>

          {/* 3 khung ngắm */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 130, top: 76, width: 1060, height: 790, borderRadius: 34, background: '#0b0c0f', overflow: 'hidden', boxShadow: '0 30px 80px rgba(20,40,80,0.3)'}}>
              {f < moi - 2 ? (
                <div style={{position: 'absolute', inset: 0, perspective: 1300}}>
                  <Img src={HD(1)} style={{position: 'absolute', left: 250 - 30 * shift, top: 10 + 215 * shift, width: 570 + 150 * shift, filter: `brightness(${br})`, transform: `rotateX(${38 * tilt}deg) rotateY(${-22 * tilt}deg) rotateZ(${-7 * tilt}deg)`}} />
                  <div style={{position: 'absolute', left: 120, top: -60, width: 420, height: 900, background: 'radial-gradient(closest-side, rgba(0,0,0,0.55), transparent)', opacity: 1 - V(f, sang, 12), transform: 'rotate(24deg)'}} />
                </div>
              ) : [1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 40 + (i - 1) * 335, top: 170, opacity: V(f, moi + i * 5), transform: `scale(${spr(f, moi + i * 5, {damping: 13, stiffness: 170, mass: 0.6})})`}}><Anh i={i} w={310} h={400} style={{boxShadow: '0 0 0 4px ' + U.teal}} /></div>)}
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y], k) => { const on = V(f, bon + 8 + k * 4, 8); return <div key={k} style={{position: 'absolute', left: x ? 770 : 240, top: y ? 690 : 30, width: 60, height: 60, borderLeft: x ? 'none' : '7px solid', borderRight: x ? '7px solid' : 'none', borderTop: y ? 'none' : '7px solid', borderBottom: y ? '7px solid' : 'none', borderColor: on > 0.5 ? U.teal : '#ffffff88', opacity: f < moi - 2 ? 0.9 : 0}} />; })}
              {f >= tong && f < moi - 2 && <div style={{position: 'absolute', left: 290, top: 355, width: 460, height: 80, borderRadius: 14, border: '5px solid ' + U.amber, opacity: V(f, tong), boxShadow: '0 0 30px rgba(242,181,68,0.6)'}} />}
            </div>
            <div style={{position: 'absolute', left: 1250, top: 110, width: 560}}>
              <Fade at={at(3, 'Claude')}><H1 size={42}>Bạn đọc được thì Claude mới đọc được</H1></Fade>
              {[['Giấy phẳng, đủ sáng', sang], ['Máy song song với giấy', song], ['Lấy đủ bốn góc', bon], ['Mỗi tờ một ảnh', moi]].map(([t, a], i) => { const ok = spr(f, a as number, {damping: 11, stiffness: 190, mass: 0.5}); return <div key={t as string} style={{marginTop: i ? 22 : 40, display: 'flex', alignItems: 'center', gap: 22, opacity: 0.35 + 0.65 * V(f, a as number)}}><div style={{width: 62, height: 62, borderRadius: 31, background: f >= (a as number) ? U.teal : '#d5dde8', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 34, transform: `scale(${f >= (a as number) ? ok : 0.85})`}}>{f >= (a as number) ? '✓' : i + 1}</div><H1 size={40}>{t}</H1></div>; })}
            </div>
          </Scene>

          {/* 4 phóng vào dòng tiền */}
          <Scene from={st(4)} to={en(4)}>
            {([[1, at(4, 'một'), 530, 715, 'Rõ', U.teal, '466.000'], [2, at(4, 'hai'), 420, 862, 'Rõ', U.teal, '280.000 đ'], [3, at(4, 'ba'), 560, 655, 'Nhòe', U.red, '?']] as const).map(([i, a, cx, cy, t, c]) => {
              const on = V(f, a, 8); const x = 170 + (i - 1) * 550; const k = 480 / 1100;
              return (
                <React.Fragment key={i}>
                  <div style={{position: 'absolute', left: x, top: 90, opacity: V(f, st(4) + i * 5)}}><Anh i={i} w={480} h={611} style={{filter: on ? 'none' : 'brightness(0.85)', boxShadow: on > 0.5 ? `0 0 0 6px ${c}` : '0 16px 40px rgba(20,40,80,0.2)'}} /></div>
                  {on > 0 && <div style={{position: 'absolute', left: x - 20, top: 90 + cy * k - 80, width: 520, height: 160, borderRadius: 26, overflow: 'hidden', border: '7px solid #fff', boxShadow: '0 20px 50px rgba(0,0,0,0.35)', opacity: on, transform: `scale(${0.6 + 0.4 * spr(f, a, {damping: 13, stiffness: 160, mass: 0.6})})`}}><Img src={HD(i)} style={{position: 'absolute', width: 1100 * 0.72, left: 260 - cx * 0.72, top: 80 - cy * 0.72}} /></div>}
                  <Vien at={a + 8} x={x + 240} y={770} c={c} size={40}>{t === 'Rõ' ? '✓ Rõ' : '✕ Nhòe chỗ số tiền'}</Vien>
                </React.Fragment>
              );
            })}
            <Noi at={at(4, 'Cứ')} out={en(4) - 4} x={460} y={828} w={1000} dx={0} dy={30} pad="8px 24px"><div style={{textAlign: 'center'}}><H1 size={36}>Giữ tờ ba lại: xem Claude xử lý thế nào</H1></div></Noi>
          </Scene>

          {/* 5 gửi */}
          <Scene from={st(5)} to={en(5)}>
            <DT x={755} s={1}><AppDT chips={chips} text="" sheet={sheet} hot={f >= at(5, 'chạm') && f < PL + 8 ? 'plus' : ''} /></DT>
            <Vien at={at(5, 'chạm')} out={CH - 4} x={560} y={800} c={U.teal} size={34}>1 · Dấu cộng</Vien>
            <Vien at={CH} out={at(5, 'Gửi') - 2} x={1370} y={700} c={U.blue} size={34}>2 · Chọn cả ba ảnh</Vien>
            <Noi at={at(5, 'Gửi')} out={en(5) - 4} x={1240} y={360} w={520}><H1 size={44} c={U.teal}>Một tin nhắn, đủ ba ảnh</H1><Nho size={28}>Claude thấy cả ba cùng lúc nên đối chiếu được.</Nho></Noi>
            <div style={{position: 'absolute', left: 120, top: 800, width: 480, opacity: V(f, st(5) + 10)}}><Nho size={20}>Màn hình mô phỏng do Lumipath vẽ. Nút trên máy bạn có thể nằm khác.</Nho></div>
          </Scene>

          {/* 6 dặn */}
          <Scene from={st(6)} to={en(6)}>
            <DT x={120}><AppDT chips={3} sheet={0} text={f < c6.a ? '' : [L6[0][0], f >= c6.b ? L6[1][0] : '', f >= c6.c ? L6[2][0] : ''].join(' ').slice(0, f < c6.b ? Math.floor((f - c6.a) * 0.9) : f < c6.c ? 40 + Math.floor((f - c6.b) * 1.4) : 126 + Math.floor((f - c6.c) * 1.3))} /></DT>
            {L6.map(([t, a, c, n], i) => { const dim = i < 2 && f >= c6.t ? 0.35 : 1; const gone = i === 2 && f >= c6.t - 4 && f < c6.n; return (
              <div key={n} style={{position: 'absolute', left: 620, top: 92 + i * 178, width: 1180, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 24, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 18px 44px rgba(20,40,80,0.13)', opacity: V(f, a) * dim * (gone ? 0.45 : 1), transform: `translateX(${(1 - V(f, a, 12)) * 50}px)`, textDecoration: gone ? 'line-through' : 'none'}}><Nho size={26} c={c}>{`Câu ${i + 1} · ${n}`}</Nho><H1 size={34}>{t}</H1></div>
            ); })}
            {f >= c6.t - 6 && <div style={{position: 'absolute', left: 620, top: 640, width: 1180, display: 'flex', gap: 14, opacity: 1 - V(f, c6.m - 4, 8)}}>{[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{flex: 1, padding: '14px 8px', borderRadius: 18, background: '#fff', boxShadow: '0 12px 28px rgba(20,40,80,0.12)', textAlign: 'center', opacity: V(f, c6.t - 4 + k * 5), transform: `scale(${spr(f, c6.t - 4 + k * 5, {damping: 12, stiffness: 190, mass: 0.5})})`}}><Nho size={21}>{k < 3 ? 'Haiku' : 'Sonnet'}</Nho><H1 size={23} c={U.teal} style={{whiteSpace: 'nowrap'}}>✓ không đoán</H1></div>)}</div>}
            <Vien at={c6.n} out={c6.m - 4} x={1210} y={815} c={OR} size={32}>Ảnh của bạn có thể mờ kiểu khác</Vien>
            <Vien at={c6.m} x={1210} y={720} c={U.teal} size={46}>Một dòng chữ, đổi lấy yên tâm</Vien>
          </Scene>

          {/* 7 kết quả */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 260, top: 96}}><H1 size={50}>Câu trả lời thật</H1></div>
            <div style={{position: 'absolute', left: 1130, top: 118}}><Nho size={24}>Sonnet 5.5, 24/11/2026, cột Nội dung rút gọn</Nho></div>
            <div style={{position: 'absolute', left: 260, top: 190, transform: 'scale(1.2)', transformOrigin: '0 0'}}><Bang w={1200} a={st(7) + 8} hlCell={at(7, 'không')} hlTot={at(7, 'bảy')} /></div>
            {[0, 1, 2].map((k) => <div key={k} style={{position: 'absolute', left: 150, top: 278 + k * 78, width: 60, height: 50, opacity: V(f, at(7, 'Đủ') + k * 5) * (1 - V(f, at(7, 'Dòng', 1), 8))}}><H1 size={40} c={U.teal}>{k + 1}✓</H1></div>)}
            <Vien at={at(7, 'không')} out={at(7, 'Và') - 4} x={960} y={760} c={U.red} size={42}>Không đọc được thì nói không đọc được</Vien>
            <Vien at={at(7, 'chưa')} x={960} y={760} c={OR} size={42}>Nói rõ con số này còn thiếu gì</Vien>
          </Scene>

          {/* 8 soát */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 86, textAlign: 'center'}}><H1 size={60}>Soát ba việc</H1></div>
            {[['Đếm', at(8, 'Đếm'), U.teal], ['So', at(8, 'So'), U.blue], ['Cộng', cong, OR]].map(([t, a, c], i) => (
              <div key={t as string} style={{position: 'absolute', left: 130 + i * 570, top: 200, width: 520, height: 640, borderRadius: 30, background: '#fff', borderTop: `10px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.15)', boxSizing: 'border-box', padding: '26px 30px', opacity: 0.25 + 0.75 * V(f, a as number), transform: `translateY(${(1 - V(f, a as number, 12)) * 24}px)`}}>
                <H1 size={50} c={c as string}>{i + 1}. {t}</H1>
                {i === 0 && <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 34}}>{[1, 2, 3].map((k) => <div key={k} style={{textAlign: 'center', opacity: V(f, at(8, 'Đếm') + 10 + k * 8)}}><Anh i={k} w={140} h={180} /><div style={{marginTop: 24, height: 70, borderRadius: 14, background: '#eaf6f4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26, color: U.teal}}>Dòng {k}</div></div>)}</div>}
                {i === 1 && <div style={{marginTop: 20}}>{[['466.000', '466.000'], ['280.000', '280.000'], ['18/11', '18/11']].map(([x, y], k) => <div key={k} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, fontFamily: FONT, fontWeight: 700, fontSize: 34, opacity: V(f, at(8, 'So') + 8 + k * 8)}}><span style={{fontFamily: 'monospace', background: '#f6f1e4', padding: '8px 18px', borderRadius: 10}}>{x}</span><span style={{color: U.teal}}>=</span><span style={{background: '#eef2f7', padding: '8px 18px', borderRadius: 10}}>{y}</span></div>)}
                  <div style={{marginTop: 40, display: 'flex', gap: 24, justifyContent: 'center'}}>{[['1', '7', at(8, 'một')], ['5', '6', at(8, 'năm')]].map(([x, y, a2]) => <div key={x as string} style={{padding: '14px 28px', borderRadius: 20, background: '#fdecec', opacity: V(f, a2 as number), transform: `scale(${spr(f, a2 as number, {damping: 10, stiffness: 180, mass: 0.6})})`}}><H1 size={60} c={U.red}>{x} <span style={{fontSize: 34}}>↔</span> {y}</H1></div>)}</div></div>}
                {i === 2 && <div style={{marginTop: 30}}><div style={{height: 130, borderRadius: 20, background: '#10151f', color: '#8ff0d6', fontFamily: 'monospace', fontSize: 44, padding: '14px 24px', boxSizing: 'border-box', textAlign: 'right', lineHeight: 1.25}}><div style={{fontSize: 30, color: '#9fb0c4'}}>{may(f, cong + 6, '466.000 + 280.000', 14)}</div>{f >= cong + 46 ? '746.000' : ''}</div><div style={{display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginTop: 20}}>{'789÷456×123-0.=+'.split('').map((k, n) => { const hit = f >= cong + 6 && f < cong + 46 && Math.floor((f - cong - 6) / 4) % 16 === n; return <div key={n} style={{height: 68, borderRadius: 14, background: hit ? OR : '#eef2f7', color: hit ? '#fff' : U.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30}}>{k}</div>; })}</div></div>}
              </div>
            ))}
            <Vien at={cong + 50} x={1530} y={872} c={U.teal} size={36}>✓ Khớp</Vien>
          </Scene>

          {/* 9 điền */}
          <Scene from={st(9)} to={en(9)}>
            <Noi at={st(9) + 4} out={at(9, 'Nhắn') - 2} x={180} y={120} w={620} dx={-60}><div style={{display: 'flex', alignItems: 'center', gap: 22}}><div style={{width: 80, height: 80, borderRadius: 40, background: U.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40}}>📞</div><div><Nho size={28}>Bãi xe</Nho><H1 size={50}>{f >= at(9, 'một') ? '150.000 đồng' : 'đang gọi…'}</H1></div></div></Noi>
            <Noi at={at(9, 'Nhắn')} out={en(9) - 6} x={180} y={110} w={1560} dx={0} dy={-30}><Nho size={26}>Bạn nhắn</Nho><H1 size={35}>{may(f, at(9, 'Nhắn') + 4, 'Hóa đơn 3 là 150.000 đồng (tôi đã hỏi lại bãi xe). Cập nhật bảng và tổng. Ở cột Nội dung dòng 3 ghi thêm “số tiền do người nộp xác nhận”.', 46)}</H1></Noi>
            <div style={{position: 'absolute', left: 330, top: 310}}><Bang w={1260} a={st(9)} step={2} upd={at(9, 'xác')} tot={at(9, 'tám')} legend={at(9, 'dòng')} /></div>
            <Vien at={at(9, 'giấy')} x={660} y={820} c={U.teal} size={34}>Lấy từ giấy</Vien>
            <Vien at={at(9, 'lời')} x={1200} y={820} c={OR} size={34}>Lấy từ lời bạn</Vien>
          </Scene>

          {/* 10 máy tính */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 190, top: 76, width: 1540, height: 790, borderRadius: 24, background: '#fff', boxShadow: '0 34px 90px rgba(20,40,80,0.24)', overflow: 'hidden', fontFamily: FONT}}>
              <div style={{height: 40, background: '#eef1f5', display: 'flex', alignItems: 'center', gap: 9, padding: '0 18px'}}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 12, height: 12, borderRadius: 6, background: c}} />)}<span style={{marginLeft: 14, fontSize: 16, color: C.muted}}>Màn hình mô phỏng claude.ai, do Lumipath vẽ lại</span></div>
              <div style={{position: 'absolute', left: 0, top: 40, bottom: 0, width: 300, background: '#fafafa', borderRight: '1px solid #e6e6e6', padding: 20, boxSizing: 'border-box'}}><div style={{fontFamily: SERIF, fontWeight: 600, fontSize: 24, marginBottom: 20}}>Claude</div>{['Bảng tạm ứng', 'Tóm tắt bảng giá', 'Email mời họp'].map((t, i) => <div key={t} style={{padding: '12px 14px', borderRadius: 10, fontSize: 20, fontWeight: 600, background: i === 0 ? `rgba(15,159,143,${0.16 * V(f, at(10, 'nằm'))})` : 'transparent', boxShadow: i === 0 ? `0 0 0 ${3 * V(f, at(10, 'nằm'))}px ${U.teal}` : 'none'}}>{t}</div>)}</div>
              <div style={{position: 'absolute', left: 340, top: 70, right: 30}}>
                <div style={{display: 'flex', justifyContent: 'flex-end', gap: 12, opacity: V(f, at(10, 'ảnh'))}}>{[1, 2, 3].map((i) => <Anh key={i} i={i} w={110} h={130} />)}</div>
                <div style={{marginTop: 18, opacity: V(f, at(10, 'bảng')), transform: 'scale(0.9)', transformOrigin: '0 0'}}><Bang w={1260} a={st(10) - 60} step={0} upd={st(10) - 40} tot={st(10) - 60} /></div>
              </div>
              <div style={{position: 'absolute', left: 340, right: 40, bottom: 26, height: 76, borderRadius: 20, border: '2px solid ' + (f >= at(10, 'Gõ') ? U.blue : '#dcd8cf'), display: 'flex', alignItems: 'center', padding: '0 24px', fontSize: 27, fontWeight: 500}}>{f >= at(10, 'Gõ') ? may(f, at(10, 'chuyển') - 4, 'Chuyển bảng này thành email gửi kế toán.', 22) : <span style={{color: '#8d8a83'}}>Reply</span>}</div>
            </div>
            <Noi at={at(10, 'Không')} out={en(10) - 4} x={1010} y={500} w={700} style={{border: '4px solid ' + U.red}}><H1 size={38} c={U.red}>Không thấy cuộc trò chuyện?</H1><div style={{display: 'flex', gap: 20, marginTop: 12}}>{['ban@email-a.vn', 'ban@email-b.vn'].map((t, i) => <div key={t} style={{flex: 1, padding: '12px 16px', borderRadius: 14, background: '#fdecec', opacity: V(f, at(10, 'hai') + i * 6)}}><Nho size={21}>{i ? 'Máy tính' : 'Điện thoại'}</Nho><H1 size={27}>{t}</H1></div>)}</div><Nho size={26}>Hai máy, hai tài khoản. Đăng nhập cùng một email.</Nho></Noi>
          </Scene>

          {/* 11 nói */}
          <Scene from={st(11)} to={en(11)}>
            <DT x={150}><AppDT chips={0} sheet={0} text={f >= at(11, 'micro') + 14 && f < at(11, 'sóng') ? may(f, at(11, 'micro') + 14, 'Lập bảng tạm ứng từ ba hóa đơn', 14) : ''} hot={f >= at(11, 'sóng') && f < at(11, 'Với', 1) ? 'wave' : f >= at(11, 'micro') && f < at(11, 'sóng') ? 'mic' : ''}>
              {f >= at(11, 'bàn') - 6 && <div style={{position: 'absolute', left: 0, right: 0, bottom: -300 + 300 * V(f, at(11, 'bàn') - 6, 12), height: 290, background: '#d3d7de', zIndex: 5, padding: 10, boxSizing: 'border-box'}}>{['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((r) => <div key={r} style={{display: 'flex', gap: 5, justifyContent: 'center', marginBottom: 8}}>{r.split('').map((k) => <div key={k} style={{width: 31, height: 46, borderRadius: 7, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, fontWeight: 500}}>{k}</div>)}</div>)}<div style={{display: 'flex', justifyContent: 'center', gap: 8}}><div style={{width: 190, height: 46, borderRadius: 8, background: '#fff'}} /><div style={{width: 60, height: 60, borderRadius: 30, background: U.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 ${6 + 4 * Math.sin(f / 5)}px rgba(15,159,143,0.3)`}}><Ic n="mic" s={32} c="#fff" w={2} /></div></div></div>}
            </AppDT></DT>
            <div style={{position: 'absolute', left: 660, top: 100, width: 1120}}>
              {[[at(11, 'micro'), 'mic', 'Micro: lời thành chữ', 'Xem lại rồi mới gửi', U.teal], [at(11, 'sóng'), 'wave', 'Sóng âm: nói chuyện hai chiều', 'Claude nói lại với bạn', U.blue]].map(([a, ic, t, n, c], i) => (
                <div key={t as string} style={{display: 'flex', alignItems: 'center', gap: 28, padding: '22px 30px', borderRadius: 26, background: '#fff', boxShadow: '0 18px 44px rgba(20,40,80,0.13)', marginBottom: 24, opacity: V(f, a as number), transform: `translateX(${(1 - V(f, a as number, 12)) * 50}px)`}}><div style={{width: 96, height: 96, borderRadius: 48, background: c as string, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ic n={ic as string} s={52} c="#fff" w={1.8} /></div><div><H1 size={44}>{t}</H1><Nho size={30}>{n}</Nho></div><div style={{marginLeft: 'auto', display: 'flex', gap: 6, alignItems: 'center'}}>{[0, 1, 2, 3, 4, 5, 6].map((k) => <div key={k} style={{width: 9, borderRadius: 5, background: c as string, height: 16 + 34 * Math.abs(Math.sin(f / 5 + k + i))}} />)}</div></div>
              ))}
              <div style={{opacity: V(f, at(11, 'Với', 1)), padding: '16px 28px', borderRadius: 20, background: '#fff6dd', marginBottom: 24}}><H1 size={34} c={OR}>Tiếng Việt: hai nút này còn đang hoàn thiện</H1><Nho size={24}>Theo trang trợ giúp của Claude, đọc ngày 25/11/2026</Nho></div>
              <div style={{opacity: V(f, at(11, 'Chắc')), padding: '20px 28px', borderRadius: 24, background: '#e6f5f2', border: '4px solid ' + U.teal}}><H1 size={44} c={U.teal}>Chắc nhất: micro trên bàn phím</H1><div style={{marginTop: 10, fontFamily: FONT, fontSize: 36, fontWeight: 600}}>“Gửi chị <span style={{background: f >= at(11, 'tên') ? '#ffe9a8' : 'transparent', borderRadius: 8, padding: '0 6px'}}>Hạnh</span> bảng tạm ứng <span style={{background: f >= at(11, 'con') ? '#ffe9a8' : 'transparent', borderRadius: 8, padding: '0 6px'}}>896.000</span> đồng”</div><Nho size={26}>Dò lại tên riêng và con số trước khi gửi</Nho></div>
            </div>
          </Scene>

          {/* 12 an toàn */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 150, top: 80, width: 1120, height: 780, borderRadius: 34, background: '#6d543c', overflow: 'hidden', boxShadow: '0 30px 80px rgba(20,40,80,0.3)'}}>
              <div style={{position: 'absolute', left: 330, top: 110, transform: 'rotate(-3deg)'}}><Anh i={1} w={420} h={540} /></div>
              {([['Căn cước', 'Căn', 60, 70, '#cfe3f7'], ['Hộ chiếu', 'hộ', 60, 520, '#2f5d50'], ['Thẻ ngân hàng', 'thẻ', 800, 80, '#34495e'], ['Sổ đỏ', 'sổ', 820, 330, '#b23a3a'], ['Bảng lương', 'lương', 800, 570, '#fff']] as const).map(([t, w, x, y, c]) => { const a = at(12, w); const on = V(f, a, 8); return <div key={t} style={{position: 'absolute', left: x, top: y, width: 250, height: 160, borderRadius: 16, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: c === '#fff' || c === '#cfe3f7' ? U.ink : '#fff', boxShadow: '0 10px 24px rgba(0,0,0,0.3)', opacity: 1 - 0.55 * on}}>{t}{on > 0 && <svg width={250} height={160} style={{position: 'absolute', left: 0, top: 0}}><line x1={20} y1={20} x2={20 + 210 * on} y2={20 + 120 * on} stroke={U.red} strokeWidth={12} strokeLinecap="round" /><line x1={230} y1={20} x2={230 - 210 * on} y2={20 + 120 * on} stroke={U.red} strokeWidth={12} strokeLinecap="round" /></svg>}</div>; })}
              <div style={{position: 'absolute', left: kf(f, [[at(12, 'cắt') - 4, 30], [at(12, 'cắt') + 14, 310]], 1), top: kf(f, [[at(12, 'cắt') - 4, 30], [at(12, 'cắt') + 14, 80]], 1), width: kf(f, [[at(12, 'cắt') - 4, 1060], [at(12, 'cắt') + 14, 470]], 1), height: kf(f, [[at(12, 'cắt') - 4, 720], [at(12, 'cắt') + 14, 610]], 1), border: '6px solid #fff', borderRadius: 18, boxSizing: 'border-box', boxShadow: `0 0 0 2000px rgba(0,0,0,${0.55 * V(f, at(12, 'cắt'), 14)})`}} />
            </div>
            <div style={{position: 'absolute', left: 1330, top: 110, width: 500}}>
              <Fade at={at(12, 'nhìn')}><H1 size={46}>Nhìn cả khung hình trước khi bấm</H1></Fade>
              <div style={{marginTop: 26, opacity: V(f, at(12, 'không'))}}><H1 size={42} c={U.red}>✕ Không chụp giấy tờ tùy thân, thẻ, sổ đỏ</H1></div>
              <div style={{marginTop: 26, opacity: V(f, at(12, 'cắt'))}}><H1 size={42} c={U.teal}>✓ Cắt phần thừa</H1></div>
              <div style={{marginTop: 26, opacity: V(f, at(12, 'đặt')), display: 'flex', gap: 22, alignItems: 'center'}}><div style={{fontSize: 80, transform: `scale(${spr(f, at(12, 'khóa'), {damping: 9, stiffness: 160, mass: 0.6})})`}}>🔒</div><div><H1 size={42}>Khóa màn hình</H1><Nho size={27}>Máy mở sẵn Claude là mở sẵn mọi cuộc trò chuyện</Nho></div></div>
            </div>
          </Scene>

          {/* 13 tóm */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 130, top: 110, display: 'flex', alignItems: 'center', gap: 40}}>{[1, 2, 3].map((i) => <div key={i} style={{transform: `rotate(${[-8, 3, 9][i - 1]}deg)`, marginLeft: i > 1 ? -90 : 0}}><Anh i={i} w={190} h={240} style={{boxShadow: '0 14px 30px rgba(20,40,80,0.25)'}} /></div>)}<H1 size={80} c={U.teal} style={{opacity: V(f, at(13, 'giờ'))}}>→</H1><div style={{opacity: V(f, at(13, 'bảng')), transform: 'scale(0.78)', transformOrigin: '0 50%'}}><Bang w={1180} a={at(13, 'giờ') - 20} step={3} upd={at(13, 'giờ') - 20} tot={at(13, 'giờ') - 20} /></div></div>
            <div style={{position: 'absolute', left: 110, right: 110, top: 560, display: 'flex', justifyContent: 'center', gap: 28}}>{([['Chụp rõ', 'Chụp'], ['Dặn lối thoát', 'Dặn'], ['Soát ba việc', 'Soát'], ['Tiếp trên máy tính', 'Rồi']] as const).map(([t, w], i) => <Tile key={t} at={at(13, w)} n={String(i + 1)} title={t} color={ACC[i]} w={400} />)}</div>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 260, display: 'flex', justifyContent: 'center', gap: 34}}>{([['Lấy ảnh', 'Thư viện trên website, hoặc hóa đơn của bạn', 'Vào'], ['Gửi một lượt', 'Kèm câu có lối thoát', 'Gửi'], ['Đếm, so, cộng', 'Khớp cả ba mới gửi đi', 'Đếm']] as const).map(([t, n, w], i) => <Tile key={t} at={at(14, w)} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}</div>
            <Fade at={at(14, 'tải')} style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center'}}><div style={{display: 'inline-flex', gap: 30}}>{[1, 2, 3].map((i) => <Anh key={i} i={i} w={120} h={150} style={{boxShadow: '0 10px 24px rgba(20,40,80,0.2)'}} />)}</div></Fade>
            <Fade at={at(14, 'Khớp')} style={{position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center'}}><H1 size={44} c={U.teal}>Khớp cả ba → Bài 5: AI tạo sinh và Claude hoạt động thế nào</H1></Fade>
            <div style={{position: 'absolute', left: 0, right: 0, top: 822, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, color: C.muted, opacity: V(f, at(14, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Hóa đơn là dữ liệu giả; câu trả lời là kết quả chạy thật.</div>
          </Scene>

          <Buoc at={st(3) + 4} out={en(4) - 6} n="1" text="Chụp" />
          <Buoc at={st(5) + 4} out={en(6) - 6} n="2" text="Gửi và dặn" />
          <Buoc at={st(7) + 4} out={en(9) - 6} n="3" text="Đọc và soát" />
          <Buoc at={st(10) + 4} out={en(10) - 6} n="4" text="Tiếp trên máy tính" />
          <Buoc at={st(11) + 4} out={en(11) - 6} n="+" text="Nói thay vì gõ" />
          <Buoc at={st(12) + 4} out={en(12) - 6} n="!" text="An toàn giấy tờ" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
