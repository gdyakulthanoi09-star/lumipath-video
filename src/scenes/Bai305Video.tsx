// Video Làm ứng dụng 5 (06/12/2026): "Sửa giao diện bằng ảnh chụp và CLAUDE.md", theo KICH-BAN-BAI-305.md.
// Khuôn từng tính năng, từng nhánh (dặn 06/12/2026). Giọng Google Chirp 3 HD "Achird".
// Hình: 6 ảnh chụp thật của bài (public/bai305) và thẻ chữ; lời giao việc đúng như bài.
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
import voJ from '../vo305.json';
import tlJ from '../timeline305.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 3], ['Sửa bằng ảnh', 4, 10], ['Hỏi @file', 11, 12], ['CLAUDE.md', 13, 17], ['Ba lệnh', 18, 19], ['Tự làm', 20, 23]] as const;
const A = (n: string) => 'bai305/' + n + '.webp';
// Ảnh điện thoại 520×1133, rộng 400 (tỉ lệ 0,769), cắt bỏ 60 điểm ảnh trên
const DT = {w: 400, h: 740, iw: 400, t: 60} as const;

export type VideoProps = {mcDebug?: boolean};
export const Bai305Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 5 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Sửa giao diện bằng ảnh chụp và CLAUDE.md</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260}}><Dau a={at(1, 'vườn')} c={BLU} size={34}>🌱 Vườn nhà mình đã chạy trên máy</Dau></div>
            <Hang y={420} gap={34}>
              {([['📸', 'Sửa giao diện bằng ảnh chụp', at(1, 'ảnh'), TEAL], ['📄', 'CLAUDE.md: Claude nhớ quy tắc qua mọi phiên', at(1, 'tạo'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
          </Scene>

          {/* 2–3 khái niệm */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="Khái niệm 1" e="📸" ten="Gửi ảnh cho Claude Code" muc={[['Lỗi giao diện khó tả bằng lời. Một ảnh thay được mười câu', at(2, 'lỗi')], ['Chụp chỗ chưa ưng → dán vào ô nhập → viết yêu cầu ngay sau', at(2, 'cách')], ['Mỗi lần giao diện lệch: chụp rồi gửi', at(2, 'áp')]]} />
          
          </Scene>
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 2" e="📄" ten="CLAUDE.md" muc={[['File Claude tự đọc ở đầu mỗi phiên. Phiên mới quên lời dặn, file thì không', at(3, 'file')], ['Gõ /init để Claude viết bản nháp, rồi thêm quy tắc của bạn', at(3, 'cách')], ['Điều gì phải nhớ lâu thì ghi vào file này', at(3, 'áp')]]} />
            <TuMoi a={at(3, 'đuôi')} tu="CLAUDE.md" nghia="File chữ thường (đuôi .md), mở bằng Notepad như tờ ghi chú" x={1240} y={730} w={580} />
          </Scene>

          {/* 4 ảnh trước khi sửa */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1" lon="Chụp chỗ chưa ưng" />
            <Hang y={210} gap={18}>
              <Phim a={at(4, 'f12')} k="F12" t="mở công cụ" c={BLU} />
              <Phim a={at(4, 'control')} k="Ctrl+Shift+M" t="khổ điện thoại" c={TEAL} />
              <Phim a={at(4, 'rộng')} k="360px" t="chiều rộng" c={TIM} />
            </Hang>
            <Anh src={A('02-truoc-khi-sua')} a={at(4, 'ở', 1)} x={1340} y={170} {...DT}>
              <Hl a={at(4, 'mỗi')} x={50} w={300} y={267} h={284} c={RED} />
            </Anh>
            <Cot x={120} y={360} w={1120} gap={18}>
              <Hien a={at(4, 'mỗi')}><The a={at(4, 'mỗi')} c={RED} t="Mỗi thẻ cây cao gần nửa màn hình" size={38} /></Hien>
              <Hien a={at(4, 'chỉ')}><The a={at(4, 'chỉ')} c={CAM} t="2 cây đã chiếm hết chỗ" s="Phải cuộn rất xa mới tới ô thêm cây" size={38} ss={30} /></Hien>
            </Cot>
            <TuMoi a={at(4, 'điểm')} b={at(4, 'bảng')} tu="px (điểm ảnh)" nghia="Đơn vị đo trên màn hình. 360px ≈ điện thoại nhỏ" x={120} y={620} w={1100} />
            <TuMoi a={at(4, 'bảng')} tu="F12" nghia="Mở bảng công cụ của người làm web; ở đây chỉ để xem khổ điện thoại" x={120} y={620} w={1100} />
          </Scene>

          {/* 5 phím chụp */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1" lon="Chụp màn hình" />
            <Cot x={360} y={210} w={1200} gap={18}>
              <Phim a={at(5, 'windows')} k="Windows + Shift + S" t="trên Windows" c={BLU} size={40} />
              <Phim a={at(5, 'mac')} k="Shift + Command + 4" t="trên máy Mac" c={TIM} size={40} />
            </Cot>
            <Cot x={360} y={440} w={1200} gap={18}>
              <Hien a={at(5, 'lấy')}><The a={at(5, 'lấy')} c={TEAL} n="✓" t="Lấy cả phần xung quanh chỗ lỗi" s="Claude biết chỗ đó nằm đâu trên trang" size={36} ss={28} /></Hien>
              <Hien a={at(5, 'chỉ')}><The a={at(5, 'chỉ')} c={RED} n="!" t="Chỉ chụp cửa sổ ứng dụng" s="Đừng để lộ tin nhắn riêng" size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 6 hai cách đưa ảnh vào */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2" lon="Đưa ảnh vào Claude Code: hai cách" />
            <Hang x={160} y={210} gap={40}>
              <div style={{...card, flex: 1, padding: '28px 32px', borderTop: `12px solid ${BLU}`, opacity: V(f, at(6, 'windows'))}}>
                <H1 size={40} c={BLU}>1. Dán</H1>
                <div style={{marginTop: 14}}><Phim a={at(6, 'alt')} k="Alt + V" t="Windows (không phải Ctrl+V)" c={BLU} size={34} /></div>
                <div style={{marginTop: 14}}><Phim a={at(6, 'mac')} k="Ctrl + V" t="máy Mac" c={TIM} size={34} /></div>
              </div>
              <div style={{...card, flex: 1, padding: '28px 32px', borderTop: `12px solid ${TEAL}`, opacity: V(f, at(6, 'kéo'))}}>
                <H1 size={40} c={TEAL}>2. Kéo thả</H1>
                <div style={{marginTop: 14}}><Nho size={32} c={U.ink}>Kéo file ảnh thả vào cửa sổ Claude Code</Nho></div>
              </div>
            </Hang>
            <Hang x={160} y={620} gap={40}>
              <Hien a={at(6, 'image')} flex><The a={at(6, 'image')} c={TEAL} n="✓" t="Ô nhập hiện [Image #1]" size={34} /></Hien>
              <Hien a={at(6, 'không', 1)} flex><The a={at(6, 'không', 1)} c={RED} n="!" t="Không thấy? Chụp lại, hoặc lưu file rồi kéo thả" size={30} /></Hien>
            </Hang>
            <TuMoi a={at(6, 'giữ')} tu="Bộ nhớ tạm (clipboard)" nghia="Chỗ máy giữ thứ bạn vừa chụp hoặc vừa chép, chờ bạn dán" x={160} y={750} w={1600} />
          </Scene>

          {/* 7 lời sửa bằng ảnh */}
          <Scene from={st(7)} to={en(7)}>
            <Loi a={st(7) + 4} x={100} y={80} w={1720} size={29} nhan="📝 Sửa giao diện bằng ảnh (đúng như bài)" noi={2} na={at(7, 'muốn')} dong={['[Image #1] Đây là thẻ "Lịch tưới" ở khổ điện thoại 360px.', 'Đang thấy: mỗi thẻ cây cao gần nửa màn hình, chỉ 2 cây đã chiếm hết chỗ, phải cuộn rất xa mới tới ô thêm cây.', 'Muốn: thẻ cây gọn còn khoảng một nửa chiều cao; nút "Đã tưới" nằm cùng hàng với tên cây; "Tưới mỗi … ngày" và lần tưới gần nhất gộp trên một dòng.', 'Chữ vẫn tối thiểu 16px, nút cao tối thiểu 44px. Chỉ sửa style.css.', 'Sửa xong cho tôi biết cần bấm thử gì.']} />
            <Hang y={640} gap={26}>
              {([['Đang thấy gì', BLU, at(7, 'đang')], ['Muốn thấy gì', TEAL, at(7, 'muốn')], ['Được sửa file nào', TIM, at(7, 'được')]] as const).map(([t, c, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={c} n={String(i + 1)} t={t} size={38} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(7, 'sơn')} tu="style.css" nghia="File lo “sơn và nội thất”: màu, cỡ chữ, cách sắp xếp" x={120} y={750} w={1680} />
          </Scene>

          {/* 8 kết quả thật */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Lần chạy thật" lon="Claude chỉ sửa style.css" />
            <Anh src={A('01-gui-anh-cho-claude')} a={st(8) + 6} x={100} y={200} w={1100} h={680} iw={1100} t={120}>
              <Hl a={at(8, 'chỉ')} b={at(8, 'theo')} y={30} h={84} c={TEAL} />
              <Hl a={at(8, 'theo')} y={404} h={42} c={CAM} />
            </Anh>
            <Cot x={1240} y={220} w={580} gap={18}>
              <Hien a={at(8, 'chỉ')}><The a={at(8, 'chỉ')} c={TEAL} t="Chỉ style.css" s="Trong khối cho màn hình hẹp" size={34} ss={26} /></Hien>
              <Hien a={at(8, 'theo')}><The a={at(8, 'theo')} c={CAM} t="Thẻ ~285px → 150–170px" s="Claude tính trên giấy, bạn xem lại" size={34} ss={26} /></Hien>
              <Hien a={at(8, 'cuối')}><The a={at(8, 'cuối')} c={TIM} t="5 việc bấm thử" s="Ở cuối câu trả lời" size={34} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 9 chưa đúng hẳn ý */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Đọc kỹ" lon="Phần “chưa đúng hẳn ý”" />
            <Anh src={A('01-gui-anh-cho-claude')} a={st(9) + 6} x={100} y={200} w={1100} h={560} iw={1100} t={520}>
              <Hl a={at(9, 'dòng')} y={56} h={210} c={CAM} />
            </Anh>
            <Cot x={1240} y={220} w={580} gap={18}>
              <Hien a={at(9, 'dòng')}><The a={at(9, 'dòng')} c={CAM} t="Vẫn 2 dòng" s="Muốn gọn hơn phải sửa app.js" size={34} ss={26} /></Hien>
              <Hien a={at(9, 'vì')}><The a={at(9, 'vì')} c={TEAL} t="Claude dừng lại hỏi" s="Vì bạn dặn chỉ sửa style.css" size={34} ss={26} /></Hien>
              <Hien a={at(9, 'giới')}><The a={at(9, 'giới')} c={BLU} t="Giới hạn phạm vi" s="Mỗi lần sửa nhỏ, dễ kiểm" size={34} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(9, 'điện')} tu="app.js" nghia="File lo “điện nước”: bấm nút thì chuyện gì xảy ra" x={1240} y={640} w={580} />
          </Scene>

          {/* 10 trước và sau */}
          <Scene from={st(10)} to={en(10)}>
            <Giua a={st(10) + 4} size={50}>Kết quả đúng: <span style={{color: TEAL}}>trước và sau</span></Giua>
            <Anh src={A('02-truoc-khi-sua')} a={st(10) + 6} x={300} y={170} {...DT} />
            <Anh src={A('03-sau-khi-sua')} a={st(10) + 12} x={760} y={170} {...DT}>
              <Hl a={at(10, 'nút')} x={232} w={104} y={278} h={52} c={TEAL} />
              <Hl a={at(10, 'mỗi')} x={50} w={300} y={267} h={180} c={CAM} />
            </Anh>
            <Cot x={1220} y={200} w={600} gap={18}>
              <Hien a={at(10, 'nút')}><The a={at(10, 'nút')} c={TEAL} n="1" t="Đã tưới cùng hàng tên cây" size={32} /></Hien>
              <Hien a={at(10, 'mỗi')}><The a={at(10, 'mỗi')} c={CAM} n="2" t="Thẻ thấp đi gần một nửa" size={32} /></Hien>
              <Hien a={at(10, 'nếu')}><The a={at(10, 'nếu')} c={RED} n="!" t="Trả lời tiếng Anh?" s="Thêm: “Trả lời bằng tiếng Việt.”" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 11 gõ @ */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3" lon="Hỏi để hiểu ứng dụng của mình" />
            <div style={{position: 'absolute', left: 120, top: 220}}><Phim a={at(11, 'còng')} k="@app.js" t="gõ @ rồi tên file: chỉ đúng file" c={TIM} size={48} /></div>
            <Hang y={400} gap={28}>
              {([['Không phải đi tìm', at(11, 'không')], ['Đỡ đọc nhầm', at(11, 'đọc')], ['Đỡ tốn lượt dùng', at(11, 'tốn')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n="✓" t={t} size={38} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(11, 'email')} tu="@ (a còng)" nghia="Gõ @ → Claude hiện danh sách file → chọn bằng mũi tên, nhấn Tab" x={120} y={560} w={1100} />
          </Scene>

          {/* 12 lời hỏi */}
          <Scene from={st(12)} to={en(12)}>
            <Loi a={st(12) + 4} x={100} y={80} w={1720} size={32} nhan="📝 Hỏi để hiểu ứng dụng (đúng như bài)" noi={4} na={at(12, 'không', 1)} dong={['Đọc @app.js, giải thích cho người không biết lập trình:', '1. Lịch tưới lưu ở đâu, dưới tên gì?', '2. Bấm "Thêm" thì ứng dụng làm những bước nào?', '3. Xóa dữ liệu trình duyệt thì mất gì?', 'Không trích mã, không sửa file.']} />
            <Vien at={at(12, 'áp')} x={960} y={700} c={TEAL} size={36}>Biết dữ liệu lưu ở đâu → nhận ra khi Claude định làm điều nguy hiểm</Vien>
          </Scene>

          {/* 13 ba bước tạo CLAUDE.md */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 4" lon="Tạo CLAUDE.md: ba bước" />
            <Cot x={200} y={210} w={1520} gap={20}>
              <Hien a={at(13, 'một')}><The a={at(13, 'một')} c={BLU} n="1" t="/init" s="Claude đọc dự án và viết bản nháp" size={40} ss={30} /></Hien>
              <Hien a={at(13, 'hai')}><The a={at(13, 'hai')} c={TEAL} n="2" t="“Viết lại CLAUDE.md bằng tiếng Việt, giữ tên file, tên hàm, khóa lưu. Dưới 60 dòng.”" size={34} /></Hien>
              <Hien a={at(13, 'ba')}><The a={at(13, 'ba')} c={TIM} n="3" t="Thêm quy tắc của bạn" s="/memory để mở file, hoặc nhờ Claude thêm" size={40} ss={30} /></Hien>
            </Cot>
            <TuMoi a={at(13, 'khởi')} tu="init · memory" nghia="init = khởi tạo · memory = bộ nhớ" x={1240} y={700} w={580} />
          </Scene>

          {/* 14 CLAUDE.md thật */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Lần chạy thật" lon="CLAUDE.md của Vườn nhà mình" />
            <Anh src={A('04-claude-md')} a={st(14) + 6} x={100} y={200} w={1100} h={574} iw={1100}>
              <Hl a={at(14, 'phần')} b={at(14, 'quy')} y={172} h={60} c={BLU} />
              <Hl a={at(14, 'quy')} b={at(14, 'cách')} y={244} h={142} c={TEAL} />
              <Hl a={at(14, 'cách')} y={402} h={122} c={TIM} />
            </Anh>
            <Cot x={1240} y={220} w={580} gap={18}>
              <Hien a={at(14, 'phần')}><The a={at(14, 'phần')} c={BLU} t="Phần đầu" s="Do /init viết" size={34} ss={26} /></Hien>
              <Hien a={at(14, 'quy')}><The a={at(14, 'quy')} c={TEAL} t="Quy tắc bắt buộc" s="Không đổi khóa lưu: đổi là mất lịch tưới của cả nhà" size={34} ss={26} /></Hien>
              <Hien a={at(14, 'cách')}><The a={at(14, 'cách')} c={TIM} t="Cách làm việc với tôi" s="Lời thường · kế hoạch trước · việc bấm thử" size={34} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 15 ba nguyên tắc */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Viết sao cho <span style={{color: TEAL}}>Claude làm theo</span></Giua>
            {([['📏', 'Ngắn', 'Dự án nhỏ dưới 60 dòng', BLU, at(15, 'ngắn')], ['🎯', 'Cụ thể, kiểm được', '“Chữ tối thiểu 16px”, không phải “chữ dễ đọc”', TEAL, at(15, 'cụ')], ['💬', 'Nói lý do', 'Với quy tắc quan trọng', TIM, at(15, 'lý')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={230} w={540} h={440} from={st(15) + 4} a={a} c={c} e={e} t={t} s={s2} size={44} es={90} />
            ))}
          </Scene>

          {/* 16 kiểm tra, mâu thuẫn */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Bước 4 · kiểm tra" lon="/clear rồi hỏi các quy tắc bắt buộc" />
            <Cot x={200} y={220} w={1520} gap={20}>
              <Hien a={at(16, 'claude')}><The a={at(16, 'claude')} c={TEAL} n="✓" t="Claude nêu đúng là đã đọc CLAUDE.md" size={38} /></Hien>
              <Hien a={at(16, 'lần')}><The a={at(16, 'lần')} c={RED} n="!" t="Lần chạy thật: file tự mâu thuẫn" s="Phần /init ghi chữ ≥ 20px · phần thêm sau ghi 16px → sửa cho thống nhất" size={38} ss={30} /></Hien>
              <Hien a={at(16, 'gõ', 1)}><The a={at(16, 'gõ', 1)} c={BLU} n="i" t="/context có dòng Memory files" size={38} /></Hien>
            </Cot>
          </Scene>

          {/* 17 hai chỗ đặt */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>CLAUDE.md có <span style={{color: TEAL}}>hai chỗ đặt</span></Giua>
            <Hang x={160} y={220} gap={40}>
              <Hien a={at(17, 'file')} flex><The a={at(17, 'file')} c={BLU} t="📁 Trong thư mục dự án" s="Dùng riêng cho dự án đó" size={38} ss={30} /></Hien>
              <Hien a={at(17, 'thói')} flex><The a={at(17, 'thói')} c={TIM} t="💻 ~/.claude/CLAUDE.md" s="Thói quen cho mọi dự án: “Luôn trả lời bằng tiếng Việt”" size={38} ss={30} /></Hien>
            </Hang>
            <Vien at={at(17, 'đọc')} x={960} y={600} c={RED} size={34}>Claude đọc cả hai và nối lại: đừng để hai file nói ngược nhau</Vien>
            <TuMoi a={at(17, 'ẩn')} tu="~/.claude" nghia="Thư mục ẩn tên .claude trong thư mục người dùng của bạn" x={460} y={700} w={1000} />
          </Scene>

          {/* 18 /config */}
          <Scene from={st(18)} to={en(18)}>
            <Tieu a={st(18) + 4} nho="Ba lệnh hữu ích · 1" lon="/config: mở cài đặt" />
            <Anh src={A('05-config')} a={st(18) + 6} x={100} y={190} w={1000} h={721} iw={1000}>
              <Hl a={at(18, 'hàng')} b={at(18, 'ô')} x={14} w={380} y={50} h={48} c={BLU} />
              <Hl a={at(18, 'ô')} b={at(18, 'dòng')} y={96} h={76} c={TEAL} />
              <Hl a={at(18, 'dòng')} x={14} w={490} y={684} h={36} c={TIM} />
            </Anh>
            <Cot x={1150} y={220} w={670} gap={18}>
              <Hien a={at(18, 'hàng')}><The a={at(18, 'hàng')} c={BLU} t="Hàng thẻ trên cùng" s="Settings · Status · Config · Usage · Stats" size={34} ss={26} /></Hien>
              <Hien a={at(18, 'ô')}><The a={at(18, 'ô')} c={TEAL} t="Ô tìm kiếm" s="Gõ tên cài đặt cần tìm" size={34} ss={26} /></Hien>
              <Hien a={at(18, 'dòng')}><The a={at(18, 'dòng')} c={TIM} t="Dòng cuối" s="← → hoặc Tab chuyển thẻ · Esc đóng" size={34} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 19 /doctor, /export */}
          <Scene from={st(19)} to={en(19)}>
            <Tieu a={st(19) + 4} nho="Ba lệnh hữu ích · 2 và 3" lon="/doctor và /export" />
            <div style={{position: 'absolute', left: 120, top: 210, width: 1680}}><Hien a={at(19, 'doctor')}><The a={at(19, 'doctor')} c={CAM} t="/doctor" s="Claude Code chạy lạ, báo lỗi cài đặt khó hiểu · kiểm cả cách cài và CLAUDE.md, đề xuất cách sửa, bạn đồng ý mới sửa" size={40} ss={30} /></Hien></div>
            <Anh src={A('06-export')} a={at(19, 'export')} x={120} y={420} w={1100} h={251} iw={1100}>
              <Hl a={at(19, 'copy')} b={at(19, 'save')} x={30} w={860} y={150} h={30} c={BLU} />
              <Hl a={at(19, 'save')} x={30} w={830} y={170} h={40} c={TEAL} />
            </Anh>
            <Cot x={1260} y={420} w={560} gap={18}>
              <Hien a={at(19, 'copy')}><The a={at(19, 'copy')} c={BLU} t="Copy to clipboard" s="Chép vào bộ nhớ tạm" size={32} ss={26} /></Hien>
              <Hien a={at(19, 'save')}><The a={at(19, 'save')} c={TEAL} t="Save to file" s="Lưu file trong thư mục đang mở" size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 20 hiểu lầm */}
          <Scene from={st(20)} to={en(20)}>
            <Giua a={st(20) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={300} y={220} w={1320} gap={24}>
              <Hien a={at(20, 'có')}><The a={at(20, 'có')} c={RED} n="✗" t="“Có CLAUDE.md thì Claude không bao giờ vi phạm”" s="File giúp nhớ, không phải khóa cứng: vẫn bấm thử" size={36} ss={28} /></Hien>
              <Hien a={at(20, 'dặn')}><The a={at(20, 'dặn')} c={RED} n="✗" t="“Dặn trong cuộc trò chuyện là đủ”" s="Lời dặn mất khi /clear hoặc mở phiên mới" size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 21 mẹo */}
          <Scene from={st(21)} to={en(21)}>
            <Giua a={st(21) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            <Cot x={300} y={220} w={1320} gap={24}>
              <Hien a={at(21, 'quy')}><The a={at(21, 'quy')} c={TEAL} n="1" t="Quy tắc kèm lý do" s="Claude xử lý đúng cả chỗ bạn chưa dặn" size={38} ss={30} /></Hien>
              <Hien a={at(21, 'hỏi')}><The a={at(21, 'hỏi')} c={BLU} n="2" t="Hỏi để hiểu ứng dụng của mình" size={38} /></Hien>
              <Hien a={at(21, 'một')}><The a={at(21, 'một')} c={TIM} n="3" t="Một ảnh, một vấn đề" s="Nhiều chỗ khoanh dễ bị sửa sót" size={38} ss={30} /></Hien>
            </Cot>
          </Scene>

          {/* 22 áp dụng */}
          <Scene from={st(22)} to={en(22)}>
            <Giua a={st(22) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={340} y={240} w={1240} gap={24}>
              <Hien a={at(22, 'chụp')}><The a={at(22, 'chụp')} c={U.teal} n="1" t="Giao diện lệch: chụp + yêu cầu 3 ý" s="đang thấy · muốn thấy · được sửa file nào" size={40} ss={30} /></Hien>
              <Hien a={at(22, 'quy')}><The a={at(22, 'quy')} c={TIM} n="2" t="Dặn từ 2 lần trở lên → ghi vào CLAUDE.md" size={40} /></Hien>
            </Cot>
          </Scene>

          {/* 23 đến lượt bạn */}
          <Scene from={st(23)} to={en(23)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Sửa bằng ảnh', 'Khổ 360px, yêu cầu 3 ý', at(23, 'một')], ['Hỏi @app.js', 'Dữ liệu lưu ở đâu?', at(23, 'hai')], ['Tạo CLAUDE.md', '/clear rồi hỏi quy tắc', at(23, 'ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(23, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Chúc bạn sửa giao diện nhẹ nhàng</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(23, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Ảnh chụp từ lần chạy thật khi soạn bài.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
