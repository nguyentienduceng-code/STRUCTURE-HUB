export const group = (key, label, fields) => ({ key, label, fields });
export const rows = (key, label, fields, examples) => ({ key, label, fields, examples });
export const fieldsToValues = fields => Object.fromEntries(fields.map(field => {
  if (Array.isArray(field)) return [field[0], field[2]];
  if (field.examples) return [field.key, field.examples.map(row => ({ ...fieldsToValues(field.fields), ...row }))];
  return [field.key, fieldsToValues(field.fields)];
}));
