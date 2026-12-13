// Video Làm website trên Desktop 15 (09/12/2026): "Đưa website lên mạng miễn phí với Netlify", theo KICH-BAN-BAI-415.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Sơ đồ 4 chặng do Lumipath vẽ; màn hình Netlify dựng bằng thẻ.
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
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo415.json';
import tlJ from '../timeline415.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Hosting', 1, 4], ['Nối GitHub', 5, 6], ['Điền ô', 7, 9], ['Kiểm tra', 10, 12], ['Credit', 13, 15], ['Tự làm', 16, 18]] as const;
const ANH = 'bai415/01-quy-trinh-dua-len-mang.webp';

const O: React.FC<{a: number; ten: string; gt: string; nhan?: boolean}> = ({a, ten, gt, nhan}) => (
  <Hien a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 28px', borderLeft: `8px solid ${nhan ? RED : BLU}`, background: nhan ? '#fff8e1' : '#fff'}}>
    <span style={{width: 420, fontFamily: FONT, fontSize: 31, fontWeight: 800, color: nhan ? RED : U.ink}}>{ten}</span>
    <span style={{flex: 1, fontFamily: 'monospace', fontSize: 30, fontWeight: 800, color: nhan ? RED : TEAL}}>{gt}</span>
  </div></Hien>
);

export type VideoProps = {mcDebug?: boolean};
export const Bai415Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 15 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Đưa website lên mạng với Netlify</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>💾 Đã lưu website lên kho GitHub</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'đưa')} flex><The a={at(1, 'đưa')} c={TEAL} n="🌐" t="Website lên mạng, miễn phí" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'có')} flex><The a={at(1, 'có')} c={CAM} n="🔗" t="Đường link gửi cho khách" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 hosting */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Để ai cũng mở được" lon="Cần một máy luôn bật, nối mạng" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(2, 'website')} flex><The a={at(2, 'website')} c={RED} n="💻" t="Trên máy bạn" s="Chỉ mình bạn xem được" size={32} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(2, 'để')} flex><The a={at(2, 'để')} c={TEAL} n="🌐" t="Trên dịch vụ lưu trữ" s="Ai cũng mở được" size={32} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
            <Vien at={at(2, 'bài')} x={960} y={430} c={BLU} size={30}>Netlify đọc thẳng từ kho GitHub, không phải quản lý máy chủ</Vien>
            <TuMoi a={at(2, 'gọi')} tu="Dịch vụ lưu trữ (hosting)" nghia="Nơi đặt website trên máy luôn bật, nối mạng, để ai cũng mở được" x={160} y={520} w={1600} />
          </Scene>

          {/* 3 sơ đồ */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Mỗi lần sửa website" lon="Đi qua bốn chặng" />
            <Anh src={ANH} a={st(3) + 4} x={120} y={200} w={1680} h={536} iw={1680}>
              <Hl a={at(3, 'một')} b={at(3, 'hai')} x={52} w={334} y={176} h={258} c={TEAL} />
              <Hl a={at(3, 'hai')} b={at(3, 'ba')} x={464} w={338} y={176} h={258} c={BLU} />
              <Hl a={at(3, 'ba')} b={at(3, 'bốn', 1)} x={877} w={338} y={176} h={258} c={TIM} />
              <Hl a={at(3, 'bốn', 1)} b={at(3, 'file', 1)} x={1290} w={337} y={176} h={258} c={CAM} />
              <Hl a={at(3, 'file', 1)} x={48} w={900} y={450} h={52} c={RED} />
            </Anh>
          </Scene>

          {/* 4 vì sao Netlify */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Điểm rất dễ bị bỏ qua" lon="Vì sao khóa này dùng Netlify" />
            <Hang x={160} y={200} gap={20}>
              <Hien a={at(4, 'gói')} flex><The a={at(4, 'gói')} c={RED} n="✗" t="Vercel Hobby (miễn phí)" s="Chỉ cá nhân, phi thương mại: website tiệm hoa cũng cần gói trả phí" size={30} ss={25} style={{minHeight: 190}} /></Hien>
              <Hien a={at(4, 'netlify')} flex><The a={at(4, 'netlify')} c={TEAL} n="✓" t="Netlify Free" s="Nêu rằng dùng được cho dự án thương mại; giới hạn theo credit" size={30} ss={25} style={{minHeight: 190}} /></Hien>
            </Hang>
            <Vien at={at(4, 'điều')} x={960} y={460} c={CAM} size={28}>Điều khoản có thể đổi: đọc lại trang giá trước khi kinh doanh thật</Vien>
            <TuMoi a={at(4, 'thương')} tu="Thương mại" nghia="Dùng để bán hàng, quảng cáo dịch vụ, kiếm tiền; kể cả website giới thiệu tiệm" x={160} y={540} w={1600} />
          </Scene>

          {/* 5 đăng ký */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1 · app.netlify.com/signup" lon="Đăng ký bằng GitHub" />
            <Hang x={160} y={210} gap={14}>
              {([['1', 'Đăng ký bằng GitHub', at(5, 'vào')], ['2', 'GitHub hỏi quyền: Authorize', at(5, 'bấm')], ['3', 'Projects → Add new project', at(5, 'ở')], ['4', 'Import an existing project → GitHub', at(5, 'import')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 6 chỉ một kho */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="GitHub mở trang cài Netlify" lon="Chỉ cho đúng một kho" />
            <Hang x={160} y={200} gap={20}>
              <Hien a={at(6, 'chọn')} flex><The a={at(6, 'chọn')} c={TEAL} n="✓" t="Only select repositories" s="Chọn tiem-hoa → Install" size={30} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(6, 'đừng')} flex><The a={at(6, 'đừng')} c={RED} n="✗" t="All repositories" s="Đừng chọn" size={30} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(6, 'cấp')} tu="Cấp quyền tối thiểu" nghia="Dịch vụ cần một kho thì chỉ cho nó một kho; giữ nguyên tắc này cả đời" x={160} y={430} w={1600} />
          </Scene>

          {/* 7 các ô */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2 · trang cấu hình" lon="Điền đúng các ô" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <O a={at(7, 'project')} ten="Project name" gt="tiem-hoa-moc-mien" />
              <O a={at(7, 'branch')} ten="Branch to deploy" gt="main" />
              <O a={at(7, 'base')} ten="Base directory" gt="(để trống)" />
              <O a={at(7, 'base')} ten="Build command" gt="(để trống)" />
              <O a={at(7, 'publish')} ten="Publish directory" gt="public" nhan />
            </Cot>
          </Scene>

          {/* 8 publish directory */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Ô quan trọng nhất" lon="Publish directory = public" />
            <Hien a={at(8, 'nhập')}><div style={{position: 'absolute', left: 160, top: 210, width: 1600}}><The a={at(8, 'nhập')} c={RED} n="⚠️" t="Nhập sai hoặc để trống" s="MO-TA.md có thể bị công khai, hoặc website báo không tìm thấy trang" size={32} ss={27} /></div></Hien>
            <TuMoi a={at(8, 'publish')} tu="Publish directory" nghia="Thư mục Netlify sẽ đưa lên mạng; chỉ điền public" x={160} y={400} w={1600} />
          </Scene>

          {/* 9 published */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bấm Publish · chờ khoảng một phút" lon="Mục Deploys" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 1600, opacity: V(f, at(9, 'kết'))}}>
              <div style={{...card, padding: 0, overflow: 'hidden'}}>
                <div style={{padding: '12px 24px', background: '#eef1f5', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#5b6475'}}>Deploys · hình minh họa dựng lại</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 24px', fontFamily: FONT, fontSize: 28}}>
                  <span style={{padding: '6px 16px', borderRadius: 8, background: '#e3f6ec', color: TEAL, fontWeight: 800}}>Published</span>
                  <span style={{fontFamily: 'monospace', fontWeight: 700, color: U.ink}}>tiem-hoa-moc-mien.netlify.app</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 24px', fontFamily: FONT, fontSize: 28, borderTop: '1px solid #eef1f5', opacity: V(f, at(9, 'báo'))}}>
                  <span style={{padding: '6px 16px', borderRadius: 8, background: '#fdecec', color: RED, fontWeight: 800}}>Failed</span>
                  <span style={{color: '#5b6475'}}>Bấm vào → chép thông báo lỗi → gửi Claude</span>
                </div>
              </div>
            </div>
            <Vien at={at(9, 'lỗi', 1)} x={960} y={480} c={CAM} size={30}>Lỗi hay gặp nhất: Publish directory sai tên</Vien>
            <TuMoi a={at(9, 'published')} tu="Deploys, Published, Failed" nghia="Danh sách các lần đưa lên; Published là thành công, Failed là thất bại" x={160} y={560} w={1600} />
          </Scene>

          {/* 10 điện thoại thật */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3 · mạng di động, không Wi-Fi" lon="Kiểm trên điện thoại thật" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(10, 'mở')}><The a={at(10, 'mở')} c={BLU} n="📱" t="Mở tiem-hoa-moc-mien.netlify.app" size={30} /></Hien>
              <Hien a={at(10, 'bấm')}><The a={at(10, 'bấm')} c={TEAL} n="🧭" t="Bấm đủ các mục menu" size={30} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: V(f, at(10, 'rồi'))}}>
              <span style={{padding: '14px 32px', borderRadius: 12, background: '#fff', border: `3px solid ${TIM}`, fontFamily: 'monospace', fontSize: 38, fontWeight: 800, color: TIM}}>…netlify.app/MO-TA.md → <span style={{color: TEAL}}>không tìm thấy ✓</span></span>
            </div>
            <Vien at={at(10, 'mở', 1)} x={960} y={540} c={RED} size={30}>Mở ra được: Publish directory đang sai, sửa ngay</Vien>
          </Scene>

          {/* 11 người lạ */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Nhiều phát hiện nhất" lon="Gửi link cho người lạ dùng thử" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(11, 'gửi')} flex><The a={at(11, 'gửi')} c={BLU} n="👀" t="Người chưa biết gì về dự án" s="Xem họ dùng thế nào" size={32} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(11, 'việc')} flex><The a={at(11, 'việc')} c={CAM} n="🙈" t="Bạn đã quá quen website" s="Không còn thấy chỗ gây khó hiểu" size={32} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 12 tự cập nhật */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 4 · từ nay về sau" lon="Push là website tự cập nhật" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
              {([['⬆️ Push origin', BLU, at(12, 'bấm')], ['⚙️ Netlify Deploys', TIM, at(12, 'xem')], ['🌐 Website mới', TEAL, at(12, 'xem') + 20]] as const).map(([t, c, a], i) => (
                <React.Fragment key={t}>
                  {i > 0 && <span style={{fontFamily: FONT, fontSize: 40, color: '#c9d1dc', opacity: V(f, a)}}>→</span>}
                  <span style={{padding: '22px 30px', borderRadius: 16, background: '#fff', border: `4px solid ${c}`, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c, opacity: V(f, a)}}>{t}</span>
                </React.Fragment>
              ))}
            </div>
            <Vien at={at(12, 'một')} x={960} y={420} c={CAM} size={28}>Cập nhật thất bại: website đang chạy vẫn giữ nguyên · chép lỗi gửi Claude</Vien>
          </Scene>

          {/* 13 bảng credit */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Để website không bị tạm dừng" lon="Hiểu credit" />
            <Cot x={160} y={200} w={1600} gap={12}>
              {([['Mỗi lần đưa bản chính thức lên', '15 credit', at(13, 'mỗi'), CAM], ['Băng thông (dữ liệu gửi tới khách)', '20 credit / GB', at(13, 'băng'), CAM], ['Lượt truy cập', '2 credit / 10.000 yêu cầu', at(13, 'lượt'), CAM], ['Bản xem thử, lần thất bại, quay về bản cũ', '0 credit', at(13, 'bản', 1), TEAL]] as const).map(([p, q, a, c]) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: U.ink}}>{p}</span>
                  <span style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
            <TuMoi a={at(13, 'tức')} tu="Credit, băng thông" nghia="Credit là đơn vị Netlify tính mức dùng; băng thông là dữ liệu gửi tới khách" x={160} y={640} w={1600} />
          </Scene>

          {/* 14 giới hạn cứng */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Gói Free" lon="300 credit mỗi tháng" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(14, 'dùng')} flex><The a={at(14, 'dùng')} c={RED} n="⛔" t="Giới hạn cứng" s="Dùng hết: dự án tạm dừng đến chu kỳ sau" size={32} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(14, 'riêng')} flex><The a={at(14, 'riêng')} c={CAM} n="20" t="Tối đa 20 lần đưa bản chính thức" s="Chưa kể lưu lượng khách" size={32} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 15 dùng khôn ngoan */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Cách dùng khôn ngoan" lon="Giữ credit cho khách thật" />
            <div style={{position: 'absolute', left: 120, top: 200, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              {([['📦', 'Commit nhiều lần, gom lại rồi mới push', at(15, 'commit')], ['🗜️', 'Nén ảnh: ảnh nặng ăn băng thông', at(15, 'nén')], ['🧪', 'Thay đổi lớn: thử bằng bản xem thử (miễn phí)', at(15, 'thử')], ['📊', 'Theo dõi mức dùng; nhiều khách thì tính gói trả phí', at(15, 'và')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i]} n={e} t={t} size={29} style={{minHeight: 110}} /></Hien>
              ))}
            </div>
          </Scene>

          {/* 16 hiểu lầm */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(16, 'miễn')}><The a={at(16, 'miễn')} c={RED} n="✗" t="“Miễn phí thì dùng thoải mái”" s={f >= at(16, 'sai') ? 'Gói Free có giới hạn cứng, vượt là website dừng' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'push')}><The a={at(16, 'push')} c={RED} n="✗" t="“Push nhiều cũng chẳng sao”" s={f >= at(16, 'sai', 1) ? 'Mỗi lần đưa bản chính thức đều tốn credit' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'xem')}><The a={at(16, 'xem')} c={RED} n="✗" t="“Xem trên máy mình được là khách cũng xem được”" s={f >= at(16, 'sai', 2) ? 'Mở đúng link .netlify.app trên một thiết bị khác' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 17 mẹo */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['📂', 'Publish directory đúng ngay lần đầu', 'Kiểm /MO-TA.md: phải báo không tìm thấy', RED, at(17, 'publish')], ['📦', 'Gom thay đổi rồi mới push', 'Mỗi lần đưa lên đều tốn credit', CAM, at(17, 'gom')], ['👀', 'Gửi link cho người lạ', 'Họ thấy chỗ bạn không còn thấy', BLU, at(17, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(17) + 4} a={a} c={c} e={e} t={t} s={s2} size={34} es={84} />
            ))}
          </Scene>

          {/* 18 đến lượt bạn */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Nối kho với Netlify', 'Chỉ một kho tiem-hoa', at(18, 'một')], ['Publish directory', 'public → chờ Published', at(18, 'hai')], ['Mở trên điện thoại', '/MO-TA.md báo không tìm thấy', at(18, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(18, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: nút liên hệ Zalo và Google Form</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Netlify, Vercel, GitHub, Zalo, Google là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
