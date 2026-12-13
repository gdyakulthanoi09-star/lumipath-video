// Video Làm website trên Desktop 1 (08/12/2026): "Vibe coding là gì, khi nào nên dùng", theo KICH-BAN-BAI-401.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Dựng bằng thẻ.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {FONT} from '../lib/tokens';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {V} from './Khung';
import {BLU, CAM, Dau, RED, TEAL, The, TheTo, TIM} from './Kho';
import {card, Cot, Giua, Hang, Hien, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo401.json';
import tlJ from '../timeline401.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Vibe coding', 1, 6], ['Nên tự làm', 7, 8], ['Lộ trình', 9, 10], ['Chuẩn bị', 11, 13], ['Tự làm', 14, 17]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai401Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 1 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Vibe coding là gì, khi nào nên dùng</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'chưa')} c={BLU} size={34}>🙋 Chưa từng viết code, muốn tự làm website</Dau></div>
            <Hang y={390} gap={24}>
              {([['💬', 'Làm website bằng trò chuyện là thế nào'], ['✋', 'Việc nào nên tự làm'], ['🎒', 'Cần chuẩn bị gì']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(1, 'sau') + i * 14} flex><The a={at(1, 'sau') + i * 14} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 2 chị Mai */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Ví dụ xuyên suốt" lon="Chị Mai và tiệm hoa" />
            <Hang x={120} y={220} gap={20}>
              <Hien a={at(2, 'chị')} flex><The a={at(2, 'chị')} c={TIM} n="🌸" t="Muốn website cho khách xem mẫu, nhắn đặt" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(2, 'chị', 1)} flex><The a={at(2, 'chị', 1)} c={CAM} n="❔" t="Chưa từng viết code" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(2, 'với')} x={960} y={440} c={TEAL} size={32}>Tự làm được, miễn là biết việc nào nên tự làm</Vien>
          </Scene>

          {/* 3 vibe coding */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Khái niệm · làm phần mềm bằng trò chuyện với AI" lon="Vibe coding" />
            <Hang x={120} y={220} gap={16}>
              {([['💬', 'Bạn kể ý tưởng bằng lời thường', at(3, 'kể')], ['🤖', 'Claude viết mã', at(3, 'viết')], ['👆', 'Bạn bấm thử, góp ý', at(3, 'bấm')], ['🔁', 'Lặp lại tới khi đạt', at(3, 'lặp')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(3, 'mã', 1)} tu="Mã (code)" nghia="Những dòng chữ máy tính đọc để chạy trang web" x={120} y={460} w={1680} />
          </Scene>

          {/* 4 ba kỹ năng */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Không cần học code, nhưng cần" lon="Ba kỹ năng" />
            <Cot x={160} y={200} w={1600} gap={14}>
              {([['Giao việc', 'Nói rõ làm gì, cho ai; chia thành bước nhỏ', at(4, 'giao')], ['Kiểm tra', 'Tự bấm thử, so với điều mình muốn', at(4, 'kiểm')], ['Nhận ra khi sai', 'Thấy Claude làm sai, bịa nội dung hay làm quá phạm vi, và kéo lại', at(4, 'nhận')]] as const).map(([p, q, a], i) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '20px 28px', borderLeft: `8px solid ${ACC[i]}`}}>
                  <span style={{width: 300, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: ACC[i]}}>{p}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: U.ink}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 5 hai công cụ */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Khóa này dùng" lon="Hai công cụ" />
            {([['🌐', 'Claude trên web', 'Lên ý tưởng, viết bản mô tả, làm bản thử nhanh', BLU, at(5, 'claude')], ['💻', 'Claude Code', 'Tạo, sửa file thật trên máy bạn', TEAL, at(5, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={380} from={st(5) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={84} />
            ))}
            <Vien at={at(5, 'tab')} x={1370} y={640} c={TEAL} size={28}>Qua tab Code trong Claude Desktop: chỉ bấm chuột</Vien>
          </Scene>

          {/* 6 vì sao Claude Code */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Vì sao không chỉ dùng chat" lon="Dự án nhiều file" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(6, 'các')}><The a={at(6, 'các')} c={CAM} n="💬" t="Công cụ chat: bản thử nhanh được, khó quản lý dự án nhiều file" size={32} /></Hien>
              <Hien a={at(6, 'claude')}><The a={at(6, 'claude')} c={TEAL} n="🛠️" t="Claude Code: công cụ chuyên dụng cho việc đó" size={32} /></Hien>
            </Cot>
            <TuMoi a={at(6, 'desktop')} tu="Claude Desktop" nghia="Ứng dụng Claude cài trên máy tính" x={160} y={480} w={1600} />
          </Scene>

          {/* 7 nên tự làm */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Sai thì dễ sửa" lon="Nên tự làm" />
            <div style={{position: 'absolute', left: 160, top: 210}}><Dau a={at(7, 'công')} c={TEAL} size={34}>👪 Cho bạn, gia đình, nhóm nhỏ</Dau></div>
            <Hang x={160} y={320} gap={18}>
              {(['Website giới thiệu cửa hàng', 'Danh sách đi chợ', 'Trang tính giá'] as const).map((t, i) => (
                <Hien key={t} a={at(7, 'ví') + i * 14} flex><The a={at(7, 'ví') + i * 14} c={TEAL} n="✓" t={t} size={32} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 8 cần chuyên môn */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Ứng dụng đụng tới những thứ này" lon="Cần người có chuyên môn" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['💰', 'Tiền: nhận thanh toán, tính lương', at(8, 'tiền')], ['💊', 'Sức khỏe, thuốc, pháp lý', at(8, 'sức')], ['🪪', 'Dữ liệu nhạy cảm của người khác: số căn cước, hồ sơ khách', at(8, 'dữ')], ['🏪', 'Việc nhiều người phụ thuộc hằng ngày: bán hàng chính, chấm công', at(8, 'hay')]] as const).map(([e, t, a]) => (
                <Hien key={t} a={a}><The a={a} c={RED} n={e} t={t} size={30} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 9 lộ trình 1–2 */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Sản phẩm mẫu cả khóa" lon="Tiệm hoa Mộc Miên" />
            <Hang x={120} y={220} gap={16}>
              {([['1', 'Làm quen', 'Phiên đầu tiên trong tab Code', at(9, 'phần')], ['2', 'Website đầu tiên', 'Nhiều trang, chạy trên máy', at(9, 'phần', 1)]] as const).map(([n, t, s2, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} s={s2} size={32} ss={24} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 10 lộ trình 3–4 */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Lộ trình" lon="Đưa lên mạng và mở rộng" />
            <Hang x={120} y={220} gap={20}>
              <Hien a={at(10, 'phần')} flex><The a={at(10, 'phần')} c={TIM} n="3" t="Đưa lên mạng" s="Link gửi khách, nút Zalo, tên miền riêng" size={34} ss={26} style={{minHeight: 160}} /></Hien>
              <Hien a={at(10, 'phần', 1)} flex><The a={at(10, 'phần', 1)} c={CAM} n="4" t="Mở rộng (tùy chọn)" s="Hostinger, WordPress, phiên Cloud" size={34} ss={26} style={{minHeight: 160}} /></Hien>
            </Hang>
            <Vien at={at(10, 'cuối')} x={960} y={480} c={TEAL} size={32}>Cuối khóa: website của chính bạn</Vien>
          </Scene>

          {/* 11 chuẩn bị 1 */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Cần chuẩn bị" lon="Gói Claude và máy tính" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(11, 'gói')}><The a={at(11, 'gói')} c={BLU} n="💳" t="Gói Claude trả phí, từ Pro trở lên" s={f >= at(11, 'pro', 1) ? 'Pro 20 USD/tháng (tháng 11/2026)' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(11, 'free')}><The a={at(11, 'free')} c={RED} n="✗" t="Gói Free không dùng được tab Code" size={32} /></Hien>
              <Hien a={at(11, 'máy')}><The a={at(11, 'máy')} c={TEAL} n="💻" t="Windows 10 hoặc macOS 13 trở lên" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 12 chuẩn bị 2 */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Cần chuẩn bị" lon="Dịch vụ đi kèm" />
            <Hang x={120} y={200} gap={16}>
              <Hien a={at(12, 'github')} flex><The a={at(12, 'github')} c={TEAL} n="🆓" t="GitHub, Netlify" s="Gói miễn phí đủ cho website nhỏ" size={32} ss={24} style={{minHeight: 140}} /></Hien>
              <Hien a={at(12, 'tên')} flex><The a={at(12, 'tên')} c={CAM} n="🔗" t="Tên miền riêng" s="Không bắt buộc, trả phí hằng năm" size={32} ss={24} style={{minHeight: 140}} /></Hien>
              <Hien a={at(12, 'khóa')} flex><The a={at(12, 'khóa')} c={BLU} n="✗" t="Không cần Claude API" size={32} style={{minHeight: 140}} /></Hien>
            </Hang>
            <TuMoi a={at(12, 'api')} b={at(12, 'tên', 1) - 6} tu="Claude API" nghia="Khoản tính phí riêng để ứng dụng tự gọi AI" x={120} y={420} w={1680} />
            <TuMoi a={at(12, 'tên', 1)} tu="Tên miền" nghia="Địa chỉ web riêng, như ten-mien-cua-ban.vn" x={120} y={420} w={1680} />
          </Scene>

          {/* 13 lượt dùng */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Lưu ý chi phí" lon="Chia thành buổi ngắn" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(13, 'dựng')}><The a={at(13, 'dựng')} c={CAM} n="⏱️" t="Dựng website tốn nhiều lượt dùng hơn hỏi đáp" size={32} /></Hien>
              <Hien a={at(13, 'các', 1)}><The a={at(13, 'các', 1)} c={BLU} n="🧾" t="Trả cho Anthropic và các dịch vụ, tách riêng Gói VIP Lumipath" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(14, 'nói')}><The a={at(14, 'nói')} c={RED} n="✗" t="“Nói một câu là có ứng dụng hoàn chỉnh”" s={f >= at(14, 'sai') ? 'Nhiều vòng nhỏ: giao việc, kiểm, góp ý' : ''} size={34} ss={28} /></Hien>
              <Hien a={at(14, 'không')}><The a={at(14, 'không')} c={RED} n="✗" t="“Không biết code thì không kiểm tra được”" s={f >= at(14, 'sai', 1) ? 'Kiểm bằng dùng thử: bấm từng nút, tải lại, mở trên điện thoại' : ''} size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 15 mẹo */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🎯', 'Việc nhỏ có người dùng thật', '', TEAL, at(15, 'bắt')], ['👁️', 'Mỗi lần một thay đổi nhìn thấy được', 'Dễ kiểm, dễ quay lại', BLU, at(15, 'mỗi')], ['📝', 'Viết ra điều không làm', 'Không thanh toán, không đăng nhập', TIM, at(15, 'và', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(15) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>bạn</span></Giua>
            <div style={{position: 'absolute', left: 260, top: 220, width: 1400}}><Hien a={at(16, 'ghi')}><div style={{...card, padding: '34px 40px', borderLeft: `10px solid ${TEAL}`}}>
              <Nho size={26}>Ý tưởng nhỏ cho dự án cuối khóa</Nho>
              <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800, color: U.ink, marginTop: 10}}>[Sản phẩm] giúp [ai] làm [việc gì]</div>
            </div></Hien></div>
            <Vien at={at(16, 'bỏ')} x={960} y={520} c={RED} size={30}>Bỏ ý tưởng đụng tới tiền, sức khỏe, dữ liệu nhạy cảm của người khác</Vien>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Kiểm tra gói Claude', 'claude.ai → tên tài khoản góc dưới trái', at(17, 'một')], ['Ghi ý tưởng nhỏ', 'Theo mẫu: giúp ai làm gì', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Claude Code trên Desktop là gì</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
