// Nâng cao bài 5 "Docs và Slides": phiếu báo cáo, sửa từng phần, tiêu đề kết luận, đối chiếu trước khi gửi. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, Bang, BLU, CAM, D, Dau, Gach, Hang, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo27.json';
import tlJ from '../timeline27.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Tìm chỗ sai', 1, 2], ['Phiếu báo cáo', 3, 5], ['Sửa', 6, 7], ['Slide', 8, 10], ['Đối chiếu', 11, 12], ['Gửi', 13, 14], ['Tự làm', 15, 15]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};
// Khung slide mô phỏng: tiêu đề và vài dòng.
const Sl: React.FC<{x: number; y: number; w: number; h: number; a: number; n: number; t: React.ReactNode; c: string; size?: number; ghi?: React.ReactNode}> = ({x, y, w, h, a, n, t, c, size = 42, ghi}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', padding: '30px 36px', borderRadius: 18, background: '#fff', borderLeft: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.18)', opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><Nho size={26}>Slide {n}</Nho><H1 size={size} c={c} style={{lineHeight: 1.2, marginTop: 8}}>{t}</H1><div style={{marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12}}>{[0.9, 0.75, 0.82].map((k, i) => <div key={i} style={{width: `${k * 100}%`, height: 14, borderRadius: 7, background: '#e6eaf0'}} />)}</div>{ghi}</div>; };

export type VideoProps = {mcDebug?: boolean};
export const Bai27Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 báo cáo cài lỗi */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={5} khoa="Kỹ năng dùng Claude: nâng cao" t="Docs và Slides" />
            <Khoi x={120} y={206} w={1140} h={560} at={10} c={BLU} dx={-30}><Nho size={28}>Báo cáo mẫu, cài sẵn lỗi</Nho><div style={{...T, fontSize: 40, lineHeight: 1.6, marginTop: 12}}>Tháng 10 tiệm đạt <b>36,8 triệu</b>, bằng 96,8% mục tiêu 38 triệu. Zalo tăng 20% nhờ tin nhắn chào sáng. Facebook giảm 14,3% do thuật toán thay đổi. Giao qua app ước 4 triệu. Kế hoạch tháng 11: [CẦN ĐIỀN].</div></Khoi>
            <div style={{position: 'absolute', left: 1310, top: 230, width: 490, display: 'flex', flexDirection: 'column', gap: 28}}><The a={at(1, 'bịa')} c={RED} t="1 nguyên nhân bịa" size={42} /><The a={at(1, 'quá')} c={CAM} t="1 nguyên nhân nói quá" size={42} /><The a={at(1, 'số')} c={TIM} t="1 con số không có trong file" size={42} /></div>
            <Vien at={at(1, 'Bạn')} x={1555} y={800} c="#0e1628" size={48}>Tìm được không?</Vien>
          </Scene>

          {/* 2 hai công cụ */}
          <Scene from={st(2)} to={en(2)}>
            <TheTo x={120} y={130} w={810} h={440} from={st(2) + 4} a={at(2, 'Docs')} c={BLU} e="📝" t="Docs" s="Tài liệu nhiều người cùng sửa" size={60} es={130} />
            <TheTo x={990} y={130} w={810} h={440} from={st(2) + 8} a={at(2, 'Slides')} c={CAM} e="📊" t="Slides" s="Bộ trình chiếu dựng từ ghi chú" size={60} es={130} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 50}}><Dau a={at(2, 'Gói')} c={TEAL} size={46}>Gói nào cũng có, kể cả Free</Dau><Dau a={at(2, 'Gõ')} c="#0e1628" size={46}>Gõ /docs</Dau></div>
          </Scene>

          {/* 3 phiếu */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Phiếu <span style={{color: U.teal}}>bốn phần</span></H1></div>
            <Khoi x={120} y={176} w={1200} h={620} at={st(3) + 6} c={TIM} dx={-30}><Hoi size={34}><To a={at(3, 'Bối')} c={BLU}>Bối cảnh: Tôi là trưởng phòng kinh doanh của tiệm bánh Hạt Lành. Người đọc là ban giám đốc, đọc trên điện thoại trước họp.</To><br /><To a={at(3, 'File')} c={TIM}>Đính kèm: doanh-so-T10-2026.csv, ghi-chu-giao-ban.txt</To><br /><To a={at(3, 'Khung')} c={CAM}>Các phần: Tóm tắt 5 dòng; Kết quả so với mục tiêu; Kênh nổi bật; Vấn đề và nguyên nhân; Kế hoạch tháng sau.</To><br /><To a={at(3, 'luật')} c={RED}>Mọi con số lấy từ file. Không có thì ghi [CẦN BỔ SUNG], không tự ước tính.</To></Hoi></Khoi>
            <div style={{position: 'absolute', left: 1370, top: 190, width: 430, display: 'flex', flexDirection: 'column', gap: 24}}>{([['1. Bối cảnh', BLU, at(3, 'Bối')], ['2. File', TIM, at(3, 'File')], ['3. Khung', CAM, at(3, 'Khung')], ['4. Luật', RED, at(3, 'luật')]] as const).map(([t, c, a]) => <The key={t} a={a} c={c} t={t} size={46} style={{height: 126, boxSizing: 'border-box', display: 'flex', alignItems: 'center'}} />)}</div>
          </Scene>

          {/* 4 so hai bản */}
          <Scene from={st(4)} to={en(4)}>
            <Khoi x={120} y={76} w={830} h={680} at={at(4, 'Nhờ')} c={RED} dx={-30}><H1 size={42} c={RED}>Một câu: 519 chữ</H1><div style={{marginTop: 18, transform: 'scale(0.96)', transformOrigin: '0 0', opacity: V(f, at(4, 'bảng'))}}><Bang w={[104, 138, 138, 134, 92, 62, 104]} size={18} h={56} from={at(4, 'bảng')} rows={[['Kênh', 'T10', 'T9', 'Lệch', '%', 'Đơn', 'TB/đơn'], ['Tại tiệm', '18.450.000', '17.200.000', '+1.250.000', '+7,3%', '312', '~59.100'], ['Zalo', '9.120.000', '7.600.000', '+1.520.000', '+20,0%', '141', '~64.700'], ['Facebook', '5.230.000', '6.100.000', '-870.000', '-14,3%', '88', '~59.400'], ['App', 'chưa có', '4.050.000', '-', '-', '-', '-']]} /></div><div style={{...T, fontSize: 28, marginTop: 14}}>(…) tương đương 86,3% mục tiêu 38 triệu đồng. (…) Cơ cấu doanh thu 3 kênh trong T10: tại tiệm 56,3%, Zalo 27,8%, Facebook 15,9%. (…)</div></Khoi>
            <Khoi x={990} y={76} w={810} h={680} at={at(4, 'Có')} c={TEAL} dx={30}><H1 size={42} c={TEAL}>Có phiếu: 332 chữ, 5 phần</H1><div style={{...T, fontSize: 31, marginTop: 14}}><b>1. Tóm tắt</b><br />• Ba kênh có số liệu đạt 32,8 triệu đồng, bằng 86,3% mục tiêu 38 triệu.<br />• Kênh giao qua app chưa có số T10 nên chưa kết luận được tổng doanh thu <To a={at(4, 'Chỗ')} c={YEL} k={0.5}>[CẦN BỔ SUNG]</To>.<br />• Zalo tăng mạnh nhất, +20,0% so với T9, sau khi bật tin nhắn chào sáng.<br />• Facebook giảm 14,3%, chưa rõ nguyên nhân. (…)<D mt={12}><b>2.</b> (…) <b>3.</b> (…) <b>4.</b> (…) <b>5. Kế hoạch tháng sau</b><br />• Mục tiêu T11: <To a={at(4, 'Chỗ')} c={YEL} k={0.5}>[CẦN BỔ SUNG]</To>.</D></div></Khoi>
            <Vien at={at(4, 'đọc')} x={960} y={824} c="#0e1628" size={40}>Gọn để đọc trên điện thoại</Vien>
          </Scene>

          {/* 5 công bằng */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={58}>Công bằng mà nói</H1></div>
            <div style={{position: 'absolute', left: 360, top: 230, width: 1200, textAlign: 'center', opacity: V(f, at(5, 'bản'))}}><Dau a={at(5, 'bản')} c="#7a8594" size={46}>Bản một câu cũng không bịa số</Dau></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 350, textAlign: 'center', opacity: V(f, at(5, 'Vậy'))}}><H1 size={54} c={TEAL}>Phiếu hơn ở đâu?</H1></div>
            <div style={{position: 'absolute', left: 120, top: 480, display: 'flex', gap: 30}}>{([['👤', 'Đúng người đọc', BLU, at(5, 'đúng')], ['🧩', 'Đúng khuôn', CAM, at(5, 'đúng', 1)], ['🔁', 'Lần nào cũng thế', TEAL, at(5, 'lần')]] as const).map(([e, t, c, a]) => <div key={t} style={{width: 540, height: 260, borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 34, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 90, lineHeight: 1.1}}>{e}</div><H1 size={46} c={c}>{t}</H1></div>)}</div>
          </Scene>

          {/* 6 bình luận */}
          <Scene from={st(6)} to={en(6)}>
            <Cua url="claude.ai" win={[[st(6), 0.98, 0, 0, 0, 0], [st(6) + 30, 1, 0, 0, 0, 0]]} cam={[[st(6), 1, 720, 405], [at(6, 'chỗ') - 4, 1, 720, 405], [at(6, 'chỗ') + 16, 1.5, 1060, 460]]} cur={[[st(6) + 4, 900, 620], [at(6, 'chỗ') + 10, 1160, 580]]} clicks={[]} spots={[]}><Anh src="bai27/01.jpg" /></Cua>
            <div style={{position: 'absolute', left: 240, top: 690}}><Dau a={at(6, 'bình')} c={BLU} size={40}>💬 Bình luận: chỗ Claude phân vân</Dau></div>
            <div style={{position: 'absolute', left: 240, top: 780}}><Dau a={at(6, 'Đọc')} c={TEAL} size={40}>Đọc hết rồi hãy sửa</Dau></div>
          </Scene>

          {/* 7 bốn kiểu sửa */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bốn kiểu <span style={{color: U.teal}}>sửa</span></H1></div>
            {([['Một con số', 'Gõ thẳng vào tài liệu', BLU, at(7, 'Một'), at(7, 'gõ')], ['Một đoạn', 'Bôi đen → Edit with Claude', CAM, at(7, 'Một', 1), at(7, 'bôi')], ['Nhiều người góp ý', 'Bình luận, nhắc @Claude', TIM, at(7, 'Nhiều'), at(7, 'bình')], ['Đổi cả khung', 'Nhắn trong trò chuyện', TEAL, at(7, 'Đổi'), at(7, 'nhắn')]] as const).map(([t, s, c, a, b], i) => <Hang key={t} x={120} y={176 + i * 166} w={1680} h={142} from={st(7) + 6 + i * 3} a={a} c={c} n={String(i + 1)} t={t} tw={540} size={42}><H1 size={42} c={c} style={{opacity: V(f, b)}}>→ {s}</H1></Hang>)}
          </Scene>

          {/* 8 tiêu đề nhãn */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Tiêu đề là <span style={{color: RED}}>nhãn</span></H1></div>
            <Sl x={120} y={190} w={540} h={360} a={at(8, 'Tổng')} n={1} t="Tổng quan T10" c={RED} size={48} />
            <Sl x={690} y={190} w={540} h={360} a={at(8, 'So')} n={2} t="So với mục tiêu" c={RED} size={48} />
            <Sl x={1260} y={190} w={540} h={360} a={at(8, 'Điểm')} n={4} t="Điểm sáng, Zalo" c={RED} size={48} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', opacity: V(f, at(8, 'Người'))}}><div style={{fontSize: 110, lineHeight: 1.1}}>🤔</div><H1 size={52}>Chưa biết gì cả</H1></div>
          </Scene>

          {/* 9 tiêu đề kết luận */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 80, whiteSpace: 'nowrap'}}><Hoi size={32}>(…) <To a={at(9, 'tiêu')} c={TEAL}>Tiêu đề mỗi slide là một câu kết luận có số, không phải nhãn.</To></Hoi></div>
            <Sl x={120} y={190} w={825} h={420} a={at(9, 'Zalo')} n={3} t="Zalo tăng 20% lên 9,12 triệu sau khi bật tin nhắn chào sáng" c={TEAL} size={46} />
            <Sl x={975} y={190} w={825} h={420} a={at(9, 'Facebook')} n={4} t="Facebook giảm 14,3% xuống 5,23 triệu, chưa rõ nguyên nhân" c={CAM} size={46} />
            <Vien at={at(9, 'Chỉ')} x={960} y={726} c="#0e1628" size={50}>Chỉ đọc tiêu đề đã hiểu</Vien>
          </Scene>

          {/* 10 nguồn */}
          <Scene from={st(10)} to={en(10)}>
            <Sl x={260} y={120} w={1400} h={520} a={st(10) + 4} n={3} t="Zalo tăng 20% lên 9,12 triệu sau khi bật tin nhắn chào sáng" c={TEAL} size={54} ghi={<div style={{position: 'absolute', left: 36, bottom: 30, padding: '8px 18px', borderRadius: 12, background: f >= at(10, 'nguồn') ? YEL : 'transparent', opacity: V(f, at(10, 'ghi')), fontFamily: SERIF, fontStyle: 'italic', fontSize: 34, color: U.ink}}>Nguồn: doanh-so-T10-2026.csv (dòng Zalo); ghi-chu-giao-ban.txt</div>} />
            <Vien at={at(10, 'Ai')} x={960} y={740} c="#0e1628" size={46}>“Số này đâu ra?” → chỉ ngay được file</Vien>
          </Scene>

          {/* 11 đối chiếu */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 64, width: 1680}}><Hoi size={30}>Đây là báo cáo sắp gửi. Tìm hết chỗ [CẦN BỔ SUNG], [CẦN ĐIỀN], và <To a={at(11, 'đối')} c={TEAL}>đối chiếu từng con số với file gốc; liệt kê chỗ lệch. Không sửa.</To></Hoi></div>
            <Khoi x={120} y={210} w={760} h={560} at={st(11) + 10} c={BLU} dx={-30}><div style={{...T, fontSize: 34, lineHeight: 1.6}}>Tháng 10 tiệm đạt <To a={at(11, 'Doanh')} c={RED}>36,8 triệu</To>, bằng <To a={at(11, 'Doanh') + 8} c={RED}>96,8%</To> mục tiêu 38 triệu. Zalo tăng 20% nhờ tin nhắn chào sáng. Facebook giảm 14,3% <To a={at(11, 'Facebook')} c={RED}>do thuật toán thay đổi</To>. Giao qua app <To a={at(11, 'bốn', 1)} c={RED}>ước 4 triệu</To>. (…)</div></Khoi>
            <Khoi x={920} y={210} w={880} h={560} at={at(11, 'Nó')} c={TEAL} dx={30}><div style={{...T, fontSize: 31}}><b>Chỗ lệch</b><D mt={8}>1. <b>Con số 36,8 triệu không phải doanh thu thực tế.</b> Cộng ba kênh có số liệu (…) <To a={at(11, 'Doanh')} c={TEAL}>chỉ được 32.800.000</To>. (…)</D><D mt={8}>2. <b>Tỷ lệ 96,8% bị ảnh hưởng theo.</b> (…) 32,8/38 = 86,3%.</D><D mt={8}>3. <b>Nguyên nhân Facebook <To a={at(11, 'căn')} c={RED}>không có căn cứ</To>.</b> (…) ghi chú ghi “chưa rõ vì sao, chị Hà kiểm”.</D><D mt={8}>4. <b>Nguyên nhân Zalo hơi quá.</b> (…)</D></div></Khoi>
            <div style={{position: 'absolute', left: 1600, top: 790}}><Dau a={at(11, 'bốn')} c={TEAL} size={42}>4 chỗ</Dau></div>
          </Scene>

          {/* 12 nhờ và sau khi */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center'}}><H1 size={64}>Zalo tăng <span style={{color: RED}}>{f >= at(12, 'File') ? <Gach a={at(12, 'File')} mo={0.2}>nhờ</Gach> : 'nhờ'}</span> tin nhắn chào sáng?</H1></div>
            <Khoi x={420} y={290} w={1080} h={170} at={at(12, 'File')} c={TEAL}><Nho size={28}>ghi-chu-giao-ban.txt</Nho><div style={{...T, fontSize: 42}}>Zalo tăng <To a={at(12, 'sau')} c={TEAL}>sau khi bật</To> tin nhắn chào sáng.</div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center', gap: 60, alignItems: 'center', opacity: V(f, at(12, 'Tăng', 2))}}><H1 size={70} c={TEAL}>Tăng sau</H1><H1 size={80} c={RED}>≠</H1><H1 size={70} c={CAM} style={{opacity: V(f, at(12, 'nhờ', 2))}}>Tăng nhờ</H1></div>
          </Scene>

          {/* 13 xuất */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Xuất <span style={{color: U.teal}}>và chia sẻ</span></H1></div>
            {([['📧', 'Gửi khách', 'Export → PDF hoặc Word', BLU, at(13, 'gửi'), 120], ['🤝', 'Đồng nghiệp sửa tiếp', 'Share quyền sửa', TEAL, at(13, 'Đồng'), 990]] as const).map(([e, t, s, c, a, x]) => <div key={t} style={{position: 'absolute', left: x, top: 190, width: 810, height: 380, boxSizing: 'border-box', borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 110, lineHeight: 1.1}}>{e}</div><H1 size={50} c={c}>{t}</H1><H1 size={44}>{s}</H1></div>)}
            <Vien at={at(13, 'Nhớ')} x={960} y={690} c={RED} size={46}>Mở link Docs phải có tài khoản Claude</Vien>
          </Scene>

          {/* 14 ba việc */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Trước khi <span style={{color: RED}}>bấm gửi</span></H1></div>
            <TheTo x={120} y={230} w={540} h={440} from={st(14) + 6} a={at(14, 'Tìm')} c={CAM} e="🔎" t="Tìm [CẦN BỔ SUNG]" s="Không để sót chỗ nào" size={42} es={130} />
            <TheTo x={690} y={230} w={540} h={440} from={st(14) + 10} a={at(14, 'Đối')} c={TEAL} e="🧮" t="Đối chiếu số" s="Với file gốc" size={46} es={130} />
            <TheTo x={1260} y={230} w={540} h={440} from={st(14) + 14} a={at(14, 'Đổi')} c={TIM} e="✏️" t="“nhờ” → “sau khi”" s="Nếu chưa chứng minh được" size={46} es={130} />
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Soạn báo cáo tháng', 'Bằng phiếu bốn phần', at(15, 'Một')], ['Đổi tiêu đề slide', 'Thành câu kết luận', at(15, 'Hai')], ['Nhờ đối chiếu số', 'Trước khi gửi', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 6: Connectors" chu={at(15, 'nối')} ghi={<>Câu trả lời là kết quả chạy thật trong trò chuyện thường, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)); chạy một lần, phiếu bốn phần chạy hai lần.<br />Số liệu tiệm bánh và báo cáo cài lỗi là dữ liệu giả. Ảnh Docs chụp tay tháng 11/2026.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(3) - 6} n="1" text="Phiếu báo cáo" />
          <Buoc at={st(7) + 4} out={en(7) - 6} n="2" text="Sửa" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="3" text="Slide" />
          <Buoc at={st(13) + 4} out={en(14) - 6} n="4" text="Gửi" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
