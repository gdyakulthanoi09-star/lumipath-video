// Video Nâng cao 22 (04/12/2026): "Sheets và Whiteboards: bảng tính và bảng trắng cùng Claude", theo KICH-BAN-BAI-151.md.
// Giọng Google Chirp 3 HD "Puck" (giong-google.py). Đoạn quay thật do chủ dự án quay 28/11/2026 (quay/QNC22-02 … 05b), cắt bằng cat-doan-bai151.sh.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {V} from './Khung';
import {BLU, CAM, Dau, Ket, RED, TEAL, TheTo, TIM} from './Kho';
import {Quay} from './Bai133Video';
import voJ from '../vo151.json';
import tlJ from '../timeline151.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Hiểu', 1, 3], ['Sheets', 4, 10], ['Whiteboards', 11, 13], ['Tự làm', 14, 15]] as const;
const card = {background: '#fff', borderRadius: 28, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', boxSizing: 'border-box'} as const;
const Chips: React.FC<{items: readonly (readonly [string, number, string])[]}> = ({items}) => (
  <div style={{position: 'absolute', left: 160, right: 160, top: 70, display: 'flex', gap: 18, flexWrap: 'wrap'}}>
    {items.map(([t, a, c]) => <Dau key={t} a={a} c={c} size={30}>{t}</Dau>)}
  </div>
);
// hai hàng chip (lo=true): khung quay hạ xuống, thu nhỏ để không bị chip đè
const Q: React.FC<{n: number; src: string; sec: number; lo?: boolean}> = ({n, src, sec, lo}) => <Quay from={st(n)} to={en(n)} src={`bai151/${src}.mp4`} sec={sec} {...(lo ? {x: 230, y: 200, w: 1460} : {y: 170})} />;

export type VideoProps = {mcDebug?: boolean};
export const Bai151Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 dành cho ai, ba lời hứa */}
          <Scene from={0} to={en(1)} noIn>
            <div style={{position: 'absolute', left: 120, top: 80, opacity: V(f, 4)}}><Nho size={28}>Bài 22 · Kỹ năng dùng Claude: nâng cao</Nho><H1 size={54}>Sheets và Whiteboards: bảng tính và bảng trắng cùng Claude</H1></div>
            <div style={{position: 'absolute', left: 120, top: 260}}><Dau a={at(1, 'artifact')} c={BLU} size={36}>👤 Đã dùng Artifact</Dau></div>
            <div style={{position: 'absolute', left: 120, right: 120, top: 460, display: 'flex', gap: 30}}>
              {([['1', 'Bảng theo dõi có công thức thật', at(1, 'thật'), BLU], ['2', 'Kiểm từng con số', at(1, 'số'), TEAL], ['3', 'Ý tưởng thành kế hoạch', at(1, 'hoạch', 1), CAM]] as const).map(([n, t, a, c]) => (
                <div key={n} style={{...card, flex: 1, padding: '28px 30px', borderTop: `10px solid ${c}`, opacity: V(f, a), transform: `translateY(${(1 - V(f, a)) * 24}px)`}}><H1 size={40} c={c}>{n}</H1><Nho size={34} c={U.ink}>{t}</Nho></div>
              ))}
            </div>
          </Scene>

          {/* 2 Sheets giống gì, Whiteboards giống gì */}
          <Scene from={st(2)} to={en(2)}>
            <TheTo x={200} y={170} w={720} h={500} from={st(2) + 4} a={at(2, 'excel')} c={TEAL} e="📊" t="Sheets" s="Một file Excel nằm ngay trong Claude, bạn và Claude sửa chung từng ô" size={46} es={120} />
            <TheTo x={1000} y={170} w={720} h={500} from={st(2) + 8} a={at(2, 'trắng')} c={TIM} e="🗒️" t="Whiteboards" s="Tấm bảng trắng dán giấy nhớ trong phòng họp" size={46} es={120} />
            <Vien at={at(2, 'cuối')} x={1360} y={760} c={TIM} size={36}>Hợp lúc chưa biết bản cuối</Vien>
          </Scene>

          {/* 3 chat cho con số, Sheets cho công thức */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st(3) + 4)}}><H1 size={52}>Chat cho <span style={{color: RED}}>con số</span>, Sheets cho <span style={{color: TEAL}}>công thức</span></H1></div>
            <TheTo x={200} y={230} w={720} h={440} from={st(3) + 6} a={at(3, 'chat')} c={RED} e="💬" t="Nhờ tính trong chat" s="Chỉ nhận 9.560.000đ, không biết tính ra sao" size={42} es={110} />
            <TheTo x={1000} y={230} w={720} h={440} from={st(3) + 10} a={at(3, 'ô')} c={TEAL} e="🧮" t="Trong Sheets" s="Ô tổng chứa =SUM(E2:E7)" size={42} es={110} />
            <Vien at={at(3, 'kiểm')} x={960} y={760} c={TEAL} size={40}>Bấm vào ô là tự kiểm được</Vien>
          </Scene>

          {/* 4 chuẩn bị: gói, công tắc, bảng mẫu */}
          <Scene from={st(4)} to={en(4)}>
            <Q n={4} src="bang-mau" sec={8} lo />
            <Chips items={[['Gói Pro trở lên', at(4, 'pro'), CAM], ['Settings → Capabilities → Create and edit files', at(4, 'capabilities'), U.ink], ['Artifacts: ô Sheets, ô Whiteboard', at(4, 'artifacts'), TEAL]]} />
          </Scene>

          {/* 5 lời nhờ dựng sheet */}
          <Scene from={st(5)} to={en(5)}>
            <Q n={5} src="loi-nho" sec={12} />
            <Chips items={[['Kể tên các cột', at(5, 'cột'), BLU], ['Thành tiền = công thức', at(5, 'thức'), TEAL], ['Chỉ dùng dữ liệu tôi đưa', at(5, 'đưa'), RED]]} />
          </Scene>

          {/* 6 sheet hiện ra, kiểm dòng Tổng */}
          <Scene from={st(6)} to={en(6)}>
            <Q n={6} src="sheet" sec={26} />
            <Chips items={[['Tổng: 75 hộp · 9.560.000đ', at(6, 'tổng'), TEAL], ['=SUM(E2:E7), không phải số gõ tay', at(6, 'hàm'), U.ink]]} />
          </Scene>

          {/* 7 công thức bằng lời */}
          <Scene from={st(7)} to={en(7)}>
            <Q n={7} src="cong-thuc" sec={42} lo />
            <Chips items={[['= tổng thành tiền các đơn chưa cọc', at(7, 'dấu'), U.ink], ['Write this formula', at(7, 'write'), BLU], ['SUMIF → 7.730.000đ', at(7, 'sumif'), TEAL], ['Tự cộng khớp rồi mới Keep', at(7, 'keep'), CAM]]} />
          </Scene>

          {/* 8 trang Tổng hợp */}
          <Scene from={st(8)} to={en(8)}>
            <Q n={8} src="tong-hop" sec={20} />
            <Chips items={[['Trang Tổng hợp + biểu đồ cột', at(8, 'biểu'), BLU], ['Dùng công thức, không gõ số', at(8, 'dùng'), RED]]} />
          </Scene>

          {/* 9 thử bảng còn sống */}
          <Scene from={st(9)} to={en(9)}>
            <Q n={9} src="sua-o" sec={30} />
            <Chips items={[['Chị Mai: 4 → 5 hộp', at(9, 'năm'), U.ink], ['Bông lan: 6 → 7 hộp', at(9, 'bảy'), TEAL], ['Không đổi theo: nhắc “dùng công thức”', at(9, 'nhắc'), RED]]} />
          </Scene>

          {/* 10 giới hạn */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: V(f, st(10) + 4)}}><H1 size={52}>Sheets đang <span style={{color: CAM}}>thử nghiệm</span></H1></div>
            <TheTo x={120} y={220} w={540} h={420} from={st(10) + 6} a={at(10, 'macro')} c={CAM} e="⚙️" t="Chưa có macro" s="không VBA, Power Query" size={40} es={110} />
            <TheTo x={690} y={220} w={540} h={420} from={st(10) + 10} a={at(10, 'pdf')} c={CAM} e="📄" t="Chưa xuất PDF" s="tải về .xlsx hoặc CSV" size={40} es={110} />
            <TheTo x={1260} y={220} w={540} h={420} from={st(10) + 14} a={at(10, 'drive')} c={CAM} e="🔄" t="Không tự cập nhật" s="từ Drive, Gmail: phải nhập hoặc dán" size={40} es={110} />
            <Vien at={at(10, 'excel')} x={960} y={740} c={BLU} size={38}>File phải ở Excel công ty → dùng Claude trong Excel</Vien>
          </Scene>

          {/* 11 Whiteboard: dồn ý tưởng */}
          <Scene from={st(11)} to={en(11)}>
            <Q n={11} src="bang-trang" sec={36} lo />
            <Chips items={[['Gõ hết mọi thứ trong đầu', at(11, 'gõ'), U.ink], ['Chia nhóm · xếp theo thời gian · nối việc', at(11, 'nhóm'), TIM], ['Đọc chính tả chưa nhận tiếng Việt', at(11, 'chính'), RED]]} />
          </Scene>

          {/* 12 hỏi bước còn thiếu */}
          <Scene from={st(12)} to={en(12)}>
            <Q n={12} src="hoi-thieu" sec={28} />
            <Chips items={[['Còn thiếu bước nào?', at(12, 'thiếu'), U.ink], ['Claude thêm 2 bước lên bảng', at(12, 'thêm'), TIM], ['Không hợp thì xóa', at(12, 'xóa'), RED]]} />
          </Scene>

          {/* 13 chuyển thành tài liệu */}
          <Scene from={st(13)} to={en(13)}>
            <Q n={13} src="tai-lieu" sec={26} />
            <Chips items={[['Bảng → tài liệu kế hoạch', at(13, 'tài'), BLU], ['Ngày khớp: 01/12 · 15/12 · 25/01/2027', at(13, 'ngày'), TEAL], ['Tự điền cột Người làm', at(13, 'điền'), CAM]]} />
          </Scene>

          {/* 14 áp dụng */}
          <Scene from={st(14)} to={en(14)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Áp dụng cho <span style={{color: TEAL}}>việc của bạn</span></H1></div>
            <TheTo x={120} y={240} w={540} h={420} from={st(14) + 4} a={at(14, 'nhắn')} c={BLU} e="📱" t="Đang theo dõi bằng tin nhắn?" s="đơn hàng, lịch giao, chi phí" size={40} es={110} />
            <TheTo x={690} y={240} w={540} h={420} from={st(14) + 8} a={at(14, 'dựng')} c={TEAL} e="📊" t="Dựng thành sheet" s="cột tiền là công thức" size={40} es={110} />
            <TheTo x={1260} y={240} w={540} h={420} from={st(14) + 12} a={at(14, 'chắc')} c={CAM} e="✅" t="Ghi trước một con số tổng" s="bạn biết chắc, để kiểm" size={40} es={110} />
          </Scene>

          {/* 15 đến lượt bạn */}
          <Scene from={st(15)} to={TOTAL + 30} noOut>
            <Ket viec={[['Dựng bảng đơn bánh Tết', 'Kiểm dòng Tổng: 75 hộp, 9.560.000đ', at(15, 'một')], ['Sửa một ô đầu vào', 'Xem tổng có đổi theo không', at(15, 'hai')], ['Bảng trắng → tài liệu', 'Kiểm lại mọi ngày tháng', at(15, 'ba')]]} hen={at(15, 'làm')} tiep="Bài 23: Thư viện quy trình Cowork: 5 việc văn phòng giao được ngay" chu={at(15, 'sẵn')} ghi={<>Đoạn quay do Lumipath quay tay ngày 28/11/2026, dữ liệu là đơn hàng mẫu. Sheets và Whiteboards đang beta, giao diện có thể đổi.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(10) - 6} n="1" text="Sheets" />
          <Buoc at={st(11) + 4} out={en(13) - 6} n="2" text="Whiteboards" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
