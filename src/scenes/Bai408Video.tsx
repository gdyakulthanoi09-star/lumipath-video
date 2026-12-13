// Video Làm website trên Desktop 8 (09/12/2026): "Từ ý tưởng đến bản mô tả: website và PRD", theo KICH-BAN-BAI-408.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Bài không có ảnh.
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
import {card, Cot, Giua, Hang, Hien, Phim, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo408.json';
import tlJ from '../timeline408.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Prompt tốt', 1, 5], ['Bảy câu hỏi', 6, 8], ['Hỏi ngược, lưu file', 9, 12], ['Duyệt kế hoạch', 13, 15], ['Tự làm', 16, 19]] as const;

const Hoi: React.FC<{a: number; so: string; hoi: string; dap: string; c: string; nhan?: boolean}> = ({a, so, hoi, dap, c, nhan}) => (
  <Hien a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 22, padding: '16px 26px', borderLeft: `8px solid ${c}`, background: nhan ? '#fff8e1' : '#fff'}}>
    <span style={{width: 46, height: 46, borderRadius: 23, background: c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 800}}>{so}</span>
    <span style={{width: 560, fontFamily: FONT, fontSize: 29, fontWeight: 800, color: U.ink}}>{hoi}</span>
    <span style={{flex: 1, fontFamily: FONT, fontSize: 27, fontWeight: 600, color: '#5b6475'}}>{dap}</span>
  </div></Hien>
);

export type VideoProps = {mcDebug?: boolean};
export const Bai408Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 8 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Từ ý tưởng đến bản mô tả</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🎚️ Đã biết bốn chế độ cho phép</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'viết')} flex><The a={at(1, 'viết')} c={TEAL} n="📝" t="Bản mô tả một trang: MO-TA.md" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'duyệt')} flex><The a={at(1, 'duyệt')} c={TIM} n="🗺️" t="Duyệt kế hoạch dựng" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 hai câu */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="So hai câu giao việc" lon="Claude phải đoán bao nhiêu?" />
            <Cot x={160} y={200} w={1600} gap={16}>
              <Hien a={at(2, 'làm')}><The a={at(2, 'làm')} c={RED} n="✗" t="“Làm cho tôi website bán hoa”" size={32} /></Hien>
              <Hien a={at(2, 'và')}><The a={at(2, 'và')} c={TEAL} n="✓" t="“Website 4 trang, tiệm hoa Đà Lạt, khách đặt hoa sinh nhật qua Zalo, màu kem và đỏ gạch”" size={30} /></Hien>
            </Cot>
            <Vien at={at(2, 'câu', 1)} x={960} y={480} c={CAM} size={30}>Câu đầu: Claude đoán hàng chục quyết định · mỗi lần sai là một lượt sửa</Vien>
          </Scene>

          {/* 3 bản đồ */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Ví dụ đời thường" lon="Prompt như nhập điểm đến" />
            {([['🤷', '“Chỗ nào vui vui”', 'Bản đồ chịu', RED, at(3, 'chỗ')], ['🗺️', '“Chợ Bến Thành, đường nhanh nhất, đi xe máy”', 'Có ngay lộ trình', TEAL, at(3, 'chợ')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={400} from={st(3) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={84} />
            ))}
          </Scene>

          {/* 4 ba tiêu chí */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Prompt tốt có" lon="Ba thứ" />
            <Cot x={160} y={200} w={1600} gap={14}>
              {([['Rõ ràng', '“Làm cho đẹp” → “Nền trắng, chữ to, nút màu cam”', at(4, 'rõ')], ['Cụ thể', '“Nhắc tưới cây” → “Thêm cây, bấm đã tưới, xóa, nhóm theo vị trí”', at(4, 'cụ')], ['Có bối cảnh', '“Cả nhà 4 người cùng xem trên điện thoại khi đi chợ”', at(4, 'có', 1)]] as const).map(([p, q, a], i) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '20px 28px', borderLeft: `8px solid ${ACC[i]}`}}>
                  <span style={{width: 260, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: ACC[i]}}>{p}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: U.ink}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 5 PRD */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Khái niệm" lon="Bản mô tả một trang" />
            <Hang x={160} y={210} gap={18}>
              <Hien a={at(5, 'khái')} flex><The a={at(5, 'khái')} c={TEAL} n="🌐" t="Website: bản mô tả" s="Gom đủ ba thứ vào một chỗ" size={34} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(5, 'với')} flex><The a={at(5, 'với')} c={TIM} n="💻" t="Phần mềm: PRD" s="Cùng một ý" size={34} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(5, 'cùng')} x={960} y={440} c={BLU} size={34}>Nghĩ xong rồi mới giao việc</Vien>
            <TuMoi a={at(5, 'prd', 1)} tu="PRD" nghia="Tài liệu mô tả yêu cầu sản phẩm: làm gì, cho ai, khi nào là xong" x={160} y={540} w={1600} />
          </Scene>

          {/* 6–7 bảy câu hỏi */}
          <Scene from={st(6)} to={en(7)}>
            <div style={{position: 'absolute', left: 120, top: 60, opacity: V(f, st(6) + 4)}}><Nho size={28} c={TEAL}>Bước 1 · trả lời ngắn trong Notepad · ví dụ Tiệm hoa Mộc Miên</Nho><H1 size={48}>Bảy câu hỏi</H1></div>
            <Cot x={120} y={175} w={1680} gap={9}>
              <Hoi a={at(6, 'một', 1)} so="1" hoi="Website của ai, bán gì?" dap="Tiệm hoa nhỏ ở Đà Lạt, hoa bó và hoa giỏ" c={TEAL} />
              <Hoi a={at(6, 'hai')} so="2" hoi="Khách là ai?" dap="25–45 tuổi, đặt hoa sinh nhật, kỷ niệm" c={BLU} />
              <Hoi a={at(6, 'ba')} so="3" hoi="Khách vào để làm gì?" dap="Xem mẫu, biết giá khoảng, nhắn Zalo đặt" c={TIM} />
              <Hoi a={at(7, 'bốn')} so="4" hoi="Việc quan trọng nhất?" dap="Bấm nút “Nhắn Zalo”" c={CAM} nhan />
              <Hoi a={at(7, 'năm')} so="5" hoi="Có những trang nào?" dap="Trang chủ, Sản phẩm, Giới thiệu, Liên hệ" c={TEAL} />
              <Hoi a={at(7, 'sáu')} so="6" hoi="Phong cách ra sao?" dap="Ấm áp, nhẹ nhàng; kem và đỏ gạch" c={BLU} />
              <Hoi a={at(7, 'bảy')} so="7" hoi="Điều gì không được làm?" dap="Không bịa đánh giá, không ghi giá chưa chắc" c={RED} />
            </Cot>
          </Scene>

          {/* 8 câu 4, phong cách */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Đáng giá nhất, hay bị bỏ qua nhất" lon="Câu 4: một việc chính" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(8, 'website')}><The a={at(8, 'website')} c={CAM} n="🎯" t="Website chỉ nên có một việc chính bạn muốn khách làm" size={32} /></Hien>
              <Hien a={at(8, 'tả')}><The a={at(8, 'tả')} c={BLU} n="👁️" t="Tả phong cách bằng thứ nhìn thấy: màu, chữ to hay nhỏ" s="Không viết “đẹp, hiện đại, sang trọng”" size={32} ss={26} /></Hien>
              <Hien a={at(8, 'tốt')}><The a={at(8, 'tốt')} c={TEAL} n="📸" t="Chụp một website bạn thích, nói rõ thích điều gì" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 9 hỏi ngược */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2 · phiên mới, chế độ Plan" lon="Để Claude hỏi ngược bạn" />
            <div style={{position: 'absolute', left: 160, top: 210, width: 1600, opacity: V(f, at(9, 'dán'))}}>
              <div style={{...card, padding: '24px 32px', background: '#0f2430', fontFamily: 'monospace', fontSize: 27, lineHeight: 1.55, color: '#e6f1f5'}}>
                <div>Tôi sắp làm website cho một tiệm nhỏ và chưa biết code.</div>
                <div style={{color: '#9fb3bd'}}>[dán 7 câu trả lời của bạn]</div>
                <div style={{color: f >= at(9, 'nhờ') ? '#f2c94c' : '#e6f1f5'}}>Hãy hỏi tôi tối đa 5 câu về những điều còn thiếu… kèm một gợi ý trả lời.</div>
                <div>Chưa tạo file nào.</div>
              </div>
            </div>
          </Scene>

          {/* 10 tối đa 5 */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Có chủ ý" lon="Tối đa 5 câu" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(10, 'tối')}><The a={at(10, 'tối')} c={CAM} n="⚠️" t="Không giới hạn: dễ nhận 20 câu và bỏ cuộc giữa chừng" size={32} /></Hien>
              <Hien a={at(10, 'trả')}><The a={at(10, 'trả')} c={TEAL} n="✍️" t="Trả lời ngắn · chưa biết thì ghi “chưa có, để sau”" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 11 lưu file */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3 · chế độ Manual" lon="Lưu thành MO-TA.md" />
            <Hang x={120} y={210} gap={12}>
              {(['Giới thiệu', 'Khách hàng', 'Việc chính', 'Danh sách trang', 'Phong cách', 'Điều không được làm'] as const).map((t, i) => (
                <Hien key={t} a={at(11, 'gồm') + i * 10} flex><The a={at(11, 'gồm') + i * 10} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={26} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: V(f, at(11, 'chỗ'))}}>
              <span style={{padding: '12px 30px', borderRadius: 12, background: '#fff8e1', border: '3px solid #f2c94c', fontFamily: 'monospace', fontSize: 40, fontWeight: 800, color: '#8a5a00'}}>[CẦN BỔ SUNG]</span>
            </div>
            <Vien at={at(11, 'chỗ') + 20} x={960} y={540} c={CAM} size={28}>Chỗ chưa có thông tin thật</Vien>
          </Scene>

          {/* 12 kết quả */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 3" lon="Mở file ra đọc lại" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(12, 'kiểm')}><The a={at(12, 'kiểm')} c={BLU} n="📄" t="Kiểm tên file MO-TA.md rồi đồng ý" size={32} /></Hien>
              <Hien a={at(12, 'mở')}><The a={at(12, 'mở')} c={RED} n="⚠️" t="Sai ở đây sẽ nhân lên ở tất cả các trang" size={32} /></Hien>
            </Cot>
            <Vien at={at(12, 'kết')} x={960} y={440} c={TEAL} size={30}>✓ tiem-hoa có MO-TA.md, đủ 6 mục</Vien>
            <TuMoi a={at(12, 'chấm', 1)} tu="File .md" nghia="File chữ thường, mở được bằng Notepad" x={160} y={530} w={1600} />
          </Scene>

          {/* 13 xin kế hoạch */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 4 · chế độ Plan" lon="Xin kế hoạch dựng" />
            <div style={{position: 'absolute', left: 160, top: 210, width: 1600, opacity: V(f, at(13, 'nhờ'))}}>
              <div style={{...card, padding: '24px 32px', background: '#0f2430', fontFamily: 'monospace', fontSize: 27, lineHeight: 1.55, color: '#e6f1f5'}}>
                <div>Đọc MO-TA.md. Đề xuất kế hoạch dựng website này bằng <span style={{color: '#f2c94c'}}>HTML và CSS thuần</span>,</div>
                <div>không cần cài đặt thêm gì, để dễ đưa lên mạng về sau.</div>
                <div style={{opacity: V(f, at(13, 'liệt'))}}>Liệt kê: các file sẽ tạo, nội dung từng trang, thứ tự làm. Chưa sửa file nào.</div>
              </div>
            </div>
            <TuMoi a={at(13, 'html', 1)} tu="HTML, CSS" nghia="HTML là khung trang; CSS là màu sắc và bố cục" x={160} y={480} w={1600} />
          </Scene>

          {/* 14 soi 4 điểm */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Đọc kế hoạch" lon="Soi bốn điểm" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['Đủ các trang đã liệt kê chưa?', at(14, 'đủ')], ['Nút Zalo có ngay đầu trang chủ không?', at(14, 'nút')], ['Có thứ không yêu cầu: giỏ hàng, đăng nhập, cơ sở dữ liệu?', at(14, 'có', 1)], ['Claude có tự nghĩ ra số liệu, lời khen của khách?', at(14, 'claude')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i]} n={String(i + 1)} t={t} size={30} /></Hien>
              ))}
            </Cot>
            <Vien at={at(14, 'thấy')} x={960} y={700} c={TEAL} size={30}>Thấy thừa thì nói thẳng: “Bỏ giỏ hàng, khách đặt qua Zalo”</Vien>
          </Scene>

          {/* 15 nguyên tắc */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Nguyên tắc" lon="Nghĩ xong mới giao việc" />
            <Hang x={160} y={220} gap={20}>
              <Hien a={at(15, 'sửa')} flex><The a={at(15, 'sửa')} c={TEAL} n="⏱️" t="Sửa trong kế hoạch" s="Vài giây" size={36} ss={30} style={{minHeight: 160}} /></Hien>
              <Hien a={at(15, 'sửa', 1)} flex><The a={at(15, 'sửa', 1)} c={RED} n="⏳" t="Sửa sau khi dựng 4 trang" s="Cả buổi, nhiều lượt dùng" size={36} ss={30} style={{minHeight: 160}} /></Hien>
            </Hang>
          </Scene>

          {/* 16–17 hiểu lầm */}
          <Scene from={st(16)} to={en(17)}>
            <Giua a={st(16) + 4}>Bốn <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={12}>
              <Hien a={at(16, 'viết')}><The a={at(16, 'viết')} c={RED} n="✗" t="“Viết mô tả mất thời gian, cứ làm rồi sửa”" s={f >= at(16, 'sai') ? 'Sửa nhiều vòng tốn hơn 20 phút trả lời câu hỏi' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'mô', 1)}><The a={at(16, 'mô', 1)} c={RED} n="✗" t="“Mô tả càng dài càng tốt”" s={f >= at(16, 'sai', 1) ? 'Một trang là đủ' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(17, 'claude')}><The a={at(17, 'claude')} c={RED} n="✗" t="“Claude sẽ tự biết giá và địa chỉ tiệm”" s={f >= at(17, 'sai') ? 'Thiếu thông tin thật thì có thể điền thứ nghe hợp lý nhưng sai' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(17, 'không')}><The a={at(17, 'không')} c={RED} n="✗" t="“Không nói cách làm thì Claude tự chọn cách tốt nhất”" s={f >= at(17, 'sai', 2) ? 'Nói rõ: HTML và CSS thuần, không cài thêm gì' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 18 mẹo */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🎯', 'Viết câu 4 trước tiên', 'Mọi trang phục vụ việc chính', CAM, at(18, 'viết')], ['📸', 'Đưa ảnh website bạn thích', 'Nói rõ thích gì', BLU, at(18, 'đưa')], ['🏷️', 'Đánh dấu [CẦN BỔ SUNG]', 'Không để Claude điền giá, địa chỉ, lời khen', TIM, at(18, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(18) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 19 đến lượt bạn */}
          <Scene from={st(19)} to={en(19)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Trả lời 7 câu hỏi', 'Cho website của bạn', at(19, 'một')], ['Hỏi ngược, lưu file', 'Tối đa 5 câu → MO-TA.md', at(19, 'hai')], ['Xin kế hoạch ở Plan', 'Soi bốn điểm', at(19, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(19, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: dựng trang chủ đầu tiên</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(19, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Zalo là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
