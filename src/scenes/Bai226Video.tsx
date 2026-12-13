// Video Thực chiến lập trình với Claude Code 26 (09/12/2026): "Dự án thực tế: từ issue đến pull request (phần một), kế hoạch và test trước", theo KICH-BAN-BAI-226.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Hai ảnh lần chạy thật của bài; issue trích nguyên văn từ bài.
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
import {Anh, Cot, Giua, Hang, Hien, Hl, Tieu, TuMoi} from './KhungUD';
import {Code} from './KhungCC';
import voJ from '../vo226.json';
import tlJ from '../timeline226.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Đề bài', 1, 7], ['Chuẩn bị, ngữ cảnh', 8, 10], ['Kế hoạch', 11, 13], ['Test trước', 14, 16], ['Tự làm', 17, 19]] as const;
const A = (n: string) => `bai226/${n}.webp`;
const ISSUE = [
  'Tiêu đề: Thêm mã giảm giá khi tạo đơn',
  '',
  'Bối cảnh: Tiệm muốn chạy khuyến mãi theo mã, ví dụ BANHMOI giảm 10% cho đơn từ 100.000đ.',
  '',
  'Yêu cầu:',
  '- Đơn hàng nhận thêm trường tùy chọn "discountCode".',
  '- Mỗi mã có: phần trăm giảm, giá trị đơn tối thiểu, ngày hết hạn.',
  '- Mã sai, hết hạn hoặc đơn chưa đủ giá trị tối thiểu: trả lỗi rõ ràng, không tạo đơn.',
  '- Giảm giá áp dụng SAU khi đã tính giá combo.',
  '- Số tiền làm tròn đến đơn vị đồng, hiển thị theo định dạng tiền hiện có.',
  '',
  'Tiêu chí hoàn thành:',
  '- Có test cho: mã hợp lệ, mã sai, mã hết hạn, chưa đủ giá trị tối thiểu, kết hợp combo.',
  '- Toàn bộ test cũ vẫn đạt.',
  '- Không đọc hay ghi file .env.',
];

export type VideoProps = {mcDebug?: boolean};
export const Bai226Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const ben = (x: number, nho: string, lon: string) => <div style={{position: 'absolute', left: x, top: 110}}><Nho size={28} c={TEAL}>{nho}</Nho><H1 size={40}>{lon}</H1></div>;
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 26 · Dự án thực tế</Nho><H1 size={48}>Từ issue đến pull request (phần một): kế hoạch và test trước</H1></div>
            <Hang y={330} gap={20}>
              {([['📄', 'Ngữ cảnh', at(1, 'ngữ')], ['🧭', 'Kế hoạch', at(1, 'kế')], ['🔴', 'Test trước', at(1, 'test')], ['🛡', 'Hook bật từ đầu', at(1, 'hook')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'khoảng')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 75 phút · phần hai ở bài sau</Vien>
          </Scene>

          {/* 2 vì sao */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Dự án cuối khóa" lon="Một tính năng thật, đi đủ bảy bước" />
            <Hang x={120} y={215} gap={16}>
              <Hien a={at(2, 'một')} flex><The a={at(2, 'một')} c={BLU} n="→" t="Từ issue tới pull request" size={30} ss={22} style={{minHeight: 130}} /></Hien>
              <Hien a={at(2, 'có')} flex><The a={at(2, 'có')} c={TEAL} n="✓" t="Có test · có hook · có review" size={30} ss={22} style={{minHeight: 130}} /></Hien>
            </Hang>
            <TuMoi a={at(2, 'issue', 1)} tu="Issue" nghia="Phiếu ghi một việc cần làm trên GitHub, kèm yêu cầu và tiêu chí hoàn thành" x={120} y={410} w={1680} />
          </Scene>

          {/* 3–4 issue */}
          <Scene from={st(3)} to={en(4)}>
            <Code x={120} y={110} w={1680} file="ISSUE.md · Đề bài: mã giảm giá cho Tiệm bánh" lines={ISSUE} from={st(3) + 4} size={21}
              hl={[[3, 3, at(3, 'tiệm')], [6, 6, at(3, 'đơn', 1)], [7, 7, at(3, 'mỗi')], [8, 8, at(3, 'mã', 2)], [9, 10, at(3, 'giảm', 2)], [13, 13, at(4, 'có'), 'rgba(40,180,150,0.28)'], [14, 15, at(4, 'toàn'), 'rgba(40,180,150,0.28)']]} />
          </Scene>

          {/* 5 bảy bước */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bảy bước" lon="Mỗi bước một kỹ năng của khóa" />
            <Hang x={120} y={215} gap={10}>
              {([['1', 'Ngữ cảnh', at(5, 'ngữ')], ['2', 'Kế hoạch', at(5, 'lập')], ['3', 'Test trước', at(5, 'test')], ['4', 'Cài đặt', at(5, 'cài')], ['5', 'Hàng rào', at(5, 'hàng')], ['6', 'Review', at(5, 'review')], ['7', 'Pull request', at(5, 'pull')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={i < 3 ? TEAL : '#9aa5b4'} n={n} t={t} size={24} style={{minHeight: 110, padding: '12px 14px'}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(5, 'phần')} x={960} y={420} c={TEAL} size={30}>Phần một: dừng khi test mới đã viết, chạy đỏ, đã commit</Vien>
          </Scene>

          {/* 6 tách phiên */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Mẹo" lon="Tách việc theo phiên" />
            <Hang x={120} y={215} gap={16}>
              <Hien a={at(6, 'làm')} flex><The a={at(6, 'làm')} c={BLU} n="1" t="Phiên kế hoạch" s="Lưu kế hoạch đã duyệt vào PLAN.md" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              <Hien a={at(6, 'phiên', 1)} flex><The a={at(6, 'phiên', 1)} c={TEAL} n="2" t="Phiên cài đặt" s="“Làm theo PLAN.md”" size={30} ss={22} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(6, 'ngữ')} x={960} y={440} c={TIM} size={30}>Ngữ cảnh gọn hơn, ít sai hơn</Vien>
          </Scene>

          {/* 7 bốn câu reviewer */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Trước khi mở pull request" lon="Bốn câu reviewer sẽ hỏi" />
            <Cot x={120} y={210} w={1680} gap={10}>
              {hang(at(7, 'giảm'), BLU, '1', 'Giảm sau combo đã có test chứng minh?')}
              {hang(at(7, 'đơn'), CAM, '2', '175.555đ giảm 10%: làm tròn ở đâu, có test không?')}
              {hang(at(7, 'hết'), TIM, '3', 'Hết hạn so theo múi giờ nào? Dùng lại src/lib/dates.js?')}
              {hang(at(7, 'và'), RED, '4', 'Diff có sửa file ngoài phạm vi issue không?')}
            </Cot>
            <TuMoi a={at(7, 'reviewer')} tu="Reviewer" nghia="Người đọc và duyệt mã trước khi gộp" x={120} y={590} w={1680} />
          </Scene>

          {/* 8 chuẩn bị */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Làm mẫu trên Tiệm bánh" lon="Chuẩn bị, hàng rào bật từ đầu" />
            <Cot x={120} y={210} w={1680} gap={10}>
              {hang(at(8, 'điểm'), BLU, '⎇', 'Nhánh thuc-hanh · npm test 21/21')}
              {hang(at(8, 'tạo'), TIM, '+', 'Nhánh feature/ma-giam-gia · issue vào ISSUE.md')}
              {hang(at(8, 'bật'), RED, '🛡', 'Bật hàng rào ngay từ đầu', 'Hook chặn .env · hook chạy test sau khi sửa')}
              {hang(at(8, 'tạo', 1), TEAL, '✓', '.env từ .env.example (giá trị giả) · commit')}
            </Cot>
          </Scene>

          {/* 9–10 ngữ cảnh */}
          <Scene from={st(9)} to={en(10)}>
            <Tieu a={st(9) + 4} nho="Bước 1" lon="Ngữ cảnh: cập nhật CLAUDE.md" />
            {f < st(10) ? <>
              <Cot x={120} y={210} w={1680} gap={10}>
                {hang(at(9, 'claude', 2), TIM, '+3', 'Claude thêm ba dòng')}
                {hang(at(9, 'tên'), BLU, 'Aa', 'Tên file kebab-case · hàm camelCase', 'Trường JSON như discountCode')}
                {hang(at(9, 'tiền', 1), TEAL, '₫', 'Tiền: số nguyên VND', 'Math.round ngay khi tính phần trăm · hiển thị bằng formatVnd')}
              </Cot>
              <TuMoi a={at(9, 'kebab', 1)} tu="kebab-case, camelCase" nghia="kebab-case: chữ thường nối bằng gạch ngang. camelCase: viết liền, hoa chữ đầu từ thứ hai trở đi" x={120} y={520} w={1680} />
            </> : <>
              <Hang x={120} y={215} gap={16}>
                <Hien a={at(10, 'claude')} flex><The a={at(10, 'claude')} c={RED} n="✗" t="Claude ghi" s="Hook chạy test sau mỗi lần Edit/Write" size={30} ss={22} style={{minHeight: 140}} /></Hien>
                <Hien a={at(10, 'trong', 1)} flex><The a={at(10, 'trong', 1)} c={TEAL} n="✓" t="Thật ra" s="Chỉ khi sửa file .js trong src/" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              </Hang>
              <Vien at={at(10, 'sửa', 1)} x={960} y={440} c={CAM} size={30}>Sửa tay trước khi commit: CLAUDE.md sai, mọi phiên sau hiểu sai</Vien>
            </>}
          </Scene>

          {/* 11–13 kế hoạch */}
          <Scene from={st(11)} to={en(13)}>
            <Anh src={A('01-ke-hoach-che-do-plan')} a={st(11) + 4} x={80} y={110} w={920} h={699} iw={920}>
              <Hl a={at(11, 'prompt')} b={at(11, 'lần')} y={81} h={48} c={BLU} />
              <Hl a={at(11, 'lần')} b={st(12)} y={153} h={120} c={TIM} />
              <Hl a={at(11, 'chưa', 1)} b={st(12)} y={296} h={25} c={TEAL} />
              <Hl a={at(12, 'kế')} b={at(12, 'thứ')} y={342} h={97} c={TEAL} />
              <Hl a={at(12, 'thứ')} b={at(12, 'rủi')} y={438} h={73} c={BLU} />
              <Hl a={at(12, 'rủi')} b={st(13)} y={509} h={96} c={RED} />
              <Hl a={at(13, 'chỉ')} y={604} h={72} c={CAM} />
            </Anh>
            {ben(1060, 'Bước 2 · lần chạy thật', f < st(13) ? 'Kế hoạch ở chế độ Plan' : 'Câu hỏi nghiệp vụ')}
            <Cot x={1060} y={230} w={780} gap={12}>
              {f < st(12) ? <>
                {hang(at(11, 'prompt'), BLU, '?', 'File cần sửa, thứ tự, rủi ro', 'Chưa sửa file nào')}
                {hang(at(11, 'lần'), TIM, '👁', 'Đọc issue, quét thư mục, đọc 10 file', 'npm test 21/21')}
                {hang(at(11, 'chưa', 1), TEAL, '✓', 'Chưa sửa file nào trong repo')}
              </> : f < st(13) ? <>
                {hang(at(12, 'kế'), TEAL, '+', 'Module mới discount.js', 'Giảm trên tiền hàng sau combo · Math.round')}
                {hang(at(12, 'so'), BLU, '🗓️', 'So hạn bằng toDateString có sẵn')}
                {hang(at(12, 'thứ'), TIM, '1', 'Thứ tự: viết test trước')}
                {hang(at(12, 'rủi'), RED, '!', 'Rủi ro: phá test cũ, đơn ghi dở, lệch 7 giờ')}
              </> : <>
                {hang(at(13, 'kế'), TEAL, '✓', 'Trả lời trước 2 câu reviewer')}
                {hang(at(13, 'chỉ'), RED, '?', 'Issue chưa rõ: 100.000đ tính trước hay sau phí giao?')}
                {hang(at(13, 'đây'), CAM, '👤', 'Quyết định nghiệp vụ: bạn trả lời')}
                {hang(at(13, 'bản'), BLU, '📄', 'Tiền hàng sau combo, chưa gồm phí giao', 'Lưu vào PLAN.md, commit')}
              </>}
            </Cot>
            {f >= st(12) && f < st(13) && <TuMoi a={at(12, 'rollback', 1)} tu="Rollback" nghia="Hoàn tác phần đã ghi khi gặp lỗi" x={1060} y={660} w={780} />}
          </Scene>

          {/* 14–16 test trước */}
          <Scene from={st(14)} to={en(16)}>
            <Anh src={A('02-test-do-truoc-khi-cai-dat')} a={st(14) + 4} x={80} y={110} w={800} h={691} iw={800}>
              <Hl a={at(14, 'phiên')} b={at(14, 'lần')} y={50} h={41} c={BLU} />
              <Hl a={at(14, 'lần')} b={st(15)} y={175} h={62} c={TIM} />
              <Hl a={st(15)} b={at(15, 'git')} y={525} h={63} c={RED} />
              <Hl a={at(15, 'git')} b={at(15, 'một')} y={608} h={63} c={TEAL} />
              <Hl a={at(15, 'một')} b={st(16)} y={422} h={21} c={TEAL} />
              <Hl a={at(16, 'test', 1)} y={401} h={21} c={CAM} />
            </Anh>
            {ben(960, 'Bước 3 · lần chạy thật', f < st(16) ? 'Test trước, chưa viết mã' : 'Đọc test trước khi commit')}
            <Cot x={960} y={230} w={880} gap={12}>
              {f < st(15) ? <>
                {hang(at(14, 'phiên'), BLU, '↻', 'Phiên mới: làm theo PLAN.md', 'Chỉ viết test · chưa viết mã trong src/')}
                {hang(at(14, 'lần'), TIM, '✎', 'Write discount.test.js', 'Edit order-service.test.js · chạy npm test')}
              </> : f < st(16) ? <>
                {hang(st(15) + 4, RED, '7', '29 test · 22 đạt · 7 lỗi', 'Đỏ là đúng mong đợi: mã chưa có')}
                {hang(at(15, 'git'), TEAL, '✓', 'git status: chỉ file trong test/', 'src/ chưa bị đụng tới')}
                {hang(at(15, 'một'), TEAL, '✓', 'Xanh: tạo đơn không có mã', 'Canh để cách tính cũ không hỏng')}
              </> : <>
                {hang(at(16, 'test', 1), CAM, '5', '5 ổ giá combo 110.000đ', 'Giảm 11.000đ → còn 99.000đ')}
                {hang(at(16, 'nếu'), RED, '✗', 'Nếu giảm trên giá lẻ 125.000đ', 'Sẽ ra 12.500đ → test bắt được')}
                {hang(at(16, 'commit'), TEAL, '✓', 'Commit các test')}
              </>}
            </Cot>
          </Scene>

          {/* 17 hiểu lầm */}
          <Scene from={st(17)} to={en(17)}>
            <Tieu a={st(17) + 4} nho="Cẩn thận" lon="Ba hiểu lầm thường gặp" />
            <Cot x={120} y={210} w={1680} gap={12}>
              {hang(at(17, 'test'), RED, '✗', '“Test đỏ là Claude viết sai”', 'Ở bước này, đỏ là đúng')}
              {hang(at(17, 'để'), CAM, '✗', '“Làm hết trong một phiên cho nhanh”', 'Phiên dài làm ngữ cảnh rối')}
              {hang(at(17, 'hook'), BLU, '✗', '“Hook chỉ cần khi chạy thật cho khách”', 'Bật ngay từ dự án học')}
            </Cot>
          </Scene>

          {/* 18 áp dụng */}
          <Scene from={st(18)} to={en(18)}>
            <Giua a={st(18) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Câu hỏi nghiệp vụ là của bạn', at(18, 'câu')], ['2', 'Ghi quyết định vào PLAN.md', at(18, 'ghi')], ['3', 'Đọc test trước khi commit', at(18, 'đọc')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 19 đến lượt bạn */}
          <Scene from={st(19)} to={en(19)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Viết issue cho dự án của bạn', 'Có tiêu chí hoàn thành', at(19, 'một')], ['Đi ba bước đầu', 'CLAUDE.md · Plan · test đỏ rồi commit', at(19, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(19, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={40} c={U.teal}>Bài sau: Từ issue đến pull request (phần hai), cài đặt, review và mở pull request</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(19, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh lần chạy thật lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
