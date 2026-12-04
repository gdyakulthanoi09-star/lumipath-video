// Video Cơ bản 5 bản 2 (04/12/2026): "AI tạo sinh và Claude hoạt động thế nào", theo KICH-BAN-BAI-5.md (= KICH-BAN-V2/CB-05.md, thêm cảnh 6).
// Giọng Google Chirp 3 HD "Puck". Cảnh 6: đoạn quay thật 29/11/2026 (cat-doan-bai5.sh).
// Cảnh 5, 7, 8: chưa có đoạn quay; thẻ chữ ghi đúng kết quả chạy thật đã dùng ở bản 1 (luu-ma-cu/Bai5Video-v1.tsx), không vẽ giả giao diện.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {V} from './Khung';
import {BLU, CAM, Dau, Gach, Ket, RED, TEAL, The, TheTo, TIM, YEL} from './Kho';
import {Quay} from './Bai133Video';
import {FONT} from '../lib/tokens';
import voJ from '../vo5.json';
import tlJ from '../timeline5.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Vì sao', 1, 4], ['Thử', 5, 7], ['Dựng rào', 8, 10], ['Tự làm', 11, 12]] as const;
const card = {fontFamily: FONT, background: '#fff', borderRadius: 28, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', boxSizing: 'border-box'} as const;
// Hộp lời nhờ / câu trả lời dạng chữ (không vẽ giả giao diện claude.ai)
const Hoi: React.FC<{o: number; children: React.ReactNode; size?: number}> = ({o, children, size = 28}) => <div style={{opacity: o, padding: '14px 22px', borderRadius: 18, background: '#eef2f7', fontSize: size, lineHeight: 1.45, fontWeight: 600, color: U.ink}}>{children}</div>;
const Dap: React.FC<{o: number; children: React.ReactNode; size?: number}> = ({o, children, size = 32}) => <div style={{opacity: o, marginTop: 16, fontSize: size, lineHeight: 1.6, fontWeight: 500, color: U.ink}}>{children}</div>;
const To: React.FC<{a: number; c: string; children: React.ReactNode}> = ({a, c, children}) => { const f = useCurrentFrame(); const p = V(f, a, 8); return <span style={{background: `${c}${Math.round(p * 70).toString(16).padStart(2, '0')}`, borderRadius: 8, padding: '0 6px', fontWeight: 700}}>{children}</span>; };

export type VideoProps = {mcDebug?: boolean};
export const Bai5Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 5 · Kỹ năng dùng Claude: cơ bản</Nho><H1 size={54}>AI tạo sinh và Claude hoạt động thế nào</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260}}><Dau a={at(1, 'chắc')} c={BLU} size={36}>🤔 Claude lúc rất giỏi, lúc nói sai mà rất chắc</Dau></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 460, display: 'flex', gap: 30}}>
              {([['1', 'Biết vì sao Claude nói sai', at(1, 'sao', 1), BLU], ['2', 'Dựng rào để bắt lỗi', at(1, 'rào'), TEAL]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 2 câu cần nhớ */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: V(f, st(2) + 4)}}><Nho size={34}>Một câu cần nhớ</Nho></div>
            <div style={{...card, position: 'absolute', left: 220, right: 220, top: 220, padding: '50px 60px', textAlign: 'center', opacity: V(f, at(2, 'ai'))}}>
              <H1 size={56}>AI <span style={{color: TEAL}}>đoán chữ tiếp theo</span> hợp lý nhất</H1>
              <div style={{marginTop: 30, opacity: V(f, at(2, 'tra'))}}><H1 size={44} c="#7a8594"><Gach a={at(2, 'tra') + 6}>tra cứu kho dữ liệu có sẵn</Gach></H1></div>
            </div>
          </Scene>

          {/* 3 người đọc nhiều sách */}
          <Scene from={st(3)} to={en(3)}>
            <TheTo x={200} y={170} w={720} h={460} from={st(3) + 4} a={at(3, 'sách')} c={BLU} e="📚" t="Đọc rất nhiều sách" s="nói trôi chảy mọi đề tài" size={44} es={120} />
            <TheTo x={1000} y={170} w={720} h={460} from={st(3) + 8} a={at(3, 'đối')} c={CAM} e="📕" t="Không mở sách đối chiếu" s="nhớ sao nói vậy" size={44} es={120} />
            <Vien at={at(3, 'thỉnh')} x={960} y={740} c={RED} size={40}>Phần lớn đúng; thỉnh thoảng sai mà giọng vẫn rất chắc</Vien>
          </Scene>

          {/* 4 năm điều */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 90, opacity: V(f, st(4) + 4)}}><H1 size={52}>Từ đó có <span style={{color: TEAL}}>năm điều</span></H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 200, display: 'flex', flexDirection: 'column', gap: 18}}>
              {([['1', 'Có thể bịa', at(4, 'bịa'), RED], ['2', 'Mỗi lần trả lời mỗi khác', at(4, 'khác'), CAM], ['3', 'Kiến thức dừng ở một mốc', at(4, 'mốc'), BLU], ['4', 'Chỉ nhìn thấy một lượng chữ nhất định', at(4, 'lượng'), TIM], ['5', 'Hạn mức tính bằng token', at(4, 'token'), TEAL]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * -40}px)`}}><The a={a} c={c} n={n} t={t} size={40} /></div>
              ))}
            </div>
          </Scene>

          {/* 5 hai lần, sáu tên (kết quả chạy thật, bản 1) */}
          <Scene from={st(5)} to={en(5)}>
            {([['Lần 1', ['Sương Mai Coffee', 'Góc Phố Nhỏ', 'Chiều Đà Lạt'], BLU], ['Lần 2', ['Sương Mù Nhỏ', 'Góc Thông Cà Phê', 'Hiên Mây Đà Lạt'], TIM]] as const).map(([t, l, c], i) => (
              <div key={t} style={{...card, position: 'absolute', left: 160 + i * 820, top: 130, width: 780, padding: '30px 36px', borderTop: `10px solid ${c}`, opacity: V(f, at(5, 'gửi') + i * 8)}}>
                <H1 size={36} c={c}>{t}</H1>
                <div style={{marginTop: 14}}><Hoi o={1} size={26}>Đặt cho tôi 3 tên quán cà phê nhỏ ở Đà Lạt. Chỉ trả lời 3 tên.</Hoi></div>
                <Dap o={1} size={36}>{l.map((x, k) => <div key={x} style={{opacity: V(f, at(5, 'sáu') + i * 8 + k * 6)}}>• {x}</div>)}</Dap>
              </div>
            ))}
            <Vien at={at(5, 'trùng')} x={960} y={720} c={CAM} size={42}>6 tên, không tên nào trùng</Vien>
            <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', opacity: V(f, at(5, 'lỗi'))}}><Nho size={26}>Kết quả chạy thật của Lumipath</Nho></div>
          </Scene>

          {/* 6 tin tức: không tìm web / tìm web (đoạn quay thật) */}
          <Scene from={st(6)} to={en(6)}>
            <Quay from={st(6)} to={en(6)} src="bai5/tin-tuc.mp4" sec={29} x={230} y={200} w={1460} />
            <div style={{position: 'absolute', left: 160, right: 160, top: 70, display: 'flex', gap: 18, flexWrap: 'wrap'}}>
              <Dau a={at(6, 'thẳng')} c={U.ink} size={30}>Không tìm web → Claude nói không kể được</Dau>
              <Dau a={at(6, 'mốc')} c={BLU} size={30}>Kiến thức dừng ở một mốc</Dau>
              <Dau a={at(6, 'link')} c={TEAL} size={30}>Tìm web → có link nguồn</Dau>
              <Dau a={at(6, 'bấm')} c={CAM} size={30}>Bấm thử từng link</Dau>
            </div>
          </Scene>

          {/* 7 nhờ viết bài bánh mì: tự điền (kết quả chạy thật, bản 1) */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{...card, position: 'absolute', left: 360, right: 360, top: 120, padding: '34px 44px', borderTop: `10px solid ${RED}`, opacity: V(f, st(7) + 4)}}>
              <Hoi o={1}>Viết bài đăng Facebook bán bánh mì nguyên cám.</Hoi>
              <Dap o={V(f, at(7, 'điền'))} size={38}>
                <div>🥖 Ổ nhỏ (250g): <To a={at(7, 'mươi')} c={RED}>25.000đ</To></div>
                <div>Mua 2 ổ lớn tặng ngay <To a={at(7, 'hũ')} c={RED}>1 hũ bơ đậu phộng mini</To>!</div>
                <div>Giao hàng nội thành nhanh trong <To a={at(7, 'hũ') + 10} c={RED}>60 phút</To></div>
              </Dap>
              <div style={{marginTop: 18, opacity: V(f, st(7) + 10)}}><Nho size={24}>Trích câu trả lời thật</Nho></div>
            </div>
            <Vien at={at(7, 'nói')} x={960} y={740} c={RED} size={42}>Không ai nói giá, quà hay giờ giao</Vien>
          </Scene>

          {/* 8 dựng rào (kết quả chạy thật, bản 1) */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{...card, position: 'absolute', left: 120, top: 130, width: 760, padding: '30px 36px', borderTop: `10px solid ${BLU}`, opacity: V(f, st(8) + 4)}}>
              <H1 size={34} c={BLU}>Thêm rào</H1>
              <div style={{marginTop: 14, fontSize: 31, lineHeight: 1.5, fontWeight: 600, color: U.ink}}><To a={at(8, 'chỉ')} c={BLU}>Chỉ dùng thông tin:</To> tên tiệm Bếp Lúa, ổ 500g giá 35.000đ, đặt trước 20h giao sáng hôm sau. <To a={at(8, 'ngoặc')} c={YEL}>Thiếu thì để trong ngoặc vuông,</To> không tự thêm.</div>
            </div>
            <div style={{...card, position: 'absolute', left: 920, top: 130, width: 880, padding: '30px 36px', borderTop: `10px solid ${TEAL}`, opacity: V(f, at(8, 'lần'))}}>
              <H1 size={34} c={TEAL}>Câu trả lời</H1>
              <div style={{marginTop: 14, fontSize: 32, lineHeight: 1.7, fontWeight: 500, color: U.ink}}><b>🍞 BÁNH MÌ NGUYÊN CÁM – BẾP LÚA</b><br />Ổ 500g, giá chỉ <To a={at(8, 'đúng')} c={TEAL}>35.000đ</To>.<br />📌 Đặt trước 20h, giao sáng hôm sau.<br />📍 Địa chỉ: <To a={at(8, 'điền')} c={YEL}>[địa chỉ tiệm]</To><br />📞 Đặt hàng: <To a={at(8, 'điền') + 6} c={YEL}>[số điện thoại / link Zalo]</To><br />🚚 Khu vực giao: <To a={at(8, 'điền') + 12} c={YEL}>[khu vực giao hàng]</To></div>
            </div>
          </Scene>

          {/* 9 ba câu rào cho tài liệu */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 90, opacity: V(f, st(9) + 4)}}><H1 size={52}>Với tài liệu: <span style={{color: TEAL}}>ba câu rào</span></H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 210, display: 'flex', flexDirection: 'column', gap: 22}}>
              {([['🚧', 'Chỉ dùng tài liệu tôi gửi', at(9, 'tài', 1)], ['🚧', 'Mỗi con số kèm trích nguyên văn câu gốc', at(9, 'trích')], ['🚧', 'Không nói tới thì ghi “tài liệu không đề cập”', at(9, 'đề')]] as const).map(([n, t, a]) => (
                <div key={t} style={{opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * -40}px)`}}><The a={a} c={TEAL} n={n} t={t} size={40} /></div>
              ))}
            </div>
            <Vien at={at(9, 'phát')} x={960} y={740} c={CAM} size={40}>Sai vẫn có thể xảy ra, nhưng dễ phát hiện</Vien>
          </Scene>

          {/* 10 nhiều vòng */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: V(f, st(10) + 4)}}><H1 size={52}>Làm qua <span style={{color: TEAL}}>nhiều vòng</span></H1></div>
            <TheTo x={120} y={240} w={540} h={400} from={st(10) + 4} a={at(10, 'nháp')} c={BLU} e="📝" t="Bản nháp" size={44} es={110} />
            <TheTo x={690} y={240} w={540} h={400} from={st(10) + 8} a={at(10, 'góp')} c={TIM} e="💬" t="Góp ý cụ thể" size={44} es={110} />
            <TheTo x={1260} y={240} w={540} h={400} from={st(10) + 12} a={at(10, 'kiểm')} c={TEAL} e="✅" t="Kiểm" size={44} es={110} />
            <Vien at={at(10, 'đừng')} x={960} y={740} c={RED} size={40}>Đừng hỏi một câu rồi thôi</Vien>
          </Scene>

          {/* 11 áp dụng */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Áp dụng cho <span style={{color: TEAL}}>việc của bạn</span></H1></div>
            <TheTo x={120} y={240} w={540} h={420} from={st(11) + 4} a={at(11, 'sai')} c={RED} e="🧠" t="Nhớ một lần Claude trả lời sai" size={40} es={110} />
            <TheTo x={690} y={240} w={540} h={420} from={st(11) + 8} a={at(11, 'rơi')} c={BLU} e="🔍" t="Rơi vào điều nào?" s="trong năm điều" size={40} es={110} />
            <TheTo x={1260} y={240} w={540} h={420} from={st(11) + 12} a={at(11, 'dặn')} c={TEAL} e="📝" t="Lần sau dặn trước" s="ngay trong lời nhờ" size={40} es={110} />
          </Scene>

          {/* 12 đến lượt bạn */}
          <Scene from={st(12)} to={TOTAL + 30} noOut>
            <Ket viec={[['Gửi cùng một câu hai lần', 'So hai câu trả lời', at(12, 'một')], ['Hỏi tin tuần này', 'Lần đầu chưa tìm web, sau đó tìm web', at(12, 'hai', 1)], ['Viết bài quảng cáo có rào', 'Phần thiếu nằm trong ngoặc vuông', at(12, 'ba')]]} hen={at(12, 'thấy')} tiep="Bài 6: Claude khác gì chatbot thông thường và các sai lầm thường gặp" chu={at(12, 'thật')} ghi={<>Đoạn tìm tin tức do Lumipath quay tay ngày 29/11/2026. Các thẻ chữ trích câu trả lời thật khi Lumipath chạy thử.</>} />
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
