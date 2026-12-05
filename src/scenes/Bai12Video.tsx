// Video bài 12 "Cho Claude nghĩ kỹ hơn": đo ba việc ở ba mức nỗ lực; đọc giả định, đưa số thật, phản biện. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {The as TheK} from './Kho';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {cl} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, So, To, V} from './Khung';
import {Anh, BLU, CAM, D, Gach, Ket, RED, TEAL, Thanh, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo12.json';
import tlJ from '../timeline12.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 14, 15: 16};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);

const DongHo: React.FC<{x: number; y: number; a: number; s: number; c: string; t: string; size?: number}> = ({x, y, a, s, c, t, size = 250}) => {
  const f = useCurrentFrame(); const p = interpolate(f, [a, a + s * 0.9], [0, 1], cl);
  return <div style={{position: 'absolute', left: x, top: y, width: size + 40, textAlign: 'center', opacity: V(f, a - 6)}}><svg width={size} height={size} viewBox="0 0 100 100" style={{margin: '0 auto', display: 'block'}}><circle cx={50} cy={50} r={44} fill="#fff" stroke="#dfe5ec" strokeWidth={8} /><circle cx={50} cy={50} r={44} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} transform="rotate(-90 50 50)" /><text x={50} y={59} textAnchor="middle" fontFamily={FONT} fontSize={25} fontWeight={800} fill={c}>{Math.round(s * p)}s</text></svg><H1 size={42} c={c} style={{marginTop: 10}}>{t}</H1></div>;
};
const DK = ['Mỗi người tối đa 1 ca/ngày', 'Mỗi người 4–5 ca/tuần', 'An không làm tối', 'Bình nghỉ T3, T5', 'Dũng nghỉ T7, CN', 'Hà chỉ làm T4–CN', 'Khoa tối đa 2 ca tối', 'Tối nào cũng có Bình hoặc Dũng', 'Làm tối thì nghỉ sáng hôm sau', 'Không quá 4 ngày liền'];
const LICH = [['T2', 'An, Dũng', 'Bình, Chi'], ['T3', 'An, Khoa', 'Chi, Dũng'], ['T4', 'An, Hà', 'Bình, Khoa'], ['T5', 'An, Hà', 'Chi, Dũng'], ['T6', 'Hà, Khoa', 'Bình, Dũng'], ['T7', 'Chi, Khoa', 'Bình, Hà'], ['CN', 'An, Khoa', 'Bình, Chi']];
const MUC = [['Low', '#7fb8a9'], ['Medium', TEAL], ['High', BLU], ['Extra', TIM], ['Max', RED]] as const;
const CHAP = [['Max có giỏi hơn?', 1, 1], ['Mức nỗ lực', 2, 3], ['Đo thật', 4, 6], ['Đừng vội', 7, 7], ['Đề bài', 8, 9], ['Quyết định', 10, 11], ['Số thật', 12, 12], ['Phản biện', 13, 14], ['Tự làm', 15, 15]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai12Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 đố */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={12} t="Cho Claude nghĩ kỹ hơn" />
            <Khoi x={120} y={214} w={880} h={670} at={10} c={BLU} dx={-40}><H1 size={38}>Xếp lịch tuần: 6 người, 14 ca</H1><div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 22}}>{DK.map((t, i) => { const a = at(1, 'mười') + i * 3; return <div key={t} style={{padding: '14px 16px', borderRadius: 16, background: '#f0f5fb', opacity: V(f, a), transform: `scale(${S(f, a)})`, display: 'flex', gap: 12, alignItems: 'center'}}><So n={i + 1} c={BLU} s={38} /><H1 size={25}>{t}</H1></div>; })}</div></Khoi>
            <DongHo x={1080} y={230} a={at(1, 'Low')} s={30} c={TEAL} t="Low" />
            <DongHo x={1460} y={230} a={at(1, 'Max')} s={91} c={RED} t="Max" />
            <Vien at={at(1, 'Vậy')} x={1430} y={690} c="#0e1628" size={50}>Max có xếp đúng hơn?</Vien>
            <div style={{position: 'absolute', left: 1080, width: 720, top: 760, textAlign: 'center', opacity: V(f, at(1, 'Đoán'))}}><H1 size={50} c={CAM} style={{transform: `scale(${1 + 0.03 * Math.sin(f / 7)})`}}>🤔 Đoán thử đi</H1></div>
          </Scene>

          {/* 2 năm bậc */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={54}>Bạn chọn mức, <span style={{color: U.teal}}>Claude tự lo suy nghĩ</span></H1></div>
            {MUC.map(([t, c], i) => { const a = at(2, t); return <div key={t} style={{position: 'absolute', left: 150 + i * 330, bottom: 300, width: 300, height: 120 + i * 80, borderRadius: '22px 22px 0 0', background: c, opacity: V(f, st(2) + 8 + i * 3) * (0.25 + 0.75 * V(f, a)), transform: `scaleY(${0.4 + 0.6 * S(f, a)})`, transformOrigin: '50% 100%', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 26, boxSizing: 'border-box'}}><H1 size={50} c="#fff">{t}</H1></div>; })}
            <div style={{position: 'absolute', left: 150, width: 1620, top: 784, height: 6, background: '#cfd8e2'}} />
            <div style={{position: 'absolute', left: 150, right: 150, top: 806, display: 'flex', justifyContent: 'space-between'}}><div style={{opacity: V(f, at(2, 'kỹ'))}}><H1 size={36} c={U.teal}>Càng cao càng kỹ</H1></div><div style={{opacity: V(f, at(2, 'chậm'))}}><H1 size={36} c={CAM}>chậm hơn</H1></div><div style={{opacity: V(f, at(2, 'ngốn'))}}><H1 size={36} c={RED}>ngốn hạn mức nhanh hơn</H1></div></div>
            <Vien at={at(2, 'không')} x={480} y={290} c="#0e1628" size={38}>Model mới: suy nghĩ luôn bật</Vien>
            <Vien at={at(2, 'Muốn')} x={480} y={370} c={U.teal} size={38}>Muốn nghĩ ít → hạ mức</Vien>
          </Scene>

          {/* 3 menu thật */}
          <Scene from={st(3)} to={en(3)}>
            <Cua url="claude.ai" win={[[st(3), 0.98, 0, 0, 0, 0], [st(3) + 30, 1, 0, 0, 0, 0]]} cam={[[st(3), 1, 720, 405], [at(3, 'Bấm'), 1.5, 1010, 560]]} cur={[[st(3) + 4, 800, 380], [at(3, 'tên') + 6, 1040, 484], [at(3, 'Effort') + 4, 900, 714], [at(3, 'rồi') + 10, 1180, 626]]} clicks={[at(3, 'tên') + 8, at(3, 'Effort') + 6]} spots={[{x: 966, y: 466, w: 152, h: 32, at: at(3, 'tên'), out: at(3, 'Effort') - 4, label: 'Tên model', side: 'left'}, {x: 706, y: 700, w: 406, h: 30, at: at(3, 'Effort'), out: at(3, 'rồi') - 4, label: 'Effort', side: 'top'}, {x: 1124, y: 522, w: 308, h: 204, at: at(3, 'rồi'), out: at(3, 'Mức', 2) - 4, label: 'Chọn mức', side: 'left'}, {x: 1128, y: 610, w: 152, h: 24, at: at(3, 'Recommended') - 6, out: en(3) - 10, label: 'Mức dùng hằng ngày', side: 'left'}]}><Anh src="bai12/menu.jpg" y={-58} /></Cua>
          </Scene>

          {/* 4 việc nhẹ */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Đo 1 · Việc nhẹ: <span style={{color: U.teal}}>sửa chính tả</span></H1></div>
            <Khoi x={120} y={176} w={1680} h={120} at={st(4) + 8}><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 500}}>“chào chị Hoa ,em gởi chị bảng giá mới nha ,có j chị nhắn em .hàng về thứ 6 ạ”</div></Khoi>
            {([['Low', TEAL, 1.7, 55, at(4, 'Low')], ['High', BLU, 2.8, 163, at(4, 'Low') + 10], ['Max', RED, 6.2, 307, at(4, 'Max')]] as const).map(([t, c, s, k, a], i) => <div key={t} style={{position: 'absolute', left: 120, top: 330 + i * 118, width: 1680, display: 'flex', alignItems: 'center', gap: 30}}><div style={{width: 150, opacity: V(f, a)}}><H1 size={44} c={c}>{t}</H1></div><div style={{width: 640}}><Thanh a={a} n={s} max={6.2} w={380} c={c} txt={String(s).replace('.', ',') + ' giây'} /></div><Thanh a={at(4, 'Lượng') + i * 8} n={k} max={307} w={560} c={c} txt={k + ' token'} /></div>)}
            <Khoi x={120} y={690} w={820} h={190} at={at(4, 'Kết')} c={TEAL}><Nho size={25}>Low</Nho><div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.4}}>(…) em gửi chị bảng giá mới nha<b><To a={at(4, 'khác')} c={YEL} k={0.8}>. C</To></b>ó gì chị nhắn em. Hàng về thứ 6 ạ.</div></Khoi>
            <Khoi x={980} y={690} w={820} h={190} at={at(4, 'Kết') + 8} c={RED}><Nho size={25}>Max</Nho><div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.4}}>(…) em gửi chị bảng giá mới nha<b><To a={at(4, 'khác')} c={YEL} k={0.8}>, c</To></b>ó gì chị nhắn em. Hàng về thứ 6 ạ.</div></Khoi>
          </Scene>

          {/* 5 báo giá */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Đo 2 · <span style={{color: U.teal}}>So hai báo giá</span></H1></div>
            <Khoi x={120} y={176} w={660} h={640} at={st(5) + 8} c={CAM} dx={-40}><H1 size={36} c={CAM}>120 kg thịt bò thành phẩm</H1>{([['Thuế', 'A chưa VAT 5%, B đã gồm', 'thuế'], ['Hao hụt', 'A 12%, B 6%', 'hao'], ['Phí chuyến', 'A 80.000đ, tối đa 30 kg/chuyến', 'phí'], ['Giảm giá', 'A giảm 2%, chỉ 60 kg đầu', 'giảm']] as const).map(([t, n, w]) => <div key={t} style={{marginTop: 20, padding: '16px 22px', borderRadius: 18, background: '#fdf6ec', opacity: V(f, at(5, w)), transform: `scale(${S(f, at(5, w))})`}}><H1 size={34}>{t}</H1><Nho size={28} c={U.ink}>{n}</Nho></div>)}</Khoi>
            <div style={{position: 'absolute', left: 830, top: 176, width: 970}}>
              {([['Low', TEAL, '8,7 giây', 974], ['Low', TEAL, '8,2 giây', 996], ['High', BLU, '8,0 giây', 989], ['High', BLU, '8,1 giây', 1003], ['Max', RED, '17,0 giây', 2270]] as const).map(([t, c, s, k], i) => { const a = at(5, 'Chạy') + i * 10; return <div key={i} style={{marginBottom: 16, padding: '14px 24px', borderRadius: 20, background: '#fff', boxShadow: '0 12px 30px rgba(20,40,80,0.12)', display: 'flex', alignItems: 'center', gap: 20, opacity: V(f, a), transform: `translateX(${(1 - S(f, a)) * 40}px)`}}><div style={{width: 100}}><H1 size={34} c={c}>{t}</H1></div><div style={{width: 150, flexShrink: 0}}><H1 size={29} style={{whiteSpace: "nowrap"}}>{s}</H1></div><div style={{flex: 1}}><Thanh a={i === 4 ? at(5, 'Max') : a} n={k} max={2270} w={150} c={c} h={34} txt={k + ' token'} size={26} /></div><div style={{opacity: V(f, at(5, 'Cả') + i * 4)}}><H1 size={31} c={U.teal} style={{whiteSpace: 'nowrap'}}>B rẻ hơn 958.000đ ✓</H1></div></div>; })}
            </div>
            <Vien at={at(5, 'Kiểm')} out={at(5, 'Max') - 4} x={1315} y={740} c={U.teal} size={38}>🧮 34.212.766 so với 35.170.845: đúng</Vien>
            <Vien at={at(5, 'Max')} x={1315} y={740} c={RED} size={42}>Max: gấp đôi, cùng một đáp án</Vien>
          </Scene>

          {/* 6 lịch tuần */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Đo 3 · <span style={{color: U.teal}}>Mở kết quả xếp lịch</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, width: 600, borderRadius: 22, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.16)', opacity: V(f, st(6) + 8)}}>{[['', 'Ca sáng', 'Ca tối'], ...LICH].map((r, i) => <div key={i} style={{display: 'flex', background: i ? '#fff' : '#eef1f5', borderTop: i ? '2px solid #eef1f5' : undefined, opacity: i ? V(f, st(6) + 12 + i * 4) : 1}}>{r.map((x, j) => <div key={j} style={{flex: j ? 1.6 : 0.7, padding: '17px 22px', fontFamily: FONT, fontSize: 33, fontWeight: i === 0 || j === 0 ? 700 : 500, color: U.ink}}>{x}</div>)}</div>)}<div style={{padding: '10px 22px', background: '#f5f7fa'}}><Nho size={24}>Lịch thật, mức Low, lần 1</Nho></div></div>
            {([['Low', TEAL, [3249, 3463, 4609], '29,5 giây', at(6, 'Low')], ['High', BLU, [6461, 8502, 5985], '52,3 giây', at(6, 'High')], ['Max', RED, [13628, 13556, 14021], '91,4 giây', at(6, 'Max')]] as const).map(([t, c, ks, s, a], i) => <div key={t} style={{position: 'absolute', left: 780, top: 180 + i * 190, width: 1020}}><div style={{display: 'flex', alignItems: 'center', gap: 24}}><div style={{width: 130, opacity: V(f, a - 4)}}><H1 size={46} c={c}>{t}</H1></div>{ks.map((k, j) => <div key={j} style={{width: 120, height: 92, borderRadius: 20, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: V(f, a + j * 5), transform: `scale(${S(f, a + j * 5)})`}}><H1 size={54} c="#fff">✓</H1></div>)}<div style={{opacity: V(f, at(6, 'Khác') + i * 6)}}><H1 size={34} c={c} style={{whiteSpace: 'nowrap'}}>{s} trung bình</H1></div></div><div style={{marginTop: 14, marginLeft: 154}}><Thanh a={at(6, 'lượng') + i * 6} n={(ks[0] + ks[1] + ks[2]) / 3} max={13735} w={520} c={c} h={30} size={28} txt={Math.round((ks[0] + ks[1] + ks[2]) / 3).toLocaleString('vi-VN') + ' token'} /></div></div>)}
            <Vien at={at(6, 'cả')} x={1290} y={810} c="#0e1628" size={46}>Đúng cả 9 lần</Vien>
          </Scene>

          {/* 7 đừng vội */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Đừng vội kết luận <span style={{color: RED}}>mức cao là vô ích</span></H1></div>
            <TheTo x={140} y={230} w={520} h={380} from={st(7) + 8} a={at(7, 'ba')} c={BLU} e="3️⃣" t="Chỉ ba việc" s="Đề bài rõ ràng" />
            <TheTo x={700} y={230} w={520} h={380} from={st(7) + 12} a={at(7, 'một')} c={TIM} e="🤖" t="Một model" s="Sonnet 5.5" />
            <TheTo x={1260} y={230} w={520} h={380} from={st(7) + 16} a={at(7, 'Anthropic')} c={CAM} e="🧩" t="Anthropic khuyên" s="Mức cao cho lập trình phức tạp, việc dài nhiều bước" size={42} />
            <Vien at={at(7, 'đừng', 1)} out={at(7, 'Đo') - 4} x={960} y={740} c={RED} size={50}>Đừng bật Max cho yên tâm</Vien>
            <Vien at={at(7, 'Đo')} x={960} y={740} c={U.teal} size={54}>Đo rồi hãy bật</Vien>
          </Scene>

          {/* 8 đề bài */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 84, textAlign: 'center'}}><H1 size={56}>Thứ đổi kết quả: <span style={{color: U.teal}}>đề bài</span></H1></div>
            <Khoi x={120} y={180} w={820} h={650} at={at(8, 'Hỏi')} c={RED} dx={-40}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><H1 size={36} c={RED}>Mơ hồ + Max</H1><Nho size={26}>2.202 token</Nho></div><div style={{marginTop: 10}}><Hoi size={30}>Tư vấn giúp tôi nên làm gì để quán đông khách hơn.</Hoi></div><div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10}}>{['1. Giúp khách dễ tìm thấy quán', '2. Tạo lý do để khách ghé', '3. Trải nghiệm tại quán', '4. Giữ khách quay lại', '5. Theo dõi số liệu'].map((t, i) => <div key={t} style={{padding: '8px 18px', borderRadius: 14, background: '#f5f7fa', fontFamily: SERIF, fontSize: 31, opacity: V(f, at(8, 'năm') + i * 4)}}>{t}</div>)}</div><div style={{marginTop: 18, opacity: V(f, at(8, 'hỏi', 1))}}><H1 size={34} c={RED}>+ 4 câu hỏi ngược lại bạn</H1></div></Khoi>
            <Khoi x={980} y={180} w={820} h={650} at={at(8, 'Hỏi', 2)} c={TEAL} dx={40}><div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><H1 size={36} c={U.teal}>Rõ + Low</H1><Nho size={26}>536 token</Nho></div><div style={{marginTop: 10}}><Hoi size={27}>Quán phở 40 chỗ (…) tối từ 18h chỉ 8–10 khách. Vốn 5 triệu (…) đúng 2 cách, mỗi cách: việc tuần đầu, chi phí, dấu hiệu dừng.</Hoi></div><div style={{fontFamily: SERIF, fontSize: 31, lineHeight: 1.42, marginTop: 14, opacity: V(f, at(8, 'hai'))}}><b>Cách 1: Combo “phở đêm” 18h–21h</b><br />• Tuần đầu: <To a={at(8, 'việc')} c={BLU}>thêm 1 món ăn kèm (…) combo 45–55k</To><br />• Chi phí: <To a={at(8, 'chi')} c={CAM}>~1,5 triệu</To><br />• Dừng: <To a={at(8, 'dấu')} c={RED}>sau 10 ngày, khách tối tăng dưới 3 người/ngày</To> (…)<D mt={8}><b>Cách 2: Giao hàng, nhận đơn tối</b> (…)</D></div></Khoi>
          </Scene>

          {/* 9 ba nấc */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={54}>Leo thang <span style={{color: U.teal}}>ba nấc</span></H1></div>
            {([['Mức mặc định', 'Làm thử trước', BLU, at(9, 'Nấc', 1)], ['Chưa đạt: sửa đề bài', 'Thêm bối cảnh, số liệu, quy tắc', CAM, at(9, 'Nấc', 2)], ['Đề rõ vẫn sai: tăng một bậc', 'Rồi so lại kết quả', RED, at(9, 'Nấc', 3)]] as const).map(([t, n, c, a], i) => <div key={t} style={{position: 'absolute', left: 140 + i * 250, top: 590 - i * 190, width: 1140, height: 170, boxSizing: 'border-box', padding: '0 40px', borderRadius: 28, background: '#fff', borderLeft: `16px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.16)', display: 'flex', alignItems: 'center', gap: 30, opacity: V(f, st(9) + 8 + i * 4) * (0.24 + 0.76 * V(f, a)), transform: `translateY(${(1 - S(f, a)) * 30}px)`}}><So n={i + 1} c={c} s={72} /><div><H1 size={48} c={c}>{t}</H1><Nho size={32} c={U.ink}>{n}</Nho></div></div>)}
            <Vien at={at(9, 'ghi')} x={960} y={830} c="#0e1628" size={42}>📒 Ghi lại: việc nào, cần mức nào</Vien>
          </Scene>

          {/* 10 quyết định */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Việc đáng nghĩ kỹ: <span style={{color: TIM}}>quyết định</span></H1></div>
            <TheTo x={120} y={180} w={560} h={330} from={st(10) + 8} a={at(10, 'Mở')} c={BLU} e="🏪" t="A. Mở cửa hàng thứ 3" size={40} />
            <TheTo x={120} y={540} w={560} h={330} from={st(10) + 12} a={at(10, 'kéo')} c={CAM} e="🌙" t="B. Thêm 2 tiếng mỗi tối" size={40} />
            <Khoi x={740} y={180} w={1060} h={690} at={st(10) + 14} c={TIM} dx={40}><Nho size={26}>Lời dặn</Nho><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 500, lineHeight: 1.5, marginTop: 10}}>Tôi có 2 cửa hàng trà sữa ở Hà Nội. Cửa hàng 1: doanh thu 180 triệu/tháng, mặt bằng 25 triệu, đông nhất sau 19h. Cửa hàng 2: 120 triệu/tháng, mặt bằng 18 triệu.<D>So sánh theo: chi phí ban đầu, rủi ro, thời gian hoàn vốn, công sức quản lý.</D></div><div style={{marginTop: 26, padding: '24px 28px', borderRadius: 24, background: '#f3f0fd', border: `5px solid ${TIM}`, opacity: V(f, at(10, 'nêu')), transform: `scale(${S(f, at(10, 'nêu')) * (1 + 0.012 * Math.sin(f / 8))})`}}><H1 size={40} c={TIM}>⭐ Nêu rõ giả định bạn dùng, và phần nào cần tôi bổ sung số liệu.</H1></div></Khoi>
          </Scene>

          {/* 11 giả định */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 100, width: 840, borderRadius: 26, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 60px rgba(20,40,80,0.18)', opacity: V(f, st(11) + 6)}}><Img src={staticFile('bai12/nghi.jpg')} style={{width: 840, display: 'block'}} /></div>
            <div style={{position: 'absolute', left: 120, top: 526}}><Nho size={24}>Ảnh thật: (1) dòng tóm tắt, bấm để mở, (2) các bước đã nghĩ</Nho></div>
            <Khoi x={1010} y={100} w={790} h={640} at={at(11, 'Nhưng')} c={CAM} dx={40}><H1 size={42} c={CAM}>Giả định Claude tự đặt</H1><Nho size={25}>Lượt chạy 25/11/2026, trích</Nho>{([['Giá vốn', '~35%', 'giá'], ['Đầu tư cửa hàng mới', '~300 triệu', 'đầu'], ['Doanh thu tăng (B)', '~10–15%', 'doanh']] as const).map(([t, x, w]) => <div key={t} style={{marginTop: 24, padding: '20px 26px', borderRadius: 20, background: '#fff4dc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: V(f, at(11, w)), transform: `scale(${S(f, at(11, w))})`}}><H1 size={36}>{t}</H1><H1 size={46} c={CAM}>{x}</H1></div>)}</Khoi>
            <Vien at={at(11, 'Con')} x={960} y={824} c="#0e1628" size={44}>Số bạn chưa cho = số Claude đoán</Vien>
            <div style={{position: 'absolute', left: 120, top: 600, width: 840, opacity: V(f, at(11, 'đáng'))}}><div style={{padding: '22px 28px', borderRadius: 24, background: '#fff', boxShadow: '0 14px 34px rgba(20,40,80,0.13)'}}><H1 size={38}>Dòng suy nghĩ: đọc lướt<br /><span style={{color: CAM}}>Bảng giả định: đọc từng số</span></H1></div></div>
          </Scene>

          {/* 12 số thật */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Đưa <span style={{color: U.teal}}>số thật</span> vào</H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, width: 700, display: 'flex', flexDirection: 'column', gap: 24}}>
              <The a={at(12, 'Biên')} c={BLU} n="1" t="Biên lãi gộp 48%" size={42} />
              <The a={at(12, 'thêm')} c={CAM} n="2" t="Thêm 25 ly/ngày" s="Giá 38.000đ/ly" size={42} ss={31} />
              <The a={at(12, 'thuê')} c={TIM} n="3" t="Thuê 1 người: 6 triệu" size={42} />
            </div>
            <Khoi x={880} y={180} w={920} h={330} at={at(12, 'lãi', 1) - 8} c="#9aa5b1" dx={40}><Nho size={28}>Trước: đoán</Nho><H1 size={76} c="#7a8594"><Gach a={at(12, 'chỉ')}>7–13 triệu/tháng</Gach></H1><Nho size={28}>lãi tăng thêm của phương án B</Nho></Khoi>
            <Khoi x={880} y={540} w={920} h={330} at={at(12, 'chỉ')} c={TEAL} dx={40}><Nho size={28}>Sau: số của bạn</Nho><H1 size={90} c={U.teal}>~6 triệu/tháng</H1><div style={{fontFamily: SERIF, fontSize: 34, marginTop: 8}}>“Hòa vốn: cần (…) <To a={at(12, 'Vẫn')} c={YEL} k={0.6}>~14 ly/ngày</To>.”</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 640, width: 700, padding: '24px 30px', boxSizing: 'border-box', borderRadius: 24, background: '#e6f5f2', opacity: V(f, at(12, 'Vẫn')), transform: `scale(${S(f, at(12, 'Vẫn'))})`}}><H1 size={42} c={U.teal}>Vẫn nên làm</H1><H1 size={38} style={{opacity: V(f, at(12, 'kỳ'))}}>nhưng kỳ vọng đã khác hẳn</H1></div>
          </Scene>

          {/* 13 phản biện */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Bắt Claude <span style={{color: RED}}>phản biện chính mình</span></H1></div>
            <Khoi x={120} y={170} w={1680} h={164} at={st(13) + 8} c={BLU}><Hoi size={33}>Đóng vai người phản đối (…) <To a={at(13, 'Ba')} c={RED}>3 lý do mạnh nhất</To> khiến đề xuất có thể sai, mỗi lý do kèm <To a={at(13, 'dấu')} c={CAM}>dấu hiệu cụ thể tôi nên theo dõi</To> (…)</Hoi></Khoi>
            <div style={{position: 'absolute', left: 120, top: 366, width: 1000, display: 'flex', flexDirection: 'column', gap: 18}}>
              {([['25 ly có thể chỉ là chuyển dịch', 'Theo dõi doanh thu cả ngày, không chỉ khung giờ mới', RED, at(13, 'hai')], ['Lãi ~6 triệu rất mỏng', 'Chi phí ẩn: phụ cấp, xe, người nghỉ việc', CAM, at(13, 'Câu') - 14], ['B có thể làm bạn chậm quyết định A', 'Đặt hạn chót để quyết A', TIM, at(13, 'Câu') - 6]] as const).map(([t, s, c, a], i) => <The key={t} a={i === 0 ? at(13, 'Ba') + 10 : a} c={c} n={i + 1} t={t} s={s} style={i === 0 && f >= at(13, 'Câu') ? {boxShadow: `0 0 34px ${RED}88`} : undefined} />)}
            </div>
            <Khoi x={1160} y={366} w={640} h={420} at={at(13, 'Kết')} c={TEAL} dx={40}><H1 size={38} c={U.teal}>Giữ, nhưng chỉnh lại</H1><div style={{fontFamily: SERIF, fontSize: 35, lineHeight: 1.46, marginTop: 14}}>“(…) B là <b>thí nghiệm có ngưỡng dừng</b> (…)<D mt={12}><To a={at(13, 'dưới')} c={RED}>Dưới 14 ly/ngày hoặc tổng doanh thu không tăng: dừng.</To>”</D></div></Khoi>
          </Scene>

          {/* 14 trả lời */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={60}>Bật Max, Claude có giỏi hơn không?</H1></div>
            <Khoi x={160} y={230} w={780} h={260} at={at(14, 'Đề')} c={BLU} dx={-40}><H1 size={46} c={U.blue}>Đề rõ</H1><H1 size={42} style={{marginTop: 14, opacity: V(f, at(14, 'không', 1))}}>Ba lần đo: không thấy khác</H1></Khoi>
            <Khoi x={980} y={230} w={780} h={260} at={at(14, 'Đề', 1)} c={RED} dx={40}><H1 size={46} c={RED}>Đề mơ hồ</H1><H1 size={42} style={{marginTop: 14, opacity: V(f, at(14, 'cứu') - 6)}}>Max cũng không cứu nổi</H1></Khoi>
            <Vien at={at(14, 'Nghĩ')} x={960} y={590} c="#0e1628" size={50}>Nghĩ kỹ giảm lỗi, không xóa lỗi</Vien>
            <div style={{position: 'absolute', left: 0, right: 0, top: 680, textAlign: 'center', opacity: V(f, at(14, 'Phần'))}}><H1 size={48} c={U.teal}>Phần nghĩ kỹ nhất là của bạn:</H1><H1 size={52}><span style={{opacity: V(f, at(14, 'viết'))}}>viết đề</span> <span style={{opacity: V(f, at(14, 'đọc'))}}>và đọc giả định</span></H1></div>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Một việc hằng ngày', 'Chạy hai mức, so thời gian, kết quả', at(15, 'Một')], ['Một quyết định thật', 'Đọc giả định, thay bằng số của bạn', at(15, 'Hai', 1)], ['Nhờ phản biện', 'Tự đặt ngưỡng dừng', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 13: Memory và hướng dẫn cá nhân" chu={at(15, 'mười')} ghi={<>Kết quả chạy thật qua Claude Code, Sonnet 5.5, ngày 25/11/2026, có rút gọn; thời gian đo một máy, có thể khác ở máy bạn.<br />Ảnh menu chụp 13/11/2026. Lịch tuần được soát bằng chương trình. Số liệu quán, cửa hàng là hư cấu.</>} />
          </Scene>

          <Buoc at={st(2) + 4} out={en(3) - 6} n="1" text="Mức nỗ lực" />
          <Buoc at={st(4) + 4} out={en(6) - 6} n="2" text="Đo thật" />
          <Buoc at={st(7) + 4} out={en(7) - 6} n="!" text="Đừng vội" />
          <Buoc at={st(8) + 4} out={en(9) - 6} n="3" text="Đề bài trước" />
          <Buoc at={st(10) + 4} out={en(12) - 6} n="4" text="Giả định" />
          <Buoc at={st(13) + 4} out={en(14) - 6} n="5" text="Phản biện" />
          {/* CANH-MOI: cảnh 15 của bản 2: áp dụng (ảnh menu mức nỗ lực có sẵn của bài) */}
          <Scene from={st0(15)} to={en0(15)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st0(15) + 4)}}><H1 size={52}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, width: 860, height: 420, borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, st0(15) + 8)}}>
              <Img src={staticFile('bai12/menu.jpg')} style={{position: 'absolute', width: 1584, left: -726, top: -561}} />
            </div>
            <div style={{position: 'absolute', left: 1060, right: 100, top: 200, display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT}}>
              {([['1', 'Liệt kê 5 việc', 'bạn hay giao Claude', at0(15, 'liệt')], ['2', 'Xếp từng việc', 'để mặc định hay dùng High', at0(15, 'xếp')], ['3', 'Trước khi tăng mức', 'đề đã đủ C-T-R chưa?', at0(15, 'trước')]] as const).map(([n, t, s2, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><TheK a={a} c={U.teal} n={n} t={t} s={s2} size={34} ss={26} /></div>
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
