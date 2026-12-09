(function () {
  'use strict';
  const formats = [['4:3', 4 / 3], ['3:2', 3 / 2], ['16:10', 16 / 10], ['16:9', 16 / 9],
    ['19.5:9', 19.5 / 9], ['20:9', 20 / 9], ['21:9', 21 / 9], ['32:9', 32 / 9]];
  const main = document.getElementById('main-canvas');
  const status = document.getElementById('status');
  const guides = document.getElementById('guides');
  const buttons = [...document.querySelectorAll('[data-ratio]')];
  let current = 16 / 9;
  let label = '16:9';
  let art;
  function image(path) {
    return new Promise((resolve, reject) => {
      const item = new Image();
      item.onload = () => resolve(item);
      item.onerror = () => reject(new Error('Не удалось загрузить изображение'));
      item.src = path;
    });
  }
  function draw(canvas, ratio, height, showGuides) {
    const width = Math.round(height * ratio);
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    const scale = Math.max(width / art.background.width, height / art.background.height);
    const backgroundWidth = art.background.width * scale, backgroundHeight = art.background.height * scale;
    context.fillStyle = '#05070c';
    context.fillRect(0, 0, width, height);
    context.drawImage(art.background, (width - backgroundWidth) / 2, (height - backgroundHeight) / 2,
      backgroundWidth, backgroundHeight);
    const item = TvSplashLayout.layout(width, height);
    const brandScale = item.brand.height / 1020;
    context.drawImage(art.wordmark, item.brand.x, item.brand.y + 227 * brandScale, 477 * brandScale, 793 * brandScale);
    context.drawImage(art.mark, item.brand.x + 113 * brandScale, item.brand.y, 418 * brandScale, 293 * brandScale);
    context.drawImage(art.message, item.message.x, item.message.y, item.message.width, item.message.height);
    context.fillStyle = '#99a2ad';
    context.font = `${Math.max(12, height * .022)}px sans-serif`;
    context.textAlign = 'right';
    context.textBaseline = 'bottom';
    context.fillText('0.1.47', width * .95, height * .95);
    if (showGuides) {
      context.strokeStyle = '#f9d980';
      context.lineWidth = Math.max(2, height * .004);
      context.setLineDash([height * .016, height * .009]);
      context.strokeRect(width * .05, height * .05, width * .90, height * .90);
      context.setLineDash([]);
    }
  }
  function renderMain() {
    if (!art) return;
    draw(main, current, 720, guides.checked);
    main.setAttribute('aria-label', 'Заставка на экране ' + label);
    status.textContent = 'Формат экрана: ' + label;
    buttons.forEach(button => button.setAttribute('aria-pressed',
      String(Math.abs(Number(button.dataset.ratio.split('/')[0]) / Number(button.dataset.ratio.split('/')[1]) - current) < 1e-8)));
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const [width, height] = button.dataset.ratio.split('/').map(Number);
    current = width / height;
    label = button.textContent.trim();
    renderMain();
  }));
  document.getElementById('apply-custom').addEventListener('click', () => {
    const width = Number(document.getElementById('custom-width').value);
    const height = Number(document.getElementById('custom-height').value);
    if (!width || !height || width < height || width / height > 6) {
      status.textContent = 'Укажите горизонтальный формат от 1:1 до 6:1.';
      return;
    }
    current = width / height;
    label = width + ':' + height;
    renderMain();
  });
  guides.addEventListener('change', renderMain);
  Promise.all(['background.png', 'brand-mark.png', 'brand-name.png', 'message.png']
    .map(name => image('splash-assets/' + name))).then(([background, mark, wordmark, message]) => {
    art = { background, mark, wordmark, message };
    renderMain();
    const gallery = document.getElementById('gallery');
    formats.forEach(([name, ratio]) => {
      const figure = document.createElement('figure');
      const canvas = document.createElement('canvas');
      const caption = document.createElement('figcaption');
      figure.className = 'format';
      draw(canvas, ratio, 240, false);
      canvas.setAttribute('aria-label', 'Заставка ' + name);
      caption.textContent = name;
      figure.append(canvas, caption);
      gallery.append(figure);
    });
  }).catch(error => { status.textContent = error.message; });
}());
