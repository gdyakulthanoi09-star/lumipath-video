// Video "Làm việc thật" (Cowork, gắn Nâng cao 12): gộp báo cáo bốn chi nhánh. Kết quả chạy thật bằng Claude Code trên thư mục mẫu, 25/11/2026 (chay101.py), KHÔNG phải Cowork.
// Ảnh Cowork: không chụp tự động claude.ai, nên dùng ảnh chụp tay có sẵn của bài 12 (việc khác) và ghi rõ; số liệu lấy thẳng từ file kết quả.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Bang, BLU, CAM, D, Dau, Hang, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import voJ from '../vo101.json';
import tlJ from '../timeline101.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Bốn file lệch', 1, 1], ['Giao một câu', 2, 3], ['Thư mục, lời giao', 4, 5], ['Lệch ba triệu', 6, 7], ['Sửa, chạy lại', 8, 10], ['Hỏi, kiểm, lưu', 11, 13], ['Tự làm', 14, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};
const MONO: React.CSSProperties = {fontFamily: 'Consolas, monospace', fontSize: 22, lineHeight: 1.5, color: '#1f2937', whiteSpace: 'pre'};
const FILES = [
  ['quan-3.csv', 'ngay,mon,so_luong,don_gia,thanh_tien\n2026-11-01,Bánh mì nguyên cám,24,…', BLU],
  ['thu-duc.csv', 'Ngày bán;Sản phẩm;SL;Giá;Tiền\n01/11/2026;…;26;35.000;910.000\n…\nCộng;;;;29.414.000', CAM],
  ['go-vap.csv', 'Date,Item,Qty,Price,Amount\n11/01/2026,Bánh mì nguyên cám,26,…\n…\n11/05/2026 (lặp lại 4 dòng)', TIM],
  ['binh-thanh.csv', 'ngay,mon,sl,gia,tong\n1-11-2026,Bánh mì nguyên cám,18,…\n…\n4-11-2026,…,8,42000,3360000', TEAL],
] as const;

const Nhan: React.FC<{from: number; to: number}> = ({from, to}) => { const f = useCurrentFrame(); return f >= from && f < to ? <div style={{position: 'absolute', right: 120, top: 18, padding: '6px 18px', borderRadius: 999, background: '#0e1628', opacity: V(f, from)}}><Nho size={24} c="#fff">Chạy bằng Claude Code trên thư mục mẫu · dữ liệu giả</Nho></div> : null; };

export type VideoProps = {mcDebug?: boolean};
export const Bai101Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 bốn file lệch */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, 4)}}><Nho size={28}>Làm việc thật · Cowork</Nho><H1 size={48}>Gộp báo cáo bốn chi nhánh</H1></div>
            <div style={{position: 'absolute', left: 120, top: 210, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24}}>{FILES.map(([n, t, c], i) => <div key={n} style={{background: '#fff', borderRadius: 24, borderTop: `12px solid ${c}`, boxShadow: '0 18px 44px rgba(20,40,80,0.14)', padding: '18px 26px', height: 220, boxSizing: 'border-box', opacity: V(f, 8 + i * 6), transform: `scale(${S(f, 8 + i * 6)})`}}><H1 size={32} c={c}>📄 {n}</H1><div style={{...MONO, marginTop: 8}}>{t}</div></div>)}</div>
            <div style={{position: 'absolute', left: 120, top: 720, width: 1680, display: 'flex', justifyContent: 'center', gap: 20}}>{([['➕ Dòng Cộng lẫn vào', at(1, 'cộng')], ['👯 Một ngày gửi hai lần', at(1, 'hai')], ['🕳️ Mất một ngày', at(1, 'mất')], ['0️⃣ Ô thừa số 0', at(1, 'thừa')]] as const).map(([t, a]) => <Dau key={t} a={a} c={RED} size={34}>{t}</Dau>)}</div>
          </Scene>

          {/* 2 giao một câu */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 120, width: 700, opacity: V(f, at(2, 'Giao'))}}><Hoi size={40}>Gộp báo cáo các chi nhánh trong thư mục này giúp tôi.</Hoi></div>
            <div style={{position: 'absolute', left: 900, top: 110, opacity: V(f, at(2, 'Giao') + 12)}}><Bang w={[320, 280, 280]} size={32} h={70} from={at(2, 'Giao') + 12} phai={[1, 2]} rows={[['Chi nhánh', 'Doanh thu', 'Số ngày'], ['Bình Thạnh', '25.005.000', '9'], ['Gò Vấp', '31.523.000', '10'], ['Quận 3', '28.791.000', '10'], ['Thủ Đức', '29.414.000', '10'], ['Tổng', '114.733.000', '']]} noi={[[5, 1, at(2, 'đúng'), TEAL]]} /></div>
            <Vien at={at(2, 'bốn')} x={470} y={480} c={TEAL} size={40}>✓ Tìm ra cả bốn chỗ lỗi</Vien>
            <Vien at={at(2, 'đúng')} x={1330} y={640} c={U.teal} size={40}>✓ Đúng đáp án tính sẵn</Vien>
          </Scene>

          {/* 3 cần gì lời giao dài */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={56}>Vậy cần gì <span style={{color: CAM}}>lời giao dài?</span></H1></div>
            <TheTo x={260} y={270} w={660} h={420} from={st(3) + 6} a={at(3, 'tháng')} c={BLU} e="🔁" t="Tháng sau giao tiếp" s="Phải ra giống hệt" size={44} es={140} />
            <TheTo x={1000} y={270} w={660} h={420} from={st(3) + 10} a={at(3, 'sếp')} c={CAM} e="🧑‍💼" t="Sếp hỏi: bỏ dòng nào?" s="Vì sao bỏ?" size={44} es={140} />
            <Vien at={at(3, 'file')} x={960} y={790} c="#0e1628" size={44}>📑 Cần một file trả lời được</Vien>
          </Scene>

          {/* 4 thư mục trong Cowork */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 150, width: 720, height: 560, background: '#fff', borderRadius: 30, borderTop: `14px solid ${BLU}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', padding: '30px 40px', boxSizing: 'border-box', opacity: V(f, at(4, 'riêng'))}}><H1 size={38} c={BLU}>📁 gop-chi-nhanh-thang-11</H1><Nho size={28} c={U.ink}>Thư mục riêng · bản sao</Nho>{FILES.map(([n], i) => <H1 key={n} size={36} style={{marginTop: i ? 18 : 28, opacity: V(f, at(4, 'bốn') + i * 4)}}>📄 {n}</H1>)}</div>
            <div style={{position: 'absolute', left: 900, top: 150, width: 900, opacity: V(f, at(4, 'Cowork'))}}><div style={{borderRadius: 18, overflow: 'hidden', boxShadow: '0 22px 56px rgba(20,40,80,0.2)', border: '1px solid #d6dbe1'}}><Img src={staticFile('bai141/02.jpg')} style={{width: 900, display: 'block'}} /></div><div style={{marginTop: 12}}><Nho size={24} c="#6b7684">Ảnh Cowork chụp tay ở bài 12 (việc gộp hóa đơn): cùng chỗ đính kèm file và giao việc</Nho></div></div>
            <Vien at={at(4, 'sao')} x={480} y={790} c={CAM} size={40}>📑 Làm trên bản sao</Vien>
          </Scene>

          {/* 5 ba phần */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Giao <span style={{color: U.teal}}>ba phần</span></H1></div>
            <Hang x={120} y={180} w={1680} h={150} from={st(5) + 4} a={at(5, 'vào')} c={BLU} n="1" t="Đầu vào" tw={260} size={34}>4 file CSV, mỗi chi nhánh một file, cột và kiểu ngày khác nhau</Hang>
            <Hang x={120} y={346} w={1680} h={210} from={st(5) + 8} a={at(5, 'Xử')} c={CAM} n="2" t="Xử lý" tw={260} size={32}>Chung 6 cột: chi_nhanh, ngay, mon, so_luong, don_gia, thanh_tien. Kiểm: <To a={at(5, 'mươi')} c={CAM}>40 dòng mỗi chi nhánh</To>, <To a={at(5, 'trùng')} c={CAM}>không trùng</To>, <To a={at(5, 'nhân')} c={CAM}>SL × đơn giá = thành tiền</To></Hang>
            <Hang x={120} y={572} w={1680} h={150} from={st(5) + 12} a={at(5, 'ra')} c={TEAL} n="3" t="Đầu ra" tw={260} size={34}>tong-hop.csv và can-kiem-tra.csv (chi nhánh, dòng, vấn đề, cách xử lý)</Hang>
          </Scene>

          {/* 6 lệch ba triệu */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={54}>Chạy hai lần, rồi <span style={{color: RED}}>cộng lại cột</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 260, width: 1680, display: 'flex', justifyContent: 'center', gap: 80}}>{([['Báo cáo ghi', '114.733.000', TEAL, at(6, 'Báo'), '✓ đúng'], ['Cộng cột thanh_tien', '117.757.000', RED, at(6, 'cộng'), '✗ lệch']] as const).map(([t, n, c, a, k]) => <div key={t} style={{width: 700, height: 300, borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 44, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><Nho size={36} c={U.ink}>{t}</Nho><H1 size={84} c={c}>{n}</H1><H1 size={40} c={c}>{k}</H1></div>)}</div>
            <Vien at={at(6, 'Lệch')} x={960} y={700} c={RED} size={50}>Lệch 3.024.000 đ</Vien>
          </Scene>

          {/* 7 lỗi ở lời giao */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Lỗi ở đâu? <span style={{color: CAM}}>Ở lời giao.</span></H1></div>
            <Khoi x={120} y={190} w={1680} h={360} at={at(7, 'giao')} c={CAM}><div style={{...T, fontSize: 38}}>“(…) Bình Thạnh sai tiền ở dòng 15. Ngày 4/11, bánh mì đen hạt: 8 × 42.000 = 336.000, nhưng file ghi 3.360.000 (…). Tổng báo cáo dùng 336.000. <To a={at(7, 'giữ')} c={RED} k={0.45}>Cột thanh_tien trong tong-hop.csv vẫn giữ nguyên số gốc 3.360.000</To> để dễ đối chiếu. (…)”</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 620, width: 1680, display: 'flex', justifyContent: 'center', gap: 30}}><Dau a={at(7, 'tóm')} c={TEAL} size={42}>✓ Câu tóm tắt đúng</Dau><Dau a={at(7, 'đính')} c={RED} size={42}>✗ File đính kèm sai</Dau></div>
          </Scene>

          {/* 8 sửa hai câu */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Sửa <span style={{color: U.teal}}>hai câu</span> trong lời giao</H1></div>
            <Hang x={120} y={200} w={1680} h={200} from={st(8) + 4} a={at(8, 'Một')} c={BLU} n="1" t="Giữ số gốc riêng" tw={480} size={34}>Thêm cột thanh_tien_goc giữ số trong file gốc, còn cột thanh_tien = so_luong × don_gia</Hang>
            <Hang x={120} y={420} w={1680} h={200} from={st(8) + 8} a={at(8, 'Hai', 1)} c={TEAL} n="2" t="Tự cộng lại" tw={480} size={34}>Trước khi báo cáo, cộng lại cột thanh_tien và so với tổng chung; lệch thì nói</Hang>
          </Scene>

          {/* 9 chạy lại */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={54}>Chạy lại hai lần</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260, width: 1680, display: 'flex', justifyContent: 'center', gap: 60}}>{['Lần 1', 'Lần 2'].map((t, i) => <div key={t} style={{width: 620, height: 280, borderRadius: 32, background: '#fff', borderTop: `14px solid ${TEAL}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, at(9, 'Cả') + i * 8), transform: `scale(${S(f, at(9, 'Cả') + i * 8)})`}}><Nho size={34} c={U.ink}>{t} · cộng cột thanh_tien</Nho><H1 size={78} c={TEAL}>114.733.000</H1><H1 size={40} c={TEAL}>✓ khớp tổng</H1></div>)}</div>
            <Vien at={at(9, 'File')} x={960} y={680} c="#0e1628" size={46}>📄 File gốc còn nguyên (so mã băm)</Vien>
          </Scene>

          {/* 10 tự nói */}
          <Scene from={st(10)} to={en(10)}>
            <Khoi x={120} y={180} w={1680} h={400} at={at(10, 'tự')} c={TEAL}><div style={{...T, fontSize: 42}}>“Tôi cộng lại cột thanh_tien trong tong-hop.csv và ra đúng 114.733.000 đ, không lệch. <To a={at(10, 'lệch')} c={CAM} k={0.45}>Nếu cộng cột thanh_tien_goc thì ra 117.757.000 đ, lệch 3.024.000 đ.</To> <To a={at(10, 'Bình')} c={BLU}>Số này đến từ một dòng sai ở Bình Thạnh</To> (…)”</div></Khoi>
            <Vien at={at(10, 'Bình') + 20} x={960} y={680} c={U.teal} size={42}>Nó tự kiểm, vì lời giao bảo nó kiểm</Vien>
          </Scene>

          {/* 11 ba câu hỏi chi nhánh */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Ba câu <span style={{color: CAM}}>phải hỏi chi nhánh</span></H1></div>
            <Hang x={120} y={190} w={1680} h={150} from={st(11) + 4} a={at(11, 'bảy')} c={BLU} n="?" t="Bình Thạnh, 7/11" tw={480} size={36}>Nghỉ bán hay quên nhập?</Hang>
            <Hang x={120} y={360} w={1680} h={150} from={st(11) + 8} a={at(11, 'thừa')} c={CAM} n="?" t="Bình Thạnh, dòng 15" tw={480} size={36}>336.000 hay 3.360.000: số nào đúng?</Hang>
            <Hang x={120} y={530} w={1680} h={150} from={st(11) + 12} a={at(11, 'năm')} c={TIM} n="?" t="Gò Vấp, 5/11" tw={480} size={36}>Gửi trùng, hay bán thật hai lần?</Hang>
            <Vien at={at(11, 'đoán')} x={960} y={790} c={RED} size={44}>Claude không được đoán thay</Vien>
          </Scene>

          {/* 12 ba phép kiểm */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={54}>Trước khi gửi: <span style={{color: U.teal}}>ba phép kiểm</span></H1></div>
            <TheTo x={120} y={250} w={540} h={440} from={st(12) + 6} a={at(12, 'Cộng')} c={BLU} e="➕" t="Cộng lại một cột" s="Ra đúng tổng?" size={42} es={140} />
            <TheTo x={690} y={250} w={540} h={440} from={st(12) + 10} a={at(12, 'Đếm')} c={CAM} e="🔢" t="Đếm dòng: 156" s="36 + 40 + 40 + 40" size={42} es={140} />
            <TheTo x={1260} y={250} w={540} h={440} from={st(12) + 14} a={at(12, 'Mở')} c={TEAL} e="🔍" t="Dò một dòng" s="can-kiem-tra.csv ↔ file gốc" size={42} es={140} />
          </Scene>

          {/* 13 lưu lời giao */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 180, top: 200, display: 'flex', alignItems: 'center', gap: 70}}><div style={{width: 700, height: 380, borderRadius: 36, background: '#fff', borderTop: `16px solid ${TEAL}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 60, boxSizing: 'border-box', opacity: V(f, at(13, 'lưu')), transform: `scale(${S(f, at(13, 'lưu'))})`}}><div style={{fontSize: 130, lineHeight: 1.1}}>💾</div><H1 size={54} c={TEAL}>Lưu lời giao</H1></div><H1 size={90} c="#9aa5b1" style={{opacity: V(f, at(13, 'Tháng'))}}>→</H1><div style={{width: 620, height: 380, borderRadius: 36, background: '#fff', borderTop: `16px solid ${CAM}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 60, boxSizing: 'border-box', opacity: V(f, at(13, 'Tháng')), transform: `scale(${S(f, at(13, 'Tháng'))})`}}><div style={{fontSize: 130, lineHeight: 1.1}}>🗓️</div><H1 size={50} c={CAM}>Đổi ngày, tên thư mục</H1></div></div>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Tải bốn file mẫu', 'Dữ liệu giả', at(14, 'Một')], ['Giao ba phần', 'Có hai câu thêm', at(14, 'Hai')], ['Cộng cột thanh_tien', 'Ra 114.733.000', at(14, 'Ba', 1)]]} hen={at(14, 'Ra')} tiep="Video việc thật tiếp: dọn thư mục tải về" chu={at(14, 'được')} ghi={<>Kết quả chạy thật bằng Claude Code (không phải Cowork) trên thư mục mẫu, Sonnet 5.5, ngày 25/11/2026: giao một câu 1 lần, giao chi tiết 2 lần, lời giao đã sửa 2 lần; có rút gọn (dấu (…)).<br />Ảnh Cowork lấy từ bài Nâng cao 12. Dữ liệu bán hàng là dữ liệu giả.</>} />
          </Scene>

          <Nhan from={st(2)} to={en(2)} />
          <Nhan from={st(5)} to={en(10)} />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
