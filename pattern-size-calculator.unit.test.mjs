import test from 'node:test';
import assert from 'node:assert';

// Pure Math Functions that mimic the page's logic

function calculateMultiplier(patternGauge, yourGauge) {
  if (!patternGauge || !yourGauge || patternGauge <= 0 || yourGauge <= 0) return null;
  return Number((patternGauge / yourGauge).toFixed(3));
}

function scaleMeasurement(measurement, multiplier) {
  if (measurement === 0) return '0.00';
  if (!multiplier || isNaN(measurement)) return null;
  return (measurement * multiplier).toFixed(2);
}

function calculateGaugeDifference(stitchMult, rowMult) {
  if (stitchMult === null || rowMult === null) return null;
  const avg = (stitchMult + rowMult) / 2;
  const diff = Math.abs(stitchMult - rowMult) / avg * 100;
  
  let color = 'GREEN';
  if (diff >= 3 && diff <= 8) color = 'YELLOW';
  if (diff > 8) color = 'RED';
  
  return {
    diffPercentage: Number(diff.toFixed(1)),
    color
  };
}

function calculateScalePercentages(stitchMult, rowMult) {
  return {
    width: stitchMult ? Number((stitchMult * 100).toFixed(1)) : null,
    length: rowMult ? Number((rowMult * 100).toFixed(1)) : null
  };
}

test('GAUGE MULTIPLIER', async (t) => {
  await t.test('20 / 22 = 0.909', () => {
    assert.strictEqual(calculateMultiplier(20, 22), 0.909);
  });
  await t.test('28 / 30 = 0.933', () => {
    assert.strictEqual(calculateMultiplier(28, 30), 0.933);
  });
  await t.test('Equal gauges 20 / 20 = 1.0', () => {
    assert.strictEqual(calculateMultiplier(20, 20), 1.0);
  });
  await t.test('Zero input -> null', () => {
    assert.strictEqual(calculateMultiplier(0, 22), null);
    assert.strictEqual(calculateMultiplier(20, 0), null);
  });
});

test('MEASUREMENT SCALING', async (t) => {
  await t.test('Stitch type: 40 x 0.909 = 36.36', () => {
    assert.strictEqual(scaleMeasurement(40, 0.909), '36.36');
  });
  await t.test('Row type: 24 x 0.933 = 22.39', () => {
    assert.strictEqual(scaleMeasurement(24, 0.933), '22.39');
  });
  await t.test('Zero original -> 0.00', () => {
    assert.strictEqual(scaleMeasurement(0, 0.909), '0.00');
  });
  await t.test('Null multiplier -> null', () => {
    assert.strictEqual(scaleMeasurement(40, null), null);
  });
});

test('GAUGE DIFFERENCE CALCULATION', async (t) => {
  await t.test('stitchMult=0.909, rowMult=0.933 -> 2.6% (GREEN)', () => {
    const result = calculateGaugeDifference(0.909, 0.933);
    assert.strictEqual(result.diffPercentage, 2.6);
    assert.strictEqual(result.color, 'GREEN');
  });
  await t.test('stitchMult=0.850, rowMult=0.920 -> 7.9% (YELLOW)', () => {
    const result = calculateGaugeDifference(0.850, 0.920);
    assert.strictEqual(result.diffPercentage, 7.9);
    assert.strictEqual(result.color, 'YELLOW');
  });
  await t.test('stitchMult=0.800, rowMult=0.950 -> 17.1% (RED)', () => {
    const result = calculateGaugeDifference(0.800, 0.950);
    assert.strictEqual(result.diffPercentage, 17.1);
    assert.strictEqual(result.color, 'RED');
  });
});

test('WIDTH/LENGTH SCALE PERCENTAGES', async (t) => {
  await t.test('stitchMult=0.909 -> width 90.9%, length 93.3%', () => {
    const result = calculateScalePercentages(0.909, 0.933);
    assert.strictEqual(result.width, 90.9);
    assert.strictEqual(result.length, 93.3);
  });
});

test('SINGLE MEASUREMENT', async (t) => {
  await t.test('36 x 0.909 (stitch) = 32.72', () => {
    assert.strictEqual(scaleMeasurement(36, 0.909), '32.72');
  });
  await t.test('20 x 0.933 (row) = 18.66', () => {
    assert.strictEqual(scaleMeasurement(20, 0.933), '18.66');
  });
});
