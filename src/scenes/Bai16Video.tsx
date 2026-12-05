// Video bài 16 "Học một kỹ năng mới với Claude": gia sư hỏi ngược, mô tả chỗ bí, giảng lại, tìm lỗi, tự ôn. Kết quả chạy thật.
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
import {Bang, BLU, CAM, D, Dau, Gach, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, XL, YEL} from './Kho';
import voJ from '../vo16.json';
import tlJ from '../timeline16.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
// Bản 2 (05/12/2026): mã cảnh bản 1 gọi at/st/en theo số cảnh cũ; CU đổi sang số cảnh mới. Cảnh mới dùng at0/st0/en0.
const {at: at0, st: st0, en: en0} = makeTimes(vo, tl);
const CU: Record<number, number> = {1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 14, 15: 16};
const at = (i: number, w: string, n = 0) => at0(CU[i], w, n);
const st = (i: number) => st0(CU[i]);
const en = (i: number) => en0(CU[i]);
export const TOTAL = fr(tl.total);

const NAM = [['Ngày', 'Sản phẩm', 'Nhân viên', 'Số tiền'], ['05/11/2026', 'Áo thun', 'Lan', '1.200.000'], ['', '', '', ''], ['06/11/2026', 'Quần jeans', '', '850.000'], ['07/11/2026', 'Áo thun', 'Minh', '1.500.000 đ'], ['08/11/2026', 'Áo khoác', 'Lan', '2.300.000']];
const TAM = [['STT', 'Ngày', 'Nhân viên', 'Sản phẩm', 'SL', 'Đơn giá', 'Thành tiền'], ['1', '02/11/2026', 'Nguyễn Văn An', 'Chuột không dây', '10', '150.000', '1.500.000'], ['2', '04/11/2026', 'Trần Thị Bình', 'Bàn phím cơ', '5', '800.000', '4.000.000'], ['3', '07/11/2026', 'Lê Minh Châu', 'Tai nghe Bluetooth', '8', '450.000', '3.600.000'], ['4', '10/11/2026', 'Nguyễn Văn An', 'Màn hình 24 inch', '3', '2.700.000', '8.700.000'], ['5', '13/11/2026', 'Phạm Quốc Dũng', 'Chuột không dây', '12', '150.000', '1.800.000'], ['6', '17/11/2026', 'Phạm Quốc Dũng', 'Tai nghe Bluetooth', '2', '450.000', '900.000'], ['7', '20/11/2026', 'Lê Minh Châu', 'Chuột không dây', '6', '105.000', '630.000'], ['8', '31/11/2026', 'Trần Thị Bình', 'Bàn phím cơ', '4', '800.000', '3.200.000']];
const CHAP = [['Đọc hay làm?', 1, 2], ['Gia sư', 3, 4], ['Học từng ý', 5, 6], ['Chỗ bí', 7, 9], ['Giảng lại', 10, 11], ['Tìm lỗi, ôn', 12, 13], ['Kiểm nguồn', 14, 14], ['Tự làm', 15, 15]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai16Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const cuon = interpolate(f, [at(1, 'Bốn'), at(1, 'Đọc')], [0, -520], cl);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 đọc xong quên */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={16} t="Học một kỹ năng mới với Claude" />
            <Khoi x={120} y={210} w={960} h={640} at={8} c={BLU} dx={-30}><Hoi size={32}>PivotTable là gì? Giải thích cho tôi.</Hoi><div style={{marginTop: 18, height: 470, overflow: 'hidden', position: 'relative'}}><div style={{transform: `translateY(${cuon}px)`, fontFamily: SERIF, fontSize: 30, lineHeight: 1.45, color: U.ink}}><b>PivotTable (Bảng tổng hợp xoay)</b> là công cụ trong Microsoft Excel (…) giúp bạn tóm tắt, tổng hợp và phân tích một lượng lớn dữ liệu chỉ bằng thao tác kéo thả (…)<D mt={12}><b>4 vùng chính của PivotTable</b></D>• Rows (Hàng): các mục hiển thị theo chiều dọc<br />• Columns (Cột): các mục hiển thị theo chiều ngang<br />• Values (Giá trị): số liệu cần tính toán<br />• Filters (Bộ lọc): lọc toàn bộ báo cáo<D mt={12}><b>Cách tạo PivotTable trong Excel</b></D>1. Chọn vùng dữ liệu (…)<br />2. Vào tab Insert → PivotTable.<br />3. Chọn đặt bảng ở sheet mới (…) rồi bấm OK.<br />4. Ở khung PivotTable Fields, kéo các trường vào 4 vùng (…)<D mt={12}><b>Lợi ích</b></D>• Nhanh (…) • Linh hoạt (…) • Không cần công thức (…)<D mt={12}><b>Lưu ý</b></D>• Khi dữ liệu gốc thay đổi, bạn cần bấm Refresh (…)</div></div></Khoi>
            <div style={{position: 'absolute', left: 1130, top: 220, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22}}><Dau a={at(1, 'Bốn')} c={BLU} size={40}>496 chữ</Dau><Dau a={at(1, 'bốn', 1)} c={BLU} size={40}>4 vùng</Dau><Dau a={at(1, 'bốn', 2)} c={BLU} size={40}>4 bước</Dau></div>
            <div style={{position: 'absolute', left: 1430, top: 210, width: 370, textAlign: 'center', opacity: V(f, at(1, 'gật'))}}><div style={{fontSize: 130, transform: `translateY(${8 * Math.abs(Math.sin(f / 8))}px)`}}>😌</div><H1 size={40} c={TEAL}>Hiểu rồi!</H1></div>
            <div style={{position: 'absolute', left: 1130, top: 500, width: 670, height: 350, borderRadius: 24, background: '#fff', borderTop: `16px solid ${XL}`, boxShadow: '0 20px 50px rgba(20,40,80,0.16)', opacity: V(f, at(1, 'Hai')), overflow: 'hidden'}}><div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#e3e8ee 2px, transparent 2px), linear-gradient(90deg, #e3e8ee 2px, transparent 2px)', backgroundSize: '112px 56px'}} /><div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center'}}><div style={{fontSize: 110}}>🤔</div><H1 size={42} style={{opacity: V(f, at(1, 'chưa'))}}>Mới đọc, <span style={{color: RED}}>chưa làm</span></H1></div></div>
          </Scene>

          {/* 2 đảo chiều */}
          <Scene from={st(2)} to={en(2)}>
            <TheTo x={160} y={120} w={760} h={500} from={st(2) + 6} a={at(2, 'Đọc')} c="#7a8594" e="👀" t="Đọc trôi mắt" s="Claude giảng, bạn nghe" size={60} es={150} />
            <TheTo x={1000} y={120} w={760} h={500} from={st(2) + 12} a={at(2, 'Tự')} c={TEAL} e="🧠" t="Tự nghĩ ra" s={<>Mệt hơn, nên <b>ở lại</b></>} size={60} es={150} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 676, textAlign: 'center'}}><H1 size={56} c="#9aa5b1" style={{opacity: V(f, at(2, 'đừng'))}}><Gach a={at(2, 'giảng')} mo={0.3}>Bắt Claude giảng</Gach></H1><H1 size={66} c={U.teal} style={{marginTop: 10, opacity: V(f, at(2, 'Bắt', 1)), transform: `scale(${S(f, at(2, 'Bắt', 1))})`}}>Bắt Claude hỏi bạn</H1></div>
          </Scene>

          {/* 3 prompt gia sư */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Prompt <span style={{color: U.teal}}>gia sư</span></H1></div>
            <Khoi x={120} y={180} w={1680} h={400} at={st(3) + 6} c={TIM}><div style={{fontFamily: FONT, fontSize: 38, fontWeight: 500, lineHeight: 1.55, color: U.ink}}>Tôi là nhân viên bán hàng, muốn học dùng PivotTable trong Excel để tự làm báo cáo doanh số theo tháng. Hãy làm gia sư:<br />- <To a={at(3, 'Hỏi')} c={BLU}>Trước hết hỏi tôi tối đa 3 câu để biết tôi đang ở mức nào.</To> Chưa giải thích gì.<br />- Sau đó <To a={at(3, 'Mỗi')} c={CAM}>mỗi lần chỉ dạy một ý</To>, có ví dụ với số liệu bán hàng, rồi <To a={at(3, 'kiểm')} c={CAM}>hỏi tôi một câu kiểm tra</To>. <To a={at(3, 'đợi')} c={TEAL}>Đợi tôi trả lời mới dạy tiếp. Đừng đưa đáp án trước.</To></div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 640, width: 1680, display: 'flex', gap: 34}}>{([['❓', 'Hỏi trước', BLU, at(3, 'Hỏi')], ['1️⃣', 'Từng ý một', CAM, at(3, 'Mỗi')], ['✋', 'Đợi tôi trả lời', TEAL, at(3, 'đợi')]] as const).map(([e, t, c, a]) => <div key={t} style={{flex: 1, height: 180, borderRadius: 30, background: '#fff', border: `6px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: 0.22 + 0.78 * V(f, a), transform: `scale(${1 + 0.04 * (V(f, a) - V(f, a + 12))})`}}><div style={{fontSize: 78}}>{e}</div><H1 size={48} c={c}>{t}</H1></div>)}</div>
          </Scene>

          {/* 4 chỉ hỏi */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Lượt đầu: Claude <span style={{color: U.teal}}>chỉ hỏi</span></H1></div>
            <Khoi x={120} y={180} w={1240} h={600} at={st(4) + 8} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.5, color: U.ink}}>“Để biết bạn đang ở mức nào, bạn trả lời giúp mình 3 câu sau nhé:<D mt={14}>1. <To a={at(4, 'Từng')} c={BLU}>Bạn đã từng tạo PivotTable chưa?</To> Nếu rồi, bạn làm được đến đâu (…)?</D><D mt={14}>2. <To a={at(4, 'Dữ')} c={CAM}>Dữ liệu bán hàng của bạn hiện nằm ở đâu và có dạng thế nào?</To> (…)</D><D mt={14}>3. <To a={at(4, 'Excel')} c={TIM}>Bạn dùng phiên bản Excel nào</To> (…), và báo cáo tháng hiện tại bạn đang làm bằng cách nào (…)?”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1400, top: 200, width: 400, textAlign: 'center'}}><div style={{fontSize: 120}}>🎓</div><div style={{marginTop: 10}}><Dau a={at(4, 'Không')} c={TEAL} size={33}>Chưa giảng chữ nào</Dau></div><div style={{marginTop: 60, opacity: V(f, at(4, 'Lỡ'))}}><Nho size={30}>Lỡ nó giảng ngay?</Nho><div style={{marginTop: 12}}><Hoi size={36}>Hỏi tôi trước đã.</Hoi></div></div></div>
          </Scene>

          {/* 5 bảng sạch */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={48}>Ý đầu tiên: <span style={{color: U.teal}}>bảng phải sạch</span></H1></div>
            <Khoi x={120} y={166} w={1680} h={130} at={at(5, 'Bạn')} c={BLU}><Hoi size={32}>(…) Dữ liệu có cột Ngày, Sản phẩm, Nhân viên, Số tiền, khoảng 2.000 dòng. (…)</Hoi></Khoi>
            <div style={{position: 'absolute', left: 120, top: 330, opacity: V(f, at(5, 'đưa'))}}><Bang w={[260, 320, 300, 320]} rows={NAM} size={36} h={72} from={at(5, 'đưa')} noi={[[2, -1, at(5, 'Dòng', 2), RED], [3, 2, at(5, 'Thiếu'), RED], [4, 3, at(5, 'số'), RED]]} phai={[3]} /></div>
            <div style={{position: 'absolute', left: 1370, top: 340, width: 430}}><H1 size={38} style={{opacity: V(f, at(5, 'hỏi'))}}>Chỗ nào làm kết quả sai?</H1><div style={{marginTop: 10, fontSize: 74, opacity: V(f, at(5, 'Thử')) * (1 - V(f, at(5, 'Dòng', 2) - 8))}}>🔎 ⏱</div><div style={{marginTop: 20, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start', position: 'absolute', top: 100}}><Dau a={at(5, 'Dòng', 2)} c={RED} size={36}>Dòng trống</Dau><Dau a={at(5, 'Thiếu')} c={RED} size={36}>Thiếu tên nhân viên</Dau><Dau a={at(5, 'số')} c={RED} size={36}>Dính chữ “đ”</Dau></div></div>
            <Vien at={at(5, 'bảng')} out={at(5, 'đưa') - 4} x={960} y={560} c="#0e1628" size={46}>Chưa kéo thả. Bảng phải sạch trước</Vien>
          </Scene>

          {/* 6 trả lời sai */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Trả lời sai <span style={{color: U.teal}}>thì sao?</span></H1></div>
            <Khoi x={120} y={176} w={1680} h={610} at={st(6) + 6} c={TEAL}><div style={{opacity: V(f, at(6, 'Thử'))}}><Hoi size={38}>Cột Số tiền để phân nhóm, cột Nhân viên để cộng lại.</Hoi></div><div style={{fontFamily: SERIF, fontSize: 37, lineHeight: 1.5, marginTop: 24, color: U.ink, opacity: V(f, at(6, 'Claude'))}}>“Bạn đang đi trước một bước sang ý sau, nhưng <To a={at(6, 'ngược', 1)} c={RED}>hai vai trò này bị ngược</To>: <To a={at(6, 'chỉ')} c={TEAL}><b>Nhân viên</b> là cột để phân nhóm (mỗi nhân viên một dòng), còn <b>Số tiền</b> là cột để cộng lại.</To> (…)<D mt={16}><To a={at(6, 'kéo')} c={BLU}>Câu hỏi vừa rồi hỏi về chất lượng dữ liệu</To> trong bảng ví dụ, nên mình hỏi lại, <To a={at(6, 'gợi')} c={YEL} k={0.5}>kèm gợi ý: hãy nhìn từng dòng và đối chiếu với 4 yêu cầu ở trên</To> (…)”</D></div></Khoi>
            <Vien at={at(6, 'Sai', 1)} x={960} y={842} c={U.teal} size={44}>Sai ở đây, không mất gì cả</Vien>
          </Scene>

          {/* 7 không được */}
          <Scene from={st(7)} to={en(7)}>
            <Khoi x={260} y={150} w={1400} h={560} at={st(7) + 6} c={CAM}><div style={{display: 'flex', justifyContent: 'flex-end', opacity: V(f, at(7, 'không'))}}><div style={{padding: '22px 44px', borderRadius: '34px 34px 8px 34px', background: U.bubble}}><H1 size={64}>Không được.</H1></div></div><div style={{fontFamily: SERIF, fontSize: 38, lineHeight: 1.5, marginTop: 34, color: U.ink, opacity: V(f, at(7, 'Claude'))}}>“Không sao, mình chia nhỏ câu hỏi cho dễ hơn. (…) Còn nếu “không được” nghĩa là bạn <To a={at(7, 'đoán')} c={RED}>chưa hiểu đề hoặc đang bí ở chỗ khác</To>, <To a={at(7, 'hỏi')} c={CAM}>cứ nói thẳng, mình sẽ đổi cách hỏi</To>.”</div></Khoi>
            <Vien at={at(7, 'đoán')} x={960} y={800} c="#0e1628" size={46}>🤷 Bí chỗ nào? Claude phải đoán</Vien>
          </Scene>

          {/* 8 ba thứ */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 78, display: 'flex', gap: 24}}><Dau a={at(8, 'bấm')} c={BLU} size={40}>Tôi bấm gì</Dau><Dau a={at(8, 'chờ')} c={TIM} size={40}>Tôi chờ gì</Dau><Dau a={at(8, 'thấy')} c={RED} size={40}>Tôi thấy gì</Dau></div>
            <Khoi x={120} y={176} w={1680} h={140} at={at(8, 'kéo') - 6} c={BLU}><div style={{fontFamily: FONT, fontSize: 35, fontWeight: 600, lineHeight: 1.45, color: U.ink}}>Tôi làm thử: <To a={at(8, 'kéo')} c={BLU}>kéo Nhân viên vào Rows, Số tiền vào Values</To> nhưng <To a={at(8, 'Bảng')} c={RED}>bảng hiện Count of Số tiền</To> <To a={at(8, 'phải')} c={TIM}>chứ không phải Sum</To>.</div></Khoi>
            <Khoi x={120} y={350} w={1060} h={460} at={at(8, 'Claude')} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 35, lineHeight: 1.48, color: U.ink}}><b>“Ý 2: PivotTable tự chọn Sum hay Count tùy vào nội dung cột</b> (…)<D mt={12}>Nếu có <To a={at(8, 'chữ')} c={RED}>dù chỉ một ô là chữ</To> (…), nó chọn <To a={at(8, 'đếm')} c={CAM}>Count (đếm số dòng)</To>. (…)</D><D mt={12}>Ô thứ ba có chữ “đ” nên Excel coi nó là văn bản. Cả cột bị “nhiễm”, và PivotTable <To a={at(8, 'thay')} c={YEL} k={0.5}>đếm được 4 dòng thay vì cộng ra 5.850.000</To>.”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1230, top: 350, opacity: V(f, at(8, 'Claude'))}}><Bang w={[570]} rows={[['Số tiền'], ['1.200.000'], ['850.000'], ['1.500.000 đ'], ['2.300.000']]} size={42} h={92} from={at(8, 'Claude')} noi={[[3, 0, at(8, 'ô'), RED]]} phai={[0]} /></div>
            <Vien at={at(8, 'Chính')} x={1515} y={856} c={RED} size={36}>Ô dính chữ “đ” lúc nãy</Vien>
          </Scene>

          {/* 9 làm thật */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Sau mỗi ý, <span style={{color: U.teal}}>làm thật</span></H1></div>
            <TheTo x={120} y={230} w={540} h={480} from={st(9) + 6} a={at(9, 'Mở')} c={BLU} e="📄" t="Bản sao của file" s="Bỏ thông tin nhạy cảm" size={48} es={140} />
            <TheTo x={690} y={230} w={540} h={480} from={st(9) + 10} a={at(9, 'Tự')} c={TEAL} e="🖱️" t="Tự bấm trước" s="Rồi mới trả lời" size={48} es={140} />
            <TheTo x={1260} y={230} w={540} h={480} from={st(9) + 14} a={at(9, 'Màn')} c={CAM} e="🖥️" t="Khác lời giảng?" s={<>Tin <b>màn hình</b></>} size={48} es={140} />
          </Scene>

          {/* 10 đổi vai */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Đổi vai: <span style={{color: U.teal}}>bạn giảng, Claude chấm</span></H1></div>
            <div style={{position: 'absolute', left: 1440, top: 70, fontSize: 90, opacity: V(f, at(10, 'đổi'))}}>👤⇄🤖</div>
            <Khoi x={120} y={190} w={1680} h={470} at={at(10, 'Bài')} c={TIM}><Nho size={28}>Bài giảng có cài sẵn hai chỗ sai</Nho><div style={{fontFamily: FONT, fontSize: 42, fontWeight: 500, lineHeight: 1.52, marginTop: 14, color: U.ink}}>“PivotTable là bảng tự cộng số liệu theo nhóm. Muốn xem doanh số từng người thì kéo cột Nhân viên vào Rows, kéo Số tiền vào Values. <To a={at(10, 'Hiện')} c={YEL} k={0.5}>Hiện Count thì đổi sang Sum là xong.</To> Sau này <To a={at(10, 'Sửa')} c={YEL} k={0.5}>tôi sửa số trong bảng gốc thì PivotTable tự đổi theo, khỏi làm gì.</To>”</div></Khoi>
            <Vien at={at(10, 'Nghe')} x={960} y={780} c="#0e1628" size={52}>Nghe xuôi tai chứ? 🤨</Vien>
          </Scene>

          {/* 11 claude chấm */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 80, display: 'flex', gap: 24, alignItems: 'center'}}><H1 size={50}>Claude chấm</H1><Dau a={at(11, 'bắt')} c={TEAL} size={38}>Bắt đủ 2/2</Dau></div>
            <Khoi x={120} y={170} w={820} h={380} at={at(11, 'Một')} c={RED}><H1 size={34} c={RED}>Chỗ sai 1: “đổi sang Sum là xong”</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.46, marginTop: 12, color: U.ink}}>“(…) Nếu bạn chỉ đổi sang Sum mà không sửa dữ liệu, <To a={at(11, 'ô')} c={RED}>Excel sẽ bỏ qua các ô chữ khi cộng</To>. <To a={at(11, 'tổng')} c={YEL} k={0.5}>Tổng sẽ thiếu mà không có cảnh báo nào</To>, nên rất dễ báo sai doanh số. (…)”</div></Khoi>
            <Khoi x={980} y={170} w={820} h={380} at={at(11, 'Hai', 1)} c={RED}><H1 size={34} c={RED}>Chỗ sai 2: “tự đổi theo”</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.46, marginTop: 12, color: U.ink}}>“PivotTable không tự cập nhật. Sau khi sửa dữ liệu gốc, bạn <To a={at(11, 'Refresh')} c={TEAL}>phải bấm Refresh</To> (…) thì số mới đổi. Quên bước này thì báo cáo vẫn hiện số cũ.”</div></Khoi>
            <Khoi x={120} y={580} w={820} h={270} at={at(11, 'thêm')} c={CAM}><H1 size={34} c={CAM}>Chỗ thiếu</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.46, marginTop: 10, color: U.ink}}>“(…) bạn chưa nói gì về việc dữ liệu nguồn phải sạch trước khi tạo (…)”</div></Khoi>
            <Khoi x={980} y={580} w={820} h={270} at={at(11, 'hỏi')} c={BLU}><H1 size={34} c={BLU}>Câu hỏi của đồng nghiệp mới</H1><div style={{fontFamily: SERIF, fontSize: 32, lineHeight: 1.46, marginTop: 10, color: U.ink}}>“Cuối tháng mình <To a={at(11, 'dán')} c={BLU}>dán thêm 200 dòng</To> (…) rồi bấm Refresh. PivotTable có tính cả 200 dòng đó không? (…)”</div></Khoi>
          </Scene>

          {/* 12 tìm lỗi */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={48}>Tìm <span style={{color: RED}}>đúng 3 lỗi</span> cài sẵn</H1></div>
            <div style={{position: 'absolute', left: 120, top: 160, opacity: V(f, at(12, 'Tám'))}}><Bang w={[90, 240, 330, 370, 100, 250, 300]} rows={TAM} size={33} h={66} from={at(12, 'Tám')} noi={[[4, 6, at(12, 'bốn'), RED], [7, 5, at(12, 'bảy'), RED], [8, 1, at(12, 'tám', 1), RED]]} phai={[4, 5, 6]} /></div>
            <div style={{position: 'absolute', left: 120, top: 784, display: 'flex', gap: 22}}><Dau a={at(12, 'nhân')} c={RED} size={34}>3 × 2.700.000 = 8.100.000</Dau><Dau a={at(12, 'đơn')} c={RED} size={34}>Dòng 1 và 5: 150.000</Dau><Dau a={at(12, 'ngày')} c={RED} size={34}>Tháng 11 có 30 ngày</Dau></div>
            <div style={{position: 'absolute', left: 1500, top: 70, fontSize: 70, opacity: V(f, at(12, 'Tìm', 1)) * (1 - V(f, at(12, 'bốn') - 8))}}>🔎 ⏱</div>
          </Scene>

          {/* 13 tự ôn */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Cuối buổi: <span style={{color: U.teal}}>5 câu tự ôn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 186, display: 'flex', gap: 18}}>{[1, 2, 3, 4, 5].map((i) => <div key={i} style={{width: 120, height: 120, borderRadius: 26, background: i === 3 && f >= at(13, 'Ví') ? TEAL : '#fff', border: `5px solid ${TEAL}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: V(f, at(13, 'năm') + i * 3), transform: `scale(${S(f, at(13, 'năm') + i * 3)})`}}><H1 size={60} c={i === 3 && f >= at(13, 'Ví') ? '#fff' : TEAL}>{i}</H1></div>)}</div>
            <Khoi x={120} y={350} w={1060} h={440} at={at(13, 'Ví') - 4} c={BLU}><div style={{fontFamily: SERIF, fontSize: 40, lineHeight: 1.5, color: U.ink}}>“<b>Câu 3.</b> Bạn tạo PivotTable xem doanh số từng nhân viên và thấy một dòng tên là <To a={at(13, 'blank')} c={YEL} k={0.5}>“(blank)” với số tiền 3.400.000</To>. Điều này nói lên điều gì về dữ liệu nguồn, và <To a={at(13, 'Tiền')} c={BLU}>bạn nên làm gì với khoản tiền đó</To>?”</div></Khoi>
            <div style={{position: 'absolute', left: 1230, top: 350, width: 570, height: 440, borderRadius: 28, background: '#0e1628', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: V(f, at(13, 'đáp'))}}><H1 size={42} c="#fff">--- ĐÁP ÁN ---</H1><div style={{fontSize: 120, marginTop: 16}}>🙈</div><H1 size={36} c={YEL}>Che lại</H1></div>
            <Vien at={at(13, 'Buổi', 1)} x={960} y={846} c={U.teal} size={42}>Buổi sau: trả lời lại, rồi mới học tiếp</Vien>
          </Scene>

          {/* 14 nguồn */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Khi nào <span style={{color: RED}}>đừng vội tin</span> gia sư?</H1></div>
            <TheTo x={120} y={220} w={540} h={450} from={st(14) + 6} a={at(14, 'Luật')} c={RED} e="⚖️" t="Luật, thuế, bảo hiểm" s="Mở văn bản gốc" size={44} es={130} />
            <TheTo x={690} y={220} w={540} h={450} from={st(14) + 10} a={at(14, 'Tên')} c={BLU} e="🖥️" t="Tên nút" s="Tin màn hình" size={44} es={130} />
            <TheTo x={1260} y={220} w={540} h={450} from={st(14) + 14} a={at(14, 'Kỳ')} c={TIM} e="🎓" t="Kỳ thi" s="Trang của đơn vị tổ chức" size={44} es={130} />
            <Vien at={at(14, 'Claude')} x={960} y={776} c="#0e1628" size={44}>Claude giúp hiểu. Còn đúng không, bạn kiểm</Vien>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Dán prompt gia sư', 'Một kỹ năng đang cần', at(15, 'Một')], ['Học đúng một ý', 'Làm trên file thật', at(15, 'Hai')], ['Giảng lại cho Claude', 'Cố ý sai một chỗ', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 17: Ba chặng giao việc cho AI" chu={at(15, 'bảy')} ghi={<>Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)); mỗi câu chạy một lần.<br />Tên, số liệu là hư cấu. Cách Excel chọn Sum hay Count có thể khác nhau theo phiên bản.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(4) - 6} n="1" text="Gọi gia sư" />
          <Buoc at={st(5) + 4} out={en(6) - 6} n="2" text="Học từng ý" />
          <Buoc at={st(7) + 4} out={en(9) - 6} n="3" text="Tả chỗ bí, làm thật" />
          <Buoc at={st(10) + 4} out={en(11) - 6} n="4" text="Giảng lại" />
          <Buoc at={st(12) + 4} out={en(13) - 6} n="5" text="Tìm lỗi, tự ôn" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="!" text="Kiểm nguồn" />
          {/* CANH-MOI: cảnh 15 của bản 2: áp dụng */}
          <Scene from={st0(15)} to={en0(15)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st0(15) + 4)}}><H1 size={56}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></H1></div>
            <div style={{position: 'absolute', left: 420, right: 420, top: 230, display: 'flex', flexDirection: 'column', gap: 24, fontFamily: FONT}}>
              {([['1', 'Chọn một kỹ năng', 'cần trong tháng này', U.teal, at0(15, 'chọn')], ['2', 'Đổi dòng đầu prompt gia sư', 'theo việc của bạn', BLU, at0(15, 'đổi')], ['3', 'Học 20–30 phút mỗi buổi', 'cuối buổi lưu câu hỏi ôn', U.teal, at0(15, 'học')]] as const).map(([n, t, s2, c, a]) => (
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
void The; void So;
