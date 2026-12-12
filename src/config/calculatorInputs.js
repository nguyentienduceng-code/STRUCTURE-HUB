export const liveLoadAreaMax = 5000;
export const windHeightMax = 300;

export function inputNumber(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(value.trim())) {
    return Number(value);
  }
  return NaN;
}

export const punchingStirrupFields = [
  { key: 'stirrupDia', label: 'Đường kính đai (mm)', min: 4, max: 25 },
  { key: 'stirrupLegs', label: 'Số nhánh hữu hiệu trong một bước dọc đường bao', min: 1, max: 6, integer: true },
  { key: 'stirrupSpacing', label: 'Bước theo chu vi (mm)', min: 50, max: 300 },
  { key: 'outerExtent', label: 'Từ mép cột đến hàng đai cuối (mm)', min: 0, exclusive: true },
  { key: 'outerF', label: 'Lực thuần tại đường bao ngoài (kN)', min: 0 },
  { key: 'outerMx', label: 'Mô men kiểm tra quanh trục x tại đường bao ngoài (kN·m)' },
  { key: 'outerMy', label: 'Mô men kiểm tra quanh trục y tại đường bao ngoài (kN·m)' },
];

export function punchingStirrupIssues(inputs) {
  return punchingStirrupFields.flatMap(({ key, label, min, max, integer, exclusive }) => {
    const raw = inputs[key];
    const value = inputNumber(raw);
    if (raw == null || raw === '') return [{ key, message: `${label}: chưa nhập.` }];
    if (!Number.isFinite(value) || (exclusive ? value <= min : value < min) || value > max || (integer && !Number.isInteger(value))) {
      return [{ key, message: `${label}: ${max == null ? (min == null ? 'nhập số hữu hạn' : exclusive ? 'nhập số dương' : 'nhập số không âm') : `nhập ${integer ? 'số nguyên ' : ''}từ ${min} đến ${max}`}.` }];
    }
    return [];
  });
}

export function deadLoadFloorIssues(layers, allowable) {
  if (!Array.isArray(layers)) return [{ key: 'addLayer', message: 'Danh sách lớp sàn không hợp lệ.' }];
  const issues = layers.flatMap((layer, index) => {
    const fields = layer.loadK != null && layer.thickness === 0
      ? [['loadK', 'Tải phân bố trực tiếp (kN/m²)']]
      : [['thickness', 'Chiều dày (mm)'], ['density', 'Trọng lượng riêng (kN/m³)']];
    return [...fields, ['gammaF', 'Hệ số tải trọng γf']].flatMap(([key, label]) => {
      const raw = layer[key];
      const value = inputNumber(raw);
      if (Number.isFinite(value) && value > 0) return [];
      const problem = raw == null || raw === '' ? 'chưa nhập' : `giá trị ${raw} không hợp lệ`;
      return [{ key, row: index, message: `Lớp ${index + 1} · ${label}: ${problem}. Nhập giá trị dương hoặc bỏ lớp.` }];
    });
  });
  if (!layers.length) issues.push({ key: 'addLayer', message: 'Thêm ít nhất một lớp sàn để tính.' });
  if (!(inputNumber(allowable) > 0) || !Number.isFinite(inputNumber(allowable))) {
    issues.push({ key: 'allowableFloorGd', message: 'Giới hạn tĩnh tải sàn phải là số dương (kN/m²).' });
  }
  return issues;
}
