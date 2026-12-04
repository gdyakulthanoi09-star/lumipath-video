// Video bài 20 "Thư viện 42 prompt": điền, thêm bối cảnh, soát lời hứa. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, Ngoac, S, So, To, V} from './Khung';
import {Bang, BLU, CAM, D, Dau, Gach, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo20.json';
import tlJ from '../timeline20.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);

const MAU = ['Chào anh/chị [Tên],', 'Cảm ơn anh/chị đã phản hồi. Chúng tôi rất tiếc vì trải nghiệm về [vấn đề khách nêu] chưa như anh/chị mong đợi.', 'Sau khi kiểm tra, chúng tôi ghi nhận: [sự việc, nêu ngắn gọn, trung lập, không đổ lỗi cho khách].', 'Để giải quyết, chúng tôi xin đề xuất: [đổi / hoàn tiền / bồi thường cụ thể (…)].', 'Thời hạn: (…) trong [X] ngày làm việc (…)', '(…) liên hệ [hotline/email].', '[Tên – Bộ phận CSKH]'];
const NHOM: [string, string, string, string][] = [['👥', 'Nhân sự, hành chính', BLU, 'Nhân'], ['🛍️', 'Kinh doanh, chăm khách', CAM, 'Kinh'], ['📣', 'Marketing', TIM, 'Marketing'], ['🧮', 'Tài chính, kế toán', TEAL, 'Tài'], ['⚙️', 'Vận hành', '#51606f', 'Vận'], ['🧭', 'Quản lý', RED, 'Quản'], ['🪄', 'Prompt viết prompt', '#0e1628', 'nhóm']];
const CHAP = [['Vẫn chung chung?', 1, 2], ['Điền', 3, 3], ['Bối cảnh', 4, 4], ['Ba bước', 5, 5], ['Bảy nhóm', 6, 7], ['Sửa prompt', 8, 8], ['Sổ của bạn', 9, 9], ['Tự làm', 10, 10]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai20Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dán nguyên */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={20} t="Thư viện 42 prompt theo phòng ban" />
            <Khoi x={120} y={210} w={760} h={410} at={10} c={TIM} dx={-30}><Nho size={26}>Mẫu 10: trả lời khiếu nại, dán nguyên</Nho><div style={{marginTop: 10}}><Ngoac lines={['Khách khiếu nại: “[nội dung]”. Sự thật phía công ty: [sự việc]. Hướng xử lý: [đổi/hoàn/bồi thường].', 'Soạn phản hồi: xin lỗi đúng mức (…), giải thích ngắn, phương án cụ thể, thời hạn. Dưới 150 chữ.']} n={f >= at(1, 'chưa') ? 3 : 0} size={34} c={YEL} /></div></Khoi>
            <Khoi x={920} y={210} w={880} h={620} at={at(1, 'Claude')} c={RED} dx={30}><Nho size={26}>Claude trả về</Nho><div style={{marginTop: 8}}><Ngoac lines={MAU} n={Math.max(0, Math.floor((f - at(1, 'đầy')) / 5))} size={30} serif gap={7} c={RED} /></div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 640, width: 760, textAlign: 'center', opacity: V(f, at(1, 'Mẫu', 2))}}><H1 size={48}>Mẫu có sẵn,</H1><H1 size={54} c={RED}>sao vẫn chung chung?</H1></div>
          </Scene>

          {/* 2 khuôn bánh */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 140, top: 180, width: 560, height: 460, borderRadius: 60, border: `16px dashed ${CAM}`, background: f >= at(2, 'Bột', 1) ? '#fff3df' : 'transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transition: 'none'}}><div style={{fontSize: 150, opacity: f >= at(2, 'Bột', 1) ? 1 : 0.25, transform: `scale(${f >= at(2, 'Bột', 1) ? S(f, at(2, 'Bột', 1)) : 1})`}}>🥮</div><H1 size={48} c={CAM}>Cái khuôn</H1></div>
            <div style={{position: 'absolute', left: 140, width: 560, top: 680, textAlign: 'center', opacity: V(f, at(2, 'không'))}}><H1 size={38} c="#7a8594">Không có bột: chỉ ra cái khuôn</H1></div>
            <div style={{position: 'absolute', left: 820, top: 170, width: 980}}><H1 size={56} style={{opacity: V(f, at(2, 'Bột', 1))}}>Bột = <span style={{color: U.teal}}>chuyện thật của bạn</span></H1><div style={{marginTop: 34, display: 'flex', flexDirection: 'column', gap: 26}}><The a={at(2, 'khách')} c={BLU} n="1" t="Khách nói gì" s="“Nồi chiên mua 3 ngày đã rò nước ở khay…”" size={46} ss={34} /><The a={at(2, 'sự')} c={CAM} n="2" t="Sự thật ra sao" s="Hotline nghỉ trưa; nồi chưa kiểm" size={46} ss={34} /><The a={at(2, 'xử')} c={TEAL} n="3" t="Bạn xử lý thế nào" s="Đổi máy mới, shop trả phí" size={46} ss={34} /></div></div>
          </Scene>

          {/* 3 điền ba chỗ */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Điền đủ <span style={{color: U.teal}}>ba chỗ</span></H1></div>
            <Khoi x={120} y={176} w={1120} h={670} at={st(3) + 8} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.45, color: U.ink}}>“Chúng tôi rất tiếc vì <To a={at(3, 'nồi')} c={TEAL}>nồi chiên mới dùng 3 ngày đã rò nước ở khay</To>, và hai cuộc gọi tới hotline chưa được hỗ trợ.<D mt={10}><To a={at(3, 'giờ')} c={TEAL}>Hotline nghỉ trưa từ 12h–13h</To> hằng ngày (…)</D><D mt={10}>Về sản phẩm, chúng tôi sẽ đổi máy mới cho anh/chị và shop chịu toàn bộ phí vận chuyển. (…)</D><D mt={10}>Anh/chị vui lòng xác nhận đồng ý đổi máy <To a={at(3, 'bảy')} c={RED}>trước 17h ngày 27/11</To>. Máy mới sẽ được gửi đi <To a={at(3, 'hai', 1)} c={RED}>trong vòng 2 ngày làm việc</To> (…)</D><D mt={14}><i><To a={at(3, 'ghi')} c={YEL} k={0.6}>Lưu ý: mốc 27/11 và “2 ngày làm việc” là mình tự đặt, bạn chỉnh theo năng lực thực tế của shop nhé.</To></i>”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1290, top: 190, width: 510, display: 'flex', flexDirection: 'column', gap: 28}}><The a={at(3, 'Khác')} c={TEAL} n="✓" t="Đúng chuyện" size={44} /><The a={at(3, 'Hai', 2)} c={RED} n="!" t="Hai mốc tự đặt" s="Bạn đâu có nói" size={42} ss={34} /><The a={at(3, 'ghi')} c={YEL} n="i" t="Có ghi chú cuối" size={42} /></div>
            <Vien at={at(3, 'Không')} x={1545} y={760} c={RED} size={38}>Không đọc = đã hứa</Vien>
          </Scene>

          {/* 4 thêm bối cảnh */}
          <Scene from={st(4)} to={en(4)}>
            <Khoi x={120} y={76} w={1680} h={150} at={st(4) + 6} c={BLU}><div style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, lineHeight: 1.45, color: U.ink}}><span style={{color: BLU}}>+</span> <To a={at(4, 'tôi')} c={BLU}>Tôi là chủ shop đồ gia dụng nhỏ ở Đà Nẵng</To>; <To a={at(4, 'gửi')} c={CAM}>phản hồi gửi qua Zalo cho chị Hạnh, khách mua lần thứ ba, giọng đang bực</To>. <To a={at(4, 'giọng')} c={TIM}>Xưng shop, gọi chị.</To> (…) <To a={at(4, 'hạn')} c={TEAL}>lấy máy trong 24 giờ, đổi xong trong 3 ngày.</To></div></Khoi>
            <Khoi x={120} y={258} w={1180} h={590} at={at(4, 'Lần')} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 34, lineHeight: 1.46, color: U.ink}}>“<To a={at(4, 'chị')} c={TEAL}>Chào chị Hạnh,</To><D mt={8}>Shop xin lỗi vì chị vừa dùng nồi chiên 3 ngày đã gặp tình trạng rò nước ở khay (…) <To a={at(4, 'cảm')} c={TEAL}>Cảm ơn chị đã tin tưởng shop qua ba lần mua hàng.</To> (…)</D><D mt={8}>• Shop đổi cho chị nồi mới, phí vận chuyển shop chịu.<br />• Shop sẽ sắp xếp lấy máy cũ <To a={at(4, 'bốn')} c={TEAL}>trong vòng 24 giờ</To>.<br />• Việc đổi máy hoàn tất <To a={at(4, 'ba', 1)} c={TEAL}>trong vòng 3 ngày</To>.</D><D mt={8}>(…) Nếu cần gấp, chị cứ nhắn thẳng qua Zalo này, <Gach a={at(4, 'ngay')} mo={0.2}><To a={at(4, 'Shop')} c={RED}>shop sẽ trả lời ngay</To></Gach>.”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1340, top: 290, width: 460, textAlign: 'center', opacity: V(f, at(4, 'Còn'))}}><div style={{fontSize: 130}}>🔎</div><H1 size={44}>Còn chỗ nào phải xóa?</H1><div style={{marginTop: 40, opacity: V(f, at(4, 'hứa'))}}><H1 size={44} c={RED}>Lời hứa bạn không nói</H1></div></div>
          </Scene>

          {/* 5 ba bước */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Dùng mẫu theo <span style={{color: U.teal}}>ba bước</span></H1></div>
            <TheTo x={120} y={220} w={540} h={500} from={st(5) + 6} a={at(5, 'Một')} c={BLU} e="✏️" t="1. Điền hết [ ]" s="Chỗ nào không có, ghi “chưa có”" size={50} es={130} />
            <TheTo x={690} y={220} w={540} h={500} from={st(5) + 10} a={at(5, 'Hai')} c={CAM} e="🧭" t="2. Thêm bối cảnh" s="Một câu ở đầu: ai, gửi ai, giọng" size={50} es={130} />
            <TheTo x={1260} y={220} w={540} h={500} from={st(5) + 14} a={at(5, 'Ba', 1)} c={RED} e="🔎" t="3. Soát" s={<><b>Lời hứa</b> và <b>con số</b></>} size={50} es={130} />
            <Vien at={at(5, 'Cái')} x={960} y={806} c="#0e1628" size={44}>Cái bạn không nói: xóa hoặc sửa</Vien>
          </Scene>

          {/* 6 bảy nhóm */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Thư viện: <span style={{color: U.teal}}>bảy nhóm</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 186, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 26}}>{NHOM.map(([e, t, c, w], i) => { const a = i === 6 ? at(6, 'nhóm', 1) : at(6, w); return <div key={t} style={{height: 260, gridColumn: i === 6 ? 'span 2' : undefined, borderRadius: 32, background: i === 6 ? c : '#fff', borderTop: `12px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.14)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 14px', opacity: 0.18 + 0.82 * V(f, a), transform: `scale(${1 + 0.03 * (V(f, a) - V(f, a + 12))})`}}><div style={{fontSize: 92, lineHeight: 1.25}}>{e === '🪄' ? '✨' : e}</div><H1 size={38} c={i === 6 ? '#fff' : c}>{t}</H1></div>; })}</div>
            <Vien at={at(6, 'Đừng')} x={960} y={806} c="#0e1628" size={44}>Đừng học hết · Chọn 5 cái lặp lại mỗi tuần</Vien>
          </Scene>

          {/* 7 hỏi Claude chọn */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Chưa biết chọn? <span style={{color: U.teal}}>Để Claude hỏi</span></H1></div>
            <Khoi x={120} y={170} w={1680} h={178} at={st(7) + 8} c={BLU}><Hoi size={36}>Tôi làm hành chính ở công ty xây dựng 40 người. <To a={at(7, 'Dán')} c={BLU}>[danh sách 42 tên mẫu]</To>. <To a={at(7, 'dặn')} c={CAM}>Hỏi tôi 2 câu về việc lặp lại mỗi tuần của tôi</To>, rồi chọn đúng 5 cái tôi nên làm trước.</Hoi></Khoi>
            <Khoi x={120} y={372} w={1680} h={420} at={at(7, 'Nó', 1)} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 38, lineHeight: 1.5, color: U.ink}}>“<b>1. Trong một tuần bình thường, <To a={at(7, 'tốn')} c={CAM}>3 việc lặp lại nào tốn nhiều thời gian nhất</To> của bạn?</b> (…)<D mt={16}><b>2. Trong các việc đó, <To a={at(7, 'viết')} c={TIM}>việc nào bạn phải viết hoặc soạn lại từ đầu mỗi lần</To>,</b> và việc nào chỉ là xử lý số liệu hoặc giấy tờ có sẵn? (…)</D><D mt={16}>Bạn trả lời ngắn gọn cũng được, <To a={at(7, 'Trả')} c={TEAL}>tôi sẽ chọn 5 prompt dựa trên đó.</To>”</D></div></Khoi>
          </Scene>

          {/* 8 sửa prompt */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 80, display: 'flex', gap: 30, alignItems: 'center'}}><H1 size={48}>Bắt Claude <span style={{color: U.teal}}>sửa prompt</span></H1><div style={{opacity: V(f, at(8, 'viết')), whiteSpace: 'nowrap'}}><Hoi size={34}>“Viết bài Facebook bán bánh trung thu.”</Hoi></div></div>
            <div style={{position: 'absolute', left: 120, top: 180, opacity: V(f, at(8, 'Claude'))}}><Bang w={[220, 730, 730]} size={30} h={86} from={at(8, 'Claude')} rows={[['', 'Tình trạng', 'Hậu quả'], ['Context', 'Gần như không có. AI không biết shop là ai (…)', 'Giống mọi shop'], ['Task', 'Mơ hồ. Không rõ mục tiêu (…)', 'Giới thiệu chung (…)'], ['Rules', 'Không có. Không có độ dài, giọng văn (…)', 'Dùng công thức mặc định (…)']]} noi={[[1, 0, at(8, 'Bối'), BLU], [2, 0, at(8, 'Nhiệm'), CAM], [3, 0, at(8, 'Quy'), TEAL]]} /></div>
            <Khoi x={120} y={556} w={1680} h={290} at={at(8, 'Rồi')} c={TEAL}><Nho size={26}>Claude viết lại thành khuôn, trích</Nho><div style={{marginTop: 6}}><Ngoac lines={['Tôi là chủ shop [tên shop], bán bánh trung thu handmade tại [khu vực], hoạt động [x năm].', '- Khách mục tiêu: [vd: nhân viên văn phòng 28–40 tuổi, mua biếu đối tác/gia đình]', '- Điểm khác biệt THẬT: [vd: ít ngọt, nhân tự nấu mỗi sáng (…)] (…) Không bịa thông tin ngoài phần Context.']} n={Math.max(0, Math.floor((f - at(8, 'chỗ', 1)) / 4))} size={33} gap={6} c={YEL} /></div></Khoi>
          </Scene>

          {/* 9 sổ của bạn */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={56}>Thư viện <span style={{color: U.teal}}>của riêng bạn</span></H1></div>
            <TheTo x={120} y={220} w={400} h={470} from={st(9) + 6} a={at(9, 'che')} c={RED} e="🙈" t="Che dữ liệu" s="Trước khi dán" size={46} es={120} />
            <TheTo x={547} y={220} w={400} h={470} from={st(9) + 10} a={at(9, 'chép')} c={BLU} e="📋" t="Chép về" s="Dùng tới lần hai" size={46} es={120} />
            <TheTo x={974} y={220} w={400} h={470} from={st(9) + 14} a={at(9, 'sửa')} c={CAM} e="✍️" t="Sửa giọng" s="Theo giọng mình" size={46} es={120} />
            <TheTo x={1401} y={220} w={400} h={470} from={st(9) + 18} a={at(9, 'ghi')} c={TEAL} e="📅" t="Ghi ngày" s="Biết bản nào mới" size={46} es={120} />
            <Vien at={at(9, 'Thư')} x={960} y={800} c="#0e1628" size={46}>Thư viện tốt nhất là cái bạn đã sửa</Vien>
          </Scene>

          {/* 10 */}
          <Scene from={st(10)} to={TOTAL + 30} noOut>
            <Ket viec={[['Chọn năm mẫu', 'Việc lặp lại mỗi tuần', at(10, 'Một')], ['Chạy một mẫu', 'Ba bước, gạch lời hứa tự đặt', at(10, 'Hai')], ['Chép vào sổ', 'Bản bạn đã sửa', at(10, 'Ba', 1)]]} hen={at(10, 'Hẹn')} tiep="Bài 21: Bảng thuật ngữ" chu={at(10, 'mốt')} ghi={<>Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)); mỗi câu chạy một lần.<br />Tên, số điện thoại, shop là hư cấu.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(3) - 6} n="1" text="Điền hết" />
          <Buoc at={st(4) + 4} out={en(4) - 6} n="2" text="Thêm bối cảnh" />
          <Buoc at={st(5) + 4} out={en(5) - 6} n="3" text="Soát" />
          <Buoc at={st(6) + 4} out={en(7) - 6} n="7" text="Bảy nhóm" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="✎" text="Sửa prompt" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void So;
