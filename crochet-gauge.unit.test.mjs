import test from 'node:test';
import assert from 'node:assert/strict';

// Extracted pure math functions from crochet-gauge.astro

function calculateMultiplier(pattern, yours) {
  if (pattern > 0 && yours > 0) {
    return pattern / yours;
  }
  return null;
}

function batchConvert(original, activeMultiplier, repeatVal, borderVal) {
  let adjusted = original;

  if (borderVal > 0) {
    adjusted = original - (borderVal * 2);
  }

  let converted = adjusted * activeMultiplier;
  let exact = converted; 
  let rounded;

  if (repeatVal > 0) {
    rounded = Math.ceil(converted / repeatVal) * repeatVal;
  } else {
    rounded = Math.round(converted);
  }

  if (borderVal > 0) {
    rounded = rounded + (borderVal * 2);
  }

  return { original, exact, rounded };
}

function convertLength(val, mode) {
  if (val === null || val === undefined || val === '' || isNaN(val)) return 0;
  if (mode === 'in-to-cm') {
    return (val * 2.54);
  } else {
    return (val / 2.54);
  }
}

function isWarningTriggered(rounded, repeatVal) {
  if (repeatVal > 0) return false;
  return rounded % 2 !== 0;
}

test('GAUGE MULTIPLIER MATH', async (t) => {
  await t.test('14 ÷ 16 = 0.875 (stitch multiplier)', () => {
    assert.strictEqual(calculateMultiplier(14, 16), 0.875);
  });
  await t.test('16 ÷ 18 = 0.889 (row multiplier, round to 3dp)', () => {
    assert.strictEqual(calculateMultiplier(16, 18).toFixed(3), '0.889');
  });
  await t.test('equal gauges 20 ÷ 20 = 1.0', () => {
    assert.strictEqual(calculateMultiplier(20, 20), 1.0);
  });
  await t.test('null when either input is 0 or empty', () => {
    assert.strictEqual(calculateMultiplier(0, 16), null);
    assert.strictEqual(calculateMultiplier(14, 0), null);
  });
});

test('BATCH CONVERSION — no repeat, no border', async (t) => {
  await t.test('multiplier=0.875, input=42', () => {
    const res = batchConvert(42, 0.875, 0, 0);
    assert.strictEqual(res.exact, 36.75);
    assert.strictEqual(res.rounded, 37);
  });
  await t.test('multiplier=0.875, input=18', () => {
    const res = batchConvert(18, 0.875, 0, 0);
    assert.strictEqual(res.exact, 15.75);
    assert.strictEqual(res.rounded, 16);
  });
});

test('BATCH CONVERSION — with repeat only', async (t) => {
  await t.test('multiplier=0.875, repeat=6, input=42', () => {
    const res = batchConvert(42, 0.875, 6, 0);
    assert.strictEqual(res.rounded, 42);
  });
  await t.test('multiplier=0.875, repeat=6, input=18', () => {
    const res = batchConvert(18, 0.875, 6, 0);
    assert.strictEqual(res.rounded, 18);
  });
});

test('BATCH CONVERSION — with border only', async (t) => {
  await t.test('multiplier=0.875, border=1, input=42', () => {
    const res = batchConvert(42, 0.875, 0, 1);
    assert.strictEqual(res.exact, 35.0);
    assert.strictEqual(res.rounded, 37);
  });
});

test('BATCH CONVERSION — with both repeat AND border', async (t) => {
  await t.test('multiplier=0.875, repeat=6, border=1, input=42', () => {
    const res = batchConvert(42, 0.875, 6, 1);
    assert.strictEqual(res.rounded, 38);
  });
  await t.test('multiplier=0.875, repeat=6, border=1, input=18', () => {
    const res = batchConvert(18, 0.875, 6, 1);
    assert.strictEqual(res.rounded, 20);
  });
  await t.test('multiplier=0.875, repeat=6, border=1, input=12', () => {
    const res = batchConvert(12, 0.875, 6, 1);
    assert.strictEqual(res.rounded, 14);
  });
});

test('INCHES/CM CONVERTER MATH', async (t) => {
  await t.test('4 inches → 10.16 cm (4 × 2.54)', () => {
    assert.strictEqual(convertLength(4, 'in-to-cm'), 10.16);
  });
  await t.test('10 cm → 3.94 inches (10 ÷ 2.54, round to 2dp)', () => {
    assert.strictEqual(convertLength(10, 'cm-to-in').toFixed(2), '3.94');
  });
  await t.test('0 → 0', () => {
    assert.strictEqual(convertLength(0, 'in-to-cm'), 0);
  });
  await t.test('empty → null or 0', () => {
    assert.strictEqual(convertLength('', 'in-to-cm'), 0);
    assert.strictEqual(convertLength(null, 'in-to-cm'), 0);
  });
});

test('ODD NUMBER DETECTION (warning trigger)', async (t) => {
  await t.test('37 is odd AND no repeat set → warning should show', () => {
    assert.strictEqual(isWarningTriggered(37, 0), true);
  });
  await t.test('36 is even → no warning', () => {
    assert.strictEqual(isWarningTriggered(36, 0), false);
  });
  await t.test('42 is even → no warning', () => {
    assert.strictEqual(isWarningTriggered(42, 0), false);
  });
  await t.test('When repeat IS set → warning never shows regardless', () => {
    assert.strictEqual(isWarningTriggered(37, 2), false);
  });
});
