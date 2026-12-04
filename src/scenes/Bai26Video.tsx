// Nâng cao bài 4 "Artifacts": công cụ bấm được, phần Claude tự quyết, ca thử, sửa một điểm, chia sẻ. Công cụ chạy thật.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, BLU, CAM, D, Dau, Hang, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo26.json';
import tlJ from '../timeline26.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Cái nào đúng?', 1, 2], ['Tạo', 3, 4], ['Phần tự quyết', 5, 6], ['Ca thử', 7, 9], ['Sửa một điểm', 10, 11], ['Thứ tự', 12, 12], ['Chia sẻ', 13, 13], ['Tự làm', 14, 15]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.42, color: U.ink};
// Cắt một phần ảnh công cụ thật (ảnh gốc 1240×1800): sy là mép trên trong ảnh gốc, k là tỉ lệ.
const Cat: React.FC<{src: string; x: number; y: number; w: number; h: number; sy?: number; sx?: number; k: number; a: number; c?: string}> = ({src, x, y, w, h, sy = 0, sx = 200, k, a, c = '#fff'}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 26, overflow: 'hidden', background: '#fff', border: `5px solid ${c}`, boxSizing: 'border-box', boxShadow: '0 24px 60px rgba(20,40,80,0.2)', opacity: V(f, a), transform: `scale(${0.96 + 0.04 * V(f, a)})`}}><Img src={staticFile('bai26/' + src + '.png')} style={{position: 'absolute', left: -sx * k, top: -sy * k, width: 1240 * k}} /></div>; };
const MA: React.CSSProperties = {fontFamily: 'Consolas, monospace', whiteSpace: 'pre', lineHeight: 1.5, color: '#e8eef8'};

export type VideoProps = {mcDebug?: boolean};
export const Bai26Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 hai con số */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={4} khoa="Kỹ năng dùng Claude: nâng cao" t="Artifacts" />
            <Cat src="26b1-thuong" x={120} y={206} w={640} h={660} sx={215} sy={660} k={0.79} a={8} c={TEAL} />
            <Cat src="26b1-margin" x={800} y={206} w={640} h={660} sx={215} sy={660} k={0.79} a={at(1, 'Bấm')} c={CAM} />
            <div style={{position: 'absolute', left: 1480, top: 230, width: 320, display: 'flex', flexDirection: 'column', gap: 26}}><The a={at(1, 'Vốn')} c={BLU} t="135.000đ" s="vốn và ship" size={44} ss={32} /><The a={at(1, 'ba', 1)} c={TIM} t="30%" s="lợi nhuận" size={44} ss={32} /><div style={{textAlign: 'center', marginTop: 20, opacity: V(f, at(1, 'Cái'))}}><H1 size={50}>Cái nào đúng?</H1></div><div style={{textAlign: 'center', opacity: V(f, at(1, 'Cả'))}}><H1 size={64} c={TEAL}>Cả hai</H1></div></div>
          </Scene>

          {/* 2 Artifact là gì */}
          <Scene from={st(2)} to={en(2)}>
            <Cua url="claude.ai" win={[[st(2), 0.98, 0, 0, 0, 0], [st(2) + 30, 1, 0, 0, 0, 0]]} cam={[[st(2), 1, 720, 405], [at(2, 'khung') - 4, 1, 720, 405], [at(2, 'khung') + 16, 1.35, 1060, 420]]} cur={[[st(2) + 4, 900, 600], [at(2, 'bấm') + 4, 1070, 230]]} clicks={[at(2, 'bấm') + 6]} spots={[]}><Anh src="bai26/01.jpg" /></Cua>
            <div style={{position: 'absolute', left: 230, top: 700, display: 'flex', gap: 24}}><Dau a={at(2, 'Công')} c={BLU} size={36}>Công cụ nhỏ</Dau><Dau a={at(2, 'sơ')} c={CAM} size={36}>Sơ đồ</Dau><Dau a={at(2, 'tài')} c={TIM} size={36}>Tài liệu</Dau></div>
          </Scene>

          {/* 3 yêu cầu */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 86}}><H1 size={50}>Yêu cầu <span style={{color: U.teal}}>ngắn mà đủ</span></H1></div>
            <Khoi x={120} y={190} w={1680} h={400} at={st(3) + 6} c={BLU}><Hoi size={40}>Tạo công cụ nhỏ dạng Artifact tính giá bán lẻ cho chủ shop: <To a={at(3, 'nhập')} c={BLU}>nhập giá vốn, phí vận chuyển, % lợi nhuận mong muốn</To>, <To a={at(3, 'hiện')} c={TEAL}>hiện giá bán đề xuất</To>. Giao diện tiếng Việt, tiền VNĐ có dấu chấm ngăn hàng nghìn.<br /><span style={{opacity: V(f, at(3, 'cuối'))}}><To a={at(3, 'cuối')} c={YEL} k={0.5}>Cuối câu trả lời, liệt kê những điểm bạn tự quyết để tôi kiểm tra.</To></span></Hoi></Khoi>
            <div style={{position: 'absolute', left: 120, top: 660, display: 'flex', gap: 40}}><Dau a={at(3, 'Mở')} c={TEAL} size={44}>✓ Trò chuyện thường</Dau><Dau a={at(3, 'chat')} c={RED} size={44}>✗ Chat ẩn danh</Dau></div>
          </Scene>

          {/* 4 xin phép */}
          <Scene from={st(4)} to={en(4)}>
            <Cua url="claude.ai" win={[[st(4), 0.98, 0, 0, 0, 0], [st(4) + 30, 1, 0, 0, 0, 0]]} cam={[[st(4), 1, 720, 450], [at(4, 'Publish') - 4, 1, 720, 450], [at(4, 'Publish') + 14, 1.4, 860, 600]]} cur={[[st(4) + 4, 1100, 300], [at(4, 'đọc') + 6, 760, 458], [at(4, 'Allow') + 6, 1160, 693]]} clicks={[at(4, 'Allow') + 10]} spots={[]}><Anh src="bai26/02.jpg" y={-90} /></Cua>
            <div style={{position: 'absolute', left: 260, top: 125}}><Dau a={at(4, 'lưu')} c={BLU} size={40}>Chỉ lưu vào tài khoản của bạn</Dau></div>
            <div style={{position: 'absolute', left: 1000, top: 125}}><Dau a={at(4, 'Mặc')} c={TEAL} size={40}>🔒 Mặc định riêng tư</Dau></div>
          </Scene>

          {/* 5 tự quyết */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Phần Claude <span style={{color: CAM}}>tự quyết</span></H1></div>
            <Khoi x={120} y={176} w={1180} h={640} at={st(5) + 6} c={CAM} dx={-30}><div style={{...T, fontSize: 31}}>“<b>Những điểm tôi tự quyết, bạn kiểm tra giúp:</b><D mt={10}>1. <b>Cách hiểu “% lợi nhuận”:</b> mặc định <To a={at(5, 'Lãi')} c={BLU}>tính trên tổng vốn</To> (…)</D><D mt={8}>2. <b><To a={at(5, 'Phí')} c={TIM}>Phí ship cộng vào vốn</To></b> (…)</D><D mt={8}>3. <b>Làm tròn:</b> mặc định <To a={at(5, 'Làm')} c={TEAL}>làm tròn lên đến 1.000đ</To> (…)</D><D mt={8}>4. Lãi thực tế (…) &nbsp; 5. Giới hạn nhập (…) &nbsp; 6. Báo lỗi (…)</D><D mt={8}>7. <b>Chưa tính:</b> <To a={at(5, 'Chưa')} c={RED}>thuế (VAT), phí sàn, phí đóng gói, chiết khấu</To> (…)</D><D mt={8}>8. Giao diện (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 1340, top: 200, width: 460, textAlign: 'center'}}><div style={{opacity: V(f, at(5, 'tám'))}}><H1 size={170} c={CAM}>8</H1><H1 size={46}>điểm tự quyết</H1></div><div style={{marginTop: 60, opacity: V(f, at(5, 'Điểm', 1))}}><H1 size={46} c={RED}>Không đúng tiệm bạn?<br />Sửa trước khi dùng</H1></div></div>
          </Scene>

          {/* 6 hai phép tính */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={50}>Vì sao <span style={{color: RED}}>hai con số</span>?</H1></div>
            {([['Lãi trên vốn', '135.000 × 1,3 = 175.500', 'làm tròn lên', '176.000đ', TEAL, at(6, 'Lãi'), at(6, 'nhân'), at(6, 'làm'), 120], ['Lãi trên giá bán', '135.000 ÷ 0,7 = 192.857', 'làm tròn lên', '193.000đ', CAM, at(6, 'Lãi', 1), at(6, 'chia'), at(6, 'bảy'), 990]] as const).map(([t, p, l, k, c, a, b, d, x]) => <div key={t} style={{position: 'absolute', left: x, top: 190, width: 810, height: 430, boxSizing: 'border-box', padding: '34px 40px', borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={48} c={c}>{t}</H1><div style={{marginTop: 24, opacity: V(f, b)}}><H1 size={52}>{p}</H1></div><div style={{opacity: V(f, d)}}><Nho size={32}>{l}</Nho><H1 size={88} c={c}>{k}</H1></div></div>)}
            <Vien at={at(6, 'lệch')} x={960} y={706} c={RED} size={50}>Lệch 17.000đ mỗi món</Vien>
            <div style={{position: 'absolute', left: 0, right: 0, top: 780, textAlign: 'center', opacity: V(f, at(6, 'bán', 1))}}><H1 size={42}>Bán càng nhiều, lệch càng lớn</H1></div>
          </Scene>

          {/* 7 ca thử */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Chạy được, <span style={{color: RED}}>chưa chắc đúng</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, display: 'flex', gap: 24}}>{([['🙂', 'Bình thường', TEAL, at(7, 'bình')], ['🐘', 'Số rất lớn', BLU, at(7, 'số')], ['0️⃣', 'Lợi nhuận 0%', TIM, at(7, 'lợi')], ['🫥', 'Nhập sai', RED, at(7, 'nhập')]] as const).map(([e, t, c, a], i) => <div key={t} style={{width: 402, height: 250, borderRadius: 30, background: '#fff', borderTop: `12px solid ${c}`, boxShadow: '0 20px 50px rgba(20,40,80,0.14)', textAlign: 'center', paddingTop: 26, boxSizing: 'border-box', opacity: 0.2 + 0.8 * V(f, a)}}><div style={{fontSize: 84, lineHeight: 1.1}}>{i === 2 ? <H1 size={76} c={c}>0%</H1> : i === 3 ? '❌' : e}</div><H1 size={40} c={c}>Ca {i + 1}</H1><H1 size={36}>{t}</H1></div>)}</div>
            <Khoi x={120} y={466} w={1680} h={300} at={at(7, 'Mỗi')} c={TEAL}><div style={{...T, fontSize: 33}}><b>Ca 1.</b> Nhập: giá vốn 120.000, ship 15.000, lợi nhuận 30<D mt={8}>1. Tổng vốn = 120.000 + 15.000 = 135.000 &nbsp; 2. Giá chưa làm tròn = 135.000 × 1,3 = 175.500</D><D mt={8}>3. Làm tròn lên 1.000đ → <To a={at(7, 'tính')} c={TEAL}><b>176.000</b></To> &nbsp; 4. Lãi = 176.000 − 135.000 = 41.000 (…)</D></div></Khoi>
            <Vien at={at(7, 'Và', 1)} x={960} y={836} c="#0e1628" size={40}>Dặn thêm: chưa sửa công cụ</Vien>
          </Scene>

          {/* 8 ba ca khớp */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Nhập từng ca, <span style={{color: U.teal}}>so với đáp số</span></H1></div>
            {([['26b1-thuong', 'Ca thường', '176.000', at(8, 'Ca'), at(8, 'khớp'), 120], ['26b1-lon', 'Nghìn tỷ', '1.260.000.000.000', at(8, 'Số'), at(8, 'khớp', 1), 695], ['26b1-khong', 'Lợi nhuận 0%', '92.000 = vốn', at(8, 'Lợi'), at(8, 'khớp', 2), 1270]] as const).map(([s, t, d, a, b, x]) => <React.Fragment key={s}><Cat src={s} x={x} y={180} w={530} h={460} sx={215} sy={1080} k={0.65} a={a} c={f >= b ? TEAL : '#dfe5ec'} /><div style={{position: 'absolute', left: x, top: 660, width: 530, textAlign: 'center', opacity: V(f, a)}}><H1 size={40}>{t}</H1><Nho size={32} c={U.ink}>Đáp số: {d}</Nho><div style={{marginTop: 12}}><Dau a={b} c={TEAL} size={38}>✓ Khớp</Dau></div></div></React.Fragment>)}
          </Scene>

          {/* 9 ca bốn */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Ca 4: <span style={{color: RED}}>để trống ô %</span></H1></div>
            <Cat src="26b1-trong" x={120} y={176} w={700} h={690} sx={215} sy={660} k={0.86} a={st(9) + 6} c={f >= at(9, 'Đúng') ? RED : '#dfe5ec'} />
            <div style={{position: 'absolute', left: 870, top: 196, width: 930, display: 'flex', flexDirection: 'column', gap: 26}}><The a={at(9, 'vẫn')} c={CAM} t="Giá bán: 100.000đ" s="Vẫn báo giá như thường" size={46} ss={34} /><The a={at(9, 'Đúng')} c={RED} t="Lãi: 0đ" s="Đúng bằng giá vốn, không một lời nhắc" size={46} ss={34} /><The a={at(9, 'Chính')} c={TEAL} t={<span style={{...T, fontSize: 34, fontWeight: 400}}>“<b>% bỏ trống bị coi là 0%.</b> (…) Chủ shop có thể tưởng đó là giá đề xuất thật.”</span>} s="Claude, khi được nhờ soạn ca thử" size={34} ss={30} /></div>
            <Vien at={at(9, 'Chủ')} x={1335} y={800} c={RED} size={44}>Vội tay là bán không lời</Vien>
          </Scene>

          {/* 10 sửa một điểm */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 66, width: 1680}}><Hoi size={32}>(…) chỉ sửa một điểm: <To a={at(10, 'ô')} c={TEAL}>khi ô % để trống thì không tính, hiện dòng “Nhập % lợi nhuận”</To>. <To a={at(10, 'Giữ')} c={YEL} k={0.5}>Giữ nguyên mọi thứ khác.</To></Hoi></div>
            <div style={{position: 'absolute', left: 120, top: 230, width: 1000, height: 400, boxSizing: 'border-box', padding: '28px 34px', borderRadius: 26, background: '#14203a', boxShadow: '0 26px 64px rgba(20,40,80,0.3)', opacity: V(f, at(10, 'So'))}}><Nho size={26} c="#9fb2d0">So hai bản: 26d.html → 26f.html</Nho><div style={{...MA, fontSize: 31, marginTop: 12}}><span style={{color: '#7de0b0'}}>{`+ if ($("pct").value.trim() === "") {
+   $("err").textContent = "Nhập % lợi nhuận";
+   clear();
+   return;
+ }
+`}</span></div></div>
            <div style={{position: 'absolute', left: 120, top: 660, display: 'flex', gap: 30}}><Dau a={at(10, 'thêm')} c={TEAL} size={42}>+ 6 dòng</Dau><Dau a={at(10, 'không', 1)} c={BLU} size={42}>Không đụng dòng nào</Dau></div>
            <Cat src="26f-trong" x={1170} y={216} w={630} h={600} sx={215} sy={690} k={0.77} a={at(10, 'Chạy')} c={TEAL} />
          </Scene>

          {/* 11 làm đẹp hơn */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 74, display: 'flex', gap: 30, alignItems: 'center'}}><H1 size={48}>Còn nếu góp ý</H1><div style={{opacity: V(f, at(11, 'làm')), whiteSpace: 'nowrap'}}><Hoi size={34}>Làm đẹp hơn.</Hoi></div></div>
            <Cat src="26d-thuong" x={150} y={190} w={400} h={650} sx={94} sy={40} k={0.38} a={st(11) + 8} />
            <Cat src="26e-thuong" x={630} y={190} w={400} h={650} sx={94} sy={30} k={0.38} a={at(11, 'Đẹp', 1)} c={TEAL} />
            <div style={{position: 'absolute', left: 1130, top: 190, width: 670, display: 'flex', flexDirection: 'column', gap: 22}}><The a={at(11, 'đổi')} c={RED} t="+161 dòng, −43 dòng" s="So với bản trước" size={44} ss={32} /><The a={at(11, 'thêm')} c={CAM} t="Hiệu ứng số nảy" s="Không ai nhờ" size={44} ss={32} /><The a={at(11, 'màu')} c={TIM} t="Viền, ô tích: cam → xanh" s="Không ai nhờ" size={44} ss={32} /></div>
            <Vien at={at(11, 'Mã')} x={1465} y={770} c="#0e1628" size={38}>Đổi nhiều, thử lại từ đầu</Vien>
          </Scene>

          {/* 12 thứ tự */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Làm theo <span style={{color: U.teal}}>thứ tự</span></H1></div>
            {([['Khung chính', 'Nhập được, ra số', BLU, at(12, 'khung')], ['Tính năng', 'Hai cách tính, làm tròn', CAM, at(12, 'tính')], ['Giao diện', 'Màu, chữ, bố cục', TIM, at(12, 'giao')], ['Trường hợp đặc biệt', 'Trống, 0%, số lớn', RED, at(12, 'trường')]] as const).map(([t, s, c, a], i) => <Hang key={t} x={120 + i * 70} y={176 + i * 142} w={1200} h={122} from={st(12) + 6 + i * 3} a={a} c={c} n={String(i + 1)} t={t} tw={480} size={42}><H1 size={36}>{s}</H1></Hang>)}
            <div style={{position: 'absolute', left: 120, top: 772, display: 'flex', gap: 30}}><Dau a={at(12, 'Xong')} c={TEAL} size={40}>🔁 Xong một bước: chạy lại 4 ca</Dau><Dau a={at(12, 'Artifact')} c="#0e1628" size={40}>Báo lỗi: Try fixing with Claude</Dau></div>
          </Scene>

          {/* 13 chia sẻ */}
          <Scene from={st(13)} to={en(13)}>
            <Cua url="claude.ai" win={[[st(13), 0.98, 0, 0, 0, 0], [st(13) + 30, 1, 0, 0, 0, 0]]} cam={[[st(13), 1, 720, 405], [at(13, 'Share') - 4, 1, 720, 405], [at(13, 'Share') + 14, 1.5, 1140, 250]]} cur={[[st(13) + 4, 900, 600], [at(13, 'Share') + 6, 1282, 22], [at(13, 'General') + 6, 1105, 330], [at(13, 'Anyone') + 6, 1140, 400], [at(13, 'Only') + 6, 1140, 370]]} clicks={[at(13, 'Share') + 8, at(13, 'General') + 10, at(13, 'Anyone') + 10]} spots={[]}><Anh src="bai26/03.jpg" /></Cua>
            <div style={{position: 'absolute', left: 230, top: 520, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}><Dau a={at(13, 'Cần')} c={BLU} size={36}>Gói Pro trở lên</Dau><Dau a={at(13, 'Người')} c={TEAL} size={36}>Xem được, không sửa được</Dau><Dau a={at(13, 'Muốn')} c={CAM} size={36}>Ngừng: Only people invited</Dau><Dau a={at(13, 'Đừng')} c={RED} size={36}>✗ Giá vốn thật, dữ liệu khách</Dau></div>
          </Scene>

          {/* 14 ba dấu */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Đáng tin khi <span style={{color: U.teal}}>đủ ba</span></H1></div>
            <TheTo x={120} y={230} w={540} h={440} from={st(14) + 6} a={at(14, 'Một')} c={CAM} e="👀" t="Đã đọc phần tự quyết" s="Và sửa chỗ không hợp" size={42} es={130} />
            <TheTo x={690} y={230} w={540} h={440} from={st(14) + 10} a={at(14, 'Hai')} c={TEAL} e="✅" t="Bốn ca thử đều khớp" s="Kể cả ca nhập sai" size={42} es={130} />
            <TheTo x={1260} y={230} w={540} h={440} from={st(14) + 14} a={at(14, 'Ba', 1)} c={BLU} e="✍️" t="Một phép tính tay" s="Do chính bạn làm" size={42} es={130} />
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Tạo một công cụ tính', 'Cho việc của bạn', at(15, 'Một')], ['Nhờ bốn ca thử', 'Tìm ca nó sai', at(15, 'Hai')], ['Sửa đúng một điểm', 'Chạy lại cả bốn ca', at(15, 'Ba')]]} hen={at(15, 'Hẹn')} tiep="Bài 5: Docs và Slides" chu={at(15, 'tài')} ghi={<>Công cụ do Sonnet 5.5 viết ngày 25/11/2026, chạy thật bằng trình duyệt trên máy (không phải trong claude.ai); câu trả lời có rút gọn (dấu (…)).<br />Ảnh giao diện claude.ai chụp tay tháng 11/2026.</>} />
          </Scene>

          <Buoc at={st(3) + 4} out={en(4) - 6} n="1" text="Tạo" />
          <Buoc at={st(5) + 4} out={en(6) - 6} n="2" text="Phần tự quyết" />
          <Buoc at={st(7) + 4} out={en(9) - 6} n="3" text="Ca thử" />
          <Buoc at={st(12) + 4} out={en(12) - 6} n="4" text="Thứ tự" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="5" text="Đáng tin" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void FONT;
