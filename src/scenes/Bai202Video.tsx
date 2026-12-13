// Video Thực chiến lập trình với Claude Code 2 (09/12/2026): "Claude Code làm việc thế nào", theo KICH-BAN-BAI-202.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ảnh phiên chạy thật và git diff của bài.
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
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Lenh, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo202.json';
import tlJ from '../timeline202.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Vòng lặp', 1, 3], ['Phiên thật', 4, 6], ['Công cụ', 7, 10], ['Tự duyệt', 11, 11], ['Đi sai', 12, 14], ['Tự làm', 15, 17]] as const;
const A1 = 'bai202/01-vong-lap-that.webp';
const A2 = 'bai202/01-diff-sau-khi-sua.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai202Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const ghi = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 2 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Claude Code làm việc thế nào: vòng lặp và bộ công cụ</H1></div>
            <Hang y={330} gap={24}>
              {([['🔁', 'Vòng lặp nào', at(1, 'vòng')], ['🧰', 'Dùng công cụ gì', at(1, 'công')], ['🚩', 'Bốn dấu hiệu đi sai', at(1, 'bốn')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={34} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 2 ví dụ */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Không có phép màu" lon="Một câu, vài phút, test xanh" />
            <Lenh a={at(2, 'sửa')} t="> sửa lỗi tính giá khi mua 7 cái" x={160} y={210} w={1600} />
            <Hang x={160} y={380} gap={16}>
              {([['📖', 'Đọc mã', at(2, 'đọc')], ['✏️', 'Sửa một dòng', at(2, 'sửa', 1)], ['✅', 'Test xanh', at(2, 'test')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(2, 'test', 1)} tu="Test xanh / test đỏ" nghia="Bài kiểm tra tự động chạy đạt / đang báo lỗi" x={160} y={580} w={1600} />
          </Scene>

          {/* 3 vòng lặp */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Khái niệm" lon="Vòng lặp ba bước" />
            {([['🔎', '1. Thu thập ngữ cảnh', 'Chạy test, đọc lỗi, tìm file liên quan', BLU, at(3, 'một')], ['✏️', '2. Hành động', 'Sửa file, chạy lệnh', TIM, at(3, 'hai')], ['✅', '3. Kiểm tra', 'Chạy lại test; chưa đạt thì quay lại bước 1', TEAL, at(3, 'ba', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={400} from={a} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
            <Vien at={at(3, 'lặp', 1)} x={960} y={660} c={CAM} size={30}>Lặp tới khi: xong · cần hỏi bạn · bạn ngắt</Vien>
          </Scene>

          {/* 4–6 phiên thật */}
          <Scene from={st(4)} to={en(6)}>
            <Anh src={A1} a={st(4) + 4} x={120} y={150} w={1100} h={665} iw={1100}>
              <Hl a={at(4, 'yêu')} b={at(4, 'powershell')} y={68} h={50} c={BLU} />
              <Hl a={at(4, 'powershell')} b={at(4, 'kết')} y={150} h={50} c={CAM} />
              <Hl a={at(4, 'kết')} b={st(5)} y={205} h={50} c={BLU} />
              <Hl a={at(5, 'đoán')} b={at(5, 'tự')} y={259} h={50} c={RED} />
              <Hl a={at(5, 'tự')} b={at(5, 'rồi')} y={314} h={50} c={BLU} />
              <Hl a={at(5, 'rồi')} b={st(6)} y={368} h={50} c={TIM} />
              <Hl a={at(6, 'chạy')} b={at(6, 'cuối')} y={423} h={50} c={TEAL} />
              <Hl a={at(6, 'cuối')} y={500} h={90} c={TEAL} />
            </Anh>
            <Cot x={1260} y={150} w={540} gap={12}>
              {f < st(5) && <>
                {ghi(at(4, 'đây'), BLU, '🍰', 'Dự án mẫu Tiệm bánh', 'Phiên thật, rút gọn')}
                {ghi(at(4, 'powershell'), CAM, '🔒', 'Cần xin quyền', 'Claude đổi sang công cụ đã được phép')}
                {ghi(at(4, 'kết'), BLU, '①', 'Thu thập ngữ cảnh', '19 đạt · 2 đỏ')}
              </>}
              {f >= st(5) && f < st(6) && <>
                {ghi(at(5, 'đoán'), RED, '✗', 'Đoán sai đường dẫn', 'src/pricing.js không tồn tại')}
                {ghi(at(5, 'tự'), BLU, '🔎', 'Tự tìm đúng file', 'src/services/pricing.js')}
                {ghi(at(5, 'rồi'), TIM, '②', 'Hành động', 'Edit sửa file')}
              </>}
              {f >= st(6) && <>
                {ghi(at(6, 'bước'), TEAL, '③', 'Kiểm tra', '21/21 xanh')}
                {ghi(at(6, 'cuối'), TEAL, '📝', 'Báo nguyên nhân, cách sửa', 'Không sửa file test')}
                {ghi(at(6, 'cả'), CAM, '⏱️', '7 lượt · khoảng 28 giây')}
              </>}
            </Cot>
          </Scene>

          {/* 7 gọi công cụ */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Công cụ = tay chân của mô hình" lon="Mô hình gọi công cụ thế nào" />
            <Hang x={120} y={220} gap={16}>
              {([['🧠', 'Mô hình chỉ đọc, viết chữ', at(7, 'mô', 1)], ['📨', 'Trả về yêu cầu “chạy npm test”', at(7, 'trả')], ['💻', 'Máy bạn kiểm quyền rồi mới chạy', at(7, 'kiểm')], ['↩️', 'Gửi kết quả về', at(7, 'gửi')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={<>{e} {t}</>} size={30} style={{minHeight: 170}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 8 ngữ cảnh */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Hệ quả quan trọng" lon="Claude chỉ biết những gì trong ngữ cảnh" />
            <Hang x={120} y={220} gap={18}>
              {([['📄', 'File đã đọc', at(8, 'file')], ['⌨️', 'Kết quả lệnh', at(8, 'kết')], ['💬', 'Hướng dẫn bạn đưa', at(8, 'hướng')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={34} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(8, 'ngữ', 1)} tu="Ngữ cảnh (context)" nghia="Mọi thứ Claude đang thấy trong phiên làm việc" x={120} y={440} w={1680} />
          </Scene>

          {/* 9 bảng công cụ */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Có sẵn trong Claude Code" lon="Bộ công cụ và quyền" />
            <Cot x={160} y={190} w={1600} gap={10}>
              {([['Đọc, tìm', 'Read, Glob, Grep', false, at(9, 'đọc')], ['Sửa', 'Edit, Write', true, at(9, 'sửa')], ['Chạy lệnh', 'Bash, PowerShell', true, at(9, 'chạy')], ['Web', 'WebSearch, WebFetch', true, at(9, 'web')], ['Chia việc', 'Agent (agent con)', false, at(9, 'chia')]] as const).map(([g, t, q, a]) => (
                <Hien key={g} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 28px', borderLeft: `8px solid ${q ? CAM : TEAL}`}}>
                  <span style={{width: 260, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: U.ink}}>{g}</span>
                  <span style={{flex: 1, fontFamily: '"Cascadia Mono", Consolas, monospace', fontSize: 30, color: BLU}}>{t}</span>
                  <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: q ? CAM : TEAL}}>{q ? '🔒 Cần quyền' : '✓ Không cần'}</span>
                </div></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 10 bạn cầm lái */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Khác công cụ gợi ý code" lon="Claude tự làm, bạn cầm lái" />
            <Hang x={120} y={220} gap={18}>
              {([['🔎', 'Tự tìm ngữ cảnh', at(10, 'tự')], ['📚', 'Sửa nhiều file', at(10, 'sửa')], ['✅', 'Tự kiểm tra', at(10, 'tự', 1)]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={34} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(10, 'nhưng')} x={960} y={460} c={CAM} size={32}>🧭 Bạn: chọn đích đến, duyệt bước quan trọng</Vien>
          </Scene>

          {/* 11 git diff */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="“Đã xong” chưa phải là xong" lon="Tự xem git diff, chạy lại test" />
            <Anh src={A2} a={at(11, 'tự')} x={360} y={190} w={1200} h={509} iw={1200}>
              <Hl a={at(11, 'đỏ')} b={at(11, 'kết')} y={200} h={62} c={RED} />
              <Hl a={at(11, 'xanh')} b={at(11, 'kết')} y={264} h={124} c={TEAL} />
              <Hl a={at(11, 'kết')} y={70} h={30} c={BLU} />
            </Anh>
            <TuMoi a={at(11, 'git', 1)} b={at(11, 'kết') - 4} tu="git diff" nghia="Lệnh hiện phần mã bị thay đổi: dòng đỏ bị xóa, dòng xanh được thêm" x={360} y={730} w={1200} />
            <div style={{position: 'absolute', left: 360, top: 730, width: 1200, opacity: V(f, at(11, 'kết'))}}><Dau a={at(11, 'kết')} c={TEAL} size={30}>✓ Chỉ chạm file tính giá · test chạy lại đều xanh</Dau></div>
          </Scene>

          {/* 12–13 bốn dấu hiệu */}
          <Scene from={st(12)} to={en(13)}>
            <Tieu a={st(12) + 4} nho="Thấy là chen vào" lon="Bốn dấu hiệu đi sai" />
            <Cot x={120} y={190} w={1680} gap={14}>
              {([['Sửa khi chưa đọc', 'Bảo đọc file mẫu trước, hoặc dùng chế độ lập kế hoạch', at(12, 'một'), at(12, 'chỉnh')], ['Đọc tràn lan hàng chục file', 'Khoanh vùng bằng @đường/dẫn/file', at(12, 'hai'), at(12, 'chỉnh', 1)], ['Lặp vòng tìm kiếm mãi', 'Nhấn Esc, đưa thông tin cụ thể: file nào, hàm nào', at(13, 'ba'), at(13, 'chỉnh')], ['Báo xong mà chưa kiểm', 'Ghi rõ “chạy lại npm test để xác nhận”', at(13, 'bốn'), at(13, 'chỉnh', 1)]] as const).map(([p, q, a, b], i) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${RED}`}}>
                  <span style={{width: 520, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: RED}}>{i + 1}. {p}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: TEAL, opacity: V(f, b)}}>→ {q}</span>
                </div></Hien>
              ))}
            </Cot>
            <TuMoi a={at(13, 'esc')} b={at(13, 'bốn') - 4} tu="Esc" nghia="Phím dừng Claude giữa chừng để bạn đổi hướng" x={120} y={720} w={1680} />
          </Scene>

          {/* 14 Ctrl+O */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Xem Claude <span style={{color: BLU}}>đã làm gì</span></Giua>
            <TheTo x={240} y={220} w={680} h={400} from={at(14, 'ctrl')} a={at(14, 'ctrl')} c={BLU} e="⌨️" t="Ctrl+O" s="Chi tiết các công cụ đã gọi" size={44} es={100} />
            <TheTo x={1000} y={220} w={680} h={400} from={at(14, 'đang')} a={at(14, 'đang')} c={TEAL} e="💬" t="Gõ thêm khi đang chạy" s="Bổ sung hoặc đổi hướng" size={44} es={100} />
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(15, 'claude')}><The a={at(15, 'claude')} c={RED} n="✗" t="“Claude đã xem cả dự án”" s={f >= at(15, 'sai') ? 'Chưa đọc file nào thì nó đang đoán' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'claude', 1)}><The a={at(15, 'claude', 1)} c={RED} n="✗" t="“Claude báo test xanh là xanh”" s={f >= at(15, 'sai', 1) ? 'Có lúc Claude sửa test cho khớp mã sai' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'bị')}><The a={at(15, 'bị')} c={RED} n="✗" t="“Bị chặn quyền là Claude hỏng”" s={f >= at(15, 'sai', 3) ? 'Đó là lớp an toàn' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={20}>
              <Hien a={at(16, 'lần')} flex><The a={at(16, 'lần')} c={BLU} n="1" t="Giao việc kèm lệnh kiểm" s="test, lint, typecheck" size={32} ss={24} style={{minHeight: 140}} /></Hien>
              <Hien a={at(16, 'xong')} flex><The a={at(16, 'xong')} c={TIM} n="2" t="Ctrl+O" s="Đọc chuỗi công cụ" size={32} ss={24} style={{minHeight: 140}} /></Hien>
              <Hien a={at(16, 'rồi')} flex><The a={at(16, 'rồi')} c={TEAL} n="3" t="git diff" s="Đọc trước khi tin “đã xong”" size={32} ss={24} style={{minHeight: 140}} /></Hien>
            </Hang>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Giao một việc có test sẵn', 'Theo dõi ba bước của vòng lặp', at(17, 'một')], ['Tự kiểm', 'Chạy lại test, đọc git diff', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Cài đặt Claude Code</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh phiên làm việc chụp từ lần chạy thật, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
