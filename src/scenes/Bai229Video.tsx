// Video Thực chiến lập trình với Claude Code 29 (09/12/2026): "Remote Control: tiếp tục phiên Claude Code từ điện thoại", theo KICH-BAN-BAI-229.md. Bài cuối khóa.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Bài không có ảnh; chữ trợ giúp lấy từ Claude Code 2.1.314 ngày 09/12/2026.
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
import {BLU, CAM, RED, TEAL, The, TIM} from './Kho';
import {Cot, Giua, Hang, Hien, Lenh, Tieu, TuMoi} from './KhungUD';
import {Code, dong, Term} from './KhungCC';
import voJ from '../vo229.json';
import tlJ from '../timeline229.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Là gì', 1, 5], ['Bật lên', 6, 8], ['Từ điện thoại', 9, 13], ['Lưu ý', 14, 16], ['Tự làm', 17, 18]] as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai229Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const T4 = dong([
    [at(4, 'chữ'), '$ claude remote-control --help', 'cmd'],
    [at(4, 'chữ') + 30, 'Remote Control - Control local sessions from claude.ai/code', 'dim'],
    [at(4, 'chữ') + 30, 'or the Claude mobile app', 'dim'],
    [at(4, 'claude'), 'Claude and its commands run on this computer; claude.ai and', 'ok'],
    [at(4, 'claude'), 'the app only show the session. Keep this computer awake and', 'ok'],
    [at(4, 'claude'), 'this command running, or the session stops.', 'ok'],
  ]);
  const T8 = dong([
    [at(8, 'chữ'), '$ claude --help', 'cmd'],
    [at(8, 'chữ') + 20, '--remote-control [name]   Start an interactive session with Remote', 'ok'],
    [at(8, 'chữ') + 20, '                          Control enabled (optionally named)', 'ok'],
  ]);
  const T16 = dong([
    [at(16, 'chạy') + 10, '$ claude remote-control --help', 'cmd'],
    [at(16, 'tùy'), '--spawn <mode>   Spawn mode: same-dir, worktree, session (default: same-dir)', 'ok'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 29 · Tính năng mới</Nho><H1 size={48}>Remote Control: tiếp tục phiên Claude Code từ điện thoại</H1></div>
            <Hang y={300} gap={20}>
              {([['💻', 'Giao việc dài trên máy tính', at(1, 'giao')], ['📱', 'Theo dõi, trả lời từ điện thoại', at(1, 'theo')], ['🔔', 'Nhận thông báo khi xong', at(1, 'nhận')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'khoảng')} x={960} y={560} c={TEAL} size={32}>⏱️ Khoảng 25 phút</Vien>
          </Scene>

          {/* 2 chuẩn bị */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Chuẩn bị" lon="Ba thứ cần có" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(2, 'gói'), TEAL, '💳', 'Gói Pro trở lên', 'Khóa API không dùng được Remote Control')}
              {hang(at(2, 'ứng'), BLU, '📱', 'Ứng dụng Claude trên điện thoại', 'Đăng nhập cùng tài khoản với Claude Code')}
              {hang(at(2, 'dự'), CAM, '🧁', 'Dự án Tiệm bánh, nhánh riêng')}
            </Cot>
            <TuMoi a={at(2, 'khóa', 1)} tu="Khóa API" nghia="Chuỗi bí mật để gọi Claude bằng chương trình, tính tiền theo lượng dùng" x={120} y={560} w={1680} />
          </Scene>

          {/* 3 là gì */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Là gì" lon="Remote Control" />
            <Hang x={120} y={210} gap={20}>
              {([['💻', 'Phiên Claude Code chạy trên máy bạn', at(3, 'remote')], ['📱', 'claude.ai/code · ứng dụng Claude trên điện thoại', at(3, 'hoặc')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={[TEAL, BLU][i]} n={e} t={t} size={30} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Cot x={120} y={380} w={1680} gap={12}>
              {hang(at(3, 'điện', 1), TIM, '🪟', 'Điện thoại chỉ là cửa sổ nhìn vào phiên')}
              {hang(at(3, 'mã'), TEAL, '⚙', 'Mã vẫn chạy trên máy bạn', 'Dùng file, MCP, cấu hình của máy bạn')}
              {hang(at(3, 'vì'), RED, '🔌', 'Máy tính phải bật, tiến trình claude còn chạy')}
            </Cot>
          </Scene>

          {/* 4 ví dụ, chữ trợ giúp */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Ví dụ" lon="Camera và loa ở cửa hàng" />
            <Cot x={120} y={215} w={700} gap={12}>
              {hang(at(4, 'giống'), CAM, '📷', 'Đi vắng vẫn nhìn, nói được với nhân viên')}
              {hang(at(4, 'nhưng'), TEAL, '🏪', 'Việc vẫn làm tại cửa hàng')}
            </Cot>
            <Term x={880} y={210} w={960} h={330} title="Claude Code 2.1.314 · trợ giúp lệnh · 09/12/2026 (trích)" lines={T4} from={at(4, 'chữ')} size={22} />
          </Scene>

          {/* 5 ba cách */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="So sánh" lon="Ba cách làm việc khi vắng mặt" />
            <Cot x={120} y={205} w={1680} gap={10}>
              {hang(at(5, 'remote'), TEAL, '💻', 'Remote Control · chạy trên máy bạn', 'Đang làm dở, muốn theo dõi tiếp từ chỗ khác')}
              {hang(at(5, 'phiên'), BLU, '☁', 'Phiên Cloud · chạy trên máy của Anthropic', 'Giao việc mới, tắt máy được')}
              {hang(at(5, 'tác'), CAM, '⏰', 'Tác vụ theo lịch · máy bạn hoặc cloud', 'Việc lặp lại, ví dụ rà soát mỗi sáng')}
            </Cot>
          </Scene>

          {/* 6 kiểm điều kiện */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 0" lon="Kiểm điều kiện" />
            <Lenh a={at(6, 'gõ')} t="/status" x={120} y={215} w={560} size={36} />
            <Cot x={740} y={205} w={1100} gap={12}>
              {hang(at(6, 'xem'), TEAL, '✓', 'Tài khoản claude.ai, gói Pro trở lên', 'Không phải khóa API')}
              {hang(at(6, 'trên'), BLU, '📱', 'Điện thoại: đăng nhập cùng tài khoản')}
              {hang(at(6, 'chưa'), TIM, '▦', '/mobile: mã QR tới trang tải ứng dụng')}
              {hang(at(6, 'gói'), CAM, '🏢', 'Team, Enterprise: chủ tổ chức bật trước', 'Trong phần quản trị Claude Code')}
            </Cot>
          </Scene>

          {/* 7 bật */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 1 · trong thư mục tiem-banh, đang ở phiên claude" lon="Bật cho phiên đang làm" />
            <Lenh a={at(7, 'gõ')} t="/remote-control Tiem banh" x={120} y={220} w={1680} size={36} />
            <Cot x={120} y={380} w={1680} gap={12}>
              {hang(at(7, 'lần'), CAM, '1', 'Lần đầu: hộp xác nhận → Enable Remote Control')}
              {hang(at(7, 'gõ', 1), BLU, '2', 'Gõ lệnh lần nữa: bảng trạng thái có link và mã QR')}
              {hang(at(7, 'kết'), TEAL, '✓', 'Chân ô nhập hiện dấu báo Remote Control đang bật')}
            </Cot>
          </Scene>

          {/* 8 cách khác */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Cách khác" lon="Mở phiên mới đã bật sẵn" />
            <Lenh a={at(8, 'mở')} t='claude --remote-control "Tiem banh"' x={120} y={220} w={1680} size={36} />
            <Term x={120} y={370} w={1680} h={190} title="Claude Code 2.1.314 · trợ giúp lệnh · 09/12/2026 (trích)" lines={T8} from={at(8, 'chữ')} size={24} />
            <Vien at={at(8, 'trong')} x={960} y={650} c={TIM} size={30}>🖥 Tab Code của Claude Desktop, VS Code: cũng gõ /remote-control</Vien>
          </Scene>

          {/* 9 điện thoại */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2" lon="Mở phiên trên điện thoại" />
            <Cot x={120} y={210} w={1680} gap={12}>
              {hang(at(9, 'quét'), BLU, '▦', 'Quét mã QR')}
              {hang(at(9, 'hoặc'), TIM, '📱', 'Hoặc: ứng dụng Claude → Code → phiên “Tiem banh”')}
              {hang(at(9, 'biểu'), TEAL, '🟢', 'Máy tính có chấm xanh: đang trực tuyến')}
              {hang(at(9, 'kết'), TEAL, '✓', 'Điện thoại hiện đúng cuộc trò chuyện đang có trên Terminal')}
            </Cot>
          </Scene>

          {/* 10 thông báo */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3" lon="Bật thông báo về điện thoại" />
            <Lenh a={at(10, 'gõ')} t="/config" x={120} y={215} w={500} size={34} />
            <Cot x={120} y={370} w={1680} gap={10}>
              {hang(at(10, 'push'), CAM, '🔔', 'Push when actions required', 'Khi Claude cần bạn cho phép hoặc trả lời')}
              {hang(at(10, 'push', 1), TEAL, '🔔', 'Push when Claude decides', 'Claude tự báo, ví dụ xong việc dài')}
              {hang(at(10, 'trên'), BLU, '📱', 'Điện thoại: cho phép ứng dụng Claude gửi thông báo')}
              {hang(at(10, 'nếu'), RED, '!', 'Còn báo “No mobile registered”?', 'Mở ứng dụng trên điện thoại một lần để làm mới')}
            </Cot>
            <TuMoi a={at(10, 'push', 2)} tu="Push" nghia="Thông báo đẩy, hiện ngay trên màn hình điện thoại" x={680} y={195} w={1160} />
          </Scene>

          {/* 11 việc dài */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4" lon="Giao việc dài có điểm dừng" />
            <Code x={120} y={210} w={1680} file="Việc dài có điểm dừng" from={at(11, 'prompt')} size={27}
              lines={['Viết thêm test cho toàn bộ src/lib, chạy npm test sau mỗi file.', 'Trước khi sửa mã nguồn (không phải test) thì hỏi tôi.', 'Xong hết thì báo tôi qua thông báo.']}
              hl={[[1, 1, at(11, 'viết')], [2, 2, at(11, 'trước'), 'rgba(255,123,114,0.25)'], [3, 3, at(11, 'xong')]]} />
            <Vien at={at(11, 'trước')} x={960} y={500} c={RED} size={30}>✋ Điểm dừng: hỏi bạn trước khi sửa mã nguồn</Vien>
            <Vien at={at(11, 'xong')} x={960} y={590} c={TEAL} size={30}>🔔 Xong thì báo qua thông báo</Vien>
          </Scene>

          {/* 12 trả lời từ xa */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Rời máy tính" lon="Trả lời từ điện thoại" />
            <Hang x={120} y={215} gap={20}>
              {([['🔔', 'Điện thoại báo: Claude cần cho phép', at(12, 'khi')], ['🔍', 'Xem diff trước khi đồng ý', at(12, 'xem')], ['✓', 'Terminal trên máy cũng thấy · có thông báo xong', at(12, 'kết')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={[CAM, BLU, TEAL][i]} n={e} t={t} size={28} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(12, 'diff', 1)} tu="Diff" nghia="Bản liệt kê các dòng đã thêm, bớt giữa hai phiên bản" x={120} y={470} w={1680} />
          </Scene>

          {/* 13 tắt */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 5" lon="Tắt đúng cách" />
            <Lenh a={at(13, 'gõ')} t="/remote-control → ngắt kết nối" x={120} y={220} w={1100} size={34} />
            <Cot x={120} y={370} w={1680} gap={12}>
              {hang(at(13, 'phiên'), TEAL, '💻', 'Phiên trên máy vẫn tiếp tục')}
              {hang(at(13, 'chỉ'), CAM, '🪟', 'Chỉ cửa sổ từ xa bị đóng')}
              {hang(at(13, 'kết'), TEAL, '✓', 'Điện thoại báo đã ngắt · Terminal vẫn làm việc bình thường')}
            </Cot>
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Hiểu lầm thường gặp" lon="Ba câu đừng tin" />
            <Cot x={120} y={210} w={1680} gap={12}>
              {hang(at(14, 'remote'), RED, '✗', '“Chạy trên mây nên tắt máy được”', 'Tắt máy, đóng Terminal: phiên ngoại tuyến tới khi bật lại')}
              {hang(at(14, 'dùng'), CAM, '✗', '“Dùng khóa API cũng được”', 'Cần tài khoản claude.ai gói trả phí')}
              {hang(at(14, 'link'), BLU, '✗', '“Ai có link phiên là điều khiển được máy tôi”', 'Phiên gắn với tài khoản bạn · vẫn giữ quyền hỏi trước')}
            </Cot>
          </Scene>

          {/* 15 mẹo ảnh, SSH */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Mẹo chuyên gia" lon="Gửi ảnh, và làm trên máy chủ" />
            <Cot x={120} y={210} w={1680} gap={12}>
              {hang(at(15, 'mẹo'), TEAL, '📸', 'Chụp lỗi giao diện trên điện thoại', 'Đính kèm thẳng vào phiên, Claude nhận như tin nhắn')}
              {hang(at(15, 'mẹo', 1), BLU, '🖧', 'Máy chủ qua SSH: chạy claude trong tmux hoặc screen', 'Phiên còn sống khi ngắt SSH')}
            </Cot>
            <TuMoi a={at(15, 'ssh', 2)} tu="SSH" nghia="Cách gõ lệnh trên một máy khác qua mạng" x={120} y={450} w={820} />
            <TuMoi a={at(15, 'tmux', 1)} tu="tmux, screen" nghia="Giữ cửa sổ lệnh chạy tiếp khi bạn ngắt kết nối" x={980} y={450} w={820} />
          </Scene>

          {/* 16 nhiều phiên */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Mẹo chuyên gia" lon="Nhiều phiên cùng lúc" />
            <Lenh a={at(16, 'chạy')} t="claude remote-control --spawn worktree" x={120} y={220} w={1680} size={36} />
            <Term x={120} y={360} w={1680} h={150} title="Claude Code 2.1.314 · trợ giúp lệnh · 09/12/2026 (trích)" lines={T16} from={at(16, 'chạy') + 10} size={24} />
            <TuMoi a={at(16, 'worktree', 2)} tu="Worktree" nghia="Một bản làm việc riêng của cùng kho git, nằm ở thư mục khác" x={120} y={560} w={1680} />
          </Scene>

          {/* 17 áp dụng */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>việc của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Việc hay ngồi chờ: bật Remote Control và thông báo', at(17, 'việc', 1)], ['2', 'Viết sẵn “trước khi … thì hỏi tôi”', at(17, 'viết')], ['3', 'Không cần máy bạn: cân nhắc phiên Cloud', at(17, 'việc', 3)]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 18 đến lượt bạn, kết khóa */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Bật Remote Control cho một việc dài', 'Trả lời một lần xin phép từ điện thoại', at(18, 'một')], ['Viết câu “trước khi … thì hỏi tôi”', 'Cho dự án của bạn', at(18, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(18, 'đây')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={40} c={U.teal}>Bài cuối của khóa · Cảm ơn bạn đã học đến đây</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'đây'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Chữ trợ giúp lấy từ Claude Code 2.1.314 ngày 09/12/2026, đã rút gọn; màn hình điện thoại chỉ mô tả bằng chữ.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
