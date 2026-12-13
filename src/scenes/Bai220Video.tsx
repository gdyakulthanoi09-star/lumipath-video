// Video Thực chiến lập trình với Claude Code 20 (09/12/2026): "Kế hoạch áp dụng 30/60/90 ngày", theo KICH-BAN-BAI-220.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Sơ đồ ba giai đoạn của bài.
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
import {BLU, CAM, RED, TEAL, The, TIM} from './Kho';
import {Anh, card, Cot, Giua, Hang, Hien, Hl, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo220.json';
import tlJ from '../timeline220.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Ba giai đoạn', 1, 3], ['30/60/90', 4, 9], ['Chỉ số', 10, 11], ['Rủi ro, kế hoạch', 12, 13], ['Tự làm', 14, 16]] as const;
const A1 = 'bai220/01-ba-giai-doan.webp';

export type VideoProps = {mcDebug?: boolean};
export const Bai220Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const giaiDoan = (nho: string, lon: string, c: string) => <div style={{position: 'absolute', left: 120, top: 60}}><Nho size={28} c={c}>{nho}</Nho><H1 size={50}>{lon}</H1></div>;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 20 · Thực chiến lập trình với Claude Code</Nho><H1 size={56}>Kế hoạch áp dụng 30/60/90 ngày</H1></div>
            <Hang y={330} gap={24}>
              {([['🗓️', 'Kế hoạch 90 ngày', at(1, 'lập')], ['📏', 'Hai chỉ số để đo', at(1, 'chọn')], ['🛡️', 'Ba rủi ro cần kiểm soát', at(1, 'và')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={32} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mất')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 30 phút</Vien>
          </Scene>

          {/* 2 nguyên tắc */}
          <Scene from={st(2)} to={en(2)}>
            <Giua a={st(2) + 4} size={56}>Học xong <span style={{color: RED}}>chưa đủ</span></Giua>
            <Hang x={120} y={220} gap={16}>
              {([['🌱', 'Bắt đầu nhỏ'], ['📏', 'Đo được'], ['📈', 'Mở rộng dần']] as const).map(([e, t], i) => (
                <Hien key={t} a={at(2, 'nguyên') + 20 + i * 18} flex><The a={at(2, 'nguyên') + 20 + i * 18} c={ACC[i]} n={e} t={t} size={36} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 3 sơ đồ */}
          <Scene from={st(3)} to={en(3)}>
            <Anh src={A1} a={st(3) + 4} x={120} y={130} w={620} h={703} iw={620} t={117}>
              <Hl a={at(3, 'ngày')} b={at(3, 'ngày', 1)} y={7} h={152} c={TEAL} />
              <Hl a={at(3, 'ngày', 1)} b={at(3, 'ngày', 2)} y={217} h={153} c={BLU} />
              <Hl a={at(3, 'ngày', 2)} y={427} h={154} c={CAM} />
            </Anh>
            <div style={{position: 'absolute', left: 840, top: 140}}><Nho size={28} c={TEAL}>Sơ đồ của bài</Nho><H1 size={48}>Ba giai đoạn</H1></div>
            <Cot x={840} y={290} w={960} gap={14}>
              {hang(at(3, 'ngày'), TEAL, '1', 'Ngày 1–30 · Thử nghiệm')}
              {hang(at(3, 'ngày', 1), BLU, '2', 'Ngày 31–60 · Chuẩn hóa')}
              {hang(at(3, 'ngày', 2), CAM, '3', 'Ngày 61–90 · Tự động hóa có kiểm soát')}
            </Cot>
          </Scene>

          {/* 4–5 ngày 1–30 */}
          <Scene from={st(4)} to={en(5)}>
            {giaiDoan('Ngày 1–30 · thử nghiệm', 'Một nhóm nhỏ, một dự án', TEAL)}
            <Cot x={120} y={205} w={1680} gap={10}>
              {f < st(5) ? <>
                {hang(at(4, 'một'), TEAL, '1', '1 dự án, 1–2 người đã học khóa này')}
                {hang(at(4, 'viết'), BLU, '📄', 'CLAUDE.md bằng /init rồi sửa')}
                {hang(at(4, 'bảo'), RED, '🔒', 'Chặn .env: quy tắc deny + hook')}
                {hang(at(4, 'thống'), TIM, '✓', 'Chế độ quyền mặc định thống nhất', 'Mọi thay đổi qua Git, có người duyệt')}
              </> : <>
                {hang(at(5, 'quan'), CAM, '⏱', 'Đo trước khi dùng', 'Quan trọng nhất')}
                {hang(at(5, 'ghi'), TEAL, '1', 'Ghi thời gian 3–5 việc lặp lại')}
                {hang(at(5, 'rồi'), BLU, '2', 'Đo lại khi làm cùng Claude', 'Tính cả thời gian duyệt và sửa lại')}
              </>}
            </Cot>
          </Scene>

          {/* 6 ngày 31–60 */}
          <Scene from={st(6)} to={en(6)}>
            {giaiDoan('Ngày 31–60 · chuẩn hóa', 'Cho cả nhóm', BLU)}
            <Cot x={120} y={205} w={1680} gap={10}>
              {hang(at(6, 'đưa'), BLU, '📁', 'CLAUDE.md và .claude/ vào Git', 'Lệnh, skills, hooks, settings.json')}
              {hang(at(6, 'viết'), TEAL, '/', '2–3 lệnh tùy chỉnh', 'Sau khi đã làm tay 3 lần')}
              {hang(at(6, 'thêm'), TIM, '🪝', 'Hook chạy test, kiểm tra kiểu sau khi sửa')}
              {hang(at(6, 'mỗi'), CAM, '🗣', 'Mỗi tuần: một việc tốt, một việc sai', 'Rút quy tắc mới')}
            </Cot>
            <TuMoi a={at(6, 'chuẩn', 1)} tu="Chuẩn hóa" nghia="Thống nhất một cách làm chung cho cả nhóm" x={120} y={680} w={1680} />
          </Scene>

          {/* 7 ngày 61–90 */}
          <Scene from={st(7)} to={en(7)}>
            {giaiDoan('Ngày 61–90 · tự động hóa', 'Có kiểm soát', CAM)}
            <Cot x={120} y={205} w={1680} gap={10}>
              {hang(at(7, 'gọi'), BLU, '@', '@claude trên GitHub cho issue đơn giản', 'Giới hạn quyền, lượt, thời gian')}
              {hang(at(7, 'rà'), TEAL, '🔍', '/code-review trước mỗi PR')}
              {hang(at(7, 'việc'), TIM, '⇉', 'Việc độc lập: claude --worktree')}
              {hang(at(7, 'chạy', 1), CAM, '⌨', 'claude -p --bare', 'Công cụ tối thiểu, --max-turns')}
              {hang(at(7, 'theo'), RED, '$', 'Chi phí theo tuần · họp tổng kết', 'Giữ gì, bỏ gì')}
            </Cot>
          </Scene>

          {/* 8 nguyên tắc vàng */}
          <Scene from={st(8)} to={en(8)}>
            <Giua a={st(8) + 4} size={56}>Nguyên tắc <span style={{color: CAM}}>vàng</span></Giua>
            <Hien a={at(8, 'không')}><div style={{position: 'absolute', left: 260, top: 220, width: 1400, ...card, padding: '34px 44px', borderLeft: `10px solid ${CAM}`, fontFamily: FONT, fontSize: 44, fontWeight: 800, color: U.ink, lineHeight: 1.35}}>Không hứa con số tiết kiệm trước khi đo.</div></Hien>
            <Vien at={at(8, 'đo', 1)} x={960} y={460} c={TEAL} size={32}>Đo trên chính dự án của bạn rồi mới báo cáo</Vien>
          </Scene>

          {/* 9 làm một mình */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Làm một mình?" lon="Thay “đội” bằng “các dự án của bạn”" />
            <Hang x={120} y={190} gap={14}>
              {([['Tháng 1', 'Một dự án thật', at(9, 'tháng')], ['Tháng 2', '2–3 lệnh + một subagent review', at(9, 'tháng', 1)], ['Tháng 3', 'Thêm hook, thử claude -p', at(9, 'tháng', 2)]] as const).map(([t, s, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={String(i + 1)} t={t} s={s} size={30} ss={23} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(9, 'kết')} x={960} y={410} c={TEAL} size={28}>Kho GitHub có .claude/ dùng lại được + một pull request cho hồ sơ xin việc</Vien>
          </Scene>

          {/* 10–11 chỉ số */}
          <Scene from={st(10)} to={en(11)}>
            <Tieu a={st(10) + 4} nho="Chọn 2–3" lon="Chỉ số để đo" />
            <Cot x={120} y={205} w={1680} gap={8}>
              {hang(at(10, 'thời'), TEAL, '⏱', 'Thời gian việc lặp lại', 'Trước và sau, cùng loại việc, tính cả duyệt')}
              {hang(at(10, 'tỉ'), RED, '↺', 'Tỉ lệ làm lại', f >= st(11) ? 'Đáng theo dõi nhất · cao thì xem lại CLAUDE.md và cách giao việc' : 'PR của Claude bị sửa nhiều hoặc đóng')}
              {hang(at(10, 'lỗi'), CAM, '🐞', 'Lỗi lọt qua', 'Lỗi sau merge trong phần Claude sửa')}
              {hang(at(10, 'chi'), BLU, '$', 'Chi phí', 'Theo tuần: total_cost_usd, bảng điều khiển')}
              {hang(at(10, 'và'), TIM, '☺', 'Hài lòng của đội', 'Khảo sát ngắn hằng tháng')}
            </Cot>
            <TuMoi a={at(11, 'tỉ', 1)} tu="Tỉ lệ làm lại" nghia="Phần pull request của Claude bị sửa nhiều hoặc phải đóng" x={120} y={740} w={1680} />
          </Scene>

          {/* 12 rủi ro */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Năm rủi ro" lon="Và cách kiểm soát" />
            <Cot x={120} y={205} w={1680} gap={8}>
              {hang(at(12, 'duyệt'), RED, '1', 'Duyệt qua loa', 'Giới hạn kích thước PR · bắt buộc chạy test, đọc diff')}
              {hang(at(12, 'lộ'), CAM, '2', 'Lộ bí mật', 'deny, hook chặn .env, quét bí mật trong CI')}
              {hang(at(12, 'cấu'), BLU, '3', 'Cấu hình mỗi người một kiểu', '.claude/ dùng chung trong Git · --bare trong CI')}
              {hang(at(12, 'chi'), TEAL, '4', 'Chi phí tăng', 'Giới hạn lượt, ngân sách, cảnh báo tuần')}
              {hang(at(12, 'phụ'), TIM, '5', 'Phụ thuộc quá mức', 'Yêu cầu giải thích trong PR · tự viết phần cốt lõi')}
            </Cot>
          </Scene>

          {/* 13 prompt */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Lập kế hoạch cùng Claude" lon="Prompt kế hoạch 90 ngày" />
            <Hien a={at(13, 'điền')}><div style={{position: 'absolute', left: 120, top: 180, width: 1680, ...card, padding: '26px 34px', fontFamily: FONT, fontSize: 30, fontWeight: 600, color: U.ink, lineHeight: 1.55}}>
              Tôi là <b style={{color: BLU}}>[vai trò]</b> trong đội <b style={{color: BLU}}>[số]</b> người, dự án dùng <b style={{color: BLU}}>[ngôn ngữ/framework]</b>.<br />
              <span style={{opacity: V(f, at(13, 'mỗi'))}}>Lập kế hoạch áp dụng Claude Code trong 90 ngày, 3 giai đoạn: thử nghiệm, chuẩn hóa, tự động hóa. Mỗi giai đoạn: mục tiêu, việc cụ thể, người phụ trách, chỉ số đo, rủi ro và cách kiểm soát.</span><br />
              <span style={{opacity: V(f, at(13, 'dặn')), color: '#b4531f'}}>Không đưa con số tiết kiệm dự đoán; chỉ nêu cách đo. Đầu ra là một bảng.</span>
            </div></Hien>
          </Scene>

          {/* 14 hiểu lầm */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(14, 'cả')}><The a={at(14, 'cả')} c={RED} n="✗" t="“Cả đội dùng cùng lúc cho nhanh”" s={f >= at(14, 'sai') ? 'Bắt đầu bằng một dự án thí điểm và vài người' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(14, 'đo')}><The a={at(14, 'đo')} c={RED} n="✗" t="“Đo bằng số dòng mã Claude viết”" s={f >= at(14, 'sai', 1) ? 'Đo thời gian, tỉ lệ làm lại, lỗi lọt qua' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(14, 'kế')}><The a={at(14, 'kế')} c={RED} n="✗" t="“Kế hoạch Claude soạn là dùng được ngay”" s={f >= at(14, 'sai', 2) ? 'Chỉ là khung · thay bằng tên người, dự án, ngày thật' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 15 áp dụng */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Chọn một dự án thí điểm', at(15, 'chọn')], ['2', 'Đo ba việc lặp lại ngay tuần này', at(15, 'đo')], ['3', 'Đưa .claude/ vào Git', at(15, 'và')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Kế hoạch 90 ngày', 'Tên người, dự án, ngày thật', at(16, 'một')], ['Hai chỉ số', 'Ghi số đo hôm nay làm mốc', at(16, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(16, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={42} c={U.teal}>Bài sau: Dự án Mini CRM, sửa lỗi và thêm tính năng nhập danh bạ</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(16, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Sơ đồ lấy từ bài học.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
