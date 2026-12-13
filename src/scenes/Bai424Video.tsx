// Video Làm website trên Desktop 24 (09/12/2026): "WordPress tự cài: nối Claude qua Jetpack và giới hạn quyền", theo KICH-BAN-BAI-424.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Bài không có ảnh; trang quản trị WordPress và Jetpack cần đăng nhập nên dựng bằng thẻ, ghi rõ "Hình minh họa dựng lại".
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
import voJ from '../vo424.json';
import tlJ from '../timeline424.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Sao lưu', 1, 4], ['Jetpack', 5, 8], ['Quyền', 9, 10], ['Làm việc', 11, 14], ['Tự làm', 15, 17]] as const;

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

const Ghi: React.FC<{a: number; x?: number; y: number}> = ({a, x = 160, y}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 18, color: '#9aa3b2', opacity: V(f, a)}}>Hình minh họa dựng lại theo chữ bài</div>;
};

// Bảng nhóm quyền trong Jetpack → Jetpack AI → MCP and Connectors (dựng lại)
const NhomQuyen: React.FC<{a: number; tab: 'Read' | 'Write'; bat: number | null; x?: number; y: number; w?: number}> = ({a, tab, bat, x = 160, y, w = 1000}) => {
  const f = useCurrentFrame();
  const rows = [['Content Authoring', 'Bài viết, trang, ảnh, bình luận, chuyên mục'], ['Plugins', 'Cài, bật, tắt plugin'], ['Settings', 'Cài đặt website'], ['Themes', 'Giao diện']] as const;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: 0, overflow: 'hidden'}}>
        <div style={{display: 'flex', gap: 0, borderBottom: '2px solid #e3e7ee', background: '#f6f8fb'}}>
          {(['Read', 'Write'] as const).map((t) => (
            <div key={t} style={{padding: '14px 30px', fontFamily: FONT, fontSize: 26, fontWeight: 800, color: t === tab ? BLU : '#9aa3b2', borderBottom: t === tab ? `4px solid ${BLU}` : '4px solid transparent'}}>{t}</div>
          ))}
          <div style={{marginLeft: 'auto', padding: '16px 24px', fontFamily: FONT, fontSize: 20, color: '#7a8596'}}>MCP and Connectors</div>
        </div>
        {rows.map(([t, s], i) => {
          const on = i === 0 && bat !== null && f >= bat;
          return (
            <div key={t} style={{display: 'grid', gridTemplateColumns: '1fr 90px', alignItems: 'center', padding: '14px 26px', borderTop: i ? '1px solid #eef1f5' : 'none', background: on ? `${TEAL}12` : 'transparent'}}>
              <div>
                <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 800, color: i === 0 ? U.ink : '#7a8596'}}>{t}</div>
                <div style={{fontFamily: FONT, fontSize: 20, color: '#7a8596'}}>{s}</div>
              </div>
              <div style={{width: 70, height: 38, borderRadius: 19, background: on ? TEAL : '#cfd5de', position: 'relative'}}>
                <div style={{position: 'absolute', top: 4, left: on ? 36 : 4, width: 30, height: 30, borderRadius: 15, background: '#fff'}} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai424Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 24 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>WordPress tự cài, nối qua Jetpack</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'có')} c={BLU} size={34}>🏠 Website WordPress đặt ở nơi khác · bạn là quản trị viên</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'nối')} flex><The a={at(1, 'nối')} c={TIM} n="🔗" t="Nối Claude qua Jetpack" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'chỉ')} flex><The a={at(1, 'chỉ')} c={TEAL} n="📝" t="Claude chỉ đụng vào nội dung" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 nhà riêng */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="WordPress tự cài là nhà riêng của bạn" lon="Tự do hơn, nhưng tự lo sự cố" />
            <Hang x={160} y={220} gap={20}>
              <Hien a={at(2, 'nhà')} flex><The a={at(2, 'nhà')} c={TEAL} n="🏠" t="Tự do hơn" s="Cài gì, chỉnh gì là quyền của bạn" size={32} ss={25} style={{minHeight: 160}} /></Hien>
              <Hien a={at(2, 'nhưng')} flex><The a={at(2, 'nhưng')} c={RED} n="🧯" t="Không ai dọn giúp" s="Một plugin cài nhầm, một cài đặt bị đổi: cả website có thể ngừng chạy" size={32} ss={25} style={{minHeight: 160}} /></Hien>
            </Hang>
            <Vien at={at(2, 'claude')} x={960} y={470} c={TIM} size={32}>Chủ ý: Claude chỉ làm việc với nội dung</Vien>
          </Scene>

          {/* 3 sao lưu */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1 · luôn luôn" lon="Sao lưu trước" />
            <Hang x={160} y={200} gap={14}>
              {([['🛠️', 'Trang quản lý hosting', 'Hoặc plugin sao lưu uy tín', at(3, 'trong')], ['📦', 'Sao lưu đầy đủ', 'Cả file và cơ sở dữ liệu', at(3, 'tạo')], ['💾', 'Giữ một bản ngoài máy chủ', 'Tải về máy hoặc lưu nơi khác', at(3, 'tải')]] as const).map(([e, t, s2, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} s={s2} size={28} ss={23} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(3, 'cơ', 1)} tu="Cơ sở dữ liệu" nghia="Nơi WordPress cất bài viết, trang và cài đặt" x={160} y={420} w={1600} />
          </Scene>

          {/* 4 khôi phục, staging */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Trước khi thực sự cần" lon="Xem qua cách khôi phục" />
            <Hang x={160} y={200} gap={20}>
              <Hien a={at(4, 'vì')} flex><The a={at(4, 'vì')} c={CAM} n="½" t="Sao lưu mà chưa biết khôi phục" s="Mới được một nửa" size={30} ss={25} style={{minHeight: 150}} /></Hien>
              <Hien a={at(4, 'hosting')} flex><The a={at(4, 'hosting')} c={TEAL} n="🧪" t="Có bản sao thử nghiệm" s="Luyện trên đó trước" size={30} ss={25} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(4, 'staging')} tu="Staging (bản sao thử nghiệm)" nghia="Bản sao website để thử mà không ảnh hưởng bản thật" x={160} y={420} w={1600} />
          </Scene>

          {/* 5 Jetpack */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 2" lon="Nối qua Jetpack" />
            <TuMoi a={at(5, 'jetpack', 1)} tu="Jetpack" nghia="Plugin do Automattic phát triển" x={160} y={200} w={1600} />
            <Hang x={160} y={380} gap={20}>
              <Hien a={at(5, 'cho')} flex><The a={at(5, 'cho')} c={BLU} n="🔗" t="Dùng cùng connector WordPress.com" s="Như bài trước, với website của bạn" size={30} ss={25} style={{minHeight: 150}} /></Hien>
              <Hien a={at(5, 'theo')} flex><The a={at(5, 'theo')} c={TEAL} n="✓" t="Mọi website nối Jetpack" s="Kể cả gói Free · theo tài liệu chính thức" size={30} ss={25} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 6 cài Jetpack */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Điều kiện, rồi cài plugin" lon="Cài Jetpack" />
            <Cot x={160} y={190} w={720} gap={10}>
              <Hien a={at(6, 'mở')}><The a={at(6, 'mở')} c={TEAL} n="🌐" t="Website mở công khai" size={26} /></Hien>
              <Hien a={at(6, 'không')}><The a={at(6, 'không')} c={RED} n="🔒" t="Không đặt mật khẩu" size={26} /></Hien>
              <Hien a={at(6, 'không', 1)}><The a={at(6, 'không', 1)} c={RED} n="🚧" t="Không bật chế độ sắp ra mắt" size={26} /></Hien>
              <Hien a={at(6, 'có')}><The a={at(6, 'có')} c={BLU} n="👤" t="Có tài khoản WordPress.com" size={26} /></Hien>
            </Cot>
            <Cot x={940} y={190} w={820} gap={10}>
              <Hien a={at(6, 'đăng')}><The a={at(6, 'đăng')} c={ACC[0]} n="1" t="Đăng nhập bằng Administrator" size={26} /></Hien>
              <Hien a={at(6, 'vào')}><The a={at(6, 'vào')} c={ACC[1]} n="2" t="Plugins → Add New" size={26} /></Hien>
              <Hien a={at(6, 'tìm')}><The a={at(6, 'tìm')} c={ACC[2]} n="3" t="Tìm Jetpack, chọn đúng dòng" s="Jetpack – WP Security, Backup, Speed, & Growth" size={26} ss={21} /></Hien>
              <Hien a={at(6, 'bấm')}><The a={at(6, 'bấm')} c={ACC[3 % ACC.length]} n="4" t="Install Now → Activate" size={26} /></Hien>
            </Cot>
          </Scene>

          {/* 7 nối tài khoản */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2 · tiếp" lon="Nối tài khoản" />
            <Cot x={160} y={190} w={1600} gap={10}>
              {([['Supercharge my site → Connect my site', at(7, 'bấm')], ['Đăng nhập WordPress.com, đồng ý nối', at(7, 'đăng')], ['Về trang My Jetpack', at(7, 'bạn')], ['Dải “Missing user connection” → Connect your user account', at(7, 'thấy')], ['Thêm connector WordPress.com vào Claude, đúng tài khoản đó', at(7, 'cuối')]] as const).map(([t, a], i) => (
                <Hien key={t} a={a}><The a={a} c={ACC[i % ACC.length]} n={String(i + 1)} t={t} size={27} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 8 kết quả, tách tài khoản */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Kết quả đúng" lon="Connection hiện tài khoản của bạn" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 760, opacity: V(f, at(8, 'bấm'))}}>
              <div style={{...card, padding: '22px 28px'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: U.ink}}>
                  <div style={{width: 46, height: 46, borderRadius: 23, background: BLU, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24}}>👤</div>My Jetpack
                </div>
                <div style={{marginTop: 18, opacity: V(f, at(8, 'mục')), fontFamily: FONT}}>
                  <div style={{fontSize: 22, color: '#7a8596'}}>Connection</div>
                  <div style={{fontSize: 28, fontWeight: 800, color: TEAL}}>✓ Tài khoản WordPress.com của bạn</div>
                </div>
              </div>
            </div>
            <Ghi a={at(8, 'bấm')} y={410} />
            <Cot x={980} y={200} w={780} gap={12}>
              <Hien a={at(8, 'lưu')}><The a={at(8, 'lưu')} c={RED} n="⚠️" t="Một kết nối có thể chạm tới mọi website trong tài khoản đó" size={27} /></Hien>
              <Hien a={at(8, 'quản')}><The a={at(8, 'quản')} c={CAM} n="✂️" t="Quản lý nhiều website: cân nhắc tách tài khoản" size={27} /></Hien>
            </Cot>
          </Scene>

          {/* 9 chỉ quyền nội dung */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3 · quan trọng nhất · Jetpack → Jetpack AI → MCP and Connectors" lon="Read: chỉ Content Authoring" />
            <NhomQuyen a={at(9, 'vào')} tab="Read" bat={at(9, 'chỉ', 1)} y={200} w={1000} />
            <Ghi a={at(9, 'vào')} y={640} />
            <TuMoi a={at(9, 'content', 1)} tu="Content Authoring" nghia="Nhóm quyền về nội dung, không đụng tới phần máy móc của website" x={1220} y={200} w={540} />
          </Scene>

          {/* 10 Write giữ tắt */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bấm Write" lon="Ban đầu không bật gì" />
            <NhomQuyen a={at(10, 'bấm')} tab="Write" bat={null} y={200} w={1000} />
            <Ghi a={at(10, 'bấm')} y={640} />
            <Cot x={1220} y={200} w={540} gap={12}>
              <Hien a={at(10, 'khi')}><The a={at(10, 'khi')} c={BLU} n="✍️" t="Cần soạn nháp mới bật Content Authoring" size={25} /></Hien>
              <Hien a={at(10, 'các')}><The a={at(10, 'các')} c={RED} n="🔒" t="Plugin, cài đặt, giao diện: để tắt" size={25} /></Hien>
              <Hien a={at(10, 'chưa')}><The a={at(10, 'chưa')} c={CAM} n="❓" t="Chưa chắc thì cứ để tắt" size={25} /></Hien>
            </Cot>
          </Scene>

          {/* 11 Revisions */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4 · như bài trước" lon="Làm đúng quy trình bản nháp" />
            <Hang x={160} y={200} gap={12}>
              {([['1', 'Rà soát chỉ đọc', at(11, 'rà')], ['2', 'Soạn bản nháp', at(11, 'soạn')], ['3', 'Bạn tự duyệt và đăng', at(11, 'rồi')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(11, 'website')} x={960} y={390} c={TEAL} size={28}>Website tự cài có thêm Revisions: so sánh, quay về phiên bản trước</Vien>
            <TuMoi a={at(11, 'revisions', 1)} tu="Revisions" nghia="Các phiên bản cũ của một bài, WordPress tự lưu lại" x={160} y={480} w={1600} />
          </Scene>

          {/* 12 tìm bài lỗi thời */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Rất hữu ích cho website nhiều bài" lon="Tìm bài lỗi thời" />
            <Lenh a={at(12, 'nhờ')} y={200} size={25} lines={[
              <><span style={{color: Y}}>Chỉ đọc</span>, xem website [địa chỉ].</>,
              <span style={{opacity: V(f, at(12, 'nhắc'))}}>Tìm 10 bài có khả năng lỗi thời: nhắc tới năm cũ, giá cũ, chương trình đã hết.</span>,
              <span style={{opacity: V(f, at(12, 'trả'))}}>Trả lời dạng bảng: bài nào, câu nào có vấn đề, đề xuất gì.</span>,
              <span style={{opacity: V(f, at(12, 'không')), color: Y}}>Không sửa gì cả.</span>,
            ]} />
          </Scene>

          {/* 13 nhật ký, tắt */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Bước 5 · MCP and Connectors" lon="Xem nhật ký, tắt khi không dùng" />
            <Hang x={160} y={200} gap={14}>
              {([['🤖', 'Tác tử đã kết nối', 'Ai đang được nối vào website', at(13, 'xem')], ['📜', 'Nhật ký hoạt động', 'Xem sau mỗi đợt', at(13, 'nhật')], ['✋', 'Tắt Enable MCP access', 'Trong External AI agent access', at(13, 'không')]] as const).map(([e, t, s2, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} s={s2} size={28} ss={23} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 14 người có chuyên môn */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Bước 6" lon="Khi nào nhờ người có chuyên môn" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              <Hien a={at(14, 'khi')}><The a={at(14, 'khi')} c={RED} n="🛒" t="Bán hàng, thanh toán, tài khoản khách" size={26} /></Hien>
              <Hien a={at(14, 'khi', 1)}><The a={at(14, 'khi', 1)} c={RED} n="🦠" t="Nhiễm mã độc, bị chiếm quyền" size={26} /></Hien>
              <Hien a={at(14, 'khi', 2)}><The a={at(14, 'khi', 2)} c={CAM} n="🧩" t="Viết plugin, giao diện riêng, chỉnh cơ sở dữ liệu" size={26} /></Hien>
              <Hien a={at(14, 'khi', 3)}><The a={at(14, 'khi', 3)} c={CAM} n="⚙️" t="WordPress MCP Adapter" s="Cách nối dành cho người làm kỹ thuật" size={26} ss={22} /></Hien>
            </div>
            <Vien at={at(14, 'claude')} x={960} y={520} c={TEAL} size={28}>Claude vẫn giúp bạn hiểu vấn đề và chuẩn bị câu hỏi</Vien>
          </Scene>

          {/* 15 hiểu lầm */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(15, 'claude')}><The a={at(15, 'claude')} c={RED} n="✗" t="“Claude cài plugin giúp cho nhanh”" s={f >= at(15, 'sai') ? 'Plugin có thể làm hỏng website: tự chọn, tự cài, sao lưu trước' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(15, 'sao', 1)}><The a={at(15, 'sao', 1)} c={RED} n="✗" t="“Sao lưu của hosting là đủ”" s={f >= at(15, 'nhưng') ? 'Kiểm tần suất, cách khôi phục, giữ một bản ngoài máy chủ' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(15, 'bật')}><The a={at(15, 'bật')} c={RED} n="✗" t="“Bật Write toàn bộ cho Claude làm được nhiều hơn”" s={f >= at(15, 'sai', 1) ? 'Mỗi quyền thừa là một cách để xảy ra sự cố' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 16 mẹo */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['💾', 'Sao lưu', 'Có thử khôi phục', TEAL, at(16, 'sao')], ['📝', 'Chỉ quyền nội dung', 'Content Authoring', TIM, at(16, 'chỉ')], ['✂️', 'Tách tài khoản', 'Nếu quản lý nhiều website', CAM, at(16, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(16) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Sao lưu đầy đủ', 'Xem cách khôi phục', at(17, 'một')], ['Cài Jetpack', 'Nối tài khoản', at(17, 'hai')], ['Read: Content Authoring', 'Gửi yêu cầu tìm bài lỗi thời', at(17, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: phiên Cloud, giao việc rồi tắt máy</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. WordPress, WordPress.com, Automattic, Jetpack là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
