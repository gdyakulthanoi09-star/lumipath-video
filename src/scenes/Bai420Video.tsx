// Video Làm website trên Desktop 20 (09/12/2026): "Chọn nơi đặt website: Netlify, Hostinger hay WordPress", theo KICH-BAN-BAI-420.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Không nêu giá cụ thể vì bài không nêu.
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
import voJ from '../vo420.json';
import tlJ from '../timeline420.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Đám mây', 1, 4], ['Bốn lựa chọn', 5, 7], ['Cách chọn', 8, 10], ['Mang đi', 11, 12], ['Tự làm', 13, 15]] as const;

// Bảng so sánh bốn lựa chọn (chữ bài)
const COT = [
  {ten: 'Netlify', c: TEAL, o: ['Website file, ít đổi', 'Claude Code và GitHub', 'Theo dõi credit', 'Có gói Free giới hạn']},
  {ten: 'Hostinger', c: BLU, o: ['Một nơi cho website, tên miền, email', 'Claude Code', 'Gia hạn gói', 'Trả phí theo gói']},
  {ten: 'WordPress.com', c: TIM, o: ['Viết bài, sửa trên giao diện', 'Trình soạn thảo hoặc Claude', 'Chọn gói phù hợp', 'Có gói miễn phí, thêm thì trả phí']},
  {ten: 'WordPress tự cài', c: CAM, o: ['Nhiều plugin, tùy biến sâu', 'Trang quản trị hoặc Claude', 'Cập nhật, sao lưu, bảo mật', 'Tiền hosting và plugin']},
];
const HANG = ['Hợp với', 'Sửa nội dung', 'Phải tự lo', 'Chi phí'];
const Bang4: React.FC<{a: number[]; y: number}> = ({a, y}) => {
  const f = useCurrentFrame();
  const o = (i: number) => 0.18 + 0.82 * V(f, a[i]);
  return (
    <div style={{position: 'absolute', left: 120, right: 120, top: y}}>
      <div style={{...card, padding: 0, overflow: 'hidden'}}>
        <div style={{display: 'grid', gridTemplateColumns: '200px repeat(4, 1fr)'}}>
          <div style={{background: '#eef2f7'}} />
          {COT.map((c, i) => <div key={c.ten} style={{padding: '12px 16px', background: `${c.c}1f`, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: c.c, opacity: o(i)}}>{c.ten}</div>)}
          {HANG.map((h, r) => (
            <React.Fragment key={h}>
              <div style={{padding: '12px 16px', borderTop: '2px solid #eef1f5', background: '#f7f9fc', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: '#5b6475'}}>{h}</div>
              {COT.map((c, i) => <div key={c.ten} style={{padding: '12px 16px', borderTop: '2px solid #eef1f5', fontFamily: FONT, fontSize: 22, fontWeight: 600, color: U.ink, lineHeight: 1.3, opacity: o(i)}}>{c.o[r]}</div>)}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{marginTop: 8, fontFamily: FONT, fontSize: 18, color: '#9aa3b2'}}>Giá và giới hạn thay đổi thường xuyên: xem trang giá hiện hành trước khi mua</div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai420Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 20 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Chọn nơi đặt website</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🤔 Đang phân vân nơi đặt website</Dau></div>
            <Hang y={390} gap={20}>
              {([['🌐', 'Netlify', TEAL], ['🏢', 'Hostinger', BLU], ['📝', 'WordPress', TIM]] as const).map(([e, t, c]) => (
                <Hien key={t} a={at(1, 'biết')} flex><The a={at(1, 'biết')} c={c} n={e} t={t} size={32} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'dựa')} x={960} y={590} c={CAM} size={32}>Chọn bằng 4 câu hỏi</Vien>
            <Vien at={at(1, 'trong')} x={960} y={680} c={BLU} size={30}>Khoảng 20 phút</Vien>
          </Scene>

          {/* 2 cho ai, làm gì */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="“Dịch vụ nào tốt nhất?” thiếu vế sau" lon="Tốt nhất cho ai, để làm gì" />
            <Hang x={160} y={220} gap={20}>
              <Hien a={at(2, 'website')} flex><The a={at(2, 'website')} c={TEAL} n="🌸" t="Website 4 trang, ít đổi" size={32} style={{minHeight: 140}} /></Hien>
              <Hien a={at(2, 'website') + 25} flex><The a={at(2, 'website') + 25} c={TIM} n="📰" t="Trang tin, ngày nào cũng có bài mới" size={32} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(2, 'website') + 25} x={960} y={420} c={CAM} size={30}>Hai nhu cầu khác nhau → hai lựa chọn khác nhau</Vien>
          </Scene>

          {/* 3 ba nghĩa */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Cùng một từ, ba thứ khác nhau" lon="Chữ “đám mây” có ba nghĩa" />
            <Cot x={160} y={190} w={1600} gap={12}>
              <Hien a={at(3, 'đưa')}><The a={at(3, 'đưa')} c={TEAL} n="☁️" t="“Đưa website lên cloud”" s="Dịch vụ lưu trữ trên máy chủ từ xa · Netlify, Hostinger" size={30} ss={25} /></Hien>
              <Hien a={at(3, 'máy', 1)}><The a={at(3, 'máy', 1)} c={RED} n="🖥️" t="“Máy chủ cloud, VPS”" s="Máy chủ riêng bạn tự quản lý · không khuyến khích người mới" size={30} ss={25} /></Hien>
              <Hien a={at(3, 'phiên')}><The a={at(3, 'phiên')} c={TIM} n="✳️" t="“Phiên Cloud của Claude Code”" s="Claude làm việc trên máy của Anthropic, không phải máy bạn" size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 4 VPS */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Rất mạnh, nhưng tự lo hết" lon="Vì sao người mới chưa cần VPS" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(4, 'vps')} flex><The a={at(4, 'vps')} c={RED} n="🛡️" t="Tự cập nhật bảo mật" size={32} style={{minHeight: 120}} /></Hien>
              <Hien a={at(4, 'vps') + 20} flex><The a={at(4, 'vps') + 20} c={CAM} n="🚨" t="Tự xử lý khi máy chủ gặp sự cố" size={32} style={{minHeight: 120}} /></Hien>
            </Hang>
            <Vien at={at(4, 'với')} x={960} y={400} c={TEAL} size={30}>Website nhỏ: không cần gánh phần đó</Vien>
            <TuMoi a={at(4, 'vps', 1)} tu="VPS" nghia="Máy chủ ảo riêng, bạn tự lo mọi thứ bên trong" x={160} y={480} w={1600} />
          </Scene>

          {/* 5 netlify, hostinger */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="So theo đúng nhu cầu" lon="Bốn lựa chọn phổ biến" />
            <Bang4 a={[at(5, 'netlify'), at(5, 'hostinger'), 1e9, 1e9]} y={190} />
          </Scene>

          {/* 6 wordpress */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="So theo đúng nhu cầu" lon="Bốn lựa chọn phổ biến" />
            <Bang4 a={[st(6), st(6), at(6, 'wordpress'), at(6, 'wordpress', 1)]} y={190} />
            <TuMoi a={at(6, 'plugin', 1)} tu="Plugin" nghia="Phần cài thêm để WordPress có thêm tính năng" x={160} y={640} w={1600} />
          </Scene>

          {/* 7 giá, vercel */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Trước khi mua" lon="Giá đổi thường xuyên · còn Vercel?" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(7, 'giá')}><The a={at(7, 'giá')} c={BLU} n="🏷️" t="Xem trang giá hiện hành của từng nhà cung cấp" size={30} /></Hien>
              <Hien a={at(7, 'còn')}><The a={at(7, 'còn')} c={CAM} n="▲" t="Vercel: rất tốt cho ứng dụng web" s="Website kinh doanh phải dùng gói trả phí (bài 15)" size={30} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 8 câu hỏi 1-2 */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bốn câu hỏi để chọn" lon="Ai cập nhật? Bạn đã có gì?" />
            <Cot x={160} y={190} w={1600} gap={12}>
              <Hien a={at(8, 'một')}><The a={at(8, 'một')} c={TEAL} n="1" t="Ai cập nhật nội dung, bao lâu một lần?" s={f >= at(8, 'vài') ? 'Đăng bài hằng tuần → WordPress · vài tháng đổi một lần → website file' : f >= at(8, 'nhân') ? 'Đăng bài hằng tuần → WordPress' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(8, 'hai')}><The a={at(8, 'hai')} c={BLU} n="2" t="Bạn đã có gì?" s={f >= at(8, 'đã', 1) ? 'Đã có hosting hay WordPress: dùng tiếp, đừng dựng lại vì xu hướng' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 9 câu hỏi 3-4 */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bốn câu hỏi để chọn" lon="Email? Ai xử lý lúc 9 giờ tối?" />
            <Cot x={160} y={190} w={1600} gap={12}>
              <Hien a={at(9, 'ba')}><The a={at(9, 'ba')} c={TIM} n="3" t="Có cần email theo tên miền không?" s={f >= at(9, 'muốn') ? 'Muốn lienhe@ten-tiem.vn: tính cả phần này khi so chi phí' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(9, 'bốn')}><The a={at(9, 'bốn')} c={CAM} n="4" t="Ai xử lý khi hỏng lúc 9 giờ tối?" s={f >= at(9, 'bạn') ? 'Càng ít thời gian, càng nên chọn nơi ít thứ phải tự lo' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 10 gợi ý mặc định */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Chưa biết chọn gì" lon="Gợi ý mặc định" />
            <Cot x={160} y={190} w={1600} gap={12}>
              <Hien a={at(10, 'website')}><The a={at(10, 'website')} c={TEAL} n="🌐" t="Dưới 10 trang, ít đổi → website file trên Netlify" size={30} /></Hien>
              <Hien a={at(10, 'cần')}><The a={at(10, 'cần')} c={TIM} n="📝" t="Đăng bài thường xuyên → WordPress.com" size={30} /></Hien>
              <Hien a={at(10, 'muốn')}><The a={at(10, 'muốn')} c={BLU} n="🏢" t="Gom về một nhà cung cấp, chấp nhận trả phí → Hostinger" size={30} /></Hien>
            </Cot>
          </Scene>

          {/* 11 tài sản mang đi */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Đổi nhà cung cấp không phải làm lại" lon="Tài sản đi theo bạn" />
            <div style={{position: 'absolute', left: 160, right: 160, top: 190, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              {([['🏷️', 'Tên miền', 'Đứng tên bạn · trỏ sang nơi mới', at(11, 'tên'), CAM], ['🐙', 'Mã website', 'Kho GitHub (website file)', at(11, 'mã'), TEAL], ['🖼️', 'Ảnh gốc, MO-TA.md', 'Máy bạn, GitHub', at(11, 'ảnh'), BLU], ['📝', 'Nội dung WordPress', 'Công cụ xuất dữ liệu', at(11, 'nội'), TIM]] as const).map(([e, t, s2, a, c]) => (
                <Hien key={t} a={a}><The a={a} c={c} n={e} t={t} s={s2} size={30} ss={25} style={{minHeight: 120}} /></Hien>
              ))}
            </div>
          </Scene>

          {/* 12 chuyển nhà */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Một tên miền, một nơi, một thời điểm" lon="Khi chuyển nhà cung cấp" />
            <Hang x={160} y={220} gap={14}>
              {([['1', 'Dựng xong ở nơi mới', at(12, 'khi')], ['2', 'Kiểm tra bằng địa chỉ tạm', at(12, 'khi') + 25], ['3', 'Rồi mới đổi DNS', at(12, 'khi') + 50]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={30} style={{minHeight: 120}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 13 hiểu lầm */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(13, 'dịch')}><The a={at(13, 'dịch')} c={RED} n="✗" t="“Dịch vụ đắt hơn thì website tốt hơn”" s={f >= at(13, 'sai') ? 'Chất lượng phụ thuộc nội dung và cách làm nhiều hơn' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(13, 'phải')}><The a={at(13, 'phải')} c={RED} n="✗" t="“Phải dùng WordPress mới là website thật”" s={f >= at(13, 'sai', 1) ? 'Website file cũng là website thật, thường nhanh, ít phải bảo trì' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(13, 'mua')}><The a={at(13, 'mua')} c={RED} n="✗" t="“Mua gói dài năm cho rẻ ngay từ đầu”" s={f >= at(13, 'sai', 2) ? 'Dùng thử ngắn hạn trước, so cả giá gia hạn' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 14 mẹo */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['👤', 'Chọn theo người cập nhật', 'Không theo công nghệ', TIM, at(14, 'chọn')], ['🏷️', 'So giá gia hạn', 'Không chỉ giá năm đầu', CAM, at(14, 'so')], ['🎒', 'Giữ tài sản mang đi được', 'Tên miền, mã, ảnh gốc', TEAL, at(14, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(14) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
          </Scene>

          {/* 15 đến lượt bạn */}
          <Scene from={st(15)} to={en(15)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Trả lời 4 câu hỏi', 'Cho website của bạn', at(15, 'một')], ['Chọn một nơi đặt', 'Theo gợi ý mặc định', at(15, 'hai')], ['Liệt kê tài sản', 'Tên miền, mã, ảnh gốc ở đâu', at(15, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(15, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: nối Claude Code với Hostinger</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(15, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Netlify, Hostinger, WordPress, Vercel, GitHub là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
