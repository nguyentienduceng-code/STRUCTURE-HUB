import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildPhase2Handoff, calculateComboGeneratorPro, calculateGeoSanityAndFem,
  calculatePTFireBptcPro, calculateRCSpecialDurability, calculateSteelBasePurlinStrut,
} from '../src/services/phase2Engines.js';

function near(actual, expected, tolerance) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance,
    `Kỳ vọng ${expected} ± ${tolerance}, nhận ${actual}`);
}

const project = {
  projectType: 'RC_HIGHRISE', consequenceClass: 'C2',
  loadPatterns: {
    DL_RC: true, SDL_FINISH: true,
    liveLoads: [{ name: 'Q_OFFICE', qk_kPa: 2, gamma_f: 1.2, psi_L: .35, psi_Ei: .3 }],
    wind: { W0_kPa: .95, includeTorsion: false, includeInternalCi: false },
    seismic: { enabled: true, gamma_I: 1, spectrumType: 'TYPE_1_NORTH' },
  },
};

test('DR-01: 25 tầng C2, W3s,10 và N–M–V đồng thời từ ULS gió dẫn đầu', () => {
  const output = calculateComboGeneratorPro(project);
  near(output.windW3s10_kPa, .8094, 1e-10);
  const loads = { DL_RC: [8200, 45, 12], SDL_FINISH: [2600, 18, 5], Q_OFFICE: [2200, 22, 6], W_X_POS: [680, 290, 95] };
  const uls = output.superstructureCombosULS.find(row => row.code === 'ULS_W_LEAD_W_X_POS');
  const actions = [0, 1, 2].map(i => uls.factors.reduce((total, term) => total + term.factor * loads[term.case][i], 0));
  near(actions[0], 15944, .001);
  near(actions[1], 703.9, .051);
  near(actions[2], 225.2, .051);
  const foundation = output.foundationCombosRawULS.find(row => row.code === 'RAW_' + uls.code);
  assert.deepEqual(foundation.factors, uls.factors);
  near(actions[0] / 4 * foundation.pileGammaN_target, 4583.9, .001);
});

test('DR-01: tổ hợp C3 giữ tải thô cho móng, EQ đã chứa γI, tải xuống không nhân lặp', () => {
  const result = calculateComboGeneratorPro({ ...project, consequenceClass: 'C3' });
  const [superUls] = result.superstructureCombosULS;
  const [rawUls] = result.foundationCombosRawULS;
  assert.equal(superUls.gamma_n_applied, 1.15);
  near(superUls.factors[0].factor, 1.265, 1e-9);
  assert.equal(rawUls.factors[0].factor, 1.1);
  assert.equal(rawUls.pileGammaN_target, 1.2);
  assert.equal(result.superstructureCombosULS.find(row => row.code.startsWith('ULS_EQ')).gamma_n_applied, 1);
  assert.equal(calculateComboGeneratorPro({ ...project, consequenceClass: 'C1' }).foundationCombosRawULS[0].soilGammaN_target, null);
  assert.match(result.exportPayloads.csv, /"ENV_CONCURRENT","ENV_ULS_UPLIFT"/);
  assert.match(result.exportPayloads.etabsE2kTable, /COMBO "RAW_ULS_G_Q" LOADCASE "DL_RC" SF 1.1/);
});

test('DR-01: PEB 30 m, gió bốc mái và AISC DAM', () => {
  const peb = calculateComboGeneratorPro({
    ...project, projectType: 'PEB_CRANE', includeNotionalLoadAISC: true,
    loadPatterns: { DL_STEEL: true, wind: { W0_kPa: 1.25 }, notionalVertical_kN: 566 },
  });
  near(peb.windW3s10_kPa, 1.065, 1e-9);
  const windLine = peb.windW3s10_kPa * -1 * .85 * 7.5;
  const correct = 0.9 * 1.875 + peb.windMainFactor * windLine;
  const obsolete = 0.9 * 1.875 + 1.25 * windLine;
  near(correct, -12.570, .002);
  near(100 * (1 - obsolete / correct), 45.9, .1);
  near(peb.notionalLoad_kN, 1.132, 1e-9);
});

const rawLabSamples = [
  ['M1', 34.2, 46, 23, 18.4, 2.71, 24.5, 16.2], ['M2', 35.1, 47.2, 23.5, 18.2, 2.7, 26, 15.8],
  ['M3', 33.8, 45.5, 22.8, 18.5, 2.71, 23.2, 16.9], ['M4', 38, 46.5, 23.1, 20.2, 2.72, 25, 16],
  ['M5', 34.8, 46.8, 23.2, 18.3, 2.7, 27.4, 15.4], ['M6', 35.6, 47.5, 23.6, 18.2, 2.71, 22.8, 16.5],
  ['M7', 34, 46, 23, 18.4, 2.71, 68, 16.1], ['M8', 34.5, 46.2, 23.1, 18.3, 2.7, 25.1, 16.3],
].map(([id, W_pct, WL_pct, WP_pct, gamma_kNm3, Gs, c_kPa, phi_deg]) =>
  ({ id, W_pct, WL_pct, WP_pct, gamma_kNm3, Gs, c_kPa, phi_deg }));

test('DR-02: M4 không hợp lệ, M7 chỉ loại c, Xn = 24,83 kPa', () => {
  const result = calculateGeoSanityAndFem({ rawLabSamples, statistics: {
    criticalByN: { 7: 2.02 }, studentByN: { 6: { t85: 1.156, t95: 2.015 } },
  } });
  const m4 = result.sanityAudit.find(row => row.id === 'M4');
  const m7 = result.sanityAudit.find(row => row.id === 'M7');
  near(m4.Sr_pct, 125.6, .01);
  assert.equal(m4.status, 'FAIL_PHYSICAL');
  assert.deepEqual(m7.outlierFields, ['c']);
  const { c, phi } = result.tcvn9153Stats;
  near(c.Xn, 24.83, .005);
  near(c.X_II, 24.02, .02);
  near(c.X_I, 23.41, .02);
  near(phi.Xn, 16.17, .01);
  assert.equal(phi.X_I, null);
});

test('DR-02: móng bè B = 24 m, k_s và Vs30 của trụ ba lớp', () => {
  const boreholeLayers = [
    { name: 'Bùn sét', soilType: 'SOFT_CLAY', thickness_m: 12, vs_ms: 85, phi_eff_deg: 20, gamma_kNm3: 15.8 },
    { name: 'Sét pha cứng', soilType: 'STIFF_CLAY', thickness_m: 10, vs_ms: 220, phi_eff_deg: 25, gamma_kNm3: 19.4 },
    { name: 'Cát chặt', soilType: 'SAND', thickness_m: 18, vs_ms: 310, phi_eff_deg: 35, gamma_kNm3: 20.2 },
  ];
  const result = calculateGeoSanityAndFem({ boreholeLayers, raftWidth_m: 24,
    winkler: { E0_kPa: 22000, nu: .3, Is: .88, centerFactor: .8, edgeFactor: 1.6 },
  });
  near(result.seismicGroundClass.vs30_ms, 141.2, .05);
  assert.equal(result.seismicGroundClass.groundType, 'D');
  near(result.safeWinklerKs_kNm3.avg, 1145, 1);
  near(result.safeWinklerKs_kNm3.edgeZone, 1832, 1);
  near(result.plaxisHSSParams[0].K0_NC, .658, .001);
  near(result.plaxisHSSParams[0].G0_MPa, 11.6, .1);
  assert.equal(calculateGeoSanityAndFem({ boreholeLayers: boreholeLayers.slice(0, 2) }).seismicGroundClass.vs30_ms, null);
});

test('DR-03: võng SAFE 32,0 mm và 22,5 mm, lớp bảo vệ theo đầu vào', () => {
  const result = calculateRCSpecialDurability({
    safeDeflectionCases_mm: {
      f_base_inst: 9.5, f_inst_all: 16.8, f_inst_sus: 13.2, f_LT_sus: 28.4,
      span_mm: 8400, totalLimitRatio: 250, incLimitRatio: 500,
    },
    durability: { exposureClass: 'XS1', serviceLifeYears: 100, c_min_mm: 45, tolerance_mm: 10 },
  });
  near(result.slabDeflection.f_total_mm, 32, 1e-9);
  near(result.slabDeflection.f_inc_mm, 22.5, 1e-9);
  near(result.slabDeflection.eta_inc_brittle, 1.34, .005);
  assert.equal(result.durabilitySpec.c_nom_mm, 55);
  assert.equal(result.durabilitySpec.status, 'UNVERIFIED');
});

test('DR-06: εfd CFRP và sức kháng từ các mô men thành phần trong báo cáo', () => {
  const result = calculateRCSpecialDurability({ cfrpFlexure: {
    b_mm: 300, h_mm: 600, d_mm: 550, fc_MPa: 25, Ec_MPa: 23500, Es_MPa: 200000, As_mm2: 942.5, fy_MPa: 400,
    M_DL_kNm: 85, Mu_target_kNm: 229.6, n_plies: 2, bf_mm: 250, tf_mm: .167,
    Ef_MPa: 230000, CE: .85, eps_fu_star: .015, Mns_kNm: 192.6, Mnf_kNm: 79.7, phi: .9,
  } }).cfrpResult;
  near(result.eps_fd, .00740, .000005);
  near(result.phiMn_kNm, 234.3, .05);
  near(result.sectionEquilibrium.neutralAxis_mm, 104.7, .05);
  near(result.eps_bi, .00101, .000005);
  near(result.verificationOfEnteredMoments_kNm, 234.3, .05);
  near(result.eta, .98, .005);
  assert.equal(result.fireSurvivalCheckRequired, true);
});

test('DR-04: bản đế chịu tổ hợp gió nhổ và xà gồ Z200 nhịp đơn', () => {
  const result = calculateSteelBasePurlinStrut({
    basePlate: {
      L_mm: 600, B_mm: 460, fyd_MPa: 325, Rb_loc_MPa: 16.6, nBoltsPerSide: 4, boltOffsetFromCenter_mm: 250,
      boltTensionRd_kN: 96.4, overhang_mm: 110, mu_c: .4, lugBearingRd_kN: 154.7,
      concurrentCases: [{ name: 'Nmax', N_kN: 950, M_kNm: 280, V_kN: 110 }, { name: 'Gió nhổ', N_kN: 180, M_kNm: 260, V_kN: 110 }],
    },
    zPurlin: { fy_MPa: 450, span_m: 7.5, spacing_m: 1.5, q_uls_uplift_kNm: -3.26,
      sagRodRows: 1, isLappedContinuous: false, R_factor: .7, phiMn_restraint_kNm: 17.36 },
  });
  assert.equal(result.basePlateResult.governingCase, 'Gió nhổ');
  near(result.basePlateResult.T_perBolt_kN, 104.2, .1);
  assert.equal(result.basePlateResult.shearLugRequired, true);
  near(result.purlinResult.M_ed_kNm, 22.92, .01);
  near(result.purlinResult.eta, 1.89, .01);
  assert.equal(result.purlinResult.status, 'FAIL');
});

test('DR-05: đẩy trồi và lực thanh chống hố đào 12 m', () => {
  const result = calculateSteelBasePurlinStrut({ excavationHeave: {
    H_m: 12, B_m: 24, L_m: 48, cu_kPa: 28, gamma_kNm3: 17.5, qs_kPa: 20, Nc_BE: 6.26,
    strutUnbracedL0_m: 12, apparentPressure_kPa: 134.4, tributaryHeight_m: 3.8, strutSpacing_m: 6,
    strutNRd_kN: 1425, strutLoadFactor: 1.35, preloadMin: .5, preloadMax: .7,
  } }).excavationResult;
  near(result.N_stability, 8.21, .005);
  near(result.FS_heave_BE, .76, .005);
  near(result.strut_Pk_kN, 3064, .5);
  near(result.preloadRange_kN[0], 1532, .5);
  near(result.strut_eta, 2.90, .005);
});

test('DR-07: phương án 36 sợi PT, cân bằng tải và kiểm tra nội lực nhập', () => {
  const result = calculatePTFireBptcPro({ ptSlab: {
    L_m: 10.5, h_mm: 250, fc_MPa: 35, fci_MPa: 25, colSize_mm: 700, w_DL_kPa: 8.25, w_LL_kPa: 2.5,
    strandsPerBay: 36, drape_mm: 170, As_top_mm2m: 1026, strandArea_mm2: 140, fpe_MPa: 1118, directionCount: 2,
    Mu_kNm_m: 172.4, phiMn_kNm_m: 212.7, Vu_kN: 1521, phiVn_kN: 1716, f_top_service_MPa: 2.77,
  } }).ptResult;
  near(result.f_pc_MPa, 2.15, .005);
  near(result.balancedDL_pct, 80.23972, .00001);
  near(result.balancedDL_pct, 80.3, .1);
  near(result.eta_ULS, .81, .005);
  near(result.eta_punching, .89, .005);
});

test('DR-07: cột H400 dưới cháy R120; đối chiếu với bước tích phân 5 s', () => {
  const steelFire = { H_mm: 400, B_mm: 400, tw_mm: 13, tf_mm: 21, areaActual_mm2: 21454,
    exposure: '4_SIDED_CONTOUR', mu0: .45, targetMinutes: 120, lambda_p_WmK: .12,
    dp_mm: 20, rho_p_kgm3: 550, cp_JkgK: 1100 };
  const thick = calculatePTFireBptcPro({ steelFire }).fireResult;
  const thin = calculatePTFireBptcPro({ steelFire: { ...steelFire, dp_mm: 15 } }).fireResult;
  near(thick.theta_cr_C, 601.4, .05);
  near(thick.Am_V_invM, 110.7, .05);
  near(thick.T_steel_targetMin_C, 567.3, .25);
  near(thin.T_steel_targetMin_C, 658.6, .25);
  assert.equal(thick.status, 'PASS');
  assert.equal(thin.status, 'FAIL');
  assert.throws(() => calculatePTFireBptcPro({ steelFire: { ...steelFire, dp_mm: 0 } }), RangeError);
});

test('DR-07: một đợt quá tải, đợt 1 phương án hai đợt đạt ≤ 0,93 trên bốn sàn', () => {
  const transferShoring = { transferThick_m: 2, q_tc_kPa: 55, supportingFloorAges_days: [14, 21, 28],
    floorSW_kPa: 5.5, floorCap28d_kPa: 15, cementAgeFactor: .25 };
  const single = calculatePTFireBptcPro({ transferShoring }).shoringResult;
  const staged = calculatePTFireBptcPro({ transferShoring: { ...transferShoring, q_tc_kPa: 29, supportingFloorAges_days: [14, 21, 28, 35] } }).shoringResult;
  // DR dùng phần trăm chia tải đã làm tròn. Kiểm riêng mô hình βcc và bảo toàn tải.
  near(single[0].eta, 1.72442, .00001);
  near(single[0].eta, 1.74, .02);
  assert.ok(single.every(row => row.status === 'FAIL'));
  assert.ok(staged.every(row => row.eta <= .93 && row.status === 'PASS'));
  near(staged.reduce((total, row) => total + row.q_tot_kPa - 5.5, 0), 29, 1e-8);
});

test('Cầu nối giữ mã Phase 2, trạng thái thẩm tra và nhật ký tính', () => {
  const result = calculateComboGeneratorPro(project);
  const payload = buildPhase2Handoff('A4_PRO_COMBO_GENERATOR', 'Tổ hợp Phase 2', project, result);
  assert.equal(payload.module_id, 'A4_PRO_COMBO_GENERATOR');
  assert.equal(payload.calculation_module.id, payload.module_id);
  assert.equal(payload.status, 'NEED_REVIEW');
  assert.equal(payload.utilization_ratio_eta, null);
  assert.ok(payload.Calculation_Logs.length >= 2);
  assert.equal(payload.Standard_Method, result.Standard_Method);
});

test('DR-03: thành bể 300 mm nứt dài hạn vượt 0,20 mm', () => {
  // Lấy Wpl và cánh tay đòn từ Mcrc và ứng suất thép nêu trong ví dụ.
  const result = calculateRCSpecialDurability({ tankWall: {
    H_m: 3.5, h_mm: 300, cover_mm: 40, barDia_mm: 16, spacing_mm: 100,
    Rbt_ser_MPa: 1.75, Es_MPa: 200000, plasticFactor: 1.443, Abt_mm2: 150000,
    leverArm_mm: 211, M_dh_kNm: 101.55, M_tot_kNm: 121.46, shortCrackLimit_mm: .3,
  } }).tankCrackCheck;
  near(result.Mcrc_kNm, 37.88, .005);
  near(result.a_crc1_mm, .235, .0005);
  near(result.eta_LT, 1.18, .005);
  assert.equal(result.status, 'FAIL');
});

test('DR-02: quy đổi CPTu / VST với dữ liệu tổng hợp kiểm tra đơn vị', () => {
  const boreholeLayers = [{
    name: 'Sét', thickness_m: 15, soilType: 'SOFT_CLAY', phi_eff_deg: 20,
    qc_kPa: 1000, u2_kPa: 500, coneAreaRatio: .8, sigmaV0_kPa: 200, Nkt: 15, vaneSu_kPa: 40, vaneFactor: .75,
  }];
  const [result] = calculateGeoSanityAndFem({ boreholeLayers }).plaxisHSSParams;
  near(result.qt_kPa, 1100, 1e-9);
  near(result.cptSu_kPa, 60, 1e-9);
  near(result.vaneSuCorrected_kPa, 30, 1e-9);
});
