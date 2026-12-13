// Video Làm website trên Desktop 6 (08/12/2026): "Đọc màn hình làm việc", theo KICH-BAN-BAI-406.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Màn hình cần đăng nhập nên dựng bằng thẻ.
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
import voJ from '../vo406.json';
import tlJ from '../timeline406.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Bốn khu vực', 1, 4], ['Changes', 5, 6], ['Tự sửa chữ', 7, 9], ['Context', 10, 11], ['Sắp xếp, tự làm', 12, 15]] as const;

// Màn hình tab Code mô phỏng: 4 khu vực, khu đang nói tới sáng màu
const KHU = [['Danh sách phiên', 'Mở lại phiên cũ, mở phiên mới', 300], ['Khung chat', 'Giao việc, đọc trả lời, duyệt', 560], ['Chi tiết phiên', 'Nơi chạy · Changes · Context', 340], ['Browser', 'Xem, bấm thử website', 400]] as const;
const ManHinh: React.FC<{y: number; h: number; sang: number; hien: readonly number[]}> = ({y, h, sang, hien}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 160, top: y, width: 1600, height: h, display: 'flex', gap: 14}}>
    {KHU.map(([t, s2, w], i) => {
      const o = V(f, hien[i]);
      const on = i === sang;
      return <div key={t} style={{...card, width: w, height: h, padding: '20px 20px', boxSizing: 'border-box', border: `5px solid ${on ? ACC[i] : 'transparent'}`, background: on ? '#fff' : '#f4f6f9', opacity: 0.25 + 0.75 * o}}>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: on ? ACC[i] : '#5b6475'}}>{i + 1}. {t}</div>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: '#7a8596', marginTop: 8}}>{s2}</div>
      </div>;
    })}
  </div>;
};

export type VideoProps = {mcDebug?: boolean};
export const Bai406Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const sang = f < at(3, 'khung') ? 0 : f < at(4, 'chi') ? 1 : f < at(4, 'browser') ? 2 : 3;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 6 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Đọc màn hình làm việc</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>✅ Đã xong phiên làm việc đầu tiên</Dau></div>
            <Hang y={390} gap={18}>
              {([['🗺️', 'Bốn khu vực', at(1, 'bốn')], ['🔍', 'Claude đã đổi gì', at(1, 'xem')], ['✏️', 'Tự sửa một chữ', at(1, 'tự')], ['📊', 'Phiên đầy bao nhiêu', at(1, 'xem', 1)]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 2 bốn chỗ */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Nhiều khung, dễ ngợp" lon="Chỉ cần nhìn bốn chỗ" />
            <ManHinh y={200} h={420} sang={-1} hien={[at(2, 'thực'), at(2, 'thực') + 8, at(2, 'thực') + 16, at(2, 'thực') + 24]} />
            <Vien at={at(2, 'mở', 1)} x={960} y={680} c={BLU} size={28}>Mở lại phiên cũ: bấm tên phiên ở thanh bên trái</Vien>
          </Scene>

          {/* 3–4 bốn khu vực */}
          <Scene from={st(3)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(3) + 4)}}><Nho size={30} c={TEAL}>Bước 1 · chỉ tay vào từng khu, đọc tên</Nho><H1 size={52}>Bốn khu vực</H1></div>
            <ManHinh y={200} h={420} sang={sang} hien={[at(3, 'danh'), at(3, 'khung'), at(4, 'chi'), at(4, 'browser')]} />
            <Vien at={at(4, 'không')} x={960} y={690} c={CAM} size={28}>Không thấy cột chi tiết: kéo rộng cửa sổ, hoặc ⋮ → Show session rail</Vien>
          </Scene>

          {/* 5 Changes */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 2" lon="Xem Claude đã đổi gì" />
            <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', opacity: V(f, at(5, 'sau'))}}>
              <span style={{fontFamily: 'monospace', fontSize: 110, fontWeight: 800, color: '#1d7a4a'}}>+12 </span>
              <span style={{fontFamily: 'monospace', fontSize: 110, fontWeight: 800, color: '#b42318'}}>-1</span>
            </div>
            <Vien at={at(5, 'nghĩa')} x={960} y={400} c={TEAL} size={32}>Thêm 12 dòng, bỏ 1 dòng</Vien>
            <div style={{position: 'absolute', left: 260, top: 480, width: 1400}}><Hien a={at(5, 'bấm')}><Phim a={at(5, 'bấm')} k="Changes" t="trên thanh tiêu đề phiên → danh sách file đã đổi → bấm từng file" c={BLU} size={32} /></Hien></div>
          </Scene>

          {/* 6 kiểm hai điều */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Không cần hiểu mã" lon="Chỉ kiểm hai điều" />
            {([['📄', 'Đúng file không', 'Nhờ sửa trang chủ: chỉ index.html đổi', TEAL, at(6, 'đúng')], ['🔢', 'Số dòng hợp lý không', 'Đổi màu một nút mà 200+ dòng đổi: hỏi “Vì sao đổi nhiều vậy?”', CAM, at(6, 'số')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={420} from={st(6) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={84} />
            ))}
          </Scene>

          {/* 7 Files */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 3 · không tốn lượt dùng" lon="Tự sửa một chữ" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(7, 'bấm')}><The a={at(7, 'bấm')} c={BLU} n="1" t="Bấm Files → chọn index.html" size={32} /></Hien>
              <Hien a={at(7, 'nhấn')}><The a={at(7, 'nhấn')} c={TIM} n="2" t="Ctrl + F (Mac: Cmd + F), gõ vài chữ của câu cần tìm" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 8 sửa chữ */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3" lon="Gõ lại chữ cần sửa" />
            <div style={{position: 'absolute', left: 160, top: 210, width: 1600, opacity: V(f, at(8, 'gõ'))}}>
              <div style={{...card, padding: '26px 34px', fontFamily: 'monospace', fontSize: 36, color: '#5b6475'}}>
                {'<p>Tiệm hoa tươi'}<span style={{color: TEAL, fontWeight: 800, opacity: V(f, at(8, 'gõ') + 30)}}> mỗi ngày</span>{'</p>'}
              </div>
            </div>
            <Cot x={160} y={360} w={1600} gap={14}>
              <Hien a={at(8, 'file')}><The a={at(8, 'file')} c={TEAL} n="💾" t="File tự lưu, không có nút Save" size={32} /></Hien>
              <Hien a={at(8, 'bấm')}><The a={at(8, 'bấm')} c={BLU} n="🔄" t="Tải lại khung Browser để xem" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 9 giữ ký hiệu */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Chỉ sửa chữ" lon="Đừng đụng ký hiệu" />
            <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', opacity: V(f, at(9, 'giữ'))}}>
              {(['<', '>', '"'] as const).map((k) => <span key={k} style={{display: 'inline-block', margin: '0 24px', padding: '10px 34px', borderRadius: 16, background: '#fde8e8', fontFamily: 'monospace', fontSize: 90, fontWeight: 800, color: RED}}>{k}</span>)}
            </div>
            <Vien at={at(9, 'giữ') + 20} x={960} y={400} c={RED} size={30}>Xóa nhầm một ký hiệu là trang có thể vỡ</Vien>
            <div style={{position: 'absolute', left: 160, top: 480, width: 1600}}><Hien a={at(9, 'lỡ')}><The a={at(9, 'lỡ')} c={BLU} n="💬" t="“Tôi vừa sửa tay và làm vỡ trang, sửa lại giúp, giữ chữ tôi đã đổi”" size={30} /></Hien></div>
          </Scene>

          {/* 10 ngữ cảnh */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 4 · khái niệm" lon="Ngữ cảnh (context)" />
            <div style={{position: 'absolute', left: 160, top: 210, width: 1600}}><Hien a={at(10, 'ngữ')}><The a={at(10, 'ngữ')} c={TIM} n="🧠" t="Lượng thông tin Claude giữ được trong lúc làm việc" size={36} /></Hien></div>
            <Hang x={160} y={360} gap={16}>
              {(['Mọi tin nhắn', 'File đã đọc', 'Kết quả đã chạy'] as const).map((t, i) => (
                <Hien key={t} a={at(10, 'gồm') + i * 14} flex><The a={at(10, 'gồm') + i * 14} c={ACC[i]} n="•" t={t} size={32} style={{minHeight: 100}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 11 thẻ Context */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Cột chi tiết phiên" lon="Thẻ Context" />
            <div style={{position: 'absolute', left: 160, top: 220, width: 1600, opacity: V(f, at(11, 'thẻ'))}}>
              <div style={{...card, padding: '26px 34px'}}>
                <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: U.ink}}>Context · {Math.round(18 + 30 * V(f, at(11, 'thẻ') + 10, 60))}%</div>
                <div style={{marginTop: 14, height: 30, borderRadius: 15, background: '#e9edf2', overflow: 'hidden'}}><div style={{width: `${18 + 30 * V(f, at(11, 'thẻ') + 10, 60)}%`, height: '100%', background: TIM}} /></div>
              </div>
            </div>
            <Vien at={at(11, 'gần')} x={960} y={440} c={CAM} size={30}>Gần đầy: Claude tự tóm tắt cuộc trò chuyện để làm tiếp</Vien>
          </Scene>

          {/* 12 sắp xếp */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 5" lon="Sắp xếp màn hình" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(12, 'kéo')}><The a={at(12, 'kéo')} c={TEAL} n="↔️" t="Kéo tiêu đề khung để đổi chỗ (Browser bên phải chat)" size={30} /></Hien>
              <Hien a={at(12, 'bấm')}><The a={at(12, 'bấm')} c={BLU} n="➖" t="Minimize: thu nhỏ khung chưa cần" size={30} /></Hien>
              <Hien a={at(12, 'nhấn')}><The a={at(12, 'nhấn')} c={TIM} n="⌨️" t="Ctrl + O: đổi mức chi tiết khung chat · người mới để Normal" size={30} /></Hien>
              <Hien a={at(12, 'khung', 4)}><The a={at(12, 'khung', 4)} c="#8a94a6" n="—" t="Terminal: có sẵn, khóa này không cần dùng" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 13 hiểu lầm */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(13, 'phải')}><The a={at(13, 'phải')} c={RED} n="✗" t="“Phải đọc hiểu hết mã trong Changes”" s={f >= at(13, 'sai') ? 'Kiểm đúng file, đúng phạm vi, kết quả trên trang' : ''} size={34} ss={28} /></Hien>
              <Hien a={at(13, 'đóng')}><The a={at(13, 'đóng')} c={RED} n="✗" t="“Đóng ứng dụng là mất việc đã làm”" s={f >= at(13, 'sai', 1) ? 'File đã ghi trong thư mục · phiên vẫn còn bên trái' : ''} size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 14 mẹo */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🧾', 'Đọc Changes như hóa đơn', 'Đúng file, số dòng hợp lý', TEAL, at(14, 'đọc')], ['✏️', 'Tự sửa chữ', 'Nhờ Claude sửa cấu trúc', BLU, at(14, 'tự')], ['📊', 'Theo dõi thẻ Context', 'Đầy ~một nửa: nghĩ tới phiên mới', TIM, at(14, 'và', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(14) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 15 đến lượt bạn */}
          <Scene from={st(15)} to={en(15)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Chỉ tay 4 khu vực', 'Đọc tên từng khu', at(15, 'một')], ['Mở Changes', 'index.html thêm bao nhiêu dòng', at(15, 'hai')], ['Tự sửa một chữ', 'Rồi xem thẻ Context', at(15, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(15, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: bốn chế độ cho phép</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(15, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Hình minh họa dựng lại, không phải ảnh chụp ứng dụng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
