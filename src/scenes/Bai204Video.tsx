// Video Thực chiến lập trình với Claude Code 4 (09/12/2026): "Chuẩn bị dự án thực hành", theo KICH-BAN-BAI-204.md.
// Khuôn từng tính năng; từ kỹ thuật có thẻ TỪ MỚI. Giọng Google tạm. Terminal bước 2–3 phát lại lần chạy thật 09/12/2026.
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
import {BLU, CAM, RED, TEAL, The, TheTo, TIM} from './Kho';
import {Anh, Cot, Giua, Hang, Hien, Hl, Lenh, Tieu, TuMoi} from './KhungUD';
import {Code, dong, Term} from './KhungCC';
import voJ from '../vo204.json';
import tlJ from '../timeline204.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Dự án mẫu', 1, 6], ['Git, nhánh', 7, 8], ['.env', 9, 9], ['Chạy test', 10, 12], ['Tự làm', 13, 16]] as const;
const A1 = 'bai204/01-npm-test-ban-dau.webp';
const CAY = ['src/server.js      máy chủ HTTP', 'src/routes/        đường dẫn API: sản phẩm, đơn hàng', 'src/services/      nghiệp vụ: giá, đơn hàng, tồn kho', 'src/lib/           hàm dùng chung', 'src/db/            lưu dữ liệu vào file JSON', 'public/            giao diện đặt bánh', 'test/              21 test (node:test)'];

export type VideoProps = {mcDebug?: boolean};
export const Bai204Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  const hang = (a: number, c: string, n: string, t: string, s?: string) => <Hien a={a}><The a={a} c={c} n={n} t={t} s={s} size={28} ss={22} style={{padding: '14px 20px'}} /></Hien>;
  const T = dong([
    [at(7, 'init'), '$ git init -b main', 'cmd'],
    [at(7, 'init') + 24, 'Initialized empty Git repository in D:/lp-chay-thu/tiem-banh-204/tiem-banh/.git/', 'out'],
    [at(7, 'add'), '$ git add -A', 'cmd'],
    [at(7, 'commit'), '$ git commit -m "Ban dau"', 'cmd'],
    [at(7, 'checkout'), '$ git checkout -b thuc-hanh', 'cmd'],
    [at(7, 'checkout') + 30, "Switched to a new branch 'thuc-hanh'", 'ok'],
    [at(8, 'git', 1), '$ git branch', 'cmd'],
    [at(8, 'git', 1) + 18, '  main', 'out'],
    [at(8, 'git', 1) + 18, '* thuc-hanh', 'ok'],
    [at(9, 'tạo'), '$ cp .env.example .env', 'cmd'],
    [at(9, 'kiểm'), '$ git check-ignore .env', 'cmd'],
    [at(9, 'lệnh', 1), '.env', 'ok'],
  ]);
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 4 · Thực chiến lập trình với Claude Code</Nho><H1 size={60}>Chuẩn bị dự án thực hành</H1></div>
            <Hang y={320} gap={16}>
              {([['🍰', 'Dự án mẫu Tiệm bánh', at(1, 'dự')], ['🌿', 'Git + nhánh thực hành', at(1, 'git')], ['🔐', 'Bảo vệ .env', at(1, 'env')], ['🧪', 'Chạy test lần đầu', at(1, 'chạy')]] as const).map(([e, t, a], i) => (
                <Hien key={t} a={a} flex><The a={a} c={ACC[i % ACC.length]} n={e} t={t} size={30} style={{minHeight: 130}} /></Hien>
              ))}
            </Hang>
            <Vien at={at(1, 'mười')} x={960} y={540} c={TEAL} size={32}>⏱️ Khoảng 15 phút</Vien>
          </Scene>

          {/* 2 sân tập */}
          <Scene from={st(2)} to={en(2)}>
            <Tieu a={st(2) + 4} nho="Vì sao dùng dự án mẫu" lon="Sân tập trước khi ra cao tốc" />
            <TheTo x={160} y={210} w={780} h={360} from={at(2, 'tập')} a={at(2, 'tập')} c={RED} e="🛣️" t="Dự án thật của công ty" s="Như tập lái trên cao tốc" size={38} es={84} />
            <TheTo x={980} y={210} w={780} h={360} from={at(2, 'dự', 1)} a={at(2, 'dự', 1)} c={TEAL} e="🏁" t="Dự án mẫu = sân tập" s="Lỗi cài sẵn, nhánh riêng, thử thoải mái" size={38} es={84} />
          </Scene>

          {/* 3 tải */}
          <Scene from={st(3)} to={en(3)}>
            <Tieu a={st(3) + 4} nho="Bước 1" lon="Tải dự án mẫu" />
            <Hang x={120} y={210} gap={18}>
              <Hien a={at(3, 'tải')} flex><The a={at(3, 'tải')} c={BLU} n="📦" t="tiem-banh.zip" s="Khoảng 18 KB" size={34} ss={26} style={{minHeight: 140}} /></Hien>
              <Hien a={at(3, 'đây')} flex><The a={at(3, 'đây')} c={TIM} n="🍰" t="Node.js thuần" s="Quản lý đơn đặt bánh" size={34} ss={26} style={{minHeight: 140}} /></Hien>
              <Hien a={at(3, 'không')} flex><The a={at(3, 'không')} c={TEAL} n="✓" t="Không cần cài thư viện" size={34} style={{minHeight: 140}} /></Hien>
            </Hang>
          </Scene>

          {/* 4 cấu trúc */}
          <Scene from={st(4)} to={en(4)}>
            <Tieu a={st(4) + 4} nho="Bước 1" lon="Cấu trúc dự án" />
            <Code x={120} y={190} w={1200} file="tiem-banh/" from={st(4) + 4} size={27} lines={CAY} hl={[[1, 1, at(4, 'server')], [2, 2, at(4, 'routes')], [3, 3, at(4, 'services')], [4, 6, at(4, 'thêm')], [7, 7, at(4, 'hai'), 'rgba(126,231,135,0.25)']]} />
            <TuMoi a={at(4, 'api', 1)} tu="API" nghia="Cổng để giao diện và máy chủ trao đổi dữ liệu" x={1360} y={300} w={440} />
          </Scene>

          {/* 5 giải nén */}
          <Scene from={st(5)} to={en(5)}>
            <Tieu a={st(5) + 4} nho="Bước 1" lon="Giải nén vào đường dẫn không dấu" />
            <Hang x={120} y={210} gap={18}>
              <Hien a={at(5, 'ví')} flex><The a={at(5, 'ví')} c={TEAL} n="✓" t="C:\projects\tiem-banh" s="~/projects/tiem-banh" size={32} ss={26} style={{minHeight: 140}} /></Hien>
              <Hien a={at(5, 'đường', 1)} flex><The a={at(5, 'đường', 1)} c={RED} n="✗" t="Đường dẫn có dấu, khoảng trắng" s="Dễ làm hỏng công cụ dòng lệnh" size={32} ss={26} style={{minHeight: 140}} /></Hien>
            </Hang>
            <Vien at={at(5, 'kết')} x={960} y={440} c={TEAL} size={30}>Kết quả đúng: có package.json, src/ và test/</Vien>
          </Scene>

          {/* 6 lỗi cài sẵn */}
          <Scene from={st(6)} to={en(6)}>
            <Tieu a={st(6) + 4} nho="Đừng sửa trước · các bài sau dùng" lon="Hai lỗi cài sẵn" />
            <TheTo x={160} y={210} w={780} h={380} from={at(6, 'một')} a={at(6, 'một')} c={RED} e="🧮" t="Tính giá combo sai" s="Mua 7 và 10 cái bị tính toàn bộ giá lẻ → 2 test đỏ" size={36} es={84} />
            <TheTo x={980} y={210} w={780} h={380} from={at(6, 'hai', 2)} a={at(6, 'hai', 2)} c={CAM} e="🔘" t="Nút “Thêm vào đơn” khó đọc" s="Chữ trắng trên nền kem" size={36} es={84} />
          </Scene>

          {/* 7–9 git, .env */}
          <Scene from={st(7)} to={en(9)}>
            <Term title="Git Bash · tiem-banh · lần chạy thật 09/12/2026" from={st(7) + 4} lines={T} x={120} y={150} w={1100} h={680} max={16} size={24} />
            <div style={{position: 'absolute', left: 1260, top: 110}}><Nho size={28} c={TEAL}>{f < st(9) ? 'Bước 2' : 'Bước 3'}</Nho><H1 size={40}>{f < st(9) ? 'Git và nhánh thực hành' : '.env giá trị giả'}</H1></div>
            <Cot x={1260} y={230} w={540} gap={12}>
              {f < st(8) && <>
                {hang(at(7, 'git', 1), BLU, '🕓', 'Git', 'Lưu lịch sử thay đổi của mã')}
                {hang(at(7, 'bốn'), TIM, '4', 'Bốn lệnh', 'init · add · commit · checkout')}
              </>}
              {f >= st(8) && f < st(9) && <>
                {hang(at(8, 'gạch'), BLU, '🏷️', 'Tên nhánh chính', 'Các bài GitHub dùng tên này')}
                {hang(at(8, 'làm'), TEAL, '🌿', 'Làm trên thuc-hanh', 'Dễ quay lại, không ảnh hưởng mã chính')}
                {hang(at(8, 'kết'), TEAL, '*', 'git branch', 'Dấu * ở thuc-hanh')}
              </>}
              {f >= st(9) && <>
                {hang(at(9, 'tạo'), BLU, '📄', 'Copy từ .env.example', 'PowerShell: Copy-Item .env.example .env')}
                {hang(at(9, 'không'), RED, '✗', 'Không điền khóa thật')}
                {hang(at(9, 'lệnh', 1), TEAL, '✓', 'In ra .env là an toàn', 'Git bỏ qua file này')}
              </>}
            </Cot>
            <TuMoi a={at(8, 'nhánh', 2)} b={en(8) - 4} tu="Nhánh (branch)" nghia="Một dòng làm việc riêng trong Git" x={1260} y={700} w={540} />
            <TuMoi a={at(9, 'file', 1)} tu=".env" nghia="Nơi chứa mật khẩu và khóa API của dự án" x={1260} y={700} w={540} />
          </Scene>

          {/* 10 npm test */}
          <Scene from={st(10)} to={en(10)}>
            <Anh src={A1} a={st(10) + 4} x={120} y={160} w={1080} h={564} iw={1080}>
              <Hl a={at(10, 'hai')} y={440} h={95} c={BLU} />
              <Hl a={at(10, 'mua')} y={259} h={124} c={RED} />
            </Anh>
            <div style={{position: 'absolute', left: 1240, top: 110}}><Nho size={28} c={TEAL}>Bước 4</Nho><H1 size={44}>npm test</H1></div>
            <Cot x={1240} y={230} w={560} gap={12}>
              {hang(at(10, 'hai'), BLU, '21', '21 test', '19 đạt · 2 lỗi')}
              {hang(at(10, 'mua'), RED, '✗', 'Lỗi về combo', 'Mua 7 cái · mua 10 cái')}
              {hang(at(10, 'đó'), TEAL, '✓', 'Bình thường', 'Lỗi cài sẵn để thực hành')}
            </Cot>
          </Scene>

          {/* 11 chạy ứng dụng */}
          <Scene from={st(11)} to={en(11)}>
            <Tieu a={st(11) + 4} nho="Bước 4" lon="Chạy ứng dụng" />
            <Lenh a={at(11, 'npm')} t="npm run seed" x={160} y={200} w={500} />
            <Lenh a={at(11, 'rồi')} t="npm start" x={700} y={200} w={420} />
            <Lenh a={at(11, 'mở')} t="http://localhost:3030" x={1160} y={200} w={600} />
            <div style={{position: 'absolute', left: 160, top: 360}}><Hien a={at(11, 'nhấn')}><The a={at(11, 'nhấn')} c={CAM} n="⌨️" t="Ctrl+C để dừng" size={32} /></Hien></div>
            <TuMoi a={at(11, 'localhost', 1)} tu="localhost" nghia="Địa chỉ trỏ về chính máy tính của bạn" x={160} y={520} w={1600} />
          </Scene>

          {/* 12 dự án riêng */}
          <Scene from={st(12)} to={en(12)}>
            <Tieu a={st(12) + 4} nho="Dùng dự án của bạn?" lon="Bốn điều kiện" />
            <Cot x={160} y={190} w={1600} gap={12}>
              {hang(at(12, 'cần'), BLU, '1', 'Khoảng 20 file mã trở lên trong Git')}
              {hang(at(12, 'bộ'), TIM, '2', 'Bộ test chạy bằng một lệnh')}
              {hang(at(12, 'lệnh', 1), TEAL, '3', 'Lệnh chạy đơn giản')}
              {hang(at(12, 'được'), CAM, '4', 'Bạn được phép dùng nó với công cụ AI')}
            </Cot>
            <Vien at={at(12, 'làm')} x={960} y={660} c={RED} size={28}>Làm bước 2–4 tương tự · khóa bí mật để trong .env, có trong .gitignore</Vien>
          </Scene>

          {/* 13 hiểu lầm */}
          <Scene from={st(13)} to={en(13)}>
            <Giua a={st(13) + 4}>Ba <span style={{color: RED}}>hiểu lầm</span></Giua>
            <Cot x={200} y={190} w={1520} gap={16}>
              <Hien a={at(13, 'hai')}><The a={at(13, 'hai')} c={RED} n="✗" t="“2 test đỏ là tải nhầm bản lỗi”" s={f >= at(13, 'sai') ? 'Lỗi cài sẵn để thực hành' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(13, 'làm')}><The a={at(13, 'làm')} c={RED} n="✗" t="“Làm thẳng trên nhánh main cho nhanh”" s={f >= at(13, 'sai', 1) ? 'Nhánh thực hành cho bạn quay lại bất cứ lúc nào' : ''} size={32} ss={26} /></Hien>
              <Hien a={at(13, 'file')}><The a={at(13, 'file')} c={RED} n="✗" t="“.env giá trị giả thì commit cũng được”" s={f >= at(13, 'sai', 2) ? '.env luôn nằm ngoài Git' : ''} size={32} ss={26} /></Hien>
            </Cot>
          </Scene>

          {/* 14 mẹo */}
          <Scene from={st(14)} to={en(14)}>
            <Giua a={st(14) + 4}>Ba <span style={{color: TEAL}}>mẹo</span></Giua>
            {([['🌿', 'Nhánh riêng cho mọi thử nghiệm', 'Quay lại main chỉ cần một lệnh', TEAL, at(14, 'nhánh')], ['🐞', 'Tự tạo nhánh có lỗi đã biết', 'Để luyện quy trình', BLU, at(14, 'với')], ['📜', '.env.example là hợp đồng', 'Claude biết tên biến mà không cần đọc .env', TIM, at(14, 'và')]] as const).map(([e, t, s2, c, a], i) => (
              <TheTo key={t} x={120 + i * 570} y={200} w={540} h={420} from={a} a={a} c={c} e={e} t={t} s={s2} size={34} es={84} />
            ))}
          </Scene>

          {/* 15 áp dụng */}
          <Scene from={st(15)} to={en(15)}>
            <Giua a={st(15) + 4} size={56}>Áp dụng cho <span style={{color: U.teal}}>dự án của bạn</span></Giua>
            <Hang x={120} y={210} gap={20}>
              <Hien a={at(15, 'tạo')} flex><The a={at(15, 'tạo')} c={BLU} n="1" t="Tạo nhánh thực hành" size={32} style={{minHeight: 140}} /></Hien>
              <Hien a={at(15, 'kiểm')} flex><The a={at(15, 'kiểm')} c={TIM} n="2" t="Kiểm .env ngoài Git" s="git check-ignore .env" size={32} ss={24} style={{minHeight: 140}} /></Hien>
              <Hien a={at(15, 'ghi')} flex><The a={at(15, 'ghi')} c={TEAL} n="3" t="Ghi lệnh test một dòng" s="Dùng mỗi khi giao việc cho Claude" size={32} ss={24} style={{minHeight: 140}} /></Hien>
            </Hang>
          </Scene>

          {/* 16 đến lượt bạn */}
          <Scene from={st(16)} to={en(16)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center'}}><H1 size={76}>Đến lượt bạn</H1></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 270, display: 'flex', justifyContent: 'center', gap: 34}}>
              {([['Chuẩn bị dự án mẫu', 'Đủ 4 bước', at(16, 'một')], ['Chạy npm test', 'Thấy 19 đạt, 2 đỏ', at(16, 'hai', 1)]] as const).map(([t, n, a], i) => <Tile key={t} at={a} n={String(i + 1)} title={t} note={n} color={ACC[i]} w={620} />)}
            </div>
            <Fade at={at(16, 'hẹn')} style={{position: 'absolute', left: 0, right: 0, top: 655, textAlign: 'center'}}><H1 size={44} c={U.teal}>Bài sau: CLAUDE.md, sổ tay dự án cho Claude</H1></Fade>
            <div style={{position: 'absolute', left: 100, right: 100, top: 762, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 500, lineHeight: 1.5, color: '#7a8596', opacity: V(f, at(16, 'hẹn'), 12)}}>Lumipath là đơn vị độc lập, khóa này không phải chương trình chính thức của Anthropic. Claude và Claude Code là sản phẩm của Anthropic. Terminal phát lại lần chạy thật ngày 09/12/2026; khung vẽ lại, giữ nguyên lệnh và kết quả.</div>
          </Scene>

          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
