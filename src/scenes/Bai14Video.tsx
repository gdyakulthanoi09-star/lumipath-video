// Video bài 14 "Chọn model, gói và giữ hạn mức": token mỗi lượt, đo ba model, gói, Usage, thói quen giữ lượt. Kết quả chạy thật.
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
import {Anh, BLU, CAM, D, Dau, Hang, Ket, RED, TEAL, Thanh, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo14.json';
import tlJ from '../timeline14.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13, 13: 14, 14: 15, 15: 17};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);

const DOC = [947, 2058, 2955, 3805, 6258, 6588, 8153, 8772, 9473, 10234];
const so = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const TIN: [string, string][] = [['Nồi này nhiêu tiền shop?', 'HỎI GIÁ'], ['Lấy em 2 cái màu đen nha, ship về Bình Thạnh', 'ĐẶT HÀNG'], ['Đơn em đặt thứ 2 sao giờ chưa thấy gì hết', 'GIAO HÀNG'], ['Máy mới xài 3 bữa đã rò nước, shop tính sao', 'KHIẾU NẠI'], ['Shop có tuyển cộng tác viên không', 'KHÁC'], ['Mua 5 cái có bớt không', 'HỎI GIÁ'], ['Giao Đà Lạt mất mấy ngày', 'GIAO HÀNG'], ['Chốt cho chị combo 3 món hồi nãy', 'ĐẶT HÀNG'], ['Giao trễ 4 ngày mà không ai báo một tiếng (…)', 'KHIẾU NẠI'], ['Cái chảo hôm bữa quảng cáo giờ còn sale không', 'HỎI GIÁ'], ['Đổi địa chỉ nhận qua Quận 7 được không (…)', 'GIAO HÀNG'], ['Cảm ơn shop, nồi xài ngon lắm', 'KHÁC']];
const MAU: Record<string, string> = {'HỎI GIÁ': BLU, 'ĐẶT HÀNG': TEAL, 'GIAO HÀNG': CAM, 'KHIẾU NẠI': RED, 'KHÁC': '#7a8594'};
// Bản 2: số cảnh mới (dùng st0/en0)
const CHAP = [['Hết lượt?', 1, 2], ['Chọn xe', 3, 3], ['Đo ba model', 4, 7], ['Cách chọn', 8, 8], ['Gói', 9, 10], ['Hạn mức', 11, 12], ['Giữ lượt', 13, 15], ['Tự làm', 16, 17]] as const;

// Đường đi: thẳng hoặc vòng vèo, vẽ dần.
const Duong: React.FC<{y: number; a: number; len: number; c: string; vong?: boolean}> = ({y, a, len, c, vong}) => {
  const f = useCurrentFrame(); const p = interpolate(f, [a, a + len], [0, 1], cl);
  const pts: [number, number][] = []; const N = 220;
  for (let i = 0; i <= N; i++) { const t = i / N; pts.push(vong ? [60 + 1000 * t + 70 * Math.sin(t * 40) * Math.min(1, (1 - t) * 10), 120 + 84 * Math.sin(t * 26) * Math.cos(t * 9) * Math.min(1, (1 - t) * 10)] : [60 + 1000 * t, 120]); }
  const k = Math.floor(p * N); const d = pts.slice(0, k + 1).map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
  return <svg width={1200} height={240} style={{position: 'absolute', left: 120, top: y, overflow: 'visible'}}><path d={pts.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ')} fill="none" stroke="#d5dbe3" strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" /><path d={d} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /><circle cx={pts[k][0]} cy={pts[k][1]} r={18} fill={c} /><circle cx={60} cy={120} r={14} fill={U.ink} /><text x={1100} y={136} fontSize={52}>🏁</text></svg>;
};

export type VideoProps = {mcDebug?: boolean};
export const Bai14Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const bac = f < at(7, 'hạ') ? 0 : f < at(7, 'nâng') ? interpolate(f, [at(7, 'hạ'), at(7, 'hạ') + 12], [0, 1], cl) : interpolate(f, [at(7, 'nâng'), at(7, 'nâng') + 14], [1, -1], cl);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 cùng một câu */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={14} t="Chọn model, gói và giữ hạn mức" />
            <div style={{position: 'absolute', right: 120, top: 92}}><Dau a={at(1, 'hết')} c={RED} size={40}>🕒 15:00 · Hết lượt</Dau></div>
            <Khoi x={360} y={230} w={1200} h={126} at={at(1, 'Thử')} c={BLU}><H1 size={40} style={{textAlign: 'center', whiteSpace: 'nowrap'}}>“Trả lời một câu: bánh mì để tủ lạnh được mấy ngày?”</H1></Khoi>
            <div style={{position: 'absolute', left: 160, top: 420, width: 1620, opacity: V(f, at(1, 'Thử') + 6)}}>
              <H1 size={36} c={RED}>Hỏi ở cuối một cuộc trò chuyện dài</H1><D mt={12}><Thanh a={at(1, 'đọc')} n={10234} max={10234} w={1230} c={RED} txt="10.234 token" h={76} size={44} /></D>
              <D mt={44}><H1 size={36} c={TEAL}>Mở cuộc mới, hỏi y vậy</H1></D><D mt={12}><Thanh a={at(1, 'Mở')} n={935} max={10234} w={1230} c={TEAL} txt="935 token" h={76} size={44} /></D>
            </div>
            <Vien at={at(1, 'gấp')} x={960} y={826} c="#0e1628" size={52}>Cùng một câu, gấp 11 lần</Vien>
          </Scene>

          {/* 2 mười cột */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Mỗi lần gửi, Claude <span style={{color: RED}}>đọc lại từ đầu</span></H1><Nho size={28}>Token Claude phải đọc ở từng lượt của một cuộc trò chuyện (chạy thật)</Nho></div>
            <div style={{position: 'absolute', left: 120, top: 230, width: 1680, height: 560, display: 'flex', alignItems: 'flex-end', gap: 22}}>{DOC.map((n, i) => { const a = at(2, 'đọc') + i * 6; const g = interpolate(f, [a, a + 20], [0, 1], cl); const noi = (i === 0 && f >= at(2, 'Lượt')) || (i === 4 && f >= at(2, 'Lượt', 1)) || (i === 9 && f >= at(2, 'Lượt', 2)); return <div key={i} style={{flex: 1, textAlign: 'center'}}><H1 size={noi ? 40 : 30} c={noi ? RED : '#9aa5b1'} style={{opacity: g, whiteSpace: 'nowrap'}}>{so(n)}</H1><div style={{marginTop: 8, height: Math.max(6, (n / 10234) * 440 * g), borderRadius: '14px 14px 0 0', overflow: 'hidden', background: noi ? RED : '#f0b7b9', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start'}}><div style={{height: 22, background: TEAL, flexShrink: 0}} /></div><div style={{marginTop: 10}}><Nho size={28} c={U.ink}>Lượt {i + 1}</Nho></div></div>; })}</div>
            <div style={{position: 'absolute', left: 140, top: 250, display: 'flex', flexDirection: 'column', gap: 14}}><div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: V(f, at(2, 'Câu'))}}><div style={{width: 40, height: 24, background: TEAL, borderRadius: 6}} /><H1 size={36} c={TEAL}>Câu hỏi: không dài ra</H1></div><div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: V(f, at(2, 'đuôi'))}}><div style={{width: 40, height: 24, background: RED, borderRadius: 6}} /><H1 size={36} c={RED}>Cái đuôi phía sau: dài ra</H1></div></div>
          </Scene>

          {/* 3 bốn model */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Thứ hai: <span style={{color: U.teal}}>model</span></H1></div>
            {([['🛵', 'Haiku', 'Nhanh, tiết kiệm nhất', TEAL, at(3, 'Haiku')], ['🚗', 'Sonnet', 'Việc hằng ngày', BLU, at(3, 'Sonnet')], ['🚚', 'Opus', 'Việc nhiều bước', TIM, at(3, 'Opus')], ['🚀', 'Fable', 'Việc khó nhất, tốn hạn mức nhanh nhất', RED, at(3, 'Fable')]] as const).map(([e, t, s, c, a], i) => <TheTo key={t} x={120 + i * 427} y={230} w={400} h={480} from={st(3) + 8 + i * 4} a={a} c={c} e={e} t={t} s={<b>{s}</b>} size={58} es={130} />)}
            <Vien at={at(3, 'đo')} x={960} y={800} c="#0e1628" size={46}>Nghe thì dễ. Giờ đo thật</Vien>
          </Scene>

          {/* 4 phân loại */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={46}>Đo 1: phân loại <span style={{color: U.teal}}>12 tin nhắn khách</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 164, width: 1080, borderRadius: 24, background: '#fff', boxShadow: '0 20px 50px rgba(20,40,80,0.14)', overflow: 'hidden'}}>
              <div style={{display: 'flex', alignItems: 'center', height: 54, background: '#eef1f5', padding: '0 24px', fontFamily: FONT, fontSize: 27, fontWeight: 700, color: U.ink}}><div style={{width: 650}}>Tin khách</div><div style={{width: 130, textAlign: 'center'}}>Haiku</div><div style={{width: 130, textAlign: 'center'}}>Sonnet</div><div style={{width: 130, textAlign: 'center'}}>Opus</div></div>
              {TIN.map(([t, l], i) => { const a = at(4, 'mười') + i * 3; return <div key={i} style={{display: 'flex', alignItems: 'center', height: 52, padding: '0 24px', borderTop: '2px solid #eef1f5', opacity: V(f, a)}}><div style={{width: 650, fontFamily: FONT, fontSize: 25, fontWeight: 500, color: U.ink, whiteSpace: 'nowrap'}}>{i + 1}. {t}</div>{[0, 1, 2].map((k) => <div key={k} style={{width: 130, display: 'flex', justifyContent: 'center', opacity: V(f, at(4, 'giống') + i * 2 + k * 5)}}><div style={{padding: '4px 10px', borderRadius: 10, background: MAU[l] + '22', color: MAU[l], fontFamily: FONT, fontSize: 18, fontWeight: 800, whiteSpace: 'nowrap'}}>{l}</div></div>)}</div>; })}
            </div>
            <div style={{position: 'absolute', left: 1250, top: 164, width: 550}}><div style={{opacity: V(f, at(4, 'giống'))}}><Dau a={at(4, 'giống')} c={TEAL} size={42}>Giống nhau 12/12</Dau></div>
              <div style={{marginTop: 50, opacity: V(f, at(4, 'Quy'))}}><H1 size={34}>Quy ra giá API</H1><D mt={20}><H1 size={30} c={TEAL}>Haiku</H1><Thanh a={at(4, 'Quy')} n={1} max={14} w={420} c={TEAL} txt="1" h={50} size={40} /></D><D mt={20}><H1 size={30} c={BLU}>Sonnet</H1><Thanh a={at(4, 'bảy')} n={7} max={14} w={420} c={BLU} txt="×7" h={50} size={40} /></D><D mt={20}><H1 size={30} c={TIM}>Opus</H1><Thanh a={at(4, 'mười', 1)} n={14} max={14} w={420} c={TIM} txt="×14" h={50} size={40} /></D></div></div>
            <Vien at={at(4, 'Việc')} x={1525} y={796} c={TEAL} size={36}>Lặp lại nhiều → Haiku đủ</Vien>
          </Scene>

          {/* 5 đường vòng */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={46}>Đo 2: xếp lịch <span style={{color: U.teal}}>6 người, 10 điều kiện</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, display: 'flex', gap: 22, alignItems: 'center', opacity: V(f, st(5) + 10)}}><H1 size={50} c={CAM}>🛵 Haiku</H1><Dau a={at(5, 'đúng')} c={TEAL} size={34}>Đúng 3/3</Dau></div>
            <Duong y={244} a={at(5, 'loay')} len={150} c={CAM} vong />
            <div style={{position: 'absolute', left: 1370, top: 250, width: 430, opacity: V(f, at(5, 'gần'))}}><H1 size={56} c={CAM}>19.274 token</H1><H1 size={50} c={CAM} style={{opacity: V(f, at(5, 'trung'))}}>86 giây</H1><Nho size={25}>trung bình ba lần</Nho></div>
            <div style={{position: 'absolute', left: 120, top: 520, display: 'flex', gap: 22, alignItems: 'center', opacity: V(f, st(5) + 10)}}><H1 size={50} c={TIM}>🚚 Opus</H1><Dau a={at(5, 'Opus')} c={TEAL} size={34}>Đúng 3/3</Dau></div>
            <Duong y={560} a={at(5, 'Opus')} len={36} c={TIM} />
            <div style={{position: 'absolute', left: 1370, top: 590, width: 430, opacity: V(f, at(5, 'Opus') + 10)}}><H1 size={56} c={TIM}>2.057 token</H1><H1 size={50} c={TIM}>21 giây</H1><Nho size={25}>trung bình ba lần</Nho></div>
            <Vien at={at(5, 'Model')} x={960} y={836} c="#0e1628" size={40}>Model nhỏ, việc khó: vẫn tới nơi, chỉ là đi đường vòng</Vien>
          </Scene>

          {/* 6 báo cáo */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={46}>Đo 3: mở đầu <span style={{color: U.teal}}>báo cáo quý</span></H1></div>
            <Khoi x={120} y={166} w={520} h={570} at={at(6, 'Haiku')} c={TEAL}><H1 size={40} c={TEAL}>🛵 Haiku</H1><div style={{fontFamily: SERIF, fontSize: 31, lineHeight: 1.46, marginTop: 12}}>“Quý 3 doanh thu đạt <To a={at(6, 'đúng')} c={TEAL}>8,4 tỷ đồng, giảm 6%</To> so với quý 2. Tỷ suất lãi gộp tăng từ <To a={at(6, 'đúng')} c={TEAL}>21% lên 26%</To> sau khi chúng ta ngừng kinh doanh 2 dòng sản phẩm đang lỗ.”</div><div style={{marginTop: 26, opacity: V(f, at(6, 'dừng'))}}><H1 size={34} c="#7a8594">⏹ Đúng, rồi dừng</H1></div></Khoi>
            <Khoi x={670} y={166} w={550} h={570} at={at(6, 'Sonnet')} c={BLU}><H1 size={40} c={BLU}>🚗 Sonnet</H1><div style={{fontFamily: SERIF, fontSize: 31, lineHeight: 1.46, marginTop: 12}}>(…) <b>Lưu ý khi chọn:</b><D mt={8}>“Nếu số liệu tròn, <To a={at(6, 'tính')} c={YEL} k={0.5}>lãi gộp tuyệt đối khoảng 2,18 tỷ so với khoảng 1,88 tỷ</To> ở quý 2 (…) Đây là con số <To a={at(6, 'suy')} c={BLU}>suy ra từ các tỷ lệ bạn đưa</To>, nên chỉ dùng khi đã <To a={at(6, 'dặn')} c={TEAL}>đối chiếu với sổ sách</To>.”</D></div></Khoi>
            <Khoi x={1250} y={166} w={550} h={570} at={at(6, 'Opus')} c={TIM}><H1 size={40} c={TIM}>🚚 Opus</H1><div style={{fontFamily: SERIF, fontSize: 31, lineHeight: 1.46, marginTop: 12}}>“(…) Tính theo giá trị, lãi gộp tăng từ khoảng <To a={at(6, 'cũng')} c={YEL} k={0.5}>1,88 tỷ lên khoảng 2,18 tỷ đồng</To>.”<D mt={10}>“Tôi nghiêng về <To a={at(6, 'chọn')} c={TIM}><b>phương án 3</b></To> vì nó trả lời luôn câu ban giám đốc dễ hỏi nhất (…)”</D><D mt={10}>“(…) là tôi suy ra (…) Hãy đối chiếu với sổ kế toán.”</D></div></Khoi>
            <Vien at={at(6, 'thấy')} x={960} y={820} c="#0e1628" size={46}>👀 Thấy điều bạn chưa hỏi</Vien>
          </Scene>

          {/* 7 cách chọn */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={54}>Chọn model <span style={{color: U.teal}}>trong ba câu</span></H1></div>
            <div style={{position: 'absolute', left: 140, top: 210, width: 560}}>{([['🚚', 'Model mạnh hơn', TIM], ['🚗', 'Model chọn sẵn', BLU], ['🛵', 'Model nhẹ hơn', TEAL]] as const).map(([e, t, c], i) => <div key={t} style={{position: 'absolute', left: 0, top: i * 206, width: 560, height: 176, boxSizing: 'border-box', borderRadius: 28, background: '#fff', border: `5px solid ${c}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', boxShadow: '0 16px 40px rgba(20,40,80,0.13)', opacity: V(f, st(7) + 8 + i * 5) * (Math.abs(bac - (i - 1)) < 0.5 ? 1 : 0.45)}}><div style={{fontSize: 84}}>{e}</div><H1 size={44} c={c} style={{whiteSpace: 'nowrap'}}>{t}</H1></div>)}
              <div style={{position: 'absolute', left: 580, top: 250 + bac * 206, fontSize: 76, color: RED, transition: 'none', fontFamily: FONT, fontWeight: 800}}>◀</div></div>
            <div style={{position: 'absolute', left: 860, top: 210, width: 940, display: 'flex', flexDirection: 'column', gap: 30}}>
              <The a={at(7, 'nâng') - 12} c={TIM} n="3" t="Đề đã rõ mà chưa đạt" s="hoặc cần soi rủi ro → nâng lên" size={46} ss={40} style={{height: 176, boxSizing: 'border-box', opacity: V(f, at(7, 'Đề'))}} />
              <The a={at(7, 'Cứ')} c={BLU} n="1" t="Cứ để model chọn sẵn" s="Không cần đổi trước mỗi câu" size={46} ss={40} style={{height: 176, boxSizing: 'border-box', opacity: V(f, at(7, 'Cứ'))}} />
              <The a={at(7, 'ngắn')} c={TEAL} n="2" t="Việc ngắn, lặp lại" s="→ hạ xuống" size={46} ss={40} style={{height: 176, boxSizing: 'border-box', opacity: V(f, at(7, 'ngắn'))}} />
            </div>
          </Scene>

          {/* 8 model theo gói */}
          <Scene from={st(8)} to={en(8)}>
            <Cua url="claude.ai" win={[[st(8), 0.98, 0, 0, 0, 0], [st(8) + 30, 1, 0, 0, 0, 0]]} cam={[[st(8), 1, 720, 405], [at(8, 'Nhãn') - 8, 1, 720, 405], [at(8, 'Nhãn') + 16, 1.75, 780, 520]]} cur={[[st(8) + 4, 900, 600], [at(8, 'Nhãn') + 6, 800, 462]]} clicks={[]} spots={[]}><Anh src="bai14/01.jpg" y={-40} h={1664} /></Cua>
            <div style={{position: 'absolute', left: 130, top: 190, width: 560, display: 'flex', flexDirection: 'column', gap: 20}}>
              <The a={at(8, 'Free')} c={TEAL} t="Free" s="Haiku, Sonnet" size={42} ss={36} />
              <The a={at(8, 'Opus')} c={TIM} t="Pro trở lên" s="thêm Opus" size={42} ss={36} />
              <The a={at(8, 'Fable')} c={RED} t="Max, Ultra" s="có sẵn Fable" size={42} ss={36} />
              <The a={at(8, 'Pro', 1)} c={CAM} t="Pro muốn dùng Fable" s="trả bằng tín dụng thêm" size={38} ss={34} />
            </div>
          </Scene>

          {/* 9 gói */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Chọn gói theo <span style={{color: U.teal}}>số lần bạn bị chặn</span></H1></div>
            {([['Free', '$0', 'Để học, gần hết khóa này', '#7a8594', at(9, 'Free')], ['Pro', '$20', 'Dùng mỗi ngày', TEAL, at(9, 'Pro')], ['Max', '$100', 'Dùng cả ngày, gấp 5 lần Pro', BLU, at(9, 'Max')], ['Ultra', '$200', 'Việc rất dài, rất nặng', TIM, at(9, 'Ultra')], ['Team', '$25', 'Nhóm từ 2 người, giá mỗi người', CAM, at(9, 'Nhóm')]] as const).map(([t, g, s, c, a], i) => <div key={t} style={{position: 'absolute', left: 120 + i * 342, top: 190, width: 312, height: 500, boxSizing: 'border-box', padding: '36px 22px', borderRadius: 30, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', opacity: V(f, st(9) + 8 + i * 4) * (0.3 + 0.7 * V(f, a)), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={52} c={c}>{t}</H1><H1 size={72} style={{marginTop: 24}}>{g}</H1><Nho size={26}>mỗi tháng</Nho><div style={{marginTop: 30}}><H1 size={36} c={U.ink}>{s}</H1></div></div>)}
            <Vien at={at(9, 'Giá')} x={960} y={778} c="#0e1628" size={38}>Giá trả theo tháng, đọc ngày 25/11/2026 ở claude.com/pricing. Xem lại trước khi mua</Vien>
          </Scene>

          {/* 10 usage */}
          <Scene from={st(10)} to={en(10)}>
            <Cua url="claude.ai" win={[[st(10), 0.98, 0, 0, 0, 0], [st(10) + 30, 1, 0, 0, 0, 0]]} cam={[[st(10), 1.5, 820, 250], [at(10, 'Vào') - 4, 1.5, 820, 250], [at(10, 'Vào') + 14, 1.25, 640, 300], [at(10, 'thấy') + 4, 1.45, 800, 260]]} cur={[[st(10) + 4, 900, 500], [at(10, 'Usage') + 2, 310, 192], [at(10, 'cả') + 6, 900, 300]]} clicks={[at(10, 'Usage') + 4]} spots={[]}><Anh src="bai14/02.jpg" y={-40} /></Cua>
            <div style={{position: 'absolute', left: 130, top: 640, display: 'flex', gap: 22}}><Dau a={at(10, 'phiên')} c={BLU} size={38}>⏱ Phiên: làm mới sau 5 giờ</Dau><Dau a={at(10, 'tuần')} c={TIM} size={38}>📅 Hạn mức tuần</Dau></div>
            <div style={{position: 'absolute', left: 130, top: 740, display: 'flex', gap: 22}}>{([['🌐 Web', at(10, 'Web')], ['💻 Máy tính', at(10, 'máy')], ['⌨️ Claude Code', at(10, 'Claude')]] as const).map(([t, a]) => <Dau key={t} a={a} c={CAM} size={38}>{t}</Dau>)}<Dau a={at(10, 'chung')} c="#0e1628" size={38}>= tính chung</Dau></div>
          </Scene>

          {/* 11 không giới hạn */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Không gói nào là <span style={{color: RED}}>không giới hạn</span></H1></div>
            <TheTo x={120} y={230} w={540} h={500} from={st(11) + 8} a={at(11, 'Max')} c={BLU} e="⏳" t="Max" s={<>Vẫn có hạn mức <b>phiên</b> và <b>tuần</b></>} size={60} es={130} />
            <TheTo x={690} y={230} w={540} h={500} from={st(11) + 12} a={at(11, 'Ultra')} c={TIM} e="✅" t="Ultra" s={<>Tài khoản đã xác minh: bỏ hạn mức <b>5 giờ</b><br />Vẫn còn hạn mức <b>tuần</b></>} size={60} es={130} />
            <TheTo x={1260} y={230} w={540} h={500} from={st(11) + 16} a={at(11, 'Riêng')} c={RED} e="🚀" t="Fable" s={<>Tối đa <b>một nửa</b> hạn mức tuần</>} size={60} es={130} />
          </Scene>

          {/* 12 năm thứ ngốn */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={56}>Năm thứ <span style={{color: RED}}>ngốn hạn mức</span></H1></div>
            {([['🧵', 'Trò chuyện dài', RED, at(12, 'cuộc')], ['📚', 'File to', CAM, at(12, 'File')], ['🌐', 'Công cụ: tìm web, Research', BLU, at(12, 'Công')], ['🚚', 'Model mạnh', TIM, at(12, 'Model')], ['🎚️', 'Mức nỗ lực cao', TEAL, at(12, 'nỗ')]] as const).map(([e, t, c, a], i) => <TheTo key={t} x={120 + i * 342} y={230} w={312} h={430} from={st(12) + 8 + i * 3} a={a} c={c} e={e} t={t} size={40} es={110} />)}
            <Vien at={at(12, 'Nhìn')} x={960} y={778} c="#0e1628" size={44}>Thứ nào đang chạy mà không ai cần?</Vien>
          </Scene>

          {/* 13 năm thói quen */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Năm thói quen <span style={{color: U.teal}}>giữ lượt</span></H1></div>
            {([['Việc mới', '→ mở cuộc mới', TEAL, at(13, 'Việc')], ['Gộp câu hỏi', 'Ba câu liên quan vào một tin', BLU, at(13, 'Gộp')], ['Việc nhẹ', '→ hạ model, hạ mức', CAM, at(13, 'nhẹ')], ['Kết nối', 'Tắt cái không dùng', RED, at(13, 'Tắt')], ['Project', 'Tài liệu dùng đi dùng lại: phần đã lưu sẵn, lần sau tính nhẹ hơn', TIM, at(13, 'Tài')]] as const).map(([t, x, c, a], i) => <Hang key={t} x={120} y={178 + i * 142} w={1680} h={126} from={st(13) + 6 + i * 4} a={a} c={c} n={i + 1} t={t} tw={320} size={38}>{x}</Hang>)}
          </Scene>

          {/* 14 cái đuôi */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={56}>Vì sao <span style={{color: RED}}>ba giờ chiều</span> đã hết lượt?</H1><H1 size={44} c="#7a8594" style={{marginTop: 12, opacity: V(f, at(14, 'Không'))}}>Không phải vì bạn hỏi nhiều</H1></div>
            <div style={{position: 'absolute', left: 120, top: 400, width: 1680, height: 260}}>{Array.from({length: 9}, (_, i) => { const a = at(14, 'kéo') + (8 - i) * 4; return <div key={i} style={{position: 'absolute', left: i * 125, top: 60 + 16 * Math.sin(i * 1.3 + f / 14), width: 112, height: 110, borderRadius: 20, background: '#f7c9ca', border: `4px solid ${RED}`, opacity: 0.18 + 0.82 * V(f, a), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><H1 size={30} c={RED}>Lượt {i + 1}</H1></div>; })}
              <div style={{position: 'absolute', left: 1150, top: 20, width: 530, height: 190, boxSizing: 'border-box', padding: '28px 34px', borderRadius: '34px 34px 8px 34px', background: TEAL, boxShadow: '0 24px 60px rgba(20,40,80,0.25)', transform: `scale(${S(f, at(14, 'mỗi'))})`, opacity: V(f, at(14, 'mỗi')), display: 'flex', alignItems: 'center'}}><H1 size={40} c="#fff">Bánh mì để tủ lạnh được mấy ngày?</H1></div></div>
            <Vien at={at(14, 'kéo')} x={960} y={770} c="#0e1628" size={48}>Một câu hỏi kéo theo cả buổi sáng phía sau nó</Vien>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Mở Usage', 'Ghi phần trăm bây giờ', at(15, 'Một')], ['Một việc lặp lại, thử Haiku', 'So với model quen dùng', at(15, 'Hai')], ['Việc mới, mở cuộc mới', 'Chiều xem lại phần trăm', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 15: Khi câu trả lời chưa đạt" chu={at(15, 'lăm')} ghi={<>Số đo chạy thật ngày 25/11/2026 qua Claude Code (Haiku, Sonnet, Opus 5.5), tiền quy theo giá API do công cụ báo; ít lần đo, đừng suy ra mọi việc.<br />Giá, hạn mức, model theo gói: claude.com/pricing và trang hỗ trợ của Anthropic, đọc 25/11/2026. Ảnh menu chụp cuối tháng 10/2026. Tên, số tiền trong ví dụ là hư cấu.</>} />
          </Scene>

          <Buoc at={st(2) + 4} out={en(2) - 6} n="!" text="Vì sao hết lượt" />
          <Buoc at={st(3) + 4} out={en(6) - 6} n="1" text="Đo model" />
          <Buoc at={st(7) + 4} out={en(7) - 6} n="2" text="Cách chọn" />
          <Buoc at={st(8) + 4} out={en(9) - 6} n="3" text="Chọn gói" />
          <Buoc at={st(10) + 4} out={en(11) - 6} n="4" text="Hạn mức" />
          <Buoc at={st(12) + 4} out={en(14) - 6} n="5" text="Giữ lượt" />
          {/* CANH-MOI: cảnh 3 của bản 2: model như chọn xe */}
          <Scene from={st0(3)} to={en0(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st0(3) + 4)}}><H1 size={56}>Dễ nhớ: model như <span style={{color: TEAL}}>chọn xe</span></H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', gap: 40, justifyContent: 'center', fontFamily: FONT}}>
              {([['🛵', 'Xe máy', 'Việc nhỏ: nhanh, rẻ', TEAL, at0(3, 'máy')], ['🚗', 'Ô tô', 'Việc vừa', BLU, at0(3, 'máy') + 12], ['🚚', 'Xe tải', 'Việc nặng mới cần', CAM, at0(3, 'tải')]] as const).map(([ic, t, d, c, a]) => (
                <div key={t} style={{width: 420, padding: '30px 0', borderRadius: 26, background: '#fff', borderTop: `8px solid ${c}`, boxShadow: '0 16px 40px rgba(20,40,80,0.10)', textAlign: 'center', opacity: V(f, a), transform: `scale(${S(f, a)})`}}>
                  <div style={{fontSize: 100}}>{ic}</div><div style={{fontSize: 46, fontWeight: 800, color: '#16181d', marginTop: 6}}>{t}</div><div style={{fontSize: 32, fontWeight: 700, color: c, marginTop: 6}}>{d}</div>
                </div>
              ))}
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 660, textAlign: 'center', fontFamily: FONT, opacity: V(f, at0(3, 'Gói')), transform: `translateY(${(1 - V(f, at0(3, 'Gói'))) * 30}px)`}}>
              <div style={{display: 'inline-block', padding: '20px 44px', borderRadius: 24, background: '#fff', border: `4px solid ${TIM}`}}>
                <span style={{fontSize: 40, fontWeight: 800, color: TIM}}>Gói = thuê bao: </span><span style={{fontSize: 38, fontWeight: 700, color: '#16181d'}}>có những xe nào, đi được bao nhiêu</span>
              </div>
            </div>
          </Scene>
          {/* cảnh 16 của bản 2: áp dụng (ảnh trang Usage có sẵn của bài) */}
          <Scene from={st0(16)} to={en0(16)}>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, st0(16) + 4)}}><H1 size={52}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, width: 880, height: 341, borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.16)', opacity: V(f, st0(16) + 8)}}>
              <Img src={staticFile('bai14/02.jpg')} style={{position: 'absolute', width: 1584, left: -462, top: -110}} />
            </div>
            <div style={{position: 'absolute', left: 1060, right: 100, top: 200, display: 'flex', flexDirection: 'column', gap: 20, fontFamily: FONT}}>
              {([['1', 'Ghi 5 việc hay giao', 'việc của chính bạn', at0(16, 'ghi')], ['2', 'Đánh dấu từng việc', 'đi xe máy hay cần ô tô', at0(16, 'đánh')], ['3', 'Theo dõi Usage 1 tuần', 'rồi mới quyết định nâng gói', at0(16, 'Usage')]] as const).map(([n, t, s2, a]) => (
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
void Hoi; void So;
