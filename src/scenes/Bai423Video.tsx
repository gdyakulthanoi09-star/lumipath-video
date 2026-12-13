// Video Làm website trên Desktop 23 (09/12/2026): "Dùng Claude với WordPress.com: soạn nháp, bạn đăng bài", theo KICH-BAN-BAI-423.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Ảnh 01, 02 là ảnh chụp tay giao diện claude.ai (13/11/2026) có sẵn trong bài; WordPress.com cần đăng nhập nên dựng bằng thẻ.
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
import voJ from '../vo423.json';
import tlJ from '../timeline423.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const A1 = 'bai423/01-menu-them-connector.webp';
const A2 = 'bai423/02-tim-connector-wordpress.webp';
const CHAP = [['Cách nghĩ', 1, 3], ['Connector', 4, 6], ['Mức quyền', 7, 9], ['Bản nháp', 10, 12], ['Đóng quyền', 13, 13], ['Tự làm', 14, 16]] as const;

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

// Ba mức quyền trên trang xác nhận (dựng lại)
const MucQuyen: React.FC<{a: number[]; chon: number; y: number}> = ({a, chon, y}) => {
  const f = useCurrentFrame();
  const rows = [['Read only', 'Chỉ đọc', 'Bắt đầu từ đây', TEAL], ['Full access', 'Đọc và thay đổi', 'Khi đã quen, cần soạn nháp', CAM], ['Keep existing access', 'Giữ nguyên cài đặt đã có', 'Khi kết nối lại', BLU]] as const;
  const daChon = f >= chon;
  return (
    <div style={{position: 'absolute', left: 160, right: 160, top: y}}>
      <div style={{...card, padding: '10px 0'}}>
        {rows.map(([t, y1, k, c], i) => (
          <div key={t} style={{display: 'grid', gridTemplateColumns: '60px 360px 1fr 1fr', alignItems: 'center', padding: '14px 24px', opacity: V(f, a[i]), background: daChon && i === 0 ? `${TEAL}14` : 'transparent'}}>
            <div style={{width: 28, height: 28, borderRadius: 14, border: `3px solid ${c}`, background: daChon && i === 0 ? c : '#fff'}} />
            <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, color: c}}>{t}</div>
            <div style={{fontFamily: FONT, fontSize: 26, color: U.ink}}>{y1}</div>
            <div style={{fontFamily: FONT, fontSize: 24, color: '#5b6475'}}>{k}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop: 8, fontFamily: FONT, fontSize: 18, color: '#9aa3b2'}}>Hình minh họa dựng lại theo chữ bài</div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai423Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 23 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Claude với WordPress.com</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'có')} c={BLU} size={34}>📝 Có website WordPress.com · gói miễn phí cũng được</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'soạn')} flex><The a={at(1, 'soạn')} c={TIM} n="✍️" t="Claude soạn bài nháp" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'soạn') + 30} flex><The a={at(1, 'soạn') + 30} c={TEAL} n="✅" t="Bạn tự bấm Đăng" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 cách nghĩ khác */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Với WordPress, cách nghĩ phải đổi" lon="Claude soạn nháp, con người bấm Đăng" />
            <Hang x={160} y={220} gap={20}>
              <Hien a={at(2, 'website')} flex><The a={at(2, 'website')} c={TEAL} n="💻" t="Website file" s="Trong máy · có Changes và GitHub làm đường lùi" size={32} ss={25} style={{minHeight: 160}} /></Hien>
              <Hien a={at(2, 'còn')} flex><The a={at(2, 'còn')} c={RED} n="🌐" t="Nội dung WordPress" s="Trên mạng · Claude sửa thẳng vào đó" size={32} ss={25} style={{minHeight: 160}} /></Hien>
            </Hang>
          </Scene>

          {/* 3 nên giao, nên tự làm */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Chia việc rõ ràng" lon="Nên giao và nên tự làm" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
              <Hien a={at(3, 'nên')}><The a={at(3, 'nên')} c={TEAL} n="🤖" t="Nên giao" s="Liệt kê bài cũ, tìm bài thiếu mô tả · soạn bản nháp · đề xuất tiêu đề, chuyên mục" size={32} ss={25} style={{minHeight: 220}} /></Hien>
              <Hien a={at(3, 'nên', 1)}><The a={at(3, 'nên', 1)} c={CAM} n="🙋" t="Nên tự làm" s="Bấm Đăng · duyệt thông tin, giá, cam kết · đổi giao diện, plugin, cài đặt · xóa nội dung" size={32} ss={25} style={{minHeight: 220}} /></Hien>
            </div>
          </Scene>

          {/* 4 menu + */}
          <Scene from={st(4)} to={en(4)}>
            <Anh src={A1} a={st(4) + 4} x={120} y={160} w={1080} h={615} iw={1080}>
              <Hl a={at(4, 'bấm')} b={at(4, 'di')} x={398} w={44} y={308} h={44} c={RED} />
              <Hl a={at(4, 'di')} b={at(4, 'chọn')} x={405} w={194} y={390} h={32} c={RED} />
              <Hl a={at(4, 'chọn')} b={at(4, 'rồi')} x={598} w={182} y={193} h={28} c={RED} />
              <Hl a={at(4, 'rồi')} x={782} w={162} y={167} h={26} c={RED} />
            </Anh>
            <Cot x={1240} y={170} w={560} gap={10}>
              <Hien a={at(4, 'wordpress')}><The a={at(4, 'wordpress')} c={BLU} n="💬" t="Viết nội dung: tab Chat thường gọn hơn" size={24} /></Hien>
              <Hien a={at(4, 'bấm')}><The a={at(4, 'bấm')} c={ACC[0]} n="1" t="Dấu +" size={24} /></Hien>
              <Hien a={at(4, 'di')}><The a={at(4, 'di')} c={ACC[1]} n="2" t="Connectors" size={24} /></Hien>
              <Hien a={at(4, 'chọn')}><The a={at(4, 'chọn')} c={ACC[2]} n="3" t="Add connector" size={24} /></Hien>
              <Hien a={at(4, 'rồi')}><The a={at(4, 'rồi')} c={ACC[3 % ACC.length]} n="4" t="Browse connectors" size={24} /></Hien>
            </Cot>
            <TuMoi a={at(4, 'connector', 2)} tu="Connector" nghia="Cầu nối để Claude làm việc với một dịch vụ khác" x={1240} y={700} w={560} />
          </Scene>

          {/* 5 tìm connector */}
          <Scene from={st(5)} to={en(5)}>
            <Anh src={A2} a={st(5) + 4} x={120} y={160} w={1080} h={615} iw={1080}>
              <Hl a={at(5, 'gõ')} b={at(5, 'chọn')} x={638} w={172} y={50} h={35} c={RED} />
              <Hl a={at(5, 'chọn')} x={332} w={505} y={92} h={44} c={TEAL} />
              <Hl a={at(5, 'bấm')} x={838} w={36} y={99} h={30} c={RED} />
            </Anh>
            <Cot x={1240} y={170} w={560} gap={12}>
              <Hien a={at(5, 'gõ')}><The a={at(5, 'gõ')} c={ACC[0]} n="1" t="Search: WordPress" size={26} /></Hien>
              <Hien a={at(5, 'chọn')}><The a={at(5, 'chọn')} c={ACC[1]} n="2" t="WordPress.com" s="Dấu xác minh · by Automattic" size={26} ss={22} /></Hien>
              <Hien a={at(5, 'bấm')}><The a={at(5, 'bấm')} c={ACC[2]} n="3" t="Dấu +" size={26} /></Hien>
              <Hien a={at(5, 'trang')}><The a={at(5, 'trang')} c={TIM} n="👀" t="Kiểm đúng tài khoản, đọc phần quyền" size={26} /></Hien>
            </Cot>
          </Scene>

          {/* 6 không nhầm */}
          <Scene from={st(6)} to={en(6)}>
            <Anh src={A2} a={st(6)} x={120} y={160} w={1080} h={615} iw={1080}>
              <Hl a={st(6)} x={332} w={505} y={92} h={44} c={TEAL} />
              <Hl a={at(6, 'kết')} x={332} w={530} y={139} h={225} c={RED} />
            </Anh>
            <Cot x={1240} y={170} w={560} gap={12}>
              <Hien a={at(6, 'kết')}><The a={at(6, 'kết')} c={RED} n="✗" t="Nhãn Community" s="Do bên thứ ba làm" size={26} ss={22} /></Hien>
              <Hien a={at(6, 'bài')}><The a={at(6, 'bài')} c={TEAL} n="✓" t="WordPress.com của Automattic" s="Công ty vận hành WordPress.com" size={26} ss={22} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 120, top: 785, fontFamily: FONT, fontSize: 18, color: '#9aa3b2', opacity: V(f, st(6))}}>Ảnh chụp giao diện web claude.ai ngày 13/11/2026; ứng dụng Desktop dùng cùng danh mục</div>
          </Scene>

          {/* 7 mức quyền */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2 · trang xác nhận của WordPress.com" lon="Chọn mức quyền" />
            <MucQuyen a={[at(7, 'read'), at(7, 'full'), at(7, 'keep')]} chon={at(7, 'chọn', 1)} y={200} />
            <Vien at={at(7, 'chọn', 1)} x={960} y={500} c={TEAL} size={28}>Read only → Allow & turn on agent access</Vien>
          </Scene>

          {/* 8 cả tài khoản */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Lưu ý" lon="Áp dụng cho cả tài khoản" />
            <Hang x={160} y={220} gap={16}>
              {['Website A', 'Website B', 'Website C'].map((t, i) => (
                <Hien key={t} a={at(8, 'lưu') + i * 8} flex><The a={at(8, 'lưu') + i * 8} c={CAM} n="🌐" t={t} size={30} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(8, 'có')} x={960} y={400} c={RED} size={30}>Có nhiều website quan trọng: đặc biệt cẩn thận</Vien>
          </Scene>

          {/* 9 prompt chỉ đọc */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3" lon="Thử ở chế độ chỉ đọc" />
            <Lenh a={at(9, 'nhờ')} y={200} size={25} lines={[
              'Dùng kết nối WordPress.com, xem website [địa chỉ].',
              'Liệt kê: các trang đang có, 10 bài mới nhất, bài nào thiếu mô tả hoặc ảnh đại diện.',
              <span style={{color: Y}}>Chỉ đọc, không thay đổi gì. Trả lời dạng bảng.</span>,
            ]} />
            <Vien at={at(9, 'kết')} x={960} y={420} c={TEAL} size={28}>✓ Bảng khớp với trang quản trị · khớp rồi mới cấp thêm quyền</Vien>
          </Scene>

          {/* 10 prompt bản nháp */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 4 · Full access ở wordpress.com/me/mcp" lon="Soạn bản nháp" />
            <Lenh a={at(10, 'nhờ')} y={200} size={24} lines={[
              <>Tạo MỘT bài viết ở trạng thái <span style={{color: Y}}>NHÁP (draft)</span> trên website [địa chỉ].</>,
              'Chủ đề: Cách giữ hoa tươi lâu trong 5 ngày đầu.',
              <span style={{opacity: V(f, at(10, 'không'))}}>Độ dài khoảng 500 chữ, giọng gần gũi, không nêu số liệu nếu không có nguồn.</span>,
              <span style={{opacity: V(f, at(10, 'không', 2))}}><span style={{color: Y}}>Không đăng bài.</span> Xong thì đưa tôi đường link xem trước.</span>,
            ]} />
          </Scene>

          {/* 11 tự bấm đăng */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="“NHÁP” viết hoa là có chủ ý" lon="Kiểm draft, tự bấm Đăng" />
            <Hang x={160} y={200} gap={12}>
              {([['1', 'Hộp xin phép: trạng thái draft', at(11, 'trong')], ['2', 'Trang quản trị: mở bài nháp', at(11, 'rồi')], ['3', 'Đọc kỹ, chỉnh sửa', at(11, 'rồi') + 25], ['4', 'Tự bấm Đăng', at(11, 'rồi') + 50]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={26} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(11, 'bản')} tu="Bản nháp (draft)" nghia="Bài đã lưu nhưng khách chưa nhìn thấy" x={160} y={380} w={1600} />
          </Scene>

          {/* 12 ranh giới an toàn */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Nguyên tắc" lon="Bản nháp là ranh giới an toàn" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(12, 'nguyên')}><The a={at(12, 'nguyên')} c={TEAL} n="🛑" t="Nội dung khách sẽ đọc: Claude dừng ở bản nháp" size={30} /></Hien>
              <Hien a={at(12, 'khi')}><The a={at(12, 'khi')} c={BLU} n="↔️" t="Rất quen: có thể nới với việc ít rủi ro" size={30} /></Hien>
              <Hien a={at(12, 'nhưng')}><The a={at(12, 'nhưng')} c={RED} n="✗" t="Không bao giờ nới: giá, cam kết, sức khỏe, pháp lý" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 13 đặt lại quyền */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 5 · wordpress.com/me/mcp" lon="Đặt lại quyền, xem nhật ký" />
            <Hang x={160} y={200} gap={14}>
              {([['🔒', 'Về Read only', 'Nếu chưa cần viết tiếp', at(13, 'đưa')], ['📜', 'Xem nhật ký hoạt động', 'Tác tử đã kết nối, Claude đã làm gì', at(13, 'xem')], ['⏻', 'Tắt quyền truy cập', 'Khi không dùng nữa', at(13, 'không')]] as const).map(([e, t, s2, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e === '⏻' ? '✋' : e} t={t} s={s2} size={28} ss={23} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(14, 'claude')}><The a={at(14, 'claude')} c={RED} n="✗" t="“Claude sửa WordPress cũng có Changes như file”" s={f >= at(14, 'sai') ? 'Dùng bản nháp và lịch sử sửa đổi của WordPress' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(14, 'gói')}><The a={at(14, 'gói')} c={RED} n="✗" t="“Gói miễn phí không dùng được”" s={f >= at(14, 'sai', 1) ? 'Tài liệu WordPress.com: có ở mọi gói, kể cả miễn phí' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(14, 'bật')}><The a={at(14, 'bật')} c={RED} n="✗" t="“Bật Full access một lần cho tiện”" s={f >= at(14, 'sai', 2) ? 'Mở khi cần, đóng khi xong' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 15 mẹo */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['✍️', 'Claude soạn nháp', 'Người bấm Đăng', TIM, at(15, 'claude')], ['🔑', 'Read only trước', 'Full access khi cần, đóng khi xong', CAM, at(15, 'read')], ['📜', 'Xem nhật ký', 'Sau mỗi đợt', TEAL, at(15, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(15) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Thêm connector', 'WordPress.com, mức Read only', at(16, 'một')], ['Yêu cầu chỉ đọc', 'So với trang quản trị', at(16, 'hai')], ['Một bài nháp', 'Tự đọc, tự Đăng, về Read only', at(16, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(16, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: WordPress tự cài, nối Claude qua Jetpack</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(16, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. WordPress, WordPress.com, Automattic, Jetpack là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
