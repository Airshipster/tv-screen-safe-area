(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.TVSafeGeometry = api;
})(typeof globalThis === 'undefined' ? this : globalThis, function () {
  'use strict';

  function crop(width, height, ratio) {
    if (![width, height, ratio].every(value => Number.isFinite(value) && value > 0))
      throw new RangeError('Image size and screen ratio must be positive.');
    const w = Math.min(width, height * ratio);
    const h = Math.min(height, width / ratio);
    return { x: (width - w) / 2, y: (height - h) / 2, width: w, height: h };
  }

  function intersection(width, height, ratios, margin = 0) {
    if (!Array.isArray(ratios) || !ratios.length) return null;
    if (!Number.isFinite(margin) || margin < 0 || margin >= 0.5)
      throw new RangeError('Margin must be between zero and 50%.');
    const frames = ratios.map(ratio => crop(width, height, ratio));
    const left = Math.max(...frames.map(frame => frame.x + frame.width * margin));
    const right = Math.min(...frames.map(frame => frame.x + frame.width * (1 - margin)));
    const top = Math.max(...frames.map(frame => frame.y + frame.height * margin));
    const bottom = Math.min(...frames.map(frame => frame.y + frame.height * (1 - margin)));
    return { x: left, y: top, width: Math.max(0, right - left), height: Math.max(0, bottom - top) };
  }

  return { crop, intersection };
});
