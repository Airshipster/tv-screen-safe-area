(function (root) {
  'use strict';
  function layout(width, height) {
    if (!(width > 0 && height > 0)) throw new Error('Empty viewport');
    const safeWidth = width * .90;
    const gap = Math.min(height * .06, safeWidth * .04);
    const brandRatio = 531 / 1020;
    const messageRatio = 1018 / 1011;
    const contentHeight = Math.min(height * .84, (safeWidth - gap) / (brandRatio + messageRatio));
    const brandWidth = contentHeight * brandRatio;
    const messageWidth = contentHeight * messageRatio;
    const left = (width - brandWidth - gap - messageWidth) / 2;
    const top = (height - contentHeight) / 2;
    return {
      brand: { x: left, y: top, width: brandWidth, height: contentHeight },
      message: { x: left + brandWidth + gap, y: top, width: messageWidth, height: contentHeight }
    };
  }
  const api = { layout };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TvSplashLayout = api;
}(globalThis));
