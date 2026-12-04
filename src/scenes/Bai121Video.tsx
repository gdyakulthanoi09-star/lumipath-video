// Video "Làm việc thật" (Code, gắn Claude Desktop 5): công cụ báo giá một file, in A4. Chạy thật bằng Claude Code, Sonnet 5.5, 25/11/2026 (chay101.py, 121*), chấm lại bằng cham121.mjs ngày 27/11/2026.
// Màn hình công cụ là ảnh chụp thật (Playwright, file trên máy). Khung tab Code là hình minh họa, chữ bên trong lấy nguyên từ lần chạy.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, S, To, V} from './Khung';
import {Anh, Bang, BLU, CAM, D, Dau, Hang, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import voJ from '../vo121.json';
import tlJ from '../timeline121.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Giao một câu', 1, 3], ['Thư mục, lời giao', 4, 7], ['Nó nói thật', 8, 8], ['Ba phép thử', 9, 12], ['Nguyên tắc', 13, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};
const win = (s: number) => [[s, 0.98, 0, 0, 0, 0], [s + 20, 1, 0, 0, 0, 0]] as [number, number, number, number, number, number][];

// Khung tab Code vẽ lại (hình minh họa), chữ bên trong là chữ thật.
const KhungCode: React.FC<{a: number; children: React.ReactNode; h?: number}> = ({a, children, h = 600}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: 120, top: 120, width: 1680, height: h, background: '#fff', borderRadius: 22, boxShadow: '0 24px 60px rgba(20,40,80,0.18)', overflow: 'hidden', opacity: V(f, a), transform: `translateY(${(1 - S(f, a)) * 30}px)`}}><div style={{height: 54, background: '#f3f1ec', display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px', borderBottom: '1px solid #e2ded5'}}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}<div style={{marginLeft: 18}}><Nho size={24} c="#6b7684">Claude Desktop · tab Code · thư mục bao-gia (hình minh họa, chữ lấy từ lần chạy thật)</Nho></div></div><div style={{padding: '28px 40px'}}>{children}</div></div>; };

export type VideoProps = {mcDebug?: boolean};
export const Bai121Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 tình huống */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, 4)}}><Nho size={28}>Làm việc thật · Claude Code trên Desktop</Nho><H1 size={48}>Công cụ báo giá một file, in A4</H1></div>
            <div style={{position: 'absolute', left: 120, top: 230, width: 1680, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40}}>{([['💬', 'Khách hỏi giá', '13 hộp quà Tết, CK 7,5%, cộng VAT', BLU, at(1, 'Khách')], ['🧮', 'Bấm máy tính', 'Rồi gõ lại vào file', CAM, at(1, 'máy')], ['💸', 'Sai một số', 'Là mất lời', RED, at(1, 'Sai')]] as const).map(([e, t, s, c, a], i) => <React.Fragment key={t}>{i > 0 && <H1 size={70} c="#9aa5b1" style={{opacity: V(f, a)}}>→</H1>}<div style={{width: 460, height: 380, borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 110, lineHeight: 1.15}}>{e}</div><H1 size={44} c={c}>{t}</H1><Nho size={30} c={U.ink}>{s}</Nho></div></React.Fragment>)}</div>
            <Vien at={at(1, 'công')} x={960} y={760} c={TEAL} size={46}>🛠️ Để Claude làm hẳn một công cụ</Vien>
          </Scene>

          {/* 2 giao một câu */}
          <Scene from={st(2)} to={en(2)}>
            <Cua url="bao-gia.html" win={win(st(2))} cam={[[st(2), 1, 720, 405], [at(2, 'Zalo') - 6, 1, 720, 405], [at(2, 'Zalo') + 12, 1.6, 600, 700]]} cur={[[st(2) + 4, 1100, 200], [at(2, 'đẹp') + 4, 900, 300], [at(2, 'Zalo') + 4, 458, 758]]} clicks={[]} spots={[]}><Anh src="bai121/mo-1.png" h={816} /></Cua>
            <div style={{position: 'absolute', left: 1180, top: 120, width: 620, opacity: V(f, at(2, 'Giao'))}}><Hoi size={34}>Làm cho tôi công cụ báo giá.</Hoi></div>
          </Scene>

          {/* 3 ba điều không ai nói */}
          <Scene from={st(3)} to={en(3)}>
            <Cua url="bao-gia.html" win={win(st(3))} cam={[[st(3), 1, 720, 405], [at(3, 'Hiệu') - 6, 1, 720, 405], [at(3, 'Hiệu') + 10, 1.7, 520, 200], [at(3, 'Thanh') - 6, 1.7, 520, 200], [at(3, 'Thanh') + 10, 1.6, 640, 700]]} cur={[[st(3) + 4, 1000, 300], [at(3, 'Hiệu') + 4, 300, 195], [at(3, 'Thanh') + 4, 560, 714], [at(3, 'bao') + 4, 330, 714]]} clicks={[]} spots={[]}><Anh src="bai121/mo-1.png" h={816} /></Cua>
            <div style={{position: 'absolute', left: 1240, top: 130, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start'}}><Dau a={at(3, 'Hiệu')} c={RED} size={34}>Hiệu lực 15 ngày?</Dau><Dau a={at(3, 'Thanh')} c={RED} size={34}>Thanh toán trong 7 ngày?</Dau><Dau a={at(3, 'bao')} c={RED} size={34}>Giá đã gồm VAT?</Dau></div>
            <Vien at={at(3, 'hứa')} x={1450} y={460} c="#0e1628" size={38}>Gửi đi là bạn đã hứa</Vien>
          </Scene>

          {/* 4 thư mục */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Bước 1. Thư mục riêng, <span style={{color: U.teal}}>một file bảng giá</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 210, opacity: V(f, at(4, 'riêng'))}}><H1 size={40} c={BLU}>📁 bao-gia / 📄 bang-gia.csv</H1></div>
            <div style={{position: 'absolute', left: 120, top: 290, opacity: V(f, at(4, 'file'))}}><Bang w={[180, 520, 220, 260]} size={34} h={70} from={at(4, 'file')} phai={[3]} rows={[['ma', 'ten', 'don_vi', 'don_gia'], ['BM01', 'Bánh mì nguyên cám', 'cái', '35000'], ['BM02', 'Bánh mì đen hạt', 'cái', '42000'], ['…', '…', '…', '…'], ['HQ02', 'Hộp quà Tết lớn', 'hộp', '560000']]} noi={[[0, 0, at(4, 'mã'), TEAL], [0, 1, at(4, 'tên'), TEAL], [0, 2, at(4, 'đơn'), TEAL], [0, 3, at(4, 'giá', 1), TEAL]]} /></div>
          </Scene>

          {/* 5 bốn phần */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Bước 2. Lời giao <span style={{color: U.teal}}>bốn phần</span></H1></div>
            <Hang x={120} y={180} w={1680} h={140} from={st(5) + 4} a={at(5, 'Dữ')} c={BLU} n="1" t="Dữ liệu" tw={420} size={34}>Mặt hàng lấy đúng từ bang-gia.csv</Hang>
            <Hang x={120} y={336} w={1680} h={140} from={st(5) + 8} a={at(5, 'nhập')} c={TIM} n="2" t="Người dùng nhập" tw={420} size={34}>Tên khách, ngày, số lượng; thêm, xóa dòng; CK %; VAT % mặc định 8</Hang>
            <Hang x={120} y={492} w={1680} h={140} from={st(5) + 12} a={at(5, 'Tính')} c={CAM} n="3" t="Tính thế nào" tw={420} size={34}>Tạm tính, chiết khấu, VAT, tổng</Hang>
            <Hang x={120} y={648} w={1680} h={140} from={st(5) + 16} a={at(5, 'sai')} c={RED} n="4" t="Nhập sai thì sao" tw={420} size={34}>Báo lỗi cạnh ô, không tính</Hang>
          </Scene>

          {/* 6 phép tính */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={54}>Phần tính <span style={{color: CAM}}>phải viết ra</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 280, width: 1680, display: 'flex', justifyContent: 'center', gap: 30}}><Dau a={at(6, 'chiết')} c={BLU} size={44}>① Chiết khấu trước</Dau><Dau a={at(6, 'thuế')} c={CAM} size={44}>② VAT tính sau chiết khấu</Dau><Dau a={at(6, 'nguyên')} c={TEAL} size={44}>③ Số nguyên đồng</Dau></div>
            <Vien at={at(6, 'tự')} x={960} y={560} c={RED} size={48}>Bạn không viết, nó sẽ tự chọn</Vien>
          </Scene>

          {/* 7 nhập sai */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={54}>Phần nhập sai <span style={{color: RED}}>cũng viết ra</span></H1></div>
            <TheTo x={120} y={260} w={540} h={400} from={st(7) + 6} a={at(7, 'âm')} c={RED} e="➖" t="Số lượng âm" s="-1" size={44} es={130} />
            <TheTo x={690} y={260} w={540} h={400} from={st(7) + 10} a={at(7, 'trống')} c={RED} e="⬜" t="Bỏ trống" s="(không gõ gì)" size={44} es={130} />
            <TheTo x={1260} y={260} w={540} h={400} from={st(7) + 14} a={at(7, 'chữ')} c={RED} e="🔤" t="Gõ chữ" s="abc" size={44} es={130} />
            <Vien at={at(7, 'lỗi')} x={960} y={760} c="#0e1628" size={44}>→ Báo lỗi cạnh ô, và không tính</Vien>
          </Scene>

          {/* 8 nó nói thật */}
          <Scene from={st(8)} to={en(8)}>
            <KhungCode a={st(8) + 4} h={640}><div style={{...T, fontSize: 38}}>Tôi đã tạo <b>bao-gia.html</b> trong thư mục hiện tại. <To a={at(8, 'chưa')} c={CAM} k={0.5}>Tôi chưa mở nó trong trình duyệt, nên chưa chạy thử.</To><D mt={18}><b>Cách tự kiểm:</b></D><D mt={8}>1. Mở file. Chọn “Bánh mì nguyên cám”, số lượng 2. Tạm tính phải ra 70.000.</D><D mt={8}>2. Đặt chiết khấu 10. Tiền chiết khấu là 7.000, VAT (8%) là 5.040, tổng cộng là 68.040.</D><D mt={8}>3. Nhập số lượng -1, để trống hoặc gõ “abc”. (…)</D></div></KhungCode>
            <Vien at={at(8, 'kiểm')} x={960} y={830} c={TEAL} size={42}>Việc kiểm là của bạn</Vien>
          </Scene>

          {/* 9 phép A */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bước 3. Thử bằng <span style={{color: U.teal}}>đáp án tính sẵn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, opacity: V(f, at(9, 'Hai'))}}><Bang w={[520, 340, 340]} size={36} h={78} phai={[1, 2]} from={at(9, 'Hai')} rows={[['Phép A: 2 × 35.000, CK 10%', 'Tự tính', 'Công cụ'], ['Tạm tính', '70.000', '70.000'], ['Chiết khấu', '7.000', '7.000'], ['VAT 8% (sau CK)', '5.040', '5.040'], ['Tổng', '68.040', '68.040']]} noi={[[4, 1, at(9, 'sáu'), BLU], [4, 2, at(9, 'Công'), TEAL]]} /></div>
            <Vien at={at(9, 'Công') + 10} x={960} y={640} c={U.teal} size={44}>✓ Đúng số đó</Vien>
          </Scene>

          {/* 10 phép B */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Phép B: <span style={{color: CAM}}>ba mặt hàng, CK 7,5%</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, opacity: V(f, at(10, 'ba'))}}><Bang w={[600, 340, 340]} size={36} h={78} phai={[1, 2]} from={at(10, 'ba')} rows={[['2 bánh + 13 hộp quà lớn + 7 bánh', 'Tự tính', 'Công cụ'], ['Tạm tính', '7.644.000', '7.644.000'], ['Chiết khấu 7,5%', '573.300', '573.300'], ['VAT 8% (sau CK)', '565.656', '565.656'], ['Tổng', '7.636.356', '7.636.356']]} noi={[[4, 1, at(10, 'Bảy', 1), BLU], [4, 2, at(10, 'Khớp'), TEAL]]} /></div>
            <Vien at={at(10, 'Khớp') + 6} x={960} y={660} c={U.teal} size={44}>✓ Khớp từng đồng</Vien>
          </Scene>

          {/* 11 cố tình phá */}
          <Scene from={st(11)} to={en(11)}>
            <Cua url="bao-gia.html" win={win(st(11))} cam={[[st(11), 1, 720, 405], [at(11, 'Âm') - 6, 1, 720, 405], [at(11, 'Âm') + 10, 1.7, 900, 200], [at(11, 'Cả') - 6, 1.7, 900, 200], [at(11, 'Cả') + 10, 1.6, 1240, 440]]} cur={[[st(11) + 4, 700, 300], [at(11, 'Âm') + 4, 900, 176], [at(11, 'Cả') + 4, 1395, 498]]} clicks={[]} spots={[]}><Anh src="bai121/ro-2.png" h={810} /></Cua>
            <div style={{position: 'absolute', left: 120, top: 120, display: 'flex', gap: 14}}>{([['-1', at(11, 'Âm')], ['trống', at(11, 'trống')], ['abc', at(11, 'chữ')], ['1,5', at(11, 'phẩy')]] as const).map(([t, a]) => <Dau key={t} a={a} c={RED} size={32}>{t} → —</Dau>)}</div>
            <Vien at={at(11, 'trăm')} x={960} y={820} c="#0e1628" size={40}>Chiết khấu 101: cũng không ra tổng</Vien>
          </Scene>

          {/* 12 in */}
          <Scene from={st(12)} to={en(12)}>
            <Cua url="bao-gia.html · bản in" win={win(st(12))} cam={[[st(12), 1, 720, 405], [at(12, 'tên') - 6, 1, 720, 405], [at(12, 'tên') + 10, 1.7, 400, 120]]} cur={[[st(12) + 4, 700, 300], [at(12, 'tên') + 4, 190, 62]]} clicks={[]} spots={[]}><Anh src="bai121/ro-in.png" h={810} /></Cua>
            <div style={{position: 'absolute', left: 1100, top: 560, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start'}}><Dau a={at(12, 'biến')} c={TEAL} size={36}>✓ Ẩn nút và ô nhập</Dau><Dau a={at(12, 'tên')} c={CAM} size={36}>✎ Thêm tên tiệm, số điện thoại</Dau></div>
          </Scene>

          {/* 13 ba phép thử */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={54}>Công cụ tính tiền: <span style={{color: U.teal}}>qua ba phép thử</span></H1></div>
            <TheTo x={120} y={250} w={540} h={420} from={st(13) + 6} a={at(13, 'dễ')} c={BLU} e="1️⃣" t="Một phép dễ" s="Tự tính được bằng tay" size={44} es={130} />
            <TheTo x={690} y={250} w={540} h={420} from={st(13) + 10} a={at(13, 'khó')} c={CAM} e="🧩" t="Một phép khó" s="Nhiều dòng, số lẻ" size={44} es={130} />
            <TheTo x={1260} y={250} w={540} h={420} from={st(13) + 14} a={at(13, 'phá')} c={RED} e="🔨" t="Cố tình phá" s="Âm, trống, chữ, số lẻ" size={44} es={130} />
            <Vien at={at(13, 'Giá')} x={960} y={780} c="#0e1628" size={44}>🔁 Giá đổi thì thử lại</Vien>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Tải bảng giá mẫu', 'Dán lời giao', at(14, 'Một')], ['Tự tính trước', 'Hai đáp án', at(14, 'Hai')], ['Cố tình nhập sai', 'Bốn lần', at(14, 'Ba')]]} hen={at(14, 'Làm')} tiep="Video việc thật tiếp: trang giới thiệu dịch vụ" chu={at(14, 'mình')} ghi={<>Chạy thật bằng Claude Code, Sonnet 5.5, ngày 25/11/2026: giao một câu 1 lần, giao rõ 1 lần; chấm lại bằng trình duyệt ngày 27/11/2026.<br />Khung tab Code là hình minh họa, chữ lấy nguyên từ lần chạy; màn hình công cụ là ảnh chụp thật. Bảng giá, tên khách là dữ liệu giả.</>} />
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
