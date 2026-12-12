const ratioFormat = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 3 });

export function formatRatio(ratio) {
  if (!Number.isFinite(ratio)) return '—';
  if (ratio !== 1 && ratioFormat.format(ratio) === '1') {
    return String(ratio).replace('.', ',');
  }
  return ratioFormat.format(ratio);
}

export function checkLabel(utilization) {
  return utilization.passed ? 'Đạt điều kiện đang xét' : 'Không đạt điều kiện đang xét';
}

export function statusTextColor(utilization) {
  switch (utilization.level) {
    case 'SAFE': return 'var(--text-success)';
    case 'OPTIMAL':
    case 'WARNING': return 'var(--text-warning)';
    case 'FAIL': return 'var(--text-danger)';
    default: return 'var(--text-secondary)';
  }
}
