// Video bài 2 "Tạo tài khoản và tải ứng dụng Claude". Ảnh claude.ai chụp tay (dùng trong bài học); phần còn lại là hình vẽ.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {Headline, words} from '../components/Headline';
import {Pill} from '../components/UI';
import {C, FONT} from '../lib/tokens';
import {ramp} from '../lib/anim';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Screen, Step} from './Bai1Screens';
import {ACC, Arrow, Body, Box3, Brand, Fade, fr, Key, makeTimes, Minh, Row, Subtitles, Tile, Tl, typed, Vo} from './BaiKit';
import voJ from '../vo2.json';
import tlJ from '../timeline2.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const RED = '#e5484d';
const T: React.FC<{size?: number; b?: boolean; muted?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({size = 34, b, muted, children, style}) => <div style={{fontFamily: FONT, fontSize: size, fontWeight: b ? 700 : 500, color: muted ? C.muted : C.ink, lineHeight: 1.35, ...style}}>{children}</div>;
const Credit: React.FC = () => <div style={{position: 'absolute', left: 260, right: 260, top: 898, textAlign: 'right', fontFamily: FONT, fontSize: 18, fontWeight: 500, color: C.muted}}>Ảnh claude.ai chụp tháng 10/2026. Claude là thương hiệu của Anthropic.</div>;

export type VideoProps = {mcDebug?: boolean};
export const Bai2Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const mail2 = at(4, 'Mở', 1);
  const digits = Math.min(6, Math.max(0, Math.floor((f - at(6, 'mã')) / 6)));
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          <Scene from={st(1)} to={en(1)} noIn>
            <Body gap={46}>
              <Pill at={6} size={30}>Bài 2 · Kỹ năng dùng Claude: cơ bản</Pill>
              <Headline level="h0" size={88} maxWidth={1700} items={words('Tạo tài khoản và cài Claude', 14, 6).map((x, i) => ({...x, accent: i > 4}))} />
              <Row>
                <Tile at={at(1, 'hộp')} n="1" title="Hộp thư dùng lâu dài" color={ACC[0]} w={420} />
                <Tile at={at(1, 'điện')} n="2" title="Điện thoại nhận tin nhắn" color={ACC[1]} w={420} />
                <Tile at={at(1, 'đủ')} n="3" title="Bạn đủ 18 tuổi" color={ACC[2]} w={420} />
              </Row>
            </Body>
          </Scene>

          <Scene from={st(2)} to={en(2)}>
            <Body gap={50}>
              <Headline level="h1" size={64} maxWidth={1600} items={words('Hộp thư là chìa khóa của tài khoản', at(2, 'Claude'), 4).map((x, i) => ({...x, accent: i > 2 && i < 5}))} />
              <Row gap={22} align="center">
                <Fade at={at(2, 'Đăng')}><Box3 w={400}><T b size={38}>Bạn nhập email</T><T muted size={28} style={{marginTop: 8}}>Không có mật khẩu</T></Box3></Fade>
                <Arrow at={at(2, 'gửi')} />
                <Fade at={at(2, 'gửi')}><Box3 w={400} color={ACC[1]}><T b size={38}>Hộp thư của bạn</T><T muted size={28} style={{marginTop: 8}}>Có đường dẫn dùng một lần</T></Box3></Fade>
                <Arrow at={at(2, 'dùng') + 10} />
                <Fade at={at(2, 'chìa')}><Box3 w={400} color={ACC[0]}><T b size={38}>Vào tài khoản</T><T muted size={28} style={{marginTop: 8}}>Ai mở được hộp thư thì vào được</T></Box3></Fade>
              </Row>
              <Row gap={26}>
                <Pill at={at(2, 'cá')} size={34} style={{color: ACC[0]}}>Dùng email cá nhân</Pill>
                <Pill at={at(2, 'xác')} size={34} style={{color: ACC[1]}}>Bật xác minh 2 bước</Pill>
              </Row>
            </Body>
          </Scene>

          <Scene from={st(3)} to={en(3)}>
            <Body gap={54}>
              <Row gap={34} align="center">
                <Box3 w={1050} color={ACC[1]} style={{borderRadius: 999, padding: '28px 46px', fontSize: 58, fontWeight: 600, minHeight: 130, display: 'flex', alignItems: 'center'}}>
                  {typed(f, at(3, 'claude.ai'), 'claude.ai', 7)}<span style={{color: ACC[1], opacity: Math.floor(f / 15) % 2 ? 1 : 0}}>|</span>
                </Box3>
                <Fade at={at(3, 'nhấn') - 6}><Key at={at(3, 'Enter')} label="Enter ↵" /></Fade>
              </Row>
              <Fade at={at(3, 'Đừng')}>
                <Box3 w={1180} color={RED} style={{background: '#fff5f5', display: 'flex', alignItems: 'center', gap: 30}}>
                  <div style={{width: 74, height: 74, borderRadius: 37, background: RED, color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>✕</div>
                  <div><T b size={38}>Đừng bấm kết quả quảng cáo</T><T muted size={29} style={{marginTop: 6}}>Trang mở xong, nhìn lại thanh địa chỉ: phải đúng là claude.ai</T></div>
                </Box3>
              </Fade>
            </Body>
            <Step at={st(3) + 6} n="1" text="Mở đúng trang" />
            <Minh at={st(3) + 20} />
          </Scene>

          <Scene from={st(4)} to={at(4, 'Nếu') - 8}>
            <Screen url="claude.ai" iw={1440} ih={860} layers={[{src: 'bai2/01-trang-dang-ky', at: 0}]}
              cam={[[st(4), 1.8, 385, 470], [at(4, 'Chọn'), 1.85, 385, 520], [at(4, 'Nếu'), 1.88, 385, 530]]}
              cur={[[st(4), 650, 640], [at(4, 'tiếp'), 650, 640], [at(4, 'Google'), 420, 424], [at(4, 'Apple'), 420, 476], [at(4, 'email'), 420, 560]]}
              boxes={[
                {x: 183, y: 398, w: 404, h: 52, at: at(4, 'tiếp'), out: at(4, 'tiếp', 1), label: 'Google', side: 'right'},
                {x: 183, y: 449, w: 404, h: 52, at: at(4, 'tiếp', 1) + 2, out: at(4, 'hoặc'), label: 'Apple', side: 'right'},
                {x: 183, y: 529, w: 404, h: 108, at: at(4, 'hoặc') + 2, label: 'Email', side: 'right'},
              ]} />
            <Step at={st(4) + 6} n="2" text="Chọn một cách" />
            <Credit />
          </Scene>
          <Scene from={at(4, 'Nếu') - 8} to={en(4)}>
            <Body gap={44}>
              <Fade at={at(4, 'mở')}>
                <Box3 w={1180} color={ACC[1]}>
                  <T muted size={26}>Hộp thư của bạn</T>
                  <T b size={40} style={{marginTop: 6}}>Secure link to log in to Claude.ai</T>
                  <div style={{marginTop: 22, display: 'inline-block', padding: '16px 34px', borderRadius: 14, background: f >= at(4, 'bấm') + 4 ? ACC[0] : '#111', color: '#fff', fontFamily: FONT, fontWeight: 700, fontSize: 32, boxShadow: f >= at(4, 'bấm') ? '0 0 30px rgba(15,159,143,0.7)' : 'none'}}>Sign in with Claude.ai</div>
                  {f >= at(4, 'bấm') + 10 && <span style={{marginLeft: 26, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: ACC[0]}}>← bấm vào đây</span>}
                </Box3>
              </Fade>
              <Row gap={24} align="center">
                <Fade at={mail2}><Box3 w={480}><T muted size={26}>Mở thư trên điện thoại</T><T b size={40} style={{marginTop: 6}}>Hiện một mã</T></Box3></Fade>
                <Arrow at={at(4, 'Gõ')} w={150} />
                <Fade at={at(4, 'Gõ')}><Box3 w={480} color={ACC[0]}><T muted size={26}>Máy tính đang chờ</T><T b size={40} style={{marginTop: 6}}>Gõ mã vào đây</T></Box3></Fade>
              </Row>
            </Body>
            <Step at={at(4, 'Nếu')} n="2" text="Chọn một cách" />
            <Minh at={at(4, 'mở')} />
          </Scene>

          <Scene from={st(5)} to={en(5)}>
            <Body gap={50}>
              <Headline level="h1" size={62} items={words('Trả lời vài câu thiết lập', at(5, 'Trả'), 4)} />
              <Row>
                <Tile at={at(5, 'xác')} n="1" title="Xác nhận tuổi" note="Đủ 18 tuổi" color={ACC[0]} w={400} />
                <Tile at={at(5, 'đồng')} n="2" title="Đồng ý điều khoản" note="Nên đọc phần dữ liệu" color={ACC[1]} w={400} />
                <Tile at={at(5, 'nhập')} n="3" title="Nhập tên" note="Claude gọi bạn bằng tên này" color={ACC[2]} w={400} />
                <Tile at={at(5, 'gói')} n="4" title="Chọn gói Free" note="Chưa cần nâng cấp" color={ACC[3]} w={400} />
              </Row>
            </Body>
            <Step at={st(5) + 6} n="3" text="Thiết lập" />
          </Scene>

          <Scene from={st(6)} to={en(6)}>
            <Body gap={46}>
              <Row gap={26} align="center">
                <Fade at={at(6, 'Chọn')}><Box3 w={430} color={ACC[0]}><T muted size={26}>Quốc gia</T><T b size={44} style={{marginTop: 6}}>Vietnam (+84)</T></Box3></Fade>
                <Fade at={at(6, 'gõ')}><Box3 w={620} color={ACC[1]}><T muted size={26}>Số điện thoại</T>
                  <div style={{marginTop: 6, fontFamily: FONT, fontWeight: 700, fontSize: 44, lineHeight: 1.35, color: C.ink}}>
                    <span style={{color: RED, textDecoration: f >= at(6, 'bỏ') ? 'line-through' : 'none', opacity: 1 - 0.65 * ramp(f, at(6, 'bỏ') + 20, 14)}}>0</span>{typed(f, at(6, 'gõ'), '912 345 678', 16)}
                  </div></Box3></Fade>
              </Row>
              <Fade at={at(6, 'bỏ')}><Pill at={at(6, 'bỏ')} size={34} style={{color: RED}}>Bỏ số 0 ở đầu, vì +84 đã thay cho nó</Pill></Fade>
              <Fade at={at(6, 'Nhập')}>
                <Row gap={18} align="center">
                  {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{width: 92, height: 110, borderRadius: 18, background: '#fff', border: '3px solid ' + (k < digits ? ACC[0] : '#c8d2df'), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 54, color: C.ink}}>{k < digits ? '•' : ''}</div>)}
                  <T size={32} muted style={{marginLeft: 20}}>Mã 6 chữ số trong tin nhắn</T>
                </Row>
              </Fade>
              <Pill at={at(6, 'xong')} size={40} style={{color: ACC[0]}}>✓ Xong tài khoản</Pill>
            </Body>
            <Step at={st(6) + 6} n="4" text="Xác minh số điện thoại" />
            <Minh at={st(6) + 20} />
          </Scene>

          <Scene from={st(7)} to={at(7, 'ghi') - 6}>
            <Screen url="claude.ai" iw={1440} ih={900} layers={[{src: 'bai2/giao-dien', at: 0}]}
              cam={[[st(7), 1, 720, 400], [at(7, 'Bấm'), 1, 720, 400], [at(7, 'nhập') + 6, 1.35, 860, 440]]}
              cur={[[st(7), 1150, 700], [at(7, 'Bấm'), 1150, 700], [at(7, 'nhập'), 760, 450]]} clicks={[at(7, 'nhập') + 4]}
              boxes={[{x: 527, y: 408, w: 674, h: 120, at: at(7, 'Bấm') + 4, label: 'Ô nhập', side: 'bottom'}]} />
            <Step at={st(7) + 6} n="5" text="Gửi tin nhắn đầu tiên" />
            <Credit />
          </Scene>
          <Scene from={at(7, 'ghi') - 6} to={en(7)}>
            <Body gap={34}>
              <Fade at={at(7, 'ghi') - 4}>
                <Box3 w={1240} color={ACC[1]}>
                  <T muted size={26}>Bạn gõ</T>
                  <T size={36} style={{marginTop: 8}}>“Chào Claude. Tôi làm <b style={{color: ACC[1]}}>nhân viên kinh doanh</b>. Hãy gợi ý 3 việc văn phòng hằng ngày của tôi mà bạn có thể giúp làm nhanh hơn, mỗi việc kèm một ví dụ cụ thể.”</T>
                </Box3>
              </Fade>
              <Fade at={at(7, 'nhấn') - 4}><Key at={at(7, 'Enter')} label="Enter ↵ để gửi" /></Fade>
              <Fade at={at(7, 'nói')}>
                <Box3 w={1240} color={ACC[0]}>
                  <T muted size={26}>Gợi ý chưa hợp thì nói tiếp</T>
                  <T size={36} style={{marginTop: 8}}>“Việc thứ 2 tôi không làm. Thay bằng việc này: mỗi sáng thứ Hai tổng hợp doanh số của 4 người thành một email.”</T>
                </Box3>
              </Fade>
              <Pill at={at(7, 'Claude', 1)} size={32} style={{color: ACC[0]}}>Claude nhớ những gì đã nói trong cùng cuộc trò chuyện</Pill>
            </Body>
            <Step at={at(7, 'ghi')} n="5" text="Gửi tin nhắn đầu tiên" />
          </Scene>

          <Scene from={st(8)} to={at(8, 'Trước') - 8}>
            <Screen url="claude.com/download" iw={1440} ih={1185} layers={[{src: 'bai2/04-trang-tai-ung-dung', at: 0}]}
              cam={[[st(8), 1, 720, 380], [at(8, 'vào'), 1, 720, 380], [at(8, 'bấm'), 1.45, 640, 360], [at(8, 'tải', 1) + 8, 1.45, 640, 360], [at(8, 'mã'), 1.45, 1050, 880]]}
              cur={[[st(8), 900, 560], [at(8, 'bấm') - 6, 900, 560], [at(8, 'nút'), 520, 400]]} clicks={[at(8, 'tải', 1)]}
              boxes={[
                {x: 393, y: 374, w: 258, h: 52, at: at(8, 'bấm'), out: at(8, 'Trên', 1) - 2, label: 'Nút tải', side: 'bottom'},
                {x: 991, y: 818, w: 336, h: 253, at: at(8, 'quét'), label: 'Quét bằng điện thoại', side: 'left'},
              ]} />
            <Step at={st(8) + 6} n="6" text="Cài ứng dụng" />
            <Credit />
          </Scene>
          <Scene from={at(8, 'Trước') - 8} to={en(8)}>
            <Screen url="Sơ đồ Lumipath: kiểm 3 điểm trước khi cài" iw={1400} ih={639} layers={[{src: 'bai2/05-cai-tren-dien-thoai', at: 0}]}
              cam={[[at(8, 'Trước') - 8, 1, 700, 394], [at(8, 'nhìn'), 1, 700, 394], [at(8, 'PBC'), 1.18, 560, 330], [at(8, 'Khác'), 1.18, 560, 330], [at(8, 'đừng') + 6, 1.1, 900, 330]]}
              boxes={[
                {x: 72, y: 306, w: 364, h: 79, at: at(8, 'tên'), out: at(8, 'Khác') - 2},
                {x: 490, y: 306, w: 376, h: 79, at: at(8, 'tên'), out: at(8, 'Khác') - 2},
                {x: 905, y: 148, w: 449, h: 404, at: at(8, 'Khác') + 2, label: 'Khác tên thì đừng cài', side: 'left'},
              ]} />
            <Step at={at(8, 'Trước')} n="6" text="Cài ứng dụng" />
          </Scene>

          <Scene from={st(9)} to={en(9)}>
            <Body gap={50}>
              <Headline level="h1" size={60} maxWidth={1500} items={words('Cùng một email, cùng một danh sách', at(9, 'Đăng'), 4)} />
              <Row>
                {['Trình duyệt', 'Ứng dụng máy tính', 'Điện thoại'].map((d, k) => (
                  <Fade key={d} at={at(9, 'mọi') + k * 6}><Box3 w={460} color={ACC[k]}><T b size={36}>{d}</T>
                    {['Ba việc làm nhanh hơn', 'Email doanh số tuần'].map((x, j) => <Fade key={x} at={at(9, 'danh') + j * 6}><T size={28} muted style={{marginTop: 14, padding: '10px 16px', borderRadius: 12, background: '#eef3f8'}}>{x}</T></Fade>)}
                  </Box3></Fade>
                ))}
              </Row>
              <Pill at={at(9, 'Không')} size={34} style={{color: RED}}>Danh sách trống: bạn đang ở tài khoản khác</Pill>
            </Body>
            <Minh at={st(9) + 20} text="Hình minh họa do Lumipath vẽ." />
          </Scene>

          <Scene from={st(10)} to={en(10)}>
            <Body gap={40}>
              <Headline level="h1" size={62} items={words('Tóm tắt bốn ý', at(10, 'Tóm'), 4)} />
              <Row>
                <Tile at={at(10, 'Một')} n="1" title="Hộp thư là chìa khóa" note="Email cá nhân, xác minh 2 bước" color={ACC[0]} w={415} />
                <Tile at={at(10, 'Hai')} n="2" title="Gõ thẳng claude.ai" note="Không bấm quảng cáo" color={ACC[1]} w={415} />
                <Tile at={at(10, 'Ba')} n="3" title="Số điện thoại của chính bạn" note="Xác minh một lần, không đổi được" color={ACC[2]} w={415} />
                <Tile at={at(10, 'Bốn', 1)} n="4" title="Ứng dụng của Anthropic PBC" note="Khác tên thì đừng cài" color={ACC[3]} w={415} />
              </Row>
            </Body>
          </Scene>

          <Scene from={st(11)} to={TOTAL + 30} noOut>
            <Body gap={44}>
              <Headline level="h1" size={72} items={words('Đến lượt bạn', at(11, 'Bây'), 5)} />
              <Row>
                <Tile at={at(11, 'Đăng')} n="1" title="Đăng xuất" note="Bấm tên ở góc dưới bên trái → Log out" color={ACC[0]} w={480} />
                <Tile at={at(11, 'đăng', 1)} n="2" title="Đăng nhập lại" note="Bằng đúng email đã đăng ký" color={ACC[1]} w={480} />
                <Tile at={at(11, 'mở')} n="3" title="Mở lại cuộc trò chuyện đầu tiên" note="Ở thanh bên trái" color={ACC[2]} w={480} />
              </Row>
              <Pill at={at(11, 'sang')} size={36} style={{color: ACC[0]}}>Làm được cả ba → sang bài 3</Pill>
              <T muted size={23} style={{opacity: ramp(f, at(11, 'Hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude là thương hiệu của Anthropic.</T>
            </Body>
          </Scene>
          {!mcDebug && <Brand />}
          <Subtitles vo={vo} tl={tl} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
