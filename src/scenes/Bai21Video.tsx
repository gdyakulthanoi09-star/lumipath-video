// Video bài 21 "Bảng thuật ngữ": công thức ba phần, ba chữ rủi ro, ba cặp dễ lẫn. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FONT} from '../lib/tokens';
import {cl} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, So, To, V} from './Khung';
import {Bang, BLU, CAM, D, Dau, Gach, Ket, RED, TEAL, The, TheTo, TIM, TieuDe, YEL} from './Kho';
import voJ from '../vo21.json';
import tlJ from '../timeline21.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Biết mà chưa hiểu', 1, 1], ['Ví dụ nghề tôi', 2, 3], ['Công thức', 4, 4], ['Chia cấp', 5, 5], ['Ba chữ rủi ro', 6, 7], ['Dễ lẫn', 8, 8], ['Trợ giảng', 9, 9], ['Tự làm', 10, 10]] as const;
const DON = ['A: ít đường, thêm đá', 'B: cà phê sữa', 'C: trà đào', 'D: bạc xỉu nóng', 'E: hai đen đá', 'F: cacao', 'G: matcha'];

export type VideoProps = {mcDebug?: boolean};
export const Bai21Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const cuon = interpolate(f, [at(1, 'hơn'), at(1, 'Đọc')], [0, -170], cl);
  const n = Math.max(0, Math.floor((f - at(2, 'nhân')) / 8));
  const xoa = f >= at(2, 'xóa');
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={21} t="Bảng thuật ngữ" />
            <Khoi x={120} y={210} w={1080} h={630} at={10} c={BLU} dx={-30}><Hoi size={36}>Context window là gì?</Hoi><div style={{marginTop: 18, height: 460, overflow: 'hidden'}}><div style={{transform: `translateY(${cuon}px)`, fontFamily: SERIF, fontSize: 32, lineHeight: 1.45, color: U.ink}}><b>Context window</b> (cửa sổ ngữ cảnh) là lượng văn bản tối đa mà một mô hình AI ngôn ngữ có thể “nhìn thấy” và xử lý cùng lúc (…)<D mt={12}><b>Nó bao gồm những gì?</b></D>• Chỉ dẫn hệ thống (system prompt)<br />• Toàn bộ lịch sử hội thoại (…)<D mt={12}><b>Đơn vị đo: token</b></D>Context window được tính bằng token, không phải số từ hay ký tự. (…)<D mt={12}><b>Điều gì xảy ra khi vượt quá giới hạn?</b></D>• Phần nội dung cũ có thể bị cắt bớt hoặc tóm tắt. (…)<D mt={12}><b>Lưu ý thực tế</b></D>• Context window không phải là kiến thức nền của mô hình. (…)</div></div></Khoi>
            <div style={{position: 'absolute', left: 1260, top: 250, width: 540, textAlign: 'center'}}><Dau a={at(1, 'hơn')} c={BLU} size={42}>Hơn 300 chữ</Dau><div style={{marginTop: 60, opacity: V(f, at(1, 'biết'))}}><H1 size={50} c={TEAL}>✓ Biết nghĩa</H1></div><div style={{marginTop: 30, opacity: V(f, at(1, 'Nhưng'))}}><div style={{fontSize: 120}}>🤷</div><H1 size={50} c={RED}>Mai dùng được chưa?</H1></div></div>
          </Scene>

          {/* 2 bảng trắng */}
          <Scene from={st(2)} to={en(2)}>
            <Khoi x={120} y={66} w={1680} h={182} at={st(2) + 4} c={TIM}><Hoi size={36}>Giải thích “context window” cho tôi bằng <To a={at(2, 'hai')} c={BLU}>2 câu</To> và <To a={at(2, 'ví')} c={CAM}>1 ví dụ ở quán cà phê của tôi</To>. Rồi <To a={at(2, 'hỏi', 1)} c={TEAL}>hỏi tôi 1 câu để kiểm tra tôi hiểu chưa</To>. Đừng đưa đáp án.</Hoi></Khoi>
            <div style={{position: 'absolute', left: 120, top: 262, width: 760, height: 580, boxSizing: 'border-box', borderRadius: 24, background: '#fdfdfb', border: '16px solid #8a6a43', boxShadow: '0 22px 56px rgba(20,40,80,0.22)', padding: '20px 34px', opacity: V(f, at(2, 'nhân'))}}>{DON.map((t, i) => <div key={t} style={{height: 72, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 700, color: i === 0 ? RED : '#2a3a55', opacity: i < n ? (i === 0 && xoa ? 1 - 0.9 * V(f, at(2, 'xóa'), 16) : 1) : 0}}>{t}</div>)}</div>
            <Khoi x={930} y={262} w={870} h={580} at={at(2, 'Ra')} c={TEAL} dx={30}><div style={{fontFamily: SERIF, fontSize: 36, lineHeight: 1.5, color: U.ink}}>“Hãy tưởng tượng bạn có một <To a={at(2, 'nhân')} c={CAM}>nhân viên pha chế chỉ có một tấm bảng trắng nhỏ</To> để ghi order. Sáng nay khách A dặn “ít đường, thêm đá”, rồi hàng chục khách khác lần lượt gọi món và <To a={at(2, 'kín')} c={YEL} k={0.5}>bảng đã kín chữ</To>. Khi cần viết thêm, nhân viên buộc phải <To a={at(2, 'xóa')} c={RED}>xóa dòng cũ nhất</To> (…) nhân viên không còn thấy lời dặn đó nữa.”</div></Khoi>
          </Scene>

          {/* 3 trả lời sai */}
          <Scene from={st(3)} to={en(3)}>
            <Khoi x={120} y={84} w={1680} h={180} at={st(3) + 4} c={TEAL}><div style={{fontFamily: SERIF, fontSize: 33, lineHeight: 1.45, color: U.ink}}>“<b>Câu hỏi kiểm tra:</b> (…) sau một cuộc trò chuyện rất dài, AI bắt đầu quên yêu cầu “không dùng sữa đặc” mà bạn nói từ đầu. Theo bạn, điều này liên quan thế nào đến context window (…)?”</div></Khoi>
            <div style={{position: 'absolute', right: 120, top: 286, whiteSpace: 'nowrap', opacity: V(f, at(3, 'Claude'))}}><Hoi size={36}><Gach a={at(3, 'một')} mo={0.1}>Là bộ nhớ, Claude nhớ hết mọi thứ tôi từng nói.</Gach></Hoi></div>
            <Khoi x={120} y={390} w={1680} h={380} at={at(3, 'Nó', 1)} c={CAM}><div style={{fontFamily: SERIF, fontSize: 37, lineHeight: 1.5, color: U.ink}}>“Bạn <To a={at(3, 'đúng')} c={YEL} k={0.5}>đúng một phần</To>: (…) “nhớ hết mọi thứ tôi từng nói” thì chưa chính xác.<D mt={14}>• <b><To a={at(3, 'giới')} c={RED}>Có giới hạn kích thước:</To></b> (…) Khi cuộc trò chuyện quá dài, những phần đầu có thể không còn nằm trong tầm nhìn nữa (…)</D><D mt={10}>• <b><To a={at(3, 'trong')} c={BLU}>Chỉ trong phạm vi cuộc trò chuyện:</To></b> Mở một cuộc trò chuyện mới thì context window bắt đầu trống (…)”</D></div></Khoi>
            <Vien at={at(3, 'Trả', 1)} x={960} y={836} c={U.teal} size={42}>Sai một lần, được chỉ: dễ nhớ hơn đọc trôi</Vien>
          </Scene>

          {/* 4 công thức */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Công thức <span style={{color: U.teal}}>ba phần</span></H1></div>
            <TheTo x={120} y={230} w={540} h={470} from={st(4) + 6} a={at(4, 'hai')} c={BLU} e="✌️" t="Hai câu nghĩa" s="Không dài hơn" size={50} es={140} />
            <TheTo x={690} y={230} w={540} h={470} from={st(4) + 10} a={at(4, 'ví')} c={CAM} e="☕" t="Ví dụ nghề tôi" s="Quán, shop, văn phòng…" size={50} es={140} />
            <TheTo x={1260} y={230} w={540} h={470} from={st(4) + 14} a={at(4, 'hỏi')} c={TEAL} e="🙋" t="Hỏi lại tôi" s="Đừng đưa đáp án" size={50} es={140} />
            <Vien at={at(4, 'Chữ')} x={960} y={806} c="#0e1628" size={44}>Chữ nào trong bảng cũng hỏi được kiểu này</Vien>
          </Scene>

          {/* 5 cấp */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={52}>Học tới đâu, <span style={{color: U.teal}}>tra tới đó</span></H1></div>
            {([['Cấp 1', 'Mới học: chỉ đọc phần này', 'Prompt · Token · Hallucination · Memory…', TEAL, at(5, 'một'), 1000], ['Cấp 2', 'Khóa Nâng cao', 'Project · Skill · Cowork · Research…', CAM, at(5, 'Project'), 1340], ['Cấp 3–4', 'Website, ứng dụng, Claude Code', 'GitHub · CLAUDE.md · Supabase · Vercel…', TIM, at(5, 'Website'), 1680]] as const).map(([k, t, s, c, a, w], i) => <div key={k} style={{position: 'absolute', left: 120, top: 190 + i * 216, width: w, height: 190, boxSizing: 'border-box', padding: '0 40px', borderRadius: 30, background: '#fff', borderLeft: `16px solid ${c}`, boxShadow: '0 18px 46px rgba(20,40,80,0.14)', display: 'flex', alignItems: 'center', gap: 36, opacity: 0.2 + 0.8 * V(f, a)}}><div style={{width: 250, flexShrink: 0, whiteSpace: 'nowrap'}}><H1 size={58} c={c}>{k}</H1></div><div><H1 size={42}>{t}</H1><Nho size={32} c={U.ink}>{s}</Nho></div></div>)}
          </Scene>

          {/* 6 ba chữ rủi ro */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={56}>Ba chữ phải <span style={{color: RED}}>nhận ra được</span></H1></div>
            <TheTo x={120} y={220} w={540} h={500} from={st(6) + 6} a={at(6, 'Hallucination')} c={RED} e="🌀" t="Hallucination" s={<>AI <b>bịa</b> mà nói rất tự tin</>} size={50} es={130} />
            <TheTo x={690} y={220} w={540} h={500} from={st(6) + 10} a={at(6, 'Prompt')} c={TIM} e="💉" t="Prompt injection" s={<><b>Lệnh ẩn</b> trong email, file, trang web</>} size={48} es={130} />
            <TheTo x={1260} y={220} w={540} h={500} from={st(6) + 14} a={at(6, 'Knowledge')} c={CAM} e="📆" t="Knowledge cutoff" s={<><b>Mốc dữ liệu</b>, sau đó AI không tự biết</>} size={46} es={130} />
          </Scene>

          {/* 7 dấu hiệu */}
          <Scene from={st(7)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Một dấu hiệu, <span style={{color: U.teal}}>một việc làm ngay</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, width: 1680, display: 'flex', flexDirection: 'column', gap: 26}}>{([['Hallucination', 'Số liệu, link quá cụ thể nhưng tra không ra', 'Mở nguồn gốc', RED, at(7, 'Link'), at(7, 'mở')], ['Prompt injection', '“Bỏ qua hướng dẫn trước…” nằm trong file', 'Dừng, chỉ làm theo yêu cầu của bạn', TIM, at(7, 'Trong'), at(7, 'dừng')], ['Knowledge cutoff', 'Nói “mới nhất” mà thực ra đã cũ', 'Bật tìm web', CAM, at(7, 'Nói'), at(7, 'bật')]] as const).map(([k, d, v, c, a, b]) => <div key={k} style={{height: 190, display: 'flex', gap: 24, opacity: 0.2 + 0.8 * V(f, a)}}><div style={{width: 400, borderRadius: 28, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><H1 size={40} c="#fff">{k}</H1></div><div style={{flex: 1, borderRadius: 28, background: '#fff', boxShadow: '0 14px 36px rgba(20,40,80,0.13)', display: 'flex', alignItems: 'center', padding: '0 34px'}}><div style={{fontFamily: SERIF, fontSize: 38, lineHeight: 1.4, color: U.ink}}>{d}</div></div><div style={{width: 470, borderRadius: 28, background: f >= b ? TEAL : '#dfe5ec', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 20px', transform: `scale(${1 + 0.03 * (V(f, b) - V(f, b + 12))})`}}><H1 size={38} c="#fff">{v}</H1></div></div>)}</div>
          </Scene>

          {/* 8 dễ lẫn */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 82}}><H1 size={50}>Ba chỗ <span style={{color: RED}}>hay lẫn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 186, width: 1680, display: 'flex', flexDirection: 'column', gap: 28}}>
              {([['Memory', 'Claude tự ghi', 'Instructions', 'Bạn tự viết', CAM, BLU, at(8, 'Memory'), at(8, 'Instructions')], ['Chữ', 'Đơn vị bạn đếm', 'Token', 'Một chữ có thể là vài token', TEAL, TIM, at(8, 'Token'), at(8, 'một')], ['Không lưu lịch sử', 'Chat ẩn danh', 'Hệ thống vẫn giữ', 'Khoảng 30 ngày, vì lý do an toàn', TEAL, RED, at(8, 'Chat'), at(8, 'nhưng')]] as const).map(([p, q, r, s, c1, c2, a, b]) => <div key={p} style={{height: 190, display: 'flex', alignItems: 'center', gap: 24}}><div style={{flex: 1, height: '100%', borderRadius: 28, background: '#fff', borderLeft: `14px solid ${c1}`, boxShadow: '0 14px 36px rgba(20,40,80,0.13)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 36px', opacity: 0.2 + 0.8 * V(f, a)}}><H1 size={46} c={c1}>{p}</H1><Nho size={34} c={U.ink}>{q}</Nho></div><H1 size={70} c="#9aa5b1">≠</H1><div style={{flex: 1, height: '100%', borderRadius: 28, background: '#fff', borderLeft: `14px solid ${c2}`, boxShadow: '0 14px 36px rgba(20,40,80,0.13)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 36px', opacity: 0.2 + 0.8 * V(f, b)}}><H1 size={46} c={c2}>{r}</H1><Nho size={34} c={U.ink}>{s}</Nho></div></div>)}
            </div>
          </Scene>

          {/* 9 trợ giảng */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 360, top: 190, width: 1200, height: 150, borderRadius: 75, background: '#fff', border: `6px solid ${TEAL}`, boxShadow: '0 22px 56px rgba(20,40,80,0.18)', display: 'flex', alignItems: 'center', gap: 30, padding: '0 50px', boxSizing: 'border-box', opacity: V(f, at(9, 'Gõ'))}}><div style={{fontSize: 70}}>💬</div><H1 size={46} c="#7a8594">Hỏi trợ giảng: <span style={{color: U.ink}}>{'MCP là gì?'.slice(0, Math.max(0, Math.floor((f - at(9, 'Hỏi')) / 2)))}</span></H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', opacity: V(f, at(9, 'chỉ'))}}><div style={{fontSize: 110}}>👉 📖</div><H1 size={50} c={U.teal}>Chỉ tới đúng bài</H1></div>
            <Vien at={at(9, 'Nhớ')} x={960} y={776} c="#0e1628" size={50}>Đừng thuộc lòng. Nhớ bằng một lần dùng</Vien>
          </Scene>

          {/* 10 */}
          <Scene from={st(10)} to={TOTAL + 30} noOut>
            <Ket viec={[['Chọn ba chữ mơ hồ', 'Trong phần Cấp 1', at(10, 'Một')], ['Hỏi theo công thức', 'Trả lời câu kiểm tra', at(10, 'Hai')], ['Giảng lại một chữ', 'Cho đồng nghiệp, 30 giây', at(10, 'Ba', 2)]]} hen={at(10, 'Hẹn')} tiep="Bài 22: Dùng AI đúng pháp luật Việt Nam" chu={at(10, 'cuối')} ghi={<>Câu trả lời trong video là kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)); mỗi câu chạy một lần.</>} />
          </Scene>

          <Buoc at={st(2) + 4} out={en(3) - 6} n="1" text="Ví dụ nghề tôi" />
          <Buoc at={st(4) + 4} out={en(4) - 6} n="2" text="Công thức" />
          <Buoc at={st(5) + 4} out={en(5) - 6} n="3" text="Chia cấp" />
          <Buoc at={st(6) + 4} out={en(7) - 6} n="!" text="Ba chữ rủi ro" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="≠" text="Dễ lẫn" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
void Bang; void S; void So; void The;
