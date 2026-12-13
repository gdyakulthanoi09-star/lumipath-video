// Video Làm website trên Desktop 5 (08/12/2026): "Phiên làm việc đầu tiên", theo KICH-BAN-BAI-405.md.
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
import voJ from '../vo405.json';
import tlJ from '../timeline405.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Mở phiên', 1, 6], ['Giao việc', 7, 8], ['Duyệt', 9, 11], ['Xem trang', 12, 14], ['Sửa thử', 15, 16], ['Tự làm', 17, 19]] as const;

// Hàng bốn ô dưới ô nhập (mô phỏng bằng thẻ): mỗi ô sáng lên khi tới lượt
const BonO: React.FC<{y: number; o: readonly (readonly [string, string, number])[]; sang?: number}> = ({y, o, sang = -1}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 160, top: y, width: 1600}}>
    <div style={{...card, padding: '24px 30px', fontFamily: FONT, fontSize: 30, color: '#8a94a6'}}>Ô nhập yêu cầu…</div>
    <div style={{display: 'flex', gap: 14, marginTop: 14}}>
      {o.map(([nhan, gt, a], i) => {
        const on = a >= 0 && f >= a;
        return <div key={nhan} style={{...card, flex: 1, padding: '16px 22px', border: `4px solid ${i === sang ? ACC[i] : 'transparent'}`, opacity: 0.55 + 0.45 * V(f, a < 0 ? 0 : a)}}>
          <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#7a8596'}}>{i + 1}. {nhan}</div>
          <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: on ? ACC[i] : '#c3c9d4', marginTop: 4}}>{on ? gt : '…'}</div>
        </div>;
      })}
    </div>
  </div>;
};

export type VideoProps = {mcDebug?: boolean};
export const Bai405Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const o3 = [['Môi trường', 'Local', at(3, 'local')], ['Thư mục', 'tiem-hoa', at(4, 'chọn')], ['Chế độ cho phép', 'Manual', at(4, 'manual')], ['Model', '(để nguyên)', at(4, 'để')]] as const;
  const sang = f < at(4, 'thư') ? 0 : f < at(4, 'chế') ? 1 : f < at(4, 'model') ? 2 : 3;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 5 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Phiên làm việc đầu tiên</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>📁 Đã có thư mục tiem-hoa trong Documents</Dau></div>
            <Hang y={390} gap={30}>
              <div style={{...card, flex: 1, padding: '30px 34px', borderTop: `10px solid ${TEAL}`, opacity: V(f, at(1, 'sau')), transform: `translateY(${(1 - V(f, at(1, 'sau'))) * 24}px)`}}><Nho size={36} c={U.ink}>🌸 Trang web đầu tiên của Tiệm hoa Mộc Miên, không gõ code</Nho></div>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 20 phút</Vien>
          </Scene>

          {/* 2 phiên */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Mục tiêu: đi trọn một vòng" lon="Giao việc → duyệt → xem" />
            <Hang x={160} y={210} gap={16}>
              {([['🗣️', 'Giao việc', at(2, 'giao')], ['✅', 'Duyệt', at(2, 'duyệt')], ['👀', 'Xem kết quả', at(2, 'xem')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={34} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(2, 'phiên')} tu="Phiên (session)" nghia="Một lần làm việc với Claude trên một thư mục; luôn bắt đầu bằng 4 lựa chọn" x={160} y={400} w={1600} />
          </Scene>

          {/* 3–4 bốn ô */}
          <Scene from={st(3)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(3) + 4)}}><Nho size={30} c={TEAL}>Bước 1 · tab Code, chọn từ trái sang phải</Nho><H1 size={52}>Mở phiên: hàng bốn ô</H1></div>
            <BonO y={200} o={o3} sang={sang} />
            <div style={{position: 'absolute', left: 160, top: 470, width: 1600}}>
              {f < at(4, 'thư') && <Hien a={at(3, 'local', 1)}><The a={at(3, 'local', 1)} c={TEAL} n="🏠" t="Local: Claude làm việc ngay trên máy bạn, với file của bạn" size={30} /></Hien>}
              {f >= at(4, 'thư') && f < at(4, 'chế') && <The a={at(4, 'thư')} c={BLU} n="📁" t="Open folder… → Documents → tiem-hoa: Claude chỉ làm việc trong đây" size={30} />}
              {f >= at(4, 'chế') && <The a={at(4, 'chế')} c={TIM} n="✋" t="Manual: Claude hỏi bạn trước mỗi lần sửa file · người mới luôn bắt đầu bằng Manual" size={30} />}
            </div>
          </Scene>

          {/* 5 kết quả, hộp tin tưởng */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 70, opacity: V(f, st(5) + 4)}}><Nho size={30} c={TEAL}>Kết quả đúng</Nho><H1 size={52}>Local · tiem-hoa · Manual · model</H1></div>
            <BonO y={200} o={[['Môi trường', 'Local', 0], ['Thư mục', 'tiem-hoa', 0], ['Chế độ cho phép', 'Manual', 0], ['Model', '(tên model)', 0]]} />
            <div style={{position: 'absolute', left: 160, top: 470, width: 1600}}><Hien a={at(5, 'hiện')}><The a={at(5, 'hiện')} c={CAM} n="❔" t="Hộp hỏi có tin tưởng thư mục: kiểm đúng tên tiem-hoa rồi mới đồng ý" s="Chỉ hiện lần đầu mở một thư mục" size={30} ss={26} /></Hien></div>
          </Scene>

          {/* 6 Cloud, SSH */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Trong ô môi trường còn có" lon="Cloud và SSH" />
            <Hang x={160} y={210} gap={18}>
              <Hien a={at(6, 'cloud')} flex><The a={at(6, 'cloud')} c={BLU} n="☁️" t="Cloud" s="Máy chủ của Anthropic, tắt máy vẫn chạy" size={34} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(6, 'ssh')} flex><The a={at(6, 'ssh')} c={TIM} n="🖥️" t="SSH" s="Chạy trên máy chủ riêng" size={34} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(6, 'hiện')} x={960} y={460} c={TEAL} size={34}>Hiện tại luôn chọn Local</Vien>
          </Scene>

          {/* 7 prompt */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2 · dán vào ô nhập, nhấn Enter" lon="Giao việc" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 1600, opacity: V(f, at(7, 'dán'))}}>
              <div style={{...card, padding: '28px 34px', background: '#0f2430', fontFamily: 'monospace', fontSize: 30, lineHeight: 1.55, color: '#e6f1f5'}}>
                <div>Tạo file index.html: trang chào mừng "Tiệm hoa Mộc Miên".</div>
                <div>Tên tiệm chữ lớn ở giữa màn hình, một câu giới thiệu ngắn, nền màu kem.</div>
                <div style={{color: f >= at(7, 'chỉ') ? '#f2c94c' : '#e6f1f5'}}>Chỉ tạo đúng file này, viết tiếng Việt có dấu.</div>
              </div>
            </div>
            <Vien at={at(7, 'rồi')} x={960} y={520} c={BLU} size={30}>Enter ⏎</Vien>
          </Scene>

          {/* 8 ba điều */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Yêu cầu tốt nói rõ" lon="Ba điều" />
            <Hang x={160} y={210} gap={16}>
              {([['📄', 'Làm file gì', at(8, 'làm')], ['🧩', 'Trên trang có gì', at(8, 'trên')], ['🚧', 'Giới hạn: “chỉ tạo đúng file này”', at(8, 'giới')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(8, 'thiếu')} x={960} y={420} c={RED} size={30}>Thiếu giới hạn: Claude có thể tạo thêm file bạn không cần</Vien>
            <Vien at={at(8, 'sau')} x={960} y={520} c={BLU} size={28}>Khung chat hiện từng việc Claude đang làm</Vien>
          </Scene>

          {/* 9 khung xin phép */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3 · chế độ Manual" lon="Khung xin phép" />
            <div style={{position: 'absolute', left: 260, top: 200, width: 1400, opacity: V(f, at(9, 'tên'))}}>
              <div style={{...card, padding: '26px 32px', borderTop: `8px solid ${TIM}`}}>
                <div style={{fontFamily: 'monospace', fontSize: 34, fontWeight: 800, color: U.ink}}>📄 index.html</div>
                <div style={{marginTop: 14, padding: '16px 20px', borderRadius: 10, background: '#f1f4f8', fontFamily: 'monospace', fontSize: 24, color: '#5b6475', opacity: V(f, at(9, 'nội'))}}>{'<h1>Tiệm hoa Mộc Miên</h1> …  (mã HTML, không cần hiểu)'}</div>
                <div style={{display: 'flex', gap: 16, marginTop: 18, opacity: V(f, at(9, 'và', 1))}}>
                  <div style={{padding: '12px 30px', borderRadius: 10, background: TEAL, color: '#fff', fontFamily: FONT, fontSize: 28, fontWeight: 800}}>Đồng ý</div>
                  <div style={{padding: '12px 30px', borderRadius: 10, background: '#e9edf2', color: U.ink, fontFamily: FONT, fontSize: 28, fontWeight: 800}}>Từ chối</div>
                </div>
              </div>
            </div>
            <TuMoi a={at(9, 'mã')} tu="Mã HTML" nghia="Ngôn ngữ mô tả nội dung trang web; bạn chỉ cần đọc tên file" x={260} y={560} w={1400} />
          </Scene>

          {/* 10 thứ tự */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Làm theo thứ tự" lon="Cách duyệt" />
            <Cot x={160} y={200} w={1600} gap={14}>
              {([['Đọc tên file: phải là index.html', 'Việc quan trọng nhất của người duyệt', at(10, 'một')], ['Lướt nội dung: thấy “Tiệm hoa Mộc Miên” là được', '', at(10, 'hai')], ['Bấm Đồng ý', '', at(10, 'ba')]] as const).map(([t, s2, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i]} n={String(i + 1)} t={t} s={s2} size={32} ss={26} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 11 khi lạ */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3" lon="Khi thấy điều lạ" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(11, 'thấy')}><The a={at(11, 'thấy')} c={RED} n="✗" t="Tên file lạ, nhiều file hơn nhờ: Từ chối, gõ “Chỉ tạo index.html thôi”" size={30} /></Hien>
              <Hien a={at(11, 'không')}><The a={at(11, 'không')} c={CAM} n="⚠️" t="Không có khung xin phép mà file đã tạo: chế độ đang Accept edits/Auto → đổi lại Manual" size={30} /></Hien>
              <Hien a={at(11, 'ô', 1)}><The a={at(11, 'ô', 1)} c={TEAL} n="✓" t="Ô nhập trống lại: Claude đã xong lượt này" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 12 khung Browser */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 4" lon="Xem trang trong khung Browser" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 1600, height: 330, display: 'flex', gap: 20, opacity: V(f, at(12, 'bấm'))}}>
              <div style={{...card, flex: 1, padding: '22px 26px', fontFamily: FONT, fontSize: 26, color: U.ink}}>💬 Khung chat<div style={{marginTop: 14, fontFamily: 'monospace', fontSize: 28, color: BLU, textDecoration: 'underline'}}>index.html</div></div>
              <div style={{...card, flex: 1.4, overflow: 'hidden', opacity: V(f, at(12, 'trang', 1))}}>
                <div style={{padding: '8px 16px', background: '#e9edf2', fontFamily: FONT, fontSize: 20, color: '#5b6475'}}>Browser</div>
                <div style={{height: 280, background: '#fbf3e4', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 800, color: '#7a3e2c'}}>Tiệm hoa Mộc Miên</div>
                  <div style={{fontFamily: FONT, fontSize: 24, color: '#7a6a5c', marginTop: 8}}>(câu giới thiệu ngắn)</div>
                </div>
              </div>
            </div>
            <Vien at={at(12, 'kiểm')} x={960} y={580} c={TEAL} size={28}>Kiểm bằng mắt: tên tiệm, câu giới thiệu, chữ có dấu không lỗi</Vien>
            <TuMoi a={at(12, 'khung', 2)} tu="Khung Browser" nghia="Trình duyệt nhỏ nằm ngay trong ứng dụng" x={160} y={660} w={1600} />
          </Scene>

          {/* 13 file thật */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Mở thư mục tiem-hoa trên máy" lon="Đây là file thật" />
            <div style={{position: 'absolute', left: 160, top: 210, width: 1600}}><Hien a={at(13, 'giờ')}><Phim a={at(13, 'giờ')} k="📁 tiem-hoa / index.html" t="" c={TEAL} size={40} /></Hien></div>
            <Vien at={at(13, 'đây')} x={960} y={380} c={BLU} size={32}>Không chỉ là chữ trong khung chat</Vien>
            <Vien at={at(13, 'đóng')} x={960} y={470} c={TEAL} size={32}>Đóng ứng dụng, file vẫn còn</Vien>
          </Scene>

          {/* 14 sự cố */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Gặp sự cố thì nhắn Claude" lon="Hai câu cứu nguy" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(14, 'bấm')}><The a={at(14, 'bấm')} c={BLU} n="💬" t="Trang không mở: “Mở index.html trong khung Browser giúp tôi”" size={30} /></Hien>
              <Hien a={at(14, 'chữ')}><The a={at(14, 'chữ')} c={CAM} n="💬" t="Chữ bị vỡ (Ti?m hoa): “Chữ tiếng Việt bị lỗi dấu, sửa lại để hiển thị đúng”" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 15 sửa thử */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Bước 5" lon="Sửa thử một lần" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 1600, opacity: V(f, at(15, 'gõ'))}}>
              <div style={{...card, padding: '24px 32px', background: '#0f2430', fontFamily: 'monospace', fontSize: 30, color: '#e6f1f5'}}>Thêm nút màu xanh lá ghi "Xem các mẫu hoa" dưới câu giới thiệu. Nút chưa cần bấm được.</div>
            </div>
            <div style={{position: 'absolute', left: 160, top: 400, width: 1600, opacity: V(f, at(15, 'lần'))}}>
              <div style={{...card, padding: '20px 30px', fontFamily: 'monospace', fontSize: 28, lineHeight: 1.6}}>
                <div style={{color: '#5b6475'}}>📄 index.html · thay đổi</div>
                <div style={{background: '#e3f6ec', color: '#1d7a4a', padding: '2px 10px'}}>+ {'<button>Xem các mẫu hoa</button>'}</div>
                <div style={{background: '#fde8e8', color: '#b42318', padding: '2px 10px'}}>- (dòng bỏ, nếu có)</div>
              </div>
            </div>
          </Scene>

          {/* 16 vòng lặp */}
          <Scene from={st(16)} to={en(16)}>
            <Tieu a={st(16) + 4} nho="Vòng lặp lại suốt khóa" lon="Giao → duyệt → xem → sửa tiếp" />
            <Hang x={120} y={220} gap={16}>
              {([['🗣️', 'Giao việc'], ['✅', 'Duyệt tên file'], ['👀', 'Xem (tải lại nếu chưa đổi)'], ['🔁', 'Sửa tiếp']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(16, 'đây') + i * 14} flex><The a={at(16, 'đây') + i * 14} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 17 hiểu lầm */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Hai <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={260} y={200} w={1400} gap={20}>
              <Hien a={at(17, 'claude')}><The a={at(17, 'claude')} c={RED} n="✗" t="“Claude báo xong là xong”" s={f >= at(17, 'sai') ? 'Xong là khi bạn tự mở trang và thấy đúng' : ''} size={34} ss={28} /></Hien>
              <Hien a={at(17, 'lỡ')}><The a={at(17, 'lỡ')} c={RED} n="✗" t="“Lỡ bấm đồng ý là không sửa được”" s={f >= at(17, 'sai', 1) ? 'Nhắn Claude “đổi lại như cũ” ở lượt sau' : ''} size={34} ss={28} /></Hien>
            </Cot>
          </Scene>

          {/* 18 mẹo */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🚧', '“Chỉ tạo đúng file này”', 'Duyệt nhanh, tránh file lạ', TEAL, at(18, 'câu')], ['📄', 'Tên file trước, nội dung sau', 'Sai tên file là sai chỗ', BLU, at(18, 'duyệt', 1)], ['1️⃣', 'Mỗi vòng sửa một điều', 'Hỏng thì biết do cái nào', TIM, at(18, 'và', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(18) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 19 đến lượt bạn */}
          <Scene from={st(19)} to={en(19)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Mở phiên', 'Local · tiem-hoa · Manual', at(19, 'một')], ['Tạo index.html', 'Duyệt tên file rồi đồng ý', at(19, 'hai')], ['Xem và sửa thử', 'Khung Browser, nút xanh lá', at(19, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(19, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: đọc màn hình làm việc</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(19, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Hình minh họa dựng lại, không phải ảnh chụp ứng dụng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
