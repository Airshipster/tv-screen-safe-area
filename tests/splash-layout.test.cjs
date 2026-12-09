const test = require('node:test');
const assert = require('node:assert/strict');
const { layout } = require('../splash-layout.js');

test('all selected landscape screens preserve aspect and safe margins', () => {
  for (const ratio of [1, 4 / 3, 3 / 2, 16 / 10, 16 / 9, 21 / 9, 32 / 9, 6]) {
    const width = 1080 * ratio, height = 1080;
    const { brand, message } = layout(width, height);
    assert.ok(brand.x >= width * .05 - .001);
    assert.ok(message.x + message.width <= width * .95 + .001);
    assert.ok(brand.y >= height * .05 - .001);
    assert.ok(brand.y + brand.height <= height * .95 + .001);
    assert.ok(message.x > brand.x + brand.width);
    assert.ok(Math.abs(brand.width / brand.height - 531 / 1020) < .00001);
    assert.ok(Math.abs(message.width / message.height - 1018 / 1011) < .00001);
  }
});

test('rejects empty viewports', () => assert.throws(() => layout(0, 1)));
