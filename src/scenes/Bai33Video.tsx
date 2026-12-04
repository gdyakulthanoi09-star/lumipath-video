// Nâng cao bài 11 "Claude Desktop và các nơi dùng Claude": 20 hóa đơn, Chat/Cowork/Code, bản đồ nơi dùng, Manual/Auto. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, S, V} from './Khung';
import {Anh, Bang, BLU, CAM, Dau, Hang, Ket, RED, TEAL, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo33.json';
import tlJ from '../timeline33.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['20 hóa đơn', 1, 3], ['Chat, Cowork, Code', 4, 5], ['Dùng ở đâu', 6, 7], ['Desktop', 8, 10], ['Manual, Auto', 11, 12], ['Thư mục', 13, 13], ['Tự làm', 14, 14]] as const;

const O: React.FC<{e: string; t: string; s?: string; c: string; a: number; w: number; h?: number}> = ({e, t, s, c, a, w, h = 330}) => { const f = useCurrentFrame(); return <div style={{width: w, height: h, boxSizing: 'border-box', borderRadius: 34, background: '#fff', borderTop: `14px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', padding: '50px 24px 0', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 110, lineHeight: 1.1}}>{e}</div><H1 size={50} c={c}>{t}</H1>{s && <Nho size={36} c={U.ink}>{s}</Nho>}</div>; };

export type VideoProps = {mcDebug?: boolean};
export const Bai33Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 chép dán */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={11} khoa="Kỹ năng dùng Claude: nâng cao" t="Claude Desktop và các nơi dùng Claude" />
            <div style={{position: 'absolute', left: 120, top: 220, width: 860, display: 'flex', flexWrap: 'wrap', gap: 20}}>{Array.from({length: 20}, (_, i) => { const x = V(f, at(1, 'chép') + i * 5); return <div key={i} style={{width: 152, height: 120, borderRadius: 18, background: x > 0.5 ? TEAL + '22' : '#fff', border: `4px solid ${x > 0.5 ? TEAL : '#d5dbe4'}`, textAlign: 'center', opacity: V(f, 6 + i), boxSizing: 'border-box', paddingTop: 10}}><div style={{fontSize: 52, lineHeight: 1.15}}>🧾</div><Nho size={22}>hd-{String(i + 1).padStart(2, '0')}</Nho></div>; })}</div>
            <div style={{position: 'absolute', left: 1060, top: 220, width: 740, textAlign: 'center', opacity: V(f, at(1, 'Chị'))}}><div style={{fontSize: 180, lineHeight: 1.1}}>🧮</div><H1 size={54} c={CAM}>Chép, dán, chép, dán…</H1></div>
            <Vien at={at(1, 'giao')} x={1430} y={620} c="#0e1628" size={42}>“Giao cho Cowork đi!”</Vien>
            <Vien at={at(1, 'Thử')} x={960} y={820} c={U.teal} size={42}>Thử xem có thật không</Vien>
          </Scene>

          {/* 2 kết quả thật */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 72, width: 1680}}><Hoi size={36}>(20 hóa đơn dán vào trò chuyện) Tổng là bao nhiêu? (…)</Hoi></div>
            <div style={{position: 'absolute', left: 120, top: 180}}><Bang w={[620, 620, 440]} size={46} h={116} from={st(2) + 6} rows={[['Cách làm', 'Tổng', 'Đúng?'], ['Dán, lần 1', '77.601.000đ', '✓'], ['Dán, lần 2', '77.601.000đ', '✓'], ['Dán, lần 3', '77.601.000đ', '✓'], ['Đọc thẳng 20 file', '77.601.000đ', '✓']]} noi={[[1, 1, at(2, 'bảy'), TEAL], [2, 1, at(2, 'bảy') + 8, TEAL], [3, 1, at(2, 'bảy') + 16, TEAL], [4, 1, at(2, 'thẳng'), BLU]]} /></div>
            <Vien at={at(2, 'Đúng')} x={960} y={832} c={U.teal} size={42}>Đúng từng đồng</Vien>
          </Scene>

          {/* 3 hơn ở đâu */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={58}>Cowork hơn ở đâu? <span style={{color: RED, opacity: V(f, at(3, 'Không'))}}>Không phải cộng giỏi hơn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 250, display: 'flex', gap: 28}}><O w={541} h={400} e="📋" t="Khỏi dán" s="Đọc thẳng thư mục" c={TEAL} a={at(3, 'khỏi')} /><O w={541} h={400} e="🖼️" t="PDF, ảnh chụp" s="Hàng chục cái một lúc" c={CAM} a={at(3, 'PDF')} /><O w={541} h={400} e="📄" t="Trả về file mới" s="Không chỉ câu chữ" c={TIM} a={at(3, 'trả')} /></div>
          </Scene>

          {/* 4 ba ô */}
          <Scene from={st(4)} to={en(4)}>
            <TheTo x={120} y={150} w={540} h={500} from={st(4) + 4} a={at(4, 'Hỏi')} c={BLU} e="💬" t="Chat" s="Hỏi một câu, sửa một đoạn" size={64} es={150} />
            <TheTo x={690} y={150} w={540} h={500} from={st(4) + 8} a={at(4, 'việc')} c={TEAL} e="🗂️" t="Cowork" s="Một việc trọn vẹn, nhiều file" size={64} es={150} />
            <TheTo x={1260} y={150} w={540} h={500} from={st(4) + 12} a={at(4, 'Sửa', 1)} c={TIM} e="💻" t="Code" s="Sửa website, viết công cụ" size={64} es={150} />
            <Vien at={at(4, 'trả')} x={960} y={760} c="#0e1628" size={46}>Cowork và Code: gói trả phí</Vien>
          </Scene>

          {/* 5 ô nhập */}
          <Scene from={st(5)} to={en(5)}>
            <Cua url="claude.ai" win={[[st(5), 0.98, 0, 0, 0, 0], [st(5) + 30, 1, 0, 0, 0, 0]]} cam={[[st(5), 1, 720, 405], [at(5, 'chung') - 6, 1, 720, 405], [at(5, 'chung') + 12, 1.5, 864, 460], [at(5, 'Code') - 6, 1.5, 864, 460], [at(5, 'Code') + 10, 1.7, 424, 240]]} cur={[[st(5) + 4, 300, 650], [at(5, 'ô') + 4, 760, 460], [at(5, 'Code') + 8, 262, 24]]} clicks={[at(5, 'ô') + 8]} spots={[]}><Anh src="bai33/02.jpg" h={1490} /></Cua>
            <div style={{position: 'absolute', left: 1120, top: 190, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start'}}><Dau a={at(5, 'Hỏi')} c={BLU} size={38}>Hỏi ngắn → trả lời</Dau><Dau a={at(5, 'Mô')} c={TEAL} size={38}>Cả một việc → lên kế hoạch</Dau><Dau a={at(5, 'Code')} c={TIM} size={38}>&lt;/&gt; Code: biểu tượng riêng</Dau></div>
          </Scene>

          {/* 6 bản đồ */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', opacity: V(f, at(6, 'gần'))}}><H1 size={62}>Nơi <span style={{color: TEAL}}>gần dữ liệu nhất</span></H1></div>
            <Hang x={120} y={250} w={1680} h={160} from={st(6) + 6} a={at(6, 'trang')} c={BLU} n="1" t="🌐 Đang ở trang web" tw={720} size={44}>Claude in Chrome</Hang>
            <Hang x={120} y={436} w={1680} h={160} from={st(6) + 10} a={at(6, 'Đang', 1)} c={CAM} n="2" t="📗 Trong file Office" tw={720} size={44}>Tiện ích Office</Hang>
            <Hang x={120} y={622} w={1680} h={160} from={st(6) + 14} a={at(6, 'Cả')} c={TIM} n="3" t="💬 Cả nhóm trong Slack" tw={720} size={44}>Claude Tag</Hang>
          </Scene>

          {/* 7 bản đồ tiếp */}
          <Scene from={st(7)} to={en(7)}>
            <Hang x={120} y={190} w={1680} h={170} from={st(7) + 4} a={at(7, 'Nhiều')} c={TEAL} n="4" t="🗂️ Nhiều file, nhiều bước, theo lịch" tw={920} size={44}>Cowork</Hang>
            <Hang x={120} y={390} w={1680} h={170} from={st(7) + 8} a={at(7, 'Viết')} c={TIM} n="5" t="💻 Viết mã" tw={920} size={44}>Claude Code</Hang>
            <Hang x={120} y={590} w={1680} h={170} from={st(7) + 12} a={at(7, 'Còn')} c={BLU} n="6" t="💬 Còn lại" tw={920} size={44}>Trò chuyện thường</Hang>
          </Scene>

          {/* 8 Desktop */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center'}}><H1 size={60}>🖥️ Claude Desktop <span style={{color: TEAL, opacity: V(f, at(8, 'mở'))}}>đang mở</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 280, display: 'flex', gap: 60}}><O w={810} h={380} e="📂" t="Đọc, ghi file trên máy" c={TEAL} a={at(8, 'đọc')} /><O w={810} h={380} e="🖱️" t="Dùng máy tính thay bạn" c={CAM} a={at(8, 'dùng')} /></div>
          </Scene>

          {/* 9 gập máy */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={58}>Gập máy thì Cowork dừng? <span style={{color: RED, opacity: V(f, at(9, 'Không'))}}>Không</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 250, display: 'flex', gap: 60}}><O w={810} h={420} e="☁️" t="Việc chạy trên máy chủ" s="Của Anthropic: vẫn chạy" c={TEAL} a={at(9, 'máy', 1)} /><O w={810} h={420} e="💻" t="Phần cần file trên máy" s="Cần Desktop mở" c={CAM} a={at(9, 'Chỉ')} /></div>
          </Scene>

          {/* 10 Devices */}
          <Scene from={st(10)} to={en(10)}>
            <Cua url="claude.ai" win={[[st(10), 0.98, 0, 0, 0, 0], [st(10) + 20, 1, 0, 0, 0, 0]]} cam={[[st(10), 1, 720, 405], [at(10, 'cộng') - 4, 1, 720, 405], [at(10, 'cộng') + 12, 1.55, 800, 560]]} cur={[[st(10) + 4, 900, 250], [at(10, 'cộng') + 4, 558, 497], [at(10, 'Devices') + 6, 620, 684], [at(10, 'chọn') + 6, 900, 528]]} clicks={[at(10, 'cộng') + 8, at(10, 'Devices') + 10]} spots={[]}><Anh src="bai33/03.jpg" /></Cua>
          </Scene>

          {/* 11 Manual Auto */}
          <Scene from={st(11)} to={en(11)}>
            <Cua url="claude.ai" win={[[st(11), 0.98, 0, 0, 0, 0], [st(11) + 20, 1, 0, 0, 0, 0]]} cam={[[st(11), 1, 720, 405], [at(11, 'Manual') - 10, 1, 720, 405], [at(11, 'Manual') + 4, 1.9, 1000, 600]]} cur={[[st(11) + 4, 700, 250], [at(11, 'Manual') + 2, 1120, 606], [at(11, 'Auto') + 4, 1120, 668]]} clicks={[]} spots={[]}><Anh src="bai33/02.jpg" h={1490} /></Cua>
            <div style={{position: 'absolute', left: 270, top: 620, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start'}}><Dau a={at(11, 'hỏi')} c={TEAL} size={42}>Manual: hỏi trước</Dau><Dau a={at(11, 'làm')} c={CAM} size={42}>Auto: làm liền mạch</Dau></div>
          </Scene>

          {/* 12 hai nấc */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 150, display: 'flex', alignItems: 'center', gap: 40}}><O w={660} h={380} e="🐢" t="Lần đầu: Manual" s="Mỗi loại việc" c={TEAL} a={at(12, 'Manual')} /><div style={{width: 280, textAlign: 'center', opacity: V(f, at(12, 'Đúng'))}}><H1 size={90} c="#9aa5b1">→</H1><H1 size={36}>Đúng 2–3 lần</H1></div><O w={660} h={380} e="🐇" t="Auto" s="Cho loại việc đó" c={CAM} a={at(12, 'Auto')} /></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 610, display: 'flex', justifyContent: 'center', gap: 40}}><Dau a={at(12, 'gửi')} c={RED} size={46}>📤 Gửi ra ngoài</Dau><Dau a={at(12, 'sửa')} c={RED} size={46}>📝 Sửa file quan trọng</Dau></div>
            <Vien at={at(12, 'luôn')} x={960} y={790} c="#0e1628" size={46}>Luôn Manual</Vien>
          </Scene>

          {/* 13 thư mục */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 120, top: 160, width: 900, height: 560, borderRadius: 34, background: '#fff', borderTop: `14px solid ${TEAL}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', padding: '60px 64px', boxSizing: 'border-box', opacity: V(f, at(13, 'thư'))}}><H1 size={62} c={TEAL}>📁 Viec-Claude</H1><H1 size={56} style={{marginTop: 50, marginLeft: 70, opacity: V(f, at(13, 'đầu'))}}>└ 📥 Đầu vào</H1><H1 size={56} style={{marginTop: 40, marginLeft: 70, opacity: V(f, at(13, 'đầu', 1))}}>└ 📤 Đầu ra</H1></div>
            <div style={{position: 'absolute', left: 1080, top: 160, width: 720, display: 'flex', flexDirection: 'column', gap: 40}}>{([['Cả Desktop', at(13, 'Desktop')], ['Cả Documents', at(13, 'Documents')]] as const).map(([t, a]) => <div key={t} style={{height: 260, borderRadius: 34, background: '#fff', border: `6px solid ${RED}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><H1 size={58} c={RED}>✗ {t}</H1></div>)}</div>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Xếp ba việc tuần này', 'Chat, Cowork hay Code', at(14, 'Một')], ['Tạo thư mục riêng', 'Đầu vào, đầu ra', at(14, 'Hai')], ['Để Manual', 'Cho việc đầu tiên', at(14, 'Ba')]]} hen={at(14, 'Hẹn')} tiep="Bài 12: giao Cowork một việc thật" chu={at(14, 'thật')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026: 20 hóa đơn giả dạng chữ, 3 lần dán vào trò chuyện, 1 lần đọc file bằng Claude Code.<br />Ảnh claude.ai chụp tay tháng 11/2026, đã che thông tin riêng.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(4) - 6} n="1" text="Chọn chế độ" />
          <Buoc at={st(6) + 4} out={en(7) - 6} n="2" text="Chọn nơi dùng" />
          <Buoc at={st(8) + 4} out={en(9) - 6} n="3" text="Desktop" />
          <Buoc at={st(12) + 4} out={en(12) - 6} n="4" text="Manual, Auto" />
          <Buoc at={st(13) + 4} out={en(13) - 6} n="5" text="Thư mục" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
