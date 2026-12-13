// Video Làm website trên Desktop 9 (09/12/2026): "Dựng trang chủ và kiểm tra bằng khung Browser", theo KICH-BAN-BAI-409.md.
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
import {card, Cot, Giua, Hang, Hien, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo409.json';
import tlJ from '../timeline409.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Giao việc', 1, 5], ['Khung Browser', 6, 7], ['Kiểm ba vòng', 8, 11], ['Góp ý', 12, 13], ['Tự làm', 14, 17]] as const;

const Lenh: React.FC<{a: number; lines: React.ReactNode[]; y?: number; size?: number}> = ({a, lines, y = 210, size = 27}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 160, top: y, width: 1600, opacity: V(f, a)}}>
      <div style={{...card, padding: '24px 32px', background: '#0f2430', fontFamily: 'monospace', fontSize: size, lineHeight: 1.55, color: '#e6f1f5'}}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </div>
  );
};

const GopY: React.FC<{a: number; b: number; kem: string; tot: string}> = ({a, b, kem, tot}) => {
  const f = useCurrentFrame();
  return (
    <Hien a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 22, padding: '18px 26px'}}>
      <span style={{width: 420, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: RED}}>✗ “{kem}”</span>
      <span style={{fontFamily: FONT, fontSize: 34, color: '#9aa3b2', opacity: V(f, b)}}>→</span>
      <span style={{flex: 1, fontFamily: FONT, fontSize: 29, fontWeight: 700, color: TEAL, opacity: V(f, b)}}>✓ “{tot}”</span>
    </div></Hien>
  );
};

// Hình minh họa dựng lại: khung chat bên trái, khung Browser bên phải
const HaiKhung: React.FC<{a: number; keo: number}> = ({a, keo}) => {
  const f = useCurrentFrame();
  const o = V(f, keo);
  return (
    <div style={{position: 'absolute', left: 160, top: 200, width: 1600, height: 470, opacity: V(f, a), display: 'flex', gap: 18}}>
      <div style={{...card, width: 640, padding: 24, display: 'flex', flexDirection: 'column', gap: 14}}>
        <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#5b6475'}}>Khung chat</div>
        <div style={{padding: '12px 16px', borderRadius: 10, background: '#f1f4f8', fontFamily: FONT, fontSize: 24, color: U.ink}}>Đã dựng xong trang chủ.</div>
        <div style={{padding: '12px 16px', borderRadius: 10, background: '#e8f4ff', border: `3px solid ${BLU}`, fontFamily: 'monospace', fontSize: 26, fontWeight: 700, color: BLU}}>index.html ↗</div>
      </div>
      <div style={{...card, flex: 1, padding: 0, overflow: 'hidden', opacity: 0.25 + 0.75 * o, transform: `translateX(${(1 - o) * 60}px)`}}>
        <div style={{padding: '12px 20px', background: '#eef1f5', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#5b6475', display: 'flex', justifyContent: 'space-between'}}><span>Browser · index.html</span><span>⋮</span></div>
        <div style={{padding: 26, display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, color: '#8b3a2b'}}>Tiệm hoa Mộc Miên</div>
          <div style={{fontFamily: FONT, fontSize: 24, color: '#5b6475'}}>Hoa bó, hoa giỏ tươi mỗi ngày ở Đà Lạt</div>
          <div style={{alignSelf: 'flex-start', padding: '12px 26px', borderRadius: 10, background: '#b5523b', color: '#fff', fontFamily: FONT, fontSize: 26, fontWeight: 800}}>Nhắn Zalo</div>
          <div style={{display: 'flex', gap: 12}}>{[0, 1, 2].map(i => <div key={i} style={{flex: 1, height: 90, borderRadius: 8, background: '#f3e6d8'}} />)}</div>
        </div>
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai409Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 9 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Dựng trang chủ đầu tiên</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>📝 Đã có MO-TA.md và kế hoạch được duyệt</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'dựng')} flex><The a={at(1, 'dựng')} c={TEAL} n="🏠" t="Dựng trang chủ" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'tự')} flex><The a={at(1, 'tự')} c={BLU} n="🔍" t="Tự kiểm tra" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'góp')} flex><The a={at(1, 'góp')} c={TIM} n="💬" t="Góp ý để Claude sửa trúng" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 một trang trước */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Sai lầm kinh điển" lon="Làm một trang cho đúng trước" />
            {([['📄📄📄📄', '“Làm cả website đi”', '4 trang cùng lúc, cùng một lỗi, sửa 4 lần', RED, at(2, 'sai')], ['📄', 'Một trang thật đúng', 'Rồi mới nhân ra các trang khác', TEAL, at(2, 'người', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={400} from={st(2) + 4} a={a} c={c} e={e} t={t} s={s2} size={38} es={70} />
            ))}
          </Scene>

          {/* 3 prompt 1 */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1 · chế độ Accept edits" lon="Giao việc dựng trang chủ" />
            <Lenh a={at(3, 'gửi')} lines={[
              'Làm theo kế hoạch đã duyệt, nhưng lúc này',
              <>chỉ dựng <span style={{color: '#f2c94c'}}>trang chủ (index.html)</span> và <span style={{color: '#f2c94c'}}>file style.css</span> dùng chung.</>,
              <span style={{color: f >= at(3, 'chưa') ? '#f2c94c' : '#e6f1f5'}}>Chưa làm các trang khác.</span>,
            ]} />
            <TuMoi a={at(3, 'file', 1)} tu="style.css" nghia="File chứa màu sắc, phông chữ dùng chung cho mọi trang" x={160} y={470} w={1600} />
          </Scene>

          {/* 4 prompt 2 */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1 · yêu cầu kèm theo" lon="Nói rõ cái cần có" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['⏰', 'Giữ “Giờ mở cửa” và số điện thoại', at(4, 'giữ')], ['🔝', 'Đầu trang: tên tiệm, câu giới thiệu, nút “Nhắn Zalo” nổi bật', at(4, 'đầu')], ['🖼️', 'Dùng 3 ảnh trong thư mục anh', at(4, 'dùng')], ['🔤', 'Phông chữ hiển thị đầy đủ dấu tiếng Việt', at(4, 'phông')], ['🏷️', 'Chưa có thông tin thật thì ghi [CẦN BỔ SUNG]', at(4, 'chỗ')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={30} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 5 accept edits */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Vì sao Accept edits" lon="Đã duyệt kế hoạch rồi" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(5, 'vì')}><The a={at(5, 'vì')} c={BLU} n="✅" t="Không cần đồng ý từng file · vẫn xem lại được ở Changes" size={30} /></Hien>
              <Hien a={at(5, 'kết')}><The a={at(5, 'kết')} c={TEAL} n="2" t="Kết quả đúng: Changes chỉ có 2 file" s="index.html · style.css" size={30} ss={26} /></Hien>
              <Hien a={at(5, 'thấy')}><The a={at(5, 'thấy')} c={CAM} n="✋" t="Thấy package.json hay thư mục lạ: gõ lời chỉnh, nhấn Enter" s="Không cần chờ xong" size={30} ss={26} /></Hien>
            </Cot>
            <TuMoi a={at(5, 'package')} tu="package.json" nghia="File của dự án cần cài thêm công cụ; website HTML, CSS thuần không cần" x={160} y={660} w={1600} />
          </Scene>

          {/* 6 khung Browser */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2 · hình minh họa dựng lại" lon="Mở trang trong khung Browser" />
            <HaiKhung a={at(6, 'bấm')} keo={at(6, 'kéo')} />
            <Vien at={at(6, 'rồi')} x={960} y={700} c={TEAL} size={30}>Bấm các nút như một người khách thật</Vien>
            <TuMoi a={at(6, 'browser', 1)} tu="Khung Browser" nghia="Trình duyệt nhỏ ngay trong ứng dụng, xem trang vừa dựng" x={160} y={760} w={1600} />
          </Scene>

          {/* 7 auto verify */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Claude cũng tự kiểm tra được" lon="Auto-verify changes" />
            <Hang x={160} y={200} gap={16}>
              {([['📸', 'Chụp màn hình trang', at(7, 'chụp')], ['🧱', 'Đọc cấu trúc', at(7, 'đọc')], ['👆', 'Bấm thử rồi tự sửa', at(7, 'bấm')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(7, 'tùy')} x={960} y={400} c={BLU} size={30}>Menu ⋮ của khung Browser → Auto-verify changes</Vien>
            <Hien a={at(7, 'nhưng')}><div style={{position: 'absolute', left: 160, top: 470, width: 1600}}><The a={at(7, 'nhưng')} c={CAM} n="👤" t="Câu giới thiệu có đúng giọng của tiệm không: chỉ bạn biết" s="Claude chỉ thấy nút bấm được" size={30} ss={26} /></div></Hien>
          </Scene>

          {/* 8 vòng 5 giây */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3 · kiểm theo ba vòng" lon="Vòng 5 giây" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(8, 'che')}><The a={at(8, 'che')} c={BLU} n="🙈" t="Che phần còn lại, chỉ nhìn đầu trang" size={32} /></Hien>
              <Hien a={at(8, 'đây')}><The a={at(8, 'đây')} c={TEAL} n="❓" t="Đây là tiệm gì? Tôi nên bấm vào đâu?" size={32} /></Hien>
              <Hien a={at(8, 'không')}><The a={at(8, 'không')} c={RED} n="✗" t="Chưa đạt: không hiểu tiệm bán gì, không thấy nút chính" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 9 vòng 1 phút */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Quan trọng nhất về uy tín" lon="Vòng 1 phút" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(9, 'đọc')}><The a={at(9, 'đọc')} c={BLU} n="📖" t="Đọc từng dòng: có gì sai, có gì Claude tự nghĩ ra?" size={32} /></Hien>
              <Hien a={at(9, 'như')}><The a={at(9, 'như')} c={CAM} n="🕵️" t="Giá lạ · địa chỉ lạ · lời khen không có thật" size={32} /></Hien>
              <Hien a={at(9, 'một', 1)}><The a={at(9, 'một', 1)} c={RED} n="📞" t="Một số điện thoại sai: mất khách mà không hay biết" size={32} /></Hien>
            </Cot>
          </Scene>

          {/* 10 vòng 5 phút */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Như một người khách" lon="Vòng 5 phút" />
            <Hang x={160} y={200} gap={16}>
              {([['👆', 'Bấm mọi nút', at(10, 'bấm')], ['📜', 'Cuộn hết trang', at(10, 'cuộn')], ['↔️', 'Thu hẹp cửa sổ', at(10, 'thu')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(10, 'nút', 1)} x={960} y={400} c={RED} size={30}>Chưa đạt: nút không phản hồi · ảnh vỡ · chữ tràn</Vien>
            <Hien a={at(10, 'nút', 2)}><div style={{position: 'absolute', left: 160, top: 470, width: 1600}}><The a={at(10, 'nút', 2)} c={TEAL} n="💬" t="Nút “Nhắn Zalo” lúc này chỉ cần đúng chỗ, dễ nhìn" s="Chưa cần mở được Zalo" size={30} ss={26} /></div></Hien>
          </Scene>

          {/* 11 tách dấu */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Soi kỹ" lon="Dấu tiếng Việt" />
            <Hang x={160} y={200} gap={20}>
              <Hien a={at(11, 'một')} flex><div style={{...card, padding: '24px 30px', minHeight: 160, borderTop: `8px solid ${RED}`}}>
                <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: RED}}>✗ Dấu bị tách rời</div>
                <div style={{fontFamily: FONT, fontSize: 54, fontWeight: 800, color: U.ink}}>Tie<span style={{color: RED, fontSize: 44, verticalAlign: 'super', margin: '0 6px'}}>ˆ</span><span style={{color: RED, fontSize: 44, verticalAlign: 'sub', marginRight: 10}}>.</span>m hoa</div>
              </div></Hien>
              <Hien a={at(11, 'gặp', 1)} flex><div style={{...card, padding: '24px 30px', minHeight: 160, borderTop: `8px solid ${TEAL}`}}>
                <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 700, color: TEAL}}>✓ Phông đầy đủ tiếng Việt</div>
                <div style={{fontFamily: FONT, fontSize: 54, fontWeight: 800, color: U.ink}}>Tiệm hoa</div>
              </div></Hien>
            </Hang>
            <Lenh a={at(11, 'gửi')} y={430} size={26} lines={['Tiêu đề đang bị tách dấu tiếng Việt. Đổi sang phông hiển thị đầy đủ tiếng Việt,', 'ưu tiên phông có sẵn trên máy.']} />
            <TuMoi a={at(11, 'phông')} tu="Phông chữ" nghia="Kiểu chữ; phông thiếu chữ tiếng Việt làm dấu tách khỏi chữ" x={160} y={640} w={1600} />
          </Scene>

          {/* 12 góp ý */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 4" lon="Góp ý để Claude sửa trúng" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <GopY a={at(12, 'đẹp')} b={at(12, 'thành')} kem="Đẹp hơn đi" tot="Tăng khoảng trắng giữa các phần gấp đôi" />
              <GopY a={at(12, 'nút')} b={at(12, 'thành', 1)} kem="Nút chưa ổn" tot="Nút Nhắn Zalo to hơn, nền đỏ gạch, ngay dưới câu giới thiệu" />
              <GopY a={at(12, 'sửa', 1)} b={at(12, 'thành', 2)} kem="Sửa ảnh" tot="Ba ảnh cùng chiều cao, thẳng hàng ngang" />
            </Cot>
          </Scene>

          {/* 13 công thức */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Công thức góp ý" lon="Chỗ nào · đang thế nào · muốn thế nào" />
            <Hang x={160} y={210} gap={18}>
              <Hien a={at(13, 'mỗi')} flex><The a={at(13, 'mỗi')} c={BLU} n="2–3" t="Mỗi lần gửi tối đa 2–3 việc" size={32} style={{minHeight: 140}} /></Hien>
              <Hien a={at(13, 'và')} flex><The a={at(13, 'và')} c={TEAL} n="🔒" t="Kết bằng: “Giữ nguyên các phần khác”" size={32} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(13, 'nghe')} x={960} y={440} c={CAM} size={30}>Nghe thừa, nhưng phần đã ổn không bị đổi theo</Vien>
            <TuMoi a={at(13, 'phạm')} tu="Phạm vi sửa" nghia="Những chỗ Claude được phép đổi trong một lượt" x={160} y={530} w={1600} />
          </Scene>

          {/* 14–15 hiểu lầm */}
          <Scene from={st(14)} to={en(15)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(14, 'claude')}><The a={at(14, 'claude')} c={RED} n="✗" t="“Claude đã kiểm tra rồi thì khỏi cần xem”" s={f >= at(14, 'sai') ? 'Claude kiểm được kỹ thuật, không kiểm được thông tin về tiệm' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(14, 'trang')}><The a={at(14, 'trang')} c={RED} n="✗" t="“Trang chưa ưng thì xóa làm lại từ đầu”" s={f >= at(14, 'sai', 1) ? 'Thường chỉ cần 2–3 vòng góp ý cụ thể' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(15, 'thêm')}><The a={at(15, 'thêm')} c={RED} n="✗" t="“Thêm nhiều hiệu ứng cho chuyên nghiệp”" s={f >= at(15, 'sai') ? 'Chuyển động nhiều làm trang chậm và rối; chữ rõ, nút dễ bấm có giá trị hơn' : ''} size={30} ss={25} /></Hien>
            </Cot>
            <TuMoi a={at(15, 'chuyển')} tu="Hiệu ứng" nghia="Chuyển động trên trang: chữ bay vào, ảnh trượt, nút nhấp nháy" x={200} y={700} w={1520} />
          </Scene>

          {/* 16 mẹo */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['📄', 'Đúng một trang rồi mới nhân ra', 'Lỗi không lặp ở mọi trang', TEAL, at(16, 'làm')], ['⏱️', 'Kiểm 5 giây · 1 phút · 5 phút', 'Mỗi vòng bắt một loại lỗi', BLU, at(16, 'kiểm')], ['🔒', '“Giữ nguyên các phần khác”', 'Ở cuối mỗi góp ý', TIM, at(16, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(16) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Dựng trang chủ', 'Accept edits · Changes chỉ 2 file', at(17, 'một')], ['Kiểm ba vòng', 'Trong khung Browser', at(17, 'hai')], ['Gửi một góp ý', 'Theo công thức, tối đa 3 việc', at(17, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: thêm trang, menu, ảnh thật và CLAUDE.md</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Zalo là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
