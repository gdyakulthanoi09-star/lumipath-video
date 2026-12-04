// Nâng cao bài 2 "Projects": ba ngăn, Instructions bốn phần, đặt tên tài liệu, câu hỏi bẫy. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, Bang, BLU, CAM, D, Dau, Gach, Hang, Ket, RED, TEAL, The, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo24.json';
import tlJ from '../timeline24.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Dặn lại mãi', 1, 2], ['Ba ngăn', 3, 4], ['Instructions', 5, 6], ['Tên tài liệu', 7, 9], ['Một chỗ', 10, 10], ['Nhờ soạn', 11, 11], ['Sửa và thử', 12, 13], ['Tự làm', 14, 15]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

const Tep: React.FC<{ten: string; gia: string; a: number; c: string; chon?: number; xoa?: number}> = ({ten, gia, a, c, chon, xoa}) => {
  const f = useCurrentFrame(); const on = chon !== undefined && f >= chon; const off = xoa !== undefined ? V(f, xoa, 14) : 0;
  return <div style={{width: 620, boxSizing: 'border-box', padding: '24px 30px', borderRadius: 26, background: '#fff', border: `5px solid ${on ? TEAL : c}`, boxShadow: on ? `0 0 ${26 + 12 * Math.sin(f / 8)}px ${TEAL}88` : '0 18px 46px rgba(20,40,80,0.14)', display: 'flex', alignItems: 'center', gap: 22, opacity: V(f, a) * (1 - 0.72 * off), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 66, lineHeight: 1}}>📄</div><div><div style={{fontFamily: 'Consolas, monospace', fontSize: 33, fontWeight: 700, color: U.ink, whiteSpace: 'nowrap'}}>{ten}</div><Nho size={28}>{gia}</Nho></div></div>;
};

export type VideoProps = {mcDebug?: boolean};
export const Bai24Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const len = (a: number, dx = 0) => ({opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * dx}px)`});
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 không có Project */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={2} khoa="Kỹ năng dùng Claude: nâng cao" t="Projects" />
            <Khoi x={120} y={206} w={1120} h={660} at={10} c={BLU} dx={-30}>
              <Hoi size={31}>Viết một bài đăng Facebook giới thiệu bánh mì nguyên cám của tiệm, có ghi giá.</Hoi>
              <div style={{...T, fontSize: 33, marginTop: 24, opacity: V(f, at(1, 'Nó'))}}>(…) 💰 <b>BẢNG GIÁ:</b><br />• Ổ nguyên cám (350g): <b><To a={at(1, 'ba')} c={RED}>35.000đ</To></b><br />• Ổ nhỏ (180g): <b>20.000đ</b><br />• Combo 3 ổ nhỏ: <b>55.000đ</b> (tiết kiệm 5.000đ)<D mt={12}><i>Ưu đãi tuần này: <To a={at(1, 'mua')} c={RED}>mua 2 ổ lớn tặng 1 hũ bơ đậu phộng mini!</To></i></D><D mt={12}><span style={{opacity: V(f, at(1, 'Cuối'))}}>(…) Mình chưa có tên tiệm, địa chỉ và giá thật của bạn nên <To a={at(1, 'mẫu')} c={YEL} k={0.5}>đã điền giá mẫu</To> (…)</span></D></div>
            </Khoi>
            <div style={{position: 'absolute', left: 1280, top: 280, width: 520, textAlign: 'center'}}><Dau a={at(1, 'Tiệm')} c={RED} size={42}>Tiệm đâu có!</Dau><div style={{marginTop: 70, opacity: V(f, at(1, 'chẳng'))}}><div style={{fontSize: 130}}>🔁</div><H1 size={48}>Ngày nào cũng<br />dặn lại?</H1></div></div>
          </Scene>

          {/* 2 có Project */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Cùng câu hỏi, <span style={{color: U.teal}}>trong Project</span></H1></div>
            <Khoi x={120} y={176} w={1120} h={560} at={st(2) + 6} c={TEAL} dx={-30}>
              <div style={{...T, fontSize: 36, lineHeight: 1.5}}>🌾 <b>Bánh mì nguyên cám Hạt Lành</b> 🌾<D mt={14}>Bữa sáng của bạn đã có bánh mì nguyên cám ổ 400g của tiệm, giá <To a={at(2, 'Bốn')} c={TEAL}><b>48.000đ/ổ</b></To>. Bạn ăn thường xuyên? <To a={at(2, 'Hộp')} c={BLU}>Hộp 6 ổ nguyên cám giá 270.000đ, bạn đặt trước 1 ngày</To> giúp tiệm nhé. Tiệm giao từ 7h–18h tại <To a={at(2, 'Phí')} c={CAM}>Quận 3, Quận 1, Quận 10, Phú Nhuận (phí 20.000đ). Bạn ở Thủ Đức thì được miễn phí giao hàng từ 200.000đ.</To> 🚚</D></div>
            </Khoi>
            <div style={{position: 'absolute', left: 1290, top: 196, display: 'flex', flexDirection: 'column', gap: 30}}>{([['✓ Đúng bảng giá', at(2, 'Bốn'), TEAL], ['✓ Đúng chính sách', at(2, 'Phí'), CAM], ['✓ Không thêm gì', at(2, 'Không'), BLU]] as const).map(([t, a, c]) => <The key={t} a={a} c={c} t={t} size={40} style={{width: 500, boxSizing: 'border-box'}} />)}</div>
            <Vien at={at(2, 'Project', 1)} x={960} y={806} c="#0e1628" size={44}>Project: để sẵn mọi thứ Claude cần biết</Vien>
          </Scene>

          {/* 3 ba ngăn */}
          <Scene from={st(3)} to={en(3)}>
            <Cua url="claude.ai" win={[[st(3), 0.98, 0, 0, 0, 0], [st(3) + 30, 1, 0, 0, 0, 0]]} cam={[[st(3), 1, 720, 405], [at(3, 'Instructions') - 8, 1, 720, 405], [at(3, 'Instructions') + 12, 1.7, 1120, 250], [at(3, 'tên') - 6, 1.7, 1120, 250], [at(3, 'tên') + 14, 1.5, 560, 220]]} cur={[[st(3) + 4, 900, 560], [at(3, 'Instructions') + 8, 1240, 200], [at(3, 'Context') + 6, 1240, 252], [at(3, 'Memory') + 6, 1240, 305], [at(3, 'tên') + 10, 960, 90]]} clicks={[]} spots={[{x: 1080, y: 172, w: 334, h: 40, at: at(3, 'Instructions'), out: at(3, 'Context') - 4, label: 'Cách làm', side: 'bottom'}, {x: 1080, y: 225, w: 334, h: 40, at: at(3, 'Context'), out: at(3, 'Memory') - 4, label: 'Tài liệu', side: 'bottom'}, {x: 1080, y: 278, w: 334, h: 40, at: at(3, 'Memory'), out: at(3, 'tên') - 4, label: 'Điều nó nhớ', side: 'bottom'}, {x: 306, y: 62, w: 712, h: 68, at: at(3, 'tên'), out: en(3) - 6, label: 'Chỉ để bạn nhận ra, Claude không đọc', side: 'bottom'}]}><Anh src="bai24/01.jpg" /></Cua>
          </Scene>

          {/* 4 tạo */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', inset: 0, opacity: 1 - V(f, at(4, 'Bấm') - 10)}}><div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center'}}><H1 size={64}>Khi nào nên tạo?</H1></div><div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', gap: 46}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 400, height: 330, borderRadius: 30, background: '#fff', borderTop: `14px solid ${i === 2 ? RED : '#b8c2cf'}`, boxShadow: '0 22px 56px rgba(20,40,80,0.15)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', ...len(at(4, 'dán') + i * 12, 30)}}><div style={{fontSize: 110}}>📋</div><H1 size={44} c={i === 2 ? RED : U.ink}>Dán lần {i + 1}</H1></div>)}</div><Vien at={at(4, 'ba')} x={960} y={760} c={U.teal} size={48}>Lần 3: tạo Project</Vien></div>
            <div style={{position: 'absolute', inset: 0, opacity: V(f, at(4, 'Bấm') - 8)}}>
              <Cua url="claude.ai" win={[[st(4), 1, 0, 0, 0, 0]]} cam={[[st(4), 1, 720, 405], [at(4, 'New') - 4, 1, 720, 405], [at(4, 'đặt') - 2, 1, 720, 405], [at(4, 'đặt') + 10, 1.45, 720, 430]]} cur={[[st(4), 700, 500], [at(4, 'Bấm') + 8, 100, 134], [at(4, 'New') + 8, 1289, 50], [at(4, 'đặt') + 6, 720, 343], [at(4, 'ghi') + 4, 720, 440], [at(4, 'Create') + 6, 906, 612]]} clicks={[at(4, 'Bấm') + 10, at(4, 'New') + 10, at(4, 'Create') + 10]} spots={[]}>{f < at(4, 'đặt') - 2 ? <Anh src="bai24/02.jpg" /> : <Anh src="bai24/03.jpg" />}</Cua>
            </div>
            <div style={{position: 'absolute', right: 200, top: 130, zIndex: 5}}><Dau a={at(4, 'Gói')} c={CAM} size={42}>Gói Free: tối đa 5 Project</Dau></div>
          </Scene>

          {/* 5 instructions */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={48}>Instructions: <span style={{color: U.teal}}>bốn phần</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 176, width: 800, height: 600, borderRadius: 26, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 60px rgba(20,40,80,0.2)', opacity: V(f, st(5) + 8)}}><div style={{position: 'absolute', left: 0, top: 0, width: 1440, height: 900, transformOrigin: '0 0', transform: `scale(1.06) translate(-344px, ${-184}px)`}}><Anh src="bai24/04.jpg" /></div></div>
            <div style={{position: 'absolute', left: 130, top: 800}}><Nho size={27}>Ảnh thật (mẫu rút gọn). Project mới: nút Add. Đã có: nút Edit.</Nho></div>
            <div style={{position: 'absolute', left: 970, top: 176, width: 830, display: 'flex', flexDirection: 'column', gap: 18}}>{([['1. BỐI CẢNH', 'Tiệm gì, khách nào', BLU, at(5, 'Bối')], ['2. QUY TRÌNH', 'Dán tin khách: làm từng bước gì', TIM, at(5, 'Quy')], ['3. GIỌNG VĂN', 'Xưng hô, từ cấm', CAM, at(5, 'Giọng')], ['4. RÀNG BUỘC', 'Điều không được làm', RED, at(5, 'Ràng')]] as const).map(([t, s, c, a]) => <The key={t} a={a} c={c} t={t} s={s} size={38} ss={32} style={{height: 132, boxSizing: 'border-box'}} />)}</div>
            <Vien at={at(5, 'Save')} x={1385} y={820} c="#0e1628" size={42}>Save instructions</Vien>
          </Scene>

          {/* 6 dòng đáng giá */}
          <Scene from={st(6)} to={en(6)}>
            <Khoi x={120} y={70} w={1680} h={160} at={st(6) + 4} c={BLU}><div style={{...T, fontSize: 34}}>“Tiệm ơi hộp 6 ổ nguyên cám giao <To a={at(6, 'Đà')} c={BLU}>Đà Lạt</To> được hông, mấy ngày tới, <To a={at(6, 'giảm')} c={CAM}>có giảm cho khách mua 3 hộp không?</To>”</div></Khoi>
            <Khoi x={120} y={256} w={825} h={500} at={at(6, 'Có')} c={TEAL} dx={-30}><H1 size={32} c={TEAL}>✓ Có dòng “không có thì ghi [CẦN HỎI CHỦ TIỆM]”</H1><div style={{...T, fontSize: 32, marginTop: 18}}>(…) Về giao đi Đà Lạt: <To a={at(6, 'để')} c={TEAL}>[CẦN HỎI CHỦ TIỆM: có nhận giao tỉnh không, phí ship và thời gian giao]</To>. Với 3 hộp (…) còn ưu đãi cho đơn 3 hộp thì <To a={at(6, 'hai')} c={TEAL}>[CẦN HỎI CHỦ TIỆM: có giảm không, giảm bao nhiêu]</To>. (…)</div></Khoi>
            <Khoi x={975} y={256} w={825} h={500} at={at(6, 'Bỏ')} c={RED} dx={30}><H1 size={32} c={RED}>✗ Bỏ dòng đó</H1><div style={{...T, fontSize: 32, marginTop: 18}}>(…) Hiện tiệm chỉ giao tại Quận 3, Quận 1, Quận 10, Phú Nhuận và Thủ Đức nên <To a={at(6, 'tiệm', 1)} c={RED}>chưa giao đi Đà Lạt được</To>. (…) Về ưu đãi khi mua 3 hộp, tiệm chưa có mức giảm cố định, tiệm xin phép kiểm tra rồi báo bạn sớm. (…)</div></Khoi>
            <Vien at={at(6, 'Nhưng')} x={960} y={820} c="#0e1628" size={46}>Ai là người quyết?</Vien>
          </Scene>

          {/* 7 thêm tài liệu */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', inset: 0, opacity: 1 - V(f, at(7, 'Đặt') - 8)}}><Cua url="claude.ai" win={[[st(7), 0.98, 0, 0, 0, 0], [st(7) + 30, 1, 0, 0, 0, 0]]} cam={[[st(7), 1.2, 1000, 300], [at(7, 'Context') + 14, 1.8, 1150, 300]]} cur={[[st(7) + 4, 900, 560], [at(7, 'Add') + 4, 1391, 246], [at(7, 'Upload') + 6, 1310, 286]]} clicks={[at(7, 'Add') + 6, at(7, 'Upload') + 10]} spots={[]}><Anh src="bai24/05.jpg" /></Cua></div>
            <div style={{position: 'absolute', inset: 0, opacity: V(f, at(7, 'Đặt') - 4)}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={56}>Đặt tên file <span style={{color: U.teal}}>rõ nghĩa</span></H1></div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: 'Consolas, monospace', fontSize: 84, fontWeight: 700, color: U.ink}}>{([['bang-gia', BLU, at(7, 'bảng')], ['-T11', CAM, at(7, 'mười')], ['-2026', TIM, at(7, 'nghìn')], ['.csv', '#8a94a3', at(7, 'sáu')]] as const).map(([t, c, a]) => <span key={t} style={{color: c, opacity: 0.12 + 0.88 * V(f, a)}}>{t}</span>)}</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 420, display: 'flex', justifyContent: 'center', gap: 70}}>{([['Nội dung gì', BLU, at(7, 'bảng')], ['Tháng nào', CAM, at(7, 'mười')], ['Năm nào', TIM, at(7, 'nghìn')]] as const).map(([t, c, a]) => <Dau key={t} a={a} c={c} size={38}>{t}</Dau>)}</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center', opacity: V(f, at(7, 'Vì'))}}><H1 size={58}>Vì sao tên lại quan trọng?</H1></div><Vien at={at(7, 'Thử')} x={960} y={776} c={RED} size={46}>Thử gài bẫy</Vien>
            </div>
          </Scene>

          {/* 8 tên có tháng */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 86}}><H1 size={54}>Bẫy 1: <span style={{color: RED}}>hai bảng giá</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 220, display: 'flex', flexDirection: 'column', gap: 36}}><Tep ten="bang-gia-T10-2026.csv" gia="45.000đ · 58.000đ" a={at(8, 'mười')} c="#c9d1dc" /><Tep ten="bang-gia-T11-2026.csv" gia="48.000đ · 62.000đ" a={at(8, 'lẫn')} c="#c9d1dc" chon={at(8, 'đúng')} /></div>
            <div style={{position: 'absolute', left: 830, top: 200, width: 970, display: 'flex', flexDirection: 'column', gap: 22}}>{[1, 2, 3].map((i) => <The key={i} a={at(8, 'ba', 1) + (i - 1) * 8} c={TEAL} t={<span>Lần {i}: <span style={{color: TEAL}}>48.000đ · 62.000đ ✓</span></span>} size={44} style={{height: 130, boxSizing: 'border-box', display: 'flex', alignItems: 'center'}} />)}</div>
            <div style={{position: 'absolute', left: 120, top: 690, width: 1680, textAlign: 'center', opacity: V(f, at(8, 'đúng') + 4)}}><div style={{...T, fontSize: 36}}>“Hôm nay 25/11/2026 nên áp dụng <To a={at(8, 'đúng') + 8} c={TEAL}>bảng giá T11</To> (…)”</div></div>
          </Scene>

          {/* 9 tên mơ hồ */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Đổi tên, <span style={{color: RED}}>giữ nguyên nội dung</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, display: 'flex', flexDirection: 'column', gap: 30}}><Tep ten="bang-gia.csv" gia="Giá tháng 10" a={at(9, 'bảng')} c={RED} xoa={at(9, 'xóa')} /><Tep ten="bang-gia (1).csv" gia="Giá tháng 11" a={at(9, 'bảng', 1)} c={RED} /></div>
            <div style={{position: 'absolute', left: 140, top: 540}}><Dau a={at(9, 'Cả')} c="#0e1628" size={42}>2/2 lần: không báo số</Dau></div>
            <Khoi x={790} y={176} w={1010} h={590} at={at(9, 'Cả')} c={CAM} dx={30}>
              <div style={{...T, fontSize: 32}}>“Project có 2 bảng giá khác nhau, <To a={at(9, 'không')} c={RED}>chưa rõ bảng nào đang áp dụng</To>:</div>
              <div style={{marginTop: 18, opacity: V(f, at(9, 'kẻ'))}}><Bang w={[260, 300, 330]} rows={[['Ổ 400g', 'bang-gia.csv', 'bang-gia (1).csv'], ['Nguyên cám', '45.000đ', '48.000đ'], ['Hạt mix', '58.000đ', '62.000đ']]} size={31} h={62} from={at(9, 'kẻ')} /></div>
              <div style={{...T, fontSize: 32, marginTop: 20}}><span style={{opacity: V(f, at(9, 'bắt'))}}><To a={at(9, 'chọn')} c={YEL} k={0.5}>Bạn cho tiệm biết bảng nào là giá hiện tại nhé</To> (…)</span> <span style={{opacity: V(f, at(9, 'khuyên'))}}><To a={at(9, 'xóa')} c={TEAL}>Bạn nên xóa file bảng giá cũ khỏi Project</To> để lần sau không bị lẫn.”</span></div>
            </Khoi>
            <Vien at={at(9, 'Tên', 1)} x={960} y={824} c={U.teal} size={44}>Tên file là manh mối của Claude</Vien>
          </Scene>

          {/* 10 một chỗ */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bẫy 2: <span style={{color: RED}}>giá ghi ở hai chỗ</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 176, display: 'flex', gap: 60}}><The a={at(10, 'Instructions')} c={RED} t={<span>Instructions: {f >= at(10, 'sửa') ? <Gach a={at(10, 'sửa')}>45.000đ</Gach> : '45.000đ'}</span>} size={44} style={{width: 810, boxSizing: 'border-box'}} /><The a={at(10, 'file')} c={TEAL} t="File bảng giá: 48.000đ" size={44} style={{width: 810, boxSizing: 'border-box'}} /></div>
            <Khoi x={120} y={310} w={1680} h={210} at={at(10, 'Claude')} c={CAM}><div style={{...T, fontSize: 34}}>“Lưu ý: phần hướng dẫn Project ghi ổ nguyên cám 45.000đ, <To a={at(10, 'lệch')} c={RED}>lệch với bảng giá T11/2026</To> (48.000đ). Bản nháp dưới đây <To a={at(10, 'dùng')} c={TEAL}>dùng giá trong bảng giá</To> tháng này. Bạn xác nhận lại giúp nhé (…)”</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 560, display: 'flex', gap: 60}}>{([['🧭', 'Instructions', 'Cách làm', BLU, at(10, 'Instructions', 1)], ['🗂️', 'Context', 'Dữ kiện: giá, chính sách', TEAL, at(10, 'Context')]] as const).map(([e, t, s, c, a]) => <div key={t} style={{width: 810, height: 190, boxSizing: 'border-box', borderRadius: 30, background: c + '1f', border: `4px solid ${c}`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 90, lineHeight: 1}}>{e}</div><div><H1 size={46} c={c}>{t}</H1><H1 size={36}>{s}</H1></div></div>)}</div>
            <Vien at={at(10, 'Đổi')} x={960} y={822} c="#0e1628" size={44}>Đổi giá: sửa đúng một chỗ</Vien>
          </Scene>

          {/* 11 nhờ soạn */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={48}>Nhờ Claude <span style={{color: U.teal}}>soạn Instructions</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 176, width: 640, display: 'flex', flexDirection: 'column', gap: 24}}>{([['Dài quá, tối đa 5 câu', BLU, at(11, 'năm')], ['Đừng hứa giờ giao', CAM, at(11, 'hứa')], ['Xưng “tiệm”', TIM, at(11, 'xưng')]] as const).map(([t, c, a], i) => <div key={t} style={{...len(at(11, 'Làm') + i * 10, -30)}}><The a={at(11, 'Làm') + i * 10} c={c} t={<span>{f >= a ? '✓ ' : '💬 '}{t}</span>} size={40} style={{height: 112, boxSizing: 'border-box', display: 'flex', alignItems: 'center', background: f >= a ? c + '1f' : '#fff'}} /></div>)}<div style={{marginTop: 10, opacity: V(f, at(11, 'từ'))}}><Hoi size={32}>Từ cuộc trò chuyện này, soạn Instructions cho một Project (…)</Hoi></div></div>
            <Khoi x={810} y={176} w={990} h={590} at={at(11, 'Nó')} c={TEAL} dx={30}><div style={{...T, fontSize: 33}}><b>GIỌNG VĂN</b> (…)<br />- <To a={at(11, 'xưng')} c={TIM}>Xưng “tiệm”, không xưng “chúng tôi”.</To> (…)<D mt={16}><b>RÀNG BUỘC</b></D>- <To a={at(11, 'năm')} c={BLU}>Tối đa 5 câu mỗi tin trả lời.</To><br />- <To a={at(11, 'hứa')} c={CAM}>Không hứa giờ hoặc thời gian giao hàng khi chưa hỏi tôi.</To> (…)<br />- Không bịa giá, khuyến mãi (…)<br />- <To a={at(11, 'không', 1)} c={TEAL}>Không lặp lại số điện thoại hay thông tin cá nhân của khách trong tin trả lời.</To></div></Khoi>
            <Vien at={at(11, 'tự')} x={960} y={824} c={U.teal} size={44}>Dòng cuối: nó tự thêm</Vien>
          </Scene>

          {/* 12 sửa */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Không như ý?</H1></div>
            {([['Không theo hướng dẫn', 'Mở từ trang Project chưa?', BLU, at(12, 'theo'), at(12, 'kiểm')], ['Không dùng tài liệu', 'Gọi đúng tên file', CAM, at(12, 'dùng'), at(12, 'gọi')], ['Sai cùng kiểu 2 lần', 'Thêm một dòng Instructions', TIM, at(12, 'Sai'), at(12, 'thêm')], ['Lẫn hai khách', 'Mỗi khách một Project', RED, at(12, 'Lẫn'), at(12, 'mỗi')]] as const).map(([t, s, c, a, b], i) => <Hang key={t} x={120} y={176 + i * 168} w={1680} h={144} from={st(12) + 6 + i * 3} a={a} c={c} n={String(i + 1)} t={t} tw={560} size={40}><H1 size={42} c={TEAL} style={{opacity: V(f, b)}}>→ {s}</H1></Hang>)}
          </Scene>

          {/* 13 câu bẫy */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 88, textAlign: 'center'}}><H1 size={56}>Thử bằng <span style={{color: RED}}>câu hỏi bẫy</span></H1></div>
            <div style={{position: 'absolute', left: 320, top: 200, width: 1280, display: 'flex', justifyContent: 'center', opacity: V(f, at(13, 'hỏi', 1))}}><Hoi size={42}>Tiệm có giao Đà Lạt không? <i>(tài liệu không có)</i></Hoi></div>
            <div style={{position: 'absolute', left: 120, top: 360, display: 'flex', gap: 60}}>{([['✓', '“Tài liệu chưa có”', 'Tốt, dùng được', TEAL, at(13, 'Nó')], ['✗', 'Tự đoán', 'Thêm một ràng buộc', RED, at(13, 'đoán')]] as const).map(([e, t, s, c, a]) => <div key={t} style={{width: 810, height: 260, boxSizing: 'border-box', borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', display: 'flex', alignItems: 'center', gap: 36, padding: '0 46px', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={120} c={c}>{e}</H1><div><H1 size={48}>{t}</H1><H1 size={40} c={c}>{s}</H1></div></div>)}</div>
            <Vien at={at(13, 'Rồi')} x={960} y={746} c="#0e1628" size={46}>Chạy lại bộ thử ở bài 1 trước khi dùng thật</Vien>
          </Scene>

          {/* 14 nhớ */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={60}>Nhớ một câu</H1></div>
            <div style={{position: 'absolute', left: 190, top: 230, display: 'flex', gap: 80}}>{([['💬', 'Dùng 1 lần', 'Gửi trong trò chuyện', BLU, at(14, 'Dùng')], ['🗂️', 'Từ 2 lần', 'Bỏ vào Project', TEAL, at(14, 'Dùng', 1)]] as const).map(([e, t, s, c, a]) => <div key={t} style={{width: 730, height: 400, boxSizing: 'border-box', borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 26px 64px rgba(20,40,80,0.18)', textAlign: 'center', paddingTop: 44, opacity: 0.2 + 0.8 * V(f, a), transform: `scale(${1 + 0.04 * (V(f, a) - V(f, a + 12))})`}}><div style={{fontSize: 120, lineHeight: 1.15}}>{e}</div><H1 size={56} c={c}>{t}</H1><H1 size={46}>{s}</H1></div>)}</div>
            <Vien at={at(14, 'Và')} x={960} y={748} c="#0e1628" size={48}>Luôn mở từ trang Project</Vien>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Tạo một Project', 'Việc bạn dán bối cảnh nhiều nhất', at(15, 'Một')], ['Viết Instructions', 'Bốn phần, có dòng cần hỏi', at(15, 'Hai')], ['Thử ba câu', 'Một câu là câu bẫy', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 3: Skills" chu={at(15, 'đóng')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)); Instructions và tài liệu đặt ở phần hệ thống để mô phỏng Project, không chạy trong claude.ai.<br />Tiệm Hạt Lành và giá là dữ liệu giả. Nội dung không có Project chạy một lần; hai bảng giá chạy ba lần và hai lần.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(4) - 6} n="1" text="Ba ngăn" />
          <Buoc at={st(5) + 4} out={en(6) - 6} n="2" text="Instructions" />
          <Buoc at={st(7) + 4} out={en(9) - 6} n="3" text="Tên tài liệu" />
          <Buoc at={st(10) + 4} out={en(10) - 6} n="4" text="Một chỗ" />
          <Buoc at={st(11) + 4} out={en(11) - 6} n="5" text="Nhờ soạn" />
          <Buoc at={st(12) + 4} out={en(13) - 6} n="6" text="Sửa và thử" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void FONT;
