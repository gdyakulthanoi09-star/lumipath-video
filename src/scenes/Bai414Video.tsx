// Video Làm website trên Desktop 14 (09/12/2026): "Lưu từng phiên bản website bằng GitHub Desktop", theo KICH-BAN-BAI-414.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm để canh mốc. Màn hình GitHub cần đăng nhập nên dựng bằng thẻ.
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
import voJ from '../vo414.json';
import tlJ from '../timeline414.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Khái niệm', 1, 3], ['Tài khoản', 4, 5], ['.gitignore', 6, 8], ['Kho, Publish', 9, 11], ['Hằng ngày', 12, 15], ['Tự làm', 16, 18]] as const;

const Y = '#f2c94c';

// GitHub Desktop minh họa: cột trái Changes/History, ô Summary, nút Commit
const GhDesktop: React.FC<{a: number; files: string[]; tom?: string; hi?: 'commit' | 'push' | 'history' | 'publish'; x?: number; y?: number; w?: number}> = ({a, files, tom, hi, x = 160, y = 200, w = 1000}) => {
  const f = useCurrentFrame();
  const nut = (t: string, on: boolean) => <span style={{padding: '8px 16px', borderRadius: 8, background: on ? BLU : '#eef1f5', color: on ? '#fff' : '#5b6475', fontFamily: FONT, fontSize: 22, fontWeight: 800}}>{t}</span>;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: V(f, a)}}>
      <div style={{...card, padding: 0, overflow: 'hidden'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', background: '#24292f', color: '#fff', fontFamily: FONT, fontSize: 22, fontWeight: 700}}>
          <span>📁 tiem-hoa · main</span>
          <span>{nut(hi === 'publish' ? 'Publish repository' : 'Push origin', hi === 'push' || hi === 'publish')}</span>
        </div>
        <div style={{display: 'flex'}}>
          <div style={{width: 420, borderRight: '2px solid #e7ebf0'}}>
            <div style={{display: 'flex'}}>
              <div style={{flex: 1, padding: '10px 0', textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: hi === 'history' ? '#9aa3b2' : BLU, borderBottom: `4px solid ${hi === 'history' ? 'transparent' : BLU}`}}>Changes</div>
              <div style={{flex: 1, padding: '10px 0', textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 800, color: hi === 'history' ? BLU : '#9aa3b2', borderBottom: `4px solid ${hi === 'history' ? BLU : 'transparent'}`}}>History</div>
            </div>
            <div style={{minHeight: 160}}>
              {files.map(n => <div key={n} style={{padding: '8px 16px', fontFamily: 'monospace', fontSize: 22, color: U.ink, borderBottom: '1px solid #f0f2f5'}}>{hi === 'history' ? '● ' : '☑ '}{n}</div>)}
            </div>
            {hi !== 'history' && <div style={{padding: 14, borderTop: '2px solid #e7ebf0'}}>
              <div style={{padding: '8px 12px', borderRadius: 6, border: '2px solid #c9d1dc', fontFamily: FONT, fontSize: 22, color: tom ? U.ink : '#9aa3b2'}}>{tom || 'Summary (required)'}</div>
              <div style={{marginTop: 10, padding: '10px 0', textAlign: 'center', borderRadius: 6, background: hi === 'commit' ? BLU : '#9fc3ee', color: '#fff', fontFamily: FONT, fontSize: 22, fontWeight: 800}}>Commit to main</div>
            </div>}
          </div>
          <div style={{flex: 1, padding: 20, fontFamily: FONT, fontSize: 22, color: '#9aa3b2'}}>Hình minh họa dựng lại</div>
        </div>
      </div>
    </div>
  );
};

export type VideoProps = {mcDebug?: boolean};
export const Bai414Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 14 · Làm website với Claude Code trên Desktop</Nho><H1 size={60}>Lưu từng phiên bản bằng GitHub Desktop</H1></div>
            <div style={{position: 'absolute', left: 120, top: 270}}><Dau a={at(1, 'đã')} c={BLU} size={34}>🔒 Đã tách website vào thư mục public</Dau></div>
            <Hang y={390} gap={24}>
              <Hien a={at(1, 'lưu')} flex><The a={at(1, 'lưu')} c={TEAL} n="💾" t="Lưu từng phiên bản, quay lại được" size={32} style={{minHeight: 130}} /></Hien>
              <Hien a={at(1, 'chỉ')} flex><The a={at(1, 'chỉ')} c={TIM} n="🖱️" t="Chỉ bấm chuột, không gõ lệnh" size={32} style={{minHeight: 130}} /></Hien>
            </Hang>
            <Vien at={at(1, 'trong')} x={960} y={620} c={BLU} size={32}>Khoảng 35 phút</Vien>
          </Scene>

          {/* 2 lưu game */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Xin đừng bỏ qua" lon="Git như nút lưu game" />
            <Vien at={at(2, 'git', 1)} x={960} y={225} c={TEAL} size={30}>Dám để Claude thử việc lớn, vì luôn có đường lùi</Vien>
            <div style={{position: 'absolute', left: 160, right: 160, top: 330, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20}}>
              {['Mốc 1', 'Mốc 2', 'Mốc 3', '💥'].map((m, i) => (
                <React.Fragment key={m}>
                  {i > 0 && <span style={{fontFamily: FONT, fontSize: 40, color: '#c9d1dc', opacity: V(f, at(2, 'mỗi') + i * 15)}}>→</span>}
                  <span style={{padding: '22px 34px', borderRadius: 16, background: i === 3 ? '#fdecec' : '#fff', border: `4px solid ${i === 3 ? RED : TEAL}`, fontFamily: FONT, fontSize: 36, fontWeight: 800, color: i === 3 ? RED : TEAL, opacity: V(f, at(2, 'mỗi') + i * 15)}}>{m}</span>
                </React.Fragment>
              ))}
            </div>
            <Vien at={at(2, 'hỏng')} x={960} y={520} c={RED} size={30}>Hỏng thì quay về mốc trước</Vien>
            <TuMoi a={at(2, 'git', 2)} tu="Git" nghia="Công cụ lưu từng mốc của thư mục dự án, quay lại được khi cần" x={160} y={600} w={1600} />
          </Scene>

          {/* 3 ba khái niệm */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Không cần biết thêm" lon="Ba khái niệm là đủ" />
            <Cot x={160} y={200} w={1600} gap={14}>
              {([['Commit', 'Một lần “lưu game”, kèm lời ghi chú', at(3, 'commit')], ['Repository (kho)', 'Thư mục dự án + toàn bộ các mốc đã lưu', at(3, 'repository')], ['GitHub', 'Nơi cất kho trên mạng, không phụ thuộc một máy', at(3, 'github')], ['GitHub Desktop', 'Ứng dụng miễn phí, có sẵn nút bấm cho các việc này', at(3, 'github', 1)]] as const).map(([p, q, a], i) => (
                <Hien key={p} a={a}><div style={{...card, display: 'flex', alignItems: 'center', gap: 24, padding: '20px 28px', borderLeft: `8px solid ${ACC[i]}`}}>
                  <span style={{width: 380, fontFamily: FONT, fontSize: 34, fontWeight: 800, color: ACC[i]}}>{p}</span>
                  <span style={{flex: 1, fontFamily: FONT, fontSize: 29, fontWeight: 600, color: U.ink}}>{q}</span>
                </div></Hien>
              ))}
            </Cot>
          </Scene>

          {/* 4 tài khoản */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1 · github.com/signup" lon="Tạo tài khoản GitHub" />
            <Cot x={160} y={200} w={1600} gap={12}>
              <Hien a={at(4, 'điền')}><The a={at(4, 'điền')} c={BLU} n="✉️" t="Email dùng lâu dài, mật khẩu" size={30} /></Hien>
              <Hien a={at(4, 'tên')}><The a={at(4, 'tên')} c={TEAL} n="🏷️" t="Tên người dùng gọn, không dấu: tiemhoamocmien" s="Tên này hiện trong đường link kho" size={30} ss={26} /></Hien>
              <Hien a={at(4, 'github', 2)}><The a={at(4, 'github', 2)} c={CAM} n="🔢" t="Nhập mã xác minh GitHub gửi vào email" size={30} /></Hien>
              <Hien a={at(4, 'câu')}><The a={at(4, 'câu')} c={TIM} n="🆓" t="Câu hỏi về gói: chọn Free" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(4, 'mã')} tu="Mã xác minh" nghia="Dãy số gửi vào email để chứng minh email đó là của bạn" x={160} y={700} w={1600} />
          </Scene>

          {/* 5 cài app */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="desktop.github.com" lon="Cài GitHub Desktop" />
            <Hang x={160} y={210} gap={14}>
              {([['1', 'Tải, cài, mở ứng dụng', at(5, 'cài')], ['2', 'Đăng nhập GitHub.com → Continue With Browser', at(5, 'mở')], ['3', 'Cho phép trong trình duyệt, mở lại ứng dụng', at(5, 'cho')], ['4', 'Điền Name, Email → Finish', at(5, 'điền')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={27} style={{minHeight: 170}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(5, 'kết')} x={960} y={460} c={TEAL} size={30}>✓ Không còn nút đăng nhập</Vien>
          </Scene>

          {/* 6 gitignore là gì */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Bước 2 · trước lần lưu đầu tiên" lon="File .gitignore" />
            <Hang x={160} y={210} gap={20}>
              <Hien a={at(6, 'đây')} flex><The a={at(6, 'đây')} c={BLU} n="🚫" t="Danh sách thứ Git phải bỏ qua" size={32} style={{minHeight: 150}} /></Hien>
              <Hien a={at(6, 'phải')} flex><The a={at(6, 'phải')} c={RED} n="⏱️" t="Phải làm trước" s="File đã đưa lên thì xóa đi vẫn còn trong lịch sử" size={32} ss={26} style={{minHeight: 150}} /></Hien>
            </Hang>
            <TuMoi a={at(6, 'lịch', 1)} tu="Lịch sử" nghia="Toàn bộ các mốc đã lưu; ai mở kho cũng xem lại được" x={160} y={450} w={1600} />
          </Scene>

          {/* 7 prompt gitignore */}
          <Scene from={st(7)} to={en(7)}>
            <Tieu a={st(7) + 4} nho="Tab Code · phiên trên tiem-hoa · Manual" lon="Nhờ Claude tạo .gitignore" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 1600, opacity: V(f, at(7, 'nhờ'))}}>
              <div style={{...card, padding: '20px 30px', background: '#0f2430', fontFamily: 'monospace', fontSize: 25, lineHeight: 1.55, color: '#e6f1f5'}}>
                <div>Tạo file .gitignore ở thư mục gốc, bỏ qua:</div>
                <div style={{color: Y}}>anh-goc/, các file .env, Thumbs.db, .DS_Store và .claude/settings.local.json.</div>
                <div style={{opacity: V(f, at(7, 'rồi'))}}>Sau đó kiểm tra thư mục dự án có file nào chứa mật khẩu hoặc khóa bí mật không</div>
                <div style={{opacity: V(f, at(7, 'rồi')), color: f >= at(7, 'chỉ') ? Y : '#e6f1f5'}}>và báo lại, không in nội dung ra.</div>
              </div>
            </div>
            <TuMoi a={at(7, 'file', 3)} tu="File .env" nghia="File hay chứa mật khẩu và khóa bí mật; không bao giờ đưa lên mạng" x={160} y={480} w={1600} />
          </Scene>

          {/* 8 kết quả */}
          <Scene from={st(8)} to={en(8)}>
            <Tieu a={st(8) + 4} nho="Kiểm tra" lon="Đã có .gitignore" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(8, 'kết')}><The a={at(8, 'kết')} c={TEAL} n="✓" t="Có file .gitignore · Claude báo không có file chứa mật khẩu" size={30} /></Hien>
              <Hien a={at(8, 'thấy')}><The a={at(8, 'thấy')} c={BLU} n="👻" t="Không thấy trong File Explorer là bình thường" s="File bắt đầu bằng dấu chấm thường bị ẩn" size={30} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 9 tạo kho */}
          <Scene from={st(9)} to={en(9)}>
            <Tieu a={st(9) + 4} nho="Bước 3 · GitHub Desktop" lon="Tạo kho" />
            <Hang x={160} y={210} gap={14}>
              {([['1', 'File → Add local repository', at(9, 'trong')], ['2', 'Choose… → chọn tiem-hoa', at(9, 'bấm')], ['3', 'Bấm create a repository', at(9, 'ứng')], ['4', 'Giữ tên → Create repository', at(9, 'giữ')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a} flex><The a={a} c={ACC[i]} n={n} t={t} size={28} style={{minHeight: 150}} /></Hien>
              ))}
            </Hang>
            <TuMoi a={at(9, 'kho', 1)} tu="Kho (repository)" nghia="Thư mục dự án cùng toàn bộ các mốc đã lưu" x={160} y={430} w={1600} />
          </Scene>

          {/* 10 commit đầu */}
          <Scene from={st(10)} to={en(10)}>
            <Tieu a={st(10) + 4} nho="Bước 3 · lưu mốc đầu tiên" lon="Commit to main" />
            <GhDesktop a={at(10, 'nhìn')} files={['.gitignore', 'CLAUDE.md', 'MO-TA.md', 'public/index.html', 'public/style.css']} tom={f >= at(10, 'ghi') ? 'Lưu lần đầu' : undefined} hi={f >= at(10, 'bấm') ? 'commit' : undefined} w={1000} />
            <Cot x={1200} y={200} w={560} gap={14}>
              <Hien a={at(10, 'trước')}><The a={at(10, 'trước')} c={RED} n="⚠️" t="Không có anh-goc hay file .env" s="Có thì dừng, nhờ Claude sửa .gitignore" size={28} ss={24} /></Hien>
              <Hien a={at(10, 'tab', 1)}><The a={at(10, 'tab', 1)} c={BLU} n="🕘" t="Tab History: các mốc đã lưu" size={28} /></Hien>
            </Cot>
          </Scene>

          {/* 11 publish private */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4 · chế độ riêng tư" lon="Publish repository" />
            <div style={{position: 'absolute', left: 160, top: 200, width: 760, opacity: V(f, at(11, 'bấm'))}}>
              <div style={{...card, padding: '24px 28px'}}>
                <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: U.ink}}>Publish repository</div>
                <div style={{marginTop: 14, padding: '10px 14px', borderRadius: 6, border: '2px solid #c9d1dc', fontFamily: 'monospace', fontSize: 24}}>tiem-hoa</div>
                <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: f >= at(11, 'đánh') ? TEAL : '#5b6475'}}>
                  <span style={{width: 32, height: 32, borderRadius: 6, border: `3px solid ${f >= at(11, 'đánh') ? TEAL : '#9aa3b2'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{f >= at(11, 'đánh') ? '✓' : ''}</span>Keep this code private
                </div>
                <div style={{marginTop: 18, padding: '10px 0', textAlign: 'center', borderRadius: 6, background: BLU, color: '#fff', fontFamily: FONT, fontSize: 24, fontWeight: 800}}>Publish repository</div>
              </div>
            </div>
            <Cot x={980} y={200} w={780} gap={14}>
              <Hien a={at(11, 'website')}><The a={at(11, 'website')} c={BLU} n="🌐" t="Website vẫn công khai ở bài sau" s="Ô này chỉ giữ kín ghi chú nội bộ và lịch sử" size={28} ss={24} /></Hien>
              <Hien a={at(11, 'kết')}><The a={at(11, 'kết')} c={TEAL} n="✓" t="Trên github: nhãn Private, không có anh-goc" size={28} /></Hien>
            </Cot>
          </Scene>

          {/* 12 vòng hằng ngày */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Bước 5 · sau mỗi đợt sửa" lon="Vòng làm việc hằng ngày" />
            <GhDesktop a={at(12, 'một')} files={['public/lien-he.html', 'public/style.css']} tom={f >= at(12, 'hai') ? 'Thêm trang Liên hệ' : undefined} hi={f >= at(12, 'ba') ? 'push' : f >= at(12, 'hai') ? 'commit' : undefined} w={1000} />
            <Cot x={1200} y={200} w={560} gap={12}>
              {([['1', 'Changes: xem lướt', at(12, 'một')], ['2', 'Summary → Commit to main', at(12, 'hai')], ['3', 'Push origin', at(12, 'ba')]] as const).map(([n, t, a], i) => (
                <Hien key={n} a={a}><The a={a} c={ACC[i]} n={n} t={t} size={28} /></Hien>
              ))}
            </Cot>
            <TuMoi a={at(12, 'push', 1)} tu="Push" nghia="Gửi các mốc mới từ máy bạn lên kho trên mạng" x={160} y={640} w={1600} />
          </Scene>

          {/* 13 nguyên tắc */}
          <Scene from={st(13)} to={en(13)}>
            <Tieu a={st(13) + 4} nho="Nguyên tắc" lon="Có kết quả tốt là lưu" />
            <Hang x={160} y={210} gap={18}>
              <Hien a={at(13, 'ghi')} flex><The a={at(13, 'ghi')} c={BLU} n="✍️" t="Ghi chú nói đã làm gì" s="“sửa”, “update” không giúp gì sau 3 tháng" size={30} ss={25} style={{minHeight: 150}} /></Hien>
              <Hien a={at(13, 'trước')} flex><The a={at(13, 'trước')} c={TEAL} n="🛟" t="Trước việc lớn: Changes đã trống?" s="Trống = có mốc an toàn để quay lại" size={30} ss={25} style={{minHeight: 150}} /></Hien>
            </Hang>
          </Scene>

          {/* 14 discard */}
          <Scene from={st(14)} to={en(14)}>
            <Tieu a={st(14) + 4} nho="Sự cố 1 · chưa commit" lon="Bỏ thay đổi: Discard changes" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(14, 'chưa')}><The a={at(14, 'chưa')} c={BLU} n="🖱️" t="Tab Changes → chuột phải vào file → Discard changes…" size={30} /></Hien>
              <Hien a={at(14, 'thao')}><The a={at(14, 'thao')} c={RED} n="⚠️" t="Xóa hẳn thay đổi chưa lưu: đọc kỹ tên file" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(14, 'discard')} tu="Discard changes" nghia="Bỏ các thay đổi chưa commit, đưa file về như mốc gần nhất" x={160} y={460} w={1600} />
          </Scene>

          {/* 15 revert */}
          <Scene from={st(15)} to={en(15)}>
            <Tieu a={st(15) + 4} nho="Sự cố 2 · đã commit" lon="Đảo ngược: Revert Changes in Commit" />
            <Cot x={160} y={200} w={1600} gap={14}>
              <Hien a={at(15, 'đã')}><The a={at(15, 'đã')} c={BLU} n="🖱️" t="Tab History → chuột phải vào mốc có vấn đề → Revert Changes in Commit" size={30} /></Hien>
              <Hien a={at(15, 'git')}><The a={at(15, 'git')} c={TEAL} n="↩️" t="Git tạo mốc mới đảo ngược mốc cũ · lịch sử giữ nguyên" size={30} /></Hien>
              <Hien a={at(15, 'rồi')}><The a={at(15, 'rồi')} c={TIM} n="⬆️" t="Rồi bấm Push origin" size={30} /></Hien>
            </Cot>
            <TuMoi a={at(15, 'revert')} tu="Revert" nghia="Tạo mốc mới làm ngược lại một mốc cũ, không xóa lịch sử" x={160} y={580} w={1600} />
          </Scene>

          {/* 16 hiểu lầm */}
          <Scene from={st(16)} to={en(16)}>
            <Giua a={st(16) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={180} w={1520} gap={14}>
              <Hien a={at(16, 'private')}><The a={at(16, 'private')} c={RED} n="✗" t="“Private nghĩa là website không ai xem được”" s={f >= at(16, 'sai') ? 'Private chỉ áp dụng cho kho mã' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'xóa')}><The a={at(16, 'xóa')} c={RED} n="✗" t="“Xóa file khỏi thư mục là đã an toàn”" s={f >= at(16, 'sai', 1) ? 'Đã commit thì vẫn trong lịch sử: lỡ đưa mật khẩu lên thì đổi mật khẩu ngay' : ''} size={30} ss={25} /></Hien>
              <Hien a={at(16, 'lưu')}><The a={at(16, 'lưu')} c={RED} n="✗" t="“Lưu nhiều mốc thì rối”" s={f >= at(16, 'sai', 2) ? 'Nhiều mốc nhỏ giúp quay lại chính xác hơn' : ''} size={30} ss={25} /></Hien>
            </Cot>
          </Scene>

          {/* 17 mẹo */}
          <Scene from={st(17)} to={en(17)}>
            <Giua a={st(17) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['✅', 'Commit theo việc đã kiểm xong', 'Mỗi mốc là một trạng thái chạy tốt', TEAL, at(17, 'commit')], ['🚫', '.gitignore trước lần lưu đầu', 'Bí mật vào lịch sử thì xóa file cũng không mất', RED, at(17, 'viết')], ['✍️', 'Ghi chú cho 3 tháng sau', '“Thêm nút Zalo” tốt hơn “sửa”', BLU, at(17, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={st(17) + 4} a={a} c={c} e={e} t={t} s={s2} size={34} es={84} />
            ))}
          </Scene>

          {/* 18 đến lượt bạn */}
          <Scene from={st(18)} to={en(18)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Tài khoản + ứng dụng', 'GitHub và GitHub Desktop', at(18, 'một')], ['.gitignore + mốc đầu', 'Commit to main', at(18, 'hai')], ['Publish private', 'Kiểm nhãn Private', at(18, 'ba', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={520} />)}
            </div>
            <Fade at={at(18, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: đưa website lên mạng bằng Netlify</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(18, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập. Claude, Claude Code là sản phẩm của Anthropic. Git, GitHub, GitHub Desktop, Netlify, Zalo là thương hiệu của chủ sở hữu tương ứng.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
