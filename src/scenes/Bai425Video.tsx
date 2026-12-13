// Video Làm website trên Desktop 25 (09/12/2026): "Phiên Cloud: giao việc rồi tắt máy, xem kết quả sau", theo KICH-BAN-BAI-425.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc.
// Ảnh 01 là ảnh chụp tay claude.ai/code (13/11/2026) có sẵn trong bài; GitHub và Netlify cần đăng nhập nên dựng bằng thẻ.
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
import voJ from '../vo425.json';
import tlJ from '../timeline425.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const A1 = 'bai425/01-chon-moi-truong-cloud.webp';
const CHAP = [['Cloud là gì', 1, 4], ['Tạo phiên', 5, 7], ['Giao việc', 8, 9], ['Gộp', 10, 12], ['Tự làm', 13, 16]] as const;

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

// Bảng Local và Cloud
const BangLC: React.FC<{a: number[]; y: number}> = ({a, y}) => {
  const f = useCurrentFrame();
  const rows = [['Chạy ở đâu', 'Máy của bạn', 'Máy của Anthropic'], ['Làm việc trên', 'Thư mục trong máy', 'Kho GitHub'], ['Tắt máy thì sao', 'Dừng', 'Vẫn chạy tiếp'], ['Plugin trong ứng dụng (Hostinger)', 'Có', 'Không'], ['Tính lượt dùng của gói', 'Có', 'Có']] as const;
  const show = [0, 1, 2, 3, 4].map((i) => (i < 3 ? (i === 0 ? a[0] : a[0] + i * 12) : a[i - 2]));
  return (
    <div style={{position: 'absolute', left: 160, right: 160, top: y}}>
      <div style={{...card, padding: 0, overflow: 'hidden'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', background: '#f6f8fb', fontFamily: FONT, fontSize: 28, fontWeight: 800, padding: '14px 26px'}}>
          <div />
          <div style={{color: BLU}}>💻 Local</div>
          <div style={{color: TIM}}>☁️ Cloud</div>
        </div>
        {rows.map(([k, l, c], i) => (
          <div key={k} style={{display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', padding: '12px 26px', borderTop: '1px solid #eef1f5', fontFamily: FONT, fontSize: 26, opacity: V(f, show[i])}}>
            <div style={{color: '#5b6475'}}>{k}</div>
            <div style={{color: U.ink, fontWeight: 700}}>{l}</div>
            <div style={{color: i === 3 ? RED : U.ink, fontWeight: 700}}>{c}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai425Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 25 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Phiên Cloud: giao việc rồi tắt máy</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🐙 Đã có kho GitHub của website, nối với Netlify</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'giao')} flex><The a={at(1, 'giao')} c={TIM} n="☁️" t="Giao việc dài cho máy của Anthropic" size={30} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'tắt')} flex><The a={at(1, 'tắt')} c={TEAL} n="💤" t="Tắt máy, quay lại xem kết quả" size={30} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 25 phút</Vien>
          </Scene>

          {/* 2 phiên Cloud */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Đến giờ: gập máy là dừng" lon="Phiên Cloud chạy tiếp khi bạn đi" />
            <Hang x={160} y={220} gap={20}>
              <Hien a={at(2, 'gập')} flex><The a={at(2, 'gập')} c={CAM} n="💻" t="Trên máy bạn" s="Gập máy là Claude dừng" size={30} ss={25} style={{minHeight: 150}} /></Hien>
              <Hien a={at(2, 'phiên')} flex><The a={at(2, 'phiên')} c={TIM} n="☁️" t="Trên máy của Anthropic" s="Đọc mã từ kho GitHub · chạy tiếp dù đã đóng ứng dụng" size={30} ss={25} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(2, 'phiên', 1)} tu="Phiên Cloud" nghia="Phiên Claude Code chạy trên máy của Anthropic thay vì máy bạn" x={160} y={430} w={1600} />
          </Scene>

          {/* 3 Local và Cloud */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="So sánh" lon="Local hay Cloud" />
            <BangLC a={[at(3, 'local', 1), at(3, 'plugin'), at(3, 'cả')]} y={190} />
          </Scene>

          {/* 4 nên và không nên */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Việc nào nên giao cho Cloud" lon="Nên và không nên" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20}}>
              <Hien a={at(4, 'nên')}><The a={at(4, 'nên')} c={TEAL} n="✓" t="Nên" s="Rà liên kết và ảnh · thêm alt cho mọi ảnh · viết lại tiêu đề, mô tả · một thay đổi lặp lại trên nhiều trang" size={32} ss={24} style={{minHeight: 230}} /></Hien>
              <Hien a={at(4, 'không')}><The a={at(4, 'không')} c={RED} n="✗" t="Không nên" s="Việc phải nhìn, chỉnh từng chút · cần plugin hay file chỉ có trên máy · có mật khẩu · yêu cầu còn mơ hồ" size={32} ss={24} style={{minHeight: 230}} /></Hien>
            </div>
            <TuMoi a={at(4, 'alt', 1)} tu="Alt" nghia="Dòng chữ mô tả ảnh, dành cho người không xem được ảnh" x={160} y={480} w={1600} />
          </Scene>

          {/* 5 nối GitHub */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Điểm mấu chốt" lon="Yêu cầu phải rõ từ đầu" />
            <Vien at={at(5, 'điểm')} x={960} y={240} c={CAM} size={30}>Bạn không ở đó để chỉnh giữa chừng</Vien>
            <Hang x={160} y={330} gap={20}>
              <Hien a={at(5, 'lần')} flex><The a={at(5, 'lần')} c={BLU} n="1" t="Bước 1 · lần đầu: nối với GitHub" s="Làm theo hướng dẫn của ứng dụng" size={30} ss={25} style={{minHeight: 150}} /></Hien>
              <Hien a={at(5, 'nếu')} flex><The a={at(5, 'nếu')} c={TEAL} n="🔑" t="Chỉ cấp quyền cho kho cần dùng" s="Nếu được chọn" size={30} ss={25} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 6 ô môi trường */}
          <Scene from={st(6)} to={en(6)}>
            <Anh src={A1} a={st(6) + 4} x={120} y={160} w={1080} h={615} iw={1080}>
              <Hl a={at(6, 'bấm')} b={at(6, 'chọn')} x={366} w={65} y={589} h={24} c={RED} />
              <Hl a={at(6, 'chọn')} b={at(6, 'bấm', 1)} x={375} w={228} y={481} h={74} c={RED} />
              <Hl a={at(6, 'bấm', 1)} x={434} w={64} y={589} h={24} c={RED} />
            </Anh>
            <Cot x={1240} y={170} w={560} gap={12}>
              <Hien a={at(6, 'bấm')}><The a={at(6, 'bấm')} c={ACC[0]} n="1" t="Ô môi trường" size={26} /></Hien>
              <Hien a={at(6, 'chọn')}><The a={at(6, 'chọn')} c={ACC[1]} n="2" t="Nhóm Cloud" s={f >= at(6, 'default') ? 'Auto: tự chọn theo kho · Default: môi trường chuẩn' : 'Auto: tự chọn theo kho'} size={26} ss={21} /></Hien>
              <Hien a={at(6, 'bấm', 1)}><The a={at(6, 'bấm', 1)} c={ACC[2]} n="3" t="Repo: chọn kho tiệm hoa" size={26} /></Hien>
              <Hien a={at(6, 'phiên')}><The a={at(6, 'phiên')} c={TIM} n="📦" t="Làm việc với kho, không phải thư mục" size={26} /></Hien>
            </Cot>
            <div style={{position: 'absolute', left: 120, top: 785, fontFamily: FONT, fontSize: 18, color: '#9aa3b2', opacity: V(f, st(6))}}>Ảnh chụp claude.ai/code ngày 13/11/2026; ứng dụng Desktop có thêm nhóm Local để chọn thư mục</div>
          </Scene>

          {/* 7 đã push chưa */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Trước khi giao việc" lon="Kiểm tra đã push chưa" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(7, 'kiểm')} flex><The a={at(7, 'kiểm')} c={TEAL} n="📄" t="MO-TA.md" s="Đã có trên GitHub" size={32} ss={25} style={{minHeight: 140}} /></Hien>
              <Hien a={at(7, 'kiểm') + 15} flex><The a={at(7, 'kiểm') + 15} c={TEAL} n="📄" t="CLAUDE.md" s="Đã có trên GitHub" size={32} ss={25} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(7, 'vì')} x={960} y={420} c={CAM} size={28}>Máy của Anthropic chỉ thấy những gì bạn đã push</Vien>
            <TuMoi a={at(7, 'push', 1)} tu="Push" nghia="Đẩy các commit từ máy bạn lên GitHub" x={160} y={500} w={1600} />
          </Scene>

          {/* 8 prompt 1 */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 2" lon="Giao việc rõ ràng" />
            <Lenh a={at(8, 'rà')} y={200} size={25} lines={[
              'Trong thư mục public của kho này:',
              '1. Rà mọi ảnh, thêm alt mô tả đúng nội dung nếu còn thiếu.',
              <span style={{opacity: V(f, at(8, 'rà', 1))}}>2. Rà mọi liên kết nội bộ, sửa chỗ trỏ tới file không tồn tại.</span>,
              <span style={{opacity: V(f, at(8, 'không', 1)), color: Y}}>3. Không đổi nội dung chữ, màu sắc, bố cục.</span>,
              <span style={{opacity: V(f, at(8, 'không', 2)), color: Y}}>4. Không sửa file ngoài public.</span>,
            ]} />
          </Scene>

          {/* 9 prompt 2, tắt máy */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 2 · tiếp" lon="Nhánh mới, rồi tắt máy" />
            <Lenh a={st(9)} y={190} size={25} lines={[
              <span style={{color: Y}}>Làm trên một nhánh mới.</span>,
              <span style={{opacity: V(f, at(9, 'xong'))}}>Xong thì tạo pull request và tóm tắt đã sửa file nào,</span>,
              <span style={{opacity: V(f, at(9, 'xong'))}}>còn điều gì cần tôi tự quyết định.</span>,
            ]} />
            <Vien at={at(9, 'kết')} x={960} y={420} c={TEAL} size={28}>✓ Thanh bên trái: phiên mới đang chạy, có biểu tượng Cloud</Vien>
            <Hang x={160} y={500} gap={14}>
              {([['📱', 'Thanh bên của ứng dụng'], ['🌐', 'claude.ai/code'], ['📲', 'Ứng dụng điện thoại']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(9, 'theo') + i * 10} flex><The a={at(9, 'theo') + i * 10} c={ACC[i]} n={e} t={t} size={26} style={{minHeight: 90}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 10 gộp 1 */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3 · website thật chưa bị ảnh hưởng" lon="Xem và gộp kết quả" />
            <Cot x={160} y={200} w={1600} gap={10}>
              {([['1', 'Create PR nếu Claude chưa tạo', at(10, 'bấm')], ['2', 'Mở pull request trên GitHub', at(10, 'mở')], ['3', 'Bấm liên kết Deploy Preview của Netlify', at(10, 'bấm', 1)], ['4', 'Kiểm tra trên điện thoại và máy tính', at(10, 'kiểm')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i]} n={n} t={t} size={27} /></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 11 gộp 2 */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 3 · tiếp" lon="Gộp, rồi kéo về máy" />
            <Cot x={160} y={200} w={1600} gap={10}>
              {([['5', 'Sửa thêm: gửi yêu cầu trong chính phiên đó', at(11, 'muốn')], ['6', 'Ổn rồi: Merge pull request', at(11, 'ổn')], ['7', 'GitHub Desktop: về main, bấm Pull origin', at(11, 'cuối')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i]} n={n} t={t} size={27} /></Hien>
              ))}
            </Cot>
            <Vien at={at(11, 'bước')} x={960} y={560} c={RED} size={27}>Xen kẽ Local và Cloud mà quên bước này: hai nơi làm trên hai bản khác nhau</Vien>
            <TuMoi a={at(11, 'pull', 2)} tu="Pull" nghia="Kéo bản mới từ GitHub về máy" x={160} y={640} w={1600} />
          </Scene>

          {/* 12 nguyên tắc */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Nguyên tắc" lon="Cloud chỉ đi qua pull request" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(12, 'không')} flex><The a={at(12, 'không')} c={RED} n="✗" t="Không gộp thẳng" s="Không để phiên Cloud đẩy vào main" size={30} ss={25} style={{minHeight: 150}} /></Hien>
              <Hien a={at(12, 'pull', 1)} flex><The a={at(12, 'pull', 1)} c={TEAL} n="🛡️" t="Pull request + Deploy Preview" s="Chốt kiểm soát khi bạn không có mặt" size={30} ss={25} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 13 giới hạn */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Cần biết" lon="Giới hạn của phiên Cloud" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              <Hien a={at(13, 'plugin')}><The a={at(13, 'plugin')} c={CAM} n="🔌" t="Không có plugin trong ứng dụng" s="Đưa lên Hostinger vẫn làm ở Local" size={27} ss={22} /></Hien>
              <Hien a={at(13, 'file')}><The a={at(13, 'file')} c={CAM} n="🗂️" t="Không thấy file chỉ có trên máy" s="Như thư mục ảnh gốc" size={27} ss={22} /></Hien>
              <Hien a={at(13, 'không', 2)}><The a={at(13, 'không', 2)} c={RED} n="🔒" t="Không đưa mật khẩu, khóa bí mật" s="Vào yêu cầu" size={27} ss={22} /></Hien>
              <Hien a={at(13, 'nhiều')}><The a={at(13, 'nhiều')} c={BLU} n="1️⃣" t="Một phiên mỗi lúc" s="Nhiều phiên cùng sửa một file dễ xung đột" size={27} ss={22} /></Hien>
            </div>
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(14, 'cloud')}><The a={at(14, 'cloud')} c={RED} n="✗" t="“Cloud thì không tốn lượt dùng”" s={f >= at(14, 'sai') ? 'Phiên Cloud vẫn tính vào giới hạn của gói' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(14, 'giao')}><The a={at(14, 'giao')} c={RED} n="✗" t="“Giao việc xong là xong”" s={f >= at(14, 'sai', 1) ? 'Vẫn phải xem Deploy Preview trước khi gộp' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(14, 'thay')}><The a={at(14, 'thay')} c={RED} n="✗" t="“Cloud thay thế được Local”" s={f >= at(14, 'sai', 2) ? 'Hai cách bổ sung cho nhau; chỉnh giao diện hợp với Local hơn' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 15 mẹo */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🎯', 'Việc đã rõ yêu cầu', 'Mới giao cho Cloud', TIM, at(15, 'cloud')], ['🛡️', 'Chỉ qua pull request', 'Xem Deploy Preview trước khi gộp', CAM, at(15, 'cloud', 1)], ['⬇️', 'Pull về máy', 'Ngay sau khi gộp', TEAL, at(15, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(15) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Push đủ file', 'Tạo phiên Cloud trên kho tiệm hoa', at(16, 'một')], ['Giao việc rà ảnh, liên kết', 'Rồi đóng ứng dụng', at(16, 'hai')], ['Deploy Preview, gộp', 'Pull origin về máy', at(16, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(16, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: dự án thực tế, website của chính bạn</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(16, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. GitHub, Netlify, Hostinger là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
