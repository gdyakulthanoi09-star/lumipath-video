// Video Thực chiến lập trình với Claude Code 1 (09/12/2026): "Giới thiệu khóa học", theo KICH-BAN-BAI-201.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Ảnh lộ trình của bài.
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
import {Anh, card, Cot, Giua, Hang, Hien, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo201.json';
import tlJ from '../timeline201.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Claude Code', 1, 3], ['Ba thay đổi', 4, 6], ['Lộ trình', 7, 9], ['Nguyên tắc', 10, 11], ['Chuẩn bị', 12, 14], ['Tự làm', 15, 17]] as const;

/** Thẻ "Từ … sang …" cho ba thay đổi. */
const DoiCach: React.FC<{a: number; b: number; tu: string; sang: string; c: string}> = ({a, b, tu, sang, c}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 160, top: 210, width: 1600, display: 'flex', alignItems: 'center', gap: 30}}>
      <div style={{...card, flex: 1, padding: '30px 34px', opacity: V(f, a), borderLeft: '10px solid #9aa5b1'}}><Nho size={26}>Trước đây</Nho><div style={{fontFamily: FONT, fontSize: 38, fontWeight: 700, color: '#6b7685', marginTop: 8}}>{tu}</div></div>
      <span style={{fontSize: 60, color: '#9aa5b1', opacity: V(f, b)}}>→</span>
      <div style={{...card, flex: 1, padding: '30px 34px', opacity: V(f, b), borderLeft: `10px solid ${c}`}}><Nho size={26} c={c}>Bây giờ</Nho><div style={{fontFamily: FONT, fontSize: 38, fontWeight: 800, color: U.ink, marginTop: 8}}>{sang}</div></div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai201Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 1 · Thực chiến lập trình với Claude Code</Nho><H1 size={60}>Giới thiệu khóa học</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'mọi')} c={BLU} size={34}>🙋 Mọi người, kể cả người chưa biết code</Dau></div>
            <Hang y={390} gap={24}>
              {([['📚', 'Khóa này dạy gì'], ['🗺️', 'Đi theo lộ trình nào'], ['🎒', 'Cần chuẩn bị gì']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(1, 'sau') + i * 14} flex><The a={at(1, 'sau') + i * 14} c={ACC[i]} n={e} t={t} size={34} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 2 Claude Code là gì */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Khái niệm · công cụ lập trình của Anthropic" lon="Claude Code" />
            <Hang x={120} y={230} gap={16}>
              {([['🔎', 'Tìm hiểu mã nguồn', at(2, 'tìm')], ['✏️', 'Sửa file', at(2, 'sửa')], ['⌨️', 'Chạy lệnh', at(2, 'chạy')], ['✅', 'Kiểm tra kết quả', at(2, 'kiểm')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={32} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(2, 'ngay')} x={960} y={480} c={TEAL} size={32}>Làm ngay trong dự án của bạn</Vien>
          </Scene>

          {/* 3 việc lặp lại */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Khóa nhắm vào" lon="Việc lặp lại tốn thời gian" />
            <Cot x={160} y={190} w={1600} gap={10}>
              {([['🧱', 'Viết mã khung', at(3, 'viết')], ['🔎', 'Tìm trong dự án lớn', at(3, 'tìm')], ['🔁', 'Sửa hàng loạt chỗ gọi hàm', at(3, 'sửa')], ['🟥', 'Sửa test đỏ', at(3, 'sửa', 1)], ['📏', 'Chuẩn hóa quy tắc cho cả đội', at(3, 'chuẩn')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={30} style={{padding: '12px 24px'}} /></Hien>
              ))}
            </Cot>
            <TuMoi a={at(3, 'test', 1)} tu="Test đỏ" nghia="Bài kiểm tra tự động đang báo lỗi" x={160} y={760} w={1600} />
          </Scene>

          {/* 4–6 ba thay đổi */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Thay đổi 1/3" lon="AI làm, bạn duyệt" />
            <DoiCach a={at(4, 'trước')} b={at(4, 'giờ')} tu="Bạn viết, AI gợi ý từng dòng" sang="Giao việc kèm tiêu chí xong; Claude tự tìm, sửa, chạy test" c={TEAL} />
          </Scene>
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Thay đổi 2/3" lon="Quy chuẩn chạy tự động" />
            <DoiCach a={at(5, 'quy')} b={at(5, 'mà')} tu="Quy chuẩn nằm trong đầu từng người" sang="Quy chuẩn chạy tự động bằng hooks" c={TIM} />
            <TuMoi a={at(5, 'hook')} tu="Hook" nghia="Đoạn lệnh tự chạy ở thời điểm cố định, ví dụ ngay trước khi Claude sửa file" x={160} y={520} w={1600} />
          </Scene>
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Thay đổi 3/3" lon="Cả đội dùng chung" />
            <DoiCach a={at(6, 'mỗi')} b={at(6, 'chuyển')} tu="Mỗi người dùng AI một kiểu" sang="CLAUDE.md, lệnh tùy chỉnh, skills lưu trong kho mã" c={BLU} />
            <TuMoi a={at(6, 'claude.md', 1)} tu="CLAUDE.md" nghia="File ghi chú cho Claude về dự án, Claude đọc mỗi khi mở phiên" x={160} y={520} w={1600} />
          </Scene>

          {/* 7 lộ trình 1–2 */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Sáu phần, phần sau xây trên phần trước" lon="Lộ trình" />
            <Anh src="bai201/01-lo-trinh-khoa-hoc.webp" a={st(7) + 6} x={260} y={190} w={1400} h={470} iw={1400} />
            <Hang x={160} y={690} gap={20}>
              <Hien a={at(7, 'phần', 3)} flex><The a={at(7, 'phần', 3)} c={ACC[0]} n="1" t="Làm quen" s="Vòng lặp, công cụ, cài đặt, dự án thực hành" size={30} ss={22} /></Hien>
              <Hien a={at(7, 'phần', 4)} flex><The a={at(7, 'phần', 4)} c={ACC[1]} n="2" t="Giao việc, giữ ngữ cảnh" s="CLAUDE.md, ảnh chụp, chế độ quyền, bốn nhịp" size={30} ss={22} /></Hien>
            </Hang>
          </Scene>

          {/* 8 lộ trình 3–4 */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Lộ trình" lon="Mở rộng và kiểm soát" />
            <Hang x={120} y={210} gap={20}>
              <Hien a={at(8, 'phần')} flex><The a={at(8, 'phần')} c={ACC[2]} n="3" t="Mở rộng" s="Lệnh tùy chỉnh, skills, MCP, subagent" size={34} ss={24} style={{minHeight: 150}} /></Hien>
              <Hien a={at(8, 'phần', 1)} flex><The a={at(8, 'phần', 1)} c={ACC[3]} n="4" t="Kiểm soát bằng hooks" s="Chặn bí mật, test tự động, gỡ lỗi hook" size={34} ss={24} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(8, 'mcp', 1)} b={at(8, 'subagent', 1) - 6} tu="MCP" nghia="Cách nối Claude với công cụ bên ngoài" x={120} y={440} w={1680} />
            <TuMoi a={at(8, 'subagent', 1)} tu="Subagent" nghia="Trợ lý phụ làm riêng một việc" x={120} y={440} w={1680} />
          </Scene>

          {/* 9 lộ trình 5–6 */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Lộ trình" lon="Làm nhóm và áp dụng" />
            <Hang x={120} y={210} gap={20}>
              <Hien a={at(9, 'phần')} flex><The a={at(9, 'phần')} c={ACC[0]} n="5" t="Làm nhóm" s="GitHub, Code Review, worktree, Agent SDK" size={32} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(9, 'phần', 1)} flex><The a={at(9, 'phần', 1)} c={ACC[1]} n="6" t="Tổng kết" s="Kế hoạch 30-60-90 ngày" size={32} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(9, 'thêm')} flex><The a={at(9, 'thêm')} c={CAM} n="+" t="Dự án (tùy chọn)" s="Mini CRM, từ issue đến pull request…" size={32} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(9, 'worktree', 1)} tu="Worktree" nghia="Bản sao làm việc riêng của cùng một kho mã" x={120} y={440} w={1680} />
          </Scene>

          {/* 10–11 nguyên tắc */}
          <Scene from={st(10)} to={en(11)}>
            <Tieu a={st(10) + 4} nho="Xuyên suốt khóa" lon="Bốn nguyên tắc" />
            {([['🧠', 'Ngữ cảnh quyết định chất lượng', '', at(10, 'một')], ['🔍', 'Kiểm tra, đừng tin suông', 'Xem diff, chạy test, commit thường xuyên', at(10, 'hai')], ['📄', 'Prompt là mã', 'CLAUDE.md là cấu hình', at(11, 'ba')], ['🎯', 'Tự động hóa chỗ đau', 'Làm tay vài lần rồi mới đóng gói', at(11, 'bốn')]] as const).map(([e, t, s2, a], i) => (
              <TheTo key={t} x={120 + i * 427} y={200} w={400} h={390} from={a} a={a} c={ACC[i % ACC.length]} e={e} t={t} s={s2} size={32} es={76} />
            ))}
            <TuMoi a={at(10, 'diff', 1)} b={st(11) - 4} tu="Diff" nghia="Phần mã bị thay đổi: dòng thêm và dòng xóa" x={120} y={640} w={1680} />
          </Scene>

          {/* 12 chuẩn bị 1 */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Cần chuẩn bị" lon="Gói Claude và máy tính" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(12, 'gói')}><The a={at(12, 'gói')} c={BLU} n="💳" t="Gói có Claude Code" s="Pro, Max, Ultra, Team, Enterprise hoặc Console" size={32} ss={26} /></Hien>
              <Hien a={at(12, 'free')}><The a={at(12, 'free')} c={RED} n="✗" t="Gói Free không dùng được" size={32} /></Hien>
              <Hien a={at(12, 'máy')}><The a={at(12, 'máy')} c={TEAL} n="💻" t="macOS 13+, Windows 10 (1809)+, hoặc Linux phổ biến" s="RAM từ 4 GB" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 13 chuẩn bị 2 */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Cần chuẩn bị" lon="Công cụ và một dự án thật" />
            <Hang x={120} y={210} gap={20}>
              <Hien a={at(13, 'git')} flex><The a={at(13, 'git')} c={TIM} n="🧰" t="Git, Node.js 22+" s="Cho dự án mẫu, bài hooks, GitHub" size={34} ss={24} style={{minHeight: 150}} /></Hien>
              <Hien a={at(13, 'và', 1)} flex><The a={at(13, 'và', 1)} c={TEAL} n="📁" t="Một dự án thật" s="Của bạn, hoặc dự án mẫu Tiệm bánh" size={34} ss={24} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(13, 'vì')} x={960} y={480} c={CAM} size={30}>Tìm kiếm, lập kế hoạch, hooks chỉ thấy rõ trên dự án đủ lớn</Vien>
          </Scene>

          {/* 14 chi phí */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Giá tháng 11/2026" lon="Chi phí" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(14, 'pro')}><The a={at(14, 'pro')} c={BLU} n="💳" t="Pro 20 USD/tháng" s="17 USD/tháng nếu trả năm · đủ cho hầu hết bài" size={34} ss={26} /></Hien>
              <Hien a={at(14, 'có')}><The a={at(14, 'có')} c={CAM} n="➕" t="Có thể phát sinh" s="Phút chạy GitHub Actions, Code Review của Anthropic, khóa API" size={34} ss={26} /></Hien>
              <Hien a={at(14, 'các')}><The a={at(14, 'các')} c={TEAL} n="🧾" t="Tách riêng với Gói VIP của Lumipath" size={34} /></Hien>
            </Cot>
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(15, 'claude')}><The a={at(15, 'claude')} c={RED} n="✗" t="“Claude Code thay lập trình viên”" s={f >= at(15, 'sai') ? 'Claude làm, bạn duyệt và chịu trách nhiệm' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'bắt')}><The a={at(15, 'bắt')} c={RED} n="✗" t="“Bắt đầu bằng việc khó nhất”" s={f >= at(15, 'sai', 1) ? 'Bắt đầu bằng việc có test kiểm được' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(15, 'tự')}><The a={at(15, 'tự')} c={RED} n="✗" t="“Tự động hóa càng sớm càng tốt”" s={f >= at(15, 'sai', 2) ? 'Làm tay vài lần trước' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>bạn</span></Giua>
            <Hang x={120} y={200} gap={20}>
              <Hien a={at(16, 'liệt')} flex><The a={at(16, 'liệt')} c={BLU} n="1" t="Liệt kê 5–8 việc mỗi tuần" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(16, 'rồi')} flex><The a={at(16, 'rồi')} c={TIM} n="2" t="Nhờ Claude (bản chat) xếp hạng" s="Tốn bao lâu · kiểm tự động được không" size={32} ss={24} style={{minHeight: 130}} /></Hien>
              <Hien a={at(16, 'chọn')} flex><The a={at(16, 'chọn')} c={TEAL} n="3" t="Chọn 3 việc giao trước" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 120, top: 430, width: 1680, opacity: V(f, at(16, 'xếp'))}}><div style={{...card, padding: '22px 30px', borderLeft: `10px solid ${TIM}`, fontFamily: FONT, fontSize: 26, lineHeight: 1.5, color: U.ink}}>
              <Nho size={22} c={TIM}>Prompt mẫu trong bài</Nho>
              Tôi đang làm dự án [mô tả ngắn: website bán hàng, công cụ quản lý đơn, báo cáo tự động…]. Đây là những việc tôi làm mỗi tuần: [liệt kê 5–8 việc]. Xếp các việc theo 2 tiêu chí: tốn thời gian bao nhiêu, kết quả kiểm tra tự động được không. Chọn 3 việc nên giao cho Claude Code trước…
            </div></div>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Đo trước khi dùng', 'Ghi thời gian 3 việc lặp lại, so sau 30 ngày', at(17, 'một')], ['Một dự án thí điểm', 'Chọn dự án có test sẵn', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: Claude Code làm việc thế nào</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. GitHub là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
