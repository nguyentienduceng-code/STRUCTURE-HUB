import assert from 'node:assert/strict';
import test from 'node:test';
import { liveLoadAreaMax, windHeightMax } from '../src/config/calculatorInputs.js';
import {
  calculateDeadLoad,
  calculateLiveLoadReduction,
  calculateLoadCombination,
  exportHandoffJSON,
  calculatePunchingShear,
  calculateWindTCVN2737,
} from '../src/services/calculatorEngines.js';
import { generatePhuLucData } from '../src/services/phuLucGenerator.js';
import { formatRatio } from '../src/utils/resultDisplay.js';

test('SH-01: only a complete stirrup group produces a reinforced result', () => {
  const supplied = { stirrupDia: 8, stirrupLegs: 4, stirrupSpacing: 100 };
  const outer = { outerExtent: 200, outerF: 600, outerMx: 30, outerMy: 20 };
  const keys = Object.keys(supplied);
  for (let mask = 0; mask < 8; mask += 1) {
    const fields = Object.fromEntries(keys.map((key, index) => [key, mask & (1 << index) ? supplied[key] : '']));
    const result = calculatePunchingShear({ ...outer, ...fields, checkStirrups: true, Mbx: 30, Mby: 20 });
    assert.equal(result.valid, mask === 7);
    if (result.valid) {
      assert.equal(result.FUltStirrup, 671.2);
      assert.equal(result.etaPunchStirrup, 1.341);
    } else {
      assert.ok(result.errors.length);
    }
  }
  for (const key of keys) {
    for (const invalid of [0, -1]) {
      assert.equal(calculatePunchingShear({ ...supplied, ...outer, [key]: invalid }).valid, false);
    }
  }
  for (const key of Object.keys(outer)) {
    assert.equal(calculatePunchingShear({ ...outer, ...supplied, [key]: '' }).valid, false);
  }
  const lightLinks = calculatePunchingShear({ ...outer, stirrupLegs: 1, stirrupDia: 4, stirrupSpacing: 300 });
  assert.equal(lightLinks.FUltStirrup, lightLinks.Fult);
  const outsideGoverns = calculatePunchingShear({ ...outer, ...supplied, outerF: 1200 });
  assert.ok(outsideGoverns.etaOuter > outsideGoverns.etaPunchStirrup);
  assert.equal(outsideGoverns.utilization.passed, false);
  const concrete = calculatePunchingShear({ checkStirrups: false, Mbx: 30, Mby: 20, stirrupSpacing: '' });
  assert.equal(concrete.valid, true);
  assert.equal(concrete.etaPunch, 2.682);
  assert.equal(concrete.etaPunchStirrup, null);
});

test('SH-02: invalid floor layers leave the independent wall result available', () => {
  const defaultResult = calculateDeadLoad({});
  const floorLayers = defaultResult.processedLayers.map(layer => ({ ...layer }));
  for (const thickness of [-1, '', 0, 0.1, 10]) {
    const result = calculateDeadLoad({ floorLayers: floorLayers.map((layer, i) => i ? layer : { ...layer, thickness }) });
    assert.equal(result.valid, thickness > 0);
    assert.equal(result.wall.wallQd, defaultResult.wallQd);
    if (thickness === 10) assert.equal(result.floorGd, 4.738);
  }
  const zeroPlasterAndBeam = calculateDeadLoad({ beamHeight: 0, plasterThickness: 0 });
  assert.equal(zeroPlasterAndBeam.valid, true);
  const appendix = generatePhuLucData('deadload', { beamHeight: 0, plasterThickness: 0 }, zeroPlasterAndBeam);
  assert.equal(appendix.inputTable.find(row => row.symbol === 'h_d').value, 0);
  assert.equal(appendix.inputTable.find(row => row.symbol === 't_plaster').value, 0);

  const badWall = calculateDeadLoad({ storyHeight: '' });
  assert.equal(badWall.wall.valid, false);
  assert.equal(badWall.floor.floorGd, 4.738);
});

test('SH-03 and SH-04: software bounds match the accepted domains', () => {
  for (const area of [0, 1, 1000, 1001, 1200, 5000, 5001]) {
    assert.equal(calculateLiveLoadReduction({ area }).valid, area > 0 && area <= liveLoadAreaMax);
  }
  for (const z of [0, 1, 300, 301, 350, 500, 501]) {
    assert.equal(calculateWindTCVN2737({ z }).valid, z > 0 && z <= windHeightMax);
  }
  assert.notEqual(formatRatio(0.9996), formatRatio(1.0004));
});

test('Load-combination documents distinguish computed loads from a capacity check', () => {
  const result = calculateLoadCombination({ capacity: null });
  const appendix = generatePhuLucData('loadcombo', { capacity: null }, result);
  assert.equal(result.utilization.eta, null);
  assert.equal(appendix.summaryTable.at(-1).status, 'CHƯA SO VỚI SỨC KHÁNG');
  assert.ok(!appendix.summaryTable.some(row => row.status === 'ĐẠT'));
  assert.equal(exportHandoffJSON(result).status, 'NEED_REVIEW');
});
