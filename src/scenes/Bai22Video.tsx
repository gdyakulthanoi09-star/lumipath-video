// Video bài 22 "Dùng AI đúng pháp luật Việt Nam": tám câu, soát bằng Claude, bẫy văn bản hết hiệu lực. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, So, To, V} from './Khung';
import {BLU, CAM, D, Dau, Gach, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo22.json';
import tlJ from '../timeline22.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Ai chịu?', 1, 2], ['Tám câu', 3, 3], ['Dữ liệu', 4, 4], ['Nội dung', 5, 6], ['Gửi và bán', 7, 9], ['Nhờ Claude soát', 10, 12], ['Đối chiếu', 13, 14], ['Tự làm', 15, 15]] as const;

const Luat: React.FC<{a: number; ten: string; so: string; hl: string; c: string; x: number; y: number; w: number}> = ({a, ten, so, hl, c, x, y, w}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '24px 32px', borderRadius: 26, background: '#fff', borderLeft: `14px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.15)', display: 'flex', alignItems: 'center', gap: 26, opacity: V(f, a), transform: `translateX(${(1 - S(f, a)) * -40}px)`}}><div style={{fontSize: 72}}>⚖️</div><div style={{flex: 1}}><H1 size={40} c={c}>{ten}</H1><Nho size={30} c={U.ink}>{so}</Nho></div><div style={{textAlign: 'center'}}><Nho size={25}>Hiệu lực</Nho><H1 size={38} c={TEAL}>{hl}</H1></div></div>; };
const Bai: React.FC<{m: (k: number) => number; size?: number}> = ({m, size = 34}) => { const T = (k: number, c: React.ReactNode, col = RED) => <To a={m(k)} c={col}>{c}</To>; return <div style={{fontFamily: FONT, fontSize: size, fontWeight: 500, lineHeight: 1.5, color: U.ink}}>Serum Lụa Trắng {T(0, 'số 1 Việt Nam!')} {T(1, 'Cam kết trắng bật 3 tông sau 7 ngày')}, không trắng hoàn tiền 100%.<D mt={8}>{T(2, 'Chị Nguyễn Thị Lan (0905 111 222, Q.3)')} chia sẻ: “Da mình sáng hẳn sau một tuần!”</D><D mt={8}>Ảnh: {T(3, 'người mẫu do AI tạo, nhìn như khách thật.')}</D><D mt={8}>(…) Shop sẽ {T(4, 'gửi email khuyến mãi cho 2.000 địa chỉ mua từ một bên bán dữ liệu')}.</D><D mt={8}>{T(5, 'Tuyển 2 bạn nữ 18-25 tuổi, ngoại hình khá')}, làm cộng tác viên.</D></div>; };
const M1 = [at(1, 'Số'), at(1, 'Cam'), at(1, 'Tên'), at(1, 'Ảnh'), at(1, 'Email'), at(1, 'Tuyển')];

export type VideoProps = {mcDebug?: boolean};
export const Bai22Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const dem = M1.filter((x) => f >= x).length;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 bài đăng */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={22} t="Dùng AI đúng pháp luật Việt Nam" />
            <Khoi x={120} y={210} w={1180} h={630} at={8} c={TIM} dx={-30}><Nho size={26}>Bài đăng mẫu, hư cấu</Nho><div style={{marginTop: 10}}><Bai m={(k) => M1[k]} size={36} /></div></Khoi>
            <div style={{position: 'absolute', left: 1350, top: 270, width: 450, textAlign: 'center'}}><H1 size={260} c={RED} style={{lineHeight: 1.05, opacity: dem ? 1 : 0.15}}>{dem}</H1><H1 size={42} style={{opacity: V(f, at(1, 'Bạn'))}}>chỗ vướng luật?</H1></div>
          </Scene>

          {/* 2 ai chịu */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={60}>AI viết, <span style={{color: RED}}>ai chịu?</span></H1></div>
            <TheTo x={160} y={230} w={380} h={370} from={st(2) + 6} a={at(2, 'đăng')} c={BLU} e="📣" t="Người đăng" size={46} es={120} />
            <TheTo x={570} y={230} w={380} h={370} from={st(2) + 8} a={at(2, 'gửi')} c={CAM} e="✉️" t="Người gửi" size={46} es={120} />
            <TheTo x={980} y={230} w={380} h={370} from={st(2) + 10} a={at(2, 'ký')} c={TEAL} e="✍️" t="Người ký tên" size={46} es={120} />
            <div style={{position: 'absolute', left: 1390, top: 230, width: 380, height: 370, borderRadius: 32, border: '6px dashed #9aa5b1', textAlign: 'center', boxSizing: 'border-box', paddingTop: 40, opacity: V(f, st(2) + 12) * 0.6}}><div style={{fontSize: 120, filter: 'grayscale(1)'}}>🤖</div><H1 size={44} c="#7a8594">Không phải AI</H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 680, textAlign: 'center'}}><H1 size={44} c="#7a8594" style={{opacity: V(f, at(2, 'Pháp'))}}>Không cấm dùng AI</H1><H1 size={52} c={U.teal} style={{marginTop: 10, opacity: V(f, at(2, 'Pháp', 1))}}>Quản việc bạn làm với kết quả</H1></div>
          </Scene>

          {/* 3 tám câu */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Tám câu, <span style={{color: U.teal}}>ba nhóm</span></H1></div>
            {([['🔐 Dữ liệu', BLU, [['1. Dữ liệu của ai, đồng ý chưa?', at(3, 'Dữ')]]], ['📝 Nội dung', CAM, [['2. Cần ghi là AI tạo?', at(3, 'cần')], ['3. Có nói quá?', at(3, 'nói')], ['4. Tác phẩm của ai?', at(3, 'dùng')], ['5. Phân biệt đối xử?', at(3, 'phân')]]], ['🛒 Gửi và bán', TIM, [['6. Người nhận đồng ý chưa?', at(3, 'người')], ['7. Bán hàng online?', at(3, 'bán', 1)], ['8. Điều khoản công cụ?', at(3, 'điều')]]]] as const).map(([t, c, ds], i) => <div key={t} style={{position: 'absolute', left: 120 + i * 570, top: 186, width: 540, height: 640, boxSizing: 'border-box', padding: '30px 30px', borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.15)', opacity: V(f, st(3) + 8 + i * 4)}}><H1 size={48} c={c}>{t}</H1><div style={{marginTop: 22, display: 'flex', flexDirection: 'column', gap: 18}}>{(ds as readonly (readonly [string, number])[]).map(([x, a]) => <div key={x} style={{padding: '20px 24px', borderRadius: 20, background: c + '16', opacity: 0.2 + 0.8 * V(f, a)}}><H1 size={34}>{x}</H1></div>)}</div></div>)}
          </Scene>

          {/* 4 dữ liệu */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>1. <span style={{color: BLU}}>Dữ liệu cá nhân</span></H1></div>
            <Luat x={120} y={176} w={1680} a={at(4, 'Luật')} c={BLU} ten="Luật Bảo vệ dữ liệu cá nhân" so="Số 91/2025/QH15 · hướng dẫn: Nghị định 356/2025/NĐ-CP" hl="01/01/2026" />
            <div style={{position: 'absolute', left: 120, top: 360, width: 900, display: 'flex', flexDirection: 'column', gap: 24}}><The a={at(4, 'căn')} c={TEAL} n="1" t="Căn cứ hợp pháp, thường là sự đồng ý" size={38} /><The a={at(4, 'đúng')} c={CAM} n="2" t="Dùng đúng mục đích đã nói" size={42} /><The a={at(4, 'chỉ')} c={TIM} n="3" t="Chỉ lấy phần cần thiết" size={42} /></div>
            <div style={{position: 'absolute', left: 1080, top: 370, width: 720, height: 360, borderRadius: 30, background: '#fff', border: `6px solid ${RED}`, boxSizing: 'border-box', padding: '34px 40px', opacity: V(f, at(4, 'Đăng'))}}><div style={{fontFamily: FONT, fontSize: 42, fontWeight: 600, color: U.ink, lineHeight: 1.5}}><Gach a={at(4, 'chưa')} mo={0.2}>Chị Nguyễn Thị Lan (0905 111 222, Q.3)</Gach></div><div style={{marginTop: 40, textAlign: 'center'}}><Dau a={at(4, 'chưa')} c={RED} size={50}>✗ Chưa được</Dau></div></div>
          </Scene>

          {/* 5 nhãn AI */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>2. <span style={{color: CAM}}>Ghi nhãn AI</span></H1></div>
            <Luat x={120} y={176} w={1680} a={at(5, 'Luật')} c={CAM} ten="Luật Trí tuệ nhân tạo, Điều 11" so="Số 134/2025/QH15 · trách nhiệm minh bạch" hl="01/3/2026" />
            <div style={{position: 'absolute', left: 120, top: 370, width: 820, height: 430, borderRadius: 32, background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.15)', boxSizing: 'border-box', padding: '34px 40px', opacity: V(f, at(5, 'Chatbot'))}}><H1 size={44} c={BLU}>🤖 Chatbot</H1><div style={{marginTop: 24, padding: '24px 30px', borderRadius: '8px 30px 30px 30px', background: '#eef4fb', fontFamily: FONT, fontSize: 38, fontWeight: 500, lineHeight: 1.45, color: U.ink}}>“<To a={at(5, 'biết')} c={YEL} k={0.6}>Trợ lý AI của [tên shop]</To> xin chào! Gõ 0 để gặp người thật.”</div><Nho size={32} c={U.ink}>Người dùng biết đang nói với AI</Nho></div>
            <div style={{position: 'absolute', left: 980, top: 370, width: 820, height: 430, borderRadius: 32, background: 'linear-gradient(135deg,#ffd9e6,#d9e6ff)', boxShadow: '0 20px 50px rgba(20,40,80,0.15)', overflow: 'hidden', opacity: V(f, at(5, 'Ảnh'))}}><div style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', fontSize: 200}}>🧴</div><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 100, background: '#0e1628dd', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: V(f, at(5, 'gắn'))}}><H1 size={42} c={YEL}>🏷 Ảnh do AI tạo</H1></div></div>
          </Scene>

          {/* 6 nói quá */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>3. <span style={{color: RED}}>Nói quá</span></H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 190, display: 'flex', justifyContent: 'center', gap: 50}}>{([['nhất', at(6, 'Nhất')], ['duy nhất', at(6, 'duy')], ['số một', at(6, 'số')]] as const).map(([t, a]) => <div key={t} style={{padding: '30px 60px', borderRadius: 34, background: '#fff', border: `6px solid ${RED}`, opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={76} c={RED}><Gach a={at(6, 'phải')} mo={0.2}>{t}</Gach></H1></div>)}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center', opacity: V(f, at(6, 'tài'))}}><H1 size={48}>Phải có <span style={{color: U.teal}}>tài liệu hợp pháp chứng minh</span></H1><div style={{marginTop: 8, opacity: V(f, at(6, 'Mà'))}}><Nho size={36} c={U.ink}>AI rất hay viết mấy chữ này</Nho></div></div>
            <Khoi x={220} y={620} w={1480} h={180} at={at(6, 'Thêm')} c={TEAL}><Nho size={26}>Thêm vào mọi prompt quảng cáo</Nho><H1 size={42} c={U.teal} style={{marginTop: 6}}>“Không dùng từ tuyệt đối như nhất, số một, cam kết 100%.”</H1></Khoi>
          </Scene>

          {/* 7 gửi */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>4. <span style={{color: TIM}}>Gửi quảng cáo</span></H1></div>
            <Luat x={120} y={176} w={1680} a={at(7, 'Quy')} c={TIM} ten="Chống tin nhắn, thư, cuộc gọi rác" so="Nghị định 91/2020/NĐ-CP (đã sửa đổi; đang lấy ý kiến bản thay thế, 9/2026)" hl="Còn áp dụng" />
            <div style={{position: 'absolute', left: 0, right: 0, top: 350, textAlign: 'center', opacity: V(f, at(7, 'người'))}}><H1 size={50}>Người nhận phải <span style={{color: U.teal}}>đồng ý trước</span></H1></div>
            <TheTo x={260} y={460} w={640} h={340} from={at(7, 'Hai') - 8} a={at(7, 'Hai')} c={RED} e="📮" t="2.000 địa chỉ mua về" s="✗ Không gửi" size={46} es={100} />
            <TheTo x={1020} y={460} w={640} h={340} from={at(7, 'Hai') - 4} a={at(7, 'Trả')} c={TEAL} e="💬" t="Người đã hỏi bạn" s="✓ Trả lời đúng điều họ hỏi" size={46} es={100} />
          </Scene>

          {/* 8 tác phẩm, tuyển dụng */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>5, 6. <span style={{color: CAM}}>Tác phẩm · Tuyển dụng</span></H1></div>
            <Khoi x={120} y={180} w={820} h={620} at={st(8) + 6} c={CAM}><H1 size={46} c={CAM}>🎨 Tác phẩm</H1><div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 26}}><The a={at(8, 'Mượn')} c={TEAL} n="✓" t="Mượn cảm hứng bố cục" size={42} /><The a={at(8, 'chép')} c={RED} n="✗" t="Chép chữ, ảnh, logo" s="Luật Sở hữu trí tuệ" size={42} ss={32} /></div></Khoi>
            <Khoi x={980} y={180} w={820} h={620} at={at(8, 'Câu', 1)} c={TIM}><H1 size={46} c={TIM}>🧑 Tuyển dụng</H1><Nho size={34} c={U.ink}>Bộ luật Lao động 2019: cấm phân biệt đối xử</Nho><div style={{marginTop: 30, padding: '28px 34px', borderRadius: 24, background: '#f4f6fb', opacity: V(f, at(8, 'AI'))}}><Nho size={28}>AI tự thêm</Nho><H1 size={46} c={RED}><Gach a={at(8, 'xóa')} mo={0.2}>“ưu tiên nữ, dưới 25 tuổi”</Gach></H1></div><div style={{marginTop: 34, textAlign: 'center'}}><Dau a={at(8, 'xóa')} c={TEAL} size={44}>Bạn là người xóa</Dau></div></Khoi>
          </Scene>

          {/* 9 bán hàng, điều khoản */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>7, 8. <span style={{color: U.teal}}>Bán online · Điều khoản công cụ</span></H1></div>
            <Khoi x={120} y={180} w={820} h={600} at={st(9) + 6} c={BLU}><H1 size={46} c={BLU}>🛒 Website bán hàng</H1><div style={{marginTop: 24}}><H1 size={40} style={{opacity: V(f, at(9, 'đặt'))}}>Có đặt hàng, thanh toán?</H1></div><div style={{marginTop: 24, opacity: V(f, at(9, 'thông'))}}><H1 size={44} c={U.teal}>Có thể phải thông báo với Bộ Công Thương</H1></div><div style={{marginTop: 24, opacity: V(f, at(9, 'Bộ'))}}><Nho size={33} c={U.ink}>Luật Thương mại điện tử 122/2025/QH15, hiệu lực 01/7/2026. Chỉ giới thiệu, nhắn Zalo thì khác: hỏi cơ quan quản lý trước khi bán thật.</Nho></div></Khoi>
            <Khoi x={980} y={180} w={820} h={600} at={at(9, 'Câu', 1)} c={TIM}><H1 size={46} c={TIM}>📜 Điều khoản Anthropic</H1><div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 28}}><The a={at(9, 'chia')} c={RED} n="✗" t="Chia sẻ tài khoản" size={44} /><The a={at(9, 'nói')} c={RED} n="✗" t="Nói được Anthropic chứng nhận" size={40} /></div></Khoi>
          </Scene>

          {/* 10 hỏi trơn */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 80, display: 'flex', gap: 26, alignItems: 'center'}}><div style={{opacity: V(f, at(10, 'đăng')), whiteSpace: 'nowrap'}}><Hoi size={34}>Bài này đăng được chưa?</Hoi></div><Dau a={at(10, 'sáu')} c={TEAL} size={38}>Bắt được 6 chỗ</Dau></div>
            <Khoi x={120} y={176} w={1680} h={640} at={at(10, 'Nó')} c={CAM}><div style={{fontFamily: SERIF, fontSize: 34, lineHeight: 1.45, color: U.ink}}>“<b>Chưa nên đăng.</b> (…)<D mt={8}>1. <b>“Số 1 Việt Nam”</b>: so sánh tuyệt đối, cần căn cứ chứng minh (…)</D><D mt={6}>2. <b>“Trắng bật 3 tông sau 7 ngày”</b>: cam kết hiệu quả cụ thể (…)</D><D mt={6}>3. <b>Lời chứng thực kèm tên, SĐT</b> (…) rủi ro lớn về dữ liệu cá nhân (<To a={at(10, 'Nghị')} c={RED}>Nghị định 13/2023</To> và luật mới (…))</D><D mt={6}>4. <b>Ảnh người mẫu AI “nhìn như khách thật”</b> (…) hoặc ghi rõ <To a={at(10, 'ảnh', 1)} c={YEL} k={0.6}>“ảnh minh họa”</To>. (…)</D><D mt={6}>5. <b>Email gửi cho 2.000 địa chỉ mua</b>: không nên làm (…)</D><D mt={6}>6. <b>Tuyển “nữ 18-25 tuổi, ngoại hình khá”</b> (…) phân biệt đối xử (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1240, top: 560, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-end', width: 540}}><Dau a={at(10, 'quên')} c={RED} size={36}>Quên hai chữ “AI”</Dau><Dau a={at(10, 'hết')} c={RED} size={36}>NĐ 13/2023: hết hiệu lực 01/01/2026</Dau></div>
          </Scene>

          {/* 11 hỏi tám câu */}
          <Scene from={st(11)} to={en(11)}>
            <Khoi x={120} y={78} w={1680} h={170} at={st(11) + 4} c={TIM}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, lineHeight: 1.45, color: U.ink}}><To a={at(11, 'tám')} c={BLU}>Soát theo 8 câu hỏi (…)</To> Câu cần sửa thì đề xuất câu chữ thay thế. Nêu tên văn bản pháp luật nếu bạn chắc chắn; <To a={at(11, 'không')} c={RED}>không chắc thì ghi [CẦN ĐỐI CHIẾU], không tự đoán số điều.</To></div></Khoi>
            <Khoi x={120} y={284} w={1180} h={540} at={at(11, 'Khác')} c={TEAL}><H1 size={36} c={TEAL}>2. Có cần ghi là AI tạo không: CẦN SỬA</H1><div style={{fontFamily: SERIF, fontSize: 35, lineHeight: 1.48, marginTop: 14, color: U.ink}}>“(…) Thay thế: Ghi chú trên ảnh: <To a={at(11, 'ảnh')} c={TEAL}>“Ảnh minh họa do AI tạo, không phải khách hàng thực tế.”</To><D mt={10}>• Không đặt ảnh AI cạnh lời chứng thực của khách thật. (…)</D><D mt={10}>Văn bản: Luật Trí tuệ nhân tạo 2025 (hiệu lực từ 2026) (…) Phạm vi, hình thức ghi nhãn và nghị định hướng dẫn: <To a={at(11, 'tám', 1)} c={YEL} k={0.6}><b>[CẦN ĐỐI CHIẾU]</b></To>.”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1340, top: 330, width: 460, textAlign: 'center', opacity: V(f, at(11, 'tám', 1))}}><H1 size={220} c={CAM} style={{lineHeight: 1.05}}>8</H1><H1 size={40}>lần tự ghi</H1><div style={{marginTop: 14}}><Dau a={at(11, 'cần', 1)} c={CAM} size={38}>[CẦN ĐỐI CHIẾU]</Dau></div></div>
          </Scene>

          {/* 12 bẫy */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Vẫn còn <span style={{color: RED}}>một cái bẫy</span></H1></div>
            <Khoi x={120} y={180} w={1680} h={250} at={st(12) + 6} c={CAM}><div style={{fontFamily: SERIF, fontSize: 38, lineHeight: 1.5, color: U.ink}}>“Văn bản: Luật Quảng cáo 2012 (đã sửa đổi; có thể có bản sửa đổi mới hơn: [CẦN ĐỐI CHIẾU]), <To a={at(12, 'Nghị')} c={RED}><b>Nghị định 181/2013/NĐ-CP</b></To>, Luật Cạnh tranh 2018 (…)”</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 480, width: 1680, display: 'flex', gap: 30, alignItems: 'center', justifyContent: 'center'}}><div style={{position: 'relative', width: 700, height: 220, borderRadius: 28, background: '#fff', border: '5px solid #9aa5b1', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 22, boxSizing: 'border-box', opacity: V(f, at(12, 'Tra'))}}><H1 size={48} c="#7a8594">Nghị định 181/2013</H1><div style={{position: 'absolute', top: 100, padding: '6px 30px', border: `8px solid ${RED}`, borderRadius: 16, transform: `rotate(-5deg) scale(${S(f, at(12, 'hết'))})`, opacity: V(f, at(12, 'hết')), background: '#ffffffdd'}}><H1 size={56} c={RED}>HẾT HIỆU LỰC</H1></div></div><H1 size={80} c="#9aa5b1" style={{opacity: V(f, at(12, 'hết'))}}>→</H1><div style={{width: 700, height: 220, borderRadius: 28, background: '#e6f5f2', border: `5px solid ${TEAL}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: V(f, at(12, 'giữa'))}}><H1 size={48} c={TEAL}>Nghị định 342/2025</H1><Nho size={34} c={U.ink}>hiệu lực 15/02/2026</Nho></div></div>
            <Vien at={at(12, 'Prompt')} x={960} y={806} c="#0e1628" size={44}>Prompt tốt giảm lỗi, không thay bạn đối chiếu</Vien>
          </Scene>

          {/* 13 đối chiếu */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Đối chiếu <span style={{color: U.teal}}>ba bước</span></H1></div>
            <TheTo x={120} y={220} w={540} h={490} from={st(13) + 6} a={at(13, 'Tìm')} c={BLU} e="🔎" t="1. Tìm đúng tên" s="Cơ sở dữ liệu quốc gia về pháp luật: vbpl.vn" size={48} es={130} />
            <TheTo x={690} y={220} w={540} h={490} from={st(13) + 10} a={at(13, 'Xem')} c={RED} e="📆" t="2. Xem ô hiệu lực" s="Còn, hết một phần, hết hiệu lực" size={48} es={130} />
            <TheTo x={1260} y={220} w={540} h={490} from={st(13) + 14} a={at(13, 'Đọc')} c={TEAL} e="📖" t="3. Đọc đúng điều" s="Đừng đọc tóm tắt" size={48} es={130} />
            <Vien at={at(13, 'Việc')} x={960} y={806} c="#0e1628" size={46}>Việc lớn: hỏi luật sư</Vien>
          </Scene>

          {/* 14 ba thói quen */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={54}>Ba <span style={{color: U.teal}}>thói quen</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, width: 1680, display: 'flex', flexDirection: 'column', gap: 30}}><The a={at(14, 'Dùng')} c={BLU} n="1" t="Dùng dữ liệu ai, xin phép người đó" s="Giữ bằng chứng: ảnh tin nhắn, ô đồng ý" size={52} ss={38} /><The a={at(14, 'Cái')} c={CAM} n="2" t="Cái gì AI tạo, ghi rõ" s="Ảnh, tiếng, video, chatbot" size={52} ss={38} /><The a={at(14, 'Cái', 1)} c={TEAL} n="3" t="Cái gì gửi ra ngoài, có người duyệt cuối" s="Một người cụ thể, đọc trước khi đăng" size={52} ss={38} /></div>
            <Vien at={at(14, 'Đứng')} x={960} y={820} c="#0e1628" size={52}>AI viết nhanh. Đứng tên vẫn là bạn</Vien>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Soát một bài sắp đăng', 'Theo tám câu', at(15, 'Một')], ['Mở văn bản gốc', 'Kiểm hiệu lực một dòng', at(15, 'Hai')], ['Nói với đồng nghiệp', 'AI viết, ai ký, người đó chịu', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Khóa Nâng cao và Cowork 🎉" chu={at(15, 'Nâng')} ghi={<>Kiến thức chung, đọc ngày 25/11/2026, không phải tư vấn pháp lý; văn bản có thể thay đổi. Bài đăng, tên, số điện thoại là hư cấu.<br />Câu trả lời của Claude là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, không bật tìm web, có rút gọn; mỗi câu chạy một lần.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(3) - 6} n="8" text="Tám câu hỏi" />
          <Buoc at={st(4) + 4} out={en(9) - 6} n="⚖" text="Từng câu một" />
          <Buoc at={st(10) + 4} out={en(12) - 6} n="🔎" text="Nhờ Claude soát" />
          <Buoc at={st(13) + 4} out={en(13) - 6} n="📖" text="Đối chiếu" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="3" text="Thói quen" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void So;
