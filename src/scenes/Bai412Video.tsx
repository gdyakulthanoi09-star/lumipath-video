// Video Làm website trên Desktop 12 (09/12/2026): "Khi Claude làm sai, phiên quá dài và cách tiết kiệm lượt dùng", theo KICH-BAN-BAI-412.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Bài không có ảnh; dựng bằng thẻ.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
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
import voJ from '../vo412.json';
import tlJ from '../timeline412.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Báo lỗi', 1, 5], ['Thoát vòng lặp', 6, 9], ['Giữ phiên gọn', 10, 12], ['Tiết kiệm', 13, 16], ['Tự làm', 17, 20]] as const;

const Y = '#f2c94c';

const Phan: React.FC<{a: number; ten: string; vd: string; c: string}> = ({a, ten, vd, c}) => (
  <Hien a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 28px', borderLeft: `8px solid ${c}`}}>
    <span style={{width: 340, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: c}}>{ten}</span>
    <span style={{flex: 1, fontFamily: FONT, fontSize: 29, fontWeight: 600, color: U.ink}}>{vd}</span>
  </div></Hien>
);

// Thẻ Context minh họa: thanh phần trăm
const Context: React.FC<{a: number; giam?: number; x: number; y: number; w: number}> = ({a, giam, x, y, w}) => {
  const f = useCurrentFrame();
  const p = giam === undefined ? interpolate(f, [a, a + 40], [20, 78], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : interpolate(f, [giam, giam + 30], [78, 24], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const c = p > 60 ? RED : p > 40 ? CAM : TEAL;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: '20px 26px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: U.ink}}><span>Context</span><span style={{color: c}}>{Math.round(p)}%</span></div>
        <div style={{marginTop: 12, height: 22, borderRadius: 11, background: '#e7ebf0', overflow: 'hidden'}}><div style={{width: `${p}%`, height: '100%', background: c}} /></div>
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai412Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 12 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Khi Claude làm sai và phiên quá dài</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>⭕ Đã biết sửa giao diện bằng ảnh chụp</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'báo')} flex><The a={at(1, 'báo')} c={RED} n="🐞" t="Báo lỗi để Claude sửa được" size={30} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'thoát')} flex><The a={at(1, 'thoát')} c={TIM} n="🔁" t="Thoát vòng sửa mãi không xong" size={30} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'giữ')} flex><The a={at(1, 'giữ')} c={TEAL} n="📦" t="Giữ phiên gọn, đỡ tốn lượt" size={30} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 phản xạ */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="“Sửa đi” lần thứ năm, lỗi vẫn còn" lon="Khác biệt nằm ở phản xạ" />
            {([['🔁', 'Người mới', '“Vẫn lỗi, sửa lại đi”', RED, at(2, 'người')], ['🛑', 'Người có kinh nghiệm', 'Dừng lại và đổi cách làm', TEAL, at(2, 'người', 1)]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={160 + i * 820} y={200} w={780} h={380} from={st(2) + 4} a={a} c={c} e={e} t={t} s={s2} size={40} es={84} />
            ))}
          </Scene>

          {/* 3–4 báo lỗi 4 phần */}
          <Scene from={st(3)} to={en(4)}>
            <Tieu a={st(3) + 4} nho="Bước 1 · “không chạy” gần như không cho Claude thông tin gì" lon="Báo lỗi có bốn phần" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Phan a={at(3, 'đã')} ten="1. Đã làm gì" vd="Bấm mục Sản phẩm trên menu ở trang Liên hệ" c={BLU} />
              <Phan a={at(3, 'mong')} ten="2. Mong đợi gì" vd="Chuyển sang trang Sản phẩm" c={TEAL} />
              <Phan a={at(4, 'thực')} ten="3. Thực tế thế nào" vd="Trang trắng, báo không tìm thấy file" c={RED} />
              <Phan a={at(4, 'bằng')} ten="4. Bằng chứng" vd="Ảnh chụp, thông báo lỗi chép nguyên văn" c={TIM} />
            </Cot>
          </Scene>

          {/* 5 hỏi nguyên nhân */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Một câu nhỏ, rất hiệu quả" lon="Hỏi nguyên nhân trước khi sửa" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 1600, opacity: V(f, st(5) + 4)}}>
              <div style={{...card, padding: '22px 32px', background: '#0f2430', fontFamily: 'monospace', fontSize: 26, lineHeight: 1.55, color: '#e6f1f5'}}>
                <div>Ở trang Liên hệ, bấm "Sản phẩm" trên menu thì ra trang báo không tìm thấy.</div>
                <div>Mong đợi: mở trang Sản phẩm. Ảnh đính kèm.</div>
                <div style={{color: f >= at(5, 'trước') ? Y : '#e6f1f5'}}>Trước khi sửa, hãy cho biết nguyên nhân bạn tìm được và bạn định sửa gì.</div>
              </div>
            </div>
            <Hang x={160} y={440} gap={18}>
              <Hien a={at(5, 'câu', 1)} flex><The a={at(5, 'câu', 1)} c={TEAL} n="🔍" t="Tìm nguyên nhân thay vì đoán rồi thử" size={30} style={{minHeight: 120}} /></Hien>
              <Hien a={at(5, 'bạn', 2)} flex><The a={at(5, 'bạn', 2)} c={BLU} n="⚖️" t="Bạn tự đánh giá lời giải thích có hợp lý" size={30} style={{minHeight: 120}} /></Hien>
            </Hang>
            <TuMoi a={at(5, 'nguyên', 1)} tu="Nguyên nhân gốc" nghia="Lý do thật làm ra lỗi, không phải triệu chứng bạn nhìn thấy" x={160} y={620} w={1600} />
          </Scene>

          {/* 6 quy tắc hai lần */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2 · thoát vòng lặp sửa sai" lon="Quy tắc hai lần" />
            <Hang x={160} y={210} gap={16}>
              {([['1', 'Sửa lần 1: chưa xong', CAM], ['2', 'Sửa lần 2: chưa xong', CAM], ['🛑', 'DỪNG', RED]] as const).map(([n, t, c], i) => (
                <Hien key={t} a={at(6, 'quy') + i * 18} flex><The a={at(6, 'quy') + i * 18} c={c} n={n} t={t} size={34} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Hien a={at(6, 'đừng')}><div style={{position: 'absolute', left: 160, top: 410, width: 1600}}><The a={at(6, 'đừng')} c={TIM} n="✗" t="Đừng gửi lần thứ ba theo cùng một cách" s={f >= at(6, 'vì') ? 'Phiên đã đầy những lần thử sai, chúng ảnh hưởng tới lần thử sau' : ''} size={32} ss={26} /></div></Hien>
            <TuMoi a={at(6, 'vòng')} tu="Vòng lặp sửa sai" nghia="Sửa đi sửa lại cùng một lỗi mà không tiến triển" x={160} y={600} w={1600} />
          </Scene>

          {/* 7–8 bốn bước thoát */}
          <Scene from={st(7)} to={en(8)}>
            <Tieu a={st(7) + 4} nho="Làm lần lượt" lon="Bốn bước thoát vòng lặp" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(7, 'một')}><The a={at(7, 'một')} c={RED} n="1" t="Bấm dừng nếu Claude đang chạy" size={30} /></Hien>
              <Hien a={at(7, 'hai')}><The a={at(7, 'hai')} c={CAM} n="2" t="Hỏi lại, không sửa: “Liệt kê những gì đã thử và vì sao chưa được”" size={30} /></Hien>
              <Hien a={at(7, 'ba')}><The a={at(7, 'ba')} c={BLU} n="3" t="Quay về trạng thái tốt: nhờ Claude khôi phục, nói rõ quay về lúc nào" size={30} /></Hien>
              <Hien a={at(8, 'bốn')}><The a={at(8, 'bốn')} c={TEAL} n="4" t="Mở phiên mới: lỗi gọn gàng + đã thử mà không được" s={f >= at(8, 'nhờ') ? 'Nhờ đọc file liên quan, tìm nguyên nhân gốc, báo trước khi sửa' : ''} size={30} ss={26} /></Hien>
            </Cot>
            <Vien at={at(8, 'phiên', 1)} x={960} y={690} c={TEAL} size={30}>Phiên mới không vướng các lần thử trước</Vien>
            <TuMoi a={at(7, 'khôi')} tu="Khôi phục" nghia="Đưa file về đúng như trước khi bị sửa hỏng" x={160} y={745} w={1600} />
          </Scene>

          {/* 9 nguyên tắc */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Nguyên tắc" lon="Phiên mới là công cụ, không phải thất bại" />
            <Hang x={160} y={210} gap={18}>
              <Hien a={at(9, 'mở')} flex><The a={at(9, 'mở')} c={TEAL} n="📁" t="Không mất file" s="File vẫn nằm trong thư mục" size={32} ss={26} style={{minHeight: 150}} /></Hien>
              <Hien a={at(9, 'file', 1)} flex><The a={at(9, 'file', 1)} c={TIM} n="📒" t="CLAUDE.md vẫn được đọc lại" size={32} style={{minHeight: 150}} /></Hien>
              <Hien a={at(9, 'thứ')} flex><The a={at(9, 'thứ')} c={RED} n="🗑️" t="Chỉ bỏ lại các lần thử sai" size={32} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 10 thẻ Context */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3 · giữ phiên gọn" lon="Theo dõi thẻ Context" />
            <Hien a={at(10, 'phiên', 1)}><div style={{position: 'absolute', left: 160, top: 200, width: 1600}}><The a={at(10, 'phiên', 1)} c={CAM} n="🎒" t="Phiên càng dài càng tốn lượt dùng" s="Mỗi lượt Claude mang theo toàn bộ những gì đã nói" size={32} ss={26} /></div></Hien>
            <Context a={at(10, 'theo')} x={460} y={380} w={1000} />
            <TuMoi a={at(10, 'context')} tu="Thẻ Context" nghia="Cho biết phiên đã đầy bao nhiêu phần trăm sức chứa" x={160} y={560} w={1600} />
          </Scene>

          {/* 11 /compact */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Giữ phiên gọn" lon="Phiên mới hay /compact?" />
            <Hang x={160} y={200} gap={18}>
              <Hien a={at(11, 'xong')} flex><The a={at(11, 'xong')} c={BLU} n="🆕" t="Chuyển sang việc khác hẳn" s="Mở phiên mới" size={30} ss={26} style={{minHeight: 140}} /></Hien>
              <Hien a={at(11, 'đang')} flex><The a={at(11, 'đang')} c={TEAL} n="🗜️" t="Đang làm dở, Context đã cao" s="Gõ /compact: tóm tắt rồi làm tiếp" size={30} ss={26} style={{minHeight: 140}} /></Hien>
            </Hang>
            <div style={{position: 'absolute', left: 160, top: 400, width: 1600, opacity: V(f, at(11, 'có'))}}>
              <div style={{...card, padding: '18px 28px', background: '#0f2430', fontFamily: 'monospace', fontSize: 28, color: '#e6f1f5'}}><span style={{color: Y}}>/compact</span> giữ lại danh sách lỗi còn tồn tại</div>
            </div>
            <Context a={at(11, 'xong')} giam={at(11, 'kết')} x={460} y={530} w={1000} />
            <TuMoi a={at(11, 'compact')} tu="/compact" nghia="Lệnh để Claude tóm tắt cuộc trò chuyện, giải phóng chỗ trong phiên" x={160} y={700} w={1600} />
          </Scene>

          {/* 12 archive, đặt tên */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Xong việc" lon="Archive và đặt tên phiên" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(12, 'rê')}><The a={at(12, 'rê')} c={TIM} n="🗄️" t="Rê chuột lên phiên ở thanh bên → menu của phiên → Archive" size={30} /></Hien>
              <Hien a={at(12, 'muốn')}><The a={at(12, 'muốn')} c={BLU} n="🏷️" t="Bấm tiêu đề phiên để đặt tên, dễ tìm lại" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(12, 'archive')} tu="Archive" nghia="Cất phiên vào kho: không còn ở danh sách chính, không xóa file" x={160} y={440} w={1600} />
          </Scene>

          {/* 13–14 sáu thói quen */}
          <Scene from={st(13)} to={en(14)}>
            <div style={{position: 'absolute', left: 120, top: 60, opacity: V(f, st(13) + 4)}}><Nho size={28} c={TEAL}>Gói trả phí có giới hạn · xem mức đã dùng ở Settings → Usage</Nho><H1 size={48}>Sáu thói quen tiết kiệm lượt dùng</H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, width: 1680, display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoFlow: 'column', gridTemplateRows: 'repeat(3, auto)', gap: 14}}>
              {([['1', 'Mô tả kỹ trước khi làm, bớt các vòng sửa', at(13, 'một')], ['2', 'Mỗi phiên một việc', at(13, 'hai')], ['3', 'Dùng @tên-file thay vì để Claude đi tìm', at(13, 'ba')], ['4', 'Tự sửa việc rất nhỏ trong khung xem file', at(14, 'bốn')], ['5', 'Chọn model vừa đủ: đổi chữ không cần model mạnh nhất', at(14, 'năm')], ['6', 'Gom yêu cầu liên quan vào một tin', at(14, 'sáu')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={29} style={{minHeight: 110}} /></Hien>
              ))}
            </div>
            <TuMoi a={at(14, 'model', 3)} tu="Model" nghia="Phiên bản Claude bạn chọn ở ô dưới ô nhập; mạnh hơn thì tốn lượt hơn" x={120} y={600} w={1680} />
          </Scene>

          {/* 15–16 không nên giao */}
          <Scene from={st(15)} to={en(16)}>
            <Tieu a={st(15) + 4} nho="Biết giới hạn cũng là kỹ năng" lon="Việc không nên giao cho Claude" />
            <Cot x={160} y={190} w={1600} gap={10}>
              {([['Biết sự thật về doanh nghiệp của bạn', 'Cung cấp thông tin thật, tự đọc lại', at(15, 'claude', 1)], ['Đảm bảo kết quả không sai', 'Luôn kiểm tra bằng mắt và bấm thử', at(15, 'đảm')], ['Xác nhận pháp lý, bản quyền', 'Hỏi người có chuyên môn', at(15, 'xác')], ['Đăng nhập, xác minh thay bạn', 'Tự đăng nhập, không gửi mật khẩu vào chat', at(16, 'đăng')], ['Hệ thống lớn có thanh toán, dữ liệu khách', 'Cần người hiểu kỹ thuật rà soát', at(16, 'hệ')]] as const).map(([p, q, a], i) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 20, padding: '15px 26px', borderLeft: `8px solid ${RED}`}}>
                  <span style={{width: 640, fontFamily: FONT, fontSize: 28, fontWeight: 800, color: RED}}>✗ {p}</span>
                  <span style={{fontFamily: FONT, fontSize: 28, color: '#9aa3b2'}}>→</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: TEAL}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 17–18 hiểu lầm */}
          <Scene from={st(17)} to={en(18)}>
            <Giua a={st(17) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(17, 'nói')}><The a={at(17, 'nói')} c={RED} n="✗" t="“Nói mạnh hơn thì Claude sẽ sửa được”" s={f >= at(17, 'sai') ? 'Thêm thông tin có tác dụng, nói gắt hơn thì không' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(17, 'phiên')}><The a={at(17, 'phiên')} c={RED} n="✗" t="“Phiên càng dài Claude càng hiểu mình”" s={f >= at(17, 'sai', 1) ? 'Quá một mức: chất lượng giảm, tốn lượt hơn' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(18, 'claude')}><The a={at(18, 'claude')} c={RED} n="✗" t="“Claude nói đã sửa xong thì chắc xong rồi”" s={f >= at(18, 'sai') ? 'Tự bấm thử đúng thao tác gây lỗi lúc đầu' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 19 mẹo */}
          <Scene from={st(19)} to={en(19)}>
            <Giua a={st(19) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['✌️', 'Quy tắc hai lần', 'Dừng, tổng hợp, mở phiên mới', RED, at(19, 'quy')], ['🔍', 'Nêu nguyên nhân trước khi sửa', 'Giải thích hợp lý: sửa đúng gốc', BLU, at(19, 'bắt')], ['📌', 'Lưu mốc trước khi thử lớn', 'Có mốc Git thì không sợ mất', TEAL, at(19, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={190} w={540} h={380} from={st(19) + 4} a={a} c={c} e={e} t={t} s={s2} size={36} es={84} />
            ))}
            <TuMoi a={at(19, 'git', 1)} tu="Mốc Git" nghia="Một bản lưu cả thư mục để quay lại; học ở bài 14" x={120} y={620} w={1680} />
          </Scene>

          {/* 20 đến lượt bạn */}
          <Scene from={st(20)} to={en(20)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Viết một báo lỗi', 'Đủ 4 phần + hỏi nguyên nhân', at(20, 'một')], ['Thử /compact', 'Xem thẻ Context giảm', at(20, 'hai')], ['Archive và đặt tên', 'Phiên xong · phiên đang làm', at(20, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(20, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: rà soát và dọn dẹp trước khi ra mắt</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(20, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Git là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
