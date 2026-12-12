function Diagram({ label, height, caption, children }) {
  return (
    <figure className="tech-figure">
      <svg className="tech-diagram" viewBox={`0 0 420 ${height}`} role="img" aria-label={label}>
        {children}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function GradingDiagram() {
  return (
    <Diagram
      label="Hai hệ thống phân cấp công trình. Quản lý xây dựng dùng cấp Đặc biệt và I đến IV. Thiết kế xây dựng xác định cấp hậu quả C1 đến C3, thời hạn sử dụng mức 1 đến 4 và phân loại kỹ thuật về cháy."
      height={252}
      caption={<>Cùng một công trình cần xác định cấp theo từng mục đích. <a href="https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/34-bxd.pdf">34/2026/TT-BXD — Điều 2 — trang 1–2 — cấp công trình</a> và <a href="https://congbao.chinhphu.vn/tai-ve-van-ban-so-05-2022-tt-bxd-38309-42557?format=pdf#page=6">QCVN 03:2022/BXD — Mục 2.1–2.3, Bảng 1 — Công báo trang 91–93 — phân cấp thiết kế</a>.</>}
    >
      <rect className="diagram-node" x="114" y="8" width="192" height="34" rx="7" />
      <text className="diagram-heading" x="210" y="30" textAnchor="middle">Cùng một công trình</text>
      <path className="diagram-line" d="M210 42V54H104V67 M210 54H316V67 M100 63l4 4 4-4 M312 63l4 4 4-4" />
      <rect className="diagram-area" x="8" y="72" width="192" height="170" rx="8" />
      <rect className="diagram-area" x="220" y="72" width="192" height="170" rx="8" />
      <g textAnchor="middle">
        <text className="diagram-heading" x="104" y="99">Quản lý xây dựng</text>
        <text className="diagram-label" x="104" y="120">TT 34/2026/TT-BXD</text>
        <text className="diagram-heading" x="316" y="99">Thiết kế xây dựng</text>
        <text className="diagram-label" x="316" y="120">QCVN 03:2022/BXD</text>
        <path className="diagram-gridline" d="M22 132H186 M234 132H398" />
        <text x="104" y="159">Cấp công trình</text>
        <text className="diagram-heading" x="104" y="184">Đặc biệt, I, II, III, IV</text>
        <text className="diagram-label" x="104" y="214">Phụ lục I và II</text>
        <text x="316" y="156">Cấp hậu quả C1–C3</text>
        <text x="316" y="181">Tuổi thọ Mức 1–4</text>
        <text x="316" y="206">Phân loại về cháy</text>
      </g>
    </Diagram>
  );
}

export function ExcavationDiagram() {
  return (
    <Diagram
      label="Mặt cắt hố đào, tường vây và công trình lân cận. Chiều sâu Hk đo từ mặt đất đến đáy hố. Bán kính sơ bộ R ah đo ngang từ mép hố đến ranh vùng ảnh hưởng."
      height={218}
      caption={<>Vùng ảnh hưởng sơ bộ <var>R</var><sub>ah</sub> (ký hiệu <var>r</var><sub>e</sub> trong tiêu chuẩn) phụ thuộc chiều sâu và hệ chống giữ. Ví dụ sơ đồ dùng tường bê tông cốt thép có sàn chống. <a href="https://ktxdbinhdinh.vn/wp-content/uploads/tvpl/1198/TCVN-9362-2026_TCVNTKNhaVaCtr.pdf">TCVN 9362:2026 — Điều 8.36–8.37 — trang 158–159 — dự báo vùng ảnh hưởng</a>.</>}
    >
      <text className="diagram-heading" x="16" y="24">Vùng ảnh hưởng hố đào</text>
      <path className="diagram-surface" d="M16 151H133V79H404V181H16Z" />
      <rect className="diagram-area" x="133" y="79" width="225" height="102" />
      <path className="diagram-line diagram-dashed" d="M358 72V181" />
      <path className="diagram-line" d="M130 75H136V173H130Z M16 107H130 M16 114H130" />
      <path className="diagram-surface" d="M197 79V55H203V39H259V55H265V79Z M191 79H271V86H191Z" />
      <path className="diagram-gridline" d="M204 56H259 M230 39V79" />
      <path className="diagram-line" d="M49 79V151 M45 84l4-5 4 5 M45 146l4 5 4-5 M40 79H64 M40 151H64" />
      <text x="57" y="137">H<tspan baselineShift="sub" fontSize="11">k</tspan></text>
      <text className="diagram-label" x="68" y="100">Sàn chống</text>
      <text className="diagram-label" x="143" y="133">Tường vây</text>
      <text className="diagram-label" x="278" y="59">Nhà hiện hữu</text>
      <text className="diagram-label" x="365" y="118">Ranh</text>
      <text className="diagram-label" x="365" y="135">sơ bộ</text>
      <path className="diagram-line" d="M133 181V207 M358 181V207 M133 201H358 M139 197l-6 4 6 4 M352 197l6 4-6 4" />
      <rect className="diagram-node" x="223" y="187" width="46" height="25" rx="5" />
      <text x="246" y="203" textAnchor="middle">R<tspan baselineShift="sub" fontSize="11">ah</tspan></text>
    </Diagram>
  );
}

export function FootingPressureDiagram() {
  return (
    <Diagram
      label="Áp lực đáy móng. Tải đúng tâm cho biểu đồ chữ nhật. Tải lệch tâm nhỏ hơn L chia 6 cho biểu đồ hình thang, áp lực lớn hơn ở phía tải lệch về."
      height={218}
      caption={<>Khi <var>e</var> = <var>L</var>/6, áp lực bằng 0 tại một mép. Với <var>e</var> &gt; <var>L</var>/6, biểu đồ tam giác chỉ trải trên phần đáy tiếp xúc. <a href="https://ktxdbinhdinh.vn/wp-content/uploads/tvpl/1198/TCVN-9362-2026_TCVNTKNhaVaCtr.pdf">TCVN 9362:2026 — Điều 5.6.2.13–5.6.2.15, Hình 1 — trang 45–47 — áp lực đáy móng</a>.</>}
    >
      <text className="diagram-heading" x="16" y="24">Phân bố áp lực đáy móng</text>
      <path className="diagram-gridline" d="M210 40V202" />
      <g textAnchor="middle">
        <text x="104" y="50">Đúng tâm</text>
        <text x="316" y="50">Lệch tâm một phương</text>
        <text className="diagram-label" x="104" y="72">e = 0</text>
        <text className="diagram-label" x="316" y="72">0 &lt; e &lt; L/6</text>
      </g>
      <path className="diagram-line diagram-dashed" d="M104 78V130 M316 78V130" />
      <path className="diagram-surface" d="M37 123H171V135H37Z M249 123H383V135H249Z" />
      <path className="diagram-force" d="M104 88v30m-5-6 5 6 5-6 M288 88v30m-5-6 5 6 5-6" />
      <text className="diagram-force-label" x="114" y="104">N</text>
      <text className="diagram-force-label" x="268" y="104">N</text>
      <path className="diagram-line" d="M289 98h26m-20-4-6 4 6 4m14-8 6 4-6 4" />
      <text className="diagram-label" x="326" y="104">e</text>
      <path className="diagram-area" d="M37 135H171V166H37Z M249 135H383V153L249 179Z" />
      <path className="diagram-line" d="M37 185V207 M171 185V207 M37 202H171 M249 190V207 M383 184V207 M249 202H383" />
      <rect className="diagram-node" x="92" y="191" width="24" height="21" rx="5" />
      <rect className="diagram-node" x="304" y="191" width="24" height="21" rx="5" />
      <text x="104" y="207" textAnchor="middle">L</text>
      <text x="316" y="207" textAnchor="middle">L</text>
      <text x="104" y="157" textAnchor="middle">p</text>
      <text x="254" y="163">p<tspan baselineShift="sub" fontSize="10">max</tspan></text>
      <text x="409" y="171" textAnchor="end">p<tspan baselineShift="sub" fontSize="10">min</tspan></text>
      <path className="diagram-line" d="M379 157l6 7" />
    </Diagram>
  );
}

export function TransferBeamDiagram() {
  return (
    <Diagram
      label="Giàn ảo dầm chuyển. Tải cột đi vào nút nén CCC, truyền qua hai thanh chống xiên đến gối CCT. Thanh giằng dưới chịu kéo. Góc giữa thanh chống và thanh giằng tại gối tối thiểu 25 độ."
      height={232}
      caption={<>Nút CCC nhận tải cột. Hai nút CCT tại gối tiếp nhận thanh giằng chịu kéo. Góc giữa trục thanh chống và trục thanh giằng tại nút phải đạt ít nhất 25° theo ACI 318-25, Điều 23.2.7.</>}
    >
      <text className="diagram-heading" x="16" y="24">Đường truyền lực qua dầm chuyển</text>
      <path className="diagram-surface" d="M40 63H186V45H234V63H380V150H40Z M49 150H91V171H49Z M329 150H371V171H329Z" />
      <path className="diagram-force" d="M70 138L210 68 350 138 M210 36V62 M205 55l5 7 5-7" />
      <path className="diagram-tie" d="M70 138H350" />
      <path className="diagram-accent" d="M70 195V173 M65 179l5-6 5 6 M350 195V173 M345 179l5-6 5 6" />
      <path className="diagram-line" d="M115 138A45 45 0 0 0 110 118" />
      <circle className="diagram-node" cx="210" cy="68" r="5" />
      <circle className="diagram-node" cx="70" cy="138" r="5" />
      <circle className="diagram-node" cx="350" cy="138" r="5" />
      <text className="diagram-force-label" x="222" y="53">P<tspan baselineShift="sub" fontSize="11">u</tspan></text>
      <text x="210" y="91" textAnchor="middle">CCC</text>
      <text className="diagram-label" x="62" y="123" textAnchor="end">CCT</text>
      <text className="diagram-label" x="358" y="123">CCT</text>
      <text className="diagram-label" x="121" y="129">θ ≥ 25°</text>
      <text className="diagram-label" x="210" y="177" textAnchor="middle">Phản lực gối</text>
      <path className="diagram-force" d="M20 215H50" />
      <text className="diagram-force-label" x="61" y="220">Thanh chống nén</text>
      <path className="diagram-tie" d="M227 215H257" />
      <text className="diagram-tie-label" x="268" y="220">Thanh giằng kéo</text>
    </Diagram>
  );
}

const FIRE_DURATION = 120;
const FIRE_AXIS_MAX = 1100;
const timeTicks = [0, 30, 60, 90, FIRE_DURATION];
const temperatureTicks = [0, 200, 400, 600, 800, 1000];

function timeToX(minutes) {
  return 56 + 334 * minutes / FIRE_DURATION;
}

function temperatureToY(celsius) {
  return 206 - 160 * celsius / FIRE_AXIS_MAX;
}

const fireCurve = Array.from({ length: FIRE_DURATION + 1 }, (_, minutes) => {
  const celsius = 20 + 345 * Math.log10(8 * minutes + 1);
  return `${timeToX(minutes).toFixed(2)},${temperatureToY(celsius).toFixed(2)}`;
}).join(' ');

export function FireCurveDiagram() {
  return (
    <Diagram
      label="Đường cong gia nhiệt chuẩn ISO 834. Nhiệt độ khí lò tăng nhanh từ 20 độ C rồi tăng chậm dần đến khoảng 1.049 độ C ở phút 120."
      height={258}
      caption={<>Đường cong danh định biểu diễn nhiệt độ khí lò theo thời gian. <a href="https://www.iso.org/standard/83943.html">ISO — thử nghiệm chịu lửa</a>. <a href="https://eurocodes.jrc.ec.europa.eu/sites/default/files/2021-12/handbook5.pdf#page=16">Phương trình đường gia nhiệt chuẩn — tài liệu JRC, Hình 4</a>.</>}
    >
      <text className="diagram-heading" x="16" y="24">Đường gia nhiệt chuẩn ISO 834</text>
      <text className="diagram-label" x="56" y="45">Nhiệt độ khí lò (°C)</text>
      {temperatureTicks.map(celsius => {
        const y = temperatureToY(celsius);
        return (
          <g key={celsius}>
            <path className="diagram-gridline" d={`M56 ${y}H390`} />
            <text className="diagram-label" x="47" y={y + 4} textAnchor="end">{celsius}</text>
          </g>
        );
      })}
      {timeTicks.map(minutes => {
        const x = timeToX(minutes);
        return (
          <g key={minutes}>
            <path className="diagram-gridline" d={`M${x} 49V206`} />
            <text className="diagram-label" x={x} y="225" textAnchor="middle">{minutes}</text>
          </g>
        );
      })}
      <path className="diagram-line" d="M56 50V206H392" />
      <polyline className="diagram-force" points={fireCurve} />
      <text className="diagram-label" x="390" y="248" textAnchor="end">Thời gian (phút)</text>
    </Diagram>
  );
}

export function TankWallDiagram() {
  return (
    <Diagram height={205}
      label="Hai trường hợp gây uốn thành bể. Áp lực nước trong bể đầy và áp lực đất, nước ở ngoài bể rỗng tác động ngược chiều nhau."
      caption="Xét riêng bể đầy chưa lấp đất và bể rỗng chịu áp lực bên ngoài. Chọn mô men dài hạn và mô men tổng theo cùng mặt chịu kéo.">
      <text x="100" y="28" textAnchor="middle" className="diagram-heading">Bể đầy</text>
      <text x="315" y="28" textAnchor="middle" className="diagram-heading">Bể rỗng</text>
      <path className="diagram-gridline" d="M210 14v175" />
      <path className="diagram-surface" d="M118 50h16v110h52v17H30v-17h88ZM280 50h16v110h87v17H230v-17h50Z" />
      <path className="diagram-area" d="M46 65h72v95H46Z M296 65h89v95h-89Z" />
      <path className="diagram-force" d="M103 86h14m-5-4 5 4-5 4M78 115h39m-5-4 5 4-5 4M55 145h62m-5-4 5 4-5 4M314 86h-17m5-4-5 4 5 4M342 115h-45m5-4-5 4 5 4M375 145h-78m5-4-5 4 5 4" />
      <text x="79" y="197" textAnchor="middle">Nước trong bể</text>
      <text x="334" y="197" textAnchor="middle">Đất và nước bên ngoài</text>
    </Diagram>
  );
}

export function CfrpBeamDiagram() {
  return (
    <Diagram height={184}
      label="Mặt cắt dầm bê tông. Cốt thép chịu kéo nằm trong tiết diện. Lớp CFRP dán ở đáy dầm, cách biên nén xa hơn cốt thép."
      caption="Xác định vị trí cốt thép và lớp CFRP từ cùng mép nén. Kiểm tra biến dạng ban đầu, bong tách và neo riêng.">
      <path className="diagram-surface" d="M65 20h110v137H65Z" />
      <path className="diagram-area" d="M65 20h110v33H65Z" />
      <path className="diagram-line diagram-dashed" d="M50 53h141" />
      <circle className="diagram-node" cx="88" cy="134" r="5" />
      <circle className="diagram-node" cx="120" cy="134" r="5" />
      <circle className="diagram-node" cx="152" cy="134" r="5" />
      <path className="diagram-accent" d="M65 164h110" />
      <path className="diagram-line" d="M175 36h41m-61 98h61m-41 30h41" />
      <text x="229" y="41">Vùng nén bê tông</text>
      <text x="229" y="139">Cốt thép chịu kéo</text>
      <text x="229" y="169">Lớp CFRP dán đáy</text>
    </Diagram>
  );
}

export function BasePlateDiagram() {
  return (
    <Diagram height={194}
      label="Mặt cắt nguyên lý chân cột thép gồm bản đế, bu lông neo và khóa chống trượt dưới bản đế."
      caption="Đọc N, M và V từ cùng một tổ hợp. Sơ đồ chỉ định vị bản đế, hàng neo và khóa chống trượt.">
      <path className="diagram-area" d="M30 115h195v58H30Z" />
      <path className="diagram-surface" d="M87 34h80v63H87Z M41 97h171v16H41Z" />
      <path className="diagram-line" d="M62 90v63h13m122-63v63h-13" />
      <path className="diagram-surface" d="M116 113h24v36h-24Z" />
      <path className="diagram-force" d="M127 9v24m-5-5 5 5 5-5M36 56h48m-5-5 5 5-5 5" />
      <text x="144" y="22">N</text><text x="51" y="47">V</text>
      <path className="diagram-line" d="M212 104h24m-39 25h39m-96 19h96" />
      <text x="248" y="109">Bản đế</text>
      <text x="248" y="134">Bu lông neo</text>
      <text x="248" y="156">Khóa chống trượt</text>
    </Diagram>
  );
}

export function PurlinUpliftDiagram() {
  return (
    <Diagram height={180}
      label="Xà gồ tiết diện Z đỡ mái. Các mũi tên gió hút hướng lên, vuông góc với mặt mái trong sơ đồ nguyên lý."
      caption="Sơ đồ gió hút mái và tiết diện Z. Kiểm tra sức kháng với điều kiện giữ cánh và nối chồng thực tế.">
      <path className="diagram-gridline" d="M246 18v145" />
      <text x="122" y="28" textAnchor="middle" className="diagram-heading">Gió hút mái</text>
      <path className="diagram-surface" d="M20 88h202v12H20Z M44 100l15 20H29Z M199 100l15 20h-30Z" />
      <path className="diagram-force" d="M49 87V49m-4 6 4-6 4 6M97 87V49m-4 6 4-6 4 6M145 87V49m-4 6 4-6 4 6M193 87V49m-4 6 4-6 4 6" />
      <path className="diagram-line" d="M44 135h155m-6-4 6 4-6 4m-143-8-6 4 6 4" />
      <text x="122" y="160" textAnchor="middle">Nhịp xà gồ</text>
      <text x="330" y="28" textAnchor="middle" className="diagram-heading">Tiết diện Z</text>
      <path className="diagram-accent" d="M274 112v13h49l15-66h51v13" />
      <text x="330" y="160" textAnchor="middle">Mặt cắt nguyên lý</text>
    </Diagram>
  );
}

export function SlabDeflectionDiagram() {
  return (
    <Diagram height={187}
      label="Tại giữa nhịp, võng gia tăng bằng chênh lệch độ võng toàn phần và độ võng đã có trước khi lắp vách."
      caption="Đọc võng trước khi lắp vách và võng toàn phần tại cùng vị trí. Hiệu giữa hai kết quả là võng gia tăng.">
      <path className="diagram-gridline" d="M20 36h380" />
      <path className="diagram-line diagram-dashed" d="M20 36Q210 122 400 36" />
      <path className="diagram-accent" d="M20 36Q210 200 400 36" />
      <path className="diagram-line" d="M210 79v39m-4-7 4 7 4-7m-8-25 4-7 4 7" />
      <text x="231" y="103" className="diagram-heading">Võng gia tăng</text>
      <path className="diagram-line diagram-dashed" d="M23 139h30" />
      <text x="62" y="145">Trước khi lắp vách</text>
      <path className="diagram-accent" d="M23 164h30" />
      <text x="62" y="170">Võng toàn phần</text>
    </Diagram>
  );
}
