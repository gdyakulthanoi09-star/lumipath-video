// Video HD-04 bản 2 (03/12/2026): "Artifacts là gì, chọn mẫu nào, dùng thế nào" cho Nâng cao 4, theo KICH-BAN-BAI-133.md (chủ dự án duyệt 28/11).
// Giọng Google Chirp 3 HD "Puck" (giong-google.py). Đoạn quay màn hình thật do chủ dự án quay 28/11/2026 (quay/QNC04-*), cắt và làm mờ
// thông tin riêng bằng cat-doan-quay.sh. Bản 1 lưu ở luu-ma-cu/Bai133Video-v1.tsx.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Khoi, V} from './Khung';
import {Anh, BLU, CAM, Dau, Hang, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import voJ from '../vo133.json';
import tlJ from '../timeline133.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 3], ['Chọn mẫu', 4, 6], ['Làm thật', 7, 9], ['Sửa, kiểm', 10, 11], ['Chia sẻ', 12, 14], ['Tự làm', 15, 16]] as const;
const win = (s: number) => [[s, 0.98, 0, 0, 0, 0], [s + 20, 1, 0, 0, 0, 0]] as [number, number, number, number, number, number][];
const card = {background: '#fff', borderRadius: 28, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', boxSizing: 'border-box'} as const;

/** Khung trình duyệt chứa đoạn quay màn hình thật; tốc độ phát tự tính để đoạn quay vừa khít [from, to]. */
export const Quay: React.FC<{from: number; to: number; src: string; sec: number; x?: number; y?: number; w?: number}> = ({from, to, src, sec, x = 160, y = 150, w = 1600}) => {
  const f = useCurrentFrame();
  const h = (w * 600) / 1280;
  const rate = Math.min(3, Math.max(0.6, (sec * 30) / Math.max(1, to - from)));
  return (
    <div style={{...card, position: 'absolute', left: x, top: y, width: w, height: h + 46, overflow: 'hidden', opacity: V(f, from + 2), border: '1px solid #dde3ea'}}>
      <div style={{height: 46, background: '#f1f3f6', display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 20, fontSize: 22, color: '#5b6573'}}>
        <span style={{width: 13, height: 13, borderRadius: 7, background: '#f26b5b'}} /><span style={{width: 13, height: 13, borderRadius: 7, background: '#f5bf4f'}} /><span style={{width: 13, height: 13, borderRadius: 7, background: '#5fc454'}} />
        <span style={{marginLeft: 18}}>claude.ai</span>
        <span style={{marginLeft: 'auto', marginRight: 20, fontSize: 18}}>Quay màn hình thật · 11/2026</span>
      </div>
      <Sequence from={from} durationInFrames={Math.max(1, to - from)} layout="none">
        <OffthreadVideo src={staticFile(src)} playbackRate={rate} muted style={{width: w, height: h, display: 'block'}} />
      </Sequence>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai133Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const mid13 = Math.round((st(13) + en(13)) / 2) - 8;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, ba lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, 4)}}><Nho size={28}>Bài 4 · Kỹ năng dùng Claude: nâng cao</Nho><H1 size={52}>Artifacts là gì, chọn mẫu nào, dùng thế nào</H1></div>
            <div style={{position: 'absolute', left: 120, top: 250, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start'}}>
              <Dau a={at(1, 'quen')} c={BLU} size={36}>👤 Đã quen trò chuyện với Claude</Dau>
              <Dau a={at(1, 'cầm')} c={TEAL} size={36}>🎯 Muốn Claude làm ra thứ cầm đi dùng được</Dau>
            </div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 520, display: 'flex', gap: 30}}>
              {([['1', 'Artifact là gì', 'artifact', BLU], ['2', 'Chọn đúng mẫu', 'mẫu', TIM], ['3', 'Tự làm công cụ tính giá', 'công', TEAL]] as const).map(([n, t, w, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, at(1, w)), transform: `translateY(${(1 - V(f, at(1, w))) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 2 lời nói và tờ giấy */}
          <Scene from={st(2)} to={en(2)}>
            <TheTo x={160} y={170} w={760} h={500} from={st(2) + 4} a={at(2, 'nói')} c={CAM} e="💬" t="Câu trả lời trong chat" s="Như lời nói: đọc xong là trôi đi" size={44} es={130} />
            <TheTo x={1000} y={170} w={760} h={500} from={st(2) + 8} a={at(2, 'giấy')} c={TEAL} e="📄" t="Artifact" s="Như tờ giấy: cầm đi, sửa, gửi người khác" size={44} es={130} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 730, display: 'flex', justifyContent: 'center', gap: 26}}><Dau a={at(2, 'cầm')} c={TEAL} size={34}>Cầm đi được</Dau><Dau a={at(2, 'sửa')} c={BLU} size={34}>Sửa được</Dau><Dau a={at(2, 'gửi')} c={TIM} size={34}>Gửi được</Dau></div>
          </Scene>

          {/* 3 khi nào Claude tự làm Artifact */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Khi nào Claude <span style={{color: TEAL}}>tự làm Artifact</span></H1></div>
            {([['Nội dung dài', 'dài', BLU], ['Đứng riêng được', 'riêng', TIM], ['Có thể muốn dùng lại', 'lại', CAM]] as const).map(([t, w, c], i) => <Hang key={t} x={120} y={220 + i * 140} w={1680} h={120} from={st(3) + 4} a={at(3, w)} c={c} n={String(i + 1)} t={t} tw={900} size={38}>{''}</Hang>)}
            <Vien at={at(3, 'thẳng')} x={960} y={720} c={TEAL} size={42}>Muốn chắc: nói thẳng “làm dạng Artifact”</Vien>
          </Scene>

          {/* 4 bảng mẫu (ảnh từ đoạn quay QNC04-03) */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{...card, position: 'absolute', left: 100, top: 150, width: 1120, height: 525 + 46, overflow: 'hidden', opacity: V(f, st(4) + 4)}}><div style={{height: 46, background: '#f1f3f6'}} /><Img src={staticFile('bai133/bang-mau.png')} style={{width: 1120, height: 525}} /></div>
            <div style={{position: 'absolute', left: 1270, top: 140, display: 'flex', flexDirection: 'column', gap: 14}}>
              {([['📄 Docs: tài liệu', 'docs', BLU], ['🖼️ Slides: bộ slide', 'slides', TIM], ['🎨 Design: hình, trang giới thiệu', 'design', CAM]] as const).map(([t, w, c]) => <Dau key={t} a={at(4, w)} c={c} size={30}>{t}</Dau>)}
              <div style={{opacity: V(f, at(4, 'mọi')), fontSize: 26, color: U.ink, paddingLeft: 6}}>↑ Có ở mọi gói</div>
              {([['📊 Data: bảng số liệu', 'data', TEAL], ['🧮 Sheets: bảng tính', 'sheets', TEAL], ['🗂️ Whiteboards: bảng trắng', 'whiteboards', TEAL]] as const).map(([t, w, c]) => <Dau key={t} a={at(4, w)} c={c} size={30}>{t}</Dau>)}
              <div style={{opacity: V(f, at(4, 'pro')), fontSize: 26, color: U.ink, paddingLeft: 6}}>↑ Gói Pro trở lên</div>
            </div>
          </Scene>

          {/* 5 hai cách mở mẫu (QNC04-03) */}
          <Scene from={st(5)} to={en(5)}>
            <Quay from={st(5)} to={en(5)} src="bai133/mo-mau.mp4" sec={14} y={170} />
            <div style={{position: 'absolute', left: 160, top: 70, display: 'flex', gap: 20}}><Dau a={at(5, 'nhờ')} c={BLU} size={32}>1. Nhờ thẳng trong chat</Dau><Dau a={at(5, 'artifacts')} c={TEAL} size={32}>2. Mục Artifacts → Make something new</Dau></div>
          </Scene>

          {/* 6 công tắc (QNC04-01) */}
          <Scene from={st(6)} to={en(6)}>
            <Quay from={st(6)} to={en(6)} src="bai133/cong-tac.mp4" sec={13} y={170} />
            <div style={{position: 'absolute', left: 160, top: 70}}><Dau a={at(6, 'settings')} c={CAM} size={32}>Settings → Capabilities → Create and edit files: phải bật</Dau></div>
          </Scene>

          {/* 7 lời nhờ */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={50}>Mở <span style={{color: TEAL}}>trò chuyện thường</span>, gửi:</H1></div>
            <Khoi x={120} y={210} w={1680} at={at(7, 'thường')} c={BLU}><div style={{fontSize: 36, lineHeight: 1.5}}>“Tạo công cụ nhỏ dạng Artifact tính giá bán: nhập <b>giá vốn</b>, <b>phí ship</b>, <b>% lợi nhuận</b>, hiện giá bán đề xuất. Tiền VNĐ có dấu chấm ngăn hàng nghìn.<br /><span style={{background: f >= at(7, 'liệt') ? '#ffe2b8' : 'transparent'}}>Cuối câu trả lời, liệt kê những điểm bạn tự quyết.</span>”</div></Khoi>
            <Vien at={at(7, 'liệt') + 6} x={960} y={720} c={CAM} size={42}>Dòng cuối: để biết Claude tự quyết gì</Vien>
          </Scene>

          {/* 8 xin phép lưu, chạy ngay */}
          <Scene from={st(8)} to={en(8)}>
            <Cua url="claude.ai" win={win(st(8))} cam={[[st(8), 1, 720, 405], [at(8, 'allow') - 6, 1, 720, 405], [at(8, 'allow') + 12, 1.45, 860, 620]]} cur={[[st(8) + 4, 700, 300], [at(8, 'allow') + 4, 1150, 782]]} clicks={[at(8, 'allow') + 8]} spots={[]}><Anh src={f < at(8, 'khung') ? 'bai133/02.jpg' : 'bai133/01.jpg'} /></Cua>
            <Vien at={at(8, 'riêng')} x={960} y={140} c={TEAL} size={40}>Chỉ lưu vào tài khoản của bạn, vẫn riêng tư</Vien>
          </Scene>

          {/* 9 phần tự quyết: hai cách tính */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', opacity: V(f, st(9) + 4)}}><H1 size={50}>Vốn 135.000đ, lãi 30%: Claude <span style={{color: RED}}>tự chọn</span> cách tính</H1></div>
            <TheTo x={240} y={220} w={680} h={420} from={st(9) + 6} a={at(9, 'tính', 1)} c={TEAL} e={<H1 size={84} c={TEAL}>176.000đ</H1>} t="Tính trên vốn" s="135.000 × 1,3 = 175.500, làm tròn" size={44} es={96} />
            <TheTo x={1000} y={220} w={680} h={420} from={st(9) + 10} a={at(9, 'tính', 2)} c={TIM} e={<H1 size={84} c={TIM}>193.000đ</H1>} t="Tính trên giá bán" s="135.000 ÷ 0,7 = 192.857, làm tròn" size={44} es={96} />
            <Vien at={at(9, 'chín')} x={960} y={730} c={RED} size={44}>Lệch 17.000đ mỗi món: đọc kỹ phần tự quyết</Vien>
          </Scene>

          {/* 10 sửa một điểm */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Sửa <span style={{color: TEAL}}>mỗi lần một điểm</span></H1></div>
            <Vien at={at(10, 'giữ')} x={960} y={210} c="#0e1628" size={36}>“Chỉ sửa một điểm… Giữ nguyên phần còn lại.”</Vien>
            <TheTo x={240} y={290} w={680} h={430} from={st(10) + 6} a={at(10, 'cụ')} c={TEAL} e={<H1 size={80} c={TEAL}>+6 dòng</H1>} t="Góp ý cụ thể" s="“Nút Tính đổi sang xanh lá, chữ trắng”" size={38} es={90} />
            <TheTo x={1000} y={290} w={680} h={430} from={st(10) + 10} a={at(10, 'đẹp')} c={RED} e={<H1 size={80} c={RED}>+161 dòng</H1>} t="“Làm đẹp hơn”" s="Đổi cả chỗ không ai nhờ" size={38} es={90} />
          </Scene>

          {/* 11 ca nhập sai */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center'}}><H1 size={52}>Chạy được <span style={{color: RED}}>chưa chắc đã đúng</span></H1></div>
            <Khoi x={240} y={230} w={680} h={360} at={at(11, 'trống')} c={CAM}><Nho size={32} c={U.ink}>Lợi nhuận mong muốn</Nho><div style={{marginTop: 16, height: 90, border: '3px dashed #c9d1db', borderRadius: 16, display: 'flex', alignItems: 'center', paddingLeft: 24, fontSize: 40, color: '#9aa5b1'}}>(để trống) %</div></Khoi>
            <Khoi x={1000} y={230} w={680} h={360} at={at(11, 'bằng')} c={RED}><Nho size={32} c={U.ink}>Giá bán đề xuất</Nho><H1 size={64} c={RED}>= giá vốn</H1><Nho size={30} c={U.ink}>Lãi 0đ, vẫn hiện như bình thường</Nho></Khoi>
            <Vien at={at(11, 'nhắc')} x={960} y={700} c={RED} size={42}>Không một lời nhắc: tự tính tay một ca</Vien>
          </Scene>

          {/* 12 chia sẻ (QNC04-05, email đã làm mờ) */}
          <Scene from={st(12)} to={en(12)}>
            <Quay from={st(12)} to={en(12)} src="bai133/chia-se.mp4" sec={30} y={170} />
            <div style={{position: 'absolute', left: 160, top: 70, display: 'flex', gap: 18}}><Dau a={at(12, 'share')} c={BLU} size={30}>Share → Anyone with the link → xác nhận</Dau><Dau a={at(12, 'xem')} c={TEAL} size={30}>Người nhận: đăng nhập Claude, chỉ xem</Dau></div>
            <Vien at={at(12, 'nhạy')} x={960} y={900} c={RED} size={34}>Dữ liệu chung: không nhập thông tin nhạy cảm</Vien>
          </Scene>

          {/* 13 Sheets dự toán (QNC04-04, QNC04-04b) */}
          <Scene from={st(13)} to={en(13)}>
            <Quay from={st(13)} to={mid13} src="bai133/sheets-tao.mp4" sec={11} y={170} />
            {f >= mid13 && <Quay from={mid13} to={en(13)} src="bai133/sheets-cong-thuc.mp4" sec={8} y={170} />}
            <div style={{position: 'absolute', left: 160, top: 70, display: 'flex', gap: 18}}><Dau a={at(13, 'sheets')} c={TEAL} size={30}>Sheets: dự toán 3 tháng</Dau><Dau a={at(13, 'bấm')} c={CAM} size={30}>Bấm một ô: thấy công thức =C2-C6</Dau></div>
          </Scene>

          {/* 14 Export (QNC04-05) */}
          <Scene from={st(14)} to={en(14)}>
            <Quay from={st(14)} to={en(14)} src="bai133/export.mp4" sec={13} y={170} />
            <div style={{position: 'absolute', left: 160, top: 70, display: 'flex', gap: 18}}><Dau a={at(14, 'export')} c={BLU} size={30}>Share → Export</Dau><Dau a={at(14, 'excel')} c={TEAL} size={30}>Bảng tính: Excel, Google Sheets</Dau><Dau a={at(14, 'word')} c={TIM} size={30}>Tài liệu: Word, PDF · Slide: PowerPoint</Dau></div>
          </Scene>

          {/* 15 áp dụng */}
          <Scene from={st(15)} to={en(15)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Áp dụng: một việc <span style={{color: TEAL}}>lặp lại mỗi tuần</span></H1></div>
            <TheTo x={120} y={240} w={540} h={400} from={st(15) + 4} a={at(15, 'tài')} c={BLU} e="📄" t="Tài liệu" s="Docs" size={42} es={110} />
            <TheTo x={690} y={240} w={540} h={400} from={st(15) + 8} a={at(15, 'bảng')} c={TEAL} e="🧮" t="Bảng tính" s="Sheets" size={42} es={110} />
            <TheTo x={1260} y={240} w={540} h={400} from={st(15) + 12} a={at(15, 'công')} c={CAM} e="🛠️" t="Công cụ nhỏ" s="Artifact bấm được" size={42} es={110} />
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={TOTAL + 30} noOut>
            <Ket viec={[['Bật Create and edit files', 'Settings → Capabilities', at(16, 'một')], ['Làm một công cụ nhỏ', 'Đọc phần Claude tự quyết', at(16, 'hai')], ['Tính tay một ca', 'So với công cụ', at(16, 'ba')]]} hen={at(16, 'khớp')} tiep="Bài 5: Docs và Slides" chu={at(16, 'artifact')} ghi={<>Đoạn quay claude.ai do Lumipath quay tay ngày 28/11/2026, thông tin cá nhân đã làm mờ. Công cụ tính giá, dự toán là ví dụ, số liệu giả.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(6) - 6} n="1" text="Chọn mẫu" />
          <Buoc at={st(7) + 4} out={en(9) - 6} n="2" text="Làm và đọc phần tự quyết" />
          <Buoc at={st(10) + 4} out={en(11) - 6} n="3" text="Sửa, kiểm tay" />
          <Buoc at={st(12) + 4} out={en(14) - 6} n="4" text="Chia sẻ, xuất file" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
