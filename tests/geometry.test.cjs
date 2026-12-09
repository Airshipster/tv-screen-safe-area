const test = require('node:test');
const assert = require('node:assert/strict');
const { crop, intersection } = require('../geometry.js');
const near = (a, b) => assert.ok(Math.abs(a - b) < 0.001, `${a} != ${b}`);

test('centered cover anchors at least one image dimension', () => {
  assert.deepEqual(crop(1920, 1080, 4 / 3), { x: 240, y: 0, width: 1440, height: 1080 });
  const wide = crop(1920, 1080, 21 / 9);
  near(wide.x, 0); near(wide.y, 128.5714285714); near(wide.width, 1920); near(wide.height, 822.8571428571);
});

test('common boundaries and overscan are computed in each target screen', () => {
  const ratios = [4 / 3, 16 / 9, 21 / 9];
  const edge = intersection(1920, 1080, ratios, 0);
  near(edge.x, 240); near(edge.y, 128.5714285714); near(edge.width, 1440); near(edge.height, 822.8571428571);
  const safe = intersection(1920, 1080, ratios, 0.05);
  near(safe.x, 312); near(safe.y, 169.7142857143); near(safe.width, 1296); near(safe.height, 740.5714285714);
  assert.equal(intersection(1920, 1080, [], 0.05), null);
});

test('other image sizes and invalid inputs are handled', () => {
  const wide = crop(2560, 1080, 16 / 9);
  near(wide.x, 320); near(wide.y, 0); near(wide.width, 1920); near(wide.height, 1080);
  assert.throws(() => crop(0, 1080, 16 / 9), RangeError);
  assert.throws(() => intersection(100, 100, [1], 0.5), RangeError);
});
