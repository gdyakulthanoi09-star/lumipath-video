// Video "Hiểu và dùng" cho Nâng cao 3: Skills là gì, khác Project, description, tạo, kiểm, thử, an toàn. Ảnh: 01-trang-skills (bài 3), 02-tao-skill (bài 20).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, V} from './Khung';
import {Anh, Bang, BLU, CAM, Dau, Hang, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import voJ from '../vo132.json';
import tlJ from '../timeline132.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 2], ['Description', 3, 4], ['Tạo', 5, 7], ['Kiểm description', 8, 9], ['Thử, sửa', 10, 12], ['An toàn', 13, 14], ['Tự làm', 15, 15]] as const;
const win = (s: number) => [[s, 0.98, 0, 0, 0, 0], [s + 20, 1, 0, 0, 0, 0]] as [number, number, number, number, number, number][];
const MONO: React.CSSProperties = {fontFamily: 'Consolas, monospace', fontSize: 30, lineHeight: 1.5, color: '#1f2937', whiteSpace: 'pre-wrap'};

export type VideoProps = {mcDebug?: boolean};
export const Bai132Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 là gì */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, 4)}}><Nho size={28}>Bài 3 · Hiểu và dùng · Nâng cao</Nho><H1 size={48}>Skills là gì, dùng thế nào</H1></div>
            <div style={{position: 'absolute', left: 120, top: 240, display: 'flex', alignItems: 'center', gap: 30}}>{([['📊', 'Tuần này', 'Đúng chuẩn', TEAL, at(1, 'chuẩn')], ['📉', 'Tuần sau', 'Lại làm kiểu của nó', RED, at(1, 'kiểu')]] as const).map(([e, t, s, c, a], i) => <React.Fragment key={t}>{i > 0 && <H1 size={70} c="#9aa5b1" style={{opacity: V(f, a)}}>→</H1>}<div style={{width: 420, height: 320, borderRadius: 32, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 100, lineHeight: 1.15}}>{e}</div><H1 size={42} c={c}>{t}</H1><Nho size={30} c={U.ink}>{s}</Nho></div></React.Fragment>)}</div>
            <div style={{position: 'absolute', left: 1180, top: 240, width: 620, height: 320, borderRadius: 32, background: '#fff', borderTop: `14px solid ${BLU}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, at(1, 'Skill')), transform: `scale(${S(f, at(1, 'Skill'))})`}}><div style={{fontSize: 100, lineHeight: 1.15}}>📘</div><H1 size={44} c={BLU}>Skill</H1><Nho size={30} c={U.ink}>Bản quy trình chuẩn</Nho></div>
            <Vien at={at(1, 'quy')} x={1490} y={650} c={BLU} size={36}>Nhân viên mới đọc xong là làm đúng</Vien>
          </Scene>

          {/* 2 khác project */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={54}>Project hay Skill?</H1></div>
            <div style={{position: 'absolute', left: 120, top: 230, opacity: V(f, at(2, 'Project', 1))}}><Bang w={[360, 660, 660]} size={36} h={96} from={at(2, 'Project', 1)} rows={[['', 'Project', 'Skill'], ['Giữ gì', 'Tài liệu của một việc', 'Các bước, quy tắc, mẫu đầu ra'], ['Trả lời', 'Cần biết những gì?', 'Làm thế nào cho đúng?'], ['Dùng ở đâu', 'Trong Project đó', 'Mọi nơi, khi khớp mô tả']]} noi={[[2, 1, at(2, 'những'), CAM], [2, 2, at(2, 'thế', 1), TEAL], [3, 2, at(2, 'mọi'), BLU]]} /></div>
          </Scene>

          {/* 3 chỉ đọc mô tả ngắn */}
          <Scene from={st(3)} to={en(3)}>
            <Vien at={at(3, 'mọi')} x={960} y={140} c={TEAL} size={40}>Mọi gói · bật Create and edit files</Vien>
            <div style={{position: 'absolute', left: 120, top: 260, width: 1680, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40}}>
              <div style={{display: 'flex', flexDirection: 'column', gap: 14, opacity: V(f, at(3, 'tốn'))}}>{['📘 bao-cao-tuan', '📘 tra-loi-khieu-nai', '📘 soan-de-xuat', '📘 …'].map((t) => <div key={t} style={{width: 520, padding: '14px 24px', borderRadius: 18, background: '#fff', boxShadow: '0 10px 30px rgba(20,40,80,0.12)'}}><H1 size={32}>{t}</H1></div>)}</div>
              <H1 size={70} c="#9aa5b1" style={{opacity: V(f, at(3, 'mô'))}}>→</H1>
              <div style={{width: 520, height: 300, borderRadius: 32, background: '#fff', borderTop: `14px solid ${CAM}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, at(3, 'mô'))}}><div style={{fontSize: 80}}>👀</div><H1 size={40} c={CAM}>Chỉ đọc mô tả ngắn</H1></div>
              <H1 size={70} c="#9aa5b1" style={{opacity: V(f, at(3, 'nạp'))}}>→</H1>
              <div style={{width: 400, height: 300, borderRadius: 32, background: '#fff', borderTop: `14px solid ${TEAL}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, at(3, 'nạp'))}}><div style={{fontSize: 80}}>📥</div><H1 size={40} c={TEAL}>Khớp mới nạp</H1></div>
            </div>
          </Scene>

          {/* 4 description */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={54}>Phần quan trọng nhất: <span style={{color: CAM}}>description</span></H1></div>
            <Khoi x={220} y={240} w={1480} h={420} at={at(4, 'description')} c={CAM}><div style={MONO}>{'---\nname: bao-cao-tuan\n'}<span style={{background: CAM + '44', borderRadius: 6}}>{'description: Tạo báo cáo tuần cho nhóm marketing (…). Dùng khi người dùng nói "báo cáo tuần" hoặc gửi file KPI tuần.'}</span>{'\n---'}</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 720, width: 1680, display: 'flex', justifyContent: 'center', gap: 30}}><Dau a={at(4, 'gì')} c={BLU} size={40}>Làm gì</Dau><Dau a={at(4, 'khi')} c={TEAL} size={40}>Khi nào dùng</Dau></div>
          </Scene>

          {/* 5 trang skills */}
          <Scene from={st(5)} to={en(5)}>
            <Cua url="claude.ai" win={win(st(5))} cam={[[st(5), 1, 720, 405], [at(5, 'Add') - 6, 1, 720, 405], [at(5, 'Add') + 10, 1.6, 1100, 250]]} cur={[[st(5) + 4, 700, 500], [at(5, 'Customize') + 4, 80, 268], [at(5, 'Skills') + 4, 408, 100], [at(5, 'Add') + 4, 1296, 100], [at(5, 'Create') + 4, 1256, 196]]} clicks={[at(5, 'Customize') + 8, at(5, 'Skills') + 8, at(5, 'Add') + 8, at(5, 'Create') + 10]} spots={[]}><Anh src="bai132/01.jpg" /></Cua>
          </Scene>

          {/* 6 phỏng vấn */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bước 2. Để Claude <span style={{color: U.teal}}>phỏng vấn bạn</span></H1></div>
            <div style={{position: 'absolute', left: 220, top: 190, width: 1480, opacity: V(f, at(6, 'phỏng'))}}><Hoi size={34}>Tôi muốn tạo một Skill cho việc: [báo cáo tuần]. Phỏng vấn tôi từng câu một (tối đa 5 câu) để hiểu quy trình, rồi soạn Skill hoàn chỉnh: SKILL.md có name, description nêu rõ khi nào dùng, và hướng dẫn từng bước.</Hoi></div>
            <div style={{position: 'absolute', left: 120, top: 470, width: 1680, display: 'flex', justifyContent: 'center', gap: 20}}>{([['🎯 Mục tiêu', at(6, 'mục'), BLU], ['📄 Đầu ra chuẩn', at(6, 'đầu'), TEAL], ['🪜 Các bước', at(6, 'bước', 1), TIM], ['🚫 Điều cấm', at(6, 'cấm'), RED]] as const).map(([t, a, c]) => <Dau key={t} a={a} c={c} size={40}>{t}</Dau>)}</div>
            <Vien at={at(6, 'Gửi')} x={960} y={700} c="#0e1628" size={42}>📎 Gửi kèm vài bản làm tốt trước đây</Vien>
          </Scene>

          {/* 7 save skill */}
          <Scene from={st(7)} to={en(7)}>
            <Cua url="claude.ai" win={win(st(7))} cam={[[st(7), 1, 720, 405]]} cur={[[st(7) + 4, 900, 150], [at(7, 'đóng') + 4, 800, 150], [at(7, 'Content') + 4, 136, 546], [at(7, 'Save') + 4, 1300, 652]]} clicks={[at(7, 'Save') + 8]} spots={[]}><Anh src="bai132/02.jpg" h={1387} /></Cua>
          </Scene>

          {/* 8 0/4 */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bước 3. Kiểm description: <span style={{color: RED}}>Lumipath thử thật</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 200, display: 'flex', gap: 24}}>{([['skill-a', 'Hỗ trợ báo cáo.', RED], ['skill-b', 'Hỗ trợ báo cáo.', RED], ['skill-c', '…', '#9aa5b1']] as const).map(([n, d, c], i) => <div key={n} style={{width: 540, padding: '24px 30px', borderRadius: 24, background: '#fff', borderTop: `12px solid ${c}`, boxShadow: '0 18px 44px rgba(20,40,80,0.14)', opacity: V(f, at(8, 'hai') + i * 4)}}><H1 size={34}>📘 {n}</H1><div style={{...MONO, fontSize: 28}}>description: {d}</div></div>)}</div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', opacity: V(f, at(8, 'không')), transform: `scale(${S(f, at(8, 'không'))})`}}><H1 size={150} c={RED}>0/4</H1><Nho size={36} c={U.ink}>lần gọi đúng Skill</Nho></div>
          </Scene>

          {/* 9 công thức */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Công thức <span style={{color: U.teal}}>description</span></H1></div>
            <Hang x={120} y={190} w={1240} h={150} from={st(9) + 4} a={at(9, 'làm')} c={BLU} n="1" t="Làm gì, cho ai" tw={520} size={34}>Báo cáo tuần, nhóm marketing</Hang>
            <Hang x={120} y={360} w={1240} h={150} from={st(9) + 8} a={at(9, 'khi')} c={TIM} n="2" t="Dùng khi" tw={520} size={34}>3 cụm từ người ta hay nói</Hang>
            <Hang x={120} y={530} w={1240} h={150} from={st(9) + 12} a={at(9, 'đầu')} c={CAM} n="3" t="Đầu vào trông ra sao" tw={520} size={34}>File KPI tuần</Hang>
            <div style={{position: 'absolute', left: 1400, top: 250, width: 400, textAlign: 'center', opacity: V(f, at(9, 'Bốn')), transform: `scale(${S(f, at(9, 'Bốn'))})`}}><H1 size={150} c={TEAL}>4/4</H1><Nho size={34} c={U.ink}>lần gọi đúng</Nho></div>
          </Scene>

          {/* 10 ba câu nên gọi */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bước 4. Thử: <span style={{color: U.teal}}>3 câu nên gọi</span></H1></div>
            {['Làm giúp tôi báo cáo tuần này', 'Tổng kết tuần cho nhóm marketing', 'Đây là file KPI tuần, viết báo cáo'].map((t, i) => <div key={t} style={{position: 'absolute', left: 220, top: 200 + i * 140, width: 1100, opacity: V(f, at(10, 'ba') + i * 8)}}><Hoi size={36}>{t}</Hoi></div>)}
            <div style={{position: 'absolute', left: 1400, top: 260, display: 'flex', flexDirection: 'column', gap: 16}}><Dau a={at(10, 'không')} c={CAM} size={34}>Không nhắc tên Skill</Dau><Dau a={at(10, 'Cả')} c={TEAL} size={34}>✓ Cả 3 lần tự dùng</Dau></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', opacity: V(f, at(10, 'ba'))}}><Nho size={24} c="#6b7684">Câu hỏi minh họa</Nho></div>
          </Scene>

          {/* 11 hai câu không gọi */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Và <span style={{color: RED}}>2 câu không được gọi</span></H1></div>
            {['Viết tin xin nghỉ phép thứ Sáu', 'Ngày nào bán cao nhất?'].map((t, i) => <div key={t} style={{position: 'absolute', left: 220, top: 220 + i * 150, width: 1100, opacity: V(f, at(11, 'khác') + i * 8)}}><Hoi size={38}>{t}</Hoi></div>)}
            <Vien at={at(11, 'không')} x={960} y={620} c={RED} size={44}>✗ Không gọi Skill báo cáo tuần</Vien>
          </Scene>

          {/* 12 thêm một dòng */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={50}>Sai cùng một kiểu? <span style={{color: CAM}}>Sửa trong SKILL.md</span></H1></div>
            <Khoi x={220} y={240} w={1480} h={340} at={at(12, 'Thêm')} c={TEAL}><div style={MONO}>{'## Quy tắc: không đoán nguyên nhân; thiếu số liệu ghi [CẦN BỔ SUNG].\n'}<span style={{background: TEAL + '44', borderRadius: 6, opacity: V(f, at(12, 'Thêm') + 10)}}>{'+ Số tiền luôn ghi kiểu 1.250.000đ'}</span></div></Khoi>
            <Vien at={at(12, 'chạy')} x={960} y={680} c="#0e1628" size={42}>🔁 Chạy lại 3 câu thử</Vien>
          </Scene>

          {/* 13 an toàn */}
          <Scene from={st(13)} to={en(13)}>
            <TheTo x={120} y={170} w={540} h={460} from={st(13) + 6} a={at(13, 'mã')} c={RED} e="⚙️" t="Có thể chứa mã" s="Chạy được trên máy" size={44} es={150} />
            <TheTo x={690} y={170} w={540} h={460} from={st(13) + 10} a={at(13, 'nguồn')} c={CAM} e="🤝" t="Chỉ từ nguồn tin" s="Kể cả đồng nghiệp gửi" size={44} es={150} />
            <TheTo x={1260} y={170} w={540} h={460} from={st(13) + 14} a={at(13, 'Mở')} c={TEAL} e="🔍" t="Đọc trước khi bật" s="Mã, liên kết ra ngoài" size={44} es={150} />
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Hai hiểu lầm</H1></div>
            <Hang x={120} y={200} w={1680} h={160} from={st(14) + 4} a={at(14, 'mười')} c={RED} n="✗" t="15 Skill cho 15 biến thể" tw={640} size={36}>→ Một Skill cho quy trình chính</Hang>
            <Hang x={120} y={380} w={1680} h={160} from={st(14) + 8} a={at(14, 'kho')} c={RED} n="✗" t="Skill chứa 50 file PDF" tw={640} size={36}>→ Kho tài liệu là việc của Project</Hang>
          </Scene>

          {/* 15 */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Tạo Skill bằng phỏng vấn', 'Create with Claude', at(15, 'Một')], ['Viết description', 'Theo công thức', at(15, 'Hai')], ['Thử 3 nên gọi, 2 không', 'Đúng cả năm', at(15, 'Ba')]]} hen={at(15, 'Đúng')} tiep="Bài 4: Artifacts" chu={at(15, 'Skill', 1)} ghi={<>Ảnh claude.ai chụp tay tháng 11/2026 (bài Nâng cao 3 và 20). Thử gọi Skill: Claude Code, Sonnet 5.5, 25/11/2026, như ghi trong bài.<br />Câu hỏi ở cảnh 10, 11 là ví dụ minh họa.</>} />
          </Scene>

          <Buoc at={st(5) + 4} out={en(7) - 6} n="1" text="Tạo" />
          <Buoc at={st(8) + 4} out={en(9) - 6} n="3" text="Description" />
          <Buoc at={st(10) + 4} out={en(12) - 6} n="4" text="Thử" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
