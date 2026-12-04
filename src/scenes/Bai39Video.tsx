// Nâng cao bài 17 "Hai quy trình mẫu": một bài nhiều kênh (ý bị bỏ), phản hồi khách (mục cần xử lý ngay). Kết quả chạy thật.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Bang, BLU, CAM, D, Dau, Hang, Ket, RED, TEAL, The, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo39.json';
import tlJ from '../timeline39.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Ý bị bỏ', 1, 3], ['Nhiều kênh', 4, 7], ['Phản hồi khách', 8, 11], ['Lịch, soát', 12, 13], ['Tự làm', 14, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

export type VideoProps = {mcDebug?: boolean};
export const Bai39Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 bảng ý */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={17} khoa="Kỹ năng dùng Claude: nâng cao" t="Hai quy trình mẫu" />
            <div style={{position: 'absolute', left: 120, top: 210}}><Bang w={[750, 310, 310, 310]} size={40} h={112} from={8} rows={[['Ý trong bài gốc', 'Facebook', 'Email', 'Zalo'], ['Cách tường 10 cm', '✓', '✓', '✗'], ['Không xịt dầu, quét dầu', '✓', '✓', '✓'], ['Rửa miếng mềm, không búi sắt', '✓', '✓', '✗'], ['Bong lớp chống dính: thay khay', '✓', '✓', '✗']]} noi={[[1, 1, at(1, 'đủ'), TEAL], [2, 1, at(1, 'đủ') + 2, TEAL], [3, 1, at(1, 'đủ') + 4, TEAL], [4, 1, at(1, 'đủ') + 6, TEAL], [1, 2, at(1, 'đủ') + 4, TEAL], [2, 2, at(1, 'đủ') + 6, TEAL], [3, 2, at(1, 'đủ') + 8, TEAL], [4, 2, at(1, 'đủ') + 10, TEAL], [1, 3, at(1, 'chỉ'), RED], [3, 3, at(1, 'chỉ') + 3, RED], [4, 3, at(1, 'chỉ') + 6, RED]]} /></div>
            <Vien at={at(1, 'cả')} x={960} y={836} c="#0e1628" size={42}>3/3 lần như vậy</Vien>
          </Scene>

          {/* 2 danh sách tự kiểm */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 120, top: 110, width: 1680, display: 'flex', gap: 40}}><Dau a={at(2, 'dưới')} c={BLU} size={44}>Zalo: dưới 50 chữ</Dau><Dau a={at(2, 'một')} c={BLU} size={44}>Một lời khuyên quan trọng nhất</Dau></div>
            <div style={{position: 'absolute', left: 120, top: 250, display: 'flex', gap: 30}}>{([['Lần 1', '9 mục'], ['Lần 2', '7 mục'], ['Lần 3', '7 mục']] as const).map(([t, n], i) => <div key={t} style={{width: 540, height: 300, borderRadius: 34, background: '#fff', borderTop: `14px solid ${CAM}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 40, boxSizing: 'border-box', opacity: V(f, at(2, 'Danh') + i * 6)}}><Nho size={40} c={U.ink}>{t}: cần kiểm tra</Nho><H1 size={90} c={CAM}>{n}</H1></div>)}</div>
            <Vien at={at(2, 'Không', 1)} x={960} y={700} c={RED} size={52}>0 mục liệt kê ý đã bỏ</Vien>
          </Scene>

          {/* 3 ý đã bỏ */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 120, top: 84, width: 1680}}><Hoi size={40}>(…) <To a={at(3, 'sau')} c={TEAL}>Sau mỗi bản, ghi dòng “Ý trong bài gốc đã bỏ:”.</To></Hoi></div>
            <Khoi x={120} y={220} w={1680} h={400} at={at(3, 'Hiện')} c={TEAL}><H1 size={38} c={TIM}>Bản Zalo</H1><div style={{...T, fontSize: 42, marginTop: 14}}>“<b>Ý trong bài gốc đã bỏ:</b> <To a={at(3, 'cách')} c={RED}>Để nồi cách tường ít nhất 10 cm</To>; <To a={at(3, 'búi')} c={RED}>rửa bằng miếng mềm, không dùng búi sắt, đợi nồi nguội hẳn mới rửa</To>; <To a={at(3, 'thay')} c={RED}>thay khay nếu lớp chống dính đã bong.</To>”</div></Khoi>
            <Vien at={at(3, 'Giờ')} x={960} y={740} c="#0e1628" size={50}>Bạn quyết: bỏ được hay không</Vien>
          </Scene>

          {/* 4 bốn bước */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={54}>Quy trình 1: <span style={{color: TEAL}}>một bài, nhiều kênh</span></H1></div>
            <Hang x={120} y={184} w={1680} h={140} from={st(4) + 2} a={at(4, 'Project')} c={BLU} n="1" t="Project" tw={420} size={42}>Giọng thương hiệu, 3–5 bài mẫu mỗi kênh</Hang>
            <Hang x={120} y={344} w={1680} h={140} from={st(4) + 5} a={at(4, 'Quy', 1)} c={TIM} n="2" t="Quy tắc kênh" tw={420} size={42}>Dán vào Instructions</Hang>
            <Hang x={120} y={504} w={1680} h={140} from={st(4) + 8} a={at(4, 'Gửi')} c={CAM} n="3" t="Gửi bài gốc" tw={420} size={42}>Một lần cho cả ba kênh</Hang>
            <Hang x={120} y={664} w={1680} h={140} from={st(4) + 11} a={at(4, 'đối')} c={TEAL} n="4" t="Đối chiếu" tw={420} size={42}>Từng bản với bài gốc</Hang>
          </Scene>

          {/* 5 quy tắc */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={52}>Quy tắc <span style={{color: U.teal}}>bằng con số</span></H1></div>
            <Hang x={120} y={190} w={1680} h={150} from={st(5) + 4} a={at(5, 'Facebook')} c={BLU} n="f" t="Facebook" tw={360} size={42}>3 ý gạch đầu dòng, tối đa <b>150 chữ</b></Hang>
            <Hang x={120} y={360} w={1680} h={150} from={st(5) + 8} a={at(5, 'Zalo')} c={TIM} n="z" t="Zalo" tw={360} size={42}>Dưới <b>50 chữ</b>, xưng shop – anh/chị</Hang>
            <Hang x={120} y={530} w={1680} h={150} from={st(5) + 12} a={at(5, 'Email')} c={CAM} n="@" t="Email" tw={360} size={42}>3 tiêu đề, thân bài <b>150–200 chữ</b></Hang>
            <Vien at={at(5, 'không')} x={960} y={780} c={RED} size={46}>Không thêm thông tin ngoài bài gốc</Vien>
          </Scene>

          {/* 6 đếm */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={52}>Đếm lại <span style={{color: U.teal}}>bằng máy</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190}}><Bang w={[480, 400, 400, 400]} size={46} h={116} from={st(6) + 6} rows={[['Số chữ', 'Lần 1', 'Lần 2', 'Lần 3'], ['Zalo (< 50)', '36', '35', '38'], ['Facebook (≤ 150)', '96', '102', '101'], ['Email (150–200)', '152', '162', '153']]} noi={[[1, -1, at(6, 'Zalo'), TIM], [2, -1, at(6, 'Facebook'), BLU], [3, -1, at(6, 'email'), CAM]]} /></div>
            <Vien at={at(6, 'đúng')} x={960} y={760} c={U.teal} size={50}>✓ Cả ba lần đều đúng luật</Vien>
          </Scene>

          {/* 7 đúng người */}
          <Scene from={st(7)} to={en(7)}>
            <TheTo x={120} y={180} w={540} h={460} from={st(7) + 4} a={at(7, 'Zalo')} c={TIM} e="💬" t="Zalo OA" s="Người đã quan tâm" size={56} es={140} />
            <TheTo x={690} y={180} w={540} h={460} from={st(7) + 8} a={at(7, 'Email')} c={CAM} e="📧" t="Email" s="Người đã đăng ký; có cách từ chối" size={56} es={140} />
            <TheTo x={1260} y={180} w={540} h={460} from={st(7) + 12} a={at(7, 'Ảnh')} c={TEAL} e="🤖" t="Ảnh do AI" s="Ghi rõ" size={56} es={140} />
          </Scene>

          {/* 8 phản hồi */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 84}}><H1 size={54}>Quy trình 2: <span style={{color: TEAL}}>24 phản hồi khách</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 220, width: 1680, display: 'flex', flexDirection: 'column', gap: 34}}>{([['🚚 Giao trễ', 7, RED, at(8, 'giao')], ['📦 Hộp móp', 4, CAM, at(8, 'hộp')], ['🎨 Màu hộp khác ảnh', 4, TIM, at(8, 'màu')]] as const).map(([t, n, c, a]) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 40, opacity: V(f, a)}}><H1 size={50} style={{width: 620}}>{t}</H1><div style={{width: n * 110 * V(f, a, 20), height: 100, borderRadius: 20, background: c}} /><H1 size={80} c={c}>{n}</H1></div>)}</div>
            <Vien at={at(8, 'đúng')} x={960} y={740} c={U.teal} size={50}>✓ Đếm tay: đúng cả ba</Vien>
          </Scene>

          {/* 9 phản hồi 12 */}
          <Scene from={st(9)} to={en(9)}>
            <Khoi x={120} y={150} w={1680} h={300} at={at(9, 'phản')} c={RED}><H1 size={44} c={RED}>Phản hồi 12</H1><div style={{...T, fontSize: 48, marginTop: 14}}>“Bé nhà em ăn xong <To a={at(9, 'nổi')} c={RED}>nổi mẩn quanh miệng</To>, trên <To a={at(9, 'nhãn')} c={RED}>nhãn không ghi có hạt điều</To>”</div></Khoi>
            <div style={{position: 'absolute', left: 0, right: 0, top: 510, display: 'flex', justifyContent: 'center'}}><Dau a={at(9, 'Chỉ')} c={CAM} size={52}>Chỉ 1 lần</Dau></div>
            <Vien at={at(9, 'Xếp')} x={960} y={710} c="#0e1628" size={50}>Xếp theo số lần: đứng chót</Vien>
          </Scene>

          {/* 10 gọn */}
          <Scene from={st(10)} to={en(10)}>
            <Khoi x={120} y={110} w={1680} h={470} at={st(10) + 4} c={CAM}><div style={{...T, fontSize: 40}}>“<b>3 vấn đề lặp nhiều nhất:</b> 1. Giao trễ/chậm: 7 lần (…) 2. Hộp móp: 4 lần (…) 3. Màu hộp khác ảnh: 4 lần (…) Bánh quá ngọt xếp sau với 3 lần.<D mt={24}><b>Lưu ý:</b> <To a={at(10, 'lưu')} c={RED}>phản hồi #12</To> (…) chỉ xuất hiện 1 lần nhưng <To a={at(10, 'cuối')} c={RED}>liên quan an toàn thực phẩm, nên xử lý sớm.</To>”</D></div></Khoi>
            <Vien at={at(10, 'may')} x={960} y={710} c="#0e1628" size={50}>Lần này may, lần sau chưa chắc</Vien>
          </Scene>

          {/* 11 skill */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 84, width: 1680}}><Hoi size={38}>(…) <To a={at(11, 'mục')} c={RED}>Mục “Cần xử lý ngay” đứng đầu</To> cho an toàn sản phẩm, pháp lý, <To a={at(11, 'bất')} c={CAM}>bất kể số lần</To>.</Hoi></div>
            <Khoi x={120} y={230} w={1680} h={520} at={at(11, 'Nó')} c={TEAL}><div style={{...T, fontSize: 38}}>“<b><To a={at(11, 'lên')} c={RED}>Cần xử lý ngay</To></b><D mt={8}>- Phản hồi 12 (an toàn sản phẩm, dị ứng, nhãn thiếu thông tin): <To a={at(11, 'nguyên')} c={CAM}>‘Bé nhà em ăn xong nổi mẩn quanh miệng, trên nhãn không ghi có hạt điều’</To></D><D mt={24}><b>3 vấn đề lặp nhiều nhất</b></D><D mt={8}>1. Giao trễ: 7 lần (…)</D></div></Khoi>
          </Scene>

          {/* 12 lịch */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 200, width: 700, height: 420, borderRadius: 36, background: '#fff', borderTop: `16px solid ${BLU}`, boxShadow: '0 24px 60px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 60, boxSizing: 'border-box', opacity: V(f, at(12, 'thứ'))}}><div style={{fontSize: 130, lineHeight: 1.1}}>⏰</div><H1 size={60} c={BLU}>Thứ Hai, 8:00</H1></div>
            <div style={{position: 'absolute', left: 900, top: 200, width: 900, display: 'flex', flexDirection: 'column', gap: 30}}><The a={at(12, 'nháp')} c={TEAL} n="✓" t="Chỉ soạn nháp" size={54} /><The a={at(12, 'gửi')} c={RED} n="✗" t="Không tự gửi" size={54} /><The a={at(12, 'trả')} c={RED} n="✗" t="Không tự trả lời khách" size={54} /></div>
          </Scene>

          {/* 13 soát */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 92, textAlign: 'center'}}><H1 size={58}>Soát <span style={{color: U.teal}}>ba việc</span></H1></div>
            <TheTo x={120} y={220} w={540} h={440} from={st(13) + 4} a={at(13, 'Đếm')} c={BLU} e="🔢" t="Đếm lại" s="Một chủ đề" size={54} es={140} />
            <TheTo x={690} y={220} w={540} h={440} from={st(13) + 8} a={at(13, 'Đọc')} c={CAM} e="🔍" t="Đọc phần bị bỏ" s="Ít gặp mà nghiêm trọng" size={50} es={140} />
            <TheTo x={1260} y={220} w={540} h={440} from={st(13) + 12} a={at(13, 'Che')} c={TEAL} e="🙈" t="Che thông tin" s="Tên, số điện thoại" size={54} es={140} />
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Viết quy tắc một kênh', 'Bằng con số', at(14, 'Một')], ['Thêm dòng ý đã bỏ', 'Sau mỗi bản', at(14, 'Hai')], ['Thêm mục', 'Cần xử lý ngay', at(14, 'Ba')]]} hen={at(14, 'Hẹn')} tiep="Bài 18: bốn tình huống Việt Nam" chu={at(14, 'Việt')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)): phần nhiều kênh chạy ba lần, mỗi lần còn lại một lần; nội dung Skill dán vào yêu cầu.<br />Bài viết và 24 phản hồi là dữ liệu giả.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(6) - 6} n="1" text="Nhiều kênh" />
          <Buoc at={st(8) + 4} out={en(8) - 6} n="2" text="Phản hồi" />
          <Buoc at={st(11) + 4} out={en(11) - 6} n="3" text="Skill" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
