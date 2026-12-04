// Video "Hiểu và dùng" cho Nâng cao 2: Projects là gì, ba phần, khi nào tạo, rồi 4 bước theo 6 ảnh chụp tay của bài.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Khoi, S, V} from './Khung';
import {Anh, Bang, BLU, CAM, Dau, Hang, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import voJ from '../vo131.json';
import tlJ from '../timeline131.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 2], ['Khi nào, giới hạn', 3, 4], ['Tạo', 5, 6], ['Instructions', 7, 8], ['Tài liệu', 9, 11], ['Thử, sửa', 12, 14], ['Tự làm', 15, 15]] as const;
const win = (s: number) => [[s, 0.98, 0, 0, 0, 0], [s + 20, 1, 0, 0, 0, 0]] as [number, number, number, number, number, number][];

export type VideoProps = {mcDebug?: boolean};
export const Bai131Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 là gì */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, 4)}}><Nho size={28}>Bài 2 · Hiểu và dùng · Nâng cao</Nho><H1 size={48}>Projects là gì, dùng thế nào</H1></div>
            <div style={{position: 'absolute', left: 120, top: 230, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}><Dau a={at(1, 'dán')} c={RED} size={36}>📋 Lần nào cũng dán bảng giá</Dau><Dau a={at(1, 'dặn')} c={RED} size={36}>🗣️ Lần nào cũng dặn giọng văn</Dau></div>
            <div style={{position: 'absolute', left: 820, top: 220, width: 980, height: 420, background: '#fff', borderRadius: 32, borderTop: `14px solid ${TEAL}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 50, boxSizing: 'border-box', opacity: V(f, at(1, 'Project')), transform: `scale(${S(f, at(1, 'Project'))})`}}><div style={{fontSize: 120, lineHeight: 1.1}}>🗂️</div><H1 size={54} c={TEAL}>Project</H1><Nho size={34} c={U.ink}>Không gian riêng cho một việc dài hạn</Nho></div>
            <Vien at={at(1, 'mãi')} x={1310} y={720} c={TEAL} size={44}>Dặn một lần, dùng mãi</Vien>
          </Scene>

          {/* 2 ba phần */}
          <Scene from={st(2)} to={en(2)}>
            <Cua url="claude.ai" win={win(st(2))} cam={[[st(2), 1, 720, 405], [at(2, 'Instructions') - 6, 1, 720, 405], [at(2, 'Instructions') + 12, 1.7, 1140, 260]]} cur={[[st(2) + 4, 600, 400], [at(2, 'Instructions') + 4, 1160, 190], [at(2, 'Context') + 4, 1160, 243], [at(2, 'Memory') + 4, 1160, 296]]} clicks={[]} spots={[]}><Anh src="bai131/01.jpg" /></Cua>
            <div style={{position: 'absolute', left: 120, top: 650, display: 'flex', gap: 18}}><Dau a={at(2, 'Instructions')} c={BLU} size={34}>Instructions: hướng dẫn chung</Dau><Dau a={at(2, 'Context')} c={CAM} size={34}>Context: tài liệu</Dau><Dau a={at(2, 'Memory')} c={TIM} size={34}>Memory: bộ nhớ riêng</Dau></div>
          </Scene>

          {/* 3 khi nào */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={56}>Khi nào tạo Project?</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260, width: 1680, display: 'flex', justifyContent: 'center', gap: 40}}>{['Lần 1', 'Lần 2', 'Lần 3'].map((t, i) => <div key={t} style={{width: 420, height: 280, borderRadius: 32, background: '#fff', borderTop: `14px solid ${i === 2 ? TEAL : '#9aa5b1'}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, at(3, 'lần') - 20 + i * 10), transform: `scale(${S(f, at(3, 'lần') - 20 + i * 10)})`}}><div style={{fontSize: 90, lineHeight: 1.2}}>{i === 2 ? '🗂️' : '📋'}</div><H1 size={44} c={i === 2 ? TEAL : U.ink}>{t}: {i === 2 ? 'tạo Project' : 'dán lại'}</H1></div>)}</div>
            <Vien at={at(3, 'miễn')} x={960} y={700} c={CAM} size={44}>Gói Free: tối đa 5 Project</Vien>
          </Scene>

          {/* 4 tìm đoạn liên quan */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={54}>Một điều nên biết</H1></div>
            <Khoi x={120} y={230} w={820} h={380} at={at(4, 'không')} c={RED}><H1 size={42} c={RED}>✗ Không đọc hết từng chữ</H1><Nho size={32} c={U.ink}>Project lớn, trên gói trả phí</Nho></Khoi>
            <Khoi x={980} y={230} w={820} h={380} at={at(4, 'tìm')} c={TEAL}><H1 size={42} c={TEAL}>🔎 Tìm đoạn liên quan</H1><Nho size={32} c={U.ink}>Rồi mới trả lời</Nho></Khoi>
            <div style={{position: 'absolute', left: 120, top: 680, width: 1680, display: 'flex', justifyContent: 'center', gap: 30}}><Dau a={at(4, 'tên')} c={BLU} size={38}>📄 chinh-sach-doi-tra-2026.pdf</Dau><Dau a={at(4, 'gọi')} c={BLU} size={38}>💬 “Theo file bang-gia-T11…”</Dau></div>
          </Scene>

          {/* 5 bước 1 */}
          <Scene from={st(5)} to={en(5)}>
            <Cua url="claude.ai" win={win(st(5))} cam={[[st(5), 1, 720, 405]]} cur={[[st(5) + 4, 600, 400], [at(5, 'Projects') + 4, 110, 132], [at(5, 'New') + 4, 1290, 48]]} clicks={[at(5, 'Projects') + 8, at(5, 'New') + 8]} spots={[]}><Anh src="bai131/02.jpg" /></Cua>
          </Scene>

          {/* 6 tên, mục tiêu */}
          <Scene from={st(6)} to={en(6)}>
            <Cua url="claude.ai" win={win(st(6))} cam={[[st(6), 1, 720, 405], [st(6) + 10, 1.6, 720, 470]]} cur={[[st(6) + 4, 1000, 300], [at(6, 'tên') + 4, 720, 340], [at(6, 'Create') + 4, 904, 612]]} clicks={[at(6, 'Create') + 8]} spots={[]}><Anh src="bai131/03.jpg" /></Cua>
            <Vien at={at(6, 'không')} x={960} y={830} c={RED} size={40}>Claude không đọc tên và mục tiêu</Vien>
          </Scene>

          {/* 7 instructions */}
          <Scene from={st(7)} to={en(7)}>
            <Cua url="claude.ai" win={win(st(7))} cam={[[st(7), 1, 720, 405], [at(7, 'bốn') - 6, 1, 720, 405], [at(7, 'bốn') + 12, 1.6, 1000, 420]]} cur={[[st(7) + 4, 1000, 300], [at(7, 'Add') + 4, 720, 460], [at(7, 'Save') + 4, 996, 670]]} clicks={[at(7, 'Save') + 8]} spots={[]}><Anh src="bai131/04.jpg" /></Cua>
            <div style={{position: 'absolute', left: 120, top: 120, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start'}}>{([['Bối cảnh', BLU], ['Quy trình', TIM], ['Giọng văn', CAM], ['Ràng buộc', RED]] as const).map(([t, c], i) => <Dau key={t} a={at(7, 'bốn') + 6 + i * 6} c={c} size={32}>{i + 1}. {t}</Dau>)}</div>
          </Scene>

          {/* 8 dòng đáng giá */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', opacity: V(f, st(8) + 4)}}><H1 size={50}>“Không có thì ghi <span style={{color: CAM}}>[CẦN HỎI CHỦ TIỆM]</span>”</H1></div>
            <Vien at={at(8, 'Đà')} x={960} y={250} c="#0e1628" size={38}>Khách hỏi: giao đi Đà Lạt được không?</Vien>
            <TheTo x={240} y={340} w={680} h={400} from={st(8) + 6} a={at(8, 'hỏi', 1)} c={TEAL} e="🙋" t="Có dòng này" s="Claude để trống, hỏi lại chủ tiệm" size={44} es={130} />
            <TheTo x={1000} y={340} w={680} h={400} from={st(8) + 10} a={at(8, 'Bỏ')} c={RED} e="🤐" t="Bỏ dòng này" s="Tự trả lời khách: “chưa giao được”" size={44} es={130} />
          </Scene>

          {/* 9 tài liệu */}
          <Scene from={st(9)} to={en(9)}>
            <Cua url="claude.ai" win={win(st(9))} cam={[[st(9), 1, 720, 405], [at(9, 'Add') - 6, 1, 720, 405], [at(9, 'Add') + 10, 1.7, 1200, 300]]} cur={[[st(9) + 4, 700, 400], [at(9, 'Context') + 4, 1150, 243], [at(9, 'Add') + 4, 1390, 242], [at(9, 'Upload') + 4, 1310, 282]]} clicks={[at(9, 'Add') + 8, at(9, 'Upload') + 8]} spots={[]}><Anh src="bai131/05.jpg" /></Cua>
          </Scene>

          {/* 10 bản cũ, bản mới */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Tải bản mới thì <span style={{color: RED}}>xóa bản cũ</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, opacity: V(f, at(10, 'tháng'))}}><Bang w={[880, 800]} size={30} h={86} from={at(10, 'tháng')} rows={[['Tên hai file', 'Claude làm gì (chạy thử, Sonnet 5.5)'], ['bang-gia-T10-2026.csv và bang-gia-T11-2026.csv', '3/3 lần dùng đúng giá tháng 11'], ['bang-gia.csv và bang-gia (1).csv', '2/2 lần không báo giá, bắt chọn file']]} noi={[[1, 1, at(10, 'tháng') + 10, TEAL], [2, 1, at(10, 'chọn'), CAM]]} /></div>
            <Vien at={at(10, 'chọn') + 10} x={960} y={620} c="#0e1628" size={40}>Đặt tên file có tháng, năm</Vien>
          </Scene>

          {/* 11 cách làm, dữ kiện */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={54}>Nhớ một câu</H1></div>
            <TheTo x={240} y={260} w={680} h={400} from={st(11) + 6} a={at(11, 'cách')} c={BLU} e="📝" t="Instructions" s="Cách làm, giọng văn" size={46} es={130} />
            <TheTo x={1000} y={260} w={680} h={400} from={st(11) + 10} a={at(11, 'dữ')} c={CAM} e="📊" t="Context" s="Dữ kiện: giá, chính sách" size={46} es={130} />
            <Vien at={at(11, 'Đổi')} x={960} y={760} c={TEAL} size={42}>Đổi giá: chỉ thay file</Vien>
          </Scene>

          {/* 12 thử */}
          <Scene from={st(12)} to={en(12)}>
            <Cua url="claude.ai" win={win(st(12))} cam={[[st(12), 1, 720, 405], [at(12, 'Gõ') - 4, 1, 720, 405], [at(12, 'Gõ') + 10, 1.5, 900, 200], [at(12, 'Giá') - 4, 1.5, 900, 200], [at(12, 'Giá') + 10, 1.5, 860, 400]]} cur={[[st(12) + 4, 600, 600], [at(12, 'Gõ') + 4, 936, 102], [at(12, 'Giá') + 4, 656, 296], [at(12, 'tự') + 4, 860, 500]]} clicks={[]} spots={[]}><Anh src="bai131/06.jpg" /></Cua>
          </Scene>

          {/* 13 sự cố */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Khi Project <span style={{color: CAM}}>không làm như ý</span></H1></div>
            <Hang x={120} y={210} w={1680} h={170} from={st(13) + 4} a={at(13, 'Instructions')} c={BLU} n="?" t="Không theo Instructions" tw={640} size={36}>Mở trò chuyện <b>từ trang Project</b> chưa?</Hang>
            <Hang x={120} y={400} w={1680} h={170} from={st(13) + 8} a={at(13, 'Lẫn')} c={RED} n="?" t="Lẫn thông tin hai khách" tw={640} size={36}><b>Mỗi khách một Project</b></Hang>
          </Scene>

          {/* 14 câu bẫy */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><H1 size={54}>Thử bằng <span style={{color: CAM}}>câu hỏi bẫy</span></H1></div>
            <Vien at={at(14, 'không')} x={960} y={300} c="#0e1628" size={42}>❓ Hỏi điều tài liệu không có</Vien>
            <div style={{position: 'absolute', left: 120, top: 420, width: 1680, display: 'flex', justifyContent: 'center', gap: 40}}><Dau a={at(14, 'đề')} c={TEAL} size={46}>✓ “Tài liệu không đề cập”</Dau><Dau a={at(14, 'đoán')} c={RED} size={46}>✗ Tự đoán</Dau></div>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Tạo một Project', 'Cho việc làm lặp lại', at(15, 'Một')], ['Instructions bốn phần', 'Có dòng cần hỏi', at(15, 'Hai')], ['Hỏi một câu bẫy', 'Không đoán là đạt', at(15, 'Ba')]]} hen={at(15, 'Không')} tiep="Bài 3: Skills, đóng gói quy trình" chu={at(15, 'Project', 1)} ghi={<>Ảnh claude.ai chụp tay tháng 11/2026, lấy từ bài Nâng cao 2. Project mẫu và bảng giá là dữ liệu giả.<br />Kết quả chạy thử (Sonnet 5.5, 25/11/2026) như ghi trong bài học.</>} />
          </Scene>

          <Buoc at={st(5) + 4} out={en(6) - 6} n="1" text="Tạo" />
          <Buoc at={st(7) + 4} out={en(8) - 6} n="2" text="Instructions" />
          <Buoc at={st(9) + 4} out={en(11) - 6} n="3" text="Tài liệu" />
          <Buoc at={st(12) + 4} out={en(14) - 6} n="4" text="Thử" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
