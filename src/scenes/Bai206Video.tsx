// Video Thực chiến lập trình với Claude Code 6 (09/12/2026): "Giao việc sửa mã: ảnh chụp, chế độ quyền, mức nỗ lực", theo KICH-BAN-BAI-206.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ảnh phiên Plan chạy thật của bài; bước ảnh chụp dựng bằng thẻ.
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
import {BLU, CAM, RED, TEAL, The, TheTo, TIM} from './Kho';
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Lenh, Tieu, TuMoi} from './KhungUD';
import {MONO} from './KhungCC';
import voJ from '../vo206.json';
import tlJ from '../timeline206.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Chế độ quyền', 1, 5], ['Plan', 6, 8], ['@ file', 9, 9], ['Ảnh chụp', 10, 12], ['Nỗ lực', 13, 14], ['Tự làm', 15, 17]] as const;
const A1 = 'bai206/01-che-do-plan.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai206Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const CD = ([['Auto', 'Mô hình phân loại xét từng thao tác: an toàn thì chạy, rủi ro thì chặn', 'Làm liền mạch', TEAL, at(3, 'auto')], ['Manual', 'Chỉ đọc; hỏi trước khi sửa, chạy lệnh', 'Mới quen, mã nhạy cảm', BLU, at(3, 'manual')], ['Accept edits', 'Sửa, tạo file, lệnh file thông dụng; lệnh khác vẫn hỏi', 'Đã thống nhất kế hoạch', TIM, at(4, 'accept')], ['Plan', 'Đọc, tìm hiểu, viết kế hoạch; không sửa mã', 'Trước mọi việc lớn', CAM, at(4, 'plan')]] as const);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 6 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Giao việc sửa mã: ảnh chụp, chế độ quyền, mức nỗ lực</H1></div>
            <Hang y={330} gap={24}>
              {([['📸', 'Sửa giao diện bằng ảnh chụp', at(1, 'giao')], ['📋', 'Sửa lỗi giá ở chế độ Plan', at(1, 'tính')], ['🧠', 'Khi nào tăng mức nỗ lực', at(1, 'biết')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 ba cần điều khiển */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Tả bằng lời thì Claude đoán, dán ảnh thì Claude thấy" lon="Ba cần điều khiển" />
            {([['📸', 'Ảnh chụp', BLU, at(2, 'ảnh', 1)], ['🔐', 'Chế độ quyền', TIM, at(2, 'chế')], ['🧠', 'Mức nỗ lực', TEAL, at(2, 'mức')]] as const).map(([e, t, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={220} w={540} h={360} from={a} a={a} c={c} e={e} t={t} size={40} es={90} />
            ))}
          </Scene>

          {/* 3–4 bốn chế độ */}
          <Scene from={st(3)} to={en(4)}>
            <Tieu a={st(3) + 4} nho="Khái niệm · mức Claude được tự làm mà không hỏi bạn" lon="Bốn chế độ quyền" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {CD.map(([t, q, k, c, a]) => (
                <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{width: 260, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c}}>{t}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: U.ink}}>{q}</span>
                  <span style={{width: 380, fontFamily: FONT, fontSize: 25, fontWeight: 700, color: '#5b6573'}}>Dùng khi: {k}</span>
                </div></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 5 Shift+Tab */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Chuyển vòng giữa các chế độ" lon="Shift+Tab" />
            <Lenh a={at(5, 'shift')} nhan="Dưới ô nhập hiện chế độ đang dùng, ví dụ" t="⏸ plan mode on" x={160} y={200} w={760} />
            <Lenh a={at(5, 'chế', 1)} nhan="Bắt đầu phiên ở chế độ cụ thể" t="claude --permission-mode plan" x={980} y={200} w={780} size={30} />
            <Cot x={160} y={420} w={1600} gap={12}>
              {hang(at(5, 'phiên'), TEAL, '⚙️', 'Phiên mới thường mặc định Auto', 'Nếu tài khoản hỗ trợ')}
              {hang(at(5, 'nhưng'), RED, '⚠️', 'Auto không bảo đảm kết quả đúng', 'Vẫn xem diff, chạy test')}
            </Cot>
          </Scene>

          {/* 6–7 Plan chạy thật */}
          <Scene from={st(6)} to={en(7)}>
            <Anh src={A1} a={st(6) + 4} x={120} y={150} w={1100} h={675} iw={1100}>
              <Hl a={at(6, 'gửi')} b={at(7, 'claude')} y={64} h={78} c={BLU} />
              <Hl a={at(7, 'claude')} b={at(7, 'nó')} y={163} h={82} c={TIM} />
              <Hl a={at(7, 'nó')} b={at(7, 'rồi')} y={266} h={30} c={CAM} />
              <Hl a={at(7, 'rồi')} b={at(7, 'git')} y={317} h={236} c={TEAL} />
              <Hl a={at(7, 'git')} y={574} h={30} c={TEAL} />
            </Anh>
            <div style={{position: 'absolute', left: 1260, top: 110}}><Nho size={28} c={TEAL}>Bước 2</Nho><H1 size={40}>Sửa lỗi giá ở Plan</H1></div>
            <Cot x={1260} y={230} w={540} gap={12}>
              {f < st(7) ? <>
                {hang(at(6, 'gửi'), BLU, '💬', 'Yêu cầu', 'Tìm nguyên nhân, đề xuất, không sửa file test')}
                {hang(at(6, 'đây'), CAM, '▶️', 'Phiên chạy thật, rút gọn')}
              </> : <>
                {hang(at(7, 'claude'), TIM, '🔎', 'Đọc, tìm', 'Read, Grep')}
                {hang(at(7, 'nó'), CAM, '⏸', 'Chưa sửa gì', 'Đang ở plan mode')}
                {hang(at(7, 'rồi'), TEAL, '📋', 'Kế hoạch', 'Nguyên nhân · đề xuất · kiểm tra')}
                {hang(at(7, 'git'), TEAL, '✓', 'git status sạch', 'Không file nào bị sửa')}
              </>}
            </Cot>
          </Scene>

          {/* 8 duyệt kế hoạch */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Đọc kế hoạch, góp ý, rồi chọn" lon="Ba lựa chọn" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['Yes, and use auto mode', 'Làm luôn ở Auto', TEAL, at(8, 'yes')], ['Yes, manually approve edits', 'Xem từng lần sửa', BLU, at(8, 'yes', 1)], ['No, keep planning', 'Góp ý tiếp · Ctrl+G để tự sửa kế hoạch', CAM, at(8, 'no')]] as const).map(([t, q, c, a]) => (
                <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{width: 620, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c}}>{t}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: U.ink}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
            <Vien at={at(8, 'plan')} x={960} y={560} c={TIM} size={32}>Plan là chỗ rẻ nhất để sửa sai</Vien>
          </Scene>

          {/* 9 @ */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3 · gõ @, chọn đường dẫn bằng Tab" lon="Chỉ đúng file bằng @" />
            <TheTo x={160} y={210} w={780} h={360} from={at(9, 'a', 1)} a={at(9, 'a', 1)} c={TEAL} e="📄" t="@src/services/pricing.js" s="Nội dung file vào yêu cầu" size={34} es={80} />
            <TheTo x={980} y={210} w={780} h={360} from={at(9, 'a', 2)} a={at(9, 'a', 2)} c={CAM} e="📁" t="@src/services" s="Chỉ danh sách file, không phải nội dung" size={34} es={80} />
            <Vien at={at(9, 'muốn')} x={960} y={640} c={BLU} size={30}>Muốn nội dung thì @ từng file</Vien>
          </Scene>

          {/* 10 chụp ảnh */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 4 · chạy ứng dụng, chụp nút “Thêm vào đơn”" lon="Sửa giao diện bằng ảnh chụp" />
            <Hang x={120} y={210} gap={18}>
              <Hien a={at(10, 'windows')} flex><The a={at(10, 'windows')} c={BLU} n="🪟" t="Windows" s="Win+Shift+S chọn vùng → Alt+V trong Claude Code" size={32} ss={24} style={{minHeight: 160}} /></Hien>
              <Hien a={at(10, 'mac')} flex><The a={at(10, 'mac')} c={TIM} n="🍎" t="Mac" s="Chụp vào clipboard → Ctrl+V (iTerm2: Cmd+V)" size={32} ss={24} style={{minHeight: 160}} /></Hien>
              <Hien a={at(10, 'mac') + 10} flex><The a={at(10, 'mac') + 10} c={TEAL} n="🖱️" t="Hoặc kéo thả" s="File ảnh vào terminal" size={32} ss={24} style={{minHeight: 160}} /></Hien>
            </Hang>
            <TuMoi a={at(10, 'clipboard', 1)} tu="Clipboard" nghia="Bộ nhớ tạm khi bạn sao chép" x={120} y={460} w={1680} />
          </Scene>

          {/* 11 gửi ảnh */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4" lon="Gửi ảnh kèm một câu" />
            <Lenh a={at(11, 'ô')} t="[Image #1] Chữ trên nút này khó đọc. Sửa màu cho đủ tương phản, giữ tông màu ấm của trang." x={120} y={200} w={1680} size={28} />
            <Cot x={120} y={380} w={1680} gap={12}>
              {hang(at(11, 'ảnh'), TEAL, '✂️', 'Cắt sát vùng cần sửa')}
              {hang(at(11, 'kèm', 1), BLU, '💬', 'Kèm một câu về điều ảnh không thể hiện', 'Khi bấm thì sao, màn hình cỡ nào')}
            </Cot>
            <TuMoi a={at(11, 'tương', 1)} tu="Tương phản" nghia="Độ chênh giữa màu chữ và màu nền" x={120} y={640} w={1680} />
          </Scene>

          {/* 12 kết quả */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 4" lon="Kết quả đúng" />
            <Hang x={120} y={220} gap={20}>
              <Hien a={at(12, 'tải')} flex><The a={at(12, 'tải')} c={TEAL} n="🔄" t="Tải lại trang" s="Nút đã dễ đọc" size={34} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(12, 'git')} flex><The a={at(12, 'git')} c={BLU} n="📝" t="git diff" s="Chỉ đổi file CSS liên quan" size={34} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 13 mức nỗ lực */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 5 · độ sâu Claude suy nghĩ trước khi làm" lon="Mức nỗ lực" />
            <Lenh a={at(13, 'lệnh')} nhan="Enter lưu làm mặc định · s chỉ cho phiên này" t="/effort   low · medium · high · xhigh · max" x={120} y={200} w={1080} size={30} />
            <Cot x={120} y={400} w={1680} gap={12}>
              {hang(at(13, 'nghĩ'), TIM, '💡', 'Nghĩ sâu cho một yêu cầu: thêm từ ultrathink')}
              {hang(at(13, 'think'), RED, '✗', '“think hard”, “think harder” không còn là từ khóa')}
            </Cot>
          </Scene>

          {/* 14 khi nào tăng */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 5" lon="Khi nào tăng mức nỗ lực" />
            <Hang x={120} y={200} gap={18}>
              <Hien a={at(14, 'tăng')} flex><The a={at(14, 'tăng')} c={RED} n="⬆️" t="Tăng" s="Lỗi khó chưa rõ nguyên nhân · thuật toán nhiều trường hợp biên · bảo mật" size={32} ss={24} style={{minHeight: 170}} /></Hien>
              <Hien a={at(14, 'đổi')} flex><The a={at(14, 'đổi')} c={TEAL} n="⬇️" t="Giữ thấp" s="Đổi tên, sửa chữ" size={32} ss={24} style={{minHeight: 170}} /></Hien>
            </Hang>
            <Vien at={at(14, 'việc')} x={960} y={480} c={TIM} size={32}>Vừa rộng vừa sâu: bật Plan và tăng mức nỗ lực</Vien>
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(15, 'auto')}><The a={at(15, 'auto')} c={RED} n="✗" t="“Auto nghĩa là an toàn tuyệt đối”" s={f >= at(15, 'sai') ? 'Vẫn phải xem git diff và chạy test' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'có')}><The a={at(15, 'có')} c={RED} n="✗" t="“Có Plan thì khỏi đọc kế hoạch”" s={f >= at(15, 'sai', 1) ? 'Giá trị nằm ở việc bạn đọc và góp ý' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'a')}><The a={at(15, 'a')} c={RED} n="✗" t="“@ thư mục là Claude đọc hết file”" s={f >= at(15, 'sai', 2) ? 'Chỉ nhận danh sách file' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Chọn việc đụng nhiều file', at(16, 'chọn')], ['2', 'Bật Plan', at(16, 'bật')], ['3', 'Đưa ví dụ vào → ra cụ thể', at(16, 'đưa')], ['4', 'Đọc kế hoạch rồi mới duyệt', at(16, 'đọc')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Sửa lỗi giá ở Plan', 'Rồi chạy npm test', at(17, 'một')], ['Sửa nút bằng ảnh chụp', 'Nút “Thêm vào đơn” khó đọc', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Quy trình bốn nhịp</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh phiên Plan chụp từ lần chạy thật, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
