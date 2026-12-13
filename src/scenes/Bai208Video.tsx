// Video Thực chiến lập trình với Claude Code 8 (09/12/2026): "Giữ ngữ cảnh gọn: Esc, /rewind, /compact, /clear", theo KICH-BAN-BAI-208.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ảnh /context của bài; Esc, /rewind, /compact dựng bằng thẻ theo chữ bài.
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
import voJ from '../vo208.json';
import tlJ from '../timeline208.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Ngữ cảnh', 1, 2], ['Esc', 3, 4], ['/rewind', 5, 7], ['/compact', 8, 9], ['/context', 10, 12], ['Tự làm', 13, 16]] as const;
const A1 = 'bai208/01-lenh-context.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai208Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const dong = (a: number, c: string, t: string, q: string, w = 560) => (
    <Hien key={t} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
      <span style={{width: w, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c}}>{t}</span>
      <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: U.ink}}>{q}</span>
    </div></Hien>
  );
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 8 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Giữ ngữ cảnh gọn: Esc, /rewind, /compact, /clear</H1></div>
            <Hang y={330} gap={24}>
              {([['✋', 'Ngắt đúng lúc', at(1, 'ngắt')], ['⏪', 'Tua lại khi sửa sai', at(1, 'tua')], ['🧹', 'Dọn ngữ cảnh khi phiên dài', at(1, 'dọn')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 20 phút</Vien>
            <Vien at={at(1, 'chuẩn')} x={960} y={640} c={BLU} size={28}>Chuẩn bị: git status không còn gì</Vien>
          </Scene>

          {/* 2 cửa sổ ngữ cảnh */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Khái niệm · mọi thứ Claude đang “nhìn thấy” trong phiên" lon="Cửa sổ ngữ cảnh" />
            <Hang x={120} y={200} gap={18}>
              {([['💬', 'Yêu cầu', at(2, 'yêu')], ['📄', 'File đã đọc', at(2, 'file')], ['⌨️', 'Kết quả lệnh', at(2, 'kết')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Cot x={120} y={360} w={1680} gap={12}>
              {hang(at(2, 'phiên', 1), CAM, '📈', 'Phiên càng dài càng nhiều thứ thừa', 'Claude dễ lẫn, tốn token')}
              {hang(at(2, 'khi'), RED, '🗜️', 'Gần đầy thì tự nén (auto-compact)', 'Có thể rơi ràng buộc bạn đặt từ đầu')}
            </Cot>
            <TuMoi a={at(2, 'token', 1)} tu="Token" nghia="Đơn vị đo lượng chữ mà mô hình xử lý" x={120} y={600} w={1680} />
          </Scene>

          {/* 3 Esc */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1 · nhấn một lần khi Claude đang làm" lon="Esc: ngắt và đổi hướng" />
            <Lenh a={at(3, 'nhấn')} nhan="Việc đã làm vẫn giữ" t="Esc → gõ yêu cầu mới" x={120} y={200} w={760} />
            <div style={{position: 'absolute', left: 940, top: 190, width: 860}}>
              <Cot x={0} y={0} w={860} gap={10}>
                {hang(at(3, 'nên'), TEAL, '✋', 'Ngắt khi', 'Đọc file không liên quan · kế hoạch phình to · giả định sai · lặp vòng tìm kiếm')}
                {hang(at(3, 'đừng'), CAM, '⏳', 'Đừng ngắt quá sớm', 'Vài lượt đọc đầu là Claude đang thu thập ngữ cảnh')}
              </Cot>
            </div>
          </Scene>

          {/* 4 lỗi lặp lại */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1 · ví dụ: cứ thêm chú thích thừa" lon="Lỗi lặp lại" />
            <TheTo x={160} y={220} w={780} h={340} from={at(4, 'ghi')} a={at(4, 'ghi')} c={BLU} e="📘" t="Ghi vào CLAUDE.md" s="Quy tắc nạp mỗi phiên" size={36} es={80} />
            <TheTo x={980} y={220} w={780} h={340} from={at(4, 'hoặc')} a={at(4, 'hoặc')} c={TIM} e="🧠" t="“Hãy nhớ: …”" s="Claude lưu vào bộ nhớ tự động" size={36} es={80} />
          </Scene>

          {/* 5 mốc */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 2 · mỗi yêu cầu bạn gửi tạo một mốc" lon="Quay về mốc trước" />
            <Hang x={120} y={210} gap={18}>
              <Hien a={at(5, 'khi')} flex><The a={at(5, 'khi')} c={BLU} n="⌨️" t="Ô nhập trống" size={30} style={{minHeight: 130}} /></Hien>
              <Hien a={at(5, 'nhấn')} flex><The a={at(5, 'nhấn')} c={TIM} n="⏪" t="Esc Esc hoặc /rewind" size={30} style={{minHeight: 130}} /></Hien>
              <Hien a={at(5, 'chọn')} flex><The a={at(5, 'chọn')} c={TEAL} n="📍" t="Chọn mốc" size={30} style={{minHeight: 130}} /></Hien>
            </Hang>
            <TuMoi a={at(5, 'mốc', 3)} tu="Mốc (checkpoint)" nghia="Điểm lưu để quay lại, giống lưu game" x={120} y={460} w={1680} />
          </Scene>

          {/* 6 bốn lựa chọn */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2 · sau khi chọn mốc" lon="Bốn lựa chọn" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {dong(at(6, 'restore'), TEAL, 'Restore code and conversation', 'Cả file lẫn trò chuyện về mốc', 700)}
              {dong(at(6, 'restore', 1), BLU, 'Restore conversation', 'Quay lại trò chuyện, giữ file', 700)}
              {dong(at(6, 'restore', 2), TIM, 'Restore code', 'Hoàn tác file, giữ trò chuyện', 700)}
              {dong(at(6, 'summarize'), CAM, 'Summarize from here / up to here', 'Nén một đoạn trò chuyện', 700)}
            </Cot>
          </Scene>

          {/* 7 mốc không phải Git */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2 · mốc chỉ theo dõi file Claude sửa bằng công cụ sửa file" lon="Mốc không phải Git" />
            <Hang x={120} y={210} gap={18}>
              {([['🐚', 'Lệnh shell', 'rm, script ghi file · không khôi phục được', at(7, 'lệnh')], ['🙋', 'Bạn tự sửa', '', at(7, 'bạn')], ['🤖', 'Subagent sửa', '', at(7, 'subagent')]] as const).map(([e, t, s, a]) => (
                <Hien key={t} a={a} flex><The a={a} c={RED} n={e} t={t} s={s || 'Không khôi phục được'} size={30} ss={23} style={{minHeight: 140}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(7, 'vì')} x={960} y={450} c={BLU} size={32}>Vẫn commit thường xuyên</Vien>
            <Lenh a={at(7, 'kết')} nhan="Kết quả đúng (khôi phục cả mã)" t="git diff → không còn thay đổi Claude vừa làm" x={260} y={560} w={1400} size={30} />
          </Scene>

          {/* 8 compact hay clear */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3 · dọn ngữ cảnh" lon="/compact hay /clear" />
            <TheTo x={160} y={200} w={780} h={400} from={at(8, 'compact')} a={at(8, 'compact')} c={TEAL} e="🗜️" t="/compact" s="Thay lịch sử bằng bản tóm tắt · việc đang dở mà phiên đã dài" size={40} es={80} />
            <TheTo x={980} y={200} w={780} h={400} from={at(8, 'clear')} a={at(8, 'clear')} c={TIM} e="🧽" t="/clear" s="Xóa lịch sử, CLAUDE.md vẫn nạp lại · chuyển sang việc không liên quan" size={40} es={80} />
          </Scene>

          {/* 9 mẹo */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3" lon="Ba mẹo" />
            <Lenh a={at(9, 'chỉ')} nhan="Chỉ cách tóm tắt" t="/compact Giữ lại kết quả test và danh sách file đã sửa" x={120} y={190} w={1680} size={30} />
            <Lenh a={at(9, 'rename')} nhan="Đổi việc mà muốn quay lại sau" t="/rename → /clear → … → /resume" x={120} y={350} w={1000} size={30} />
            <Vien at={at(9, 'đừng')} x={960} y={600} c={CAM} size={32}>Đừng dựa vào tự nén: chủ động /compact khi xong một chặng</Vien>
          </Scene>

          {/* 10–11 /context */}
          <Scene from={st(10)} to={en(11)}>
            <Anh src={A1} a={st(10) + 4} x={120} y={150} w={1100} h={688} iw={1100}>
              <Hl a={at(10, 'lệnh')} b={at(10, 'đây')} y={82} h={34} c={BLU} />
              <Hl a={at(10, 'ba')} b={at(11, 'xem')} y={217} h={34} c={CAM} />
              <Hl a={at(11, 'memory')} b={at(11, 'mcp')} y={486} h={34} c={CAM} />
              <Hl a={at(11, 'mcp')} b={at(11, 'skills')} y={383} h={34} c={BLU} />
              <Hl a={at(11, 'skills')} b={at(11, 'free')} y={519} h={34} c={TIM} />
              <Hl a={at(11, 'free')} b={at(11, 'sau')} y={587} h={34} c={TEAL} />
              <Hl a={at(11, 'sau')} y={553} h={34} c={RED} />
            </Anh>
            <div style={{position: 'absolute', left: 1260, top: 110}}><Nho size={28} c={TEAL}>Bước 4</Nho><H1 size={40}>/context</H1></div>
            <Cot x={1260} y={230} w={540} gap={12}>
              {f < st(11) ? <>
                {hang(at(10, 'lệnh'), BLU, '🔎', 'Ngữ cảnh đi đâu')}
                {hang(at(10, 'ba'), CAM, '📊', '33,2 nghìn / 1 triệu token', '3% · dự án Tiệm bánh')}
              </> : <>
                {hang(at(11, 'memory'), CAM, '📘', 'Memory files', 'CLAUDE.md có dài quá không')}
                {hang(at(11, 'mcp'), BLU, '🔌', 'MCP tools · Skills')}
                {hang(at(11, 'free'), TEAL, '🟢', 'Free space', 'Phần còn trống')}
                {hang(at(11, 'sau'), RED, '⬇️', 'Sau /compact', 'Messages giảm rõ')}
              </>}
            </Cot>
          </Scene>

          {/* 12 ba lệnh hỗ trợ */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Lệnh hỗ trợ" lon="/export · /doctor · /config" />
            <Cot x={120} y={190} w={1680} gap={12}>
              {dong(at(12, 'export'), TEAL, '/export sua-gia-combo.txt', 'Lưu trò chuyện ra file; đọc lại trước khi gửi ai', 560)}
              {dong(at(12, 'doctor'), BLU, '/doctor', 'Chỉ ra skill, MCP chiếm ngữ cảnh, dòng CLAUDE.md thừa', 560)}
              {dong(at(12, 'config'), TIM, '/config theme=dark', 'Đổi tùy chọn cá nhân', 560)}
            </Cot>
            <TuMoi a={at(12, 'clipboard', 1)} tu="Clipboard" nghia="Bộ nhớ tạm khi bạn sao chép" x={120} y={560} w={1680} />
          </Scene>

          {/* 13 hiểu lầm */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(13, 'có')}><The a={at(13, 'có')} c={RED} n="✗" t="“Có mốc /rewind thì khỏi commit”" s={f >= at(13, 'sai') ? 'Mốc không theo dõi file sửa bằng lệnh shell' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(13, 'compact')}><The a={at(13, 'compact')} c={RED} n="✗" t="“/compact giữ nguyên mọi chi tiết”" s={f >= at(13, 'sai', 1) ? 'Nói rõ cần giữ gì · ràng buộc lâu dài ghi vào CLAUDE.md' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(13, 'cửa')}><The a={at(13, 'cửa')} c={RED} n="✗" t="“Cửa sổ lớn thì cứ để phiên dài”" s={f >= at(13, 'sai', 2) ? 'Mỗi việc một phiên' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 14 thói quen */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Giữ phiên gọn mỗi ngày" lon="Thói quen tốt" />
            <Cot x={120} y={180} w={1680} gap={10}>
              {hang(at(14, 'mỗi'), TEAL, '1️⃣', 'Mỗi việc một phiên')}
              {hang(at(14, 'xong'), BLU, '💾', 'Xong chặng: commit rồi /compact')}
              {hang(at(14, 'việc', 1), TIM, '🤖', 'Việc đọc nhiều file giao cho subagent', 'Phiên chính chỉ nhận bản tóm tắt')}
              {hang(at(14, 'không'), CAM, '🚫', 'Không yêu cầu “đọc toàn bộ dự án”')}
              {hang(at(14, 'tắt'), RED, '🔌', 'Tắt máy chủ MCP không dùng')}
            </Cot>
            <TuMoi a={at(14, 'mcp', 1)} tu="MCP" nghia="Cách nối Claude với công cụ bên ngoài" x={120} y={700} w={1680} />
          </Scene>

          {/* 15 áp dụng */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', '/context xem ngữ cảnh đi đâu', at(15, 'chạy')], ['2', 'Xong chặng: commit rồi /compact', at(15, 'xong')], ['3', 'Đổi việc: /clear', at(15, 'đổi')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Sửa một file rồi tua lại', 'Esc Esc → Restore code → git diff sạch', at(16, 'một')], ['So Messages', '/context trước và sau /compact', at(16, 'hai', 2)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(16, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Lệnh tùy chỉnh và skills</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(16, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh /context lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
