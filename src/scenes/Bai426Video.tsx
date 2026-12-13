// Video Làm website trên Desktop 26 (09/12/2026): "Dự án thực tế: website của chính bạn và quy trình dùng lại", theo KICH-BAN-BAI-426.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Bài không có ảnh; dựng bằng thẻ. Bài cuối khóa nên không có "Bài sau".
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
import voJ from '../vo426.json';
import tlJ from '../timeline426.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Đề tài', 1, 5], ['Tám chặng', 6, 8], ['An toàn', 9, 10], ['Dùng lại', 11, 13], ['Tự chấm', 14, 17]] as const;

const Y = '#f2c94c';
const Lenh: React.FC<{a: number; lines: React.ReactNode[]; y?: number; size?: number; x?: number; w?: number}> = ({a, lines, y = 210, size = 26, x = 160, w = 1600}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: '20px 30px', background: '#0f2430', fontFamily: 'monospace', fontSize: size, lineHeight: 1.55, color: '#e6f1f5'}}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </div>
  );
};

// Danh sách kiểm tra có ô đánh dấu
const KiemTra: React.FC<{rows: (readonly [string, number])[]; y: number}> = ({rows, y}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 160, right: 160, top: y}}>
      <div style={{...card, padding: '6px 0'}}>
        {rows.map(([t, a], i) => {
          const on = f >= a;
          return (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '13px 28px', borderTop: i ? '1px solid #eef1f5' : 'none', opacity: on ? 1 : 0.35}}>
              <div style={{width: 34, height: 34, borderRadius: 8, border: `3px solid ${on ? TEAL : '#b8c0cc'}`, background: on ? TEAL : '#fff', color: '#fff', fontSize: 24, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on ? '✓' : ''}</div>
              <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 700, color: U.ink}}>{t}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai426Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 26 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Dự án thực tế: website của chính bạn</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🎓 Đã học xong các bài trước của khóa</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'biết')} flex><The a={at(1, 'biết')} c={TIM} n="🌐" t="Website thật cho công việc của bạn" s="Từ đầu tới lúc gửi link cho khách" size={30} ss={24} style={{minHeight: 140}} /></Hien>
              <Hien a={at(1, 'chia')} flex><The a={at(1, 'chia')} c={TEAL} n="🗓️" t="Chia 3–4 buổi" size={30} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(1, 'bài')} x={960} y={620} c={CAM} size={30}>Không bắt buộc, nhưng là cách tốt nhất biến điều đã học thành kỹ năng</Vien>
          </Scene>

          {/* 2 tự làm */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Làm theo hướng dẫn ≠ tự làm" lon="Lần này bạn tự quyết" />
            <Hang x={160} y={220} gap={20}>
              <Hien a={at(2, 'trong')} flex><The a={at(2, 'trong')} c={BLU} n="📘" t="Trong khóa" s="Đề bài đã có sẵn" size={30} ss={25} style={{minHeight: 150}} /></Hien>
              <Hien a={at(2, 'ở')} flex><The a={at(2, 'ở')} c={TIM} n="🧭" t="Bài này" s="Làm gì, bỏ gì, khi nào coi là xong" size={30} ss={25} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(2, 'hãy')} x={960} y={460} c={TEAL} size={30}>Chọn việc thật: người thật dùng mới có phản hồi thật</Vien>
          </Scene>

          {/* 3 chia buổi */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Gợi ý lịch" lon="Chia buổi" />
            <Hang x={160} y={200} gap={14}>
              {([['Buổi 1', 'Chặng 1–3', 'Mô tả, sổ tay, trang chủ', at(3, 'buổi', 1)], ['Buổi 2', 'Chặng 4–5', 'Đủ trang, kiểm tra', at(3, 'buổi', 2)], ['Buổi 3', 'Chặng 6–8', 'Đưa lên mạng, liên hệ và pháp lý, dùng thử, lưu quy trình', at(3, 'buổi', 3)], ['Buổi 4', 'Nếu cần', 'Sửa theo phản hồi', at(3, 'thêm')]] as const).map(([b, c2, s2, a], i) => (
                <Hien key={b} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={b} s={`${c2}: ${s2}`} size={30} ss={22} style={{minHeight: 190}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 4 đề tài */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1" lon="Chọn đề tài vừa sức" />
            <Cot x={160} y={190} w={1600} gap={8}>
              {([['🏪', 'Chủ cửa hàng', 'Sản phẩm, giờ mở cửa → khách nhắn Zalo hoặc gọi', at(4, 'chủ')], ['🧑‍💻', 'Người làm tự do', 'Hồ sơ năng lực → khách gửi yêu cầu báo giá', at(4, 'người')], ['👩‍🏫', 'Giáo viên, gia sư', 'Lớp, lịch học → khách đăng ký học thử', at(4, 'giáo')], ['🎪', 'Người tổ chức sự kiện', 'Trang một sự kiện → đăng ký tham gia', at(4, 'người', 1)], ['🍜', 'Quán ăn', 'Thực đơn, địa chỉ → đặt bàn qua điện thoại', at(4, 'quán')]] as const).map(([e, t, s2, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i % ACC.length]} n={e} t={t} s={s2} size={25} ss={21} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 5 điều kiện */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Đề tài vừa sức khi" lon="Bốn điều kiện" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 200, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>
              <Hien a={at(5, 'tối')}><The a={at(5, 'tối')} c={BLU} n="5" t="Tối đa 5 trang" size={30} style={{minHeight: 110}} /></Hien>
              <Hien a={at(5, 'chưa')}><The a={at(5, 'chưa')} c={CAM} n="💳" t="Chưa có thanh toán trực tuyến" size={30} style={{minHeight: 110}} /></Hien>
              <Hien a={at(5, 'chưa', 1)}><The a={at(5, 'chưa', 1)} c={CAM} n="👤" t="Chưa có tài khoản người dùng" size={30} style={{minHeight: 110}} /></Hien>
              <Hien a={at(5, 'bạn')}><The a={at(5, 'bạn')} c={TEAL} n="📷" t="Thông tin thật, ảnh có quyền sử dụng" size={30} style={{minHeight: 110}} /></Hien>
            </div>
          </Scene>

          {/* 6 chặng 1–4 */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2 · tám chặng" lon="Chặng 1–4" />
            <Cot x={160} y={190} w={1600} gap={10}>
              {([['1', 'Mô tả', '7 câu hỏi · MO-TA.md · duyệt kế hoạch ở Plan', at(6, 'chặng', 1)], ['2', 'Sổ tay', 'CLAUDE.md dưới 25 dòng', at(6, 'chặng', 2)], ['3', 'Trang chủ', 'Một trang cho đúng · kiểm tra 5 giây, 1 phút, 5 phút', at(6, 'chặng', 3)], ['4', 'Đủ trang', 'Trang, menu, ảnh thật · sửa bằng ảnh chụp', at(6, 'chặng', 4)]] as const).map(([n, t, s2, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i % ACC.length]} n={n} t={t} s={s2} size={27} ss={22} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 7 chặng 5–8 */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2 · tám chặng" lon="Chặng 5–8" />
            <Cot x={160} y={190} w={1600} gap={10}>
              {([['5', 'Kiểm tra', 'Màn hình 360px · liên kết · nén ảnh · tách public', at(7, 'chặng')], ['6', 'Lưu và đưa lên', '.gitignore · GitHub Private · đưa lên mạng · mở trên điện thoại', at(7, 'chặng', 1)], ['7', 'Liên hệ và pháp lý', 'Nút liên hệ · trang chính sách nếu thu thông tin · SEO', at(7, 'chặng', 2)], ['8', 'Dùng thử, lưu quy trình', '3 người thật dùng thử · sửa · QUY-TRINH.md', at(7, 'chặng', 3)]] as const).map(([n, t, s2, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[(i + 4) % ACC.length]} n={n} t={t} s={s2} size={27} ss={22} /></Hien>
              ))}
            </Cot>
            <TuMoi a={at(7, 'gitignore', 1)} tu=".gitignore" nghia="Danh sách file không đưa lên GitHub" x={160} y={680} w={1600} />
          </Scene>

          {/* 8 mắc kẹt */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Mắc kẹt ở đâu" lon="Dùng ngay quy tắc đã học" />
            <Hang x={160} y={220} gap={14}>
              {([['2️⃣', 'Sửa hai lần chưa xong'], ['✋', 'Dừng, tổng hợp lại'], ['🆕', 'Mở phiên mới']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(8, 'sửa') + i * 25} flex><The a={at(8, 'sửa') + i * 25} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 9 an toàn 1 */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3 · trước khi gửi link" lon="Danh sách an toàn" />
            <KiemTra y={190} rows={[
              ['Không còn chỗ cần bổ sung hay nội dung mẫu', at(9, 'không')],
              ['Giá, địa chỉ, số điện thoại: bạn đã đọc lại', at(9, 'mọi')],
              ['Không có đánh giá, số liệu, chứng nhận không có thật', at(9, 'không', 1)],
              ['Mọi ảnh đều có nguồn hợp lệ', at(9, 'mọi', 1)],
            ]} />
          </Scene>

          {/* 10 an toàn 2 */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3 · tiếp" lon="Danh sách an toàn" />
            <KiemTra y={190} rows={[
              ['File nội bộ như /MO-TA.md không mở được trên mạng', at(10, 'file')],
              ['Kho GitHub Private, đã bật xác thực hai lớp', at(10, 'kho')],
              ['Không có mật khẩu hay khóa bí mật trong dự án', at(10, 'không', 1)],
              ['Đúng gói phù hợp với mục đích kinh doanh', at(10, 'dùng')],
              ['Thu thông tin khách: đã nêu mục đích, có chính sách', at(10, 'có', 1)],
            ]} />
          </Scene>

          {/* 11 dùng thử */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4 · ba người chưa biết về dự án" lon="Cho người thật dùng thử" />
            <Lenh a={at(11, 'gửi')} y={200} size={28} lines={[<>“Giả sử bạn cần <span style={{color: Y}}>[việc chính]</span>, hãy thử dùng website này.”</>]} />
            <Hang x={160} y={360} gap={20}>
              <Hien a={at(11, 'rồi')} flex><The a={at(11, 'rồi')} c={BLU} n="🤐" t="Im lặng quan sát" s="Đừng giải thích" size={30} ss={25} style={{minHeight: 140}} /></Hien>
              <Hien a={at(11, 'chỗ')} flex><The a={at(11, 'chỗ')} c={RED} n="📍" t="Chỗ họ khựng lại" s="Chính là chỗ cần sửa" size={30} ss={25} style={{minHeight: 140}} /></Hien>
            </Hang>
          </Scene>

          {/* 12 prompt quy trình */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Biến việc đã làm thành tài sản dùng lại" lon="Tạo QUY-TRINH.md" />
            <Lenh a={at(12, 'nhờ')} y={190} size={24} lines={[
              'Xem lại dự án này và tạo file QUY-TRINH.md gồm:',
              '1. Các bước tôi đã làm, theo đúng thứ tự.',
              <>2. Các prompt hiệu quả nhất, thay tên riêng bằng <span style={{color: Y}}>[Ô TRỐNG]</span>.</>,
              '3. Bản mẫu sổ tay dự án cho website mới.',
              '4. Những lỗi đã gặp và cách xử lý.',
              '5. Danh sách kiểm tra trước ra mắt.',
              <span style={{opacity: V(f, at(12, 'dưới')), color: Y}}>Dưới 100 dòng. Không đưa thông tin riêng của khách hay bí mật vào file.</span>,
            ]} />
          </Scene>

          {/* 13 làm cho khách */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Sau khi có QUY-TRINH.md" lon="Đọc lại, giữ ở nơi dễ tìm" />
            <Vien at={at(13, 'đọc')} x={960} y={230} c={TEAL} size={28}>Sửa theo kinh nghiệm thực của bạn</Vien>
            <Hang x={160} y={320} gap={14}>
              {([['🪪', 'Tên miền, tài khoản đứng tên khách'], ['📦', 'Bàn giao đủ'], ['🤝', 'Thống nhất ai cập nhật']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(13, 'nếu') + i * 25} flex><The a={at(13, 'nếu') + i * 25} c={ACC[i]} n={e} t={t} size={28} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <div style={{position: 'absolute', left: 160, top: 490, fontFamily: FONT, fontSize: 24, color: '#5b6475', opacity: V(f, at(13, 'nếu'))}}>Khi nhận làm website cho người khác</div>
          </Scene>

          {/* 14 tự chấm */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 5 · 10 tiêu chí × 0–2 điểm" lon="Tự chấm" />
            <Cot x={160} y={190} w={900} gap={8}>
              {['Người lạ hiểu trong 5 giây', 'Thông tin không bịa', 'Dùng tốt trên điện thoại thật', 'Đã có 3 người dùng thử', 'Bạn tự cập nhật được'].map((t, i) => (
                <Hien key={t} a={at(14, 'ví') + i * 12}><The a={at(14, 'ví') + i * 12} c={BLU} n="/2" t={t} size={25} /></Hien>
              ))}
            </Cot>
            <Cot x={1120} y={190} w={640} gap={12}>
              <Hien a={at(14, 'từ', 1)}><The a={at(14, 'từ', 1)} c={TEAL} n="16+" t="Tự làm, vận hành được website nhỏ" size={25} /></Hien>
              <Hien a={at(14, 'từ', 2)}><The a={at(14, 'từ', 2)} c={CAM} n="12" t="12–15: bổ sung dòng còn thấp" size={25} /></Hien>
              <Hien a={at(14, 'dưới')}><The a={at(14, 'dưới')} c={RED} n="<12" t="Xem lại bài, làm thêm một vòng" size={25} /></Hien>
            </Cot>
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(15, 'phải')}><The a={at(15, 'phải')} c={RED} n="✗" t="“Phải thật hoàn hảo mới ra mắt”" s={f >= at(15, 'sai') ? 'Đạt danh sách an toàn là có thể ra mắt' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(15, 'thêm')}><The a={at(15, 'thêm')} c={RED} n="✗" t="“Thêm nhiều trang là thêm giá trị”" s={f >= at(15, 'sai', 1) ? 'Mỗi trang đều phải được cập nhật' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(15, 'website')}><The a={at(15, 'website')} c={RED} n="✗" t="“Website xong là hết việc”" s={f >= at(15, 'sai', 2) ? 'Giá, giờ mở cửa thay đổi: rà lại mỗi tháng' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 16 mẹo */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['📒', 'Lưu QUY-TRINH.md', 'Ngay khi xong', TIM, at(16, 'lưu')], ['🤐', 'Người lạ dùng thử', 'Bạn im lặng', CAM, at(16, 'người')], ['🗓️', 'Rà website', 'Mỗi tháng', TEAL, at(16, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(16) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Chọn đề tài', 'Vừa sức, tối đa 5 trang', at(17, 'một')], ['Đi tám chặng', 'Trong 3–4 buổi', at(17, 'hai')], ['An toàn, dùng thử', '3 người thật, rồi tự chấm', at(17, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(17, 'đây')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài cuối của khóa · chúc bạn sớm gửi link website đầu tiên</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'đây'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. GitHub, Netlify, Zalo là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
