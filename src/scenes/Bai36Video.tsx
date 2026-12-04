// Nâng cao bài 14 "Bộ ba Project, Skill, lịch": đối soát có/không Skill, lệch 5 ngày, tổng tóm tắt sai, đặt lịch. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Anh, Bang, BLU, CAM, D, Dau, Hang, Ket, RED, TEAL, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo36.json';
import tlJ from '../timeline36.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Năm điểm lệch', 1, 3], ['Bộ ba', 4, 4], ['Project', 5, 5], ['Skill', 6, 8], ['Kiểm lại', 9, 11], ['Đặt lịch', 12, 13], ['Tự làm', 14, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

export type VideoProps = {mcDebug?: boolean};
export const Bai36Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 năm điểm */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={14} khoa="Kỹ năng dùng Claude: nâng cao" t="Bộ ba: Project, Skill, lịch chạy" />
            <div style={{position: 'absolute', left: 120, top: 206, display: 'flex', flexDirection: 'column', gap: 24}}>{([['📒', 'Sổ kế toán', BLU, at(1, 'sổ')], ['🏦', 'Sao kê', CAM, at(1, 'sao')], ['🧾', 'Hóa đơn', TIM, at(1, 'hóa')]] as const).map(([e, t, c, a]) => <div key={t} style={{width: 460, height: 170, borderRadius: 30, background: '#fff', borderLeft: `14px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.14)', display: 'flex', alignItems: 'center', gap: 30, padding: '0 36px', boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 80, lineHeight: 1}}>{e}</div><H1 size={46} c={c}>{t}</H1></div>)}</div>
            <div style={{position: 'absolute', left: 640, top: 206}}><Bang w={[90, 690, 380]} size={35} h={82} from={at(1, 'năm') - 14} rows={[['#', 'Điểm lệch', 'Chênh'], ['1', 'Tân Việt: chuyển hai lần', '+12.600.000'], ['2', 'Kim Thanh: chưa có chứng từ', '+6.800.000'], ['3', 'An Phát: 1.890 thành 1.980', '+90.000'], ['4', 'Phí ngân hàng', '+55.000'], ['5', 'Hồng Phúc: chưa trả', '−2.750.000']]} phai={[2]} /></div>
            <div style={{position: 'absolute', left: 640, top: 720}}><Dau a={at(1, 'khớp')} c={TEAL} size={40}>Cộng lại: 16.795.000, khớp</Dau></div>
            <Vien at={at(1, 'sót')} x={1560} y={748} c={RED} size={40}>Sót một điểm</Vien>
          </Scene>

          {/* 2 lệch 5 ngày */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 110, display: 'flex', alignItems: 'center', gap: 50}}>{([['Sổ kế toán', '16/10', BLU, at(2, 'sổ')], ['Sao kê', '21/10', CAM, at(2, 'sao')]] as const).map(([t, n, c, a], i) => <React.Fragment key={t}>{i > 0 && <div style={{width: 300, textAlign: 'center', opacity: V(f, at(2, 'Lệch'))}}><H1 size={110} c={RED}>5</H1><H1 size={44} c={RED}>ngày</H1></div>}<div style={{width: 600, height: 270, borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, a)}}><Nho size={38} c={U.ink}>{t} · Cơ khí Hùng</Nho><H1 size={110} c={c}>{n}</H1></div></React.Fragment>)}</div>
            <Khoi x={120} y={440} w={820} h={330} at={at(2, 'hai', 1)} c={RED} dx={-30}><H1 size={34} c="#7a8594">Lần 1</H1><div style={{...T, fontSize: 34, marginTop: 10}}>“Một số khoản <To a={at(2, 'một')} c={RED}>lệch ngày 1–2 ngày</To> (…) (ví dụ HD107 Cơ khí Hùng: sổ 16/10, sao kê 21/10) (…) không phải lỗi.”</div></Khoi>
            <Khoi x={980} y={440} w={820} h={330} at={at(2, 'hai', 1) + 10} c={RED} dx={30}><H1 size={34} c="#7a8594">Lần 2</H1><div style={{...T, fontSize: 34, marginTop: 10}}>“Chênh lệch ngày (…) <To a={at(2, 'một')} c={RED}>chỉ 1–2 ngày</To>, nên chỉ là độ trễ thông thường, <To a={at(2, 'không')} c={RED}>không phải lỗi</To>.”</div></Khoi>
          </Scene>

          {/* 3 thiếu luật */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 190, width: 620, height: 480, borderRadius: 36, background: '#fff', borderTop: `16px solid ${CAM}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 60, boxSizing: 'border-box', opacity: V(f, at(3, 'Luật', 1))}}><div style={{fontSize: 170, lineHeight: 1.1}}>🧠</div><H1 size={50} c={CAM}>Trong đầu chị kế toán</H1></div>
            <H1 size={110} c="#9aa5b1" style={{position: 'absolute', left: 800, top: 350, opacity: V(f, at(3, 'đưa'))}}>→</H1>
            <div style={{position: 'absolute', left: 980, top: 190, width: 820, height: 480, borderRadius: 36, background: '#fff', borderTop: `16px solid ${TEAL}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 70, boxSizing: 'border-box', opacity: V(f, at(3, 'đưa')), transform: `scale(${S(f, at(3, 'đưa'))})`}}><div style={{fontSize: 130, lineHeight: 1.1}}>📋</div><H1 size={56} c={TEAL}>Lệch quá 3 ngày</H1><H1 size={56} c={TEAL}>→ gắn cờ</H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', opacity: V(f, at(3, 'lệch'))}}><H1 size={54}>Lệch <span style={{color: RED}}>mấy ngày</span> thì phải báo?</H1></div>
          </Scene>

          {/* 4 bộ ba */}
          <Scene from={st(4)} to={en(4)}>
            <TheTo x={120} y={140} w={540} h={480} from={st(4) + 4} a={at(4, 'Project')} c={BLU} e="📚" t="Project" s="Biết gì?" size={60} es={150} />
            <TheTo x={690} y={140} w={540} h={480} from={st(4) + 8} a={at(4, 'Skill')} c={TEAL} e="🧩" t="Skill" s="Làm thế nào?" size={60} es={150} />
            <TheTo x={1260} y={140} w={540} h={480} from={st(4) + 12} a={at(4, 'Lịch')} c={CAM} e="⏰" t="Lịch" s="Khi nào làm?" size={60} es={150} />
            <Vien at={at(4, 'Gặp')} x={960} y={740} c="#0e1628" size={50}>Gặp lỗi: lỗi thuộc câu nào?</Vien>
          </Scene>

          {/* 5 project */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Project <span style={{color: BLU}}>Đóng sổ hằng tháng</span></H1></div>
            <Hang x={120} y={184} w={1680} h={130} from={st(5) + 4} a={at(5, 'Context')} c={BLU} n="📎" t="Context" tw={340} size={40}>Quy trình, nhà cung cấp đã duyệt</Hang>
            <Khoi x={120} y={350} w={1680} h={300} at={at(5, 'Instructions')} c={TIM}><H1 size={36} c={TIM}>Instructions · Ràng buộc</H1><div style={{...T, fontSize: 38, marginTop: 14}}>- Lệch quá <To a={at(5, 'ba')} c={TEAL}>3 ngày</To>: gắn cờ.<br />- Chênh lệch vượt <To a={at(5, 'năm')} c={TEAL}>5.000.000 đồng</To>: gắn cờ.<br />- Không khớp: ghi [CẦN KIỂM TRA], không tự điền số.</div></Khoi>
            <Vien at={at(5, 'Viết')} x={960} y={762} c={RED} size={46}>✗ “Chênh lệch đáng kể”: không ai kiểm được</Vien>
          </Scene>

          {/* 6 tạo skill */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 170, display: 'flex', alignItems: 'center', gap: 28}}>{([['🖐️', 'Làm tay tới khi đúng', CAM, at(6, 'làm')], ['💬', 'Lưu thành Skill', TIM, at(6, 'lưu')], ['💾', 'Đọc Content, rồi Save', TEAL, at(6, 'Content')]] as const).map(([e, t, c, a], i) => <React.Fragment key={t}>{i > 0 && <H1 size={60} c="#9aa5b1" style={{opacity: V(f, a)}}>→</H1>}<div style={{width: 480, height: 360, borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', padding: '50px 20px 0', boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 120, lineHeight: 1.15}}>{e}</div><H1 size={42} c={c}>{t}</H1></div></React.Fragment>)}</div>
            <div style={{position: 'absolute', left: 120, top: 620, width: 1680, opacity: V(f, at(6, 'lưu'))}}><Hoi size={40}>Lưu cách làm vừa rồi thành Skill tên monthly-close.</Hoi></div>
          </Scene>

          {/* 7 SKILL.md */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 78}}><H1 size={50}>Trong <span style={{color: TEAL}}>SKILL.md</span></H1></div>
            <Hang x={120} y={170} w={1680} h={128} from={st(7) + 2} a={at(7, 'Kiểm')} c={BLU} n="1" t="Kiểm đủ 3 file" tw={430} size={38}>Thiếu thì báo trước</Hang>
            <Hang x={120} y={318} w={1680} h={128} from={st(7) + 5} a={at(7, 'Khớp')} c={TEAL} n="2" t="Khớp" tw={430} size={38}>Số tiền, ngày (lệch tối đa 3), <b>tên nhà cung cấp</b></Hang>
            <Hang x={120} y={466} w={1680} h={128} from={st(7) + 8} a={at(7, 'Phân')} c={CAM} n="3" t="Phân 3 nhóm" tw={430} size={38}>Đã khớp / Chỉ ngân hàng / Chỉ sổ sách</Hang>
            <Hang x={120} y={614} w={1680} h={128} from={st(7) + 11} a={at(7, 'Báo')} c={TIM} n="4" t="Báo cáo ngoại lệ" tw={430} size={38}>Tóm tắt, bảng, 3 việc cần làm</Hang>
            <Vien at={at(7, 'Không')} x={960} y={822} c={RED} size={40}>Không khớp → [CẦN KIỂM TRA]</Vien>
          </Scene>

          {/* 8 chạy lại */}
          <Scene from={st(8)} to={en(8)}>
            <Khoi x={120} y={90} w={1680} h={400} at={st(8) + 4} c={TEAL}><div style={{...T, fontSize: 36}}>“| 4 | Cơ khí Hùng | 4.500.000 | Sổ ghi 16/10, bank ghi 21/10, <To a={at(8, 'lệch')} c={TEAL}>lệch 5 ngày (quá 3)</To>. [CẦN KIỂM TRA]<D mt={20}>| 1 | 25/10 CK Kim Thanh tư vấn | 6.800.000 | <To a={at(8, 'gắn')} c={RED}><b>Cờ: nhà cung cấp lạ.</b></To> Không có trong sổ và hóa đơn. (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 540, display: 'flex', gap: 30}}>{(['da-khop.csv', 'chi-ngan-hang.csv', 'chi-so-sach.csv'] as const).map((t, i) => <div key={t} style={{width: 540, height: 200, borderRadius: 30, background: '#fff', borderTop: `14px solid ${TEAL}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 34, boxSizing: 'border-box', opacity: V(f, at(8, 'ba') + i * 5)}}><div style={{fontSize: 70, lineHeight: 1.1}}>📄</div><H1 size={42} c={TEAL}>{t}</H1></div>)}</div>
            <div style={{position: 'absolute', right: 130, top: 360, textAlign: 'center', opacity: V(f, at(8, 'cùng'))}}><H1 size={70} c={TEAL}>2/2 lần</H1></div>
          </Scene>

          {/* 9 cùng tiền */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 140, display: 'flex', gap: 60}}>{([['Nhanh Lan', 'Vận chuyển', BLU], ['Hồng Phúc', 'In ấn', TIM]] as const).map(([t, s, c]) => <div key={t} style={{width: 810, height: 330, borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 46, boxSizing: 'border-box', opacity: V(f, at(9, 'hai'))}}><H1 size={52} c={c}>{t}</H1><H1 size={90}>2.750.000</H1><Nho size={38} c={U.ink}>{s}</Nho></div>)}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 540, display: 'flex', justifyContent: 'center'}}><Dau a={at(9, 'bốn')} c={TEAL} size={52}>4/4 lần: dò theo tên, không ghép nhầm</Dau></div>
            <Vien at={at(9, 'Có')} x={960} y={730} c="#0e1628" size={48}>Có những chỗ nó giỏi sẵn</Vien>
          </Scene>

          {/* 10 lệch tổng */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={58}>Lần 2: hai con số <span style={{color: RED, opacity: V(f, at(10, 'Dòng'))}}>không giống nhau</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 270, display: 'flex', gap: 60}}>{([['📄 File da-khop.csv cộng ra', '87.495.000', TEAL, at(10, 'tám')], ['💬 Dòng tóm tắt ghi', '87.275.000', RED, at(10, 'tám', 1)]] as const).map(([t, n, c, a]) => <div key={t} style={{width: 810, height: 370, borderRadius: 36, background: '#fff', borderTop: `16px solid ${c}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 70, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={46}>{t}</H1><H1 size={120} c={c}>{n}</H1></div>)}</div>
          </Scene>

          {/* 11 bản nháp */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', opacity: V(f, at(11, 'sai'))}}><H1 size={140} c={RED}>−220.000</H1><H1 size={46}>File đúng, câu tóm tắt sai</H1></div>
            <div style={{position: 'absolute', left: 120, top: 460, display: 'flex', alignItems: 'center', gap: 28}}>{([['📂', 'Mở file', BLU, at(11, 'mở')], ['🧮', 'Cộng lại một con số', CAM, at(11, 'cộng')], ['📤', 'Rồi mới gửi', TEAL, at(11, 'rồi')]] as const).map(([e, t, c, a], i) => <React.Fragment key={t}>{i > 0 && <H1 size={60} c="#9aa5b1" style={{opacity: V(f, a)}}>→</H1>}<div style={{width: 480, height: 290, borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 100, lineHeight: 1.15}}>{e}</div><H1 size={42} c={c}>{t}</H1></div></React.Fragment>)}</div>
          </Scene>

          {/* 12 đặt lịch */}
          <Scene from={st(12)} to={en(12)}>
            <Cua url="claude.ai" win={[[st(12), 0.98, 0, 0, 0, 0], [st(12) + 16, 1, 0, 0, 0, 0]]} cam={[[st(12), 1, 720, 405], [at(12, 'Chọn') - 4, 1, 720, 405], [at(12, 'Chọn') + 12, 1.35, 720, 560]]} cur={[[st(12) + 4, 600, 600], [at(12, 'Scheduled') + 2, 80, 201], [at(12, 'New') + 4, 1280, 102], [at(12, 'Set') + 4, 858, 338], [at(12, 'Monthly') + 4, 655, 574], [at(12, 'Project') + 4, 520, 642], [at(12, 'Create') + 4, 982, 760]]} clicks={[at(12, 'Scheduled') + 6, at(12, 'New') + 8, at(12, 'Set') + 8, at(12, 'Monthly') + 8, at(12, 'Create') + 8]} spots={[]}>{f < at(12, 'Set') + 14 ? <Anh src="bai36/01.jpg" /> : <Anh src="bai36/02.jpg" />}</Cua>
            <div style={{position: 'absolute', left: 1240, top: 640, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start'}}><Dau a={at(12, 'Monthly')} c={CAM} size={38}>Monthly, ngày 1</Dau><Dau a={at(12, 'chạy')} c={TEAL} size={38}>Chạy ngay một lần</Dau></div>
          </Scene>

          {/* 13 phỏng vấn */}
          <Scene from={st(13)} to={en(13)}>
            <Khoi x={120} y={110} w={1680} h={330} at={st(13) + 6} c={TIM}><div style={{paddingTop: 6}}><Hoi size={40}>Tôi không rành viết prompt. <To a={at(13, 'năm')} c={BLU}>Hỏi tôi tối đa 5 câu ngắn</To>, chờ tôi trả lời, rồi <To a={at(13, 'soạn')} c={TEAL}>soạn cả 3 phần</To>: Project Instructions, SKILL.md, lời giao việc cho lịch.</Hoi></div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 510, width: 1680, height: 240, borderRadius: 34, background: RED + '12', border: `5px solid ${RED}`, display: 'flex', alignItems: 'center', gap: 50, padding: '0 60px', boxSizing: 'border-box', opacity: V(f, at(13, 'dữ'))}}><div style={{fontSize: 110}}>🔐</div><div><H1 size={52} c={RED}>Dữ liệu tài chính thật</H1><H1 size={44}>Chỉ trên tài khoản công ty, khi được phép</H1></div></div>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Chọn một việc', 'Lặp mỗi tháng', at(14, 'Một')], ['Viết Skill', 'Ngưỡng bằng số', at(14, 'Hai')], ['Chạy thử hai lần', 'Cộng lại một con số', at(14, 'Ba')]]} hen={at(14, 'Hẹn')} tiep="Bài 15: Claude Design" chu={at(14, 'Design')} ghi={<>Kết quả chạy thật bằng Claude Code, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)): mỗi cách hai lần, nội dung Skill dán vào yêu cầu.<br />Ba file đối soát là dữ liệu giả. Ảnh claude.ai chụp tay tháng 11/2026.</>} />
          </Scene>

          <Buoc at={st(5) + 4} out={en(5) - 6} n="1" text="Project" />
          <Buoc at={st(6) + 4} out={en(7) - 6} n="2" text="Skill" />
          <Buoc at={st(11) + 4} out={en(11) - 6} n="3" text="Kiểm" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
