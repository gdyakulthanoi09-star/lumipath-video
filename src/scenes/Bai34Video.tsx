// Nâng cao bài 12 "Cowork: cài đặt và vòng lặp": giao gọn thì nhầm, ba phần, hỏi lại, duyệt, kiểm. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, Bang, BLU, CAM, D, Dau, Gach, Hang, Ket, RED, TEAL, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo34.json';
import tlJ from '../timeline34.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Giao quá ngắn', 1, 2], ['Vòng lặp', 3, 3], ['Thư mục', 4, 4], ['Giao việc', 5, 6], ['Hỏi lại, chạy', 7, 8], ['Kiểm', 9, 11], ['Sửa, lưu', 12, 13], ['Tự làm', 14, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

export type VideoProps = {mcDebug?: boolean};
export const Bai34Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 giao ngắn */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={12} khoa="Kỹ năng dùng Claude: nâng cao" t="Cowork: cài đặt và vòng lặp" />
            <div style={{position: 'absolute', left: 120, top: 220, width: 700, borderRadius: 30, background: '#fff', borderTop: `14px solid ${BLU}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', padding: '30px 40px', boxSizing: 'border-box'}}>{['hd-01-van-phong-pham', 'hd-02-nuoc-uong', 'hd-03-in-an-hong-phuc', 'hd-04-vien-thong', 'hd-05-ve-sinh'].map((t, i) => <H1 key={t} size={40} style={{marginTop: i ? 22 : 0, opacity: V(f, 6 + i * 5)}}>📄 <span style={{background: f >= at(1, 'h') ? CAM + '44' : undefined, borderRadius: 8}}>hd</span>{t.slice(2)}</H1>)}</div>
            <div style={{position: 'absolute', left: 860, top: 220, width: 940, opacity: V(f, at(1, 'Nhờ'))}}><Hoi size={40}>Dọn thư mục này giúp tôi.</Hoi></div>
            <Khoi x={860} y={340} w={940} h={230} at={at(1, 'Nó')} c={RED} dx={30}><div style={{...T, fontSize: 42}}>“Thư mục này có <To a={at(1, 'tưởng')} c={RED}>5 file PDF hợp đồng</To> (hd-01 đến hd-05). (…)”</div></Khoi>
            <Vien at={at(1, 'Thật')} x={1330} y={690} c={U.teal} size={50}>🧾 Thật ra: hóa đơn</Vien>
          </Scene>

          {/* 2 bốn hướng */}
          <Scene from={st(2)} to={en(2)}>
            <Khoi x={120} y={110} w={1680} h={560} at={st(2) + 4} c={CAM}><div style={{...T, fontSize: 43}}>“(…) <To a={at(2, 'chưa')} c={TEAL}>Tôi chưa thay đổi gì.</To> Bạn muốn ‘dọn’ theo hướng nào?<D mt={18}>1. <b>Sắp xếp vào thư mục con</b> (…)</D><D mt={14}>2. <b>Đổi tên</b> theo một quy ước khác (…)</D><D mt={14}>3. <b>Xóa file trùng</b> hoặc không cần (…) sẽ hỏi lại bạn trước khi xóa (…)</D><D mt={14}>4. <b>Dọn thư mục khác</b> (…)</D></div></Khoi>
            <Vien at={at(2, 'một')} x={960} y={770} c="#0e1628" size={48}>⏱️ Mất một phút, vì lời giao quá ngắn</Vien>
          </Scene>

          {/* 3 vòng bốn bước */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 120, display: 'flex', gap: 24, alignItems: 'center', whiteSpace: 'nowrap'}}>{([['🎯 Nhận mục tiêu', at(3, 'nhận')], ['🔀 Tự chia bước', at(3, 'chia')], ['🧰 Tự dùng công cụ', at(3, 'dùng')], ['🏁 Làm tới xong', at(3, 'làm')]] as const).map(([t, a]) => <Dau key={t} a={a} c={TEAL} size={40}>{t}</Dau>)}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 240, display: 'flex', justifyContent: 'center'}}><Dau a={at(3, 'Mạnh')} c={RED} size={46}>⚠️ Sai cũng lan nhanh</Dau></div>
            <div style={{position: 'absolute', left: 120, top: 380, display: 'flex', alignItems: 'center', gap: 22}}>{([['1', 'Giao', BLU], ['2', 'Duyệt kế hoạch', TIM], ['3', 'Chỉnh giữa chừng', CAM], ['4', 'Kiểm kết quả', TEAL]] as const).map(([n, t, c], i) => <React.Fragment key={t}>{i > 0 && <H1 size={50} c="#9aa5b1" style={{opacity: V(f, at(3, 'vòng') + i * 8)}}>→</H1>}<div style={{width: 348, height: 320, borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 56, boxSizing: 'border-box', opacity: V(f, at(3, 'vòng') + i * 8), transform: `scale(${S(f, at(3, 'vòng') + i * 8)})`}}><H1 size={100} c={c}>{n}</H1><H1 size={37}>{t}</H1></div></React.Fragment>)}</div>
          </Scene>

          {/* 4 thư mục */}
          <Scene from={st(4)} to={en(4)}>
            <TheTo x={120} y={170} w={540} h={460} from={st(4) + 6} a={at(4, 'Mỗi')} c={BLU} e="📁" t="Một việc, một thư mục" s="Chỉ chứa file của việc đó" size={40} es={150} />
            <TheTo x={690} y={170} w={540} h={460} from={st(4) + 10} a={at(4, 'Lần')} c={CAM} e="📑" t="Lần đầu: bản sao" s="File gốc để nguyên" size={46} es={150} />
            <TheTo x={1260} y={170} w={540} h={460} from={st(4) + 14} a={at(4, 'Không')} c={RED} e="🔐" t="Không để dữ liệu mật" s="Căn cước, tài khoản, mật khẩu" size={44} es={150} />
          </Scene>

          {/* 5 ba phần */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={54}>Giao việc <span style={{color: U.teal}}>ba phần</span></H1></div>
            <Hang x={120} y={184} w={1680} h={150} from={st(5) + 4} a={at(5, 'vào')} c={BLU} n="1" t="Đầu vào" tw={260} size={38}>5 file hóa đơn PDF (hóa đơn tháng 9).</Hang>
            <Hang x={120} y={352} w={1680} h={150} from={st(5) + 8} a={at(5, 'Xử')} c={CAM} n="2" t="Xử lý" tw={260} size={38}>Lấy ngày, nhà cung cấp, mã số thuế, tiền trước thuế, VAT, tổng.</Hang>
            <Hang x={120} y={520} w={1680} h={150} from={st(5) + 12} a={at(5, 'ra')} c={TEAL} n="3" t="Đầu ra" tw={260} size={38}>Một file, mỗi hóa đơn một dòng; cột “Ghi chú” đánh dấu chỗ đọc không rõ.</Hang>
            <Vien at={at(5, 'Thêm')} x={960} y={766} c={RED} size={46}>🚫 Không sửa hay xóa file gốc</Vien>
          </Scene>

          {/* 6 câu cuối */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center'}}><H1 size={60}>Câu cuối <span style={{color: CAM}}>đáng giá nhất</span></H1></div>
            <Khoi x={220} y={300} w={1480} h={290} at={at(6, 'trước')} c={TIM}><div style={{paddingTop: 14, whiteSpace: 'normal'}}><Hoi size={50}>Trước khi làm, <To a={at(6, 'nêu')} c={BLU}>nêu ngắn gọn kế hoạch các bước</To> và <To a={at(6, 'hỏi')} c={CAM}>hỏi tôi nếu có điểm nào chưa rõ</To>.</Hoi></div></Khoi>
          </Scene>

          {/* 7 hỏi lại */}
          <Scene from={st(7)} to={en(7)}>
            <Cua url="claude.ai" win={[[st(7), 0.98, 0, 0, 0, 0], [st(7) + 20, 1, 0, 0, 0, 0]]} cam={[[st(7), 1, 720, 405], [at(7, 'hỏi') - 4, 1, 720, 405], [at(7, 'hỏi') + 14, 1.6, 864, 500], [at(7, 'Recommended') + 8, 1.6, 864, 500]]} cur={[[st(7) + 4, 900, 250], [at(7, 'hỏi') + 4, 700, 566], [at(7, 'Recommended') + 4, 860, 606], [at(7, 'tự') + 4, 640, 715]]} clicks={[at(7, 'Recommended') + 8]} spots={[]}><Anh src="bai34/02.jpg" y={-65} /></Cua>
          </Scene>

          {/* 8 các bước */}
          <Scene from={st(8)} to={en(8)}>
            <Cua url="claude.ai" win={[[st(8), 0.98, 0, 0, 0, 0], [st(8) + 20, 1, 0, 0, 0, 0]]} cam={[[st(8), 1, 720, 405], [at(8, 'Muốn') - 8, 1, 720, 405], [at(8, 'Muốn') + 12, 1.6, 580, 300]]} cur={[[st(8) + 4, 900, 250], [at(8, 'bấm') + 4, 470, 158], [at(8, 'các') + 8, 600, 420]]} clicks={[at(8, 'bấm') + 8]} spots={[]}><Anh src="bai34/03.jpg" h={722} /></Cua>
            <div style={{position: 'absolute', left: 1130, top: 690, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}><Dau a={at(8, 'làm')} c={TEAL} size={42}>☕ Làm việc khác</Dau><Dau a={at(8, 'gõ')} c={CAM} size={42}>✍️ Lệch: gõ thêm, không hủy</Dau></div>
          </Scene>

          {/* 9 kết quả */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Giao đủ ba phần: <span style={{color: U.teal}}>một file</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180}}><Bang w={[160, 600, 300, 280, 340]} size={34} h={78} phai={[2, 3, 4]} from={st(9) + 8} rows={[['Ngày', 'Nhà cung cấp', 'Trước thuế', 'VAT', 'Thanh toán'], ['03/09', 'Văn phòng phẩm An Phát', '2.215.000', '177.200', '2.392.200'], ['08/09', 'Nước uống Suối Mát', '1.638.000', '131.040', '1.769.040'], ['12/09', 'Cơ sở In ấn Hồng Phúc', '1.620.000', '162.000', '1.782.000'], ['15/09', 'Viễn thông Sao Việt', '1.100.000', '110.000', '1.210.000'], ['26/09', 'Vệ sinh Xanh Sạch', '2.400.000', '192.000', '2.592.000'], ['', 'Tổng', '8.973.000', '772.240', '9.745.240']]} noi={[[6, 4, at(9, 'chín'), TEAL]]} /></div>
            <Vien at={at(9, 'Đúng')} x={640} y={808} c={U.teal} size={42}>✓ Đúng từng đồng</Vien>
            <Vien at={at(9, 'File', 1)} x={1290} y={808} c="#0e1628" size={42}>📄 File gốc còn nguyên</Vien>
          </Scene>

          {/* 10 hóa đơn 3 */}
          <Scene from={st(10)} to={en(10)}>
            <Cua url="claude.ai" win={[[st(10), 0.98, 0, 0, 0, 0], [st(10) + 20, 1, 0, 0, 0, 0]]} cam={[[st(10), 1, 720, 405], [at(10, 'mã') - 8, 1, 720, 405], [at(10, 'mã') + 10, 1.8, 520, 240], [at(10, 'ghi') - 6, 1.8, 520, 240], [at(10, 'ghi') + 12, 1.8, 1035, 240]]} cur={[[st(10) + 4, 700, 520], [at(10, 'mã') + 4, 552, 222], [at(10, 'ghi') + 6, 1200, 222]]} clicks={[]} spots={[]}><Anh src="bai34/04.jpg" /></Cua>
            <Vien at={at(10, 'đoán')} x={960} y={790} c={U.teal} size={46}>Không đoán một con số nào</Vien>
          </Scene>

          {/* 11 tự kiểm */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={58}>Nó <span style={{color: U.teal}}>tự kiểm</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 260, width: 1680, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 44}}>{([['Trước thuế', '8.973.000', BLU, at(11, 'trước')], ['+', '', '', at(11, 'cộng')], ['VAT', '772.240', CAM, at(11, 'VAT')], ['=', '', '', at(11, 'bằng')], ['Tổng', '9.745.240', TEAL, at(11, 'tổng')]] as const).map(([t, n, c, a]) => n ? <div key={t} style={{width: 440, height: 220, borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 36, boxSizing: 'border-box', opacity: V(f, a)}}><Nho size={36} c={U.ink}>{t}</Nho><H1 size={70} c={c}>{n}</H1></div> : <H1 key={t} size={90} c="#9aa5b1" style={{opacity: V(f, a)}}>{t}</H1>)}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}><Dau a={at(11, 'năm')} c={TEAL} size={46}>✓ Khớp ở cả 5 hóa đơn</Dau></div>
            <Vien at={at(11, 'Bạn')} x={960} y={730} c="#0e1628" size={50}>👀 Bạn: đối chiếu 3 dòng ngẫu nhiên</Vien>
          </Scene>

          {/* 12 ba dấu hiệu */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 84, textAlign: 'center', opacity: V(f, at(12, 'đừng') - 6)}}><H1 size={58}>Đừng bảo: <span style={{color: RED}}><Gach a={at(12, 'đi')}>“Làm lại đi.”</Gach></span></H1></div>
            <Hang x={120} y={210} w={1680} h={160} from={st(12) + 6} a={at(12, 'Sai', 1)} c={TEAL} n="1" t="Sai định dạng" tw={760} size={44}>→ sửa <b>Đầu ra</b></Hang>
            <Hang x={120} y={396} w={1680} h={160} from={st(12) + 10} a={at(12, 'Sót')} c={BLU} n="2" t="Sót file" tw={760} size={44}>→ dọn <b>Đầu vào</b></Hang>
            <Hang x={120} y={582} w={1680} h={160} from={st(12) + 14} a={at(12, 'Từng')} c={CAM} n="3" t="Từng phần đúng, kết luận lệch" tw={760} size={44}>→ <b>chia nhỏ</b> ra</Hang>
          </Scene>

          {/* 13 lưu */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 180, top: 200, display: 'flex', alignItems: 'center', gap: 70}}><div style={{width: 700, height: 380, borderRadius: 36, background: '#fff', borderTop: `16px solid ${TEAL}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 60, boxSizing: 'border-box', opacity: V(f, at(13, 'lưu')), transform: `scale(${S(f, at(13, 'lưu'))})`}}><div style={{fontSize: 130, lineHeight: 1.1}}>💾</div><H1 size={54} c={TEAL}>Lưu lời giao</H1></div><H1 size={90} c="#9aa5b1" style={{opacity: V(f, at(13, 'Tháng'))}}>→</H1><div style={{width: 620, height: 380, borderRadius: 36, background: '#fff', borderTop: `16px solid ${CAM}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 60, boxSizing: 'border-box', opacity: V(f, at(13, 'Tháng')), transform: `scale(${S(f, at(13, 'Tháng'))})`}}><div style={{fontSize: 130, lineHeight: 1.1}}>📁</div><H1 size={54} c={CAM}>Đổi tên thư mục</H1></div></div>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Giao đủ ba phần', 'Với bộ hóa đơn mẫu', at(14, 'Một')], ['Trả lời câu hỏi', 'Trước khi chạy', at(14, 'Hai')], ['Đối chiếu ba dòng', 'Với file gốc', at(14, 'Ba', 1)]]} hen={at(14, 'Hẹn')} tiep="Bài 13: Cowork tự chạy mỗi sáng" chu={at(14, 'Cowork')} ghi={<>Cảnh 1, 2, 9, 11: kết quả chạy thật bằng Claude Code, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)), chạy một lần.<br />Ảnh claude.ai (cảnh 7, 8, 10) chụp tay tháng 11/2026. Hóa đơn là dữ liệu giả.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(4) - 6} n="1" text="Thư mục" />
          <Buoc at={st(5) + 4} out={en(6) - 6} n="2" text="Giao việc" />
          <Buoc at={st(11) + 4} out={en(11) - 6} n="4" text="Kiểm" />
          <Buoc at={st(12) + 4} out={en(13) - 6} n="5" text="Sửa, lưu" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
