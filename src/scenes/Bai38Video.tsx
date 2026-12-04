// Nâng cao bài 16 "Claude Design: design system, chỉnh sửa": 25/11/8 màu so với 4 màu, sửa đúng một dòng, đánh giá bịa. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {BLU, CAM, Dau, Gach, Hang, Ket, RED, TEAL, The, TheTo, TIM, TieuDe} from './Kho';
import {Dt} from './Bai37Video';
import voJ from '../vo38.json';
import tlJ from '../timeline38.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Ba tiệm?', 1, 2], ['Design system', 3, 5], ['Chỉnh sửa', 6, 9], ['Không bịa', 10, 12], ['Xuất, đo', 13, 13], ['Tự làm', 14, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};
const MAU = ['#2F5D50', '#E8A33D', '#FBF7EF', '#22302B'];

const A: React.FC<{src: string; x: number; y: number; w: number; h: number; a: number; c?: string}> = ({src, x, y, w, h, a, c}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, overflow: 'hidden', boxShadow: c ? `0 0 0 7px ${c}, 0 24px 60px rgba(20,40,80,0.2)` : '0 24px 60px rgba(20,40,80,0.22)', opacity: V(f, a), transform: `scale(${0.9 + 0.1 * S(f, a)})`}}><Img src={staticFile(src)} style={{width: w, height: h}} /></div>; };
const Ba: React.FC<{k: 'k' | 'c'; as: readonly number[]; y: number}> = ({k, as, y}) => <><A src={`bai38/${k}1.jpg`} x={150} y={y} w={448} h={560} a={as[0]} /><A src={`bai38/${k}2.jpg`} x={648} y={y + 100} w={640} h={360} a={as[1]} /><A src={`bai38/${k}3.jpg`} x={1338} y={y} w={448} h={560} a={as[2]} /></>;

export type VideoProps = {mcDebug?: boolean};
export const Bai38Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 ba món */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={16} khoa="Kỹ năng dùng Claude: nâng cao" t="Claude Design: design system, chỉnh sửa" />
            <Ba k="k" y={196} as={[at(1, 'poster'), at(1, 'slide'), at(1, 'thư')]} />
            {([['25 màu', 374, at(1, 'hai')], ['11 màu', 968, at(1, 'mười')], ['8 màu', 1562, at(1, 'tám')]] as const).map(([t, x, a]) => <div key={t} style={{position: 'absolute', left: x - 200, top: 780, width: 400, textAlign: 'center', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={60} c={RED}>{t}</H1></div>)}
            <Vien at={at(1, 'khác')} x={968} y={725} c="#0e1628" size={40}>Như ba tiệm khác nhau</Vien>
          </Scene>

          {/* 2 cùng nhà */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 84, display: 'flex', justifyContent: 'center', gap: 22, alignItems: 'center', opacity: V(f, at(2, 'bốn'))}}>{MAU.map((m) => <div key={m} style={{width: 90, height: 90, borderRadius: 45, background: m, boxShadow: '0 0 0 3px #d5dbe4'}} />)}</div>
            <Ba k="c" y={206} as={[st(2) + 10, st(2) + 18, st(2) + 26]} />
            {([374, 968, 1562] as const).map((x) => <div key={x} style={{position: 'absolute', left: x - 200, top: 780, width: 400, textAlign: 'center', opacity: V(f, at(2, 'đúng'))}}><H1 size={60} c={TEAL}>4 màu</H1></div>)}
          </Scene>

          {/* 3 design system */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={70}>Design <span style={{color: TEAL}}>system</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 280, display: 'flex', gap: 30}}>{([['🎨', 'Màu', RED, at(3, 'màu')], ['🔤', 'Chữ', BLU, at(3, 'chữ')], ['🏷️', 'Logo', CAM, at(3, 'logo')], ['🔘', 'Nút', TEAL, at(3, 'nút')]] as const).map(([e, t, c, a]) => <div key={t} style={{width: 397, height: 320, borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 50, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 120, lineHeight: 1.1}}>{e}</div><H1 size={56} c={c}>{t}</H1></div>)}</div>
            <Vien at={at(3, 'Viết')} x={960} y={740} c="#0e1628" size={50}>Viết một lần, món nào cũng theo</Vien>
          </Scene>

          {/* 4 hai cách */}
          <Scene from={st(4)} to={en(4)}>
            <TheTo x={120} y={160} w={810} h={500} from={st(4) + 4} a={at(4, 'Pro')} c={TIM} e="💾" t="Gói Pro trở lên: lưu" s="Settings → Capabilities → Design systems (thử nghiệm)" size={56} es={150} />
            <TheTo x={990} y={160} w={810} h={500} from={st(4) + 8} a={at(4, 'Free')} c={TEAL} e="📋" t="Gói Free: dán" s="Vào đầu mỗi yêu cầu" size={56} es={150} />
          </Scene>

          {/* 5 đo được */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={52}>Viết sao cho <span style={{color: U.teal}}>đo được</span></H1></div>
            <Khoi x={120} y={176} w={1680} h={440} at={st(5) + 4} c={TEAL}><div style={{...T, fontSize: 40}}>Dùng design system “Hạt Lành”: <To a={at(5, 'mã')} c={RED}>màu chính #2F5D50, nhấn #E8A33D, nền #FBF7EF, chữ #22302B</To>; <To a={at(5, 'cấm')} c={CAM}>không dùng màu khác ngoài bốn màu này</To>; <To a={at(5, 'phông')} c={BLU}>phông Be Vietnam Pro</To>; <To a={at(5, 'nút')} c={TIM}>nút bo tròn 999px nền nhấn chữ #22302B</To>; tiêu đề viết thường, đậm; <To a={at(5, 'điều')} c={TEAL}>không hiệu ứng chuyển màu, không biểu tượng cảm xúc</To>.</div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', gap: 60}}><H1 size={60} c={RED} style={{opacity: V(f, at(5, 'Ấm'))}}><Gach a={at(5, 'không', 1)}>“ấm áp”</Gach></H1><H1 size={60} c={RED} style={{opacity: V(f, at(5, 'hiện'))}}><Gach a={at(5, 'không', 1) + 6}>“hiện đại”</Gach></H1></div>
          </Scene>

          {/* 6 poster lỗi */}
          <Scene from={st(6)} to={en(6)}>
            <A src="bai38/c1.jpg" x={200} y={84} w={592} h={740} a={st(6) + 4} />
            <div style={{position: 'absolute', left: 230, top: 84 + 412, width: 340, height: 70, borderRadius: 20, border: `8px solid ${RED}`, boxSizing: 'border-box', opacity: V(f, at(6, 'mua'))}} />
            <div style={{position: 'absolute', left: 900, top: 190, width: 900, display: 'flex', flexDirection: 'column', gap: 30}}><The a={at(6, 'Đúng')} c={TEAL} n="✓" t="Đúng bốn màu" size={56} /><The a={at(6, 'mua')} c={RED} n="✗" t="“mua 5” bị cắt mất nửa" size={56} /></div>
            <Vien at={at(6, 'Luôn')} x={1350} y={640} c="#0e1628" size={54}>👀 Luôn mở lên xem</Vien>
          </Scene>

          {/* 7 mơ hồ */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 74, width: 1120}}><Hoi size={38}>Poster trông chưa ổn, sửa lại giúp tôi.</Hoi></div>
            <A src="bai38/mo.jpg" x={1280} y={84} w={560} h={700} a={at(7, 'Nó')} c={CAM} />
            <div style={{position: 'absolute', left: 120, top: 200, width: 1080, display: 'flex', flexDirection: 'column', gap: 26}}><The a={at(7, 'đoán')} c={TEAL} n="✓" t="Đoán trúng lỗi" size={52} /><The a={at(7, 'sáu')} c={CAM} n="6" t="Nhưng sửa 6 dòng" size={52} /><The a={at(7, 'chữ')} c={CAM} t="Chữ 180 → 140px" size={46} /><The a={at(7, 'tiêu')} c={CAM} t="Tiêu đề dời lên" size={46} /><The a={at(7, 'vòng')} c={CAM} t="Vòng tròn đổi chỗ" size={46} /></div>
          </Scene>

          {/* 8 rõ */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 74, width: 1120}}><Hoi size={36}>Chữ “mua 5” bị cắt mất nửa trên ở mép khối xanh. <To a={at(8, 'chỉ')} c={TEAL}>Chỉ sửa chỗ này, giữ nguyên mọi phần khác.</To></Hoi></div>
            <A src="bai38/ro.jpg" x={1280} y={84} w={560} h={700} a={at(8, 'Nó')} c={TEAL} />
            <div style={{position: 'absolute', left: 120, top: 270, width: 1080}}><The a={at(8, 'một')} c={TEAL} n="1" t="Sửa đúng một dòng" s="top: 780px → 650px" size={56} ss={38} /></div>
            <Khoi x={120} y={490} w={1080} h={260} at={at(8, 'tự')} c={CAM} dx={-30}><div style={{...T, fontSize: 40}}>“Con số này <To a={at(8, 'sát')} c={CAM}>hơi sát</To>, nên bạn <To a={at(8, 'mở')} c={TEAL}>hãy mở thử</To>. (…)”</div></Khoi>
          </Scene>

          {/* 9 ba cách */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={54}>Ba <span style={{color: U.teal}}>cách chỉnh</span></H1></div>
            <Hang x={120} y={196} w={1680} h={170} from={st(9) + 4} a={at(9, 'Thay')} c={BLU} n="1" t="Thay đổi lớn" tw={440} size={44}>Nhắn trong trò chuyện</Hang>
            <Hang x={120} y={392} w={1680} h={170} from={st(9) + 8} a={at(9, 'Một')} c={CAM} n="2" t="Một chỗ" tw={440} size={44}>Bình luận trên thiết kế, gom gửi một lượt</Hang>
            <Hang x={120} y={588} w={1680} h={170} from={st(9) + 12} a={at(9, 'Việc')} c={TEAL} n="3" t="Việc nhỏ" tw={440} size={44}>Kéo, sửa chữ trực tiếp</Hang>
          </Scene>

          {/* 10 bịa */}
          <Scene from={st(10)} to={en(10)}>
            <Dt src="bai38/dg.jpg" x={1260} y={96} w={430} h={730} a={st(10) + 4} cuon={[[st(10), 1960]]} vien={RED} />
            <div style={{position: 'absolute', left: 120, top: 170, width: 1060, display: 'flex', flexDirection: 'column', gap: 28}}><The a={at(10, 'ba')} c={RED} n="3" t="Đánh giá có tên người" s="Minh Anh, Thu Hà, Quốc Bảo" size={52} ss={38} /><The a={at(10, 'hơn')} c={RED} n="!" t="“Hơn 2.000 chai được giao mỗi tháng”" size={46} /></div>
            <Vien at={at(10, 'Không')} x={650} y={640} c="#0e1628" size={48}>Không ai cho nó con số đó</Vien>
          </Scene>

          {/* 11 khung trống */}
          <Scene from={st(11)} to={en(11)}>
            <Dt src="bai38/that.jpg" x={1260} y={96} w={430} h={730} a={st(11) + 4} cuon={[[st(11), 1480]]} vien={TEAL} />
            <div style={{position: 'absolute', left: 120, top: 130, width: 1060}}><Hoi size={38}>(…) <To a={at(11, 'chỉ')} c={TEAL}>Chỉ dùng đánh giá thật tôi cung cấp</To>; <To a={at(11, 'chưa')} c={CAM}>chưa có thì để khung trống</To> ghi [CẦN ĐÁNH GIÁ THẬT]. Không bịa số liệu, chứng nhận.</Hoi></div>
            <div style={{position: 'absolute', left: 120, top: 430, width: 1060, display: 'flex', flexDirection: 'column', gap: 28}}><The a={at(11, 'ba')} c={TEAL} n="3" t="[CẦN ĐÁNH GIÁ THẬT]" size={52} /><The a={at(11, 'Con')} c={TEAL} n="0" t="Con số bịa" size={52} /></div>
          </Scene>

          {/* 12 ba nhắc */}
          <Scene from={st(12)} to={en(12)}>
            <TheTo x={120} y={180} w={540} h={440} from={st(12) + 4} a={at(12, 'Đánh')} c={RED} e="⚖️" t="Đánh giá bịa" s="Có thể vi phạm quy định quảng cáo" size={50} es={140} />
            <TheTo x={690} y={180} w={540} h={440} from={st(12) + 8} a={at(12, 'Ảnh')} c={CAM} e="🤖" t="Ảnh do AI tạo" s="Ghi chú rõ" size={50} es={140} />
            <TheTo x={1260} y={180} w={540} h={440} from={st(12) + 12} a={at(12, 'Ô')} c={TEAL} e="☐" t="Ô nhận tin" s="Không tích sẵn" size={50} es={140} />
          </Scene>

          {/* 13 xuất */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', justifyContent: 'center', gap: 24}}><Dau a={at(13, 'PDF')} c={RED} size={46}>PDF</Dau><Dau a={at(13, 'PowerPoint')} c={CAM} size={46}>PowerPoint</Dau><Dau a={at(13, 'HTML')} c={BLU} size={46}>HTML</Dau><Dau a={at(13, 'Claude')} c={TIM} size={46}>Claude Code</Dau></div>
            <div style={{position: 'absolute', left: 120, top: 270, display: 'flex', gap: 60}}>{([['⏱️', 'Giờ cách cũ', 'Ghi trước', CAM, at(13, 'Ghi')], ['⏱️', 'Giờ với Claude', 'Kể cả lúc kiểm', TEAL, at(13, 'Ghi') + 14]] as const).map(([e, t, s, c, a]) => <div key={t} style={{width: 810, height: 340, borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 44, boxSizing: 'border-box', opacity: V(f, a)}}><div style={{fontSize: 110, lineHeight: 1.1}}>{e}</div><H1 size={54} c={c}>{t}</H1><Nho size={38} c={U.ink}>{s}</Nho></div>)}</div>
            <Vien at={at(13, 'Không', 1)} x={960} y={730} c="#0e1628" size={46}>Không có số trước, không có số tiết kiệm</Vien>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Viết đoạn nhận diện', 'Bốn màu', at(14, 'Một')], ['Làm hai món', 'Cùng một nhà', at(14, 'Hai')], ['Tìm một lỗi', 'Sửa đúng một chỗ', at(14, 'Ba')]]} hen={at(14, 'Hẹn')} tiep="Bài 17: một bài viết, nhiều kênh" chu={at(14, 'nhiều')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, mỗi yêu cầu một lần: dựng bằng Claude Code (không phải Claude Design), chụp bằng trình duyệt; số màu đếm mã màu hex trong file.<br />Tiệm Hạt Lành, số liệu, tên khách là giả.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(5) - 6} n="1" text="Design system" />
          <Buoc at={st(9) + 4} out={en(9) - 6} n="2" text="Chỉnh sửa" />
          <Buoc at={st(12) + 4} out={en(12) - 6} n="3" text="Không bịa" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
