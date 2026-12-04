// Nâng cao bài 20 "Dự án: tự động hóa một quy trình": bước chặn, sáu dòng thiết kế, hai vòng chạy. Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, Cua, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Khoi, S, To, V} from './Khung';
import {Anh, Bang, BLU, CAM, D, Dau, Hang, Ket, RED, TEAL, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo42.json';
import tlJ from '../timeline42.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['File hỏng', 1, 2], ['Bước chặn', 3, 4], ['Thiết kế', 5, 5], ['Làm tay', 6, 7], ['Skill, lịch', 8, 9], ['Chạy, bàn giao', 10, 11], ['Nguyên tắc', 12, 13], ['Tự làm', 14, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

export type VideoProps = {mcDebug?: boolean};
export const Bai42Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 file hỏng */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={20} khoa="Kỹ năng dùng Claude: nâng cao" t="Dự án: tự động hóa một quy trình" />
            <div style={{position: 'absolute', left: 120, top: 220}}><Bang w={[200, 200, 400, 190, 190, 300]} size={32} h={72} from={6} phai={[3, 4, 5]} rows={[['Ngày', 'Chi nhánh', 'Sản phẩm', 'Số lượng', 'Đơn giá', 'Thành tiền'], ['20/10', 'Quận 3', 'Bánh mì đen hạt', '17', '42.000', '7.140.000'], ['…', '…', '…', '…', '…', '…'], ['22/10', 'Quận 3', '(mất cả 4 dòng)', '', '', ''], ['22/10', 'Thủ Đức', '4 dòng, đủ', '…', '…', '2.495.000']]} noi={[[3, -1, at(1, 'mất'), RED], [1, 5, at(1, 'thừa'), CAM]]} /></div>
            <div style={{position: 'absolute', left: 120, top: 630, display: 'flex', gap: 30}}><Dau a={at(1, 'mất')} c={RED} size={40}>Mất ngày 22 của Quận 3</Dau><Dau a={at(1, 'thừa')} c={CAM} size={40}>Thừa một số 0</Dau></div>
            <Vien at={at(1, 'Nó')} x={960} y={800} c="#0e1628" size={52}>Claude có thấy không?</Vien>
          </Scene>

          {/* 2 thấy, nhưng tự sửa */}
          <Scene from={st(2)} to={en(2)}>
            <Khoi x={120} y={84} w={1680} h={250} at={st(2) + 4} c={CAM}><div style={{...T, fontSize: 38}}>“<b>Lưu ý dữ liệu:</b> dòng 20/10, Quận 3, Bánh mì đen hạt ghi 7.140.000 đ. <To a={at(2, 'ô')} c={CAM}>Số này sai</To>, vì 17 × 42.000 = 714.000 đ. <To a={at(2, 'tự')} c={RED}>Tôi dùng 714.000 đ.</To> (…)”</div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 380, width: 620, textAlign: 'center', opacity: V(f, at(2, 'ba'))}}><Nho size={40} c={U.ink}>Tổng tuần</Nho><H1 size={90} c={TEAL}>35.526.000</H1><Nho size={40} c={U.ink}>tự sửa, rồi vẫn ra báo cáo</Nho></div>
            <Khoi x={790} y={380} w={1010} h={280} at={at(2, 'Ngày') - 4} c={RED} dx={30}><H1 size={34} c="#7a8594">3. Ba điểm đáng chú ý</H1><div style={{...T, fontSize: 37, marginTop: 10}}>“2. <b><To a={at(2, 'Ngày')} c={RED}>Quận 3 không có dữ liệu ngày 22/10</To></b> (…) Cần kiểm tra xem Quận 3 nghỉ bán hay thiếu số liệu.”</div></Khoi>
            <Vien at={at(2, 'lẫn')} x={960} y={780} c={RED} size={50}>Lỗi lớn nằm lẫn ở mục 3</Vien>
          </Scene>

          {/* 3 bước chặn */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 84, display: 'flex', gap: 24}}><Dau a={at(3, 'kiểm')} c={BLU} size={38}>Đủ 56 dòng</Dau><Dau a={at(3, 'số')} c={CAM} size={38}>Số lượng × đơn giá = thành tiền</Dau><Dau a={at(3, 'lệch')} c={RED} size={38}>Lệch thì dừng</Dau></div>
            <Khoi x={120} y={190} w={1680} h={560} at={at(3, 'Nó') - 4} c={TEAL}><div style={{...T, fontSize: 36}}>“<b><To a={at(3, 'chưa')} c={TEAL}>Dừng, chưa lập báo cáo.</To></b> File không qua được hai bước kiểm tra.<D mt={12}><b>1. Thiếu dòng:</b> File có 52 dòng dữ liệu, cần 56. (…)</D><D mt={8}><b>2. Thành tiền lệch:</b> (…) 17 × 42.000 = <b>714.000</b>, nhưng file ghi <b>7.140.000</b>. (…)</D><D mt={16}><b><To a={at(3, 'hỏi')} c={BLU}>Cần bạn xác nhận:</To></b></D><D mt={8}>- Quận 3 ngày 22/10: có dữ liệu thật cần bổ sung, hay chi nhánh nghỉ bán hôm đó?</D><D mt={8}>- Dòng lệch: lấy 714.000 (…) hay giữ 7.140.000?”</D></div></Khoi>
          </Scene>

          {/* 4 ý chính */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', opacity: V(f, at(4, 'không'))}}><H1 size={64} c="#7a8594">Không phải thông minh hơn</H1></div>
            <div style={{position: 'absolute', left: 260, top: 300, width: 1400, height: 320, borderRadius: 40, background: '#fff', border: `8px solid ${TEAL}`, boxShadow: '0 24px 60px rgba(20,40,80,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50, opacity: V(f, at(4, 'dừng')), transform: `scale(${S(f, at(4, 'dừng'))})`}}><div style={{fontSize: 150}}>✋</div><H1 size={88} c={TEAL}>Dừng đúng chỗ</H1></div>
          </Scene>

          {/* 5 sáu dòng */}
          <Scene from={st(5)} to={en(5)}>
            {([['Việc gì', 'Báo cáo doanh số tuần', BLU, at(5, 'việc')], ['Đầu vào', 'File CSV cùng cấu trúc', CAM, at(5, 'đầu')], ['Các bước', 'Kiểm, tính, viết', TIM, at(5, 'các')], ['Đầu ra', 'Một trang, ba phần', TEAL, at(5, 'đầu', 1)], ['Ai kiểm', 'Người phụ trách', RED, at(5, 'ai')], ['Đo bằng gì', 'Số phút, số lỗi', BLU, at(5, 'đo')]] as const).map(([t, d, c, a], i) => <Hang key={t} x={120} y={84 + i * 113} w={1000} h={100} from={st(5) + 2 + i * 2} a={a} c={c} n={i + 1} t={t} tw={300} size={36}>{d}</Hang>)}
            <Khoi x={1160} y={84} w={640} h={665} at={at(5, 'Nhờ')} c={TEAL} dx={30}><H1 size={34} c="#7a8594">Claude góp ý</H1><div style={{...T, fontSize: 36, marginTop: 12}}>“<b>Bước còn thiếu</b><D mt={12}>- <To a={at(5, 'kiểm', 1)} c={CAM}>Kiểm tra đầu vào</To>: đủ cột, đúng tuần, không trùng dòng, đủ chi nhánh. (…)</D><D mt={16}>- <To a={at(5, 'người')} c={RED}>Người duyệt trước khi gửi</To>, lưu file gốc và nhật ký.”</D></div></Khoi>
          </Scene>

          {/* 6 làm tay */}
          <Scene from={st(6)} to={en(6)}>
            <Cua url="claude.ai" win={[[st(6), 0.98, 0, 0, 0, 0], [st(6) + 16, 1, 0, 0, 0, 0]]} cam={[[st(6), 1, 720, 405], [at(6, 'Tổng') - 6, 1, 720, 405], [at(6, 'Tổng') + 14, 1.35, 520, 330]]} cur={[[st(6) + 4, 1000, 640], [at(6, 'Tổng') + 8, 560, 330]]} clicks={[]} spots={[]}><Anh src="bai42/01.jpg" y={-360} w={1440} h={2267} /></Cua>
            <Vien at={at(6, 'Ra', 1)} x={1370} y={230} c={TEAL} size={48}>✓ Ra đúng thì mới đi tiếp</Vien>
          </Scene>

          {/* 7 phần lưu ý */}
          <Scene from={st(7)} to={en(7)}>
            <Cua url="claude.ai" win={[[st(7), 0.98, 0, 0, 0, 0], [st(7) + 16, 1, 0, 0, 0, 0]]} cam={[[st(7), 1, 720, 405], [at(7, 'bảng') - 6, 1, 720, 405], [at(7, 'bảng') + 14, 1.06, 660, 640]]} cur={[[st(7) + 4, 1100, 420], [at(7, 'bảng') + 6, 1180, 660]]} clicks={[]} spots={[]}><Anh src="bai42/01.jpg" y={-1457} w={1440} h={2267} /></Cua>
            <div style={{position: 'absolute', left: 260, top: 110, width: 1400, height: 300, borderRadius: 30, background: '#fff', boxShadow: '0 22px 56px rgba(20,40,80,0.22)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, opacity: V(f, at(7, 'hai') - 4)}}><div style={{display: 'flex', gap: 30}}><Dau a={at(7, 'hai')} c={CAM} size={46}>Bảng giá: 25.000</Dau><Dau a={at(7, 'ba')} c={RED} size={46}>File: 35.000</Dau></div><Dau a={at(7, 'sửa')} c={TEAL} size={44}>Sửa tài liệu nền → chạy lại</Dau></div>
          </Scene>

          {/* 8 Skill */}
          <Scene from={st(8)} to={en(8)}>
            <Cua url="claude.ai" win={[[st(8), 0.98, 0, 0, 0, 0], [st(8) + 16, 1, 0, 0, 0, 0]]} cam={[[st(8), 1, 720, 405], [at(8, 'Bấm') - 6, 1, 720, 405], [at(8, 'Bấm') + 12, 1.04, 720, 330]]} cur={[[st(8) + 4, 900, 620], [at(8, 'Content') + 2, 140, 348]]} clicks={[at(8, 'Content') + 6]} spots={[]}><Anh src="bai42/02.jpg" y={-200} w={1440} h={1387} /></Cua>
            <div style={{position: 'absolute', left: 700, top: 640}}><Dau a={at(8, 'thêm')} c={TEAL} size={44}>+ Bước chặn: lệch thì dừng</Dau></div>
            <Vien at={at(8, 'nhanh')} x={960} y={800} c={RED} size={46}>Không điểm dừng: làm nhanh cái sai</Vien>
          </Scene>

          {/* 9 đặt lịch */}
          <Scene from={st(9)} to={en(9)}>
            <Cua url="claude.ai" win={[[st(9), 0.98, 0, 0, 0, 0], [st(9) + 16, 1, 0, 0, 0, 0]]} cam={[[st(9), 1, 720, 405], [st(9) + 24, 1.35, 720, 560], [at(9, 'Lời') - 8, 1.35, 720, 560], [at(9, 'Lời') + 10, 1.5, 720, 310]]} cur={[[st(9) + 4, 1100, 700], [at(9, 'thứ') + 2, 760, 600], [at(9, 'để') + 4, 800, 345]]} clicks={[]} spots={[]}><Anh src="bai42/03.jpg" w={1440} h={917} /></Cua>
            <div style={{position: 'absolute', left: 1010, top: 250, opacity: 1 - V(f, at(9, 'Lời') - 8)}}><Dau a={at(9, 'thứ')} c={CAM} size={40}>Monday, 08:00 (ảnh còn 9:21)</Dau></div>
            <Vien at={at(9, 'chưa')} x={960} y={800} c={TEAL} size={48}>Để báo cáo ở đây, chưa gửi cho ai</Vien>
          </Scene>

          {/* 10 hai vòng */}
          <Scene from={st(10)} to={en(10)}>
            <TheTo x={120} y={150} w={810} h={470} from={st(10) + 4} a={at(10, 'một')} c={BLU} e="🔁" t="Vòng 1: dữ liệu cũ" s="Đã có kết quả, so từng số" size={54} es={150} />
            <TheTo x={990} y={150} w={810} h={470} from={st(10) + 8} a={at(10, 'Hai', 1)} c={CAM} e="⏱️" t="Vòng 2: song song" s="Cách cũ và cách mới, một tuần" size={54} es={150} />
            <Vien at={at(10, 'Khớp')} x={960} y={745} c={TEAL} size={52}>Khớp mới bỏ cách cũ</Vien>
          </Scene>

          {/* 11 bàn giao */}
          <Scene from={st(11)} to={en(11)}>
            {([['Chạy ở đâu', 'Project, mục Scheduled', BLU, at(11, 'chạy')], ['Đặt file ở đâu', 'Context của Project', CAM, at(11, 'đặt')], ['Ai kiểm', 'Tên một người', TEAL, at(11, 'ai')], ['Sai báo ai', 'Tên, số liên lạc', RED, at(11, 'sai')], ['Khi nào xem lại', 'Ngày cụ thể', TIM, at(11, 'khi')]] as const).map(([t, d, c, a], i) => <Hang key={t} x={120} y={110 + i * 138} w={1680} h={122} from={st(11) + 2 + i * 2} a={a} c={c} n={i + 1} t={t} tw={560} size={42}>{d}</Hang>)}
          </Scene>

          {/* 12 nguyên tắc vàng */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 140, display: 'flex', gap: 60}}>{([['⚙️', 'Phần làm', 'Tự động hóa', TEAL, at(12, 'tự')], ['✍️', 'Phần chịu trách nhiệm', 'Không tự động hóa', RED, at(12, 'không')]] as const).map(([e, t, s, c, a]) => <div key={t} style={{width: 810, height: 450, borderRadius: 36, background: '#fff', border: `6px solid ${c}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 44, boxSizing: 'border-box', opacity: V(f, a), transform: `scale(${S(f, a)})`}}><div style={{fontSize: 130, lineHeight: 1.2}}>{e}</div><H1 size={58}>{t}</H1><H1 size={52} c={c}>{s}</H1></div>)}</div>
            <Vien at={at(12, 'Mỗi')} x={960} y={730} c="#0e1628" size={52}>Mỗi quy trình có tên một người</Vien>
          </Scene>

          {/* 13 connector */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: V(f, at(13, 'Càng'))}}><H1 size={68}>Thêm Connector</H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', opacity: V(f, at(13, 'quyền'))}}><H1 size={68} c={CAM}>= thêm quyền mở ra</H1></div>
            <Vien at={at(13, 'chưa')} x={960} y={560} c={TEAL} size={64}>Dự án này: chưa cần cái nào</Vien>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Viết thiết kế', 'Sáu dòng', at(14, 'Một')], ['Chạy tay', 'Ra đúng tổng', at(14, 'Hai')], ['Thêm bước chặn', 'Vào Skill', at(14, 'Ba')]]} hen={at(14, 'Hẹn')} tiep="Bài 21: nhận việc làm thêm" chu={at(14, 'nhận')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)): file hỏng hai lần, có bước chặn và góp ý mỗi cái một lần.<br />Dữ liệu doanh số là dữ liệu giả. Ảnh claude.ai chụp tay tháng 11/2026.</>} />
          </Scene>

          <Buoc at={st(5) + 4} out={en(5) - 6} n="1" text="Thiết kế" />
          <Buoc at={st(6) + 4} out={en(7) - 6} n="2" text="Làm tay" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="3" text="Skill" />
          <Buoc at={st(9) + 4} out={en(9) - 6} n="4" text="Đặt lịch" />
          <Buoc at={st(10) + 4} out={en(10) - 6} n="5" text="Chạy thử" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
