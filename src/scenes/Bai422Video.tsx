// Video Làm website trên Desktop 22 (09/12/2026): "Đưa website lên Hostinger, an toàn từ địa chỉ tạm", theo KICH-BAN-BAI-422.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Hostinger cần đăng nhập nên dựng bằng thẻ.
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
import voJ from '../vo422.json';
import tlJ from '../timeline422.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Chuẩn bị', 1, 3], ['Kế hoạch', 4, 6], ['Địa chỉ tạm', 7, 10], ['Tên miền thật', 11, 12], ['Cập nhật', 13, 13], ['Tự làm', 14, 16]] as const;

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

// Ô chọn chế độ (Plan / Manual)
const CheDo: React.FC<{a: number; ten: string; c: string; x: number; y: number}> = ({a, ten, c, x, y}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, top: y, padding: '10px 22px', borderRadius: 12, background: c, color: '#fff', fontFamily: FONT, fontSize: 26, fontWeight: 800, opacity: V(f, a)}}>Chế độ: {ten}</div>;
};

export type VideoProps = {mcDebug?: boolean};
export const Bai422Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 22 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Đưa website lên Hostinger</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🔌 Đã nối Claude với Hostinger</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'thử')} flex><The a={at(1, 'thử')} c={TEAL} n="1" t="Thử trên địa chỉ tạm" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'gắn')} flex><The a={at(1, 'gắn')} c={CAM} n="2" t="Rồi mới gắn tên miền" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 thứ tự an toàn */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="“Đưa website lên đi” là câu dễ gây tai nạn nhất" lon="Ghi đè, không hoàn tác được" />
            <Vien at={at(2, 'thao')} x={960} y={250} c={RED} size={30}>Đưa lên = ghi đè nội dung hiện có · không hoàn tác được</Vien>
            <Hang x={160} y={330} gap={12}>
              {([['1', 'Xin kế hoạch', at(2, 'xin')], ['2', 'Làm trên địa chỉ tạm', at(2, 'làm')], ['3', 'Kiểm tra', at(2, 'kiểm')], ['4', 'Rồi mới tới địa chỉ thật', at(2, 'chạm')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 3 đường lùi */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1 · trước mỗi lần đưa lên" lon="Chuẩn bị đường lùi" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(3, 'trong')}><The a={at(3, 'trong')} c={BLU} n="1" t="GitHub Desktop: tab Changes trống, còn thay đổi thì commit" size={30} /></Hien>
              <Hien a={at(3, 'website')}><The a={at(3, 'website')} c={CAM} n="2" t="Website đích đã có nội dung: sao lưu trong trang quản lý Hostinger" size={30} /></Hien>
            </Cot>
            <Vien at={at(3, 'github', 1)} x={960} y={440} c={RED} size={28}>GitHub không giữ thứ chỉ có trên máy chủ, như dữ liệu WordPress cũ</Vien>
          </Scene>

          {/* 4 prompt kế hoạch 1 */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 2 · phiên Local trên tiem-hoa" lon="Xin kế hoạch trước" />
            <CheDo a={at(4, 'mở')} ten="Plan" c={TIM} x={1500} y={110} />
            <Lenh a={at(4, 'nói')} y={200} size={25} lines={[
              <>Tôi muốn đưa website tĩnh lên Hostinger, <span style={{color: Y}}>chỉ NỘI DUNG thư mục public</span>.</>,
              'Không đưa MO-TA.md, CLAUDE.md, .git hay bất cứ file nào ngoài public.',
              <span style={{opacity: V(f, at(4, 'dùng'))}}>Dùng <span style={{color: Y}}>tên miền phụ tạm miễn phí</span> của Hostinger, không dùng tên miền thật.</span>,
            ]} />
          </Scene>

          {/* 5 bốn ý */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Hãy cho tôi biết, chưa thực hiện" lon="Đọc câu trả lời đủ bốn ý" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
              {([['1', 'Website nào được tạo hoặc bị ghi đè', at(5, 'website')], ['2', 'Những file nào sẽ tải lên', at(5, 'những')], ['3', 'Công cụ nào không thể hoàn tác', at(5, 'công')], ['4', 'Có phát sinh chi phí không', at(5, 'có')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 96}} /></Hien>
              ))}
            </div>
            <Vien at={at(5, 'một')} x={960} y={450} c={RED} size={28}>Một ý chưa rõ, hoặc định ghi đè website đang có: dừng</Vien>
          </Scene>

          {/* 6 gợi ý màu xám */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Sau mỗi lượt" lon="Đừng bấm gợi ý màu xám" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 210, opacity: V(f, at(6, 'sau'))}}>
              <div style={{...card, padding: '22px 28px', fontFamily: FONT, fontSize: 30, color: '#a7afbd'}}>Thực hiện kế hoạch luôn…<span style={{marginLeft: 20, fontSize: 20, padding: '2px 10px', borderRadius: 6, background: '#eef1f5'}}>Tab</span></div>
              <div style={{marginTop: 8, fontFamily: FONT, fontSize: 18, color: '#9aa3b2'}}>Hình minh họa dựng lại</div>
            </div>
            <Vien at={at(6, 'với')} x={960} y={400} c={RED} size={30}>Kết nối có thể ghi đè: tự gõ yêu cầu của mình</Vien>
          </Scene>

          {/* 7 thực hiện */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 3" lon="Thực hiện trên địa chỉ tạm" />
            <CheDo a={at(7, 'chuyển')} ten="Manual" c={BLU} x={1480} y={110} />
            <Lenh a={at(7, 'chuyển')} y={200} size={26} lines={[
              'Thực hiện đúng kế hoạch trên, chỉ với website tạm vừa nêu.',
              <span style={{color: Y}}>Hỏi tôi trước mỗi bước ghi đè.</span>,
              'Xong thì đưa tôi địa chỉ để kiểm tra.',
            ]} />
            <Vien at={at(7, 'mỗi', 1)} x={960} y={430} c={CAM} size={28}>Mỗi lần xin phép: tên website có đúng là website tạm?</Vien>
          </Scene>

          {/* 8 địa chỉ tạm */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Nhận ra địa chỉ tạm" lon="…hostingersite.com" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 200, opacity: V(f, at(8, 'website'))}}>
              <div style={{...card, padding: '16px 24px', fontFamily: 'monospace', fontSize: 30, color: U.ink, borderLeft: `8px solid ${TEAL}`}}>🔒 ten-tam-vi-du.<span style={{color: TEAL, fontWeight: 800}}>hostingersite.com</span></div>
              <div style={{marginTop: 8, fontFamily: FONT, fontSize: 18, color: '#9aa3b2'}}>Hình minh họa dựng lại · tên trước dấu chấm do Hostinger đặt</div>
            </div>
            <Vien at={at(8, 'thao')} x={960} y={360} c={BLU} size={28}>Tải lên chạy lệnh trên máy bạn: chỉ làm được trong phiên Local</Vien>
            <TuMoi a={at(8, 'địa', 2)} tu="Địa chỉ tạm" nghia="Đường link thử miễn phí, khách chưa biết tới" x={160} y={440} w={1600} />
          </Scene>

          {/* 9 kiểm tra */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 4 · như bài Netlify" lon="Kiểm tra trên địa chỉ tạm" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
              {([['📱', 'Điện thoại, mạng di động', at(9, 'mở')], ['👆', 'Bấm đủ 4 trang và nút liên hệ', at(9, 'bấm')], ['🚫', '/MO-TA.md phải báo không tìm thấy', at(9, 'thêm')], ['🖼️', 'Kiểm ảnh: máy chủ phân biệt chữ hoa, thường', at(9, 'kiểm', 1)]] as const).map(([n, t, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 100}} /></Hien>
              ))}
            </div>
          </Scene>

          {/* 10 sửa ở máy */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Có lỗi trên địa chỉ tạm" lon="Sửa ở máy, không sửa trên máy chủ" />
            <Hang x={160} y={220} gap={12}>
              {([['1', 'Sửa thư mục trên máy', at(10, 'mọi')], ['2', 'Commit', at(10, 'mọi') + 15], ['3', 'Đưa lên lại', at(10, 'mọi') + 30]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={30} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(10, 'đừng')} x={960} y={400} c={RED} size={28}>Sửa trực tiếp trên máy chủ: bản trên máy và trên mạng lệch nhau</Vien>
          </Scene>

          {/* 11 gắn tên miền */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 5 · chưa thực hiện" lon="Kế hoạch gắn tên miền thật" />
            <CheDo a={at(11, 'chọn')} ten="Plan" c={TIM} x={1500} y={110} />
            <Lenh a={at(11, 'chọn')} y={200} size={25} lines={[
              'Tôi muốn website tạm trên Hostinger dùng tên miền [ten-mien-cua-ban.vn].',
              <>Liệt kê <span style={{color: Y}}>TẤT CẢ</span> thay đổi DNS bạn định làm, bản ghi hiện có nào sẽ bị thay,</>,
              <>và email theo tên miền của tôi có bị ảnh hưởng không. <span style={{color: Y}}>Chưa thực hiện.</span></>,
            ]} />
            <Vien at={at(11, 'trước')} x={960} y={430} c={CAM} size={28}>📸 Chụp màn hình bản ghi DNS hiện tại: đường lùi của bạn</Vien>
          </Scene>

          {/* 12 giữ netlify */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Tên miền đang trỏ về Netlify" lon="Đừng xóa Netlify ngay" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(12, 'tên')}><The a={at(12, 'tên')} c={CAM} n="↪️" t="Đổi sang Hostinger: Netlify không còn nhận khách qua tên miền đó" size={30} /></Hien>
              <Hien a={at(12, 'thay')}><The a={at(12, 'thay')} c={BLU} n="⏳" t="Có thể mất đến một ngày" size={30} /></Hien>
              <Hien a={at(12, 'giữ')}><The a={at(12, 'giữ')} c={TEAL} n="🛟" t="Giữ Netlify thêm một thời gian, phòng khi cần quay lại" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 13 cập nhật */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Từ nay về sau" lon="Quy trình cập nhật" />
            <Hang x={160} y={190} gap={12}>
              {([['1', 'Sửa trên máy, kiểm trong Browser', at(13, 'một')], ['2', 'Commit trong GitHub Desktop', at(13, 'hai')], ['3', 'Manual: đưa public lên, nhắc tên website, chờ xác nhận', at(13, 'ba')], ['4', 'Mở website kiểm tra lại', at(13, 'bốn')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={26} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(13, 'cần')} x={960} y={420} c={TIM} size={28}>Quay về bản cũ: Revert trong GitHub Desktop, rồi đưa lên lại</Vien>
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(14, 'có')}><The a={at(14, 'có')} c={RED} n="✗" t="“Có GitHub rồi thì ghi đè cũng không sao”" s={f >= at(14, 'sai') ? 'GitHub chỉ giữ những gì đã commit' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(14, 'đưa')}><The a={at(14, 'đưa')} c={RED} n="✗" t="“Đưa lên thẳng địa chỉ thật cho nhanh”" s={f >= at(14, 'sai', 1) ? 'Một lỗi ở đó khách thấy ngay' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(14, 'kế')}><The a={at(14, 'kế')} c={RED} n="✗" t="“Kế hoạch ổn thì khỏi đọc lúc xin phép”" s={f >= at(14, 'sai', 2) ? 'Thứ thực sự chạy là thứ trong hộp xin phép' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 15 mẹo */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🧪', 'Địa chỉ tạm trước', 'Lỗi ở đó không ai thấy', TEAL, at(15, 'địa')], ['📸', 'Chụp bản ghi DNS', 'Trước khi đổi', CAM, at(15, 'chụp')], ['💻', 'Sửa ở máy', 'Không sửa trên máy chủ', BLU, at(15, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(15) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Commit, xin kế hoạch', 'Đủ bốn ý, chế độ Plan', at(16, 'một')], ['Lên địa chỉ tạm', 'Chế độ Manual', at(16, 'hai')], ['Kiểm trên điện thoại', '/MO-TA.md báo không tìm thấy', at(16, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(16, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: dùng Claude với WordPress.com</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(16, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Hostinger, Netlify, GitHub, WordPress là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
