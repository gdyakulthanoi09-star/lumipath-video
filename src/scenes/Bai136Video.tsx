// Video "Hiểu và dùng" cho Nâng cao 7: Research là gì, khi nào dùng, rồi 6 bước theo 4 ảnh thật của bài.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Khoi, V} from './Khung';
import {Anh, Bang, BLU, CAM, Dau, Hang, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import voJ from '../vo136.json';
import tlJ from '../timeline136.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 3], ['Bật', 4, 5], ['Phiếu', 6, 7], ['Chạy, đọc', 8, 9], ['Nhãn, kiểm', 10, 13], ['Phản biện', 14, 14], ['Tự làm', 15, 15]] as const;
const win = (s: number) => [[s, 0.98, 0, 0, 0, 0], [s + 20, 1, 0, 0, 0, 0]] as [number, number, number, number, number, number][];
const hl = (on: boolean, c = '#ffe2b8') => ({background: on ? c : 'transparent', borderRadius: 6});

export type VideoProps = {mcDebug?: boolean};
export const Bai136Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 là gì */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, 4)}}><Nho size={28}>Bài 7 · Hiểu và dùng · Nâng cao</Nho><H1 size={48}>Research là gì, dùng thế nào</H1></div>
            <TheTo x={240} y={230} w={680} h={440} from={4} a={at(1, 'nửa')} c={RED} e="🕐" t="Tự tìm: nửa ngày" s="Đọc 30 trang web" size={46} es={120} />
            <TheTo x={1000} y={230} w={680} h={440} from={8} a={at(1, 'Research')} c={TEAL} e="🔎" t="Research: vài phút" s="Tìm nhiều vòng nối tiếp" size={46} es={120} />
            <Vien at={at(1, 'trích')} x={1340} y={740} c={TEAL} size={40}>Báo cáo có trích dẫn từng ý</Vien>
          </Scene>

          {/* 2 khi nào dùng */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Khi nào dùng Research?</H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, opacity: V(f, st(2) + 4)}}><Bang w={[1000, 680]} size={32} h={100} from={st(2) + 4} rows={[['Việc', 'Dùng'], ['Tra giá vàng hôm nay, tin mới', 'Tìm web thường'], ['Bài toán nhiều ràng buộc, dữ liệu đã có', 'Mức nỗ lực cao'], ['Quy trình, chính sách nội bộ', 'Enterprise Search'], ['Nghiên cứu thị trường, so sánh đối thủ', 'Research']]} noi={[[1, 1, at(2, 'Tra') + 6, BLU], [4, 1, at(2, 'Research'), TEAL]]} /></div>
          </Scene>

          {/* 3 giới hạn */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={54}>Nên biết trước</H1></div>
            <TheTo x={240} y={240} w={680} h={400} from={st(3) + 6} a={at(3, 'Pro')} c={CAM} e="💳" t="Gói Pro trở lên" s="Gói Free không có Research" size={46} es={110} />
            <TheTo x={1000} y={240} w={680} h={400} from={st(3) + 10} a={at(3, 'Opus')} c={TIM} e="🧠" t="Luôn chạy bằng Opus 5.5" s="Dự phòng Opus 4.8, dù bạn chọn model nào" size={42} es={110} />
            <Vien at={at(3, 'hạn')} x={960} y={720} c={RED} size={42}>Tốn hạn mức nhanh hơn trò chuyện thường</Vien>
          </Scene>

          {/* 4 bật */}
          <Scene from={st(4)} to={en(4)}>
            <Cua url="claude.ai" win={win(st(4))} cam={[[st(4), 1, 720, 405], [at(4, 'cộng') + 6, 1.6, 700, 600]]} cur={[[st(4) + 4, 900, 300], [at(4, 'cộng') + 4, 558, 497], [at(4, 'Research') + 4, 619, 721]]} clicks={[at(4, 'cộng') + 8, at(4, 'Research') + 8]} spots={[]}><Anh src="bai136/01.jpg" /></Cua>
            <Vien at={at(4, 'xanh')} x={1380} y={830} c={TEAL} size={38}>Biểu tượng xanh dưới ô nhập: đang bật</Vien>
          </Scene>

          {/* 5 connectors */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Research và <span style={{color: BLU}}>Connectors</span></H1></div>
            <Hang x={120} y={210} w={1680} h={150} from={st(5) + 4} a={at(5, 'Connectors')} c={BLU} n="1" t="Tự dùng Connectors đang bật" tw={760} size={36}>Gmail, Drive…</Hang>
            <Hang x={120} y={380} w={1680} h={150} from={st(5) + 8} a={at(5, 'tắt')} c={CAM} n="2" t="Không muốn nó đọc" tw={760} size={36}>Tắt kết nối đó trước</Hang>
            <Hang x={120} y={550} w={1680} h={150} from={st(5) + 12} a={at(5, 'điện')} c={RED} n="3" t="Trên điện thoại" tw={760} size={36}>Chỉ tìm web, bỏ qua Connectors</Hang>
          </Scene>

          {/* 6 phiếu */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bắt đầu từ <span style={{color: TEAL}}>quyết định</span>, không từ chủ đề</H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, display: 'flex', gap: 24}}><Dau a={at(6, 'chủ')} c={RED} size={32}>✗ “Nghiên cứu thị trường đồ gia dụng”</Dau><Dau a={at(6, 'chủ') + 8} c={TEAL} size={32}>✓ “Chọn 1 trong 3 phần mềm bán hàng”</Dau></div>
            {([['Quyết định cần đưa ra', BLU], ['Tìm ở đâu, bỏ qua gì', TIM], ['Thế nào là bằng chứng', CAM], ['Trang đầu phải có', TEAL]] as const).map(([t, c], i) => <Hang key={t} x={120} y={290 + i * 120} w={1680} h={104} from={st(6) + 4} a={at(6, 'bốn') + 8 + i * 8} c={c} n={String(i + 1)} t={t} tw={900} size={34} />)}
          </Scene>

          {/* 7 dặn thêm */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={50}>Dặn thêm hai điều</H1></div>
            <Khoi x={120} y={210} w={1680} at={st(7) + 4} c={CAM}><Nho size={28}>Trong phần THẾ NÀO LÀ BẰNG CHỨNG</Nho><div style={{marginTop: 12, fontSize: 38, lineHeight: 1.6}}>- <span style={hl(f >= at(7, 'thiếu'))}>Thiếu dữ liệu thì ghi [CẦN KIỂM TRA], không suy diễn.</span><br />- <span style={hl(f >= at(7, 'mâu'))}>Nêu chỗ các nguồn mâu thuẫn.</span></div></Khoi>
          </Scene>

          {/* 8 đang chạy */}
          <Scene from={st(8)} to={en(8)}>
            <Cua url="claude.ai" win={win(st(8))} cam={[[st(8), 1, 720, 405], [at(8, 'tiến') + 6, 1.6, 860, 380]]} cur={[[st(8) + 4, 900, 600], [at(8, 'tiến') + 4, 650, 367], [at(8, 'kết') + 4, 760, 393]]} clicks={[]} spots={[]}><Anh src="bai136/03.jpg" /></Cua>
            <Vien at={at(8, 'khác')} x={960} y={780} c={TEAL} size={40}>Trong lúc chờ, bạn làm việc khác được</Vien>
          </Scene>

          {/* 9 hoàn tất */}
          <Scene from={st(9)} to={en(9)}>
            <Cua url="claude.ai" win={win(st(9))} cam={[[st(9), 1, 720, 405], [at(9, 'tự') - 6, 1, 720, 405], [at(9, 'tự') + 12, 1.5, 420, 520]]} cur={[[st(9) + 4, 900, 300], [at(9, 'khung') + 4, 1065, 200], [at(9, 'tự') + 4, 330, 560]]} clicks={[]} spots={[]}><Anh src="bai136/04.jpg" h={1250} y={-300} /></Cua>
            <Vien at={at(9, 'Tám')} x={1380} y={160} c={RED} size={42}>86 nguồn ≠ đúng</Vien>
          </Scene>

          {/* 10 gắn nhãn */}
          <Scene from={st(10)} to={en(10)}>
            <Cua url="claude.ai" win={win(st(10))} cam={[[st(10), 1.35, 450, 260], [at(10, 'sự') + 10, 1.35, 450, 260], [at(10, 'chưa') + 4, 1.35, 450, 470]]} cur={[[st(10) + 4, 600, 200], [at(10, 'sự') + 4, 260, 184], [at(10, 'suy') + 4, 260, 205], [at(10, 'ý', 1) + 4, 260, 226], [at(10, 'chưa') + 4, 640, 247]]} clicks={[]} spots={[]}><Anh src="bai136/05.jpg" w={900} h={1511} /></Cua>
            <div style={{position: 'absolute', left: 1420, top: 200, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}><Dau a={at(10, 'sự')} c={TEAL} size={32}>[SỰ THẬT] + nguồn</Dau><Dau a={at(10, 'suy')} c={BLU} size={32}>[SUY LUẬN]</Dau><Dau a={at(10, 'ý', 1)} c={TIM} size={32}>[Ý KIẾN]</Dau><Dau a={at(10, 'chưa')} c={CAM} size={32}>[CHƯA XÁC MINH]</Dau></div>
          </Scene>

          {/* 11 nhãn không thay kiểm */}
          <Scene from={st(11)} to={en(11)}>
            <Cua url="claude.ai" win={win(st(11))} cam={[[st(11), 1.35, 450, 470], [at(11, 'hai') - 4, 1.35, 450, 470], [at(11, 'hai') + 12, 1.35, 450, 620]]} cur={[[st(11) + 4, 600, 500], [at(11, 'hai') + 4, 150, 600], [at(11, 'tạp') + 4, 545, 643]]} clicks={[]} spots={[]}><Anh src="bai136/05.jpg" w={900} h={1511} /></Cua>
            <div style={{position: 'absolute', left: 1420, top: 200, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start'}}><Dau a={at(11, 'Nhãn')} c={CAM} size={30}>Nhãn chỉ chỗ cần kiểm</Dau><Dau a={at(11, 'tạp')} c={RED} size={30}>Nguồn: tạp chí trích lại</Dau><Dau a={at(11, 'gốc')} c={TEAL} size={30}>Tìm báo cáo gốc</Dau></div>
          </Scene>

          {/* 12 CHECK */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 70}}><H1 size={50}>Kiểm từng <span style={{color: CAM}}>con số quan trọng</span></H1></div>
            {([['Có thật không?', 'Mở đường dẫn: đúng trang, đúng tổ chức', 'thật', 0, BLU], ['Có nói đúng vậy không?', 'Tìm con số trong trang gốc (Ctrl+F)', 'đúng', 0, TIM], ['Số năm nào?', 'Số cũ trình bày như hiện tại là lỗi phổ biến', 'năm', 1, CAM], ['Nguồn đủ uy tín?', 'Nguồn gốc hơn blog tổng hợp', 'uy', 0, TEAL]] as const).map(([t, s, w, k, c], i) => <Hang key={t} x={120} y={180 + i * 125} w={1680} h={110} from={st(12) + 4} a={at(12, w, k)} c={c} n={String(i + 1)} t={t} tw={620} size={32}>{s}</Hang>)}
            <Vien at={at(12, 'Lỗi')} x={960} y={720} c={RED} size={36}>Lỗi hay gặp nhất: nguồn có thật, nhưng không chứa con số đó</Vien>
          </Scene>

          {/* 13 nguồn Việt Nam */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Số liệu Việt Nam: <span style={{color: TEAL}}>chỉ định nguồn trong phiếu</span></H1></div>
            <Hang x={120} y={210} w={1680} h={150} from={st(13) + 4} a={at(13, 'Kinh')} c={BLU} n="1" t="Kinh tế, dân số" tw={560} size={36}>Cục Thống kê</Hang>
            <Hang x={120} y={380} w={1680} h={150} from={st(13) + 8} a={at(13, 'Lãi')} c={CAM} n="2" t="Lãi suất, tỷ giá" tw={560} size={36}>Ngân hàng Nhà nước</Hang>
            <Hang x={120} y={550} w={1680} h={150} from={st(13) + 12} a={at(13, 'Pháp')} c={TIM} n="3" t="Pháp luật" tw={560} size={36}>Cơ sở dữ liệu quốc gia về văn bản pháp luật</Hang>
          </Scene>

          {/* 14 phản biện */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 120, top: 80, display: 'flex', alignItems: 'center', gap: 30}}><H1 size={50}>Nhờ Claude <span style={{color: RED}}>tự phản biện</span></H1><Dau a={at(14, 'mới')} c={BLU} size={32}>Ở trò chuyện mới</Dau></div>
            <Khoi x={120} y={200} w={1680} at={at(14, 'phản')} c={RED}><div style={{fontSize: 34, lineHeight: 1.55}}>“Bạn là người phản biện khó tính. Đọc báo cáo dưới đây và chỉ ra:<br />1. <span style={hl(f >= at(14, 'yếu'))}>5 luận điểm yếu hoặc thiếu bằng chứng nhất;</span><br />2. <span style={hl(f >= at(14, 'thiếu'))}>Con số mâu thuẫn hoặc thiếu năm, nguồn;</span><br />3. Nguồn trái chiều báo cáo chưa nhắc;<br />4. <span style={hl(f >= at(14, 'suy'))}>Kết luận suy rộng quá dữ liệu.</span><br />Không khen. Xếp theo mức nghiêm trọng.”</div></Khoi>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Phiếu cho một quyết định', 'Bốn phần', at(15, 'Một')], ['Gắn nhãn từng ý', 'Sự thật, suy luận, ý kiến', at(15, 'Hai')], ['Kiểm 5 con số', 'Mở nguồn gốc', at(15, 'Ba')]]} hen={at(15, 'Tìm')} tiep="Bài 8: Enterprise Search" chu={at(15, 'Research')} ghi={<>Ảnh claude.ai chụp tay, lấy từ bài Nâng cao 7. Số liệu trong ảnh báo cáo là kết quả chưa kiểm chứng, chỉ minh họa.<br />Ảnh gắn nhãn CPI là kết quả thật khi chạy thử, như ghi trong bài học.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(5) - 6} n="1" text="Bật Research" />
          <Buoc at={st(6) + 4} out={en(7) - 6} n="2" text="Phiếu giao việc" />
          <Buoc at={st(8) + 4} out={en(9) - 6} n="3" text="Chờ, đọc" />
          <Buoc at={st(10) + 4} out={en(11) - 6} n="4" text="Gắn nhãn" />
          <Buoc at={st(12) + 4} out={en(13) - 6} n="5" text="Kiểm con số" />
          <Buoc at={st(14) + 4} out={en(14) - 6} n="6" text="Phản biện" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
