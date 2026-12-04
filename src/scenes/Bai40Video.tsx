// Nâng cao bài 18 "Bốn tình huống Việt Nam": báo cáo tuần, xếp ca, lịch nội dung, quy định nội bộ. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {cl} from '../lib/anim';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Khoi, S, To, V} from './Khung';
import {Bang, BLU, CAM, D, Hang, Ket, RED, TEAL, The, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo40.json';
import tlJ from '../timeline40.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Tổng che', 1, 2], ['Báo cáo tuần', 3, 4], ['Xếp ca', 5, 7], ['Nội dung', 8, 8], ['Quy định', 9, 11], ['Mã hóa, đo', 12, 13], ['Tự làm', 14, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};
const LICH = [['PG03', 'PG06', 'PG01', 'PG05', 'PG03', 'PG02'], ['PG01', 'PG03', 'PG06', 'PG02', 'PG06', 'PG05'], ['PG02', 'PG05', 'PG03', 'PG03', 'PG01', 'PG03'], ['PG04', 'PG02', 'PG05', 'PG06', 'PG05', 'PG02'], ['PG05', 'PG01', 'PG06', 'PG04', 'PG04', 'PG04'], ['PG06', 'PG04', 'PG04', 'PG01', 'PG02', 'PG01']] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai40Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 tổng che */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={18} khoa="Kỹ năng dùng Claude: nâng cao" t="Bốn tình huống Việt Nam" />
            <div style={{position: 'absolute', left: 120, top: 230, width: 700, height: 520, borderRadius: 36, background: '#fff', borderTop: `16px solid ${TEAL}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 90, boxSizing: 'border-box', opacity: V(f, 8)}}><Nho size={40} c={U.ink}>Tổng doanh số tuần</Nho><H1 size={100}>174,6 triệu</H1><H1 size={80} c={TEAL} style={{opacity: V(f, at(1, 'tăng'))}}>+0,5%</H1></div>
            <div style={{position: 'absolute', left: 900, top: 230, width: 900, height: 520, display: 'flex', alignItems: 'center', justifyContent: 'space-around', opacity: V(f, at(1, 'Nhưng'))}}>{([['Quận 3', 12.3, TEAL], ['Gò Vấp', 8.5, TEAL], ['Thủ Đức', -19.1, RED]] as const).map(([t, n, c], i) => { const g = interpolate(f, [at(1, 'Nhưng') + i * 6, at(1, 'Nhưng') + i * 6 + 18], [0, 1], cl); return <div key={t} style={{position: 'relative', width: 240, height: 520}}><div style={{position: 'absolute', left: 40, width: 160, height: Math.abs(n) * 12 * g, background: c, borderRadius: 16, ...(n > 0 ? {bottom: 270} : {top: 250})}} /><div style={{position: 'absolute', left: -20, right: -20, textAlign: 'center', ...(n > 0 ? {top: 270} : {top: 190})}}><H1 size={38}>{t}</H1></div><div style={{position: 'absolute', left: -20, right: -20, textAlign: 'center', ...(n > 0 ? {top: 320} : {top: 490})}}><H1 size={46} c={c}>{n > 0 ? '+' : '−'}{String(Math.abs(n)).replace('.', ',')}%</H1></div></div>; })}</div>
          </Scene>

          {/* 2 thủ đức */}
          <Scene from={st(2)} to={en(2)}>
            <Khoi x={120} y={110} w={1680} h={250} at={st(2) + 4} c={RED}><div style={{...T, fontSize: 40}}>“⚠️ <b>Thủ Đức</b>: <To a={at(2, 'giảm')} c={RED}>doanh số giảm 19,1%</To> (vượt ngưỡng 15%) và <To a={at(2, 'nơi')} c={CAM}>giảm giá chiếm 12,8% doanh thu</To> (vượt ngưỡng 10%).”</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 440, display: 'flex', gap: 60}}><The a={at(2, 'Hỏi')} c="#7a8594" t="Hỏi gọn: cũng thấy" s="“Thủ Đức sụt mạnh (…)”" size={50} ss={38} style={{width: 810, height: 190, boxSizing: 'border-box'}} /><The a={at(2, 'viết')} c={TEAL} t="Ghi ngưỡng 15%" s="Tuần nào cũng thấy" size={50} ss={38} style={{width: 810, height: 190, boxSizing: 'border-box'}} /></div>
          </Scene>

          {/* 3 case 4 */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Case 4: <span style={{color: TEAL}}>báo cáo tuần</span></H1></div>
            <Hang x={120} y={176} w={1680} h={118} from={st(3) + 2} a={at(3, 'Ba')} c={BLU} n="1" t="Ba dòng tóm tắt" tw={560} size={40}>Tổng, so tuần trước, điểm đáng chú ý</Hang>
            <Hang x={120} y={310} w={1680} h={118} from={st(3) + 4} a={at(3, 'bảng')} c={TIM} n="2" t="Bảng theo chi nhánh" tw={560} size={40}>Tuần này, tuần trước, chênh lệch %</Hang>
            <Hang x={120} y={444} w={1680} h={118} from={st(3) + 6} a={at(3, 'cảnh')} c={RED} n="3" t="Cảnh báo có ngưỡng" tw={560} size={40}>Giảm trên 15%, giảm giá trên 10%</Hang>
            <Hang x={120} y={578} w={1680} h={118} from={st(3) + 8} a={at(3, 'câu')} c={CAM} n="4" t="Ba câu nên hỏi" tw={560} size={40}>Đội bán hàng trả lời</Hang>
            <Vien at={at(3, 'Thiếu')} x={960} y={790} c="#0e1628" size={42}>Giảm giá tuần trước: [THIẾU DỮ LIỆU]</Vien>
          </Scene>

          {/* 4 giả định */}
          <Scene from={st(4)} to={en(4)}>
            <Khoi x={120} y={150} w={1680} h={240} at={st(4) + 4} c={CAM}><div style={{...T, fontSize: 42}}>“<b>Giả định:</b> đơn vị là VND; <To a={at(4, 'giả')} c={CAM}>tỷ lệ giảm giá = giảm giá tuần này ÷ doanh số tuần này.</To>”</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 470, display: 'flex', alignItems: 'center', gap: 22}}>{([['❓', 'Trước hay sau giảm giá?', RED, at(4, 'trước', 1)], ['🧮', 'Hỏi kế toán', CAM, at(4, 'Hỏi')], ['📤', 'Rồi mới gửi', TEAL, at(4, 'rồi')]] as const).map(([e, t, c, a], i) => <React.Fragment key={t}>{i > 0 && <H1 size={60} c="#9aa5b1" style={{opacity: V(f, a)}}>→</H1>}<div style={{width: 490, height: 280, borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 90, lineHeight: 1.15}}>{e}</div><H1 size={36} c={c}>{t}</H1></div></React.Fragment>)}</div>
          </Scene>

          {/* 5 xếp ca */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={52}>Case 1: <span style={{color: TEAL}}>xếp ca PG</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 170}}><Bang w={[240, 190, 190, 190, 190, 190, 190]} size={36} h={82} from={at(5, 'Nhờ') - 10} rows={[['', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], ['Sáng A', ...LICH[0]], ['Sáng B', ...LICH[1]], ['Sáng C', ...LICH[2]], ['Chiều A', ...LICH[3]], ['Chiều B', ...LICH[4]], ['Chiều C', ...LICH[5]]]} /></div>
            <div style={{position: 'absolute', left: 1530, top: 200, width: 290, textAlign: 'center'}}><div style={{opacity: V(f, at(5, 'Sáu'))}}><H1 size={90} c={BLU}>6</H1><H1 size={40}>người</H1></div><div style={{marginTop: 20, opacity: V(f, at(5, 'ba'))}}><H1 size={90} c={CAM}>36</H1><H1 size={40}>ca</H1></div><div style={{marginTop: 20, opacity: V(f, at(5, 'tối'))}}><H1 size={90} c={RED}>≤ 6</H1><H1 size={40}>ca mỗi người</H1></div></div>
            <Vien at={at(5, 'dò')} x={800} y={820} c={U.teal} size={44}>✓ Dò lại: 0 ca sai</Vien>
          </Scene>

          {/* 6 bảng kiểm */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={54}>Bảng kiểm <span style={{color: TEAL}}>để làm gì?</span></H1></div>
            <Khoi x={120} y={190} w={1680} h={300} at={at(6, 'Bản')} c={TEAL}><div style={{...T, fontSize: 42}}>“- <b><To a={at(6, 'đủ')} c={TEAL}>Đủ người</To>, nhưng <To a={at(6, 'không')} c={CAM}>không còn dư.</To></b> 6 người × 6 ca = 36 ca (…) <To a={at(6, 'một')} c={RED}>chỉ cần một người nghỉ đột xuất là thiếu ngay ca.</To>”</div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 13}}>{Array.from({length: 36}, (_, i) => <div key={i} style={{width: 34, height: 90, borderRadius: 8, background: i >= 30 && f > at(6, 'một') ? RED + '33' : TEAL, border: i >= 30 && f > at(6, 'một') ? `4px dashed ${RED}` : 'none', boxSizing: 'border-box', opacity: V(f, at(6, 'đủ') + i)}} />)}</div>
            <Vien at={at(6, 'thiếu')} x={960} y={750} c={RED} size={46}>Thiếu 6 ca ngay</Vien>
          </Scene>

          {/* 7 ca đôi */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 170, display: 'flex', gap: 60}}>{([['PG06', 'Thứ Tư', at(7, 'hai', 1)], ['PG02', 'Thứ Bảy', at(7, 'hai', 1) + 8]] as const).map(([t, d, a]) => <div key={t} style={{width: 810, height: 380, borderRadius: 36, background: '#fff', borderTop: `16px solid ${CAM}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 50, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={80} c={CAM}>{t}</H1><H1 size={50}>{d}</H1><H1 size={60} style={{marginTop: 10}}>☀️ + 🌙 cả hai ca</H1></div>)}</div>
            <Vien at={at(7, 'Bạn')} x={960} y={690} c="#0e1628" size={52}>Bạn duyệt, không phải Claude</Vien>
          </Scene>

          {/* 8 lịch nội dung */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Case 2: <span style={{color: TEAL}}>lịch nội dung tuần</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180}}><Bang w={[280, 340, 440, 620]} size={42} h={100} from={at(8, 'Bảng') - 6} rows={[['Ngày', 'Kênh', 'Mục tiêu', 'Tiêu đề'], ['T2', 'Facebook', '…', '…'], ['T4', 'Zalo OA', '…', '…']]} noi={[[0, 0, at(8, 'ngày'), BLU], [0, 1, at(8, 'kênh'), TIM], [0, 2, at(8, 'mục'), CAM], [0, 3, at(8, 'tiêu', 1), TEAL]]} /></div>
            <div style={{position: 'absolute', left: 120, top: 560, display: 'flex', gap: 30}}>{([['Cam kết điều trị', at(8, 'cam')], ['“Tốt nhất”', at(8, 'tốt')], ['“Số 1”', at(8, 'số')]] as const).map(([t, a]) => <div key={t} style={{width: 540, height: 170, borderRadius: 30, background: '#fff', border: `6px solid ${RED}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={50} c={RED}>✗ {t}</H1></div>)}</div>
          </Scene>

          {/* 9 quy định */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Case 3: <span style={{color: TEAL}}>dự thảo quy định</span></H1></div>
            <Khoi x={120} y={176} w={1100} h={580} at={at(9, 'soạn')} c={BLU} dx={-30}><div style={{...T, fontSize: 36}}>“<b>Điều 1. Phép năm</b> <To a={at(9, 'số')} c={BLU}>(Điều 113, 114)</To><D mt={8}>1. Làm đủ 12 tháng: 12 ngày/năm hưởng nguyên lương (…)</D><D mt={14}><b>Điều 3. Làm thêm giờ</b> <To a={at(9, 'số') + 8} c={BLU}>(Điều 98, 107)</To> (…)</D><D mt={14}><b><To a={at(9, 'pháp')} c={CAM}>Pháp chế kiểm tra:</To></b> 1. Số điều, khoản trích dẫn (…) 3. Ngành phần mềm có áp dụng trần 300 giờ/năm (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1270, top: 220, width: 530, textAlign: 'center'}}><div style={{opacity: V(f, at(9, 'hai'))}}><H1 size={110} c={TEAL}>2/2</H1><H1 size={40}>có số điều luật</H1><H1 size={40}>có mục cần kiểm</H1></div></div>
          </Scene>

          {/* 10 40 và 60 */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 150, display: 'flex', gap: 60}}>{([['Cả hai bản ghi', '40 giờ/tháng', 'Tối đa làm thêm', CAM, at(10, 'bốn')], ['Nghị quyết 17/2022', '60 giờ/tháng', 'Một số trường hợp', RED, at(10, 'sáu')]] as const).map(([t, n, s, c, a]) => <div key={t} style={{width: 810, height: 400, borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 56, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={46}>{t}</H1><H1 size={96} c={c}>{n}</H1><Nho size={40} c={U.ink}>{s}</Nho></div>)}</div>
            <Vien at={at(10, 'Không', 1)} x={960} y={690} c="#0e1628" size={52}>Không bản nào nhắc</Vien>
          </Scene>

          {/* 11 ba lớp */}
          <Scene from={st(11)} to={en(11)}>
            <TheTo x={120} y={130} w={540} h={440} from={st(11) + 4} a={at(11, 'AI')} c={BLU} e="🤖" t="AI soạn" s="Luôn là dự thảo" size={54} es={140} />
            <TheTo x={690} y={130} w={540} h={440} from={st(11) + 8} a={at(11, 'văn')} c={CAM} e="📜" t="Văn bản gốc" s="Số điều, con số, còn hiệu lực" size={54} es={140} />
            <TheTo x={1260} y={130} w={540} h={440} from={st(11) + 12} a={at(11, 'người')} c={TEAL} e="⚖️" t="Người duyệt" s="Có chuyên môn" size={54} es={140} />
            <Vien at={at(11, 'Từng')} x={960} y={710} c={RED} size={50}>Kiểm từng số điều, từng con số</Vien>
          </Scene>

          {/* 12 mã hóa */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 190, display: 'flex', alignItems: 'center', gap: 70}}>{([['Nguyễn Thị Lan', 'PG01', at(12, 'PG')], ['Trần Văn Minh', 'KH01', at(12, 'khách')]] as const).map(([t, m, a]) => <div key={t} style={{width: 800, height: 400, borderRadius: 36, background: '#fff', borderTop: `16px solid ${TEAL}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 70, boxSizing: 'border-box', opacity: V(f, a - 10)}}><H1 size={54} c="#9aa5b1" style={{textDecoration: f > a ? 'line-through' : undefined}}>{t}</H1><H1 size={60} c="#9aa5b1">↓</H1><H1 size={100} c={TEAL} style={{opacity: V(f, a)}}>{m}</H1></div>)}</div>
            <Vien at={at(12, 'Khỏi')} x={960} y={730} c="#0e1628" size={48}>Khỏi phải nhớ che sau</Vien>
          </Scene>

          {/* 13 đo */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 200, display: 'flex', alignItems: 'center', gap: 40}}>{([['1️⃣', 'Một case, một tuần', BLU, at(13, 'một')], ['✋', 'Giờ làm tay', CAM, at(13, 'tay')], ['🤖', 'Giờ với Claude + kiểm', TEAL, at(13, 'Claude')]] as const).map(([e, t, c, a]) => <div key={t} style={{width: 533, height: 360, borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 56, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 120, lineHeight: 1.15}}>{e}</div><H1 size={44} c={c}>{t}</H1></div>)}</div>
            <Vien at={at(13, 'Con')} x={960} y={700} c="#0e1628" size={50}>Con số của bạn mới là thật</Vien>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Chọn một case', 'Dùng trong một tuần', at(14, 'Một')], ['Thêm bảng kiểm', 'Hoặc ngưỡng cảnh báo', at(14, 'Hai')], ['Đối chiếu ba chỗ', 'Với bản gốc', at(14, 'Ba')]]} hen={at(14, 'Hẹn')} tiep="Bài 19: xử lý sự cố" chu={at(14, 'xử')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)): dự thảo quy định chạy hai lần, còn lại một lần. Số liệu, tên người là giả.<br />Không phải tư vấn pháp lý: đối chiếu văn bản gốc còn hiệu lực trước khi dùng.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(4) - 6} n="4" text="Báo cáo tuần" />
          <Buoc at={st(5) + 4} out={en(6) - 6} n="1" text="Xếp ca" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="2" text="Nội dung" />
          <Buoc at={st(9) + 4} out={en(9) - 6} n="3" text="Quy định" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
