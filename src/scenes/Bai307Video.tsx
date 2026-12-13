// Video Làm ứng dụng 7 (06/12/2026): "Đội trợ lý: giao việc cho subagent", theo KICH-BAN-BAI-307.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Hình: 2 ảnh chụp thật của bài (public/bai307) và thẻ chữ; lời giao việc đúng như bài.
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
import voJ from '../vo307.json';
import tlJ from '../timeline307.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 5], ['Trợ lý rà soát', 6, 9], ['Gọi trợ lý', 10, 13], ['Thêm hai trợ lý', 14, 15], ['Cả đội', 16, 17], ['Tự làm', 18, 21]] as const;
const A = (n: string) => 'bai307/' + n + '.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai307Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 7 · Làm ứng dụng với Claude Code</Nho><H1 size={60}>Đội trợ lý: giao việc cho subagent</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260}}><Dau a={at(1, 'chống')} c={BLU} size={34}>🌱 Xong bài 6 · mở được ứng dụng qua localhost</Dau></div>
            <Hang y={400} gap={30}>
              {([['🔍', 'Trợ lý rà soát mã', at(1, 'rà'), TEAL], ['👵', 'Trợ lý góp ý trải nghiệm', at(1, 'góp'), CAM], ['✅', 'Trợ lý kiểm thử', at(1, 'kiểm'), TIM]] as const).map(([n, t, a, c]) => (
                <div key={t} style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={48} c={c}>{n}</H1><Nho size={36} c={U.ink}>{t}</Nho></div>
              ))}
            </Hang>
          </Scene>

          {/* 2–3 khái niệm */}
          <Scene from={st(2)} to={en(2)}>
            <BaNhip from={st(2)} so="Khái niệm 1" e="🧑‍🤝‍🧑" ten="Subagent: trợ lý phụ" muc={[['Làm trong ngữ cảnh riêng, không “bênh” mã vừa viết, gửi về bản tóm tắt', at(2, 'subagent', 1)], ['Tạo một file mô tả trợ lý, rồi gọi tên nó', at(2, 'cách')], ['Rà soát trước khi đưa ứng dụng lên mạng', at(2, 'áp')]]} />
            <TuMoi a={at(2, 'ngữ', 1)} tu="Ngữ cảnh riêng" nghia="Trợ lý có trí nhớ riêng, bắt đầu từ tờ giấy trắng" x={120} y={700} w={1680} />
          </Scene>
          <Scene from={st(3)} to={en(3)}>
            <BaNhip from={st(3)} so="Khái niệm 2" e="🔐" ten="Quyền của trợ lý" muc={[['Mỗi trợ lý chỉ dùng công cụ bạn cho phép', at(3, 'mỗi')], ['Ghi danh sách công cụ trong file trợ lý', at(3, 'cách')], ['Trợ lý rà soát chỉ đọc; cuộc trò chuyện chính sửa, sau khi bạn chọn', at(3, 'áp')]]} />
          </Scene>

          {/* 4 bảng so sánh */}
          <Scene from={st(4)} to={en(4)}>
            <Giua a={st(4) + 4}>Hình dung <span style={{color: TEAL}}>một nhóm làm báo cáo</span></Giua>
            <Cot x={160} y={190} w={1600} gap={14}>
              {([['✍️ Người viết báo cáo', 'Cuộc trò chuyện chính', 'Viết, sửa file', BLU, at(4, 'người')], ['🔍 Người soát lỗi', 'Trợ lý rà soát', 'Chỉ đọc, chỉ ra lỗi', TEAL, at(4, 'người', 1)], ['👀 Đồng nghiệp đọc thử', 'Trợ lý trải nghiệm', 'Chỉ đọc, góp ý', CAM, at(4, 'đồng')], ['📋 Người dò số liệu', 'Trợ lý kiểm thử', 'Bấm thử theo kịch bản', TIM, at(4, 'dò')]] as const).map(([a1, b1, c1, c, a]) => (
                <div key={a1} style={{...card, display: 'flex', alignItems: 'center', padding: '16px 28px', borderLeft: `10px solid ${c}`, opacity: V(f, a), transform: `translateX(${(1 - V(f, a)) * -24}px)`, fontSize: 34, color: U.ink}}>
                  <div style={{width: 560, fontWeight: 700}}>{a1}</div><div style={{width: 520, fontWeight: 800, color: c}}>→ {b1}</div><div style={{fontWeight: 500}}>{c1}</div>
                </div>
              ))}
            </Cot>
            <Vien at={at(4, 'trưởng')} x={960} y={720} c={RED} size={36}>Bạn là trưởng nhóm: nghe báo cáo, quyết định sửa gì</Vien>
          </Scene>

          {/* 5 khi nào dùng */}
          <Scene from={st(5)} to={en(5)}>
            <Giua a={st(5) + 4}>Khi nào <span style={{color: TEAL}}>dùng đội trợ lý?</span></Giua>
            <Hang x={160} y={220} gap={34}>
              <Hien a={at(5, 'chỉ')} flex><The a={at(5, 'chỉ')} c={RED} n="✗" t="Chỉ sửa một dòng chữ" s="Chưa cần" size={38} ss={30} /></Hien>
              <Hien a={at(5, 'dùng', 1)} flex><The a={at(5, 'dùng', 1)} c={TEAL} n="✓" t="Trước khi đưa lên mạng" s="Hoặc sau một đợt sửa lớn" size={38} ss={30} /></Hien>
            </Hang>
            <Vien at={at(5, 'mỗi')} x={960} y={600} c={CAM} size={34}>Mỗi lần gọi trợ lý đều tính vào lượt dùng của bạn</Vien>
          </Scene>

          {/* 6 lời tạo trợ lý */}
          <Scene from={st(6)} to={en(6)}>
            <Loi a={st(6) + 4} x={100} y={80} w={1720} size={31} nhan="📝 Tạo subagent rà soát (đúng như bài)" dong={['Tạo subagent tên ra-soat-ma, lưu ở .claude/agents/ra-soat-ma.md.', 'Vai trò: rà soát index.html, style.css, app.js, cay-canh.json, tìm lỗi, chỗ vi phạm CLAUDE.md,', 'rủi ro làm mất dữ liệu đã lưu. Chỉ được đọc, không được sửa.', 'Báo cáo tiếng Việt cho người không biết lập trình, lỗi nặng lên đầu, mỗi lỗi kèm cách tôi bấm thử để thấy.']} noi={2} na={at(6, 'chỉ')} />
            <Hang x={100} y={560} gap={20}>
              {([['Lưu ở đâu', at(6, 'lưu')], ['Rà file nào', at(6, 'rà', 1)], ['Chỉ đọc', at(6, 'chỉ')], ['Báo cáo lời thường', at(6, 'báo')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={32} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 7 xin phép ghi */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 1" lon="Claude xin phép ghi vào .claude" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <Phim a={at(7, 'yes')} k="Yes" t="đọc kỹ rồi mới chọn" c={TEAL} size={38} />
              <Hien a={at(7, 'lần')}><The a={at(7, 'lần')} c={BLU} n="🛡️" t="Kể cả chế độ Accept edits, Claude vẫn hỏi" s="Lớp bảo vệ có sẵn, không phải lỗi" size={36} ss={28} /></Hien>
            </Cot>
            <TuMoi a={at(7, 'chế', 1)} b={at(7, 'thư', 1)} tu="Accept edits" nghia="Chế độ Claude tự sửa file mà không hỏi từng lần" x={160} y={560} w={1600} />
            <TuMoi a={at(7, 'thư', 1)} tu=".claude" nghia="Thư mục chứa cài đặt riêng của dự án, nên Claude luôn hỏi trước khi ghi" x={160} y={560} w={1600} />
          </Scene>

          {/* 8 ảnh file trợ lý */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Mở bằng Notepad, hoặc nhờ Claude hiện nội dung" lon="Kiểm hai chỗ" />
            <Anh src={A('01-file-tro-ly')} a={st(8) + 6} x={100} y={200} w={1100} h={459} iw={1100}>
              <Hl a={at(8, 'một')} b={at(8, 'hai')} x={18} w={255} y={214} h={36} c={TEAL} />
              <Hl a={at(8, 'hai')} x={18} w={1050} y={292} h={62} c={CAM} />
            </Anh>
            <Cot x={1240} y={210} w={580} gap={18}>
              <Hien a={at(8, 'một')}><The a={at(8, 'một')} c={TEAL} n="1" t="tools: Read, Glob, Grep" s="Chỉ đọc" size={32} ss={26} /></Hien>
              <Hien a={at(8, 'hai')}><The a={at(8, 'hai')} c={CAM} n="2" t="Câu giới hạn" s="Không sửa, tạo hay xóa tệp nào" size={32} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(8, 'read', 1)} tu="Read · Glob · Grep" nghia="Đọc file · tìm file theo tên · tìm chữ bên trong file. Cả ba không thay đổi được gì" x={100} y={700} w={1720} />
          </Scene>

          {/* 9 ba trường */}
          <Scene from={st(9)} to={en(9)}>
            <Giua a={st(9) + 4}>Ba trường <span style={{color: TEAL}}>trong file trợ lý</span></Giua>
            {([['🏷️', 'name', 'Tên trợ lý', BLU, at(9, 'name')], ['🧭', 'description', 'Khi nào nên giao việc cho trợ lý này', TEAL, at(9, 'description')], ['🧰', 'tools', 'Công cụ được phép dùng', TIM, at(9, 'tools')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={210} w={540} h={400} from={st(9) + 4} a={a} c={c} e={e} t={t} s={s2} size={44} es={80} />
            ))}
            <Vien at={at(9, 'bỏ')} x={960} y={720} c={RED} size={34}>Bỏ trống tools = được dùng tất cả → trợ lý chỉ đọc đừng bỏ trống</Vien>
          </Scene>

          {/* 10 gọi trợ lý */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 2" lon="Gọi trợ lý" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <Phim a={at(10, 'exit')} k="/exit → claude" t="trợ lý đầu tiên: mở lại để nạp" c={BLU} size={36} />
              <Phim a={at(10, 'gửi')} k="Nhờ ra-soat-ma rà soát toàn bộ dự án." t="" c={TIM} size={36} />
            </Cot>
            <div style={{position: 'absolute', left: 160, top: 470, width: 1600}}><Hien a={at(10, 'kết')}><The a={at(10, 'kết')} c={TEAL} n="✓" t="Khung chat hiện “ra-soat-ma(…)”: trợ lý đang làm" s="Rồi báo cáo xếp lỗi nặng lên đầu" size={36} ss={28} /></Hien></div>
          </Scene>

          {/* 11 ảnh báo cáo */}
          <Scene from={st(11)} to={en(11)}>
            <Anh src={A('02-goi-tro-ly')} a={st(11) + 6} x={80} y={150} w={1100} h={631} iw={1100}>
              <Hl a={at(11, 'mở')} b={at(11, 'báo')} y={232} h={120} c={RED} />
              <Hl a={at(11, 'báo')} y={358} h={56} c={TEAL} />
            </Anh>
            <Cot x={1220} y={170} w={620} gap={18}>
              <Hien a={at(11, 'mở')}><The a={at(11, 'mở')} c={RED} t="Lỗi nặng: mất cây" s="Hai thẻ trình duyệt cùng mở, thẻ cũ ghi đè thẻ mới" size={34} ss={26} /></Hien>
              <Hien a={at(11, 'báo')}><The a={at(11, 'báo')} c={TEAL} t="Kèm cách bấm thử" s="Để tự thấy lỗi" size={34} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(11, 'thẻ', 2)} tu="Thẻ trình duyệt (tab)" nghia="Mỗi trang đang mở trên thanh trên cùng của Chrome hay Edge" x={1220} y={560} w={620} />
          </Scene>

          {/* 12 bỏ sót, tự bấm thử */}
          <Scene from={st(12)} to={en(12)}>
            <Anh src={A('02-goi-tro-ly')} a={st(12) + 4} x={80} y={150} w={1100} h={631} iw={1100}>
              <Hl a={at(12, 'để')} b={at(12, 'áp')} y={122} h={66} c={CAM} />
            </Anh>
            <Cot x={1220} y={170} w={620} gap={18}>
              <Hien a={at(12, 'lỗi')}><The a={at(12, 'lỗi')} c={RED} t="Cả 6 bước dựng đều bỏ sót" size={34} /></Hien>
              <Hien a={at(12, 'trợ')}><The a={at(12, 'trợ')} c={BLU} t="CLAUDE.md: hai mức cỡ chữ nói ngược nhau" size={32} /></Hien>
              <Hien a={at(12, 'để')}><The a={at(12, 'để')} c={CAM} t="Claude nói rõ: chưa chạy thử" size={34} /></Hien>
            </Cot>
            <Vien at={at(12, 'áp')} x={960} y={860} c={TEAL} size={32}>Tự bấm thử theo báo cáo, thấy lỗi thật rồi mới nhờ sửa</Vien>
          </Scene>

          {/* 13 gọi chắc chắn bằng @ */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Claude tự làm thay, không gọi trợ lý?" lon="Gọi đúng tên, hoặc dùng @" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <Hien a={at(13, 'gọi', 1)}><The a={at(13, 'gọi', 1)} c={BLU} n="1" t="“Dùng subagent ra-soat-ma…”" size={36} /></Hien>
              <Hien a={at(13, 'chắc')}><The a={at(13, 'chắc')} c={TEAL} n="2" t="Gõ @ → chọn “ra-soat-ma (agent)” → viết việc cần làm" s="Cách chắc chắn nhất" size={36} ss={28} /></Hien>
              <Hien a={at(13, 'không', 1)}><The a={at(13, 'không', 1)} c={CAM} n="!" t="Không thấy trong danh sách → thoát, mở lại claude" size={36} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 160, top: 640, width: 1600}}><Hien a={at(13, 'theo')}><The a={at(13, 'theo')} c={TIM} n="📘" t="Tài liệu mới: /agents không còn hiện danh sách trợ lý" s="Dùng @ để kiểm" size={32} ss={26} /></Hien></div>
          </Scene>

          {/* 14 lời tạo hai trợ lý */}
          <Scene from={st(14)} to={en(14)}>
            <Loi a={st(14) + 4} x={100} y={70} w={1720} size={29} nhan="📝 Tạo thêm hai trợ lý (đúng như bài)" dong={['Tạo thêm 2 subagent trong .claude/agents/:', '1. trai-nghiem-nguoi-dung: nhìn ứng dụng từ góc cả nhà, có người lớn tuổi, dùng điện thoại.', '   Góp ý chữ, nút, màu, thứ tự thao tác. Không sửa file, mỗi đề xuất ghi lý do.', '2. kiem-thu: kiểm thử trên trình duyệt theo kịch bản, báo bảng Đạt/Không đạt.', '   Không được sửa file (dùng disallowedTools: Edit, Write để vẫn giữ công cụ trình duyệt).', 'Cả hai báo cáo tiếng Việt, lời thường.']} noi={1} na={at(14, 'trải')} />
            <Hang x={100} y={650} gap={30}>
              <Hien a={at(14, 'trải')} flex><The a={at(14, 'trải')} c={CAM} n="👵" t="Trải nghiệm: góc cả nhà" s="Chữ, nút, màu, thứ tự thao tác" size={32} ss={26} /></Hien>
              <Hien a={at(14, 'kiểm')} flex><The a={at(14, 'kiểm')} c={TIM} n="✅" t="Kiểm thử: theo kịch bản" s="Bảng Đạt / Không đạt" size={32} ss={26} /></Hien>
            </Hang>
          </Scene>

          {/* 15 danh sách cấm */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Trợ lý kiểm thử" lon="disallowedTools: danh sách bị cấm" />
            <Hang x={160} y={210} gap={34}>
              <Hien a={at(15, 'cấm', 1)} flex><The a={at(15, 'cấm', 1)} c={RED} n="✗" t="Cấm: Edit, Write" s="Không sửa, không ghi file" size={36} ss={28} /></Hien>
              <Hien a={at(15, 'vẫn')} flex><The a={at(15, 'vẫn')} c={TEAL} n="✓" t="Vẫn giữ công cụ trình duyệt" s="Cài ở bài sau" size={36} ss={28} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 160, top: 450, width: 1600}}><Hien a={at(15, 'nó')}><The a={at(15, 'nó')} c={CAM} n="!" t="Vẫn chạy được lệnh: xin chạy lệnh thì đọc kỹ rồi mới đồng ý" size={34} /></Hien></div>
            <Vien at={at(15, 'kết')} x={960} y={720} c={BLU} size={32}>Kết quả đúng: .claude/agents có 3 file · mở lại claude, gõ @ thấy cả 3</Vien>
          </Scene>

          {/* 16 lời giao cả đội */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Bước 4" lon="Giao việc cho cả đội" />
            <Loi a={at(16, 'nhờ')} x={100} y={210} w={1720} size={34} nhan="📝 Cả đội làm việc (đúng như bài)" dong={['Nhờ ra-soat-ma rà soát toàn bộ dự án, rồi nhờ trai-nghiem-nguoi-dung góp ý giao diện.', 'Gộp hai báo cáo thành một danh sách việc cần sửa, xếp theo mức quan trọng.', 'Chưa sửa gì, chờ tôi chọn.']} noi={2} na={at(16, 'chưa')} />
          </Scene>

          {/* 17 vòng làm việc */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Vòng làm việc <span style={{color: TEAL}}>ba nhịp</span></Giua>
            <Hang x={140} y={210} gap={30}>
              {([['🙋', 'Bạn chọn mục cần sửa', at(17, 'bạn'), BLU], ['🛠️', 'Cuộc trò chuyện chính sửa', at(17, 'cuộc'), TEAL], ['🔁', 'Gọi lại ra-soat-ma kiểm', at(17, 'rồi'), TIM]] as const).map(([e, t, a, c], i) => (
                <Hien key={t} a={a} flex><The a={a} c={c} n={String(i + 1)} t={`${e} ${t}`} size={34} /></Hien>
              ))}
            </Hang>
            <div style={{position: 'absolute', left: 140, top: 440, width: 1640}}><Hien a={at(17, 'nhớ')}><The a={at(17, 'nhớ')} c={RED} n="!" t="Subagent không biết bạn đã dặn gì trong cuộc trò chuyện" s="Điều nó cần biết phải nằm trong file trợ lý, CLAUDE.md, hoặc lời giao việc" size={36} ss={28} /></Hien></div>
          </Scene>

          {/* 18 hiểu lầm */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(18, 'trợ')}><The a={at(18, 'trợ')} c={RED} n="✗" t="“Trợ lý báo ổn là ổn”" s="Trợ lý cũng có thể sai: vẫn tự bấm thử chỗ quan trọng" size={36} ss={28} /></Hien>
              <Hien a={at(18, 'càng')}><The a={at(18, 'càng')} c={RED} n="✗" t="“Càng nhiều trợ lý càng tốt”" s="Mỗi lần gọi đều tốn lượt dùng: ba góc nhìn là đủ" size={36} ss={28} /></Hien>
              <Hien a={at(18, 'cho')}><The a={at(18, 'cho')} c={RED} n="✗" t="“Cho trợ lý rà soát quyền sửa cho nhanh”" s="Trợ lý chỉ đọc mới khách quan" size={36} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 19 mẹo */}
          <Scene from={st(19)} to={en(19)}>
            <Giua a={st(19) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🔍', 'Rà soát chỉ đọc', 'Tách người kiểm khỏi người sửa', BLU, at(19, 'trợ')], ['🎯', 'Mỗi trợ lý một góc nhìn', 'Mã · trải nghiệm · kiểm thử', TEAL, at(19, 'mỗi')], ['🔁', 'Gọi lại sau khi sửa', 'Bắt lỗi do chính lần sửa gây ra', TIM, at(19, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={230} w={540} h={440} from={st(19) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={90} />
            ))}
          </Scene>

          {/* 20 áp dụng */}
          <Scene from={st(20)} to={en(20)}>
            <Giua a={st(20) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>ứng dụng của bạn</span></Giua>
            <Cot x={300} y={240} w={1320} gap={24}>
              <Hien a={at(20, 'tạo')}><The a={at(20, 'tạo')} c={U.teal} n="1" t="Một trợ lý rà soát chỉ đọc" s="Dặn rõ dữ liệu nào tuyệt đối không được mất" size={38} ss={30} /></Hien>
              <Hien a={at(20, 'gọi')}><The a={at(20, 'gọi')} c={TIM} n="2" t="Gọi trước khi đưa lên mạng, sau mỗi đợt sửa lớn" size={38} /></Hien>
            </Cot>
          </Scene>

          {/* 21 đến lượt bạn */}
          <Scene from={st(21)} to={en(21)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tạo ra-soat-ma', 'tools chỉ có đọc', at(21, 'một')], ['Rà toàn bộ dự án', 'Tự bấm thử lỗi nặng nhất', at(21, 'hai')], ['Cả đội làm việc', 'Tự chọn mục cần sửa', at(21, 'ba')]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(21, 'chúc')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Chúc đội trợ lý của bạn làm việc ăn ý</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(21, 'chúc'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic. Ảnh chụp từ lần chạy thật khi soạn bài.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
