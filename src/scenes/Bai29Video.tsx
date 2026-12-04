// Nâng cao bài 7 "Research": phiếu giao việc, gắn nhãn, kiểm CHECK, phản biện. Kết quả chạy thật, ảnh chụp tay.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, BLU, CAM, D, Dau, Hang, Ket, RED, TEAL, The, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo29.json';
import tlJ from '../timeline29.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['86 nguồn', 1, 2], ['Khi nào', 3, 4], ['Phiếu', 5, 7], ['Gắn nhãn', 8, 9], ['Kiểm', 10, 11], ['Phản biện', 12, 13], ['Tự làm', 14, 15]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

export type VideoProps = {mcDebug?: boolean};
export const Bai29Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const dem = Math.round(86 * V(f, at(1, 'Tám'), 40));
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 86 nguồn */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={7} khoa="Kỹ năng dùng Claude: nâng cao" t="Research" />
            <div style={{position: 'absolute', left: 120, top: 206, width: 1080, height: 640, borderRadius: 26, overflow: 'hidden', background: '#fff', boxShadow: '0 26px 64px rgba(20,40,80,0.2)', opacity: V(f, 8)}}><div style={{position: 'absolute', left: 0, top: 0, width: 1440, height: 1250, transformOrigin: '0 0', transform: f < at(1, 'Nhưng') - 4 ? 'scale(1.45) translate(0px, -20px)' : 'scale(1.45) translate(0px, -640px)'}}><Anh src="bai29/04.jpg" h={1250} /></div></div>
            <div style={{position: 'absolute', left: 1250, top: 230, width: 550, textAlign: 'center'}}><H1 size={190} c={BLU}>{dem}</H1><H1 size={46}>nguồn, 6 phút 36 giây</H1><div style={{marginTop: 50, opacity: V(f, at(1, 'nhiều'))}}><The a={at(1, 'nhiều')} c={CAM} t="Nhiều mức phí: nguồn thứ cấp" s="Claude tự nhắc trong báo cáo" size={36} ss={30} style={{textAlign: 'left'}} /></div></div>
            <Vien at={at(1, 'không')} x={1525} y={830} c={RED} size={44}>86 nguồn ≠ đúng</Vien>
          </Scene>

          {/* 2 vòng tìm */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 180, display: 'flex', gap: 14, alignItems: 'center'}}>{([['🔎', 'Tìm', BLU], ['📖', 'Đọc', TIM], ['🔎', 'Tìm tiếp', BLU], ['📖', 'Đọc tiếp', TIM], ['📝', 'Báo cáo có trích dẫn', TEAL]] as const).map(([e, t, c], i) => { const a = i < 4 ? at(2, 'tìm') + i * 12 : at(2, 'viết'); return <React.Fragment key={i}>{i > 0 && <H1 size={54} c="#9aa5b1" style={{opacity: V(f, a)}}>→</H1>}<div style={{width: i === 4 ? 370 : 230, height: 300, borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 100, lineHeight: 1.15}}>{e}</div><H1 size={40} c={c}>{t}</H1></div></React.Fragment>; })}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', justifyContent: 'center', gap: 50}}><Dau a={at(2, 'Cần')} c={BLU} size={46}>Gói Pro trở lên</Dau><Dau a={at(2, 'tốn')} c={CAM} size={46}>Tốn hạn mức hơn</Dau></div>
          </Scene>

          {/* 3 khi nào */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Đừng bật <span style={{color: RED}}>cho mọi câu</span></H1></div>
            {([['Tra giá hôm nay', 'Tìm web thường', BLU, at(3, 'Tra'), at(3, 'tìm')], ['Bài toán có sẵn dữ liệu', 'Tăng mức nỗ lực', CAM, at(3, 'Bài'), at(3, 'tăng')], ['So đối thủ, nghiên cứu thị trường', 'Research', TEAL, at(3, 'So'), at(3, 'Research')]] as const).map(([t, s, c, a, b], i) => <Hang key={t} x={120} y={200 + i * 200} w={1680} h={170} from={st(3) + 6 + i * 3} a={a} c={c} n={String(i + 1)} t={t} tw={800} size={46}><H1 size={50} c={c} style={{opacity: V(f, b)}}>→ {s}</H1></Hang>)}
          </Scene>

          {/* 4 bật */}
          <Scene from={st(4)} to={en(4)}>
            <Cua url="claude.ai" win={[[st(4), 0.98, 0, 0, 0, 0], [st(4) + 30, 1, 0, 0, 0, 0]]} cam={[[st(4), 1, 720, 450], [at(4, 'dấu') - 4, 1.2, 720, 480], [at(4, 'Research') + 8, 1.6, 700, 590]]} cur={[[st(4) + 4, 900, 350], [at(4, 'dấu') + 6, 558, 438], [at(4, 'Research') + 8, 640, 662]]} clicks={[at(4, 'dấu') + 8, at(4, 'Research') + 12]} spots={[]}><Anh src="bai29/01.jpg" y={-60} /></Cua>
            <div style={{position: 'absolute', right: 260, top: 150}}><Dau a={at(4, 'tắt')} c={RED} size={40}>Tắt kết nối không muốn nó đọc</Dau></div>
            <div style={{position: 'absolute', right: 260, top: 240}}><Dau a={at(4, 'điện')} c={CAM} size={40}>📱 Điện thoại: chỉ tìm web</Dau></div>
          </Scene>

          {/* 5 phiếu */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={50}>Phiếu giao việc <span style={{color: U.teal}}>bốn phần</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 172, width: 1680, display: 'flex', flexWrap: 'wrap', gap: 26}}>{([['1. QUYẾT ĐỊNH', 'Trong tháng này, tôi phải chọn 1 trong 3 phần mềm bán hàng…', BLU, at(5, 'Quyết')], ['2. TÌM Ở ĐÂU, BỎ QUA GÌ', 'Bảng giá, tính năng tại Việt Nam; bỏ qua chuỗi trên 50 cửa hàng…', CAM, at(5, 'Tìm')], ['3. THẾ NÀO LÀ BẰNG CHỨNG', 'Giá lấy từ trang của chính nhà cung cấp, ghi đường dẫn…', TIM, at(5, 'Thế')], ['4. TRANG ĐẦU PHẢI CÓ', 'Nên chọn phần mềm nào, 3 lý do, điều gì sẽ làm tôi đổi ý…', TEAL, at(5, 'Trang')]] as const).map(([t, s, c, a]) => <div key={t} style={{width: 827, height: 270, boxSizing: 'border-box', padding: '30px 36px', borderRadius: 30, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 20px 52px rgba(20,40,80,0.15)', opacity: 0.22 + 0.78 * V(f, a)}}><H1 size={42} c={c}>{t}</H1><div style={{...T, fontSize: 36, marginTop: 14}}>{s}</div></div>)}</div>
            <Vien at={at(5, 'Bắt')} x={960} y={822} c="#0e1628" size={42}>Bắt đầu từ quyết định, không từ chủ đề</Vien>
          </Scene>

          {/* 6 phiếu mơ hồ */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 74, display: 'flex', gap: 30, alignItems: 'center'}}><H1 size={46} c={RED}>Phiếu gọn:</H1><div style={{opacity: V(f, at(6, 'nghiên')), whiteSpace: 'nowrap'}}><Hoi size={34}>Nghiên cứu thị trường phần mềm bán hàng.</Hoi></div></div>
            <Khoi x={120} y={196} w={1180} h={560} at={at(6, 'Nó')} c={CAM} dx={-30}><div style={{...T, fontSize: 33}}>• <b>Quy mô và <To a={at(6, 'phân')} c={BLU}>phân khúc thị trường</To>:</b> (…)<D mt={12}>• <b><To a={at(6, 'so')} c={TIM}>Phân tích đối thủ</To> có cấu trúc:</b> Lập bảng so sánh các giải pháp phổ biến (…)</D><D mt={12}>• <b>Nhu cầu và hành vi khách hàng:</b> (…)</D><D mt={12}>• <b><To a={at(6, 'giá')} c={CAM}>Mô hình giá</To> và kinh doanh:</b> So sánh gói giá (thuê bao theo tháng/năm, theo chi nhánh/người dùng (…))</D><D mt={12}>• <b>Xu hướng, pháp lý và rủi ro:</b> (…)</D></div></Khoi>
            <div style={{position: 'absolute', left: 1350, top: 260, width: 450, textAlign: 'center', opacity: V(f, at(6, 'Phiếu'))}}><div style={{fontSize: 130, lineHeight: 1.1}}>🌫️</div><H1 size={46} c={RED}>Phiếu mơ hồ,<br />báo cáo dàn trải</H1></div>
          </Scene>

          {/* 7 given access */}
          <Scene from={st(7)} to={en(7)}>
            <Cua url="claude.ai" win={[[st(7), 0.98, 0, 0, 0, 0], [st(7) + 30, 1, 0, 0, 0, 0]]} cam={[[st(7), 1, 720, 405], [at(7, 'nhìn') - 2, 1, 720, 405], [at(7, 'nhìn') + 16, 1.7, 860, 380]]} cur={[[st(7) + 4, 1100, 640], [at(7, 'Given') + 4, 720, 396]]} clicks={[]} spots={[]}><Anh src="bai29/03.jpg" /></Cua>
            <div style={{position: 'absolute', left: 240, top: 700}}><Dau a={at(7, 'Bạn')} c={TEAL} size={42}>Bạn cứ làm việc khác</Dau></div>
          </Scene>

          {/* 8 gắn nhãn */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 76, display: 'flex', gap: 20}}><Dau a={at(8, 'Sự')} c={TEAL} size={36}>[SỰ THẬT] + nguồn</Dau><Dau a={at(8, 'Suy')} c={CAM} size={36}>[SUY LUẬN]</Dau><Dau a={at(8, 'Ý', 1)} c={BLU} size={36}>[Ý KIẾN]</Dau><Dau a={at(8, 'Chưa')} c={RED} size={36}>[CHƯA XÁC MINH]</Dau></div>
            <div style={{position: 'absolute', left: 120, top: 170, width: 1240, display: 'flex', flexDirection: 'column', gap: 10}}>{([['Thị trường đạt 2.400 tỷ đồng (2022)', 'CHƯA XÁC MINH', RED], ['Hiện tăng 18% mỗi năm', 'CHƯA XÁC MINH', RED], ['Khảo sát 120 người ở Quận 3: 76% sẵn sàng trả thêm', 'CHƯA XÁC MINH', RED], ['76% người Việt sẵn sàng trả thêm', 'SUY LUẬN', CAM], ['Chi phí bột tăng', 'CHƯA XÁC MINH', RED], ['Lợi nhuận quý sau có thể giảm', 'SUY LUẬN', CAM], ['Nhiều chuyên gia: sẽ thay thế bánh mì trắng', 'CHƯA XÁC MINH', RED], ['Nên mở thêm chi nhánh quý 1', 'Ý KIẾN', BLU]] as const).map(([t, k, c], i) => { const a = at(8, 'Thử') + i * 7; return <div key={t} style={{height: 74, display: 'flex', alignItems: 'center', borderRadius: 18, background: '#fff', boxShadow: '0 10px 26px rgba(20,40,80,0.11)', padding: '0 24px', opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * -24}px)`}}><div style={{width: 50}}><H1 size={30} c="#9aa5b1">{i + 1}</H1></div><div style={{...T, flex: 1, fontSize: 31}}>{t}</div><div style={{padding: '6px 18px', borderRadius: 999, background: c}}><H1 size={26} c="#fff">{k}</H1></div></div>; })}</div>
            <div style={{position: 'absolute', left: 1400, top: 300, width: 400, textAlign: 'center', opacity: V(f, at(8, 'Kết'))}}><H1 size={190} c={RED}>0/8</H1><H1 size={46}>là [SỰ THẬT]</H1></div>
          </Scene>

          {/* 9 câu trộn */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={56}>Câu <span style={{color: RED}}>trộn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 220, display: 'flex', alignItems: 'center', gap: 40}}><div style={{width: 700, height: 220, boxSizing: 'border-box', padding: 36, borderRadius: 32, background: '#fff', borderTop: `14px solid ${BLU}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', opacity: V(f, at(9, 'Khảo'))}}><H1 size={64} c={BLU}>120 người</H1><H1 size={40}>ở một quận</H1></div><H1 size={90} c={RED} style={{opacity: V(f, at(9, 'viết'))}}>→</H1><div style={{width: 700, height: 220, boxSizing: 'border-box', padding: 36, borderRadius: 32, background: '#fff', borderTop: `14px solid ${RED}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', opacity: V(f, at(9, 'bảy'))}}><H1 size={64} c={RED}>76% người Việt</H1><H1 size={40}>sẵn sàng trả thêm</H1></div></div>
            <Khoi x={120} y={500} w={1680} h={240} at={at(9, 'Nhãn')} c={CAM}><div style={{...T, fontSize: 36}}>[SUY LUẬN] “<To a={at(9, 'suy')} c={CAM}>Suy từ mẫu 120 người ở một quận sang cả nước</To>, nên <To a={at(9, 'không')} c={RED}>không có cơ sở</To>. (…) Nên viết lại: “76% trong 120 người được hỏi ở Quận 3”.”</div></Khoi>
          </Scene>

          {/* 10 CHECK */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Nhãn chỉ chỗ cần kiểm, <span style={{color: RED}}>không thay việc kiểm</span></H1></div>
            {([['Nguồn có thật?', 'Mở đường dẫn: đúng trang, đúng tổ chức', BLU, at(10, 'Nguồn')], ['Có đúng con số đó?', 'Ctrl+F con số trong trang gốc', CAM, at(10, 'Có')], ['Số năm nào?', 'Số cũ trình bày như hiện tại', TIM, at(10, 'Số')], ['Nguồn gốc hay trích lại?', 'Ưu tiên nguồn gốc', TEAL, at(10, 'Và')]] as const).map(([t, s, c, a], i) => <Hang key={t} x={120} y={186 + i * 164} w={1680} h={142} from={st(10) + 6 + i * 3} a={a} c={c} n={String(i + 1)} t={t} tw={640} size={44}><H1 size={38}>{s}</H1></Hang>)}
          </Scene>

          {/* 11 ví dụ thật */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 76, width: 1680}}><Hoi size={30}>Trên web, phí dùng Shopee cho người bán ở Việt Nam hiện nay là bao nhiêu? Trả lời kèm đường dẫn và ngày của từng con số.</Hoi></div>
            <Khoi x={120} y={220} w={1680} h={200} at={at(11, 'Claude')} c={CAM}><div style={{...T, fontSize: 34}}>“<To a={at(11, 'không')} c={RED}>Tôi không đọc được trang chính thức của Shopee</To> (…). Vì vậy <To a={at(11, 'số')} c={CAM}>các con số dưới đây lấy từ blog bên thứ ba</To>, chưa phải từ Shopee. (…)”</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 450, width: 1680, textAlign: 'center'}}><Nho size={32} c={U.ink}>Đồng tài trợ mã ưu đãi: Shopee chịu / shop chịu</Nho></div>
            <div style={{position: 'absolute', left: 340, top: 510, display: 'flex', gap: 60}}>{([['Blog 1', '60 / 40', BLU, at(11, 'sáu')], ['Blog 2', '70 / 30', TIM, at(11, 'bảy')]] as const).map(([t, s, c, a]) => <div key={t} style={{width: 590, height: 180, borderRadius: 30, background: '#fff', borderTop: `12px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.15)', textAlign: 'center', paddingTop: 16, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><Nho size={30}>{t}</Nho><H1 size={78} c={c}>{s}</H1></div>)}</div>
            <Vien at={at(11, 'Nguồn')} x={960} y={790} c={TEAL} size={44}>Nguồn chuẩn: chính trang người bán</Vien>
          </Scene>

          {/* 12 phản biện */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Phản biện ở <span style={{color: U.teal}}>trò chuyện mới</span></H1></div>
            <Khoi x={120} y={190} w={1680} h={440} at={at(12, 'Dán')} c={RED}><Hoi size={38}>Bạn là người phản biện khó tính. Đọc báo cáo dưới đây và chỉ ra: 1. luận điểm yếu hoặc thiếu bằng chứng nhất; 2. con số mâu thuẫn hoặc thiếu năm, nguồn; 3. kết luận suy rộng quá dữ liệu. <To a={at(12, 'không', 1)} c={RED}>Không khen.</To> <To a={at(12, 'xếp')} c={CAM}>Xếp theo mức nghiêm trọng.</To> (…)</Hoi></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 690, display: 'flex', justifyContent: 'center', gap: 50}}><Dau a={at(12, 'Mở')} c={TEAL} size={44}>✓ Trò chuyện mới</Dau><Dau a={at(12, 'để')} c={RED} size={44}>✗ Trò chuyện cũ: dễ bênh</Dau></div>
          </Scene>

          {/* 13 trúng */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 180, display: 'flex', gap: 40, alignItems: 'center'}}><div style={{width: 760, height: 230, boxSizing: 'border-box', padding: 36, borderRadius: 32, background: '#fff', borderTop: `14px solid ${BLU}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', opacity: V(f, at(13, 'khuyên'))}}><Nho size={30}>Kết luận</Nho><H1 size={50} c={BLU}>Nên mở thêm chi nhánh</H1></div><H1 size={90} c={RED} style={{opacity: V(f, at(13, 'lợi'))}}>⚡</H1><div style={{width: 760, height: 230, boxSizing: 'border-box', padding: 36, borderRadius: 32, background: '#fff', borderTop: `14px solid ${RED}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', opacity: V(f, at(13, 'lợi'))}}><Nho size={30}>Cùng báo cáo</Nho><H1 size={50} c={RED}>Lợi nhuận có thể giảm</H1></div></div>
            <Khoi x={120} y={470} w={1680} h={230} at={at(13, 'Kết')} c={CAM}><div style={{...T, fontSize: 36}}>“<b>Luận điểm yếu nhất: khuyến nghị “mở thêm chi nhánh ngay quý 1”.</b> (…) Báo cáo còn tự nhắc lợi nhuận “có thể giảm” vì giá bột tăng, tức là <To a={at(13, 'ngược')} c={RED}>lập luận ngược chiều với kết luận</To>.”</div></Khoi>
            <Vien at={at(13, 'Đọc')} x={960} y={790} c="#0e1628" size={46}>Đọc lướt, rất khó thấy</Vien>
          </Scene>

          {/* 14 3–5 con số */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center'}}><H1 size={64}>Đừng kiểm <span style={{color: RED}}>đều hết</span></H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 290, display: 'flex', justifyContent: 'center', gap: 28}}>{Array.from({length: 9}, (_, i) => { const key = i < 5; const a = at(14, 'Chọn') + i * 4; return <div key={i} style={{width: 150, height: 190, borderRadius: 28, background: key && f >= at(14, 'kiểm', 1) ? TEAL : '#fff', border: `6px solid ${key ? TEAL : '#c9d1dc'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: V(f, a), boxShadow: '0 18px 46px rgba(20,40,80,0.14)'}}><H1 size={70} c={key && f >= at(14, 'kiểm', 1) ? '#fff' : key ? TEAL : '#9aa5b1'}>{key && f >= at(14, 'kiểm', 1) ? '✓' : '#'}</H1></div>; })}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', gap: 60}}><Dau a={at(14, 'đổi')} c={TEAL} size={46}>3–5 số đổi quyết định: kiểm 100%</Dau><Dau a={at(14, 'Còn')} c="#7a8594" size={46}>Còn lại: ngẫu nhiên</Dau></div>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Viết phiếu', 'Cho một quyết định thật', at(15, 'Một')], ['Gắn nhãn, kiểm', '5 con số quan trọng nhất', at(15, 'Hai')], ['Phản biện', 'Ở trò chuyện mới', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 8: Enterprise Search" chu={at(15, 'tìm')} ghi={<>Gắn nhãn, phản biện, tra phí: kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)), mỗi câu một lần. Báo cáo thị trường bánh mì là hư cấu.<br />Ảnh Research chụp tay tháng 10/2026. Mức phí trong bài chỉ để minh họa, hãy xem trang người bán.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(3) - 6} n="1" text="Khi nào" />
          <Buoc at={st(5) + 4} out={en(6) - 6} n="2" text="Phiếu" />
          <Buoc at={st(9) + 4} out={en(9) - 6} n="3" text="Gắn nhãn" />
          <Buoc at={st(10) + 4} out={en(11) - 6} n="4" text="Kiểm" />
          <Buoc at={st(12) + 4} out={en(13) - 6} n="5" text="Phản biện" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
