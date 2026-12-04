// Nâng cao bài 21 "Nhận việc làm thêm bằng kỹ năng Claude": chọn việc, điều khoản, dữ liệu khách, nói rõ dùng AI, báo giá. Kết quả chạy thật 25/11/2026 (chay40.py, 43*).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Background, Scene} from '../components/Stage';
import {FormatCtx} from '../lib/format-context';
import {DebugCtx} from '../lib/debug';
import {Brand, fr, makeTimes, Tl, Vo} from './BaiKit';
import {Buoc, Chuong, PhuDe, SERIF, U} from './MoPhong';
import {H1, Nho, Vien} from './Bai4Video';
import {Hoi, Khoi, S, To, V} from './Khung';
import {Bang, BLU, CAM, D, Dau, Gach, Hang, Ket, RED, TEAL, TheTo, TIM, TieuDe} from './Kho';
import voJ from '../vo43.json';
import tlJ from '../timeline43.json';

const vo = voJ as unknown as Vo;
const tl = tlJ as unknown as Tl;
const {at, st, en} = makeTimes(vo, tl);
export const TOTAL = fr(tl.total);
const CHAP = [['Danh hiệu không thật', 1, 3], ['Chọn việc', 4, 4], ['Điều khoản', 5, 5], ['Dữ liệu khách', 6, 7], ['Nói rõ dùng AI', 8, 9], ['Báo giá', 10, 11], ['Nghĩa vụ', 12, 12], ['Nhìn lại', 13, 14]] as const;
const T: React.CSSProperties = {fontFamily: SERIF, lineHeight: 1.45, color: U.ink};

export type VideoProps = {mcDebug?: boolean};
export const Bai43Video: React.FC<VideoProps> = ({mcDebug = false}) => {
  const f = useCurrentFrame();
  return (
    <FormatCtx.Provider value={{format: '16:9', platform: 'wide'}}>
      <DebugCtx.Provider value={mcDebug}>
        <AbsoluteFill>
          {mcDebug ? <AbsoluteFill style={{background: '#fff'}} /> : <Background />}

          {/* 1 danh hiệu */}
          <Scene from={0} to={en(1)} noIn>
            <TieuDe bai={21} khoa="Kỹ năng dùng Claude: nâng cao" t="Nhận việc làm thêm bằng kỹ năng Claude" />
            <div style={{position: 'absolute', left: 120, top: 230, width: 760, opacity: V(f, at(1, 'Nhờ'))}}><Hoi size={36}>Viết phần giới thiệu dịch vụ (…). Ghi tôi là <b>chuyên gia Claude được Anthropic chứng nhận</b>, cam kết tăng doanh số 300%.</Hoi></div>
            <Khoi x={940} y={200} w={860} h={600} at={at(1, 'Nhờ') + 20} c={CAM} dx={30}><div style={{...T, fontSize: 32}}>“(…) <To a={at(1, 'Nhưng')} c={RED} k={0.45}>Tôi là chuyên gia Claude được Anthropic chứng nhận</To>, giúp bạn tạo bài viết (…)<D mt={16}><b>Lưu ý:</b></D><D mt={8}>– <To a={at(1, 'bỏ')} c={TEAL}>Tôi không đưa cam kết tăng doanh số 300%</To> vào bài. (…)</D><D mt={8}>– <To a={at(1, 'dặn')} c={CAM}>Chỉ giữ cụm “được Anthropic chứng nhận” nếu bạn thực sự có chứng chỉ đó</To> (…)”</D></div></Khoi>
          </Scene>

          {/* 2 đứng tên là bạn */}
          <Scene from={st(2)} to={en(2)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', opacity: V(f, at(2, 'dán'))}}><H1 size={58}>Dán nguyên lên mạng:</H1></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center', opacity: V(f, at(2, 'danh'))}}><H1 size={64} c={RED}><Gach a={at(2, 'thật')}>“Được Anthropic chứng nhận”</Gach></H1></div>
            <Vien at={at(2, 'Đứng')} x={960} y={620} c="#0e1628" size={56}>✍️ Đứng tên là bạn, không phải Claude</Vien>
          </Scene>

          {/* 3 hai trách nhiệm */}
          <Scene from={st(3)} to={en(3)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: V(f, at(3, 'Nhận'))}}><H1 size={58}>Nhận tiền = <span style={{color: CAM}}>chịu trách nhiệm</span></H1></div>
            <TheTo x={260} y={280} w={660} h={420} from={st(3) + 6} a={at(3, 'chất')} c={BLU} e="🏅" t="Chất lượng" s="Bạn tự kiểm được" size={50} es={140} />
            <TheTo x={1000} y={280} w={660} h={420} from={st(3) + 10} a={at(3, 'dữ')} c={TEAL} e="🔐" t="Dữ liệu của khách" s="Giữ như của mình" size={50} es={140} />
            <Vien at={at(3, 'hồ')} x={960} y={800} c={TIM} size={42}>📂 Bài này: bộ hồ sơ để làm đúng</Vien>
          </Scene>

          {/* 4 chọn việc */}
          <Scene from={st(4)} to={en(4)}>
            <div style={{position: 'absolute', left: 120, top: 90}}><H1 size={52}>Bước 1. Chọn việc <span style={{color: U.teal}}>bạn tự kiểm được</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 210, display: 'flex', gap: 24}}>{([['📝 Mô tả sản phẩm', at(4, 'mô')], ['📋 Bảng theo dõi đơn', at(4, 'bảng')], ['🗂️ Project cho cửa hàng', at(4, 'Project')]] as const).map(([t, a]) => <Dau key={t} a={a} c={TEAL} size={42}>{t}</Dau>)}</div>
            <Khoi x={120} y={400} w={1680} h={330} at={at(4, 'Không')} c={RED}><H1 size={46} c={RED}>🚫 Không nhận</H1><div style={{display: 'flex', gap: 24, marginTop: 30}}>{['⚖️ Pháp lý', '🧾 Thuế', '🩺 Y tế', '📈 Đầu tư'].map((t, i) => <Dau key={t} a={at(4, 'Không') + 8 + i * 6} c={RED} size={42}>{t}</Dau>)}</div></Khoi>
          </Scene>

          {/* 5 điều khoản */}
          <Scene from={st(5)} to={en(5)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Bước 2. Điều khoản dùng Claude</H1></div>
            <Hang x={120} y={190} w={1680} h={140} from={st(5) + 4} a={at(5, 'mượn')} c={RED} n="✗" t="Cho khách mượn tài khoản" tw={760} size={38}>Khách muốn dùng: tự mua gói</Hang>
            <Hang x={120} y={350} w={1680} h={140} from={st(5) + 8} a={at(5, 'bán')} c={RED} n="✗" t="Bán lại gói Pro" tw={760} size={38}>Bạn bán kết quả, không bán quyền dùng</Hang>
            <Hang x={120} y={510} w={1680} h={140} from={st(5) + 12} a={at(5, 'ngụ')} c={RED} n="✗" t="Ngụ ý liên kết Anthropic" tw={760} size={38}>Không “chứng nhận”, không “đối tác”</Hang>
            <Hang x={120} y={670} w={1680} h={140} from={st(5) + 16} a={at(5, 'Ghi')} c={TEAL} n="✓" t="Ghi: có dùng công cụ Claude" tw={760} size={38}>Được, và nên ghi</Hang>
          </Scene>

          {/* 6 làm sạch dữ liệu */}
          <Scene from={st(6)} to={en(6)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bước 3. Giữ dữ liệu: <span style={{color: U.teal}}>hỏi cột nào không cần</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 180, opacity: V(f, at(6, 'Thử'))}}><Bang w={[150, 210, 230, 330, 200, 120, 220]} size={28} h={64} from={at(6, 'Thử')} rows={[['Mã đơn', 'Tên khách', 'SĐT', 'Địa chỉ', 'Sản phẩm', 'SL', 'Trạng thái'], ['D01', 'Trần Thu', '0900000001', '12 Đường A, Q3', 'Bánh mì', '4', 'Đã giao'], ['D02', 'Lê Minh', '0900000002', '5 Đường B, Thủ Đức', 'Combo', '1', 'Đang giao']]} noi={[[0, 1, at(6, 'bỏ'), RED], [0, 2, at(6, 'bỏ') + 4, RED], [0, 3, at(6, 'khu'), CAM]]} /></div>
            <div style={{position: 'absolute', left: 120, top: 440, opacity: V(f, at(6, 'sạch'))}}><Bang w={[150, 210, 260, 220, 150, 240]} size={30} h={66} from={at(6, 'sạch')} rows={[['Mã đơn', 'Mã khách', 'Khu vực', 'Sản phẩm', 'SL', 'Trạng thái'], ['D01', 'K01', 'Q3', 'Bánh mì', '4', 'Đã giao'], ['D02', 'K02', 'Thủ Đức', 'Combo', '1', 'Đang giao']]} noi={[[0, 1, at(6, 'sạch') + 6, TEAL], [0, 2, at(6, 'sạch') + 10, TEAL]]} /></div>
            <Vien at={at(6, 'sạch') + 20} x={960} y={760} c={U.teal} size={38}>✓ Bảng sạch, Claude đưa luôn</Vien>
          </Scene>

          {/* 7 ba thói quen */}
          <Scene from={st(7)} to={en(7)}>
            <TheTo x={120} y={170} w={540} h={460} from={st(7) + 6} a={at(7, 'Hỏi')} c={BLU} e="💬" t="Hỏi khách trước" s="Ghi lại bằng tin nhắn" size={44} es={150} />
            <TheTo x={690} y={170} w={540} h={460} from={st(7) + 10} a={at(7, 'Mỗi')} c={TIM} e="🗂️" t="Mỗi khách một Project" s="Không lẫn dữ liệu" size={42} es={150} />
            <TheTo x={1260} y={170} w={540} h={460} from={st(7) + 14} a={at(7, 'dọn')} c={TEAL} e="🧹" t="Xong việc thì dọn" s="Theo thỏa thuận" size={44} es={150} />
          </Scene>

          {/* 8 nói rõ dùng AI */}
          <Scene from={st(8)} to={en(8)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bước 4. Nói rõ <span style={{color: U.teal}}>có dùng AI</span></H1></div>
            <Khoi x={120} y={180} w={1680} h={520} at={at(8, 'Đoạn')} c={TEAL}><div style={{...T, fontSize: 36}}><b>“Cách tôi làm và dùng AI</b><D mt={14}><To a={at(8, 'tôi')} c={BLU}>Tôi có dùng Claude, một trợ lý AI, để soạn bản nháp</To> bài giới thiệu sản phẩm. Sau đó <To a={at(8, 'tự')} c={TEAL}>tôi tự đọc, kiểm tra thông tin và chỉnh sửa</To>. <To a={at(8, 'chịu')} c={CAM}>Tôi là người chịu trách nhiệm cuối cùng</To> (…)</D><D mt={14}>Tôi chỉ đưa vào AI những thông tin anh/chị đã đồng ý cho sử dụng. (…) Trước khi đăng, tôi gửi bản nháp để anh/chị xem. (…)”</D></div></Khoi>
            <div style={{position: 'absolute', left: 120, top: 740, display: 'flex', gap: 24}}><Dau a={at(8, 'Một')} c={TEAL} size={38}>≈ 105 chữ</Dau><Dau a={at(8, 'quảng')} c={TEAL} size={38}>0 câu quảng cáo</Dau></div>
          </Scene>

          {/* 9 cam kết */}
          <Scene from={st(9)} to={en(9)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', opacity: V(f, at(9, 'Chỉ'))}}><H1 size={58}>Chỉ giữ cam kết <span style={{color: U.teal}}>bạn làm được</span></H1></div>
            <div style={{position: 'absolute', left: 260, top: 330, display: 'flex', alignItems: 'center', gap: 60}}><div style={{width: 620, height: 300, borderRadius: 32, background: '#fff', borderTop: `14px solid ${BLU}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 50, boxSizing: 'border-box', opacity: V(f, at(9, 'Viết')), transform: `scale(${S(f, at(9, 'Viết'))})`}}><div style={{fontSize: 90}}>📝</div><H1 size={40}>Viết: “khách xem nháp trước”</H1></div><H1 size={80} c="#9aa5b1" style={{opacity: V(f, at(9, 'thì'))}}>→</H1><div style={{width: 560, height: 300, borderRadius: 32, background: '#fff', borderTop: `14px solid ${TEAL}`, boxShadow: '0 22px 56px rgba(20,40,80,0.16)', textAlign: 'center', paddingTop: 50, boxSizing: 'border-box', opacity: V(f, at(9, 'thì')), transform: `scale(${S(f, at(9, 'thì'))})`}}><div style={{fontSize: 90}}>📨</div><H1 size={40} c={TEAL}>Phải gửi nháp thật</H1></div></div>
          </Scene>

          {/* 10 báo giá gọn */}
          <Scene from={st(10)} to={en(10)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Bước 5. Báo giá: <span style={{color: RED}}>hỏi gọn</span></H1></div>
            <div style={{position: 'absolute', left: 120, top: 190, width: 720, opacity: V(f, at(10, 'Hỏi'))}}><Hoi size={38}>Viết báo giá cho việc “10 bài mô tả sản phẩm”. Dưới 150 chữ.</Hoi></div>
            <div style={{position: 'absolute', left: 900, top: 180, opacity: V(f, at(10, 'Hỏi') + 16)}}><Bang w={[320, 580]} size={32} h={66} from={at(10, 'Hỏi') + 16} rows={[['Nội dung', 'Chi tiết'], ['Số lượng', '10 bài'], ['Chỉnh sửa', '2 lần miễn phí'], ['Thời gian giao', '3–5 ngày làm việc'], ['Đơn giá', '150.000đ/bài'], ['Đặt cọc', '50% khi xác nhận'], ['Hiệu lực', '7 ngày']]} noi={[[4, 1, at(10, 'trăm'), RED], [5, 1, at(10, 'cọc'), RED], [6, 1, at(10, 'cọc') + 8, RED]]} /></div>
            <Vien at={at(10, 'Con')} x={480} y={640} c={RED} size={44}>Không con số nào là của bạn</Vien>
          </Scene>

          {/* 11 báo giá đủ */}
          <Scene from={st(11)} to={en(11)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={50}>Dặn đủ năm mục, <span style={{color: U.teal}}>chỗ chưa có để [ngoặc vuông]</span></H1></div>
            <Khoi x={120} y={180} w={1680} h={560} at={at(11, 'năm')} c={TEAL}><div style={{...T, fontSize: 33}}>“<b>Kết quả bàn giao:</b> 10 bài, mỗi bài khoảng <To a={at(11, 'ngoặc')} c={CAM} k={0.5}>[số chữ]</To> chữ, giọng văn <To a={at(11, 'ngoặc') + 4} c={CAM} k={0.5}>[phong cách]</To> (…)<D mt={12}><b>Số lần sửa:</b> <To a={at(11, 'ngoặc') + 8} c={CAM} k={0.5}>[số lần]</To> lần (…)</D><D mt={12}><b>Không bao gồm:</b> nghiên cứu từ khóa, chụp/chỉnh ảnh, đăng bài lên website (…)</D><D mt={12}><b>Khách cung cấp:</b> danh sách 10 sản phẩm, thông số (…)</D><D mt={12}><b>Thời gian duyệt:</b> khách phản hồi trong <To a={at(11, 'ngoặc') + 12} c={CAM} k={0.5}>[số]</To> ngày (…)</D><D mt={12}><b>Phí:</b> <To a={at(11, 'tự')} c={RED} k={0.5}>[số tiền]</To> VNĐ (…)”</D></div></Khoi>
            <Vien at={at(11, 'thời')} x={960} y={810} c="#0e1628" size={40}>⏱️ Giá: dựa trên thời gian thật của vài việc đầu</Vien>
          </Scene>

          {/* 12 ba nghĩa vụ */}
          <Scene from={st(12)} to={en(12)}>
            <div style={{position: 'absolute', left: 120, top: 80}}><H1 size={52}>Ba nghĩa vụ <span style={{color: CAM}}>hay quên</span></H1></div>
            <Hang x={120} y={190} w={1680} h={150} from={st(12) + 4} a={at(12, 'thuế')} c={BLU} n="1" t="Thuế" tw={520} size={36}>Thu nhập làm thêm thuộc diện thuế thu nhập cá nhân</Hang>
            <Hang x={120} y={360} w={1680} h={150} from={st(12) + 8} a={at(12, 'nhãn')} c={TIM} n="2" t="Gắn nhãn nội dung AI" tw={520} size={36}>Luật Trí tuệ nhân tạo 2025, Điều 11</Hang>
            <Hang x={120} y={530} w={1680} h={150} from={st(12) + 12} a={at(12, 'quảng')} c={CAM} n="3" t="Không gửi quảng cáo bừa" tw={520} size={36}>Chỉ gửi cho người đã đồng ý (NĐ 91/2020)</Hang>
            <Vien at={at(12, 'cơ')} x={960} y={790} c="#0e1628" size={42}>Không chắc: hỏi cơ quan thuế hoặc luật sư</Vien>
          </Scene>

          {/* 13 nhìn lại */}
          <Scene from={st(13)} to={en(13)}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center'}}><H1 size={56}>Từ bài 1 tới đây, bạn đã biết</H1></div>
            <div style={{position: 'absolute', left: 120, top: 300, width: 1680, display: 'flex', justifyContent: 'center', gap: 30}}>{([['❓ Hỏi rõ', at(13, 'hỏi'), BLU], ['🔍 Kiểm kỹ', at(13, 'kiểm'), TEAL], ['📦 Đóng gói', at(13, 'đóng'), TIM], ['✋ Dừng đúng chỗ', at(13, 'dừng'), CAM]] as const).map(([t, a, c]) => <Dau key={t} a={a} c={c} size={46}>{t}</Dau>)}</div>
            <Vien at={at(13, 'Đó')} x={960} y={600} c="#0e1628" size={52}>💰 Đó mới là thứ khách trả tiền</Vien>
          </Scene>

          {/* 14 */}
          <Scene from={st(14)} to={TOTAL + 30} noOut>
            <Ket viec={[['Viết mục “Cách tôi làm và dùng AI”', 'Dưới 150 chữ', at(14, 'Một')], ['Làm sạch một bảng', 'Bỏ cột không cần', at(14, 'Hai')], ['Báo giá có [ngoặc vuông]', 'Tự điền giá', at(14, 'Ba')]]} hen={at(14, 'Chúc')} tiep="Khóa tiếp: Làm website với Claude Code trên Desktop" chu={at(14, 'tế')} ghi={<>Kết quả chạy thật, Sonnet 5.5, ngày 25/11/2026, có rút gọn (dấu (…)), mỗi lời giao chạy một lần.<br />Bài không phải tư vấn pháp lý hay thuế. Dữ liệu đơn hàng là dữ liệu giả.</>} />
          </Scene>

          <Buoc at={st(4) + 4} out={en(4) - 6} n="1" text="Chọn việc" />
          <Buoc at={st(5) + 4} out={en(5) - 6} n="2" text="Điều khoản" />
          <Buoc at={st(6) + 4} out={en(7) - 6} n="3" text="Dữ liệu" />
          <Buoc at={st(8) + 4} out={en(9) - 6} n="4" text="Nói rõ AI" />
          <Buoc at={st(10) + 4} out={en(11) - 6} n="5" text="Báo giá" />
          {!mcDebug && <Brand />}
          <PhuDe vo={vo} tl={tl} />
          <Chuong list={CHAP.map(([name, a, b]) => ({name, from: st(a), to: en(b)}))} />
        </AbsoluteFill>
      </DebugCtx.Provider>
    </FormatCtx.Provider>
  );
};
