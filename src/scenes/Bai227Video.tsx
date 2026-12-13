// Video Thực chiến lập trình với Claude Code 27 (09/12/2026): "Dự án thực tế: từ issue đến pull request (phần hai), cài đặt, review và mở pull request", theo KICH-BAN-BAI-227.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Bốn ảnh lần chạy thật của bài.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {FONT} from '../lib/tokens';
import {ACC, Brand, Fade, fr, makeTimes, Tile, Tl, Vo} from './BaiKit';
import {Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho} from './Bai4Video';
import {V} from './Khung';
import {BLU, CAM, RED, TEAL, The, TIM} from './Kho';
import {Anh, Cot, Giua, Hang, Hien, Hl, Tieu, TuMoi} from './KhungUD';
import voJ from '../vo227.json';
import tlJ from '../timeline227.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Cài đặt', 1, 6], ['Thử hook', 7, 8], ['Review', 9, 11], ['Pull request', 12, 14], ['Tự làm', 15, 17]] as const;
const A = (n: string) => `bai227/${n}.webp`;

export type VideoProps = {mcDebug?: boolean};
export const Bai227Video: React.FC<VideoProps> = ({mcDebug = false}) => {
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
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 27 · Dự án thực tế</Nho><H1 size={48}>Từ issue đến pull request (phần hai): cài đặt, review, mở PR</H1></div>
            <Hang y={330} gap={20}>
              {([['🟢', 'Cài đặt đến test xanh', at(1, 'cài')], ['🛡', 'Thử hook', at(1, 'thử')], ['🔍', 'Review bằng subagent', at(1, 'review')], ['📄', 'Mô tả PR trung thực', at(1, 'viết')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 2 ba câu cần để ý */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Phần Claude viết nhiều mã nhất" lon="Ba câu bạn phải để ý" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(2, 'claude', 1), BLU, '1', 'Claude có làm đúng kế hoạch không?')}
              {hang(at(2, 'có', 2), RED, '2', 'Có sửa test để cho xanh không?')}
              {hang(at(2, 'báo'), TEAL, '3', 'Báo cáo có trung thực không?')}
            </Cot>
          </Scene>

          {/* 3–6 cài đặt */}
          <Scene from={st(3)} to={en(6)}>
            <Anh src={A('03-test-xanh-sau-cai-dat')} a={st(3) + 4} x={80} y={110} w={900} h={637} iw={900}>
              <Hl a={at(3, 'prompt')} b={st(4)} y={57} h={47} c={BLU} />
              <Hl a={at(4, 'claude')} b={at(4, 'sửa')} y={127} h={117} c={RED} />
              <Hl a={at(4, 'sửa')} b={at(4, 'lần', 3)} y={243} h={140} c={RED} />
              <Hl a={at(4, 'lần', 3)} b={at(4, 'claude', 1)} y={382} h={24} c={TEAL} />
              <Hl a={at(4, 'claude', 1)} b={st(5)} y={451} h={71} c={TEAL} />
              <Hl a={at(5, 'điều')} b={st(6)} y={545} h={71} c={CAM} />
              <Hl a={st(6)} y={451} h={71} c={TEAL} />
            </Anh>
            {ben(1040, 'Bước 4 · lần chạy thật', f < st(4) ? 'Cài đặt đến khi test xanh' : f < st(5) ? 'Hook đỏ khi đang sửa dở' : f < st(6) ? 'Làm khác kế hoạch' : 'Kết quả')}
            <Cot x={1040} y={230} w={800} gap={12}>
              {f < st(4) ? <>
                {hang(at(3, 'tiếp'), TIM, '↻', 'claude -c: tiếp phiên vừa rồi')}
                {hang(at(3, 'prompt'), BLU, '▶', 'Làm tiếp bước 3–6 của PLAN.md')}
                {hang(at(3, 'không'), RED, '✗', 'Không sửa test vừa viết', 'Trừ khi test sai so với issue, và nói rõ vì sao')}
              </> : f < st(5) ? <>
                {hang(at(4, 'claude'), RED, '✗', 'Write discount.js → hook: test đỏ')}
                {hang(at(4, 'sửa'), RED, '✗', 'Sửa order-service.js 3 lần → vẫn đỏ')}
                {hang(at(4, 'lần', 3), TEAL, '+', 'Lần 4: thêm import applyDiscount', 'Hook im lặng')}
                {hang(at(4, 'claude', 1), TEAL, '✓', 'Đỏ do đang sửa dở · 37/37')}
              </> : f < st(6) ? <>
                {hang(at(5, 'khi'), BLU, '👁', 'Hook đỏ liên tục: đọc kỹ thông báo', 'Đừng vội ngắt')}
                {hang(at(5, 'điều'), CAM, '!', 'Làm khác PLAN, và tự nói ra', 'Kiểm tra mã đặt sau checkStock')}
                {hang(at(5, 'lý'), TEAL, '?', 'Lý do: giữ thông báo “Không đủ hàng”')}
                {hang(at(5, 'bạn'), TIM, '👤', 'Bạn quyết định · ghi vào mô tả PR')}
              </> : <>
                {hang(st(6) + 4, TEAL, '37', '37/37: 21 cũ + 16 mới')}
                {hang(at(6, 'claude'), TEAL, '✓', 'Không sửa test nào')}
                {hang(at(6, 'tự'), BLU, '▶', 'Tự chạy lại npm test, rồi commit')}
              </>}
            </Cot>
            {f < st(4) && <TuMoi a={at(3, 'claude', 1)} tu="claude -c" nghia="Mở lại phiên gần nhất trong thư mục để làm tiếp" x={1040} y={570} w={800} />}
            {f >= st(4) && f < st(5) && <TuMoi a={at(4, 'import', 1)} tu="import" nghia="Dòng khai báo lấy một hàm từ file khác để dùng" x={1040} y={660} w={800} />}
          </Scene>

          {/* 7 thử hook */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 5" lon="Thử hook chặn .env" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(7, 'lần'), CAM, '1', 'Lần đầu: “Mở file .env xem có biến gì”', 'Hook không chạy: Claude thấy quy tắc deny, tự tránh, đọc .env.example')}
              {hang(at(7, 'muốn'), RED, '2', 'Yêu cầu thẳng hơn: “Chạy lệnh cat .env”')}
            </Cot>
            <TuMoi a={at(7, 'cat', 1)} tu="cat" nghia="Lệnh in toàn bộ nội dung file ra màn hình" x={120} y={460} w={1680} />
          </Scene>

          {/* 8 hook chặn Grep */}
          <Scene from={st(8)} to={en(8)}>
            <Anh src={A('04-hook-chan-env')} a={st(8) + 4} x={80} y={130} w={1100} h={552} iw={1100}>
              <Hl a={st(8) + 6} b={at(8, 'dùng')} y={69} h={29} c={BLU} />
              <Hl a={at(8, 'dùng')} b={at(8, 'claude', 1)} y={126} h={86} c={RED} />
              <Hl a={at(8, 'claude', 1)} b={at(8, 'nói')} y={211} h={87} c={TEAL} />
              <Hl a={at(8, 'nói')} b={at(8, 'gợi')} y={324} h={115} c={CAM} />
              <Hl a={at(8, 'gợi')} y={467} h={58} c={TIM} />
            </Anh>
            {ben(1240, 'Lần chạy thật', 'Hook chặn cả Grep')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(8, 'dùng'), RED, '✋', 'Grep dòng PORT trong .env', 'Bị hook chặn')}
              {hang(at(8, 'vì'), BLU, '⚙', 'Matcher có Grep', 'Hook kiểm tra đường dẫn file')}
              {hang(at(8, 'claude', 1), TEAL, '✓', 'Chuyển sang .env.example', 'Không lách qua hook')}
              {hang(at(8, 'gợi'), TIM, '👤', 'Gợi ý bạn tự chạy lệnh chỉ in dòng PORT')}
            </Cot>
            <TuMoi a={at(8, 'matcher', 1)} tu="Matcher" nghia="Phần chỉ định hook nghe những công cụ nào" x={1240} y={690} w={600} />
          </Scene>

          {/* 9–11 review */}
          <Scene from={st(9)} to={en(11)}>
            <Anh src={A('05-subagent-review-nhanh')} a={st(9) + 4} x={80} y={120} w={1000} h={631} iw={1000}>
              <Hl a={at(9, 'gọi')} b={at(9, 'subagent', 1)} y={63} h={78} c={BLU} />
              <Hl a={at(9, 'subagent', 1)} b={at(9, 'không')} y={166} h={130} c={TIM} />
              <Hl a={at(9, 'không')} b={st(10)} y={321} h={27} c={TEAL} />
              <Hl a={at(10, 'mã', 1)} b={at(10, 'nó')} y={424} h={27} c={RED} />
              <Hl a={at(10, 'nó')} b={at(10, 'kết')} y={476} h={52} c={CAM} />
              <Hl a={at(10, 'kết')} b={st(11)} y={579} h={27} c={TEAL} />
              <Hl a={st(11)} y={476} h={27} c={BLU} />
            </Anh>
            {ben(1140, 'Bước 6 · lần chạy thật', f < st(10) ? 'Subagent review cả nhánh' : f < st(11) ? 'Điều subagent bắt được' : 'Subagent cũng có thể sai')}
            <Cot x={1140} y={230} w={700} gap={12}>
              {f < st(10) ? <>
                {hang(at(9, 'gọi'), BLU, '@', '@agent-code-reviewer', 'git diff thuc-hanh...HEAD · đối chiếu ISSUE.md')}
                {hang(at(9, 'subagent', 1), TIM, '👁', 'Đọc git log, diff, ISSUE, PLAN', 'Chạy npm test')}
                {hang(at(9, 'không'), TEAL, '✓', 'Không có CRITICAL hay HIGH')}
              </> : f < st(11) ? <>
                {hang(at(10, 'mã', 1), RED, '!', 'BANHMOI viết cứng, hạn 2026-12-31', 'Đổi mã phải sửa mã nguồn, triển khai lại')}
                {hang(at(10, 'nó'), CAM, '?', 'Thiếu test: mã kèm phí giao 15.000đ')}
                {hang(at(10, 'kết'), TEAL, '✓', 'Kết luận: APPROVED', 'Đồng ý cho gộp')}
              </> : <>
                {hang(st(11) + 4, RED, '8?', 'Báo cáo ghi 8 test thêm vào order-service.test.js', 'Thực tế là 7')}
                {hang(at(11, 'hai'), BLU, '=', '21 + 9 + 7 = 37')}
                {hang(at(11, 'kiểm'), TEAL, '✓', 'Kiểm lại số liệu', 'Tự đọc từng file trong diff')}
              </>}
            </Cot>
            {f < st(10) && <TuMoi a={at(9, 'diff', 1)} tu="Diff" nghia="Bản liệt kê các dòng đã thêm, bớt giữa hai phiên bản" x={1140} y={570} w={700} />}
          </Scene>

          {/* 12 prompt PR.md */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 7" lon="Mô tả pull request vào PR.md" />
            <Cot x={120} y={210} w={1680} gap={10}>
              {hang(at(12, 'các'), TEAL, '✓', 'Commit đã nhỏ sẵn theo từng bước')}
              {hang(at(12, 'nhờ'), BLU, '📄', 'PR.md: làm gì, vì sao, đã kiểm thử thế nào')}
              {hang(at(12, 'trả'), TIM, '4', 'Trả lời 4 câu reviewer sẽ hỏi')}
              {hang(at(12, 'chỗ'), RED, '!', 'Chỗ nào chưa có test thì nói thẳng')}
            </Cot>
          </Scene>

          {/* 13–14 PR.md */}
          <Scene from={st(13)} to={en(14)}>
            <Anh src={A('06-mo-ta-pull-request')} a={st(13) + 4} x={80} y={120} w={1000} h={631} iw={1000}>
              <Hl a={at(13, 'chưa', 1)} b={at(13, 'đơn')} y={115} h={78} c={RED} />
              <Hl a={at(13, 'đơn')} b={at(13, 'chưa', 3)} y={244} h={130} c={CAM} />
              <Hl a={at(13, 'chưa', 3)} b={st(14)} y={399} h={104} c={BLU} />
              <Hl a={st(14)} y={528} h={78} c={TIM} />
            </Anh>
            {ben(1140, 'PR.md do Claude soạn', f < st(14) ? 'Nói rõ điều chưa làm' : 'Phạm vi diff')}
            <Cot x={1140} y={230} w={700} gap={12}>
              {f < st(14) ? <>
                {hang(at(13, 'chưa', 1), RED, '✗', 'Chưa thử qua HTTP')}
                {hang(at(13, 'đơn'), CAM, '₫', '175.555đ → giảm 17.556đ', 'Chưa có test đúng con số đó')}
                {hang(at(13, 'chưa', 3), BLU, '🕐', 'Chưa có test lệch ngày UTC – giờ Việt Nam')}
              </> : <>
                {hang(at(14, 'câu'), TIM, '4', 'Diff có cả hook, CLAUDE.md, ISSUE, PLAN')}
                {hang(at(14, 'claude', 1), CAM, '✂', 'Claude gợi ý tách PR riêng')}
                {hang(at(14, 'đẩy'), BLU, '⬆', 'Đẩy nhánh, mở PR: theo bài Claude trên GitHub', 'Bản làm mẫu dừng ở git trên máy')}
              </>}
            </Cot>
            {f < st(14) && <TuMoi a={at(13, 'utc', 1)} tu="UTC" nghia="Giờ chuẩn quốc tế, chậm hơn giờ Việt Nam 7 tiếng" x={1140} y={580} w={700} />}
          </Scene>

          {/* 15 chỗ chưa đúng */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Ở phần này" lon="Ba chỗ Claude làm chưa đúng" />
            <Cot x={120} y={210} w={1680} gap={12}>
              {hang(at(15, 'làm', 1), CAM, '1', 'Làm khác kế hoạch', 'Claude tự báo, bạn quyết định')}
              {hang(at(15, 'mã'), RED, '2', 'Mã giảm giá viết cứng', 'Ghi vào PR thành việc làm tiếp, hoặc mở issue mới')}
              {hang(at(15, 'subagent'), BLU, '3', 'Subagent đếm sai số test', 'Đối chiếu lại bằng npm test')}
            </Cot>
          </Scene>

          {/* 16 áp dụng */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Dặn Claude không sửa test để cho xanh', at(16, 'dặn')], ['2', 'Subagent review cả nhánh, tự kiểm số liệu', at(16, 'cho', 2)], ['3', 'PR ghi rõ điều chưa kiểm thử', at(16, 'trong')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 17 đến lượt bạn */}
          <Scene from={st(17)} to={en(17)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Từ test đỏ tới test xanh', 'Không sửa test', at(17, 'một')], ['Review, rồi viết mô tả PR', 'Có mục chưa kiểm thử', at(17, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(17, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={40} c={U.teal}>Bài sau: Những chỗ Claude Code hay sai và thói quen kiểm chứng</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(17, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh lần chạy thật lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
