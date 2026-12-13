// Video Làm ứng dụng 8 (06/12/2026): "Plugin, skill và kiểm thử tự động", theo KICH-BAN-BAI-308.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Hình: 2 ảnh chụp thật của bài (public/bai308) và thẻ chữ; lời giao việc đúng như bài.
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
import {Anh, BaNhip, card, Cot, Giua, Hang, Hien, Hl, Loi, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo308.json';
import tlJ from '../timeline308.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 4], ['Skill tự kiểm', 5, 8], ['Cài Playwright', 9, 13], ['Bấm thử', 14, 18], ['Tự làm', 19, 22]] as const;
const A = (n: string) => 'bai308/' + n + '.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai308Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 8 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Plugin, skill và kiểm thử tự động</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260}}><Dau a={at(1, 'trợ')} c={BLU} size={34}>✅ Đã có trợ lý kiem-thu · máy có Node.js</Dau></div>
            <Hang y={400} gap={30}>
              {([['🧾', 'Skill: Claude tự kiểm trước khi báo xong', at(1, 'skill'), TEAL], ['🤖', 'Playwright: Claude tự mở trình duyệt bấm thử', at(1, 'playwright'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
          </Scene>

          {/* 2–3 khái niệm */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="Khái niệm 1" e="🧾" ten="Skill" muc={[['Bộ hướng dẫn Claude tự lấy ra dùng khi việc khớp', at(2, 'skill')], ['Thư mục trong .claude/skills, có file SKILL.md; dòng mô tả nói rõ khi nào dùng', at(2, 'cách')], ['Việc lần nào cũng phải kiểm: danh sách tự kiểm trước khi báo xong', at(2, 'áp')]]} />
          </Scene>
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 2" e="🧩" ten="Plugin" muc={[['Gói cài đặt: có thể chứa skill, trợ lý, máy chủ MCP', at(3, 'plugin')], ['Gõ /plugin để tìm và cài', at(3, 'cách')], ['Cài Playwright để Claude bấm thử ứng dụng thật', at(3, 'áp')]]} />
            <TuMoi a={at(3, 'mcp', 1)} tu="MCP" nghia="Chuẩn nối Claude Code với công cụ bên ngoài, như ổ cắm điện chuẩn: phích đúng chuẩn là cắm được" x={120} y={700} w={1680} />
          </Scene>

          {/* 4 so sánh */}
          <Scene from={st(4)} to={en(4)}>
            <Giua a={st(4) + 4}>Lệnh · skill · <span style={{color: TEAL}}>plugin</span></Giua>
            {([['⚡', 'Lệnh tùy chỉnh', 'Lời dặn lưu sẵn · thường do bạn gõ /tên-lệnh', BLU, at(4, 'lệnh')], ['🧾', 'Skill', 'Thư mục hướng dẫn, kèm file mẫu · Claude tự dùng, bạn cũng gõ được', TEAL, at(4, 'skill')], ['🧩', 'Plugin', 'Gói cài một lần là chạy', TIM, at(4, 'plugin')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(4) + 4} a={a} c={c} e={e} t={t} s={s2} size={42} es={80} />
            ))}
            <div style={{position: 'absolute', left: 160, top: 680, width: 1600}}><Hien a={at(4, 'theo')}><The a={at(4, 'theo')} c={CAM} n="📘" t="Tài liệu chính thức: lệnh tùy chỉnh nay xếp vào nhóm skill" s="File lệnh cũ vẫn chạy" size={32} ss={26} /></Hien></div>
          </Scene>

          {/* 5 đường dẫn skill */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1" lon="Tạo skill tự kiểm" />
            <Vien at={at(5, 'lần')} x={960} y={300} c={TEAL} size={36}>Lần nào sửa xong Claude cũng tự kiểm, không phải gõ lệnh</Vien>
            <div style={{position: 'absolute', left: 160, top: 420}}><Phim a={at(5, 'nhờ')} k=".claude/skills/tu-kiem-truoc-khi-bao-xong/SKILL.md" t="" c={TIM} size={36} /></div>
          </Scene>

          {/* 6 nội dung skill */}
          <Scene from={st(6)} to={en(6)}>
            <Loi a={st(6) + 4} x={100} y={60} w={1720} size={25} nhan="📄 .claude/skills/tu-kiem-truoc-khi-bao-xong/SKILL.md (đúng như bài)" noi={7} na={at(6, 'khóa')} dong={['---', 'name: tu-kiem-truoc-khi-bao-xong', 'description: Danh sách tự kiểm của Vườn nhà mình. Dùng mỗi khi vừa sửa index.html, style.css, app.js hoặc cay-canh.json, trước khi báo là đã xong.', '---', 'Trước khi báo xong, tự kiểm:', '1. Không thêm thư viện hay file cấu hình mới khi chưa được đồng ý.', '2. Chữ mới là tiếng Việt có dấu.', '3. Khóa localStorage "vuon-nha-minh:cay" và cấu trúc cây không đổi.', '4. Nếu sửa cay-canh.json: vẫn là JSON hợp lệ, không cây nào tự đổi sang "da-kiem".', '5. Nếu có công cụ trình duyệt Playwright: mở ứng dụng qua localhost, bấm thử chức năng vừa sửa.', 'Báo cáo: đã làm gì; từng mục Đạt / Không đạt / Chưa kiểm được; việc người dùng nên tự bấm thử.']} />
            <TuMoi a={at(6, 'khóa', 1)} tu="Khóa lưu (localStorage)" nghia="Cái tên ứng dụng dùng để cất lịch tưới trong trình duyệt. Đổi tên là mất dữ liệu" x={100} y={760} w={1720} />
          </Scene>

          {/* 7 description */}
          <Scene from={st(7)} to={en(7)}>
            <Giua a={st(7) + 4}>Dòng <span style={{color: TEAL}}>description</span> quan trọng nhất</Giua>
            <Hang x={160} y={210} gap={34}>
              <Hien a={at(7, 'viết')} flex><The a={at(7, 'viết')} c={RED} n="✗" t="Mơ hồ" s="“Kiểm tra ứng dụng”: Claude không biết lúc nào dùng" size={36} ss={28} /></Hien>
              <Hien a={at(7, 'ở')} flex><The a={at(7, 'ở')} c={TEAL} n="✓" t="Rõ lúc dùng" s="“Mỗi khi vừa sửa 4 file… trước khi báo là đã xong”" size={36} ss={28} /></Hien>
            </Hang>
            <Vien at={at(7, 'phần')} x={960} y={560} c={BLU} size={34}>Phần thân chỉ nạp khi dùng: viết dài cũng không tốn chỗ</Vien>
          </Scene>

          {/* 8 kết quả đúng */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Kết quả đúng" lon="Claude báo theo danh sách tự kiểm" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <Phim a={at(8, 'thoát')} k="/exit → claude" t="mở lại để nạp skill" c={BLU} size={36} />
              <Phim a={at(8, 'nhờ')} k="Đổi màu nút Thêm" t="một chi tiết nhỏ" c={TIM} size={36} />
            </Cot>
            <Hang x={160} y={480} gap={24}>
              {([['Đạt', TEAL], ['Không đạt', RED], ['Chưa kiểm được', CAM]] as const).map(([t, c]) => (
                <Hien key={t} a={at(8, 'cuối')} flex><The a={at(8, 'cuối')} c={c} t={t} size={36} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 9 Playwright */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2" lon="Playwright: Claude bấm thử như người thật" />
            <Hang x={160} y={220} gap={22}>
              {([['🌐', 'Mở trang', at(9, 'mở')], ['⌨️', 'Gõ chữ', at(9, 'gõ')], ['👆', 'Bấm nút', at(9, 'bấm')], ['📸', 'Chụp ảnh', at(9, 'chụp')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={36} /></Hien>
              ))}
            </Hang>
            <Vien at={at(9, 'có')} x={960} y={440} c={TEAL} size={34}>Thật sự bấm thử, thay vì chỉ đọc lại mã</Vien>
            <TuMoi a={at(9, 'npx', 1)} tu="npx" nghia="Công cụ đi cùng Node.js, tự tải và chạy chương trình nhỏ khi cần" x={160} y={560} w={1600} />
          </Scene>

          {/* 10 hai cách cài */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Cài plugin" lon="Hai cách" />
            <Cot x={160} y={210} w={1600} gap={20}>
              <Hien a={at(10, 'một')}><The a={at(10, 'một')} c={BLU} n="1" t="/plugin → thẻ Discover → gõ playwright → chọn → chọn phạm vi" size={34} ss={28} /></Hien>
              <Hien a={at(10, 'hai')}><The a={at(10, 'hai')} c={TIM} n="2" t="/plugin install playwright@claude-plugins-official" s="Cài ngay ở phạm vi user, cho mọi dự án" size={34} ss={28} /></Hien>
            </Cot>
            <Vien at={at(10, 'từ')} x={960} y={600} c={TEAL} size={30}>Từ Claude Code 2.1.339: phiên đang mở tự nạp plugin, không cần /reload-plugins</Vien>
          </Scene>

          {/* 11 ba phạm vi */}
          <Scene from={st(11)} to={en(11)}>
            <Giua a={st(11) + 4}>Ba <span style={{color: TEAL}}>phạm vi cài</span></Giua>
            {([['💻', 'user scope', 'Mọi dự án trên máy bạn', BLU, at(11, 'install')], ['👥', 'project scope', 'Mọi người cùng làm dự án này', TEAL, at(11, 'project')], ['📁', 'local scope', 'Chỉ bạn, chỉ dự án này', TIM, at(11, 'local')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={380} from={st(11) + 4} a={a} c={c} e={e} t={t} s={s2} size={42} es={80} />
            ))}
            <Vien at={at(11, 'với')} x={960} y={660} c={CAM} size={32}>Một mình làm Vườn nhà mình: chọn phạm vi nào cũng chạy</Vien>
            <TuMoi a={at(11, 'phạm', 2)} tu="Phạm vi (scope)" nghia="Plugin được bật ở đâu: cả máy, cả nhóm, hay riêng bạn trong dự án này" x={160} y={740} w={1600} />
          </Scene>

          {/* 12 ảnh cài plugin */}
          <Scene from={st(12)} to={en(12)}>
            <Anh src={A('01-cai-plugin-dong-lenh')} a={st(12) + 6} x={80} y={150} w={1100} h={648} iw={1100}>
              <Hl a={at(12, 'lần')} b={at(12, 'chi')} y={74} h={88} c={TEAL} />
              <Hl a={at(12, 'chi')} b={at(12, 'gần')} x={40} w={300} y={480} h={34} c={BLU} />
              <Hl a={at(12, 'gần')} y={558} h={60} c={CAM} />
            </Anh>
            <Cot x={1220} y={170} w={620} gap={18}>
              <Hien a={at(12, 'lần')}><The a={at(12, 'lần')} c={TEAL} t="Cài thành công" s="Phạm vi project" size={34} ss={26} /></Hien>
              <Hien a={at(12, 'chi')}><The a={at(12, 'chi')} c={BLU} t="Chỉ 1 máy chủ MCP" s="tên playwright" size={34} ss={26} /></Hien>
              <Hien a={at(12, 'gần')}><The a={at(12, 'gần')} c={CAM} t="~0 tok khi chưa dùng" s="Gần như không tốn chỗ" size={34} ss={26} /></Hien>
              <Hien a={at(12, 'kết')}><The a={at(12, 'kết')} c={TIM} n="✓" t="/plugin → Installed có playwright" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 13 an toàn */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Chỉ cài từ <span style={{color: RED}}>nguồn tin cậy</span></Giua>
            <Cot x={260} y={210} w={1400} gap={20}>
              <Hien a={at(13, 'chỉ')}><The a={at(13, 'chỉ')} c={TEAL} n="✓" t="Ưu tiên chợ chính thức" size={38} /></Hien>
              <Hien a={at(13, 'plugin', 1)}><The a={at(13, 'plugin', 1)} c={RED} n="!" t="Plugin chạy được chương trình trên máy bạn" s="Đọc kỹ màn hình mô tả trước khi cài" size={38} ss={30} /></Hien>
            </Cot>
            <TuMoi a={at(13, 'chợ', 1)} tu="Chợ plugin (marketplace)" nghia="Nơi tập hợp plugin để tìm và cài. Chợ chính thức claude-plugins-official bật sẵn" x={260} y={560} w={1400} />
          </Scene>

          {/* 14 kịch bản là gì */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 3" lon="Cho Claude bấm thử theo kịch bản" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <Hien a={at(14, 'bật')}><The a={at(14, 'bật')} c={BLU} n="1" t="Bật máy chủ tạm (localhost) trước" size={36} /></Hien>
              <Hien a={at(14, 'rồi')}><The a={at(14, 'rồi')} c={TEAL} n="2" t="Viết như hướng dẫn người lạ lần đầu dùng" s="Mỗi bước: một thao tác + một kết quả mong đợi" size={36} ss={28} /></Hien>
            </Cot>
            <TuMoi a={at(14, 'kịch', 2)} tu="Kịch bản kiểm thử" nghia="Danh sách việc cần bấm và điều phải thấy sau mỗi lần bấm" x={160} y={560} w={1600} />
          </Scene>

          {/* 15 lời kiểm thử */}
          <Scene from={st(15)} to={en(15)}>
            <Loi a={st(15) + 4} x={100} y={50} w={1720} size={25} nhan="📝 Kiểm thử bằng Playwright (đúng như bài)" noi={9} na={at(15, 'khung')} dong={['Nhờ kiem-thu dùng Playwright kiểm thử Vườn nhà mình ở [địa chỉ localhost].', 'Xóa dữ liệu localStorage của trang trước để thử từ đầu.', '1. Thêm "Lưỡi hổ", 14 ngày, Phòng khách bằng phím Enter → nằm trong nhóm "Phòng khách".', '2. Thêm "lưỡi hổ" lần nữa → báo trùng, không thêm.', '3. Bấm "Thêm" khi ô tên trống → không thêm gì.', '4. Tải lại trang → "Lưỡi hổ" vẫn còn, nhãn "Còn 14 ngày".', '5. "Tra cách chăm": gõ "trau ba" (không dấu) → thẻ "Trầu bà" hiện ra.', '6. Bấm "+ Thêm vào vườn" ở "Trầu bà" → thẻ "Lịch tưới" có "Trầu bà" trong nhóm "Khác".', '7. Khung rộng 360px → không có thanh cuộn ngang.', 'Mỗi bước chụp một ảnh vào thư mục kiem-thu/.', 'Báo bảng: bước | mong đợi | thực tế | Đạt/Không đạt | tên ảnh. Không sửa file.']} />
            <TuMoi a={at(15, 'thanh', 1)} tu="Thanh cuộn ngang" nghia="Thanh kéo sang trái phải, xuất hiện khi trang rộng hơn màn hình điện thoại" x={100} y={640} w={1720} />
          </Scene>

          {/* 16 trình duyệt tự bấm */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Lần đầu chạy" lon="Trình duyệt tự mở, tự bấm" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <Hien a={at(16, 'đọc')}><The a={at(16, 'đọc')} c={BLU} n="1" t="Claude Code xin dùng công cụ: tên bắt đầu bằng playwright → Yes" size={34} /></Hien>
              <Hien a={at(16, 'đừng')}><The a={at(16, 'đừng')} c={RED} n="!" t="Đừng bấm vào cửa sổ trình duyệt trong lúc chạy" size={34} /></Hien>
              <Hien a={at(16, 'chạy', 1)}><The a={at(16, 'chạy', 1)} c={TEAL} n="✓" t="Bảng 7 dòng: bước · mong đợi · thực tế · Đạt/Không đạt · ảnh" s="Lần soạn bài: cả 7 bước đều đạt" size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 17 ảnh Playwright */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Bước 4" lon="Đừng tin bảng ngay: xem ảnh" />
            <Anh src={A('03-anh-playwright-chup')} a={st(17) + 6} x={300} y={170} w={360} h={740} iw={360}>
              <Hl a={at(17, 'lưỡi')} x={14} w={331} y={270} h={210} c={TEAL} />
              <Hl a={at(17, 'trầu')} x={14} w={331} y={550} h={208} c={CAM} />
            </Anh>
            <Cot x={760} y={260} w={1000} gap={20}>
              <Hien a={at(17, 'mở')}><The a={at(17, 'mở')} c={BLU} t="Mở thư mục kiem-thu/, đối chiếu ảnh với bảng" size={34} /></Hien>
              <Hien a={at(17, 'lưỡi')}><The a={at(17, 'lưỡi')} c={TEAL} n="1" t="Lưỡi hổ vẫn “Còn 14 ngày”" s="Sau khi tải lại trang" size={34} ss={26} /></Hien>
              <Hien a={at(17, 'trầu')}><The a={at(17, 'trầu')} c={CAM} n="2" t="Trầu bà trong nhóm Khác" s="Vừa thêm từ Tra cách chăm" size={34} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 18 tự bấm lại */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4}>Rồi <span style={{color: TEAL}}>tự bấm lại</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(18, 'rồi')}><The a={at(18, 'rồi')} c={TEAL} n="1" t="Tự bấm lại bước quan trọng nhất" size={36} /></Hien>
              <Hien a={at(18, 'bước')}><The a={at(18, 'bước')} c={RED} n="2" t="Bước Không đạt → cuộc trò chuyện chính sửa → chạy lại kịch bản" size={36} /></Hien>
              <Hien a={at(18, 'playwright')}><The a={at(18, 'playwright')} c={CAM} n="i" t="Thư mục .playwright-mcp/ tự tạo: không sao" s="Thêm vào danh sách bỏ qua (.gitignore) ở bài đưa lên mạng" size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 19 hiểu lầm */}
          <Scene from={st(19)} to={en(19)}>
            <Giua a={st(19) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={300} y={220} w={1320} gap={24}>
              <Hien a={at(19, 'bảng')}><The a={at(19, 'bảng')} c={RED} n="✗" t="“Bảng ghi Đạt hết là xong”" s="Bảng do Claude viết, ảnh chụp mới là bằng chứng" size={36} ss={28} /></Hien>
              <Hien a={at(19, 'skill')}><The a={at(19, 'skill')} c={RED} n="✗" t="“Skill cũng phải gõ lệnh mới chạy”" s="Claude tự dùng khi việc khớp mô tả; gõ tên khi muốn chắc chắn" size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 20 mẹo */}
          <Scene from={st(20)} to={en(20)}>
            <Giua a={st(20) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['📸', 'Ảnh là bằng chứng', 'Bảng chỉ là lời khai', BLU, at(20, 'ảnh')], ['🧭', 'Kịch bản như hướng dẫn người lạ', 'Một thao tác, một kết quả', TEAL, at(20, 'kịch')], ['🛡️', 'Plugin từ nguồn tin cậy', 'Chợ chính thức hoặc nguồn bạn tin', TIM, at(20, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={230} w={540} h={440} from={st(20) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={90} />
            ))}
          </Scene>

          {/* 21 áp dụng */}
          <Scene from={st(21)} to={en(21)}>
            <Giua a={st(21) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={240} w={1320} gap={24}>
              <Hien a={at(21, 'viết')}><The a={at(21, 'viết')} c={U.teal} n="1" t="Skill tự kiểm: những điều không được phá" s="Ví dụ khóa lưu dữ liệu" size={38} ss={30} /></Hien>
              <Hien a={at(21, 'viết', 1)}><The a={at(21, 'viết', 1)} c={TIM} n="2" t="Kịch bản 5–7 bước cho chức năng chính" s="Chạy lại sau mỗi đợt sửa" size={38} ss={30} /></Hien>
            </Cot>
          </Scene>

          {/* 22 đến lượt bạn */}
          <Scene from={st(22)} to={en(22)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Skill tự kiểm', 'Đổi màu một nút để thử', at(22, 'một')], ['Cài Playwright', '/plugin', at(22, 'hai')], ['Kịch bản 7 bước', 'Xem ảnh, tự bấm lại', at(22, 'ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(22, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Chúc bạn kiểm thử nhẹ nhàng</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(22, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Playwright là dự án của Microsoft. Ảnh chụp từ lần chạy thật khi soạn bài.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
