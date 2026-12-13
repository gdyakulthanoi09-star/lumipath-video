// Video Làm website trên Desktop 16 (09/12/2026): "Nút gọi, nút Zalo và form liên hệ không cần máy chủ", theo KICH-BAN-BAI-416.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Google Form cần đăng nhập nên dựng bằng thẻ.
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
import voJ from '../vo416.json';
import tlJ from '../timeline416.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Chọn kênh', 1, 4], ['Nút gọi, Zalo', 5, 8], ['Google Form', 9, 12], ['Nhận thông tin', 13, 14], ['Tự làm', 15, 17]] as const;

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

// Điện thoại có hai nút dính cuối màn hình
const DienThoai: React.FC<{a: number; nut: number; x: number; y: number}> = ({a, nut, x, y}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300, height: 580, borderRadius: 40, background: '#1b2330', padding: 14, opacity: V(f, a)}}>
      <div style={{width: '100%', height: '100%', borderRadius: 28, background: '#fff', overflow: 'hidden', position: 'relative', padding: 16, boxSizing: 'border-box'}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#8b3a2b'}}>Tiệm hoa Mộc Miên</div>
        {[0, 1, 2].map(i => <div key={i} style={{marginTop: 14, height: 110, borderRadius: 10, background: '#f3e6d8'}} />)}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: 12, display: 'flex', gap: 8, background: '#fff', borderTop: '2px solid #eef1f5', opacity: V(f, nut)}}>
          <div style={{flex: 2, padding: '12px 0', textAlign: 'center', borderRadius: 10, background: '#b5523b', color: '#fff', fontFamily: FONT, fontSize: 20, fontWeight: 800}}>💬 Nhắn Zalo</div>
          <div style={{flex: 1, padding: '12px 0', textAlign: 'center', borderRadius: 10, background: '#f3e6d8', color: '#8b3a2b', fontFamily: FONT, fontSize: 18, fontWeight: 800}}>📞 Gọi</div>
        </div>
      </div>
    </div>
  );
};

// Google Form minh họa
const Form: React.FC<{a: number; x: number; y: number; w: number; cauA?: number}> = ({a, x, y, w, cauA}) => {
  const f = useCurrentFrame();
  const c0 = cauA ?? a;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: 0, overflow: 'hidden'}}>
        <div style={{height: 12, background: TIM}} />
        <div style={{padding: '18px 26px'}}>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: U.ink}}>Đặt hoa - Tiệm hoa Mộc Miên</div>
          <div style={{fontFamily: FONT, fontSize: 20, color: '#5b6475', marginTop: 4}}>Thông tin chỉ dùng để liên hệ về đơn hàng này.</div>
          {([['Tên của bạn', true], ['Số điện thoại', true], ['Bạn cần gì', false]] as const).map(([t, bb], i) => (
            <div key={t} style={{marginTop: 14, padding: '10px 16px', borderRadius: 8, border: '2px solid #e7ebf0', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: U.ink, opacity: V(f, c0 + i * 10)}}>{t}{bb && <span style={{color: RED}}> *</span>}</div>
          ))}
          <div style={{marginTop: 10, fontFamily: FONT, fontSize: 18, color: '#9aa3b2'}}>Hình minh họa dựng lại</div>
        </div>
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai416Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 16 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Nút gọi, nút Zalo và form liên hệ</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🌐 Đã đưa website lên Netlify</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'thêm')} flex><The a={at(1, 'thêm')} c={CAM} n="💬" t="Nút Zalo, nút gọi" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'form')} flex><The a={at(1, 'form')} c={TIM} n="📝" t="Form liên hệ" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'không')} flex><The a={at(1, 'không')} c={TEAL} n="✓" t="Không cần máy chủ" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 25 phút</Vien>
          </Scene>

          {/* 2 rút ngắn đường */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Khách không liên hệ được = website chưa làm được việc" lon="Rút ngắn đường tới bạn" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24}}>
              {([['👀 Khách thấy sản phẩm', BLU], ['💬 Nói chuyện được với bạn', TEAL]] as const).map(([t, c], i) => (
                <React.Fragment key={t}>
                  {i > 0 && <span style={{fontFamily: FONT, fontSize: 40, color: CAM, fontWeight: 800, opacity: V(f, at(2, 'rút'))}}>→ ngắn nhất →</span>}
                  <span style={{padding: '24px 34px', borderRadius: 16, background: '#fff', border: `4px solid ${c}`, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: c, opacity: V(f, i === 0 ? at(2, 'với') : at(2, 'rút') + 15)}}>{t}</span>
                </React.Fragment>
              ))}
            </div>
          </Scene>

          {/* 3 ba kênh */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Chọn kênh theo tình huống" lon="Ba kênh liên hệ" />
            <Hang x={160} y={200} gap={18}>
              <Hien a={at(3, 'nút')} flex><The a={at(3, 'nút')} c={BLU} n="📞" t="Nút gọi" s="Khách cần gấp · chỉ gọi được lúc bạn rảnh" size={32} ss={25} style={{minHeight: 200}} /></Hien>
              <Hien a={at(3, 'nút', 1)} flex><The a={at(3, 'nút', 1)} c={CAM} n="💬" t="Nút Zalo" s="Gửi ảnh mẫu, hỏi giá" size={32} ss={25} style={{minHeight: 200}} /></Hien>
              <Hien a={at(3, 'google')} flex><The a={at(3, 'google')} c={TIM} n="📝" t="Google Form" s="Ngoài giờ, thông tin có cấu trúc · bạn phải chủ động trả lời" size={32} ss={25} style={{minHeight: 200}} /></Hien>
            </Hang>
          </Scene>

          {/* 4 một kênh chính */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Đừng đặt ngang hàng" lon="Một kênh chính, còn lại dự phòng" />
            <div style={{position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 30}}>
              <span style={{padding: '16px 30px', borderRadius: 12, background: '#f3e6d8', color: '#8b3a2b', fontFamily: FONT, fontSize: 30, fontWeight: 800, opacity: V(f, at(4, 'nút'))}}>📞 Gọi</span>
              <span style={{padding: '34px 70px', borderRadius: 18, background: '#b5523b', color: '#fff', fontFamily: FONT, fontSize: 54, fontWeight: 800, opacity: V(f, at(4, 'bản'))}}>💬 Nhắn Zalo</span>
              <span style={{padding: '16px 30px', borderRadius: 12, background: '#f3e6d8', color: '#8b3a2b', fontFamily: FONT, fontSize: 30, fontWeight: 800, opacity: V(f, at(4, 'nút'))}}>📝 Form</span>
            </div>
            <Vien at={at(4, 'bản')} x={960} y={470} c={CAM} size={30}>Việc chính trong bản mô tả: nhắn Zalo</Vien>
          </Scene>

          {/* 5 prompt 1 */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · Accept edits · thay số mẫu bằng số thật" lon="Thêm nút gọi và nút Zalo" />
            <Lenh a={at(5, 'nhờ')} y={200} lines={[
              'Trên cả 4 trang trong public:',
              <>1. Sửa nút "Nhắn Zalo" để mở <span style={{color: Y}}>https://zalo.me/0900000000</span> trong thẻ mới.</>,
              <span style={{opacity: V(f, at(5, 'thêm', 1))}}>2. Thêm nút "Gọi ngay" dùng liên kết <span style={{color: Y}}>tel:0900000000</span>.</span>,
            ]} />
            <TuMoi a={at(5, 'liên', 1)} tu="Liên kết tel" nghia="Bấm vào thì điện thoại mở bàn phím gọi, có sẵn số" x={160} y={430} w={1600} />
          </Scene>

          {/* 6 prompt 2 */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 1 · kèm theo" lon="Hai nút dính cuối màn hình" />
            <Lenh a={at(6, 'kèm')} y={200} x={160} w={1080} size={24} lines={[
              '3. Trên điện thoại, hai nút luôn nhìn thấy ở cuối',
              '   màn hình khi cuộn, nhưng không che nội dung.',
              <span style={{opacity: V(f, at(6, 'nút', 1))}}>4. Nút Zalo là nút nổi bật nhất.</span>,
              <span style={{opacity: V(f, at(6, 'chỉ'))}}>Chỉ sửa HTML và CSS, không dùng thư viện ngoài.</span>,
            ]} />
            <DienThoai a={at(6, 'kèm')} nut={at(6, 'kèm') + 20} x={1340} y={190} />
            <Vien at={at(6, 'kết')} x={700} y={500} c={TEAL} size={28}>✓ Kéo hẹp Browser thấy hai nút ở cuối màn hình</Vien>
          </Scene>

          {/* 7 thử thật */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Sau khi push, mở link .netlify.app" lon="Thử trên điện thoại thật" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(7, 'bấm')}><The a={at(7, 'bấm')} c={CAM} n="💬" t="Bấm Zalo: mở đúng cuộc trò chuyện với số của bạn" size={30} /></Hien>
              <Hien a={at(7, 'bấm', 1)}><The a={at(7, 'bấm', 1)} c={BLU} n="📞" t="Bấm Gọi: hiện đúng số trên bàn phím" size={30} /></Hien>
              <Hien a={at(7, 'một')}><The a={at(7, 'một')} c={RED} n="⚠️" t="Một chữ số sai: mất mọi khách từ website, không có báo lỗi" size={30} /></Hien>
              <Hien a={at(7, 'trên', 1)}><The a={at(7, 'trên', 1)} c={TEAL} n="💻" t="Trên máy tính nút gọi không phản hồi: bình thường" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 8 số riêng */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Số trên website sẽ bị công khai" lon="Dùng số riêng cho cửa hàng" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(8, 'số')} flex><The a={at(8, 'số')} c={RED} n="📵" t="Có thể bị thu thập để gọi rác" size={32} style={{minHeight: 150}} /></Hien>
              <Hien a={at(8, 'nếu')} flex><The a={at(8, 'nếu')} c={TEAL} n="🏪" t="Có điều kiện thì dùng số riêng cho cửa hàng" size={32} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 9 tạo form */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2 · forms.google.com" lon="Tạo Google Form ba câu" />
            <Form a={at(9, 'tạo', 1)} cauA={at(9, 'tạo', 2)} x={160} y={200} w={900} />
            <Cot x={1120} y={200} w={640} gap={14}>
              <Hien a={at(9, 'hai', 1)}><The a={at(9, 'hai', 1)} c={RED} n="*" t="Hai câu đầu: bắt buộc" size={30} /></Hien>
              <Hien a={at(9, 'phần')}><The a={at(9, 'phần')} c={TIM} n="📄" t="Mô tả: chỉ dùng để liên hệ về đơn hàng" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 10 settings */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 2 · Settings" lon="Không bắt đăng nhập, ít câu" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(10, 'mở')}><The a={at(10, 'mở')} c={BLU} n="🔓" t="Không yêu cầu đăng nhập Google" size={30} /></Hien>
              <Hien a={at(10, 'mở') + 20}><The a={at(10, 'mở') + 20} c={TIM} n="✉️" t="Không thu thập email nếu không cần" size={30} /></Hien>
              <Hien a={at(10, 'mỗi')}><The a={at(10, 'mỗi')} c={CAM} n="📉" t="Mỗi câu thêm vào làm giảm số người điền xong" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(10, 'google', 1)} tu="Google Form" nghia="Công cụ miễn phí của Google để tạo biểu mẫu và nhận câu trả lời" x={160} y={540} w={1600} />
          </Scene>

          {/* 11 nhúng */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3" lon="Nhúng form vào trang Liên hệ" />
            <Hang x={160} y={200} gap={14}>
              {([['1', 'Bấm Send', at(11, 'bấm')], ['2', 'Chọn thẻ < >', at(11, 'chọn')], ['3', 'Copy mã nhúng', at(11, 'bấm', 1)]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={30} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Lenh a={at(11, 'gửi')} y={360} size={25} lines={[
              <>Nhúng biểu mẫu này vào <span style={{color: Y}}>@public/lien-he.html</span>, dưới phần địa chỉ.</>,
              'Biểu mẫu phải vừa màn hình điện thoại 360px, không tạo cuộn ngang.',
              'Mã nhúng: [dán đoạn mã bạn vừa chép]',
            ]} />
            <TuMoi a={at(11, 'mã', 2)} tu="Mã nhúng" nghia="Đoạn chữ để đặt biểu mẫu của Google vào trang của bạn" x={160} y={590} w={1600} />
          </Scene>

          {/* 12 gửi thử */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Dữ liệu giả" lon="Tự gửi thử một lần" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(12, 'kết')}><The a={at(12, 'kết')} c={TEAL} n="✓" t="Biểu mẫu vừa khung · gửi xong thấy câu cảm ơn" size={30} /></Hien>
              <Hien a={at(12, 'biểu', 1)}><The a={at(12, 'biểu', 1)} c={RED} n="⚠️" t="Ô trống hoặc báo cần đăng nhập" s="Quay lại Settings, tắt yêu cầu đăng nhập Google" size={30} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 13 responses */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 4" lon="Nhận và giữ thông tin khách" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(13, 'câu')}><The a={at(13, 'câu')} c={BLU} n="📥" t="Câu trả lời ở thẻ Responses" size={30} /></Hien>
              <Hien a={at(13, 'bấm')}><The a={at(13, 'bấm')} c={TIM} n="🔔" t="Menu ⋮ → nhận email khi có câu trả lời mới" s="Tên mục có thể khác tùy phiên bản" size={30} ss={25} /></Hien>
              <Hien a={at(13, 'muốn')}><The a={at(13, 'muốn')} c={TEAL} n="📊" t="Xem dạng bảng: Link to Sheets" size={30} /></Hien>
              <Hien a={at(13, 'không')}><The a={at(13, 'không')} c={RED} n="🔒" t="Không chia sẻ công khai form chỉnh sửa hay bảng có số điện thoại khách" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 14 dữ liệu cá nhân */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Từ giờ bạn đang giữ" lon="Dữ liệu cá nhân của khách" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(14, 'đây')} flex><The a={at(14, 'đây')} c={RED} n="⚖️" t="Việc cần làm: bài 19" s="Bảo mật và pháp lý cho website" size={30} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(14, 'và')} flex><The a={at(14, 'và')} c={CAM} n="📦" t="Gom một lần commit và push" s="Đừng push sau từng nút: tiết kiệm credit" size={30} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(14, 'dữ', 1)} tu="Dữ liệu cá nhân" nghia="Thông tin cho biết một người cụ thể, như tên, số điện thoại" x={160} y={450} w={1600} />
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(15, 'có')}><The a={at(15, 'có')} c={RED} n="✗" t="“Có form rồi thì khách sẽ tự điền”" s={f >= at(15, 'sai') ? 'Nhiều khách vẫn thích nhắn tin; form chỉ là thêm lựa chọn' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(15, 'form', 2)}><The a={at(15, 'form', 2)} c={RED} n="✗" t="“Form càng nhiều câu càng chuyên nghiệp”" s={f >= at(15, 'sai', 1) ? 'Càng ít câu càng nhiều người điền xong' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(15, 'xem')}><The a={at(15, 'xem')} c={RED} n="✗" t="“Xem được trên máy tính là đủ”" s={f >= at(15, 'sai', 2) ? 'Nút gọi và Zalo phải thử trên điện thoại' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 16 mẹo */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🎯', 'Một kênh chính', 'Nút việc chính to nhất, đầu trang', CAM, at(16, 'một')], ['📱', 'Thử sau mỗi lần đổi số', 'Sai một chữ số là mất khách', BLU, at(16, 'thử')], ['📝', 'Form càng ít câu càng tốt', 'Chỉ hỏi điều dùng để liên hệ lại', TIM, at(16, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(16) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Nút Zalo + Gọi ngay', 'Số thật, thử trên điện thoại', at(17, 'một')], ['Google Form 3 câu', 'Tắt yêu cầu đăng nhập', at(17, 'hai')], ['Nhúng vào Liên hệ', 'Gửi thử, gom một lần push', at(17, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: tên miền, SEO và Search Console</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Zalo, Google, Google Forms, Netlify là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
