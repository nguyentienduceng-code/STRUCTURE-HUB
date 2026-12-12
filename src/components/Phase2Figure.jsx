import TechnicalFigure from './TechnicalFigure';

const figures = {
  gamma_n_divergence: [620, 472, 'Hệ số tầm quan trọng khi kiểm tra phần thân và truyền nội lực xuống nền móng.'],
  wind_uplift_and_concurrent_nm: [620, 635, 'Ví dụ tải bốc mái và cách giữ cặp nội lực N, M từ cùng một tổ hợp.'],
  geo_sanity_and_tcvn9153: [620, 646, 'Hai bước sàng lọc độ bão hòa và xử lý giá trị dị thường trong mẫu đất.'],
  excavation_drift_hcm: [620, 474, 'Tỷ lệ chuyển vị tường chắn theo chiều sâu đào trong các trường hợp khảo sát tại TP.HCM.'],
  fire_and_transfer_shoring: [620, 656, 'Đường nhiệt độ khi cháy và tỷ số sử dụng của các sàn đỡ tầng chuyển trong ví dụ.'],
  highrise_7_risk_zones: [620, 338, 'Mặt cắt nhà cao tầng và các vị trí cần kiểm tra từ móng đến mái.'],
};

export default function Phase2Figure({ name, description }) {
  const dimensions = figures[name];
  if (!dimensions) return null;
  const [width, height, caption] = dimensions;
  return (
    <TechnicalFigure filename={`phase2/fig_p2_${name}.png`} width={width} height={height}
      alt={description || caption} openLabel="Xem hình lớn">
      {description || caption}
    </TechnicalFigure>
  );
}
