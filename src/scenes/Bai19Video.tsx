// Video bài 19 "Tờ tra cứu để cạnh màn hình": mười mục, ba câu dặn, phím tắt, lộ trình sáu tuần.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Khoi, S, So, V} from './Khung';
import {BLU, CAM, Dau, Hang, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo19.json';
import tlJ from '../timeline19.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);

const MUC = [['Công thức C-T-R', '🧩'], ['Dùng gì cho việc gì', '🧰'], ['Soát ba chặng', '⚖️'], ['Năm quy tắc', '📏'], ['Câu dặn hay dùng', '💬'], ['Phím tắt', '⌨️'], ['Hệ sinh thái', '🚪'], ['Cây chọn tính năng', '🌳'], ['Bản đồ khóa học', '🗺️'], ['Lộ trình 6 tuần', '📅']];
const CHAP = [['Đang vội?', 1, 1], ['C-T-R', 2, 2], ['Dùng gì', 3, 3], ['Ba chặng', 4, 4], ['Quy tắc', 5, 5], ['Câu dặn', 6, 6], ['Phím tắt', 7, 7], ['Tính năng', 8, 8], ['Lộ trình', 9, 9], ['Tự làm', 10, 10]] as const;
// Thẻ lật: mặt trước tình huống, mặt sau đáp án.
const Lat: React.FC<{x: number; y: number; a: number; b: number; c: string; e: string; t: string; d: string}> = ({x, y, a, b, c, e, t, d}) => {
  const f = useCurrentFrame(); const r = V(f, b, 16) * 180; const sau = r > 90;
  return <div style={{position: 'absolute', left: x, top: y, width: 820, height: 300, opacity: V(f, a), transform: `perspective(1600px) rotateY(${r}deg) scale(${S(f, a)})`}}><div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 34, background: sau ? c : '#fff', border: `6px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34, padding: '0 30px', transform: sau ? 'rotateY(180deg)' : undefined}}><div style={{fontSize: 110}}>{e}</div><H1 size={46} c={sau ? '#fff' : U.ink}>{sau ? d : t}</H1></div></div>;
};
const Phim: React.FC<{a: number; children: React.ReactNode; w?: number}> = ({a, children, w = 130}) => { const f = useCurrentFrame(); const nhan = f >= a && f < a + 14; return <div style={{minWidth: w, height: 120, padding: '0 30px', boxSizing: 'border-box', borderRadius: 22, background: nhan ? YEL : '#fff', borderBottom: `${nhan ? 4 : 14}px solid #c9d1da`, boxShadow: '0 12px 30px rgba(20,40,80,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${nhan ? 10 : 0}px)`, opacity: 0.35 + 0.65 * V(f, a)}}><H1 size={50}>{children}</H1></div>; };

export type VideoProps = {mcDebug?: boolean};
export const Bai19Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={19} t="Tờ tra cứu để cạnh màn hình" />
            <div style={{position: 'absolute', left: 120, top: 250, width: 500, textAlign: 'center', opacity: V(f, 10)}}><div style={{fontSize: 200, transform: `rotate(${6 * Math.sin(f / 5)}deg)`}}>⏰</div><H1 size={54} c={RED} style={{opacity: V(f, at(1, 'quên'))}}>Quên công thức!</H1><H1 size={36} c="#7a8594" style={{marginTop: 20, opacity: V(f, at(1, 'Đừng'))}}>Đừng lục lại từng bài</H1></div>
            <div style={{position: 'absolute', left: 700, top: 220, width: 1100, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>{MUC.map(([t, e], i) => { const a = at(1, 'Mở') + i * 4; return <div key={t} style={{height: 106, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', borderRadius: 24, background: '#fff', boxShadow: '0 12px 30px rgba(20,40,80,0.13)', opacity: 0.12 + 0.88 * V(f, a), transform: `scale(${0.94 + 0.06 * S(f, a)})`}}><So n={i + 1} c={[BLU, TEAL, CAM, RED, TIM][i % 5]} s={52} /><div style={{fontSize: 48}}>{e}</div><H1 size={36} style={{whiteSpace: 'nowrap'}}>{t}</H1></div>; })}</div>
            <Vien at={at(1, 'hai')} x={1250} y={866} c={U.teal} size={38}>Để cạnh màn hình 2 tuần đầu</Vien>
          </Scene>

          {/* 2 C-T-R */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Mục 1: <span style={{color: U.teal}}>công thức C-T-R</span></H1></div>
            {([['C', 'Context', 'Bối cảnh', 'Tôi là ai, ai đọc', '“Tôi là quản lý cửa hàng, gửi cho khách quen”', BLU, at(2, 'Bối')], ['T', 'Task', 'Nhiệm vụ', 'Làm đúng việc gì', '“Soạn tin nhắn thông báo giảm giá”', CAM, at(2, 'Nhiệm')], ['R', 'Rules', 'Quy tắc', 'Dài bao nhiêu, giọng nào, cấm gì', '“Dưới 60 chữ, xưng shop, không dùng từ ‘tốt nhất’”', TEAL, at(2, 'Quy')]] as const).map(([k, en1, t, s, v, c, a], i) => <div key={k} style={{position: 'absolute', left: 120 + i * 570, top: 190, width: 540, height: 560, boxSizing: 'border-box', padding: '30px 34px', borderRadius: 34, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.15)', textAlign: 'center', opacity: 0.2 + 0.8 * V(f, a), transform: `scale(${1 + 0.03 * (V(f, a) - V(f, a + 12))})`}}><H1 size={150} c={c} style={{lineHeight: 1.1}}>{k}</H1><H1 size={44}>{t} <span style={{color: '#9aa5b1', fontSize: 30}}>{en1}</span></H1><Nho size={34} c={U.ink}>{s}</Nho><div style={{marginTop: 26, padding: '18px 20px', borderRadius: 20, background: c + '16', fontFamily: FONT, fontSize: 30, fontWeight: 500, lineHeight: 1.4, color: U.ink}}>{v}</div></div>)}
            <Vien at={at(2, 'Quên')} x={960} y={826} c="#0e1628" size={46}>Quên hết, nhớ ba chữ này</Vien>
          </Scene>

          {/* 3 dùng gì */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Mục 2: <span style={{color: U.teal}}>dùng gì cho việc gì</span></H1></div>
            <Lat x={120} y={180} a={at(3, 'Cần')} b={at(3, 'tìm')} c={BLU} e="📰" t="Cần tin mới hôm nay" d="Tìm web, ghi nguồn" />
            <Lat x={980} y={180} a={at(3, 'Mười')} b={at(3, 'Mức')} c={TIM} e="🧩" t="10 ràng buộc chồng nhau" d="Mức nỗ lực cao" />
            <Lat x={120} y={510} a={at(3, 'Ngày')} b={at(3, 'Instructions')} c={CAM} e="🔁" t="Ngày nào cũng phải dặn lại" d="Instructions" />
            <Lat x={980} y={510} a={at(3, 'File')} b={at(3, 'Đính')} c={TEAL} e="📊" t="File Excel 2.000 dòng" d="Đính kèm, trò chuyện thường" />
          </Scene>

          {/* 4 ba chặng */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={54}>Mục 3: ba chặng, <span style={{color: RED}}>trước khi gửi</span></H1></div>
            <TheTo x={120} y={220} w={540} h={520} from={st(4) + 6} a={at(4, 'Cân')} c={BLU} e="⚖️" t="Cân việc" s={<>Sai thì hại tới đâu?<br />Tôi kiểm được không?</>} size={54} es={140} />
            <TheTo x={690} y={220} w={540} h={520} from={st(4) + 10} a={at(4, 'Làm')} c={CAM} e="🔄" t="Làm vòng" s="Mỗi lần một chỗ cụ thể" size={54} es={140} />
            <TheTo x={1260} y={220} w={540} h={520} from={st(4) + 14} a={at(4, 'Đứng')} c={TEAL} e="✍️" t="Đứng tên" s={<>Số khớp bản gốc chưa?<br />Hỏi vặn, trả lời được không?</>} size={54} es={140} />
          </Scene>

          {/* 5 năm quy tắc */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Mục 4: <span style={{color: RED}}>năm quy tắc</span></H1></div>
            {([['Dữ liệu đỏ', 'Không đưa lên tài khoản cá nhân', RED, at(5, 'Dữ')], ['Đổi chủ đề', 'Mở cuộc mới', BLU, at(5, 'Đổi')], ['Phản hồi', 'Vị trí + vấn đề + cách muốn sửa', CAM, at(5, 'Sửa')], ['Con số', 'Kiểm chứng trước khi quyết định', TIM, at(5, 'Kiểm')], ['Ký tên', 'AI viết nháp, bạn chịu trách nhiệm', TEAL, at(5, 'AI')]] as const).map(([t, x, c, a], i) => <Hang key={t} x={120} y={178 + i * 142} w={1680} h={126} from={st(5) + 6 + i * 4} a={a} c={c} n={i + 1} t={t} tw={330} size={40}>{x}</Hang>)}
          </Scene>

          {/* 6 ba câu dặn */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Mục 5: <span style={{color: U.teal}}>ba câu dặn chép trước</span></H1></div>
            {([['🙋', 'Trước khi làm, hãy hỏi tôi tối đa 3 câu để làm rõ yêu cầu.', BLU, at(6, 'Trước', 1)], ['🏷️', 'Nếu không chắc chắn, ghi [CHƯA XÁC MINH], không ước đoán.', RED, at(6, 'Không')], ['✂️', 'Chỉ sửa phần 2, giữ nguyên phần còn lại.', TEAL, at(6, 'Chỉ')]] as const).map(([e, t, c, a], i) => <div key={t} style={{position: 'absolute', left: 160, top: 200 + i * 206, width: 1600, height: 176, boxSizing: 'border-box', padding: '0 50px', borderRadius: 88, background: '#fff', border: `6px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.14)', display: 'flex', alignItems: 'center', gap: 36, opacity: 0.2 + 0.8 * V(f, a), transform: `scale(${1 + 0.03 * (V(f, a) - V(f, a + 12))})`}}><div style={{fontSize: 84}}>{e}</div><H1 size={42} c={c}>“{t}”</H1></div>)}
          </Scene>

          {/* 7 phím tắt */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Mục 6: <span style={{color: U.teal}}>phím tắt</span></H1></div>
            {([[[['Ctrl', at(7, 'Control')], ['Shift', at(7, 'Shift')], ['O', at(7, 'O')]], 'Cuộc mới', TEAL, at(7, 'cuộc')], [[['Ctrl', at(7, 'Control', 1)], ['Shift', at(7, 'Shift', 1)], ['K', at(7, 'K')]], 'Tìm cuộc cũ', BLU, at(7, 'tìm')], [[['Ctrl', at(7, 'Control', 2)], ['U', at(7, 'U')]], 'Tải file lên', CAM, at(7, 'tải')]] as const).map(([ph, t, c, a], i) => <div key={t} style={{position: 'absolute', left: 160, top: 190 + i * 200, width: 1600, display: 'flex', alignItems: 'center', gap: 26}}><div style={{width: 800, display: 'flex', gap: 24, justifyContent: 'flex-end'}}>{ph.map(([k, b]) => <Phim key={k} a={b} w={k.length > 1 ? 200 : 130}>{k}</Phim>)}</div><H1 size={60} c={c}>→</H1><H1 size={58} c={c} style={{opacity: V(f, a)}}>{t}</H1></div>)}
            <Vien at={at(7, 'Phím', 1)} x={960} y={826} c="#0e1628" size={42}>Không chạy thì bấm nút · Mac: Cmd thay cho Ctrl</Vien>
          </Scene>

          {/* 8 bốn cửa */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Mục 7, 8: <span style={{color: U.teal}}>bốn cửa, cây chọn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, width: 1680, display: 'flex', gap: 26}}>{([['🌐', 'Web', BLU, at(8, 'web')], ['💻', 'Máy tính', TEAL, at(8, 'máy')], ['📱', 'Điện thoại', CAM, at(8, 'điện')], ['⌨️', 'Code', TIM, at(8, 'Code')]] as const).map(([e, t, c, a]) => <div key={t} style={{flex: 1, height: 210, borderRadius: 30, background: '#fff', border: `5px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: 0.2 + 0.8 * V(f, a)}}><div style={{fontSize: 90}}>{e}</div><H1 size={44} c={c}>{t}</H1></div>)}</div>
            <div style={{position: 'absolute', left: 120, top: 440, width: 1680, display: 'flex', flexDirection: 'column', gap: 20}}>{([['Việc lặp lại có tài liệu', 'Project', BLU, at(8, 'Việc'), at(8, 'Project')], ['Quy trình nhiều bước', 'Skill', CAM, at(8, 'Quy'), at(8, 'Skill')], ['Công cụ nhỏ, sơ đồ', 'Artifact', TIM, at(8, 'Công'), at(8, 'Artifact')]] as const).map(([t, d, c, a, b]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 26, opacity: 0.2 + 0.8 * V(f, a)}}><div style={{width: 900, height: 116, boxSizing: 'border-box', padding: '0 34px', borderRadius: 26, background: '#fff', borderLeft: `12px solid ${c}`, boxShadow: '0 14px 36px rgba(20,40,80,0.13)', display: 'flex', alignItems: 'center'}}><H1 size={44}>{t}</H1></div><H1 size={60} c={c}>→</H1><div style={{opacity: V(f, b)}}><Dau a={b} c={c} size={50}>{d}</Dau></div></div>)}</div>
            <div style={{position: 'absolute', right: 130, top: 520, width: 330, textAlign: 'center', opacity: V(f, at(8, 'học'))}}><div style={{fontSize: 100}}>🎒</div><H1 size={40} c={U.teal}>Học ở khóa sau</H1></div>
          </Scene>

          {/* 9 sáu tuần */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Mục 9, 10: <span style={{color: U.teal}}>lộ trình 6 tuần</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, width: 1680, display: 'flex', gap: 20}}>{([['1', 'Phần I', 'Bắt đầu từ số 0', BLU, at(9, 'Tuần', 1)], ['2', 'Phần II', 'Giao việc cho Claude', TEAL, at(9, 'Tuần', 2)], ['3', 'Nâng cao', 'Kiểm chứng, Projects, Skills', CAM, at(9, 'Tuần', 3)], ['4', 'Nâng cao', 'Artifacts, Docs, Slides', CAM, at(9, 'Tuần', 3) + 6], ['5', 'Nâng cao', 'Connectors, Research', CAM, at(9, 'Tuần', 3) + 12], ['6', 'Nâng cao', 'Cowork, tự động hóa', CAM, at(9, 'Tuần', 3) + 18]] as const).map(([n, t, s, c, a]) => <div key={n} style={{flex: 1, height: 470, boxSizing: 'border-box', padding: '30px 14px', borderRadius: 30, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.14)', textAlign: 'center', opacity: 0.18 + 0.82 * V(f, a), transform: `translateY(${(1 - V(f, a)) * 22}px)`}}><Nho size={30}>Tuần</Nho><H1 size={120} c={c} style={{lineHeight: 1.1}}>{n}</H1><H1 size={40}>{t}</H1><div style={{marginTop: 12}}><Nho size={30} c={U.ink}>{s}</Nho></div></div>)}</div>
            <Vien at={at(9, 'Trễ')} x={960} y={776} c="#0e1628" size={46}>Trễ không sao · Mỗi tuần làm một việc thật</Vien>
          </Scene>

          {/* 10 */}
          <Scene from={st(10)} to={TOTAL + 30} noOut>
            <Ket viec={[['Ghim trang tra cứu', 'Mở ra là thấy', at(10, 'Một')], ['Chép ba câu dặn', 'Vào ghi chú của bạn', at(10, 'Hai')], ['Chọn ngày bắt đầu', 'Ghi lên lịch tuần một', at(10, 'Ba', 1)]]} hen={at(10, 'Hẹn')} tiep="Bài 20: Thư viện 42 prompt" chu={at(10, 'bốn')} ghi={<>Phím tắt, tên tính năng trên claude.ai có thể đổi theo phiên bản; xem bản mới nhất trong bài học.</>} />
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="1" text="C-T-R" />
          <Buoc at={st(3) + 4} out={en(3) - 6} n="2" text="Dùng gì" />
          <Buoc at={st(4) + 4} out={en(4) - 6} n="3" text="Ba chặng" />
          <Buoc at={st(5) + 4} out={en(5) - 6} n="4" text="Năm quy tắc" />
          <Buoc at={st(6) + 4} out={en(6) - 6} n="5" text="Câu dặn" />
          <Buoc at={st(7) + 4} out={en(7) - 6} n="6" text="Phím tắt" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="8" text="Chọn tính năng" />
          <Buoc at={st(9) + 4} out={en(9) - 6} n="10" text="Lộ trình" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void Khoi; void The;
