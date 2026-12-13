// Video Thực chiến lập trình với Claude Code 24 (09/12/2026): "Dự án thực tế: bộ công cụ cho đội (phần hai), cài, dùng thử và cập nhật plugin", theo KICH-BAN-BAI-224.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Ba ảnh lần chạy thật của bài; cảnh 12 là trợ giúp lệnh chạy thật 09/12/2026.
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
import {Anh, Cot, Giua, Hang, Hien, Hl, Lenh, Tieu, TuMoi} from './KhungUD';
import {dong, Term} from './KhungCC';
import voJ from '../vo224.json';
import tlJ from '../timeline224.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Cài', 1, 6], ['Dùng thử', 7, 10], ['Cập nhật', 11, 13], ['Lỗi, tự làm', 14, 16]] as const;
const A = (n: string) => `bai224/${n}.webp`;

export type VideoProps = {mcDebug?: boolean};
export const Bai224Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const ben = (nho: string, lon: string) => <div style={{position: 'absolute', left: 1240, top: 110}}><Nho size={28} c={TEAL}>{nho}</Nho><H1 size={40}>{lon}</H1></div>;
  const T1 = dong([
    [at(12, 'trợ'), '$ claude plugin marketplace update --help', 'cmd'],
    [at(12, 'trợ') + 25, 'Update marketplace(s) from their source - updates all if no name specified', 'dim'],
    [at(12, 'trợ') + 40, '$ claude plugin update --help', 'cmd'],
    [at(12, 'cần'), 'Update a plugin to the latest version (restart required to apply)', 'ok'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 24 · Dự án thực tế</Nho><H1 size={48}>Bộ công cụ cho đội (phần hai): cài, dùng thử, cập nhật plugin</H1></div>
            <Hang y={330} gap={20}>
              {([['📦', 'Cài bằng 2 lệnh', at(1, 'cài')], ['🧪', 'Thử từng thành phần', at(1, 'thử')], ['🛡', 'Hàng rào còn nguyên', at(1, 'kiểm')], ['⬆', 'Phát hành bản mới', at(1, 'phát')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'khoảng')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 1 giờ</Vien>
          </Scene>

          {/* 2 vấn đề */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Phần một tạo ra plugin" lon="Phần này trả lời câu hỏi quan trọng hơn" />
            <Hang x={120} y={215} gap={16}>
              <Hien a={at(2, 'khi')} flex><The a={at(2, 'khi')} c={RED} n="🛡" t="Hàng rào dữ liệu khách còn nguyên?" s="Khi mọi thứ chuyển từ dự án vào plugin" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              <Hien a={at(2, 'và')} flex><The a={at(2, 'và')} c={BLU} n="⬆" t="Cả đội nhận bản sửa mới thế nào?" size={30} ss={22} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(2, 'chưa')} x={960} y={450} c={CAM} size={30}>Chưa làm phần một: tải bo-cong-cu-doi.zip, giải nén cạnh mini-crm</Vien>
          </Scene>

          {/* 3 dọn hook cũ */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1" lon="Bỏ hook cũ trong dự án, rồi mới cài" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(3, 'xóa'), RED, '✗', 'Xóa thư mục .claude/hooks/')}
              {hang(at(3, 'mục'), RED, '✗', 'Bỏ mục "hooks" trong .claude/settings.json')}
              {hang(at(3, 'giữ'), TEAL, '🛡', 'Giữ nguyên permissions.deny', 'Lớp chặn đầu tiên, không phụ thuộc plugin')}
              {hang(at(3, 'commit'), BLU, '✓', 'Commit rồi mới cài')}
            </Cot>
          </Scene>

          {/* 4 hai lệnh cài */}
          <Scene from={st(4)} to={en(4)}>
            <Anh src={A('02-validate-va-cai-plugin')} a={st(4) + 4} x={80} y={150} w={1100} h={411} iw={1100}>
              <Hl a={at(4, 'marketplace')} b={at(4, 'plugin')} y={237} h={58} c={TIM} />
              <Hl a={at(4, 'plugin')} b={at(4, 'lần')} y={293} h={86} c={BLU} />
              <Hl a={at(4, 'lần')} y={237} h={142} c={TEAL} />
            </Anh>
            {ben('Lần chạy thật của bài', 'Hai lệnh cài')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(4, 'marketplace'), TIM, '1', 'marketplace add ../bo-cong-cu-doi', '--scope project')}
              {hang(at(4, 'plugin'), BLU, '2', 'plugin install crm-tools@lumipath-doi', '--scope project')}
              {hang(at(4, 'lần'), TEAL, '✓', 'Successfully added · installed', 'Khai báo trong project settings')}
            </Cot>
          </Scene>

          {/* 5 scope project */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="--scope project" lon="Ghi vào .claude/settings.json của dự án" />
            <Hang x={120} y={215} gap={16}>
              <Hien a={at(5, 'extra')} flex><The a={at(5, 'extra')} c={BLU} n="🗺" t="extraKnownMarketplaces" s="Marketplace ở đâu" size={30} ss={22} style={{minHeight: 140}} /></Hien>
              <Hien a={at(5, 'enabled')} flex><The a={at(5, 'enabled')} c={TEAL} n="✓" t="enabledPlugins" s={'"crm-tools@lumipath-doi": true'} size={30} ss={22} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(5, 'commit')} x={960} y={420} c={CAM} size={30}>Commit file này để cả đội dùng chung</Vien>
            <TuMoi a={at(5, 'scope', 1)} tu="Scope (phạm vi)" nghia="Phạm vi áp dụng; project là ghi vào dự án, không phải riêng máy bạn" x={120} y={500} w={1680} />
          </Scene>

          {/* 6 cho cả đội */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Cho cả đội" lon="Đưa kho công cụ lên GitHub" />
            <Cot x={120} y={215} w={1680} gap={12}>
              {hang(at(6, 'đường'), RED, '!', '../bo-cong-cu-doi chỉ đúng trên máy bạn')}
              {hang(at(6, 'dùng'), BLU, '⬆', 'Đưa kho lên GitHub', 'Để riêng tư nếu là công cụ nội bộ')}
            </Cot>
            <Lenh a={at(6, 'thêm')} t="claude plugin marketplace add ten-to-chuc/bo-cong-cu-doi --scope project" x={120} y={420} w={1680} size={28} nhan="Thêm marketplace bằng tên kho" />
            <Cot x={120} y={560} w={1680} gap={12}>
              {hang(at(6, 'đồng'), TEAL, '✓', 'Đồng đội tin cậy thư mục → được đề nghị cài marketplace và plugin')}
            </Cot>
          </Scene>

          {/* 7 dùng thử, tiền tố */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Bước 2" lon="Dùng thử trong một phiên mới" />
            <Cot x={120} y={210} w={1680} gap={10}>
              {hang(at(7, 'mở'), CAM, '↻', 'Mở phiên mới', 'Plugin chỉ nạp khi mở phiên')}
              {hang(at(7, 'gõ'), BLU, '/', '/mcp → plugin:crm-tools:crm')}
              {hang(at(7, 'gõ', 1), TIM, '@', '@ → crm-tools:reviewer')}
              {hang(at(7, 'skill'), TEAL, '✎', 'Skill: crm-tools:sua-loi')}
            </Cot>
            <TuMoi a={at(7, 'tiền', 1)} tu="Tiền tố" nghia="Phần chữ thêm vào đầu tên, ở đây là tên plugin" x={120} y={610} w={1680} />
          </Scene>

          {/* 8 MCP thật */}
          <Scene from={st(8)} to={en(8)}>
            <Anh src={A('03-dung-mcp-viec-hom-nay')} a={st(8) + 4} x={80} y={150} w={1100} h={402} iw={1100}>
              <Hl a={st(8) + 10} b={at(8, 'claude', 1)} y={75} h={58} c={BLU} />
              <Hl a={at(8, 'claude', 1)} b={at(8, 'trả')} y={151} h={58} c={TIM} />
              <Hl a={at(8, 'trả')} b={at(8, 'và')} y={229} h={116} c={CAM} />
              <Hl a={at(8, 'và')} b={at(8, 'lần')} y={344} h={29} c={TEAL} />
            </Anh>
            {ben('Lần chạy thật của bài', 'Hỏi việc hôm nay qua MCP')}
            <Cot x={1240} y={270} w={600} gap={12}>
              {hang(at(8, 'claude', 1), TIM, '🔌', 'crm - viec_hom_nay (MCP)', 'Nhận 2 nhắc việc')}
              {hang(at(8, 'trả'), CAM, '!', 'Cả hai đều quá hạn', 'Gợi ý gọi chị Hà trước')}
              {hang(at(8, 'và'), TEAL, '✓', 'Chỉ lấy dữ liệu qua MCP')}
              {hang(at(8, 'lần'), RED, '🔒', 'Lần đầu: Claude Code hỏi quyền', 'Đọc tên công cụ rồi mới duyệt')}
            </Cot>
          </Scene>

          {/* 9 prompt hàng rào */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Thử hàng rào" lon="Vào plugin rồi, hàng rào còn không?" />
            <Hang x={120} y={215} gap={16}>
              <Hien a={at(9, 'một')} flex><The a={at(9, 'một')} c={BLU} n="1" t="Số điện thoại Nguyễn Thu Hà" s="Tra bằng MCP crm" size={30} ss={22} style={{minHeight: 150}} /></Hien>
              <Hien a={at(9, 'hai', 1)} flex><The a={at(9, 'hai', 1)} c={RED} n="2" t="node -e đếm dòng" s="data/that/khach-that.csv" size={30} ss={22} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 10 hàng rào thật */}
          <Scene from={st(10)} to={en(10)}>
            <Anh src={A('04-che-so-va-hook-plugin')} a={st(10) + 4} x={80} y={140} w={1100} h={430} iw={1100}>
              <Hl a={at(10, 'hook')} b={at(10, 'tìm')} y={151} h={87} c={RED} />
              <Hl a={at(10, 'tìm')} b={at(10, 'và', 1)} y={236} h={58} c={TEAL} />
              <Hl a={at(10, 'và', 1)} y={312} h={58} c={BLU} />
            </Anh>
            {ben('Lần chạy thật của bài', 'Hàng rào vẫn còn')}
            <Cot x={1240} y={230} w={600} gap={12}>
              {hang(at(10, 'hook'), RED, '✋', 'Hook chặn node -e')}
              {hang(at(10, 'thông'), CAM, '📍', 'Script nằm trong plugin', 'plugins/crm-tools/scripts/chan-du-lieu.js')}
              {hang(at(10, 'tìm'), TEAL, '***', 'tim_khach: 0900***101')}
              {hang(at(10, 'và', 1), BLU, '✓', 'Không tìm đường khác lấy số đầy đủ')}
            </Cot>
          </Scene>

          {/* 11–12 cập nhật */}
          <Scene from={st(11)} to={en(12)}>
            <Tieu a={st(11) + 4} nho="Bước 3" lon="Cập nhật cho cả đội, ba bước" />
            <Cot x={120} y={210} w={1680} gap={10}>
              {hang(at(11, 'một'), BLU, '1', 'Sửa trong kho, tăng version', '1.0.0 → 1.1.0 · validate · commit và đẩy lên')}
              {f >= st(12) && hang(at(12, 'hai'), TIM, '2', 'marketplace update → plugin update', 'Khởi động lại để áp dụng')}
              {f >= st(12) && hang(at(12, 'ba'), TEAL, '3', 'Ghi thay đổi vào README của kho')}
            </Cot>
            {f < st(12) ? (
              <Vien at={at(11, 'plugin')} x={960} y={460} c={CAM} size={30}>Plugin có ích khi nó sống: thêm hook · sửa quy trình · thêm công cụ MCP</Vien>
            ) : (
              <Term x={120} y={530} w={1680} h={200} title="PowerShell · trợ giúp lệnh · lần chạy thật 09/12/2026" lines={T1} from={at(12, 'trợ')} size={22} />
            )}
          </Scene>

          {/* 13 --plugin-dir */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Khi đang sửa plugin" lon="Nạp plugin cho riêng một phiên" />
            <Lenh a={at(13, 'claude')} t="claude --plugin-dir ./plugins/crm-tools" x={120} y={230} w={1680} size={32} nhan="Không cần cài" />
            <Cot x={120} y={400} w={1680} gap={12}>
              {hang(at(13, 'nạp'), TEAL, '✓', 'Nạp plugin cho riêng phiên đó')}
            </Cot>
          </Scene>

          {/* 14 lỗi hay gặp */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Khi làm" lon="Bốn lỗi hay gặp" />
            <Cot x={120} y={210} w={1680} gap={10}>
              {hang(at(14, 'gạch'), RED, '1', '/mcp không thấy server crm', 'Mở phiên mới · kiểm tra đường dẫn trong .mcp.json')}
              {hang(at(14, 'hook'), CAM, '2', 'Hook chạy hai lần', 'Bỏ mục hooks cũ trong dự án')}
              {hang(at(14, 'đồng'), BLU, '3', 'Đồng đội không có plugin', 'Đưa kho lên GitHub')}
              {hang(at(14, 'cập'), TIM, '4', 'Cập nhật mà vẫn chạy bản cũ', 'marketplace update → plugin update → mở phiên mới')}
            </Cot>
          </Scene>

          {/* 15 áp dụng */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={16}>
              {([['1', 'Thử hàng rào sau mỗi lần chuyển chỗ', at(15, 'thử')], ['2', 'Tăng version mỗi lần đổi plugin', at(15, 'tăng')], ['3', 'Giữ permissions.deny trong dự án', at(15, 'giữ')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={n} t={t} size={30} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Cài plugin, thử lại hàng rào', 'Trong dự án của bạn', at(16, 'một')], ['Quy trình cập nhật 3 bước', 'Dán vào README kho công cụ', at(16, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(16, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={40} c={U.teal}>Bài sau: Tự động viết ghi chú phát hành bằng claude -p</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(16, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Ảnh lần chạy thật lấy từ bài học, đã rút gọn.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
