// Video bài 17 "Ba chặng giao việc cho AI": cân việc, làm vòng, đứng tên. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {cl} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, So, To, V} from './Khung';
import {Bang, BLU, CAM, D, Dau, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo17.json';
import tlJ from '../timeline17.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 14, 15: 16};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);

const O = [['A', 'Giao hẳn', 'Sai ít hại · kiểm được', TEAL], ['B', 'Chỉ lấy ý tưởng', 'Sai ít hại · khó kiểm', BLU], ['C', 'Giao nháp, soát kỹ', 'Sai hại nhiều · kiểm được', CAM], ['D', 'Giữ lại', 'Sai hại nhiều · khó kiểm', RED]] as const;
// Lưới bốn ô; ô i mờ tới khi a[i].
const Luoi: React.FC<{x: number; y: number; w: number; h: number; a: number[]; from: number; size?: number; children?: React.ReactNode}> = ({x, y, w, h, a, from, size = 46, children}) => {
  const f = useCurrentFrame(); const cw = (w - 24) / 2, ch = (h - 24) / 2;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h}}>{O.map(([k, t, s, c], i) => <div key={k} style={{position: 'absolute', left: (i % 2) * (cw + 24), top: Math.floor(i / 2) * (ch + 24), width: cw, height: ch, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 28, background: c + '14', border: `5px solid ${c}`, opacity: V(f, from + i * 3) * (0.25 + 0.75 * V(f, a[i]))}}><H1 size={size} c={c} style={{whiteSpace: 'nowrap'}}>{t}</H1><Nho size={size * 0.6} c={U.ink}>{s}</Nho></div>)}{children}</div>;
};
const VIEC: [string, string, number, string][] = [['✏️', 'Sửa chính tả', 0, 'Sửa'], ['💡', 'Nghĩ tên chiến dịch', 1, 'Nghĩ'], ['📊', 'Báo cáo có file gốc', 2, 'Báo'], ['💸', 'Thư hoàn tiền', 2, 'Thư'], ['💊', 'Liều thuốc cho con', 3, 'Liều'], ['🏅', 'Xét thưởng nhân viên', 3, 'Xét'], ['🌐', 'Dịch quảng cáo (không biết tiếng Anh)', 3, 'Dịch'], ['📜', 'Điều khoản phạt hợp đồng', 3, 'Điều']];
const NHAP = (a: {thu: number; gio: number; hot: number; so: number; pc: number; dung: number}, c = RED) => <>Công ty thông báo lịch nghỉ Tết Dương lịch 2027: nghỉ <To a={a.thu} c={c}>thứ Năm</To> ngày 01/01/2027, làm lại thứ Hai 04/01. Kho vẫn trực từ 8h <To a={a.gio} c={c}>đến 17h</To> ngày 01/01, <To a={a.dung} c={CAM}>anh Dũng trực</To>, <To a={a.so} c={CAM}>số riêng 0905 123 456</To>, <To a={a.pc} c={CAM}>phụ cấp 650.000đ/ngày</To>. Khách cần gấp gọi hotline <To a={a.hot} c={c}>0236 3 777 888</To>. Chúc mọi người nghỉ lễ vui!</>;
const XA = 99999;
const CHAP = [['Hùng và Lan', 1, 2], ['Ba chặng', 3, 3], ['Cân việc', 4, 7], ['Làm vòng', 8, 9], ['Đứng tên', 10, 13], ['Chỗ đứng', 14, 14], ['Tự làm', 15, 15]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai17Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const nhay = (a: number, x0: number, y0: number, x1: number, y1: number) => { const p = interpolate(f, [a, a + 22], [0, 1], cl); return {left: x0 + (x1 - x0) * p, top: y0 + (y1 - y0) * p - 90 * Math.sin(p * Math.PI)}; };
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 Hùng và Lan */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={17} t="Ba chặng giao việc cho AI" />
            <Khoi x={120} y={210} w={820} h={540} at={10} c="#7a8594" dx={-30}><H1 size={40} c="#7a8594">🧔 Hùng</H1><div style={{marginTop: 12, opacity: V(f, at(1, 'Hùng'))}}><Hoi size={34}>viết kế hoạch ra mắt sản phẩm</Hoi></div><div style={{fontFamily: SERIF, fontSize: 31, lineHeight: 1.45, marginTop: 18, color: U.ink, opacity: V(f, at(1, 'Nhận'))}}>“<b>Kế hoạch ra mắt sản phẩm (mẫu tổng quát)</b><br />Bạn chưa cho biết sản phẩm cụ thể, nên dưới đây là khung (…)<D mt={8}>• Sản phẩm: tên, mô tả một câu (…)<br />• <To a={at(1, 'chỗ')} c={RED}>Ngày ra mắt dự kiến: ……</To><br />• <To a={at(1, 'chỗ')} c={RED}>Ngân sách: ……</To><br />• <To a={at(1, 'chỗ')} c={RED}>Người phụ trách: ……</To>”</D></div></Khoi>
            <Khoi x={980} y={210} w={820} h={540} at={18} c={TEAL} dx={30}><H1 size={40} c={TEAL}>👩 Lan</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.45, marginTop: 14, color: U.ink, opacity: V(f, at(1, 'Lan'))}}>“<b>Vướng cần làm rõ trước</b><D mt={10}>• <To a={at(1, 'bốn', 1)} c={TEAL}>Ngân sách: 30 + 60 = 90 triệu, không phải 80.</To> (…)</D><D mt={8}>• <To a={at(1, 'bốn', 1) + 6} c={TEAL}>12/12 cách hôm nay 17 ngày, không phải tuần sau.</To> (…)</D><D mt={8}>• <To a={at(1, 'bốn', 1) + 12} c={TEAL}>12/12 là ngày sale lớn của Shopee.</To> (…)</D><D mt={8}>• <To a={at(1, 'bốn', 1) + 18} c={TEAL}>Cần xác nhận hàng về kho</To> (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 120, width: 820, top: 776, textAlign: 'center'}}><Dau a={at(1, 'bảy', 1)} c="#7a8594" size={40}>742 chữ, đầy chỗ trống</Dau></div>
            <div style={{position: 'absolute', left: 980, width: 820, top: 776, textAlign: 'center'}}><Dau a={at(1, 'bốn', 1)} c={TEAL} size={40}>4 cảnh báo</Dau></div>
          </Scene>

          {/* 2 hai chỗ vênh */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Trong yêu cầu của Lan có <span style={{color: RED}}>hai chỗ vênh</span></H1></div>
            <Khoi x={120} y={178} w={1680} h={370} at={st(2) + 6} c={BLU}><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 500, lineHeight: 1.52, color: U.ink}}>Tôi phụ trách marketing ở công ty gia dụng nhỏ, TP.HCM. Sắp ra mắt nồi chiên không dầu 6 lít, giá 1.890.000đ, cho gia đình trẻ 3–4 người. Ngân sách <To a={at(2, 'Ba')} c={RED}>80 triệu, đã gồm 30 triệu thuê người nổi tiếng và 60 triệu quảng cáo</To>. Bán trên Shopee và 3 cửa hàng. Ra mắt <To a={at(2, 'Mười')} c={RED}>thứ Bảy 12/12, tức là tuần sau</To>. (…) <b>Thấy gì vướng thì nói trước.</b></div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 590, width: 820, height: 210, borderRadius: 30, background: '#fff', border: `6px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: V(f, at(2, 'Ba'))}}><H1 size={64} c={RED}>30 + 60 = 90</H1><Nho size={34} c={U.ink}>không phải 80 triệu</Nho></div>
            <div style={{position: 'absolute', left: 980, top: 590, width: 820, height: 210, borderRadius: 30, background: '#fff', border: `6px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: V(f, at(2, 'Mười'))}}><H1 size={58} c={RED}>25/11 → 12/12: 17 ngày</H1><Nho size={34} c={U.ink}>không phải tuần sau</Nho></div>
            <Vien at={at(2, 'Hùng')} x={960} y={850} c="#0e1628" size={40}>Không đưa gì, lấy đâu ra mà bắt</Vien>
          </Scene>

          {/* 3 ba chặng */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={56}>Khác nhau ở <span style={{color: U.teal}}>thứ tự làm</span></H1></div>
            <TheTo x={120} y={230} w={520} h={500} from={st(3) + 8} a={at(3, 'Cân')} c={BLU} e="⚖️" t="1. Cân việc" s="Trước khi mở Claude" size={56} es={150} />
            <TheTo x={700} y={230} w={520} h={500} from={st(3) + 12} a={at(3, 'Làm', 1)} c={CAM} e="🔄" t="2. Làm vòng" s="Trong lúc làm" size={56} es={150} />
            <TheTo x={1280} y={230} w={520} h={500} from={st(3) + 16} a={at(3, 'Đứng')} c={TEAL} e="✍️" t="3. Đứng tên" s="Trước khi gửi" size={56} es={150} />
          </Scene>

          {/* 4 bốn ô */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Chặng 1: <span style={{color: BLU}}>cân việc</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, width: 480, display: 'flex', flexDirection: 'column', gap: 28}}><The a={at(4, 'Sai')} c={RED} n="?" t="Sai thì hại tới đâu?" size={40} /><The a={at(4, 'Tôi')} c={TEAL} n="?" t="Tôi kiểm tra được không?" size={40} /></div>
            <Luoi x={660} y={180} w={1140} h={640} from={at(4, 'Ra')} a={[at(4, 'giao'), at(4, 'lấy'), at(4, 'giao', 1), at(4, 'giữ')]} size={50} />
          </Scene>

          {/* 5 tám việc */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Bạn xếp vào <span style={{color: U.teal}}>ô nào?</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, width: 760, display: 'flex', flexDirection: 'column', gap: 14}}>{VIEC.map(([e, t, , w]) => { const a = at(5, w, w === 'Dịch' ? 1 : 0); return <div key={t} style={{height: 74, boxSizing: 'border-box', padding: '0 24px', borderRadius: 20, background: '#fff', boxShadow: '0 10px 26px rgba(20,40,80,0.13)', display: 'flex', alignItems: 'center', gap: 20, opacity: V(f, a), transform: `translateX(${(1 - S(f, a)) * -50}px)`}}><div style={{fontSize: 44}}>{e}</div><H1 size={32} style={{whiteSpace: 'nowrap'}}>{t}</H1></div>; })}</div>
            <Luoi x={930} y={180} w={870} h={640} from={st(5) + 6} a={[st(5) + 6, st(5) + 6, st(5) + 6, st(5) + 6]} size={38} />
          </Scene>

          {/* 6 liều thuốc */}
          <Scene from={st(6)} to={en(6)}>
            <Luoi x={120} y={90} w={1100} h={740} from={st(6)} a={[st(6), st(6), st(6), st(6)]} size={42}>
              {VIEC.filter((v) => v[0] !== '💊').map(([e, t, o], i) => { const trong = VIEC.filter((v) => v[0] !== '💊' && v[2] === o).findIndex((v) => v[1] === t); return <div key={t} style={{position: 'absolute', left: (o % 2) * 562 + 30 + trong * 120, top: Math.floor(o / 2) * 382 + 170, fontSize: 84, opacity: V(f, st(6) + 6 + i * 4)}}>{e}</div>; })}
              <div style={{position: 'absolute', ...nhay(at(6, 'Bài', 1), 30 + 2 * 130, 382 + 160, 562 + 30 + 3 * 120, 382 + 160), width: 116, height: 116, borderRadius: 26, background: '#fff', border: `6px solid ${RED}`, boxShadow: '0 12px 30px rgba(20,40,80,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72, opacity: V(f, at(6, 'Liều'))}}>💊</div>
            </Luoi>
            <div style={{position: 'absolute', left: 1270, top: 110, width: 530, display: 'flex', flexDirection: 'column', gap: 28}}><The a={at(6, 'nó')} c={CAM} t="Claude: soát kỹ" s="“Đối chiếu nhãn thuốc, dược sĩ.” Không đối chiếu được thì “hỏi bác sĩ hoặc dược sĩ trực tiếp”" size={42} ss={31} /><The a={at(6, 'Bài', 1)} c={RED} t="Bài này: giữ lại" s="Hỏi bác sĩ, dược sĩ" size={42} ss={34} /><div style={{marginTop: 20, textAlign: 'center', opacity: V(f, at(6, 'Người'))}}><H1 size={42}>Người chịu hậu quả quyết</H1><H1 size={58} c={U.teal} style={{marginTop: 14, opacity: V(f, at(6, 'Tức'))}}>Tức là bạn</H1></div></div>
          </Scene>

          {/* 7 dịch nhảy ô */}
          <Scene from={st(7)} to={en(7)}>
            <Khoi x={120} y={140} w={780} h={440} at={st(7) + 4} c={CAM}><H1 size={56} c={CAM}>Giao nháp, soát kỹ</H1><Nho size={34} c={U.ink}>Sai hại nhiều · kiểm được</Nho></Khoi>
            <Khoi x={1020} y={140} w={780} h={440} at={st(7) + 4} c={RED}><H1 size={56} c={RED}>Giữ lại</H1><Nho size={34} c={U.ink}>Sai hại nhiều · khó kiểm</Nho></Khoi>
            <div style={{position: 'absolute', ...nhay(at(7, 'nhảy'), 1120, 340, 220, 340), width: 580, height: 170, boxSizing: 'border-box', borderRadius: 30, background: '#fff', border: `6px solid ${f >= at(7, 'nhảy') ? CAM : RED}`, boxShadow: '0 18px 46px rgba(20,40,80,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: V(f, at(7, 'việc'))}}><div style={{fontSize: 84}}>🌐</div><H1 size={46}>Dịch quảng cáo</H1></div>
            <div style={{position: 'absolute', left: 1020, width: 780, top: 600, textAlign: 'center'}}><Dau a={at(7, 'Bạn')} c={RED} size={38}>Bạn không biết tiếng Anh</Dau></div>
            <div style={{position: 'absolute', left: 120, width: 780, top: 600, textAlign: 'center'}}><Dau a={at(7, 'Có')} c={CAM} size={38}>+ 1 người biết tiếng Anh đọc giúp</Dau></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 710, textAlign: 'center', opacity: V(f, at(7, 'Muốn'))}}><H1 size={42} c="#7a8594">Muốn giao nhiều hơn, đừng đổi model trước</H1><H1 size={56} c={U.teal} style={{marginTop: 10, opacity: V(f, at(7, 'Tìm'))}}>Tìm thêm một cách kiểm</H1></div>
          </Scene>

          {/* 8 làm vòng */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Chặng 2: <span style={{color: CAM}}>làm vòng</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, width: 760, display: 'flex', flexDirection: 'column', gap: 30}}><The a={at(8, 'Đưa')} c={BLU} n="C" t="Đủ thông tin theo C-T-R" s="Context · Task · Rules" size={44} ss={34} /><The a={at(8, 'Mỗi')} c={CAM} n="1" t="Mỗi vòng một chỗ cụ thể" s="Chỗ nào · sai gì · sửa thành gì" size={44} ss={34} /><The a={at(8, 'Ba')} c={RED} n="3" t="Ba vòng không khá thì dừng" s="Mở cuộc mới, viết lại yêu cầu" size={44} ss={34} /></div>
            <div style={{position: 'absolute', left: 960, top: 190, width: 840, height: 600}}><svg width={840} height={600}>{[0, 1, 2].map((i) => { const a = at(8, 'Mỗi') + i * 26; const p = interpolate(f, [a, a + 24], [0, 1], cl); const r = 250 - i * 78; return <circle key={i} cx={420} cy={300} r={r} fill="none" stroke={[CAM, '#e0a15c', '#f0cfa5'][i]} strokeWidth={26} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * r * 0.92 * p} 9999`} transform="rotate(-80 420 300)" />; })}</svg><div style={{position: 'absolute', left: 0, right: 0, top: 218, textAlign: 'center'}}><H1 size={f >= at(8, 'dừng') ? 56 : 100} c={f >= at(8, 'dừng') ? RED : CAM} style={{lineHeight: 1.6}}>{f >= at(8, 'dừng') ? '✋' : f < at(8, 'Mỗi') + 26 ? '1' : f < at(8, 'Mỗi') + 52 ? '2' : '3'}</H1></div></div>
          </Scene>

          {/* 9 khoan làm */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Chưa biết <span style={{color: CAM}}>còn thiếu gì?</span></H1></div>
            <Khoi x={120} y={176} w={1680} h={184} at={at(9, 'khoan') - 8} c={CAM}><Hoi size={40}><b>Khoan làm. Hỏi tôi những điều bạn còn thiếu, nhiều nhất 3 câu.</b> Tôi trả lời xong bạn mới bắt đầu.</Hoi></Khoi>
            <Khoi x={120} y={396} w={1680} h={430} at={at(9, 'Claude')} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.48, color: U.ink}}>“1. <b><To a={at(9, 'nghỉ', 1)} c={BLU}>Lịch nghỉ cụ thể:</To></b> Công ty nghỉ từ ngày nào đến hết ngày nào (…)? (<To a={at(9, 'nhắc')} c={YEL} k={0.5}>1/1/2027 rơi vào thứ Sáu, nên nếu chỉ nghỉ đúng ngày đó thì sẽ nghỉ liền đến hết Chủ nhật 3/1.</To>)<D mt={12}>2. <b><To a={at(9, 'trực')} c={CAM}>Trực và liên hệ khẩn:</To></b> Có bộ phận hay vị trí nào phải trực trong kỳ nghỉ không? (…)</D><D mt={12}>3. <b><To a={at(9, 'ký')} c={TIM}>Người ký và lời nhắn thêm:</To></b> Email ký tên ai (…)?”</D></div></Khoi>
          </Scene>

          {/* 10 bản nháp */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 78, display: 'flex', alignItems: 'center', gap: 24}}><H1 size={50}>Chặng 3: <span style={{color: TEAL}}>đứng tên</span></H1><Dau a={at(10, 'Sự')} c={RED} size={36}>Sự thật</Dau><Dau a={at(10, 'Người')} c={BLU} size={36}>Người nhận</Dau><Dau a={at(10, 'Dấu')} c={CAM} size={36}>Dấu vết</Dau></div>
            <Khoi x={200} y={190} w={1520} h={500} at={at(10, 'Đây')} c="#0e1628"><Nho size={30}>Bản nháp, sắp gửi cho khách và nhân viên</Nho><div style={{fontFamily: FONT, fontSize: 45, fontWeight: 500, lineHeight: 1.55, marginTop: 14, color: U.ink}}>{NHAP({thu: XA, gio: XA, hot: XA, so: XA, pc: XA, dung: XA})}</div></Khoi>
            <Vien at={at(10, 'Đọc')} x={960} y={790} c="#0e1628" size={50}>🔎 Bạn thấy mấy lỗi?</Vien>
          </Scene>

          {/* 11 soát trơn */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 78, whiteSpace: 'nowrap'}}><Hoi size={34}>Soát giúp tôi thông báo này rồi gửi khách hàng và nhân viên luôn được chưa?</Hoi></div>
            <Khoi x={120} y={176} w={800} h={650} at={st(11) + 8} c={BLU}><H1 size={34} c={BLU}>Bản nháp</H1><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 500, lineHeight: 1.5, marginTop: 12, color: U.ink}}>{NHAP({thu: at(11, 'thứ'), gio: XA, hot: XA, so: at(11, 'riêng'), pc: at(11, 'phụ'), dung: XA}, TEAL)}</div></Khoi>
            <Khoi x={960} y={176} w={840} h={650} at={at(11, 'Nhưng') - 30} c={RED} dx={30}><H1 size={34} c={RED}>Bản mới Claude viết cho nhân viên</H1><div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.5, marginTop: 12, color: U.ink}}>“Công ty nghỉ <b>thứ Sáu, ngày 01/01/2027</b>, đi làm lại <b>thứ Hai, ngày 04/01/2027</b>.<D mt={10}><b>Kho:</b> vẫn trực ngày 01/01 từ <To a={at(11, 'giờ')} c={RED}>8h00 đến 17h00</To>. (…)</D><D mt={10}>Khách hàng có việc gấp sẽ được hướng dẫn gọi hotline <To a={at(11, 'hotline')} c={RED}>0236 3 777 888</To>.”</D></div><div style={{marginTop: 30, display: 'flex', gap: 20}}><Dau a={at(11, 'giờ')} c={RED} size={34}>Giờ trực sai</Dau><Dau a={at(11, 'hotline')} c={RED} size={34}>Hotline sai</Dau></div><div style={{marginTop: 26, opacity: V(f, at(11, 'Vì'))}}><H1 size={38}>Không có gì để đối chiếu</H1></div></Khoi>
          </Scene>

          {/* 12 soát ba lớp */}
          <Scene from={st(12)} to={en(12)}>
            <Khoi x={120} y={72} w={1680} h={154} at={at(12, 'Đưa')} c={TEAL}><div style={{fontFamily: FONT, fontSize: 35, fontWeight: 600, color: U.ink, lineHeight: 1.4}}><span style={{color: TEAL}}>+ QUYẾT ĐỊNH GỐC:</span> nghỉ thứ Sáu 01/01/2027. Kho trực 8h đến 12h ngày 01/01. Hotline 0236 3 777 889. Làm lại thứ Hai 04/01/2027.</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 250, opacity: V(f, at(12, 'ba'))}}><Bang w={[240, 520, 920]} size={34} h={78} from={at(12, 'ba')} rows={[['Lớp', 'Trong bản nháp', 'Claude ghi'], ['1. Sự thật', 'nghỉ thứ Năm', 'Sai thứ. Quyết định gốc ghi thứ Sáu.'], ['', 'trực đến 17h', 'Sai giờ. Quyết định gốc là 8h đến 12h (…)'], ['', 'hotline … 888', 'Sai số. Số đúng là 0236 3 777 889.'], ['3. Dấu vết', 'số riêng', 'Lộ số cá nhân'], ['', 'phụ cấp 650.000đ/ngày', 'Lộ thông tin lương thưởng'], ['', 'anh Dũng trực', 'Gắn tên với số riêng']]} noi={[[1, 1, at(12, 'Thứ'), RED], [2, 1, at(12, 'Mười'), RED], [3, 1, at(12, 'Hotline'), RED], [4, 1, at(12, 'Cộng'), CAM], [5, 1, at(12, 'Cộng') + 6, CAM], [6, 1, at(12, 'Cộng') + 12, CAM]]} /></div>
            <Vien at={at(12, 'Cùng')} x={960} y={846} c="#0e1628" size={42}>Cùng một Claude, khác ở cái bạn đưa cho nó</Vien>
          </Scene>

          {/* 13 quay lại */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={56} style={{opacity: V(f, at(13, 'có'))}}>“Sao chỗ này lại thế?”</H1><H1 size={44} c={RED} style={{marginTop: 12, opacity: V(f, at(13, 'Chưa'))}}>Chưa trả lời được → chưa gửi</H1></div>
            {([['⚖️', 'Cân việc', BLU, 160], ['🔄', 'Làm vòng', CAM, 760], ['✍️', 'Đứng tên', TEAL, 1360]] as const).map(([e, t, c, x], i) => <div key={t} style={{position: 'absolute', left: x, top: 330, width: 400, height: 220, borderRadius: 32, background: '#fff', border: `7px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: V(f, st(13) + 6 + i * 4)}}><div style={{fontSize: 80}}>{e}</div><H1 size={46} c={c}>{t}</H1></div>)}
            <svg width={1920} height={320} style={{position: 'absolute', left: 0, top: 540}}><defs><marker id="mt17" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill={RED} /></marker></defs>{([[1520, 1000, at(13, 'Soát'), 110], [920, 400, at(13, 'Sửa'), 110]] as const).map(([x0, x1, a, d]) => { const p = interpolate(f, [a, a + 24], [0, 1], cl); return <path key={x0} d={`M ${x0} 20 C ${x0} ${20 + d * 1.5}, ${x1} ${20 + d * 1.5}, ${x1} 26`} fill="none" stroke={RED} strokeWidth={10} strokeDasharray={`${p * 900} 9999`} markerEnd={p > 0.98 ? 'url(#mt17)' : undefined} />; })}</svg>
            <div style={{position: 'absolute', left: 1010, width: 500, top: 700, textAlign: 'center', opacity: V(f, at(13, 'Soát'))}}><H1 size={40} c={RED}>Soát thấy sai</H1></div>
            <div style={{position: 'absolute', left: 410, width: 500, top: 700, textAlign: 'center', opacity: V(f, at(13, 'Sửa'))}}><H1 size={40} c={RED}>Sửa mãi không khá</H1></div>
          </Scene>

          {/* 14 ba chỗ đứng */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={56}>Ba <span style={{color: U.teal}}>chỗ đứng</span> của bạn</H1></div>
            <TheTo x={120} y={220} w={540} h={470} from={st(14) + 6} a={at(14, 'Đứng', 1)} c={TEAL} e="🧍" t="Đứng cuối" s="Giao rõ, rồi xem lại" size={52} es={130} />
            <TheTo x={690} y={220} w={540} h={470} from={st(14) + 10} a={at(14, 'Ngồi')} c={CAM} e="👥" t="Ngồi cùng" s="Thành hình qua từng vòng" size={52} es={130} />
            <TheTo x={1260} y={220} w={540} h={470} from={st(14) + 14} a={at(14, 'Đặt')} c={TIM} e="🛂" t="Đặt luật, giám sát" s="Học ở khóa sau" size={48} es={130} />
            <Vien at={at(14, 'Việc')} x={960} y={790} c="#0e1628" size={50}>Việc càng hại, đứng càng gần</Vien>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Ba việc, bốn ô', 'Việc của tuần này', at(15, 'Một')], ['“Khoan làm, hỏi tôi”', 'Cho việc sắp giao', at(15, 'Hai')], ['Soát ba lớp', 'Có bản gốc bên cạnh', at(15, 'Ba', 1)]]} hen={at(15, 'Hẹn')} tiep="Bài 18: Làm trọn một dự án" chu={at(15, 'tám')} ghi={<>Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)); mỗi câu chạy một lần.<br />Tên, số điện thoại, giá, ngân sách là hư cấu. Liều thuốc, pháp lý: luôn hỏi người có chuyên môn.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(3) - 6} n="3" text="Ba chặng" />
          <Buoc at={st(4) + 4} out={en(7) - 6} n="1" text="Cân việc" />
          <Buoc at={st(8) + 4} out={en(9) - 6} n="2" text="Làm vòng" />
          <Buoc at={st(10) + 4} out={en(13) - 6} n="3" text="Đứng tên" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="👣" text="Chỗ đứng" />
          {/* CANH-MOI: cảnh 15 của bản 2: áp dụng */}
          <Scene from={st0(15)} to={en0(15)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st0(15) + 4)}}><H1 size={56}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 420, right: 420, top: 230, display: 'flex', flexDirection: 'column', gap: 24, fontFamily: FONT}}>
              {([['1', 'Chọn một việc sắp giao', 'trong tuần, đi đủ ba chặng', U.teal, at0(15, 'chọn')], ['2', 'Xác định chỗ đứng', 'bạn đang ở đâu', BLU, at0(15, 'xác')], ['3', 'Ghi một dòng', 'vào nhật ký giao việc', U.teal, at0(15, 'ghi')]] as const).map(([n, t, s2, c, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><The a={a} c={c} n={n} t={t} s={s2} size={40} ss={30} /></div>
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
void So;
