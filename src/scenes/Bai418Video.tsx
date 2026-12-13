// Video Làm website trên Desktop 18 (09/12/2026): "Sửa website đang chạy mà không làm khách gặp lỗi", theo KICH-BAN-BAI-418.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. GitHub, Netlify cần đăng nhập nên dựng bằng thẻ.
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
import voJ from '../vo418.json';
import tlJ from '../timeline418.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Vì sao nhánh', 1, 3], ['Tạo nhánh', 4, 5], ['Xem trước', 6, 8], ['Gộp', 9, 10], ['Khôi phục', 11, 12], ['Tự làm', 13, 15]] as const;

// Ô Current Branch của GitHub Desktop (minh họa)
const NhanhBar: React.FC<{a: number; doi: number; x: number; y: number; w: number}> = ({a, doi, x, y, w}) => {
  const f = useCurrentFrame();
  const moi = f >= doi;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: 0, overflow: 'hidden', background: '#24292f'}}>
        <div style={{display: 'flex'}}>
          {[['Current Repository', 'tiem-hoa'], ['Current Branch', moi ? 'doi-giao-dien-trang-chu' : 'main'], ['', moi ? 'Publish branch' : 'Fetch origin']].map(([k, v], i) => (
            <div key={i} style={{flex: i === 1 ? 1.6 : 1, padding: '14px 22px', borderRight: '1px solid #3d444d', background: i === 1 ? (moi ? '#1f6f5c' : '#2d333b') : '#24292f'}}>
              <div style={{fontFamily: FONT, fontSize: 18, color: '#9aa3b2'}}>{k || ' '}</div>
              <div style={{fontFamily: i === 1 ? 'monospace' : FONT, fontSize: 26, fontWeight: 700, color: '#fff'}}>{v}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{marginTop: 8, fontFamily: FONT, fontSize: 18, color: '#9aa3b2'}}>Hình minh họa dựng lại</div>
    </div>
  );
};

// Thanh địa chỉ
const DiaChi: React.FC<{a: number; x: number; y: number; w: number; url: string; c?: string; nhan: string}> = ({a, x, y, w, url, c = U.ink, nhan}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: c, marginBottom: 6}}>{nhan}</div>
      <div style={{...card, padding: '14px 22px', fontFamily: 'monospace', fontSize: 26, color: U.ink, borderLeft: `8px solid ${c}`}}>🔒 {url}</div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai418Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 18 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Sửa website đang chạy mà khách không gặp lỗi</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🌐 Website đã có trên mạng</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'sửa')} flex><The a={at(1, 'sửa')} c={CAM} n="🛠️" t="Sửa lớn, khách không thấy hỏng" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'khôi')} flex><The a={at(1, 'khôi')} c={TEAL} n="↩️" t="Khôi phục khi có sự cố" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 cửa hàng, nhánh */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Website có khách = cửa hàng đang mở cửa" lon="Làm việc lớn trong kho" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(2, 'cửa')} flex><The a={at(2, 'cửa')} c={RED} n="🧱" t="Không đập tường giữa giờ bán" size={32} style={{minHeight: 150}} /></Hien>
              <Hien a={at(2, 'người')} flex><The a={at(2, 'người')} c={TEAL} n="📦" t="Làm trong kho, xem kỹ rồi mới ra mặt tiền" size={32} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(2, 'nhánh', 1)} tu="Nhánh (branch)" nghia="Một bản làm riêng: sửa thoải mái mà bản chính không đổi" x={160} y={430} w={1600} />
          </Scene>

          {/* 3 khi nào cần nhánh */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Chọn theo cỡ thay đổi" lon="Khi nào cần nhánh" />
            <Hang x={160} y={200} gap={20}>
              <Hien a={at(3, 'sửa')} flex><The a={at(3, 'sửa')} c={BLU} n="✏️" t="Sửa số điện thoại, đổi một câu" s="Commit thẳng vào main, kiểm kỹ rồi push" size={30} ss={26} style={{minHeight: 170}} /></Hien>
              <Hien a={at(3, 'đổi', 1)} flex><The a={at(3, 'đổi', 1)} c={TIM} n="🌿" t="Đổi bố cục, thêm trang, đổi màu" s="Làm trên nhánh, xem trước rồi mới gộp" size={30} ss={26} style={{minHeight: 170}} /></Hien>
            </Hang>
            <TuMoi a={at(3, 'main', 1)} tu="main" nghia="Nhánh chính, chính là bản đang chạy trên mạng" x={160} y={450} w={1600} />
          </Scene>

          {/* 4 tạo nhánh */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1 · GitHub Desktop" lon="Tạo nhánh" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
              {([['1', 'Tab Changes đang trống', at(4, 'kiểm')], ['2', 'Current Branch → New Branch', at(4, 'bấm')], ['3', 'Tên không dấu → Create Branch', at(4, 'đặt')], ['4', 'Publish branch', at(4, 'bấm', 2)]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 90}} /></Hien>
              ))}
            </div>
            <NhanhBar a={at(4, 'kiểm')} doi={at(4, 'bấm', 1)} x={160} y={430} w={1600} />
            <Vien at={at(4, 'kết')} x={960} y={600} c={TEAL} size={28}>✓ Current Branch ghi tên nhánh mới</Vien>
          </Scene>

          {/* 5 nhìn tên nhánh */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Tab Code làm trên file của nhánh đang chọn" lon="Luôn nhìn tên nhánh trước khi làm" />
            <NhanhBar a={st(5) + 4} doi={st(5)} x={160} y={200} w={1600} />
            <Cot x={160} y={350} w={1600} gap={12}>
              <Hien a={at(5, 'xong')}><The a={at(5, 'xong')} c={BLU} n="⬆️" t="Xong: commit, Push origin như thường lệ" size={30} /></Hien>
              <Hien a={at(5, 'sự')}><The a={at(5, 'sự')} c={RED} n="⚠️" t="“Sao website tự đổi?”: tưởng ở nhánh thử, thực ra đang ở main" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 6 pull request */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2" lon="Mở Pull Request" />
            <Hang x={160} y={200} gap={14}>
              {([['1', 'Branch → Create Pull Request', at(6, 'trong')], ['2', 'Trình duyệt mở trang GitHub', at(6, 'trình')], ['3', 'Bấm Create pull request', at(6, 'bấm')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(6, 'pull', 2)} tu="Pull request" nghia="Lời đề nghị gộp nhánh vào main, kèm chỗ để xem và bàn trước" x={160} y={380} w={1600} />
          </Scene>

          {/* 7 deploy preview */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2 · khoảng một phút" lon="Mở Deploy Preview" />
            <DiaChi a={at(7, 'bấm')} x={160} y={200} w={1600} c={TIM} nhan="Bản xem thử · giao diện mới" url="deploy-preview-1--tiem-hoa-moc-mien.netlify.app" />
            <DiaChi a={at(7, 'kết')} x={160} y={330} w={1600} c={TEAL} nhan="Website chính thức · vẫn như cũ" url="www.ten-tiem-cua-ban.vn" />
            <Vien at={at(7, 'cần')} x={960} y={490} c={BLU} size={28}>Cần sửa thêm: commit, push, bản xem thử tự cập nhật</Vien>
          </Scene>

          {/* 8 thử mạnh tay */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Không tốn credit · bản chính chưa đổi" lon="Thử mạnh tay ở bản xem thử" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(8, 'bản')} flex><The a={at(8, 'bản')} c={TEAL} n="0" t="Không tốn credit" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(8, 'bạn')} flex><The a={at(8, 'bạn')} c={CAM} n="👪" t="Gửi link cho người nhà góp ý" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <TuMoi a={at(8, 'deploy')} tu="Deploy Preview" nghia="Bản xem thử riêng của nhánh, có đường link riêng" x={160} y={410} w={1600} />
          </Scene>

          {/* 9 merge */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3 · trên trang Pull Request" lon="Gộp vào bản chính thức" />
            <Hang x={160} y={200} gap={14}>
              <Hien a={at(9, 'trên')} flex><The a={at(9, 'trên')} c={TEAL} n="1" t="Merge pull request" size={30} style={{minHeight: 110}} /></Hien>
              <Hien a={at(9, 'trên') + 20} flex><The a={at(9, 'trên') + 20} c={BLU} n="2" t="Confirm merge" size={30} style={{minHeight: 110}} /></Hien>
            </Hang>
            <Vien at={at(9, 'netlify')} x={960} y={380} c={CAM} size={30}>Netlify tự đưa bản mới lên · 15 credit như mọi lần</Vien>
          </Scene>

          {/* 10 về main, pull */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3 · hay bị bỏ qua" lon="Về main và Pull" />
            <Hang x={160} y={200} gap={14}>
              {([['3', 'Current Branch: main', at(10, 'trong')], ['4', 'Fetch origin → Pull origin', at(10, 'bấm')], ['5', 'Mở website thật kiểm tra', at(10, 'mở')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(10, 'hai')} x={960} y={370} c={RED} size={28}>Quên bước 3 và 4: bạn làm tiếp trên bản cũ</Vien>
            <TuMoi a={at(10, 'pull', 1)} tu="Pull" nghia="Kéo các mốc mới từ kho trên mạng về máy bạn" x={160} y={450} w={1600} />
          </Scene>

          {/* 11 publish deploy */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4 · website vừa hỏng" lon="Khôi phục trước, tìm lỗi sau" />
            <Hang x={160} y={200} gap={14}>
              {([['1', 'Netlify → Deploys', at(11, 'vào')], ['2', 'Bấm lần gần nhất còn tốt', at(11, 'bấm')], ['3', 'Publish deploy', at(11, 'bấm', 1)]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(11, 'vài')} x={960} y={370} c={TEAL} size={30}>✓ Vài giây sau website về bản đó · không tốn credit</Vien>
          </Scene>

          {/* 12 revert */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Mã trên main vẫn là bản lỗi" lon="Đừng để lỗi quay lại" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(12, 'nhưng')}><The a={at(12, 'nhưng')} c={RED} n="⚠️" t="Lần push tới có thể đưa lỗi lên lại" size={30} /></Hien>
              <Hien a={at(12, 'dùng')}><The a={at(12, 'dùng')} c={BLU} n="↩️" t="Revert Changes in Commit" s="Chọn mốc có ghi chú thay đổi của bạn, không chọn mốc “Merge pull request”" size={30} ss={25} /></Hien>
              <Hien a={at(12, 'hoặc')}><The a={at(12, 'hoặc')} c={TIM} n="🌿" t="Hoặc sửa trên nhánh mới, xem trước kỹ rồi mới gộp" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 13 hiểu lầm */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(13, 'bản')}><The a={at(13, 'bản')} c={CAM} n="≈" t="“Bản xem thử đẹp thì website thật chắc chắn đẹp”" s={f >= at(13, 'hầu') ? 'Hầu như đúng, vẫn phải mở website thật sau khi gộp' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(13, 'website', 2)}><The a={at(13, 'website', 2)} c={RED} n="✗" t="“Website lỗi thì cứ sửa nhanh rồi push”" s={f >= at(13, 'sai') ? 'Sửa dưới áp lực dễ gây lỗi thứ hai' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(13, 'quay')}><The a={at(13, 'quay')} c={RED} n="✗" t="“Quay về bản cũ là xong”" s={f >= at(13, 'sai', 1) ? 'Lỗi còn trong kho mã đến khi đảo ngược hoặc sửa' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 14 mẹo */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🌿', 'Thay đổi lớn qua nhánh', 'Website thật không phải nơi thử', TIM, at(14, 'thay')], ['↩️', 'Khôi phục trước', 'Tìm lỗi sau', TEAL, at(14, 'khôi')], ['⬇️', 'Về main, Pull', 'Sau mỗi lần gộp', BLU, at(14, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(14) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 15 đến lượt bạn */}
          <Scene from={st(15)} to={en(15)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tạo một nhánh', 'Nhờ Claude thử đổi trang chủ', at(15, 'một')], ['Pull Request', 'Xem Deploy Preview trên điện thoại', at(15, 'hai')], ['Gộp, về main, Pull', 'Mở website thật kiểm tra', at(15, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(15, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: bảo mật và pháp lý cho website</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(15, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. GitHub, GitHub Desktop, Netlify là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
