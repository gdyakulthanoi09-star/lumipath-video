// Video bài 13 "Memory và hướng dẫn cá nhân": hai tin nhắc nợ, Instructions, dạy giọng, bộ nhớ. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {cl} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, So, To, V} from './Khung';
import {Anh, BLU, CAM, D, Dau, Gach, Hang, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo13.json';
import tlJ from '../timeline13.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 13, 12: 14, 13: 15, 14: 16, 15: 18};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);

const Tin: React.FC<{x: number; y: number; w: number; at: number; c: string; ten: React.ReactNode; size?: number; dx?: number; children: React.ReactNode; e?: string}> = ({x, y, w, at: a, c, ten, size = 37, dx = 0, children, e = '💬'}) => {
  const f = useCurrentFrame(); const s = S(f, a);
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a, 8), transform: `translate(${(1 - s) * dx}px, ${(1 - s) * 30}px)`}}><div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12}}><div style={{width: 54, height: 54, borderRadius: 27, background: c + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>{e}</div><H1 size={33} c={c}>{ten}</H1></div><div style={{padding: '24px 30px', borderRadius: '8px 30px 30px 30px', background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.16)', borderLeft: `8px solid ${c}`, fontFamily: FONT, fontSize: size, fontWeight: 500, lineHeight: 1.45, color: U.ink}}>{children}</div></div>;
};
const LUON = ['thật ngắn', 'chi tiết từng bước', 'có bảng', 'tóm tắt 3 dòng', '3 phương án', 'câu hỏi gợi mở', 'ví dụ thực phẩm', 'mục Rủi ro', 'mục Bước tiếp theo', 'giọng vui vẻ', 'trang trọng', 'ghi nguồn', 'có biểu tượng', 'không biểu tượng', 'kèm tiếng Anh'];
const GIU = new Set([0, 10, 13, 14]);
// Bản 2: số cảnh mới (dùng st0/en0)
const CHAP = [['Hai tin nhắn', 1, 1], ['Hai chỗ nhớ', 2, 3], ['Instructions', 4, 6], ['Đừng nhồi', 7, 8], ['Dạy giọng', 9, 10], ['Memory', 11, 14], ['Để ở đâu?', 15, 16], ['Tự làm', 17, 18]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai13Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 hai tin */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={13} t="Memory và hướng dẫn cá nhân" />
            <Tin x={120} y={220} w={820} at={10} c={RED} ten="Tin một" dx={-40}>Chào chị Hạnh, (…) khoản thanh toán 6.800.000đ hiện đã quá hạn 45 ngày. <To a={at(1, 'vui')} c={RED}>Chị vui lòng kiểm tra và sắp xếp chuyển khoản giúp em trong thời gian sớm nhất nhé.</To> (…)</Tin>
            <Tin x={980} y={220} w={820} at={18} c={TEAL} ten="Tin hai" dx={40}><To a={at(1, 'ơi')} c={TEAL}>Chị Hạnh ơi, khoản 6.800.000đ đã qua 45 ngày rồi nha chị.</To> Chị sắp xếp giúp em gửi trước ngày [ngày] được không, nếu cần chia nhỏ ra chị cứ nhắn em liền nha.</Tin>
            <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', opacity: V(f, at(1, 'Cùng'))}}><H1 size={46}>Cùng một câu nhờ, không khác một chữ</H1></div>
            <Vien at={at(1, 'Khác', 1)} x={960} y={770} c={U.teal} size={48}>Lần hai, Claude biết giọng của bạn</Vien>
          </Scene>

          {/* 2 hai chỗ nhớ */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Claude nhớ bạn ở <span style={{color: U.teal}}>hai chỗ</span></H1></div>
            <TheTo x={200} y={210} w={720} h={520} from={st(2) + 8} a={at(2, 'Instructions')} c={BLU} e="📋" t="Instructions" s={<><b>Bạn tự viết</b><br />Cách bạn muốn được trả lời</>} size={56} es={150} />
            <TheTo x={1000} y={210} w={720} h={520} from={st(2) + 14} a={at(2, 'Memory')} c={CAM} e="📒" t="Memory" s={<><b>Claude tự ghi</b><br />Điều nó biết về bạn</>} size={56} es={150} />
            <div style={{position: 'absolute', left: 200, width: 720, top: 764, textAlign: 'center'}}><Dau a={at(2, 'nội')} c={BLU} size={46}>= nội quy</Dau></div>
            <div style={{position: 'absolute', left: 1000, width: 720, top: 764, textAlign: 'center'}}><Dau a={at(2, 'sổ')} c={CAM} size={46}>= sổ tay</Dau></div>
          </Scene>

          {/* 3 settings */}
          <Scene from={st(3)} to={en(3)}>
            <Cua url="claude.ai" win={[[st(3), 0.98, 0, 0, 0, 0], [st(3) + 30, 1, 0, 0, 0, 0]]} cam={[[st(3), 1, 720, 405], [at(3, 'Your') - 6, 1, 720, 405], [at(3, 'Your') + 14, 1.35, 720, 330]]} cur={[[st(3) + 4, 900, 600], [at(3, 'Bấm') + 10, 80, 786], [at(3, 'Your') + 4, 310, 282], [at(3, 'mục') + 4, 560, 80], [at(3, 'gõ') + 4, 800, 330]]} clicks={[at(3, 'Bấm') + 12, at(3, 'Your') + 6, at(3, 'gõ') + 6]} spots={[{x: 224, y: 264, w: 182, h: 34, at: at(3, 'Your'), out: at(3, 'mục') - 4, label: 'Your Claude', side: 'bottom'}, {x: 430, y: 62, w: 784, h: 38, at: at(3, 'mục'), out: at(3, 'gõ') - 4, label: 'Instructions', side: 'bottom'}, {x: 434, y: 232, w: 774, h: 164, at: at(3, 'gõ'), out: en(3) - 6, label: 'Gõ vào đây', side: 'bottom'}]}><Anh src="bai13/ins.jpg" y={-40} /></Cua>
          </Scene>

          {/* 4 năm dòng */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Viết gì? <span style={{color: U.teal}}>Năm dòng là đủ</span></H1></div>
            {([['Tôi là ai', 'Tôi là kế toán tại công ty phân phối thực phẩm nhỏ. Khách chủ yếu là quán ăn, căng tin.', BLU, at(4, 'Tôi')], ['Ngôn ngữ', 'Luôn trả lời bằng tiếng Việt có dấu.', TIM, at(4, 'Ngôn')], ['Giọng, độ dài', 'Ngắn gọn, câu chủ động. Không mở bài “Trong bối cảnh…”.', CAM, at(4, 'Giọng')], ['Trình bày', 'Gạch đầu dòng; bảng khi so sánh. Dài thì tóm tắt 3 dòng ở đầu.', TEAL, at(4, 'Cách')], ['Thành thật', 'Nói rõ khi không chắc; số liệu thì ghi nguồn hoặc nói là ước tính.', RED, at(4, 'nói')]] as const).map(([t, x, c, a], i) => <Hang key={t} x={120} y={178 + i * 142} w={1680} h={126} from={st(4) + 6 + i * 4} a={a} c={c} n={i + 1} t={t} tw={300} noi={i === 4}>{x}</Hang>)}
          </Scene>

          {/* 5 trước sau */}
          <Scene from={st(5)} to={en(5)}>
            <Khoi x={120} y={80} w={1680} h={116} at={at(5, 'Hỏi')} c={BLU}><H1 size={38}>“Khách nợ quá hạn 45 ngày thì tôi nên làm gì?”</H1></Khoi>
            <Khoi x={120} y={230} w={820} h={620} at={at(5, 'Không')} c={RED} dx={-40}><H1 size={36} c={RED}>Không có Instructions</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.44, marginTop: 12}}>“Quá hạn 45 ngày là giai đoạn vẫn còn khả năng thu hồi cao (…)<D mt={8}>1. Rà soát lại hồ sơ trước (…)</D><D mt={4}>2. Liên hệ trực tiếp ngay (…)</D><D mt={4}>(…) 6. Nếu khách vẫn im lặng (…) thư luật sư (…)</D><D mt={10}><To a={at(5, 'hỏi', 1)} c={RED}>1. Khách là cá nhân hay doanh nghiệp? 2. Số tiền nợ khoảng bao nhiêu (…)? 3. Khách đã phản hồi gì chưa (…)?”</To></D></div></Khoi>
            <Khoi x={980} y={230} w={820} h={620} at={at(5, 'Có', 1)} c={TEAL} dx={40}><H1 size={36} c={U.teal}>Có Instructions</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.44, marginTop: 12}}><To a={at(5, 'mở')} c={TEAL}><b>Tóm tắt:</b></To><br />• 45 ngày là giai đoạn nhắc nợ và siết hạn mức, <b><To a={at(5, 'chưa')} c={YEL} k={0.6}>chưa cần trích lập dự phòng</To></b>.<br />• Đối chiếu công nợ bằng văn bản ngay (…)<br />• Tạm dừng giao hàng chịu nếu (…)<D mt={16}>(…) “Bạn nên <To a={at(5, 'nên')} c={BLU}>kiểm tra lại văn bản hiện hành</To> hoặc hỏi luật sư trước khi áp dụng cho khoản nợ lớn.”</D></div></Khoi>
          </Scene>

          {/* 6 đừng nhồi */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Đừng nhồi: <span style={{color: RED}}>15 câu “Luôn…”</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 178, width: 1040, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16}}>{LUON.map((t, i) => { const a = at(6, 'mười') + i * 3; const bo = f >= at(6, 'không') && !GIU.has(i); const cho = (i === 0 && f >= at(6, 'luôn', 1)) || (i === 1 && f >= at(6, 'luôn', 2)); return <div key={t} style={{padding: '20px 14px', borderRadius: 18, background: bo ? '#eef1f5' : '#fff', border: cho && !bo ? `4px solid ${RED}` : '4px solid transparent', boxShadow: bo ? undefined : '0 10px 26px rgba(20,40,80,0.12)', opacity: V(f, a) * (bo ? 0.55 : 1), transform: `scale(${S(f, a)})`}}><H1 size={25} c={bo ? '#9aa5b1' : U.ink} style={{textDecoration: bo ? 'line-through' : 'none', whiteSpace: 'nowrap'}}>Luôn {t}</H1></div>; })}</div>
            <Khoi x={1210} y={178} w={590} h={480} at={at(6, 'Rồi')} c={BLU} dx={40}><Hoi size={34}>31/12 năm nay là thứ mấy?</Hoi><div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.45, marginTop: 18, opacity: V(f, at(6, 'trả'))}}>“31/12/2026 là <b><To a={at(6, 'đúng')} c={TEAL}>Thứ Năm</To></b>. (…)<D mt={10}><i>English: December 31, 2026 falls on a Thursday.</i>”</D></div></Khoi>
            <Vien at={at(6, 'không')} out={at(6, 'Nó') - 4} x={960} y={760} c={RED} size={42}>Không bảng, không 3 phương án, không rủi ro</Vien>
            <Vien at={at(6, 'Nó')} x={960} y={760} c="#0e1628" size={44}>Claude tự chọn bỏ điều nào. Bạn hết quyền chọn</Vien>
          </Scene>

          {/* 7 điều kiện */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Viết kiểu <span style={{color: U.teal}}>điều kiện: Khi… thì…</span></H1></div>
            <Khoi x={120} y={178} w={1680} h={170} at={at(7, 'Khi') - 4} c={TIM}><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 600, lineHeight: 1.4}}><To a={at(7, 'Khi')} c={TIM}>Khi tôi dán một danh sách số tiền</To> thì <To a={at(7, 'trả')} c={TEAL}>trả bảng trước</To>, <To a={at(7, 'tổng')} c={CAM}>tổng ở dòng cuối</To>, <To a={at(7, 'không')} c={RED}>không giải thích</To>.</div></Khoi>
            <Khoi x={120} y={390} w={700} h={360} at={at(7, 'Dán', 1)} c={BLU} dx={-40}><Nho size={26}>Dán vào</Nho><div style={{marginTop: 10}}><Hoi size={34}>Quán Tre 3.400.000, Căng tin An Bình 12.750.000, Bếp Nhà 1.980.000, Quán Gió 5.260.000</Hoi></div></Khoi>
            <div style={{position: 'absolute', left: 880, top: 390, width: 920, borderRadius: 22, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.16)', opacity: V(f, at(7, 'đúng'))}}>{[['Tên', 'Số tiền (VNĐ)'], ['Quán Tre', '3.400.000'], ['Căng tin An Bình', '12.750.000'], ['Bếp Nhà', '1.980.000'], ['Quán Gió', '5.260.000'], ['Tổng', '23.390.000']].map((r, i) => <div key={i} style={{display: 'flex', background: i === 0 ? '#eef1f5' : i === 5 ? '#e6f5f2' : '#fff', borderTop: i ? '2px solid #eef1f5' : undefined, opacity: V(f, at(7, 'đúng') + i * 4)}}>{r.map((x, j) => <div key={j} style={{flex: 1, padding: '15px 30px', fontFamily: FONT, fontSize: 36, fontWeight: i === 0 || i === 5 ? 700 : 500, textAlign: j ? 'right' : 'left', color: i === 5 ? TEAL : U.ink}}>{x}</div>)}</div>)}</div>
            <Vien at={at(7, 'Không', 1)} x={470} y={820} c={U.teal} size={44}>✓ Không thừa một chữ</Vien>
          </Scene>

          {/* 8 dạy giọng */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Dạy Claude <span style={{color: U.teal}}>giọng của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 178, width: 760, display: 'flex', flexDirection: 'column', gap: 22}}>{['Chị Thu ơi, em nhắc khoản 4.200.000đ tháng 9 nha. Chị chuyển trước thứ Sáu giúp em, em còn chốt sổ.', 'Anh Bình, bên em thấy còn 2 phiếu chưa thanh toán. Anh coi lại giúp em, sai chỗ nào nhắn em liền.', 'Cô Sáu ơi, tháng này cô gom lại trả một lần cũng được, cô báo em ngày là được rồi.'].map((t, i) => { const a = at(8, 'Dán') + i * 8; return <div key={i} style={{padding: '20px 28px', borderRadius: '8px 26px 26px 26px', background: '#fff', borderLeft: `8px solid ${BLU}`, boxShadow: '0 14px 36px rgba(20,40,80,0.14)', fontFamily: FONT, fontSize: 33, fontWeight: 500, lineHeight: 1.42, opacity: V(f, a), transform: `translateX(${(1 - S(f, a)) * -40}px)`}}>{t}</div>; })}</div>
            <Khoi x={930} y={178} w={870} h={600} at={at(8, 'nhờ')} c={TIM} dx={40}><Nho size={25}>Claude phân tích, trích nguyên văn</Nho><div style={{fontFamily: SERIF, fontSize: 34, lineHeight: 1.46, marginTop: 10}}>• <b><To a={at(8, 'xưng')} c={TIM}>Giọng điệu, xưng hô:</To></b> Mềm mỏng, thân tình; xưng “em” (…)<D mt={10}>• <b><To a={at(8, 'độ')} c={BLU}>Câu, từ hay dùng:</To></b> Câu ngắn (…) hay dùng <To a={at(8, 'ơi')} c={TEAL}>“ơi”, “nha”, “giúp em”, “liền”</To> (…)</D><D mt={10}>• <b>Từ tránh:</b> <To a={at(8, 'Tránh', 1)} c={RED}>“quá hạn”, “yêu cầu”, “phải”, “bắt buộc”</To> (…)</D><D mt={16}>“Phần “từ tránh” <To a={at(8, 'suy')} c={YEL} k={0.6}>được suy ra</To> từ những gì ba tin không có, nên nếu bạn có thêm mẫu thì kết luận này sẽ chính xác hơn.”</D></div></Khoi>
          </Scene>

          {/* 9 trước sau giọng */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Thêm vào Instructions, <span style={{color: U.teal}}>nhờ lại câu cũ</span></H1></div>
            <Khoi x={120} y={176} w={1680} h={124} at={st(9) + 8} c={BLU}><Hoi size={34}>Viết tin nhắn nhắc chị Hạnh khoản 6.800.000đ quá hạn 45 ngày. Chỉ đưa nội dung tin.</Hoi></Khoi>
            <Tin x={120} y={340} w={820} at={at(9, 'Trước')} c="#7a8594" ten="Trước" size={38} dx={-40}>(…) khoản thanh toán 6.800.000đ <Gach a={at(9, 'quá')} mo={0.2}>hiện đã quá hạn 45 ngày</Gach>. <Gach a={at(9, 'vui')} mo={0.2}>Chị vui lòng kiểm tra</Gach> và sắp xếp (…)</Tin>
            <Tin x={980} y={340} w={820} at={at(9, 'Sau')} c={TEAL} ten="Sau" size={38} dx={40}>Chị Hạnh ơi, khoản 6.800.000đ đã qua 45 ngày rồi nha chị. <To a={at(9, 'sắp')} c={TEAL}>Chị sắp xếp giúp em gửi trước ngày [ngày] được không</To>, <To a={at(9, 'chia')} c={TEAL}>nếu cần chia nhỏ ra chị cứ nhắn em liền nha.</To></Tin>
            <Vien at={at(9, 'Đó', 1)} x={960} y={800} c={U.teal} size={52}>Đó là giọng của bạn</Vien>
          </Scene>

          {/* 10 memory */}
          <Scene from={st(10)} to={en(10)}>
            <Cua url="claude.ai" win={[[st(10), 0.98, 0, 0, 0, 0], [st(10) + 30, 1, 0, 0, 0, 0]]} cam={[[st(10), 1, 720, 405], [at(10, 'Vào'), 1, 720, 405], [at(10, 'kéo') + 10, 1.35, 800, 470]]} cur={[[st(10) + 4, 1000, 300], [at(10, 'Your') + 4, 310, 282], [at(10, 'Công') + 6, 1188, 444], [at(10, 'Nút') + 6, 1170, 602]]} clicks={[at(10, 'Your') + 6, at(10, 'Nút') + 10]} spots={[{x: 224, y: 264, w: 182, h: 34, at: at(10, 'Your'), out: at(10, 'kéo') - 4, label: 'Your Claude', side: 'bottom'}, {x: 430, y: 414, w: 784, h: 68, at: at(10, 'Công'), out: at(10, 'Nút') - 4, label: 'Bật, tắt', side: 'top'}, {x: 430, y: 572, w: 784, h: 68, at: at(10, 'Nút'), out: en(10) - 6, label: 'Xem, sửa, xóa', side: 'top'}]}><Anh src="bai13/mem.jpg" y={-40} /></Cua>
            <div style={{position: 'absolute', left: 1500, top: 110, display: 'flex', flexDirection: 'column', gap: 14}}>{(['Free', 'Pro', 'Max', 'Ultra'] as const).map((t) => <Dau key={t} a={at(10, t)} c={TEAL} size={32}>✓ {t}</Dau>)}</div>
          </Scene>

          {/* 11 ba câu lệnh */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={56}>Điều khiển <span style={{color: U.teal}}>ngay trong trò chuyện</span></H1></div>
            {([['🧠', 'Hãy nhớ rằng tôi phụ trách khối căng tin.', TEAL, at(11, 'nhớ')], ['🧹', 'Hãy quên công ty cũ của tôi.', RED, at(11, 'quên')], ['🔍', 'Bạn đang nhớ gì về công việc của tôi?', CAM, at(11, 'bạn', 1)]] as const).map(([e, t, c, a], i) => <div key={t} style={{position: 'absolute', left: 300, top: 220 + i * 190, width: 1320, height: 160, boxSizing: 'border-box', padding: '0 46px', borderRadius: 80, background: '#fff', border: `6px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.14)', display: 'flex', alignItems: 'center', gap: 36, opacity: V(f, st(11) + 8 + i * 4) * (0.25 + 0.75 * V(f, a)), transform: `scale(${1 + 0.03 * (V(f, a) - V(f, a + 12))})`}}><div style={{fontSize: 80}}>{e}</div><H1 size={46} c={c}>“{t}”</H1></div>)}
            <Vien at={at(11, 'Sai')} x={960} y={836} c="#0e1628" size={44}>Sai hay cũ → sửa liền · mỗi tháng một lần</Vien>
          </Scene>

          {/* 12 ba hiểu nhầm */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 100, width: 830, display: 'flex', flexDirection: 'column', gap: 24}}>
              <div><H1 size={50}>Ba điều <span style={{color: RED}}>hay hiểu nhầm</span></H1></div>
              <The a={at(12, 'Xóa')} c={RED} n="1" t="Xóa trò chuyện ≠ xóa bộ nhớ" s="Muốn quên: xóa trong Manage" size={40} ss={32} />
              <The a={at(12, 'Số')} c={TEAL} n="2" t="Không bao giờ được lưu" s="Số giấy tờ tùy thân, số tài khoản" size={40} ss={32} />
              <The a={at(12, 'Còn')} c={CAM} n="3" t="Một cuộc không dính bộ nhớ" s="+ → bỏ dấu tích Memory, trước tin đầu tiên" size={40} ss={32} />
            </div>
            <div style={{position: 'absolute', left: 1000, top: 110, width: 800, height: 720, borderRadius: 26, overflow: 'hidden', background: '#fff', boxShadow: '0 26px 64px rgba(20,40,80,0.2)', opacity: V(f, at(12, 'Còn') - 4), transform: `translateX(${(1 - S(f, at(12, 'Còn') - 4)) * 60}px)`}}><div style={{position: 'absolute', left: 0, top: 0, width: 1440, height: 900, transformOrigin: '0 0', transform: 'scale(1.55) translate(-470px, -390px)'}}><Anh src="bai13/plus.jpg" /></div><div style={{position: 'absolute', left: 112, top: 526, width: 392, height: 62, borderRadius: 14, border: `7px solid ${RED}`, opacity: V(f, at(12, 'bỏ')), boxShadow: `0 0 ${18 + 12 * Math.sin(f / 7)}px ${RED}99`}} /></div>
          </Scene>

          {/* 13 để ở đâu */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Điều gì <span style={{color: U.teal}}>để ở đâu?</span></H1></div>
            {([['📋', 'Instructions', 'Đúng với mọi việc', BLU, at(13, 'Đúng'), at(13, 'Instructions')], ['📒', 'Memory', 'Chuyện về bạn', CAM, at(13, 'Chuyện'), at(13, 'Memory')], ['✏️', 'Prompt', 'Chỉ việc này mới cần', TIM, at(13, 'Chỉ'), at(13, 'prompt')], ['🗂️', 'Project', 'Cả một mảng việc, có tài liệu riêng', TEAL, at(13, 'Cả'), at(13, 'Project')]] as const).map(([e, t, s, c, a, b], i) => <div key={t} style={{position: 'absolute', left: 120 + i * 427, top: 220, width: 400, height: 560, boxSizing: 'border-box', padding: '36px 26px', borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', opacity: V(f, st(13) + 8 + i * 4) * (0.3 + 0.7 * V(f, a))}}><div style={{fontSize: 120, opacity: V(f, b) * 0.75 + 0.25}}>{e}</div><H1 size={48} c={c} style={{opacity: V(f, b), transform: `scale(${S(f, b)})`}}>{t}</H1><div style={{marginTop: 24}}><H1 size={38}>{s}</H1></div></div>)}
            <div style={{position: 'absolute', left: 0, right: 0, top: 806, textAlign: 'center', opacity: V(f, at(13, 'khóa'))}}><Nho size={30}>Project học ở khóa Nâng cao</Nho></div>
          </Scene>

          {/* 14 kết */}
          <Scene from={st(14)} to={en(14)}>
            <Tin x={120} y={110} w={820} at={st(14) + 6} c="#7a8594" ten="Tin một" size={34}>(…) Chị vui lòng kiểm tra và sắp xếp chuyển khoản giúp em trong thời gian sớm nhất nhé. (…)</Tin>
            <Tin x={980} y={110} w={820} at={st(14) + 12} c={TEAL} ten="Tin hai" size={34}>Chị Hạnh ơi, khoản 6.800.000đ đã qua 45 ngày rồi nha chị. (…)</Tin>
            <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center'}}><H1 size={52} style={{opacity: V(f, at(14, 'Claude'))}}>Claude không hề viết dở</H1><H1 size={56} c={U.teal} style={{marginTop: 12, opacity: V(f, at(14, 'Nó'))}}>Nó chỉ chưa được giới thiệu với bạn 🤝</H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 660, display: 'flex', justifyContent: 'center', gap: 34}}><Dau a={at(14, 'Dặn')} c={BLU} size={44}>Dặn một lần</Dau><Dau a={at(14, 'mỗi')} c={CAM} size={44}>Mỗi tháng rà một lần</Dau><Dau a={at(14, 'bỏ')} c={RED} size={44}>Bỏ dòng hết đúng</Dau></div>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Năm dòng Instructions', 'Mở cuộc mới, thử một câu hỏi cũ', at(15, 'Một')], ['Dán ba tin của bạn', 'Đã xóa tên khách, rút ra giọng', at(15, 'Hai')], ['Hỏi Claude đang nhớ gì', 'Xóa một mục đã cũ', at(15, 'Ba', 1)]]} hen={at(15, 'Hẹn')} tiep="Bài 14: Chọn model, gói và giữ hạn mức" chu={at(15, 'mười')} ghi={<>Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn; mỗi cách chạy một lần, Instructions đặt ở phần hướng dẫn hệ thống.<br />Cài đặt: trang hỗ trợ của Anthropic, đọc 25/11/2026. Tên, số tiền là hư cấu. Quy định kế toán: kiểm lại văn bản hiện hành.</>} />
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="2" text="Hai chỗ nhớ" />
          <Buoc at={st(3) + 4} out={en(5) - 6} n="1" text="Instructions" />
          <Buoc at={st(6) + 4} out={en(7) - 6} n="!" text="Đừng nhồi" />
          <Buoc at={st(8) + 4} out={en(9) - 6} n="2" text="Dạy giọng" />
          <Buoc at={st(10) + 4} out={en(12) - 6} n="3" text="Memory" />
          <Buoc at={st(13) + 4} out={en(14) - 6} n="?" text="Để ở đâu" />
          {/* CANH-MOI: cảnh 3 của bản 2: tờ dặn dò / cuốn sổ */}
          <Scene from={st0(3)} to={en0(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st0(3) + 4)}}><H1 size={56}>Dễ nhớ</H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', gap: 60, justifyContent: 'center', fontFamily: FONT}}>
              {([['📝', 'Instructions', 'Tờ dặn dò', 'dán ở bàn trợ lý', 'lần nào cũng đọc', TEAL, at0(3, 'Instructions'), at0(3, 'đọc')], ['📒', 'Memory', 'Cuốn sổ', 'trợ lý tự ghi về bạn', 'bạn mở ra sửa được', TIM, at0(3, 'Memory'), at0(3, 'sửa')]] as const).map(([ic, k, t, d1, d2, c, a, b]) => (
                <div key={k} style={{width: 640, padding: '36px 40px', borderRadius: 30, background: '#fff', borderTop: `10px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.12)', opacity: V(f, a), transform: `scale(${S(f, a)})`}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 26}}><div style={{fontSize: 96}}>{ic}</div><div><div style={{fontSize: 34, fontWeight: 700, color: c}}>{k}</div><div style={{fontSize: 56, fontWeight: 800, color: '#16181d'}}>= {t}</div></div></div>
                  <div style={{fontSize: 36, fontWeight: 600, color: '#3a4250', marginTop: 24}}>{d1}</div>
                  <div style={{display: 'inline-block', marginTop: 16, padding: '8px 22px', borderRadius: 999, background: c, color: '#fff', fontSize: 32, fontWeight: 800, opacity: V(f, b)}}>{d2}</div>
                </div>
              ))}
            </div>
          </Scene>
          {/* cảnh 12 của bản 2: bộ nhớ theo chủ đề (chưa có đoạn quay CB13-B2: dùng ảnh Settings có sẵn của bài) */}
          <Scene from={st0(12)} to={en0(12)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st0(12) + 4)}}><H1 size={52}>Bộ nhớ chia <span style={{color: TIM}}>theo chủ đề</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, width: 880, height: 396, borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, st0(12) + 8)}}>
              <Img src={staticFile('bai13/mem.jpg')} style={{position: 'absolute', width: 1584, left: -462, top: -363}} />
            </div>
            <div style={{position: 'absolute', left: 120, top: 612, fontFamily: FONT, fontSize: 22, color: '#7a8596', opacity: V(f, st0(12) + 8)}}>Ảnh của bài: Settings → Your Claude → Memory.</div>
            <div style={{position: 'absolute', left: 1060, right: 100, top: 200, display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT}}>
              {([['1', 'Bấm Manage', 'ở dòng Your memory', at0(12, 'Manage')], ['2', 'Chọn một chủ đề', 'đọc, sửa hoặc xóa', at0(12, 'chọn')], ['3', 'Chủ đề nhạy cảm', 'như sức khỏe: không lưu, trừ khi bạn tự bật', at0(12, 'nhạy')]] as const).map(([n, t, s2, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><The a={a} c={TIM} n={n} t={t} s={s2} size={34} ss={26} /></div>
              ))}
            </div>
          </Scene>
          {/* cảnh 17 của bản 2: áp dụng */}
          <Scene from={st0(17)} to={en0(17)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st0(17) + 4)}}><H1 size={52}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, width: 880, height: 380, borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, st0(17) + 8)}}>
              <Img src={staticFile('bai13/ins.jpg')} style={{position: 'absolute', width: 1584, left: -462, top: -100}} />
            </div>
            <div style={{position: 'absolute', left: 1060, right: 100, top: 200, display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT}}>
              {([['1', 'Viết 5 dòng Instructions', 'cho việc chính', at0(17, 'viết')], ['2', 'Mở Manage', 'xóa chủ đề đã cũ', at0(17, 'Manage')], ['3', 'Việc khách cần giữ kín', 'tắt Memory trước tin đầu tiên', at0(17, 'tắt')]] as const).map(([n, t, s2, a]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><The a={a} c={U.teal} n={n} t={t} s={s2} size={34} ss={26} /></div>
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
void interpolate; void cl; void So;
