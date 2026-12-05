// Video Cơ bản 6 bản 2 (05/12/2026): "Claude khác gì chatbot thông thường và các sai lầm thường gặp", theo KICH-BAN-BAI-6.md (= KICH-BAN-V2/CB-06.md).
// Giọng Google Chirp 3 HD "Puck". Ảnh 01, 02 là ảnh chụp tay của bài. Cảnh 5, 7, 8: thẻ chữ trích kết quả chạy thật (bản 1: luu-ma-cu/Bai6Video-v1.tsx; chữ bài), không vẽ giả giao diện.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {FONT} from '../lib/tokens';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {V} from './Khung';
import {BLU, CAM, Dau, Ket, RED, TEAL, The, TheTo, TIM, YEL} from './Kho';
import voJ from '../vo6.json';
import tlJ from '../timeline6.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khác gì', 1, 5], ['Tám thói quen', 6, 8], ['Tự làm', 9, 10]] as const;
const card = {fontFamily: FONT, background: '#fff', borderRadius: 28, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', boxSizing: 'border-box'} as const;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const Hoi: React.FC<{o: number; children: React.ReactNode; size?: number}> = ({o, children, size = 28}) => <div style={{fontFamily: FONT, opacity: o, padding: '14px 22px', borderRadius: 18, background: '#eef2f7', fontSize: size, lineHeight: 1.45, fontWeight: 600, color: U.ink}}>{children}</div>;
const To: React.FC<{a: number; c: string; children: React.ReactNode}> = ({a, c, children}) => { const f = useCurrentFrame(); const p = V(f, a, 8); return <span style={{background: `${c}${Math.round(p * 70).toString(16).padStart(2, '0')}`, borderRadius: 8, padding: '0 6px', fontWeight: 700}}>{children}</span>; };
// Ảnh chụp tay của bài (900 px rộng), cuộn chậm từ trên xuống trong khung cao h
const AnhBai: React.FC<{src: string; from: number; to: number; x: number; w: number; h: number; ih: number}> = ({src, from, to, x, w, h, ih}) => {
  const f = useCurrentFrame(); const sh = (ih * w) / 900;
  const y = interpolate(f, [from + 20, to - 20], [0, -Math.max(0, sh - h)], cl);
  return <div style={{...card, position: 'absolute', left: x, top: 120, width: w, height: h, overflow: 'hidden', opacity: V(f, from + 2), border: '1px solid #dde3ea'}}><Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: y, width: w}} /></div>;
};
const NX5 = ['2.370 (T8)', '2.340 (T9, -1,3%)', '2.267 (T10, -3,1% so với T8)'];
const THOI = ['Gõ một câu, mong kết quả hoàn hảo', 'Dán cả bảng dữ liệu dài vào ô chat', 'Nhồi nhiều việc vào một yêu cầu', 'Một cuộc trò chuyện cho nhiều việc', 'Góp ý mơ hồ: “viết hay hơn”', 'Lần nào cũng giải thích lại từ đầu', 'Một model cho mọi việc', 'Tin vì câu trả lời nghe chuyên nghiệp'];

export type VideoProps = {mcDebug?: boolean};
export const Bai6Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hl = [at(6, 'nhồi'), at(6, 'mơ'), at(6, 'chuyên')];
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 6 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={54}>Claude khác gì chatbot thông thường và các sai lầm thường gặp</H1></div>
            <div style={{position: 'absolute', left: 120, top: 280}}><Dau a={at(1, 'chung')} c={BLU} size={36}>😐 Đã thử Claude, thấy trả lời chung chung</Dau></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 470, display: 'flex', gap: 30}}>
              {([['1', 'Biết vì sao câu trả lời chung chung', at(1, 'sao'), BLU], ['2', 'Sửa được ngay yêu cầu của mình', at(1, 'sửa'), TEAL]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 2 chatbot / Claude */}
          <Scene from={st(2)} to={en(2)}>
            <TheTo x={200} y={170} w={720} h={460} from={st(2) + 4} a={at(2, 'kịch')} c="#7a8594" e="🤖" t="Chatbot ngân hàng" s="trả lời theo kịch bản" size={44} es={120} />
            <TheTo x={1000} y={170} w={720} h={460} from={st(2) + 8} a={at(2, 'làm')} c={TEAL} e="🤝" t="Claude làm việc cùng bạn" s="viết, phân tích, lập kế hoạch" size={44} es={120} />
            <Vien at={at(2, 'phí')} x={960} y={740} c={RED} size={40}>Dùng như chatbot = bỏ phí phần lớn khả năng</Vien>
          </Scene>

          {/* 3 hỏi kiểu chatbot: ảnh 01 */}
          <Scene from={st(3)} to={en(3)}>
            <AnhBai src="bai6/01-hoi-kieu-chatbot.webp" from={st(3)} to={en(3)} x={140} w={760} h={760} ih={1023} />
            <div style={{position: 'absolute', left: 980, right: 120, top: 180, display: 'flex', flexDirection: 'column', gap: 26}}>
              <div style={{opacity: V(f, at(3, 'viết'))}}><Nho size={28}>Hỏi kiểu chatbot</Nho><div style={{marginTop: 10}}><Hoi o={1} size={34}>Viết email trả lời khách hàng phàn nàn.</Hoi></div></div>
              <div><Dau a={at(3, 'biết')} c={U.ink} size={32}>Claude không biết khách phàn nàn gì</Dau></div>
              <div><Dau a={at(3, 'trống')} c={RED} size={32}>Email đầy chỗ trống [ … ]</Dau></div>
            </div>
          </Scene>

          {/* 4 giao đủ năm ý: ảnh 02 */}
          <Scene from={st(4)} to={en(4)}>
            <AnhBai src="bai6/02-hoi-kieu-giao-viec.webp" from={st(4)} to={en(4)} x={140} w={760} h={760} ih={1165} />
            <div style={{position: 'absolute', left: 980, right: 120, top: 150}}>
              <H1 size={44} c={TEAL}>Giao đủ năm ý</H1>
              <div style={{marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14}}>
                {([['1', 'Tôi là ai', at(4, 'ai')], ['2', 'Chuyện gì đã xảy ra', at(4, 'xảy')], ['3', 'Tôi muốn gì', at(4, 'muốn')], ['4', 'Giới hạn thế nào', at(4, 'giới')], ['5', 'Liệt kê điểm cần kiểm', at(4, 'kiểm')]] as const).map(([n, t, a]) => (
                  <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * 40}px)`}}><The a={a} c={TEAL} n={n} t={t} size={34} /></div>
                ))}
              </div>
            </div>
            <Vien at={at(4, 'dùng')} x={1360} y={800} c={TEAL} size={36}>Email gần như dùng được ngay</Vien>
          </Scene>

          {/* 5 đọc kỹ chỗ giả định */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', opacity: V(f, st(5) + 4)}}><H1 size={52}>Đọc kỹ chỗ Claude <span style={{color: CAM}}>tự giả định</span></H1></div>
            <div style={{...card, position: 'absolute', left: 300, right: 300, top: 230, padding: '36px 44px', borderTop: `10px solid ${CAM}`, opacity: V(f, at(5, 'lần'))}}>
              <Nho size={26}>Trong email Claude viết (lần chạy thật 25/11/2026)</Nho>
              <div style={{marginTop: 14, fontSize: 38, lineHeight: 1.5, fontWeight: 600, color: U.ink}}>“… sẽ <To a={at(5, 'hứa')} c={RED}>có nhân viên phụ trách riêng liên hệ</To> với anh …”</div>
            </div>
            <Vien at={at(5, 'đồng')} x={960} y={700} c={RED} size={40}>Điều này chưa ai đồng ý</Vien>
          </Scene>

          {/* 6 tám thói quen */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st(6) + 4)}}><H1 size={52}>Tám thói quen <span style={{color: RED}}>cần bỏ</span></H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
              {THOI.map((t, i) => { const k = [2, 4, 7].indexOf(i); const on = k >= 0; const a = st(6) + 6 + i * 3; const dim = !on && f >= hl[0] ? 0.4 : 1; return (
                <div key={t} style={{opacity: V(f, a) * dim, transform: on ? `scale(${1 + 0.04 * V(f, hl[k])})` : undefined}}><The a={on ? hl[k] : a} c={on && f >= hl[k] ? RED : '#9aa5b1'} n={String(i + 1)} t={t} size={32} /></div>
              ); })}
            </div>
          </Scene>

          {/* 7 làm mẫu: yêu cầu mắc ba lỗi → viết lại bước 1 */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{...card, position: 'absolute', left: 120, top: 130, width: 800, padding: '30px 36px', borderTop: `10px solid ${RED}`, opacity: V(f, st(7) + 4)}}>
              <H1 size={34} c={RED}>Yêu cầu mắc ba lỗi</H1>
              <div style={{marginTop: 14}}><Hoi o={1} size={30}>Phân tích file doanh số rồi làm luôn slide báo cáo và email gửi giám đốc, nhớ thêm số liệu thị trường.</Hoi></div>
              <div style={{marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start'}}>
                <Dau a={at(7, 'thiếu')} c={RED} size={28}>Thiếu bối cảnh</Dau>
                <Dau a={at(7, 'nhồi')} c={RED} size={28}>Nhồi ba việc</Dau>
                <Dau a={at(7, 'nguồn')} c={RED} size={28}>Số liệu không nguồn</Dau>
              </div>
            </div>
            <div style={{...card, position: 'absolute', left: 960, top: 130, width: 840, padding: '30px 36px', borderTop: `10px solid ${TEAL}`, opacity: V(f, at(7, 'viết'))}}>
              <H1 size={34} c={TEAL}>Viết lại: bước 1 trong 3 bước</H1>
              <div style={{marginTop: 14, fontSize: 29, lineHeight: 1.55, fontWeight: 500, color: U.ink}}>Tôi là trưởng phòng kinh doanh công ty phân phối thiết bị điện. File đính kèm là doanh số 3 tháng theo khu vực.<br /><To a={at(7, 'phân')} c={TEAL}>Bước này chỉ phân tích:</To> 5 nhận xét quan trọng nhất, mỗi nhận xét kèm con số lấy từ file.<br /><To a={at(7, 'file')} c={YEL}>Không dùng số liệu ngoài file.</To></div>
            </div>
          </Scene>

          {/* 8 một số sai giữa hàng chục số đúng */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{...card, position: 'absolute', left: 260, right: 260, top: 120, padding: '34px 44px', borderTop: `10px solid ${BLU}`, opacity: V(f, st(8) + 4)}}>
              <Nho size={26}>Nhận xét 5 trong lần chạy thật (24/11/2026)</Nho>
              <div style={{marginTop: 12, fontSize: 38, lineHeight: 1.5, fontWeight: 600, color: U.ink}}>{NX5[0]} → {NX5[1]} → 2.267 (T10, <To a={at(8, 'sai')} c={RED}>-3,1% so với T8</To>)</div>
              <div style={{marginTop: 22, fontSize: 34, lineHeight: 1.5, fontWeight: 600, color: U.ink, opacity: V(f, at(8, 'nhầm'))}}>Tính lại: 2.370 − 2.267 = 103 → 103 ÷ 2.370 = <To a={at(8, 'nhầm') + 10} c={TEAL}>4,3%</To><br /><span style={{fontSize: 28, color: '#5a6573'}}>3,1% là so với tháng 9, không phải tháng 8</span></div>
            </div>
            <div style={{...card, position: 'absolute', left: 260, right: 260, top: 520, padding: '24px 40px', borderLeft: `12px solid ${TEAL}`, opacity: V(f, at(8, 'báo'))}}>
              <div style={{fontSize: 29, lineHeight: 1.5, fontWeight: 600, color: U.ink}}>“Nhận xét 5: 2.267 so với T8 (2.370) là giảm 4,3%, không phải 3,1%. Sửa lại, và rà xem còn chỗ nào nhầm kỳ so sánh không.”</div>
            </div>
            <Vien at={at(8, 'rà')} x={960} y={800} c={TEAL} size={36}>Báo đúng con số sai → Claude sửa và rà lại cả bài</Vien>
          </Scene>

          {/* 9 áp dụng */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Áp dụng cho <span style={{color: TEAL}}>việc của bạn</span></H1></div>
            <TheTo x={120} y={240} w={540} h={420} from={st(9) + 4} a={at(9, 'lấy')} c={BLU} e="📩" t="Lấy một yêu cầu vừa gửi" size={40} es={110} />
            <TheTo x={690} y={240} w={540} h={420} from={st(9) + 8} a={at(9, 'đối')} c={TIM} e="🔍" t="Đối chiếu tám thói quen" size={40} es={110} />
            <TheTo x={1260} y={240} w={540} h={420} from={st(9) + 12} a={at(9, 'viết')} c={TEAL} e="✍️" t="Viết lại" s="thêm bối cảnh · mỗi lần một việc · số có nguồn" size={40} es={110} />
          </Scene>

          {/* 10 đến lượt bạn */}
          <Scene from={st(10)} to={TOTAL + 30} noOut>
            <Ket viec={[['Hỏi một việc kiểu chatbot', 'Một câu ngắn', at(10, 'một')], ['Hỏi lại đủ năm ý', 'Ai, chuyện gì, muốn gì, giới hạn, điểm cần kiểm', at(10, 'hai')], ['So hai câu trả lời', 'Ghi lại điểm khác', at(10, 'ba')]]} hen={at(10, 'thấy')} tiep="Bài 7: Bảo mật và quyền riêng tư dữ liệu" chu={at(10, 'giao')} ghi={<>Ảnh và kết quả trong video là của các lần Lumipath chạy thử thật (24–25/11/2026).</>} />
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
