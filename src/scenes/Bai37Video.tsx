// Nâng cao bài 15 "Claude Design, bản đầu tiên": trang gọn so với bốn phần, vỡ dấu tiếng Việt, mục tự thêm. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {cl} from '../lib/anim';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, BLU, CAM, D, Dau, Gach, Ket, RED, TEAL, The, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo37.json';
import tlJ from '../timeline37.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Trang đẹp mà bịa', 1, 2], ['Bốn phần', 3, 5], ['Mở, đọc', 6, 8], ['Soi dấu', 9, 10], ['Mẹo', 11, 13], ['Tự làm', 14, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

// Khung điện thoại cuộn ảnh dài: y = [khung, px ảnh gốc 480] theo thời gian.
export const Dt: React.FC<{src: string; x: number; y: number; w: number; h: number; a: number; cuon: [number, number][]; vien?: string}> = ({src, x, y, w, h, a, cuon, vien = '#0e1628'}) => {
  const f = useCurrentFrame(); const k = w / 480;
  const t = cuon.length > 1 ? interpolate(f, cuon.map((c) => c[0]), cuon.map((c) => c[1]), cl) : cuon[0][1];
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 34, overflow: 'hidden', border: `10px solid ${vien}`, boxSizing: 'content-box', background: '#fff', boxShadow: '0 24px 60px rgba(20,40,80,0.24)', opacity: V(f, a), transform: `translateY(${(1 - S(f, a)) * 40}px)`}}><Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: -t * k, width: w}} /></div>;
};

export type VideoProps = {mcDebug?: boolean};
export const Bai37Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 trang gọn */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={15} khoa="Kỹ năng dùng Claude: nâng cao" t="Claude Design: bản đầu tiên" />
            <div style={{position: 'absolute', left: 120, top: 210, width: 1000, opacity: V(f, at(1, 'làm') - 4)}}><Hoi size={40}>Làm cho tôi cái web đẹp cho tiệm bánh mì nguyên cám ở Đà Nẵng.</Hoi></div>
            <Dt src="bai37/gon.jpg" x={1260} y={96} w={430} h={730} a={at(1, 'Ra')} cuon={[[at(1, 'Ra') + 20, 0], [at(1, 'tên') - 4, 0], [at(1, 'tên') + 4, 0], [at(1, 'địa') - 2, 3820], [at(1, 'giá') - 8, 3820], [at(1, 'giá') + 2, 1980], [at(1, 'lời') - 4, 1980], [at(1, 'lời') + 10, 3560]]} />
            <div style={{position: 'absolute', left: 120, top: 400, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start'}}><Dau a={at(1, 'tên')} c={RED} size={44}>Tên tiệm: Lúa Mạch Bakery</Dau><Dau a={at(1, 'địa')} c={RED} size={44}>123 Bạch Đằng, 0900 000 000</Dau><Dau a={at(1, 'giá')} c={RED} size={44}>8 món, từ 25.000đ</Dau><Dau a={at(1, 'lời')} c={RED} size={44}>“— Minh Anh, khách quen”</Dau></div>
            <Vien at={at(1, 'bịa')} x={930} y={620} c="#0e1628" size={50}>Tất cả đều bịa</Vien>
          </Scene>

          {/* 2 lời báo */}
          <Scene from={st(2)} to={en(2)}>
            <Khoi x={120} y={180} w={1680} h={330} at={st(2) + 4} c={CAM}><div style={{...T, fontSize: 44}}>“Tên tiệm, địa chỉ, số điện thoại, email, giá và lời khen của khách <To a={at(2, 'dữ')} c={CAM}>đều là dữ liệu mẫu</To>. <To a={at(2, 'cần')} c={RED}>Bạn cần thay bằng thông tin thật.</To> (…)”</div></Khoi>
            <Vien at={at(2, 'mấy')} x={960} y={650} c="#0e1628" size={52}>Mấy ai đọc dòng cuối?</Vien>
          </Scene>

          {/* 3 trang đủ */}
          <Scene from={st(3)} to={en(3)}>
            <Dt src="bai37/du.jpg" x={1260} y={96} w={430} h={730} a={st(3) + 4} cuon={[[st(3) + 10, 0], [at(3, 'Chỗ') - 4, 0], [at(3, 'tên') + 4, 2330], [at(3, 'giờ') - 4, 2330], [at(3, 'giờ') + 10, 520]]} vien={TEAL} />
            <div style={{position: 'absolute', left: 120, top: 190, display: 'flex', flexDirection: 'column', gap: 30, width: 1060}}><The a={at(3, 'Không')} c={TEAL} t="0 lời khen bịa" size={60} /><The a={at(3, 'tên')} c={BLU} t="[Tên tiệm]" size={54} /><The a={at(3, 'số')} c={BLU} t="[số-Zalo]" size={54} /><The a={at(3, 'giờ')} c={BLU} t="[Giờ nướng / giờ nhận bánh]" size={54} /></div>
          </Scene>

          {/* 4 bốn phần */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={54}>Yêu cầu <span style={{color: TEAL}}>bốn phần</span></H1></div>
            <Khoi x={120} y={180} w={1680} h={590} at={st(4) + 6} c={TIM}><div style={{...T, fontSize: 38}}>(…) một thiết kế dạng trang giới thiệu cho tiệm bánh mì nguyên cám ở Đà Nẵng.<D mt={16}><To a={at(4, 'mục')} c={BLU}><b>Mục tiêu:</b> khách đặt bánh qua tin nhắn.</To></D><D mt={12}><To a={at(4, 'bố')} c={CAM}><b>Bố cục:</b> phần đầu, 3 lợi ích, bảng giá, hỏi đáp, chân trang.</To></D><D mt={12}><To a={at(4, 'nội')} c={TIM}><b>Nội dung:</b> giá 25.000đ/ổ, combo 5 ổ 110.000đ, đặt qua Zalo.</To></D><D mt={12}><To a={at(4, 'người')} c={TEAL}><b>Người dùng:</b> dân văn phòng, xem trên điện thoại.</To></D><D mt={12}><To a={at(4, 'phong')} c="#f2b544"><b>Phong cách:</b> ấm áp, màu kem và nâu.</To></D><D mt={12}><To a={at(4, 'không')} c={RED}><b>Không bịa đánh giá hay số liệu</b>; chỗ thiếu để trong ngoặc vuông.</To></D></div></Khoi>
          </Scene>

          {/* 5 nút dính */}
          <Scene from={st(5)} to={en(5)}>
            <Dt src="bai37/du.jpg" x={1260} y={96} w={430} h={730} a={st(5) + 4} cuon={[[st(5), 2470]]} vien={TEAL} />
            <div style={{position: 'absolute', left: 120, top: 230, width: 1040}}><H1 size={60} style={{opacity: V(f, at(5, 'Mục'))}}>Mục tiêu: <span style={{color: BLU}}>đặt qua tin nhắn</span></H1><H1 size={90} c="#9aa5b1" style={{opacity: V(f, at(5, 'nên'))}}>↓</H1><H1 size={60} style={{opacity: V(f, at(5, 'một'))}}>Một nút chính: <span style={{color: TEAL}}>Đặt qua Zalo</span></H1></div>
            <div style={{position: 'absolute', left: 1270, top: 675, width: 430, height: 105, borderRadius: 30, border: `8px solid ${RED}`, opacity: V(f, at(5, 'dính')), boxSizing: 'border-box'}} />
          </Scene>

          {/* 6 mở */}
          <Scene from={st(6)} to={en(6)}>
            <Cua url="claude.ai" win={[[st(6), 0.98, 0, 0, 0, 0], [st(6) + 16, 1, 0, 0, 0, 0]]} cam={[[st(6), 1.05, 720, 400], [at(6, 'Make') - 4, 1.05, 720, 400], [at(6, 'Make') + 12, 1.55, 640, 330]]} cur={[[st(6) + 4, 900, 500], [at(6, 'Design') + 2, 80, 235], [at(6, 'Make') + 6, 567, 360]]} clicks={[at(6, 'Design') + 6, at(6, 'new') + 6]} spots={[]}><Anh src="bai37/01.jpg" h={440} /></Cua>
            <div style={{position: 'absolute', left: 260, top: 690, display: 'flex', gap: 24}}><Dau a={at(6, 'Hoặc')} c={BLU} size={42}>Hoặc nhắn trong trò chuyện</Dau><Dau a={at(6, 'Free')} c={TEAL} size={42}>Gói Free cũng có</Dau></div>
          </Scene>

          {/* 7 đọc trước */}
          <Scene from={st(7)} to={en(7)}>
            <Cua url="claude.ai" win={[[st(7), 0.98, 0, 0, 0, 0], [st(7) + 16, 1, 0, 0, 0, 0]]} cam={[[st(7), 1, 720, 405], [at(7, 'Đọc') - 6, 1, 720, 405], [at(7, 'Đọc') + 12, 1.7, 520, 300]]} cur={[[st(7) + 4, 1000, 300], [at(7, 'cần') + 2, 362, 260], [at(7, 'những') + 4, 440, 424]]} clicks={[]} spots={[]}>{f < at(7, 'Đọc') - 4 ? <Anh src="bai37/02.jpg" h={1500} /> : <Anh src="bai37/02.jpg" h={1500} y={-420} />}</Cua>
          </Scene>

          {/* 8 tự thêm */}
          <Scene from={st(8)} to={en(8)}>
            <Khoi x={120} y={110} w={1680} h={405} at={st(8) + 4} c={CAM}><div style={{...T, fontSize: 40}}>“<b>Tôi tự thêm:</b><D mt={12}>- Tính ‘22.000đ/ổ’ cho combo (110.000 ÷ 5)</D><D mt={8}>- Văn án mô tả chung</D><D mt={8}>- <To a={at(8, 'ba')} c={CAM}>3 bước đặt bánh</To></D><D mt={8}>- <To a={at(8, 'câu')} c={CAM}>Các câu hỏi trong phần hỏi đáp</To>”</D></div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}><Dau a={at(8, 'sửa')} c={BLU} size={48}>✍️ Tiệm không làm vậy: sửa ngay</Dau></div>
            <Vien at={at(8, 'Thông')} x={960} y={740} c={RED} size={48}>Sai trên trang đẹp vẫn là sai</Vien>
          </Scene>

          {/* 9 vỡ dấu */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 90, width: 1060, height: 700, borderRadius: 30, overflow: 'hidden', boxShadow: '0 24px 60px rgba(20,40,80,0.2)', background: '#fff'}}><Img src={staticFile('bai37/phong.jpg')} style={{position: 'absolute', left: 0, top: -230, width: 1060}} /></div>
            <div style={{position: 'absolute', left: 575, top: 90 + 455 - 230 - 25, width: 130, height: 110, borderRadius: 24, border: `8px solid ${RED}`, opacity: V(f, at(9, 'tốt')), boxSizing: 'border-box'}} />
            <div style={{position: 'absolute', left: 455, top: 90 + 745 - 230 - 15, width: 100, height: 88, borderRadius: 24, border: `8px solid ${RED}`, opacity: V(f, at(9, 'chất')), boxSizing: 'border-box'}} />
            <div style={{position: 'absolute', left: 1230, top: 130, width: 570}}><The a={at(9, 'Georgia')} c={CAM} t="Phông Georgia" size={50} /><div style={{height: 28}} /><The a={at(9, 'dấu')} c={RED} t="Vỡ dấu tiếng Việt" size={50} /></div>
            <Khoi x={1230} y={450} w={570} h={250} at={at(9, 'tôi')} c={TIM} dx={30}><div style={{...T, fontSize: 42}}>“<To a={at(9, 'chưa')} c={TIM}>Tôi chưa mở nó trên trình duyệt để xem thử.</To>”</div></Khoi>
          </Scene>

          {/* 10 hai việc */}
          <Scene from={st(10)} to={en(10)}>
            <TheTo x={120} y={170} w={810} h={460} from={st(10) + 4} a={at(10, 'phông')} c={TEAL} e="🔤" t="Phông đủ dấu tiếng Việt" s="Dặn từ đầu, ví dụ Be Vietnam Pro" size={54} es={150} />
            <TheTo x={990} y={170} w={810} h={460} from={st(10) + 8} a={at(10, 'mở')} c={BLU} e="📱" t="Mở trên điện thoại thật" s="Trước khi gửi ai" size={54} es={150} />
          </Scene>

          {/* 11 ảnh */}
          <Scene from={st(11)} to={en(11)}>
            <TheTo x={120} y={170} w={810} h={460} from={st(11) + 4} a={at(11, 'ảnh')} c={TEAL} e="🖼️" t="✓ Gửi ảnh trang bạn thích" size={54} es={170} />
            <div style={{position: 'absolute', left: 990, top: 170, width: 810, height: 460, borderRadius: 32, background: '#fff', borderTop: `14px solid ${RED}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, opacity: V(f, at(11, 'Viết'))}}><H1 size={66} c={RED}><Gach a={at(11, 'mỗi')}>“hiện đại”</Gach></H1><H1 size={66} c={RED}><Gach a={at(11, 'mỗi') + 8}>“sang”</Gach></H1></div>
          </Scene>

          {/* 12 hạn mức */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 220, top: 180, width: 1480, display: 'flex', flexDirection: 'column', gap: 30}}><The a={at(12, 'Viết')} c={TEAL} n="1" t="Viết kỹ ngay từ đầu" size={54} /><The a={at(12, 'dựng')} c={CAM} n="2" t="Dựng lại cả bản: tốn hạn mức nhất" size={54} /><The a={at(12, 'chờ')} c={BLU} n="3" t="Chờ bản đầu xong rồi góp ý" size={54} /><The a={at(12, 'Đừng')} c={RED} n="✗" t="Đừng hủy giữa chừng" size={54} /></div>
          </Scene>

          {/* 13 ba không */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={60}>Ba điều <span style={{color: RED}}>không</span></H1></div>
            {([['⭐', 'Đánh giá bịa', at(13, 'đánh')], ['🏷️', 'Logo đối tác bịa', at(13, 'logo')], ['🔘', 'Nhiều nút tranh nhau', at(13, 'nhiều')]] as const).map(([e, t, a], i) => <div key={t} style={{position: 'absolute', left: 120 + i * 570, top: 250, width: 540, height: 360, borderRadius: 36, background: '#fff', border: `6px solid ${RED}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 50, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 130, lineHeight: 1.1}}>{e}</div><H1 size={42} c={RED}>✗ {t}</H1></div>)}
            <Vien at={at(13, 'một')} x={960} y={740} c={U.teal} size={48}>Một trang, một hành động chính</Vien>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Viết yêu cầu bốn phần', 'Cho trang của bạn', at(14, 'Một')], ['Đọc phần tự thêm', 'Sửa một chỗ sai', at(14, 'Hai')], ['Soi dấu tiếng Việt', 'Trên điện thoại', at(14, 'Ba')]]} hen={at(14, 'Hẹn')} tiep="Bài 16: dạy Claude màu sắc của bạn" chu={at(14, 'màu')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, chạy một lần: hai trang dựng bằng Claude Code (không phải Claude Design), chụp bằng trình duyệt trên Windows 10.<br />Tiệm bánh, địa chỉ, tên khách là giả. Ảnh claude.ai (cảnh 6, 7) chụp tay tháng 11/2026.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(4) - 6} n="1" text="Bốn phần" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="2" text="Đọc tự thêm" />
          <Buoc at={st(10) + 4} out={en(10) - 6} n="3" text="Soi dấu" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
