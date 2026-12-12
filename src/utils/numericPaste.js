export function handleNumericPaste(event) {
  const field = event.target;
  if (!(field instanceof HTMLInputElement) || field.type !== 'number') return;
  const raw = event.clipboardData.getData('text').trim();
  if (!raw) return;

  const ambiguous = /^[-+]?[1-9]\d{0,2}[.,]\d{3}$/.test(raw);
  const plainNumber = /^[-+]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(raw);
  if (ambiguous || !plainNumber) {
    event.preventDefault();
    field.setCustomValidity(ambiguous
      ? 'Số dán có cách hiểu khác nhau. Bỏ dấu nhóm nghìn hoặc gõ trực tiếp số thập phân.'
      : 'Dán một số, bỏ đơn vị và dấu nhóm nghìn.');
    field.reportValidity();
    return;
  }

  const normalized = raw.replace(',', '.').replace(/^\+/, '');
  field.setCustomValidity('');
  if (normalized === raw) return;

  event.preventDefault();
  // Forward the normalized number through the same input event as typing.
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setValue.call(field, normalized);
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

export function clearNumericPasteError(event) {
  if (event.target instanceof HTMLInputElement && event.target.type === 'number') {
    event.target.setCustomValidity('');
  }
}
