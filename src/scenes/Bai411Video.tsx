// Video Làm website trên Desktop 11 (09/12/2026): "Sửa giao diện bằng ảnh chụp và nhận xét trên từng dòng", theo KICH-BAN-BAI-411.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Màn hình Changes cần đăng nhập nên dựng bằng thẻ.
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
import voJ from '../vo411.json';
import tlJ from '../timeline411.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Chụp ảnh', 1, 4], ['Gửi ảnh', 5, 7], ['Ảnh mẫu', 8, 9], ['Nhận xét dòng', 10, 11], ['Chọn cách sửa', 12, 13], ['Tự làm', 14, 17]] as const;

const Y = '#f2c94c';
const Lenh: React.FC<{a: number; lines: React.ReactNode[]; y?: number; size?: number}> = ({a, lines, y = 210, size = 27}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 160, top: y, width: 1600, opacity: V(f, a)}}>
      <div style={{...card, padding: '22px 32px', background: '#0f2430', fontFamily: 'monospace', fontSize: size, lineHeight: 1.55, color: '#e6f1f5'}}>
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </div>
  );
};

const Key: React.FC<{k: string}> = ({k}) => (
  <span style={{display: 'inline-block', padding: '6px 16px', margin: '0 4px', borderRadius: 10, background: '#fff', border: '3px solid #c9d1dc', borderBottomWidth: 6, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: U.ink}}>{k}</span>
);

const PhimTat: React.FC<{a: number; may: string; keys: string[]; kq: string; c: string}> = ({a, may, keys, kq, c}) => (
  <Hien a={a}><div style={{...card, padding: '22px 28px', borderLeft: `8px solid ${c}`, display: 'flex', alignItems: 'center', gap: 24}}>
    <span style={{width: 180, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: c}}>{may}</span>
    <span style={{width: 560}}>{keys.map((k, i) => <React.Fragment key={k}>{i > 0 && <span style={{fontFamily: FONT, fontSize: 28, color: '#9aa3b2'}}>+</span>}<Key k={k} /></React.Fragment>)}</span>
    <span style={{flex: 1, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: '#5b6475'}}>{kq}</span>
  </div></Hien>
);

// Ảnh chụp minh họa: hàng thẻ sản phẩm so le, thẻ thứ hai khoanh đỏ
const AnhLoi: React.FC<{a: number; khoanh: number; x: number; y: number; w: number}> = ({a, khoanh, x, y, w}) => {
  const f = useCurrentFrame();
  const hs = [150, 210, 150];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: 22}}>
        <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#8b3a2b', marginBottom: 12}}>Sản phẩm</div>
        <div style={{display: 'flex', gap: 14, alignItems: 'flex-start'}}>
          {hs.map((h, i) => (
            <div key={i} style={{flex: 1, height: h, borderRadius: 10, background: '#f3e6d8', position: 'relative', outline: i === 1 && f >= khoanh ? `5px solid ${RED}` : 'none', outlineOffset: 8}}>
              <div style={{position: 'absolute', left: 12, right: 12, bottom: 12, height: 14, borderRadius: 4, background: '#e1c9b0'}} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Changes minh họa: dòng thay đổi có nút + và nhận xét
const Changes: React.FC<{a: number; cong: number; nx: number; nx2?: number}> = ({a, cong, nx, nx2}) => {
  const f = useCurrentFrame();
  const L = [
    {t: '<h1>Tiệm hoa Mộc Miên</h1>', k: ' '},
    {t: '<p>Giao hoa tận nơi</p>', k: '-'},
    {t: '<p>Giao hoa nhanh tại Đà Lạt</p>', k: '+'},
    {t: '<a class="nut">Nhắn Zalo</a>', k: ' '},
  ];
  return (
    <div style={{position: 'absolute', left: 160, top: 200, width: 1600, opacity: V(f, a)}}>
      <div style={{...card, padding: 0, overflow: 'hidden'}}>
        <div style={{padding: '12px 22px', background: '#eef1f5', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: '#5b6475'}}>Changes · index.html · hình minh họa dựng lại</div>
        {L.map((l, i) => (
          <React.Fragment key={i}>
            <div style={{display: 'flex', alignItems: 'center', padding: '8px 22px', background: l.k === '+' ? '#e9f8ef' : l.k === '-' ? '#fdecec' : '#fff', fontFamily: 'monospace', fontSize: 26, color: U.ink}}>
              <span style={{width: 40, color: i === 2 && f >= cong ? '#fff' : '#9aa3b2', background: i === 2 && f >= cong ? BLU : 'transparent', borderRadius: 6, textAlign: 'center', fontWeight: 800, marginRight: 14}}>{i === 2 && f >= cong ? '+' : l.k}</span>
              {l.t}
            </div>
            {i === 2 && f >= nx && (
              <div style={{margin: '6px 22px 10px 76px', padding: '12px 18px', borderRadius: 10, border: `3px solid ${BLU}`, background: '#f2f8ff', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: BLU}}>💬 Đổi thành: Giao hoa trong ngày tại Đà Lạt</div>
            )}
            {i === 3 && nx2 !== undefined && f >= nx2 && (
              <div style={{margin: '6px 22px 10px 76px', padding: '12px 18px', borderRadius: 10, border: `3px solid ${TIM}`, background: '#f6f2ff', fontFamily: FONT, fontSize: 26, fontWeight: 700, color: TIM}}>💬 Đổi chữ nút thành: Đặt hoa qua Zalo</div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai411Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 11 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Sửa giao diện bằng ảnh và nhận xét</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🧭 Đã có website bốn trang</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'chỉ')} flex><The a={at(1, 'chỉ')} c={RED} n="⭕" t="Chỉ đúng chỗ bằng ảnh chụp" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'góp')} flex><The a={at(1, 'góp')} c={BLU} n="💬" t="Góp ý ngay trên dòng chữ" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 25 phút</Vien>
          </Scene>

          {/* 2 ảnh thay lời */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Lỗi khó tả bằng lời" lon="Một ảnh khoanh đỏ thay cả đoạn văn" />
            <Hang x={160} y={200} gap={16}>
              {([['↔️', 'Khoảng cách lệch'], ['🧱', 'Ô đè lên nhau'], ['📏', 'Chữ sát mép']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(2, 'khoảng') + i * 14} flex><The a={at(2, 'khoảng') + i * 14} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 110}} /></Hien>
              ))}
            </Hang>
            <AnhLoi a={at(2, 'một', 1)} khoanh={at(2, 'khoanh')} x={560} y={360} w={800} />
            <TuMoi a={at(2, 'giao', 1)} tu="Giao diện" nghia="Phần bạn nhìn thấy trên trang: chữ, màu, nút, cách sắp xếp" x={160} y={740} w={1600} />
          </Scene>

          {/* 3 phím tắt */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1" lon="Chụp ảnh màn hình" />
            <Cot x={160} y={210} w={1600} gap={18}>
              <PhimTat a={at(3, 'windows')} may="Windows" keys={['Windows', 'Shift', 'S']} kq="Kéo chọn vùng → bấm thông báo → khoanh bằng bút" c={BLU} />
              <PhimTat a={at(3, 'macos')} may="macOS" keys={['Command', 'Shift', '4']} kq="Kéo chọn vùng → ảnh lưu ra màn hình nền" c={TIM} />
            </Cot>
          </Scene>

          {/* 4 chụp rộng */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Mẹo khi chụp" lon="Lấy cả phần xung quanh" />
            <Hang x={160} y={200} gap={20}>
              <Hien a={at(4, 'mẹo')} flex><The a={at(4, 'mẹo')} c={TEAL} n="✓" t="Chụp cả hàng thẻ quanh chỗ lỗi" s="Claude biết lỗi nằm đâu trên trang" size={32} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(4, 'ảnh')} flex><The a={at(4, 'ảnh')} c={RED} n="✗" t="Chụp sát chỉ một nút" s="Claude không biết nút đó ở đâu" size={32} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(4, 'bộ')} tu="Bộ nhớ tạm" nghia="Chỗ máy giữ thứ vừa chụp hay vừa sao chép, để bạn dán sang chỗ khác" x={160} y={440} w={1600} />
          </Scene>

          {/* 5 gửi ảnh */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 2" lon="Gửi ảnh kèm yêu cầu" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(5, 'trong')}><The a={at(5, 'trong')} c={BLU} n="+" t="Ô nhập: bấm dấu + và chọn ảnh" size={30} /></Hien>
              <Hien a={at(5, 'kéo')}><The a={at(5, 'kéo')} c={TIM} n="🖱️" t="Hoặc kéo thả ảnh vào ô nhập" size={30} /></Hien>
            </Cot>
            <Vien at={at(5, 'rồi')} x={960} y={460} c={TEAL} size={32}>Chỗ nào · đang thế nào · muốn thế nào</Vien>
          </Scene>

          {/* 6 prompt ảnh */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Ví dụ" lon="Sửa lỗi theo ảnh" />
            <AnhLoi a={st(6) + 4} khoanh={at(6, 'khoanh')} x={160} y={200} w={560} />
            <div style={{position: 'absolute', left: 760, top: 200, width: 1000, opacity: V(f, at(6, 'ví'))}}>
              <div style={{...card, padding: '20px 26px', background: '#0f2430', fontFamily: 'monospace', fontSize: 23, lineHeight: 1.55, color: '#e6f1f5'}}>
                <div>Trong ảnh là trang Sản phẩm. Vùng khoanh đỏ: thẻ thứ hai</div>
                <div>cao hơn hai thẻ bên cạnh nên hàng bị so le.</div>
                <div style={{color: f >= at(6, 'sửa') ? Y : '#e6f1f5'}}>Sửa để các thẻ cùng chiều cao, chữ mô tả dài thì xuống dòng.</div>
                <div style={{color: f >= at(6, 'sửa', 1) ? Y : '#e6f1f5'}}>Sửa trong @style.css, giữ nguyên phần còn lại.</div>
              </div>
            </div>
            <Vien at={at(6, 'kết')} x={960} y={560} c={TEAL} size={30}>✓ Lỗi hết · Changes chỉ có style.css đổi</Vien>
          </Scene>

          {/* 7 ảnh và chữ */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Luôn gửi cả hai" lon="Ảnh nói chỗ nào, chữ nói muốn gì" />
            {([['🖼️', 'Ảnh', 'Cho biết chỗ nào', BLU, at(7, 'ảnh')], ['✍️', 'Chữ', 'Cho biết muốn thế nào', TEAL, at(7, 'còn')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={300} from={st(7) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={80} />
            ))}
            <Vien at={at(7, 'chỉ')} x={960} y={570} c={RED} size={30}>Chỉ gửi ảnh: Claude phải đoán bạn thấy gì chưa ổn</Vien>
          </Scene>

          {/* 8 ảnh mẫu */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Bước 3" lon="Mượn phong cách bằng ảnh mẫu" />
            <Lenh a={at(8, 'chụp')} y={200} size={26} lines={[
              'Ảnh đính kèm là một website tôi thích.',
              <span style={{opacity: V(f, at(8, 'nhiều'))}}>Tôi thích: <span style={{color: Y}}>nhiều khoảng trắng, tiêu đề lớn, ảnh full chiều ngang.</span></span>,
              <span style={{opacity: V(f, at(8, 'áp'))}}>Áp dụng tinh thần đó cho trang chủ, giữ màu kem và đỏ gạch trong @MO-TA.md.</span>,
              <span style={{opacity: V(f, at(8, 'thêm')), color: '#ff9b8a'}}>Không chép nội dung, hình ảnh hay logo trong ảnh mẫu.</span>,
            ]} />
          </Scene>

          {/* 9 mượn không chép */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Câu cuối không phải để cho có" lon="Mượn cảm hứng, không sao chép" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(9, 'mượn')} flex><The a={at(9, 'mượn')} c={TEAL} n="✓" t="Mượn cảm hứng về bố cục" s="Chuyện bình thường" size={32} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(9, 'còn')} flex><The a={at(9, 'còn')} c={RED} n="✗" t="Sao chép chữ, ảnh, logo người khác" s="Xâm phạm quyền của họ" size={32} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(9, 'bố', 1)} tu="Bố cục" nghia="Cách sắp xếp các phần trên trang" x={160} y={450} w={1600} />
          </Scene>

          {/* 10 nhận xét dòng */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 4" lon="Nhận xét ngay trên dòng thay đổi" />
            <Changes a={at(10, 'bấm')} cong={at(10, 'rê')} nx={at(10, 'gõ')} />
            <Hang x={160} y={620} gap={14}>
              {([['1', 'Bấm Changes', at(10, 'bấm')], ['2', 'Rê chuột, bấm + đầu dòng', at(10, 'rê')], ['3', 'Gõ nhận xét', at(10, 'gõ')]] as const).map(([n, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 11 gửi cùng lúc */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Nhiều dòng, một lần gửi" lon="Ctrl + Enter gửi tất cả" />
            <Changes a={st(11)} cong={st(11)} nx={st(11)} nx2={at(11, 'có')} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center', opacity: V(f, at(11, 'rồi'))}}><Key k="Ctrl" /><span style={{fontFamily: FONT, fontSize: 28, color: '#9aa3b2'}}>+</span><Key k="Enter" /><span style={{fontFamily: FONT, fontSize: 26, color: '#5b6475', marginLeft: 20}}>macOS: Cmd + Enter</span></div>
            <TuMoi a={at(11, 'mã', 1)} tu="Mã" nghia="Phần chữ lệnh tạo nên trang, như HTML và CSS; không cần hiểu để nhận xét" x={160} y={740} w={1600} />
          </Scene>

          {/* 12–13 chọn công cụ */}
          <Scene from={st(12)} to={en(13)}>
            <Tieu a={st(12) + 4} nho="Chọn cách rẻ nhất mà vẫn đủ rõ" lon="Mỗi kiểu sửa một công cụ" />
            <Cot x={160} y={190} w={1600} gap={10}>
              {([['Sai một chữ', 'Tự sửa trong khung xem file', at(12, 'sai')], ['Vài câu chữ cần đổi', 'Nhận xét trên dòng trong Changes', at(12, 'vài')], ['Lệch, đè, xấu về hình thức', 'Ảnh chụp có khoanh vùng', at(12, 'lệch')], ['Đổi phong cách cả trang', 'Ảnh mẫu kèm lời mô tả', at(13, 'đổi')], ['Đổi cấu trúc, thêm trang', 'Chế độ Plan trước, rồi làm', at(13, 'đổi', 1)]] as const).map(([p, q, a], i) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 28px', borderLeft: `8px solid ${ACC[i % ACC.length]}`}}>
                  <span style={{width: 520, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: U.ink}}>{p}</span>
                  <span style={{fontFamily: FONT, fontSize: 30, color: '#9aa3b2'}}>→</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 30, fontWeight: 700, color: ACC[i % ACC.length]}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
            <Vien at={at(13, 'người')} x={960} y={720} c={TEAL} size={30}>Người thành thạo: cách rẻ nhất mà vẫn đủ rõ</Vien>
          </Scene>

          {/* 14–15 hiểu lầm */}
          <Scene from={st(14)} to={en(15)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(14, 'gửi')}><The a={at(14, 'gửi')} c={RED} n="✗" t="“Gửi nhiều ảnh thì Claude hiểu kỹ hơn”" s={f >= at(14, 'sai') ? 'Mỗi ảnh chiếm khá nhiều sức chứa của phiên: chỉ gửi ảnh cần thiết' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(14, 'cứ')}><The a={at(14, 'cứ')} c={RED} n="✗" t="“Cứ chụp nguyên màn hình cho đủ”" s={f >= at(14, 'sai', 1) ? 'Có thể lộ tab đang mở, tin nhắn, số tài khoản: chỉ chọn vùng cửa sổ website' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(15, 'phải')}><The a={at(15, 'phải')} c={RED} n="✗" t="“Phải hiểu mã mới dùng được Changes”" s={f >= at(15, 'sai') ? 'Bạn nhận xét về chữ và kết quả, không phải về mã' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 16 mẹo */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🖼️', 'Ảnh nói chỗ nào, chữ nói muốn gì', 'Luôn gửi cả hai', BLU, at(16, 'ảnh')], ['🎨', 'Mượn cảm giác, không mượn nội dung', 'Ghi rõ “không chép chữ, ảnh, logo”', TIM, at(16, 'mượn')], ['💡', 'Cách sửa rẻ nhất mà đủ rõ', 'Sai một chữ thì tự sửa', TEAL, at(16, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(16) + 4} a={a} c={c} e={e} t={t} s={s2} size={34} es={84} />
            ))}
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Chụp một lỗi', 'Khoanh đỏ, gửi kèm lời', at(17, 'một')], ['Mượn phong cách', 'Ghi rõ không chép', at(17, 'hai')], ['Nhận xét trên dòng', 'Sửa vài câu chữ trong Changes', at(17, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: khi Claude làm sai và phiên quá dài</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Windows, macOS là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
