import { evaluateUtilization, buildSkillBridgePayload } from './calculatorEngines.js';

function number(value, label, { min = -Infinity, max = Infinity, exclusive = false, integer = false } = {}) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max ||
      (exclusive && value === min) || (integer && !Number.isInteger(value))) {
    throw new RangeError(`Kiểm tra dữ liệu đầu vào: ${label}.`);
  }
  return value;
}

const positive = (value, label) => number(value, label, { min: 0, exclusive: true });
const nonNegative = (value, label) => number(value, label, { min: 0 });
const optional = (value, label, check = positive) => value == null ? null : check(value, label);
const sum = values => values.reduce((total, v) => total + v, 0);
const eta = (demand, capacity) => evaluateUtilization(demand / positive(capacity, 'khả năng chịu lực')).eta;
const verdict = ratio => ratio == null ? 'UNVERIFIED' : evaluateUtilization(ratio).passed ? 'PASS' : 'FAIL';
const roundFactor = value => Number(value.toFixed(10));

const stepFormat = new Intl.NumberFormat('vi-VN', { maximumSignificantDigits: 6 });
const n = value => Number.isFinite(value) ? stepFormat.format(value) : 'chưa đủ dữ liệu';

function finish(standard, outputs, logs, warnings = []) {
  return { ...outputs, Standard_Method: standard, Calculation_Logs: logs.filter(log => log && log.value != null), warnings };
}

export function buildPhase2Handoff(moduleId, moduleName, inputs, result) {
  const { Standard_Method: standard, Calculation_Logs, ...outputs } = result;
  const payload = buildSkillBridgePayload({
    moduleName, standard, inputs, outputs, steps: Calculation_Logs.map(log => log.equation),
  });
  return {
    ...payload,
    module_id: moduleId,
    status: 'NEED_REVIEW',
    utilization_ratio_eta: null,
    confidence_level: 'PRELIMINARY',
    policy_evaluation: { eta: null, status_code: 'NEED_REVIEW', hold_point: true },
    calculation_module: { id: moduleId, name: moduleName, standard, confidence_level: 'PRELIMINARY', status: 'NEED_REVIEW' },
    Calculation_Logs,
    Standard_Method: standard,
  };
}

export function calculateComboGeneratorPro(input) {
  const { projectType, consequenceClass, loadPatterns: p, includeNotionalLoadAISC } = input;
  const gamma = { C1: 0.87, C2: 1, C3: 1.15 }[consequenceClass];
  const foundationTarget = { C1: 1, C2: 1.15, C3: 1.2 }[consequenceClass];
  if (!gamma || !['RC_HIGHRISE', 'PEB_CRANE', 'BASEMENT_ONLY'].includes(projectType)) {
    throw new RangeError('Chọn loại công trình và cấp hậu quả.');
  }
  const loadName = name => {
    if (typeof name !== 'string' || !/^[\p{L}\p{N}][\p{L}\p{N} _.()-]{0,59}$/u.test(name)) {
      throw new RangeError('Tên load case phải bắt đầu bằng chữ hoặc số và không chứa dấu ngoặc kép.');
    }
    return name;
  };
  const activeDead = Object.entries({ DL_RC: 1.1, DL_STEEL: 1.05, SDL_FINISH: 1.2, DL_SOIL: 1.15, DL_LIQUID: 1 })
    .filter(([name]) => p[name])
    .map(([name, factor]) => [name, p.permanentFactors?.[name] == null ? factor : positive(p.permanentFactors[name], name)]);
  const live = (p.liveLoads ?? []).map(q => ({
    ...q,
    name: loadName(q.name),
    qk: nonNegative(q.qk_kPa, 'qk'),
    factor: positive(q.gamma_f, 'γf hoạt tải theo hồ sơ'),
    psiL: number(q.psi_L, 'ψL', { min: 0, max: 1 }),
    psiE: number(q.psi_Ei, 'ψEi', { min: 0, max: 1 }),
  }));
  const w0 = nonNegative(p.wind?.W0_kPa ?? 0, 'W₀');
  const axes = p.wind?.includeTorsion ? ['X', 'Y', 'Mz'] : ['X', 'Y'];
  const windCases = w0 ? axes.flatMap(axis => ['POS', 'NEG'].flatMap(sign =>
    (p.wind.includeInternalCi ? ['CI_POS', 'CI_NEG'] : ['']).map(ci => ['W', axis, sign, ci].filter(Boolean).join('_')))) : [];
  const eq = p.seismic?.enabled;
  const craneCount = number(p.crane?.count ?? 0, 'số cầu trục', { min: 0, max: 2, integer: true });
  if (craneCount && !/^[1-8]K$/.test(p.crane.dutyClass)) throw new RangeError('Chọn chế độ cầu trục 1K–8K.');
  if (eq) {
    positive(p.seismic.gamma_I, 'γI đã khai báo trong phổ');
    if (!['TYPE_1_NORTH', 'TYPE_2_SOUTH'].includes(p.seismic.spectrumType)) throw new RangeError('Chọn phổ động đất.');
  }

  const serviceDead = activeDead.map(([name]) => [name, 1]);
  const holdingDead = activeDead.filter(([name]) => name !== 'DL_LIQUID').map(([name]) => [name, 0.9]);
  const qShort = live.map(q => [q.name, 1]);
  const qSustained = live.map(q => [q.name, q.isLongTerm ? 1 : q.psiL]);
  const qSeismic = live.map(q => [q.name, q.psiE]);
  const variable = live.map(q => [q.name, q.factor]);
  const qAccompany = variable.map(([name, factor]) => [name, 0.9 * factor]);
  const qGravity = variable.map(([name, factor], index) => [name, factor * (index === 0 ? 1 : 0.9)]);
  const strength = [];
  const foundation = [];
  const sls = [];
  const envelopes = { ENV_ULS_STRENGTH: [], ENV_ULS_UPLIFT: [], ENV_CRANE: [] };
  const usedCases = [...activeDead.map(([name]) => name), ...windCases, ...live.map(q => q.name)];
  if (new Set(usedCases.map(name => name.toUpperCase())).size !== usedCases.length) {
    throw new RangeError('Tên load case bị trùng.');
  }
  if (!usedCases.length && !eq && !craneCount && !p.uplift && !p.fireTruck) {
    throw new RangeError('Cần chọn ít nhất một trường hợp tải.');
  }
  const entry = (code, terms, scale = 1) => {
    const factors = terms.filter(([, factor]) => factor !== 0).map(([name, factor]) => ({
      case: name, factor: roundFactor(scale * factor),
    }));
    return { code, factors, formula: factors.map(({ case: name, factor }, i) =>
      `${i > 0 ? (factor < 0 ? ' − ' : ' + ') : (factor < 0 ? '−' : '')}${Math.abs(factor)} × ${name}`).join('') };
  };
  function addUls(code, terms, group = 'ENV_ULS_STRENGTH', special = false, foundationOnly = false) {
    if (!terms.length) return;
    const applied = special ? 1 : gamma;
    if (!foundationOnly) strength.push({ ...entry(code, terms, applied), gamma_n_applied: applied });
    foundation.push({ ...entry(`RAW_${code}`, terms), pileGammaN_target: foundationTarget, soilGammaN_target: consequenceClass === 'C1' ? null : foundationTarget });
    envelopes[group].push(foundationOnly ? `RAW_${code}` : code);
  }
  function addSls(code, purpose, terms) {
    if (terms.length) sls.push({ ...entry(code, terms), purpose });
  }

  addUls('ULS_G_Q', [...activeDead, ...qGravity]);
  for (const [index, [name, factor]] of variable.entries()) {
    if (index > 0) addUls(`ULS_Q_LEAD_${index + 1}`, [
      ...activeDead, ...qAccompany.filter(([other]) => other !== name), [name, factor],
    ]);
  }
  addSls('SLS_DEFL_LT', 'DEFL', [...serviceDead, ...qSustained]);
  addSls('SLS_CRACK_LT', 'CRACK', [...serviceDead, ...qSustained]);
  addSls('SLS_CRACK_TOTAL', 'CRACK', [...serviceDead, ...qShort]);
  addSls('SLS_SOIL_R', 'SOIL_R', [...serviceDead, ...qShort]);
  for (const wind of windCases) {
    addUls(`ULS_W_LEAD_${wind}`, [...activeDead, ...qAccompany, [wind, 2.1]]);
    addUls(`ULS_Q_W_${wind}`, [...activeDead, ...qGravity, [wind, 0.9 * 2.1]]);
    addUls(`ULS_UPLIFT_${wind}`, [...holdingDead, [wind, 2.1]], 'ENV_ULS_UPLIFT');
    if (p.uplift) addUls(`ULS_PILE_T_${wind}`, [...holdingDead, ['UPLIFT', -1], [wind, 2.1]], 'ENV_ULS_UPLIFT', false, true);
    addSls(`SLS_DRIFT_${wind}`, 'DRIFT_W', [...serviceDead, [wind, 1]]);
    addSls(`SLS_SOIL_${wind}`, 'SOIL_R', [...serviceDead, ...qShort, [wind, 0.9]]);
    addSls(`SLS_CRACK_${wind}`, 'CRACK', [...serviceDead, ...qShort, [wind, 0.9]]);
  }
  if (p.uplift) addUls('ULS_PILE_T', [...holdingDead, ['UPLIFT', -1]], 'ENV_ULS_UPLIFT', false, true);
  if (projectType === 'BASEMENT_ONLY' || (projectType === 'RC_HIGHRISE' && p.DL_SOIL)) {
    addUls('ULS_BWALL_CON', [['EARTH_LATERAL', 1.15], ['WATER_LATERAL', 1], ['SURCHARGE', 1.2]], 'ENV_ULS_STRENGTH', false, true);
  }
  if (p.fireTruck) {
    addUls('ULS_FIRE_TRUCK', [...activeDead, ['FIRE_TRUCK', positive(p.fireTruckFactor, 'γf xe chữa cháy')] ]);
  }
  if (eq) for (const leading of ['X', 'Y']) {
    const trailing = leading === 'X' ? 'Y' : 'X';
    for (const major of [1, -1]) for (const minor of [1, -1]) {
      const code = `${leading}_${major > 0 ? 'P' : 'N'}${minor > 0 ? 'P' : 'N'}`;
      const terms = [...serviceDead, ...qSeismic, [`E_${leading}`, major], [`E_${trailing}`, 0.3 * minor]];
      addUls(`ULS_EQ_${code}`, terms, 'ENV_ULS_STRENGTH', true);
      addSls(`SLS_DRIFT_EQ_${code}`, 'DRIFT_EQ', terms);
    }
  }
  if (craneCount) {
    const scale = craneCount === 1 ? 1 : number(p.crane.psi_t, 'ψt hai cầu trục', { min: 0, max: 1, exclusive: true });
    for (const vertical of ['CRANE_DMAX', 'CRANE_DMIN']) {
      const braking = p.crane.hasBrakeT ? [1, -1] : [0];
      for (const direction of braking) {
        const terms = [...activeDead, [vertical, 1.2 * scale]];
        if (direction) terms.push(['CRANE_BRAKE', 1.2 * scale * direction]);
        const brake = direction ? (direction > 0 ? '_TP' : '_TN') : '';
        addUls(`ULS_${vertical}${brake}`, terms, 'ENV_CRANE');
        for (const wind of windCases) addUls(`ULS_${vertical}${brake}_${wind}`, [...terms, [wind, 0.9 * 2.1]], 'ENV_CRANE');
      }
    }
  }
  const dam = includeNotionalLoadAISC ? windCases.map(wind =>
    entry(`ASCE_DAM_${wind}`, [...serviceDead.map(([name]) => [name, 1.2]), ['L_ROOF', 1.6], [wind, 0.5], ['NOTIONAL', 1]])) : [];
  const quoted = value => `"${String(value).replaceAll('"', '""')}"`;
  const exportGroups = { ULS_SUPERSTRUCTURE: strength, ULS_FOUNDATION_RAW: foundation, SLS: sls, ASCE_DAM: dam };
  const combos = Object.values(exportGroups).flat();
  const csv = [
    'group,combination,load_case,scale_factor',
    ...Object.entries(exportGroups).flatMap(([group, rows]) => rows.flatMap(row =>
      row.factors.map(({ case: name, factor }) => [group, row.code, name, factor].map(quoted).join(',')))),
    ...Object.entries(envelopes).flatMap(([group, codes]) => codes.map(code =>
      ['ENV_CONCURRENT', group, code, ''].map(quoted).join(','))),
  ].join('\r\n');
  const e2k = [
    '$ LOAD COMBINATIONS',
    ...combos.flatMap(row => [
      `COMBO ${quoted(row.code)} TYPE "Linear Add"`,
      ...row.factors.map(({ case: name, factor }) => `COMBO ${quoted(row.code)} LOADCASE ${quoted(name)} SF ${factor}`),
    ]),
  ].join('\r\n');
  return finish('DR-01 §2.2; TCVN 2737:2023 Điều 10.1.6, 10.2.2 và Phụ lục H', {
    superstructureCombosULS: strength,
    foundationCombosRawULS: foundation,
    serviceabilityCombosSLS: sls,
    concurrentEnvelopeGroups: Object.keys(envelopes),
    concurrentEnvelopeMembers: envelopes,
    windW3s10_kPa: 0.852 * w0,
    windMainFactor: 2.1,
    aiscDamCombos: dam,
    notionalLoad_kN: includeNotionalLoadAISC && p.notionalVertical_kN != null ? 0.002 * positive(p.notionalVertical_kN, 'tải trọng đứng Yi') : null,
    exportPayloads: { csv, etabsE2kTable: e2k },
  }, [
    { equation: `W₃ₛ,₁₀ = 0,852 × W₀ = 0,852 × ${n(w0)} = ${n(0.852 * w0)} kPa.`, value: 0.852 * w0 },
    { equation: `ULS phần thân nhân γn = ${n(gamma)} một lần. Bảng truyền móng giữ hệ số tải trước bước xét γn của móng.`, value: gamma },
    { equation: 'ENV_CONCURRENT giữ nguyên mã tổ hợp để truy xuất 6 nội lực đồng thời', value: Object.keys(envelopes) },
  ], [
    'Hệ số γn nền móng lấy theo mục tiêu đã chốt cho từng cấp hậu quả. Kiểm tra đúng điều kiện áp dụng của loại móng và phản lực từ mô hình.',
    '[UNVERIFIED] Kiểm tra γf các lớp tải, γf hoạt tải, ci, gió xoắn, hệ số phổ và giới hạn SLS theo hồ sơ.',
    'Dãy tên W_* và E_* là tên load case trong mô hình. Load case gió đã bao gồm k, Gf và hệ số khí động; load case động đất đã bao gồm γI.',
    'Tệp .e2k là đoạn bảng tổ hợp dùng để ghép với mô hình có sẵn các load case. ENV_CONCURRENT là danh sách mã tổ hợp trong CSV.',
  ]);
}

function sampleSummary(samples, field, settings, useRange = false) {
  let rows = samples.filter(sample => sample[field] != null);
  const count = rows.length;
  const rejected = [];
  let mean = null;
  let sd = null;
  while (rows.length) {
    mean = sum(rows.map(row => row[field])) / rows.length;
    sd = rows.length > 1 ? Math.sqrt(sum(rows.map(row => (row[field] - mean) ** 2)) / (rows.length - 1)) : null;
    const threshold = settings.criticalByN?.[rows.length];
    if (rows.length < 3 || !sd || threshold == null) break;
    positive(threshold, 'vcrit');
    const candidates = rows.filter(row => Math.abs(row[field] - mean) / sd > threshold);
    if (candidates.length !== 1) break;
    rejected.push(candidates[0].id);
    rows = rows.filter(row => row !== candidates[0]);
  }
  const bounds = t => {
    if (sd == null || t == null || rows.length < 2) return null;
    const delta = nonNegative(t, 'Student t') * sd / Math.sqrt(rows.length);
    return useRange ? [mean - delta, mean + delta] : mean - delta;
  };
  const t = settings.studentByN?.[rows.length];
  const X_II = bounds(t?.t85);
  const X_I = bounds(t?.t95);
  return { Xn: mean, ...(useRange ? { X_II_range: X_II, X_I_range: X_I } : { X_II, X_I }), n: count - rejected.length, sd, rejected };
}

export function calculateGeoSanityAndFem({ rawLabSamples = [], boreholeLayers = [], raftWidth_m, statistics = {}, winkler, specialGroundType }) {
  if (new Set(rawLabSamples.map(row => row.id)).size !== rawLabSamples.length) throw new RangeError('Mã mẫu đất bị trùng.');
  const audit = rawLabSamples.map(row => {
    const W = nonNegative(row.W_pct, 'W');
    const WL = nonNegative(row.WL_pct, 'WL');
    const WP = nonNegative(row.WP_pct, 'WP');
    const Gs = positive(row.Gs, 'Gs');
    const gamma = positive(row.gamma_kNm3, 'γ');
    const gamma_d = gamma / (1 + W / 100);
    const e0 = 9.81 * Gs / gamma_d - 1;
    const Sr_pct = e0 > 0 ? W * Gs / e0 : null;
    const Ip = WL - WP;
    const IL = Ip > 0 ? (W - WP) / Ip : null;
    if (row.c_kPa != null) nonNegative(row.c_kPa, 'c');
    if (row.phi_deg != null) number(row.phi_deg, 'φ', { min: 0, max: 89.999 });
    const flags = [];
    if (row.belowWaterTable && Sr_pct != null && Sr_pct < 95) flags.push('Đối chiếu độ bão hòa dưới mực nước ngầm.');
    if (IL != null && row.N_SPT != null && Ip > 0) flags.push('Kiểm tra tính nhất quán IL–SPT theo hồ sơ khảo sát.');
    if (row.uuSaturated && row.phi_deg > 5) flags.push('Kiểm tra độ bão hòa và tốc độ cắt thí nghiệm UU.');
    return { id: row.id, gamma_d, e0, Sr_pct, Ip, IL, flags,
      status: e0 <= 0 || Sr_pct > 100 + 1e-9 || Ip < 0 ? 'FAIL_PHYSICAL' : 'PASS' };
  });
  const physical = rawLabSamples.filter((_, i) => audit[i].status === 'PASS');
  const c = sampleSummary(physical, 'c_kPa', statistics);
  const phi = sampleSummary(physical, 'phi_deg', statistics);
  const gamma = sampleSummary(physical, 'gamma_kNm3', statistics, true);
  for (const row of audit) {
    row.outlierFields = [c, phi, gamma].flatMap((stat, i) => stat.rejected.includes(row.id) ? [['c', 'φ', 'γ'][i]] : []);
    if (row.outlierFields.length) row.status = 'OUTLIER_STAT';
  }
  let depth = 0;
  let travel = 0;
  let missingVs = false;
  const layers = boreholeLayers.map(layer => {
    const thickness = positive(layer.thickness_m, 'chiều dày lớp');
    const vs = optional(layer.vs_ms, 'Vs');
    const slice = Math.max(0, Math.min(thickness, 30 - depth));
    depth += thickness;
    if (slice && vs == null) missingVs = true;
    if (slice && vs) travel += slice / vs;
    const friction = number(layer.phi_eff_deg, 'φ′', { min: 0, max: 89.999 });
    const unitWeight = optional(layer.gamma_kNm3, 'γ của lớp');
    const E50 = optional(layer.E50_ref, 'E50ref');
    const Eoed = optional(layer.Eoed_ref, 'Eoedref');
    const Eur = optional(layer.Eur_ref, 'Eurref');
    const drainage = { SOFT_CLAY: 'Undrained (B)', STIFF_CLAY: 'Undrained (A) — kiểm tra SoilTest', SAND: 'Drained' }[layer.soilType];
    if (!drainage) throw new RangeError('Chọn loại đất của lớp.');
    const rInter = optional(layer.R_inter, 'Rinter', value => number(value, 'Rinter', { min: 0, max: 1, exclusive: true }));
    const qc = optional(layer.qc_kPa, 'qc');
    const u2 = optional(layer.u2_kPa, 'u₂', number);
    const sigmaV = optional(layer.sigmaV0_kPa, 'σv₀', nonNegative);
    const coneArea = optional(layer.coneAreaRatio, 'tỷ lệ diện tích mũi côn',
      value => number(value, 'a', { min: 0, max: 1, exclusive: true }));
    const Nkt = optional(layer.Nkt, 'hệ số côn Nkt');
    const qt = qc == null || u2 == null || coneArea == null ? null : qc + u2 * (1 - coneArea);
    const vane = optional(layer.vaneSu_kPa, 'sức kháng cắt cánh');
    const bjerrum = optional(layer.vaneFactor, 'hệ số hiệu chỉnh cắt cánh');
    const qNet = qt == null || sigmaV == null ? null : qt - sigmaV;
    return {
      layer: layer.name,
      qt_kPa: qt,
      cptSu_kPa: qNet == null || qNet <= 0 || Nkt == null ? null : qNet / Nkt,
      vaneSuCorrected_kPa: vane == null || bjerrum == null ? null : vane * bjerrum,
      drainageType: drainage,
      E50_ref: E50, Eoed_ref: Eoed, Eur_ref: Eur,
      m: optional(layer.m, 'm'),
      K0_NC: 1 - Math.sin(friction * Math.PI / 180),
      G0_MPa: unitWeight != null && vs != null ? unitWeight * vs ** 2 / 9810 : null,
      R_inter: rInter,
      gamma07: optional(layer.gamma07, 'γ₀,₇'),
      E50_candidate_kPa: layer.soilType === 'SOFT_CLAY' && layer.su_kPa > 0 ? 500 * layer.su_kPa : null,
    };
  });
  const vs30 = depth >= 30 && !missingVs ? 30 / travel : null;
  const vsClass = vs30 == null ? null : vs30 > 800 ? 'A' : vs30 >= 360 ? 'B' : vs30 >= 180 ? 'C' : 'D';
  let ks = null;
  if (winkler) {
    const nu = number(winkler.nu, 'Poisson', { min: 0, max: 0.5 });
    const avg = positive(winkler.E0_kPa, 'E₀') / (positive(raftWidth_m, 'bề rộng bè') * (1 - nu ** 2) * positive(winkler.Is, 'Is'));
    ks = { avg, centerZone: avg * nonNegative(winkler.centerFactor, 'hệ số tâm'), edgeZone: avg * nonNegative(winkler.edgeFactor, 'hệ số biên') };
  }
  return finish('DR-02 §3.1–3.4; thống kê dạng TCVN 9153:2012 với ngưỡng do người dùng nhập', {
    sanityAudit: audit,
    tcvn9153Stats: { c, phi, gamma },
    plaxisHSSParams: layers,
    safeWinklerKs_kNm3: ks,
    seismicGroundClass: { vs30_ms: vs30, groundType: specialGroundType || vsClass, screeningType: vsClass },
  }, [
    ...audit.map((row, i) => ({ equation: `Mẫu ${row.id}. γd = ${n(rawLabSamples[i].gamma_kNm3)}/(1 + ${n(rawLabSamples[i].W_pct)}/100) = ${n(row.gamma_d)} kN/m³. e₀ = Gs·γw/γd − 1 = ${n(row.e0)}. Sr = W·Gs/e₀ = ${n(row.Sr_pct)} %.`, value: row })),
    audit.length > 0 && { equation: `Thống kê riêng từng chỉ tiêu: Xα = Xn ± t·s/√n. Mẫu dùng cho c: ${c.n}, φ: ${phi.n}, γ: ${gamma.n}.`, value: { c, phi, gamma } },
    ...layers.map(row => ({ equation: `Lớp ${row.layer}: G₀ = ρ·Vs² = ${n(row.G0_MPa)} MPa. K₀,NC = 1 − sin φ′ = ${n(row.K0_NC)}.`, value: row })),
    layers.length > 0 && { equation: `Vs,30 = 30/Σ(hi/vi) = ${n(vs30)} m/s. Cần đủ vận tốc trong 30 m đầu.`, value: { vs30 } },
    winkler && { equation: `ks = E₀/[B·(1 − ν²)·Is] = ${n(winkler.E0_kPa)}/[${n(raftWidth_m)}·(1 − ${n(winkler.nu)}²)·${n(winkler.Is)}] = ${n(ks.avg)} kN/m³.`, value: ks },
  ], [
    '[UNVERIFIED] Nhập ngưỡng ngoại lai và Student t từ bảng đã kiểm chứng cho đúng cỡ mẫu. Ô trống biểu thị dữ liệu thiếu.',
    'Phân loại A–D theo Vs30 là sàng lọc. Lớp đặc biệt E, S1 hoặc S2 cần kết luận theo mặt cắt và tiêu chí TCVN 9386-1:2025.',
    'Tham số HSS do kỹ sư hiệu chỉnh từ thí nghiệm. E50_candidate riêng cho tương quan minh họa sét mềm TP.HCM.',
  ]);
}

// ACI 440.2R-17, Chapter 10: singly reinforced rectangular section.
function solveCfrpSection({ width, h, d, fc, Ec, Es, fy, As, Ef, Af, epsFd, epsBi }) {
  const peak = 1.7 * fc / Ec;
  function state(c) {
    const epsFe = Math.max(0, Math.min(epsFd, 0.003 * (h - c) / c - epsBi));
    const epsC = Math.min(0.003, (epsFe + epsBi) * c / (h - c));
    const epsS = epsC * (d - c) / c;
    const fs = Math.min(fy, Es * epsS);
    const ffrp = Ef * epsFe;
    const crushing = epsC >= 0.003 - 1e-10;
    const beta = crushing ? Math.max(0.65, 0.85 - 0.05 * Math.max(0, fc - 28) / 7) :
      (4 * peak - epsC) / (6 * peak - 2 * epsC);
    const alpha = crushing ? 0.85 : (3 * peak * epsC - epsC ** 2) / (3 * beta * peak ** 2);
    const compression = alpha * fc * width * beta * c;
    return { epsS, epsC, epsFe, fs, ffrp, beta, residual: compression - As * fs - Af * ffrp };
  }
  let low = 0.001;
  let high = Math.min(d, 0.003 * h / (0.003 + epsBi)) - 0.001;
  if (high <= low || state(low).residual >= 0 || state(high).residual <= 0) return null;
  for (let i = 0; i < 70; i++) {
    const mid = (low + high) / 2;
    if (state(mid).residual > 0) high = mid;
    else low = mid;
  }
  const c = (low + high) / 2;
  const { epsS, epsC, epsFe, fs, ffrp, beta, residual } = state(c);
  if (Math.abs(residual) > 1) return null;
  const epsY = fy / Es;
  const phi = epsS >= 0.005 ? 0.9 : epsS <= epsY ? 0.65 :
    0.65 + 0.25 * (epsS - epsY) / (0.005 - epsY);
  const Mns = As * fs * (d - beta * c / 2) / 1e6;
  const Mnf = Af * ffrp * (h - beta * c / 2) / 1e6;
  return { neutralAxis_mm: c, eps_c: epsC, eps_s: epsS, eps_fe: epsFe, phi,
    Mns_kNm: Mns, Mnf_kNm: Mnf, phiMn_kNm: phi * (Mns + 0.85 * Mnf) };
}

export function calculateRCSpecialDurability({ tankWall: wall, safeDeflectionCases_mm: safe, durability, cfrpFlexure: f }) {
  let tankCrackCheck = null;
  let slabDeflection = null;
  let durabilitySpec = null;
  let cfrpResult = null;
  if (wall) {
    positive(wall.H_m, 'chiều cao thành');
    const b = 1000;
    const h = positive(wall.h_mm, 'chiều dày thành');
    const dia = positive(wall.barDia_mm, 'đường kính thép');
    const d = positive(h - nonNegative(wall.cover_mm, 'lớp bảo vệ') - dia / 2, 'chiều cao làm việc');
    const leverArm = positive(wall.leverArm_mm, 'cánh tay đòn từ phân tích tiết diện');
    if (leverArm > d) throw new RangeError('Cánh tay đòn vượt chiều cao làm việc.');
    const area = Math.PI * dia ** 2 * b / (4 * positive(wall.spacing_mm, 'bước thanh'));
    const tensile = positive(wall.Rbt_ser_MPa, 'Rbt,ser của cấp bê tông');
    const elastic = positive(wall.Es_MPa, 'Es');
    const Mcrc = tensile * positive(wall.plasticFactor, 'hệ số mô men kháng uốn') * b * h ** 2 / 6e6;
    const lsMin = Math.max(10 * dia, 100);
    const lsMax = Math.min(40 * dia, 400);
    if (lsMin > lsMax) throw new RangeError('Đường kính nằm ngoài khoảng áp dụng khoảng cách nứt.');
    const ls = Math.min(lsMax, Math.max(lsMin, 0.5 * positive(wall.Abt_mm2, 'diện tích bê tông chịu kéo') * dia / area));
    const crack = (moment, duration) => {
      const M = nonNegative(moment, 'mô men gây kéo');
      if (M <= Mcrc) return 0;
      const stress = M * 1e6 / (area * leverArm);
      return duration * 0.5 * (1 - 0.8 * Mcrc / M) * stress / elastic * ls;
    };
    const Mdh = nonNegative(wall.M_dh_kNm, 'M dài hạn');
    const Mtot = nonNegative(wall.M_tot_kNm, 'M tổng');
    if (Mtot < Mdh) throw new RangeError('M tổng phải lớn hơn hoặc bằng M dài hạn của cùng mặt chịu kéo.');
    const long = crack(Mdh, 1.4);
    const short = long + crack(Mtot, 1) - crack(Mdh, 1);
    const etaLT = eta(long, 0.20);
    const etaST = eta(short, positive(wall.shortCrackLimit_mm, 'giới hạn nứt ngắn hạn'));
    const MRd = optional(wall.M_Rd_kNm, 'M_Rd');
    const etaULS = MRd == null ? null : eta(nonNegative(wall.M_uls_kNm, 'M ULS'), MRd);
    tankCrackCheck = {
      Mcrc_kNm: Mcrc, a_crc1_mm: long, a_crc_short_mm: short,
      eta_LT: etaLT, eta_short: etaST, eta_ULS: etaULS, status: verdict(Math.max(etaLT, etaST)), ls_mm: ls,
    };
  }
  if (safe) {
    const span = positive(safe.span_mm, 'nhịp');
    const total = number(safe.f_LT_sus, 'võng dài hạn') + number(safe.f_inst_all, 'võng tức thời toàn tải') -
      number(safe.f_inst_sus, 'võng tức thời tải duy trì');
    const increment = total - number(safe.f_base_inst, 'võng trước khi lắp vách');
    const totalLimit = safe.totalLimitRatio == null ? null : span / positive(safe.totalLimitRatio, 'mẫu số giới hạn võng tổng');
    const incLimit = safe.incLimitRatio == null ? null : span / positive(safe.incLimitRatio, 'mẫu số giới hạn võng gia tăng');
    slabDeflection = {
      f_total_mm: total, f_inc_mm: increment,
      eta_total: totalLimit == null ? null : eta(Math.abs(total), totalLimit),
      eta_inc_brittle: incLimit == null ? null : eta(Math.abs(increment), incLimit),
    };
  }
  if (durability) {
    if (![50, 100].includes(durability.serviceLifeYears) || !/^(X0|XC[1-4]|X[DSA][1-3])$/.test(durability.exposureClass)) {
      throw new RangeError('Kiểm tra cấp phơi nhiễm và tuổi thọ thiết kế.');
    }
    const c = optional(durability.c_min_mm, 'cmin theo bảng đã đối chiếu', nonNegative);
    const tolerance = optional(durability.tolerance_mm, 'dung sai', nonNegative);
    durabilitySpec = {
      c_min_mm: c, c_nom_mm: c == null || tolerance == null ? null : c + tolerance,
      extraMeasures100Yr: durability.serviceLifeYears === 100
        ? ['Xác nhận cấp môi trường, chất kết dính, chống thấm và biện pháp bảo vệ theo hồ sơ độ bền lâu.'] : [],
      status: 'UNVERIFIED',
    };
  }
  if (f) {
    const h = positive(f.h_mm, 'h');
    const d = positive(f.d_mm, 'd');
    if (d >= h) throw new RangeError('d phải nhỏ hơn h.');
    const n = number(f.n_plies, 'số lớp CFRP', { min: 1, integer: true });
    const thickness = positive(f.tf_mm, 'chiều dày một lớp');
    const Ef = positive(f.Ef_MPa, 'Ef');
    const fc = positive(f.fc_MPa, 'f′c');
    const width = positive(f.b_mm, 'b');
    const bf = positive(f.bf_mm, 'bề rộng CFRP');
    if (bf > width) throw new RangeError('Bề rộng CFRP vượt bề rộng dầm.');
    const CE = number(f.CE, 'CE', { min: 0, max: 1, exclusive: true });
    const epsFu = optional(f.eps_fu_star, 'biến dạng kéo đứt đặc trưng');
    const bondLimit = 0.41 * Math.sqrt(fc / (n * Ef * thickness));
    const epsFd = epsFu == null ? null : Math.min(bondLimit, 0.9 * CE * epsFu);
    const dl = nonNegative(f.M_DL_kNm, 'mô men khi dán');
    const As = positive(f.As_mm2, 'cốt thép hiện hữu');
    const Ec = optional(f.Ec_MPa, 'Ec');
    const Es = optional(f.Es_MPa, 'Es');
    let epsBi = null;
    if (Ec && Es) {
      const transformed = Es * As / Ec;
      const neutral = (Math.sqrt(transformed ** 2 + 2 * width * transformed * d) - transformed) / width;
      const Icr = width * neutral ** 3 / 3 + transformed * (d - neutral) ** 2;
      epsBi = dl * 1e6 * (h - neutral) / (Ec * Icr);
    }
    const Ms = optional(f.Mns_kNm, 'đóng góp cốt thép theo cân bằng tiết diện', nonNegative);
    const Mf = optional(f.Mnf_kNm, 'đóng góp CFRP theo cân bằng tiết diện', nonNegative);
    const phi = f.phi == null ? null : number(f.phi, 'φ', { min: 0, max: 1, exclusive: true });
    const fy = optional(f.fy_MPa, 'fy thép hiện hữu');
    const equilibrium = epsFd == null || epsBi == null || fy == null ? null :
      solveCfrpSection({ width, h, d, fc, Ec, Es, fy, As, Ef, Af: n * bf * thickness, epsFd, epsBi });
    const externalCheck = Ms == null || Mf == null || phi == null || epsFd == null ? null : phi * (Ms + 0.85 * Mf);
    const strength = equilibrium?.phiMn_kNm ?? externalCheck;
    cfrpResult = {
      eps_bi: epsBi, eps_fd: epsFd, bondLimit, phiMn_kNm: strength,
      eta: strength == null ? null : eta(nonNegative(f.Mu_target_kNm, 'Mục tiêu Mu'), strength),
      fireSurvivalCheckRequired: true,
      verificationOfEnteredMoments_kNm: externalCheck,
      sectionEquilibrium: equilibrium,
    };

  }
  return finish('DR-03 §4 và DR-06 §7.3; TCVN 5574:2018, ACI 440.2R-17', {
    tankCrackCheck, slabDeflection, durabilitySpec, cfrpResult,
  }, [
    wall && { equation: `Mcrc = Rbt,ser·Wpl = ${n(tankCrackCheck.Mcrc_kNm)} kN·m. Nứt dài hạn = ${n(tankCrackCheck.a_crc1_mm)} mm. Nứt ngắn hạn tổng hợp = dài hạn + tức thời toàn tải − tức thời tải duy trì = ${n(tankCrackCheck.a_crc_short_mm)} mm.`, value: tankCrackCheck },
    safe && { equation: `Võng toàn phần = ${n(safe.f_LT_sus)} + ${n(safe.f_inst_all)} − ${n(safe.f_inst_sus)} = ${n(slabDeflection.f_total_mm)} mm. Trừ phần tức thời tải duy trì đã có trong võng dài hạn.`, value: slabDeflection.f_total_mm },
    safe && { equation: `Võng sau khi lắp vách = ${n(slabDeflection.f_total_mm)} − ${n(safe.f_base_inst)} = ${n(slabDeflection.f_inc_mm)} mm. So trị tuyệt đối với giới hạn riêng của vách, η = ${n(slabDeflection.eta_inc_brittle)}.`, value: slabDeflection },
    durability && { equation: `Lớp bảo vệ danh nghĩa = cmin + dung sai = ${n(durability.c_min_mm)} + ${n(durability.tolerance_mm)} = ${n(durabilitySpec.c_nom_mm)} mm. Tra cmin theo môi trường và tuổi thọ.`, value: durabilitySpec },
    f && { equation: `εfd = min[0,41√(f′c/(n Ef tf)), 0,9 CE εfu*] = ${n(cfrpResult.eps_fd)}. Sức kháng uốn φMn = ${n(cfrpResult.phiMn_kNm)} kN·m. η = Mu/(φMn) = ${n(cfrpResult.eta)}.`, value: cfrpResult },
  ], [
    '[UNVERIFIED] Nhập giới hạn võng và cmin từ bảng đã đối chiếu theo cấu kiện, môi trường và tuổi thọ.',
    'CFRP: phép giải dùng dầm chữ nhật cốt đơn. Ô Mns, Mnf và φ phục vụ đối chiếu với kết quả ngoài. Kiểm tra riêng neo, lớp nền và khả năng chịu tải khi cháy.',
  ]);
}

export function calculateSteelBasePurlinStrut({ basePlate: plate, zPurlin: z, excavationHeave: pit }) {
  let basePlateResult = null;
  let purlinResult = null;
  let excavationResult = null;
  if (plate) {
    const L = positive(plate.L_mm, 'L bản đế');
    const B = positive(plate.B_mm, 'B bản đế');
    const boltEccentricity = number(plate.boltOffsetFromCenter_mm, 'khoảng cách bu lông đến tâm', { min: 0, max: L / 2, exclusive: true });
    const fy = positive(plate.fyd_MPa, 'fyd');
    const maxBearing = positive(plate.Rb_loc_MPa, 'Rb,loc');
    const boltCount = number(plate.nBoltsPerSide, 'số bu lông mỗi bên', { min: 1, integer: true });
    const mu = nonNegative(plate.mu_c, 'ma sát');
    const cap = optional(plate.boltTensionRd_kN, 'khả năng chịu kéo một bu lông');
    const overhang = nonNegative(plate.overhang_mm, 'cánh hẫng bản đế');
    if (!plate.concurrentCases.length) throw new RangeError('Cần ít nhất một bộ nội lực đồng thời.');
    const cases = plate.concurrentCases.map(row => {
      const N = number(row.N_kN, 'N dương khi nén');
      const M = Math.abs(number(row.M_kNm, 'M')) * 1000;
      const V = Math.abs(number(row.V_kN, 'V'));
      const q = maxBearing * B / 1000;
      let Y = null;
      let bolt = null;
      let pressure = null;
      const e = N > 0 ? M / N : Infinity;
      if (e <= L / 6) {
        Y = L;
        bolt = 0;
        pressure = N * 1000 / (B * L) * (1 + 6 * e / L);
      } else if (N > 0 && e < L / 2) {
        const y = 3 * (L / 2 - e);
        const pMax = 2000 * N / (B * y);
        if (pMax <= maxBearing) {
          Y = y;
          bolt = 0;
          pressure = pMax;
        }
      }
      if (pressure == null) {
        const arm = L / 2 + boltEccentricity;
        const discriminant = arm ** 2 - 2 * (M + N * boltEccentricity) / q;
        if (discriminant >= 0) {
          const y = arm - Math.sqrt(discriminant);
          const tension = q * y - N;
          if (y > 0 && y <= L && tension >= 0) {
            Y = y;
            bolt = tension / boltCount;
            pressure = maxBearing;
          }
        }
      }
      const shearLugRequired = V > mu * Math.max(0, N);
      const lugRd = optional(plate.lugBearingRd_kN, 'sức kháng khóa chống trượt');
      return {
        name: row.name, Y_mm: Y, T_perBolt_kN: bolt,
        t_unstiffened_mm: pressure == null ? null : overhang * Math.sqrt(2 * pressure / fy),
        shearLugRequired,
        eta_bolt: bolt == null || cap == null ? null : eta(bolt, cap),
        eta_bearing: pressure == null ? null : eta(pressure, maxBearing),
        eta_shear_lug: shearLugRequired && lugRd != null ? eta(V, lugRd) : null,
        status: pressure == null ? 'UNVERIFIED' : 'CHECK_COMPONENTS',
      };
    });
    const governing = cases.reduce((a, b) => (b.T_perBolt_kN ?? Infinity) > (a.T_perBolt_kN ?? Infinity) ? b : a);
    basePlateResult = { ...governing, governingCase: governing.name, shearLugRequired: cases.some(row => row.shearLugRequired), concurrentCases: cases };
  }
  if (z) {
    const L = positive(z.span_m, 'nhịp xà gồ');
    positive(z.fy_MPa, 'fy xà gồ');
    positive(z.spacing_m, 'bước xà gồ');
    number(z.sagRodRows, 'số hàng ti', { min: 0, max: 2, integer: true });
    const momentFactor = z.isLappedContinuous
      ? positive(z.momentCoefficient, 'hệ số mô men từ phân tích liên tục') : 1 / 8;
    const M = Math.abs(number(z.q_uls_uplift_kNm, 'tải ròng ULS')) * L ** 2 * momentFactor;
    const R = z.R_factor == null ? null : number(z.R_factor, 'hệ số R', { min: 0, max: 1, exclusive: true });
    const available = optional(z.phiMn_restraint_kNm, 'sức kháng trước khi chiết giảm');
    const resistance = available == null || R == null ? null : available * R;
    const ratio = resistance == null ? null : eta(M, resistance);
    purlinResult = { M_ed_kNm: M, phiMn_uplift_kNm: resistance, R_factor: R, eta: ratio, status: verdict(ratio) };
  }
  if (pit) {
    const H = positive(pit.H_m, 'chiều sâu hố đào');
    const B = positive(pit.B_m, 'bề rộng hố đào');
    const L = positive(pit.L_m, 'chiều dài hố đào');
    const cu = positive(pit.cu_kPa, 'cu');
    const sigma = positive(pit.gamma_kNm3, 'γ đất') * H + nonNegative(pit.qs_kPa, 'hoạt tải mặt đất');
    const Nc = optional(pit.Nc_BE, 'Nc từ biểu đồ Bjerrum–Eide');
    const FS = Nc == null ? null : cu * Nc / sigma;
    const l0 = optional(pit.strutUnbracedL0_m, 'chiều dài tính toán thanh chống');
    const pa = optional(pit.apparentPressure_kPa, 'áp lực biểu kiến');
    const trib = optional(pit.tributaryHeight_m, 'chiều cao truyền tải');
    const spacing = optional(pit.strutSpacing_m, 'bước chống');
    const Pk = pa == null || trib == null || spacing == null ? null : pa * trib * spacing;
    const strutCap = optional(pit.strutNRd_kN, 'sức kháng ổn định thanh chống theo L₀');
    const factor = optional(pit.strutLoadFactor, 'hệ số tải thanh chống');
    const minPre = pit.preloadMin == null ? null : number(pit.preloadMin, 'tỷ lệ kích nhỏ nhất', { min: 0, max: 1 });
    const maxPre = pit.preloadMax == null ? null : number(pit.preloadMax, 'tỷ lệ kích lớn nhất', { min: minPre ?? 0, max: 1 });
    excavationResult = {
      N_stability: sigma / cu, H_over_B: H / B, B_over_L: B / L,
      FS_heave_BE: FS, strut_Pk_kN: Pk,
      preloadRange_kN: Pk == null || minPre == null || maxPre == null ? null : [minPre * Pk, maxPre * Pk],
      strut_eta: Pk == null || strutCap == null || l0 == null || factor == null ? null : eta(Pk * factor, strutCap),
    };
  }
  return finish('DR-04 §5.2 và DR-05 §6.3; kiểm tra sơ bộ theo dữ liệu sức kháng đầu vào', {
    basePlateResult, purlinResult, excavationResult,
  }, [
    ...(basePlateResult?.concurrentCases ?? []).map((row, i) => ({ equation: `${row.name}. Với N = ${n(plate.concurrentCases[i].N_kN)} kN và M = ${n(plate.concurrentCases[i].M_kNm)} kN·m, chiều dài ép Y = ${n(row.Y_mm)} mm. Lực kéo mỗi bu lông = ${n(row.T_perBolt_kN)} kN. So |V| với μ·max(0,N) trong cùng tổ hợp.`, value: row })),
    z && { equation: `MEd = |q|·L²·kM = |${n(z.q_uls_uplift_kNm)}| × ${n(z.span_m)}² × ${n(z.isLappedContinuous ? z.momentCoefficient : 1 / 8)} = ${n(purlinResult.M_ed_kNm)} kN·m. Sức kháng sau giảm = ${n(purlinResult.phiMn_uplift_kNm)} kN·m.`, value: purlinResult },
    pit && { equation: `N = (γH + qs)/cu = (${n(pit.gamma_kNm3)} × ${n(pit.H_m)} + ${n(pit.qs_kPa)})/${n(pit.cu_kPa)} = ${n(excavationResult.N_stability)}. FS = Nc/N = ${n(excavationResult.FS_heave_BE)}. Lực thanh chống Pk = pa·h·s = ${n(excavationResult.strut_Pk_kN)} kN.`, value: excavationResult },
  ], [
    'Bản đế: kiểm tra thêm nhổ nón bê tông, tương tác kéo–cắt, hàn, độ dày và cấu tạo khóa.',
    '[UNVERIFIED] Nhập sức kháng và R xà gồ đã kiểm chứng theo TCVN 14594:2026 và điều kiện giữ cánh thực tế.',
    'Nhập Nc, áp lực biểu kiến và sức kháng thanh chống từ cơ sở tính được thẩm tra. Kết quả sơ bộ phụ thuộc phân tầng và giai đoạn thi công.',
  ]);
}

function heatCapacitySteel(t) {
  if (t < 600) return 425 + 0.773 * t - 0.00169 * t ** 2 + 0.00000222 * t ** 3;
  if (t < 735) return 666 + 13002 / (738 - t);
  if (t < 900) return 545 + 17820 / (t - 731);
  return 650;
}

export function calculatePTFireBptcPro({ ptSlab: pt, steelFire: fire, transferShoring: shore }) {
  let ptResult = null;
  let fireResult = null;
  let shoringResult = null;
  if (pt) {
    const L = positive(pt.L_m, 'nhịp');
    const h = positive(pt.h_mm, 'bề dày');
    positive(pt.colSize_mm, 'kích thước cột');
    const fc = positive(pt.fc_MPa, 'f′c');
    positive(pt.fci_MPa, 'f′ci');
    nonNegative(pt.w_LL_kPa, 'hoạt tải');
    nonNegative(pt.As_top_mm2m, 'thép gối');
    const drape = number(pt.drape_mm, 'độ võng cáp', { min: 0, max: h, exclusive: true });
    const n = number(pt.strandsPerBay, 'sợi mỗi nhịp', { min: 1, integer: true });
    const Ap = positive(pt.strandArea_mm2, 'diện tích sợi');
    const stress = positive(pt.fpe_MPa, 'ứng suất hiệu quả sau tổn hao');
    const totalPe = n * Ap * stress / 1000;
    const perM = totalPe / L;
    const fpc = perM / h;
    const wb = 8 * perM * (drape / 1000) / L ** 2;
    const fTop = optional(pt.f_top_service_MPa, 'ứng suất thớ trên từ mô hình', number);
    const demandMoment = optional(pt.Mu_kNm_m, 'Mu', nonNegative);
    const Mr = optional(pt.phiMn_kNm_m, 'φMn từ phân tích tiết diện');
    const demandShear = optional(pt.Vu_kN, 'Vu từ mô hình', nonNegative);
    const Vr = optional(pt.phiVn_kN, 'φVn kể cáp và đinh nếu có');
    const Vplain = optional(pt.phiVcNoStud_kN, 'φVc kể cáp, trước gia cường');
    const paths = optional(pt.tendonLength_m, 'chiều dài triển khai cáp mỗi nhịp');
    const directions = number(pt.directionCount, 'số phương cáp tương đương', { min: 1, max: 2, integer: true });
    ptResult = {
      f_pc_MPa: fpc, balancedDL_pct: 100 * wb / positive(pt.w_DL_kPa, 'tĩnh tải'), w_b_kPa: wb,
      f_top_service_MPa: fTop, serviceTensionLimit_MPa: 0.5 * Math.sqrt(fc),
      eta_ULS: demandMoment == null || Mr == null ? null : eta(demandMoment, Mr),
      eta_punching: demandShear == null || Vr == null ? null : eta(demandShear, Vr),
      studsRequired: demandShear == null || Vplain == null ? null : demandShear > Vplain,
      consumption_kgm2: paths == null ? null : (directions * n * paths * Ap * 0.00785) / L ** 2,
    };
  }
  if (fire) {
    const H = positive(fire.H_mm, 'H');
    const B = positive(fire.B_mm, 'B');
    const tw = number(fire.tw_mm, 'tw', { min: 0, max: B - 0.001, exclusive: true });
    const tf = number(fire.tf_mm, 'tf', { min: 0, max: H / 2 - 0.001, exclusive: true });
    const area = optional(fire.areaActual_mm2, 'diện tích tiết diện thực') ?? (2 * B * tf + (H - 2 * tf) * tw);
    const perimeter = { '3_SIDED': 4 * B + 2 * H - 2 * tw - B, '4_SIDED_CONTOUR': 4 * B + 2 * H - 2 * tw, '4_SIDED_BOX': 2 * (B + H) }[fire.exposure];
    if (!perimeter || ![60, 90, 120].includes(fire.targetMinutes)) throw new RangeError('Chọn bề mặt nung và cấp thời gian.');
    const factor = 1000 * perimeter / area;
    const mu = number(fire.mu0, 'μ₀ (0,013–1)', { min: 0.013, max: 1 });
    const critical = 39.19 * Math.log(1 / (0.9674 * mu ** 3.833) - 1) + 482;
    const dp = positive(fire.dp_mm, 'chiều dày lớp bảo vệ') / 1000;
    const lambda = positive(fire.lambda_p_WmK, 'λp');
    const rho = positive(fire.rho_p_kgm3, 'ρp');
    const cp = positive(fire.cp_JkgK, 'cp');
    const gas = t => 20 + 345 * Math.log10(8 * t / 60 + 1);
    let T = 20;
    for (let t = 0; t < fire.targetMinutes * 60; t += 5) {
      const ca = heatCapacitySteel(T);
      const phi = cp * rho * dp * factor / (ca * 7850);
      const delta = 5 * lambda * factor * (gas(t) - T) / (dp * ca * 7850 * (1 + phi / 3))
        - Math.expm1(phi / 10) * (gas(t + 5) - gas(t));
      T = Math.min(gas(t + 5), T + Math.max(0, delta));
    }
    fireResult = {
      Am_V_invM: factor, theta_cr_C: critical, T_steel_targetMin_C: T,
      T_gas_targetMin_C: gas(fire.targetMinutes * 60),
      status: T <= critical ? 'PASS' : 'FAIL',
    };
  }
  if (shore) {
    positive(shore.transferThick_m, 'chiều dày tầng chuyển');
    const q = nonNegative(shore.q_tc_kPa, 'tải thi công theo đợt');
    const sw = nonNegative(shore.floorSW_kPa, 'tự trọng sàn đỡ');
    const cap28 = positive(shore.floorCap28d_kPa, 'khả năng ở 28 ngày');
    const s = positive(shore.cementAgeFactor, 'hệ số phát triển cường độ');
    const ages = shore.supportingFloorAges_days;
    if (!ages.length) throw new RangeError('Cần ít nhất một sàn đỡ.');
    const beta = ages.map(age => Math.exp(s * (1 - Math.sqrt(28 / number(age, 'tuổi bê tông', { min: 1, integer: true })))));
    const relativeI = shore.relativeStiffness_I ?? ages.map(() => 1);
    if (relativeI.length !== ages.length) throw new RangeError('Nhập độ cứng tương đối cho từng sàn.');
    const weights = beta.map((b, i) => Math.sqrt(b) * positive(relativeI[i], 'I tương đối'));
    const stiffness = sum(weights);
    shoringResult = ages.map((age, i) => {
      const share = weights[i] / stiffness;
      const total = sw + q * share;
      const resistance = cap28 * Math.min(1, beta[i]);
      const ratio = eta(total, resistance);
      return { floor: i + 1, age_days: age, loadShare_pct: 100 * share, q_tot_kPa: total, cap_t_kPa: resistance, eta: ratio, status: verdict(ratio) };
    });
  }
  return finish('DR-07 §8; cân bằng tải PT, ISO 834 / EN 1993-1-2:2005 §4.2.4 và §4.2.5.2, mô hình tuổi bê tông fib MC2010', {
    ptResult, fireResult, shoringResult,
  }, [
    pt && { equation: `Ô vuông b = L = ${n(pt.L_m)} m. Pe là tổng lực cáp hiệu quả trên dải rộng b. Tải đường 8Pe·e/L² chia b cho tải diện wb = ${n(ptResult.w_b_kPa)} kN/m². Nén trước fpc = Pe/(b·h) = ${n(ptResult.f_pc_MPa)} MPa.`, value: ptResult },
    fire && { equation: `Khí ở t = ${n(fire.targetMinutes)} phút: θg = 20 + 345 log₁₀(8t + 1) = ${n(fireResult.T_gas_targetMin_C)} °C. Truyền nhiệt từng bước 5 giây cho θa = ${n(fireResult.T_steel_targetMin_C)} °C. Giới hạn θcr = ${n(fireResult.theta_cr_C)} °C.`, value: fireResult },
    ...(shoringResult ?? []).map(row => ({ equation: `Sàn ${row.floor}, ${row.age_days} ngày. Phần tải theo độ cứng = ${n(row.loadShare_pct)} %. Tổng tải = ${n(row.q_tot_kPa)} kPa. η = ${n(row.q_tot_kPa)}/${n(row.cap_t_kPa)} = ${n(row.eta)}.`, value: row })),
  ], [
    'PT: nhập ứng suất, nội lực và sức kháng từ mô hình đã kiểm chứng. Bao gồm vùng neo, lỗ mở, cáp và chọc thủng trong mô hình.',
    'Mô hình nhiệt trả nhiệt độ thép, không kiểm tra ổn định cấu kiện khi cháy. Kiểm tra riêng sức kháng, liên kết và hệ chống trong tổ hợp cháy.',
    'Shoring: mỗi kết quả là một đợt tải, giả thiết phân tải theo độ cứng và giới hạn sức kháng theo tuổi. Đợt sau và trình tự tháo chống cần kiểm tra riêng.',
  ]);
}
