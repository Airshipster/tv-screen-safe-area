(() => {
  'use strict';
  const presets = [
    { name: '4:3', ratio: 4 / 3, color: '#93f98a', checked: true },
    { name: '3:2', ratio: 3 / 2, color: '#f4a9e5', checked: false },
    { name: '16:10', ratio: 16 / 10, color: '#61d8ff', checked: false },
    { name: '16:9', ratio: 16 / 9, color: '#ffe461', checked: true },
    { name: '19.5:9', ratio: 19.5 / 9, color: '#f9c36f', checked: false },
    { name: '20:9', ratio: 20 / 9, color: '#ff858c', checked: false },
    { name: '21:9', ratio: 21 / 9, color: '#ff966c', checked: true },
    { name: '32:9', ratio: 32 / 9, color: '#c3a7ff', checked: false },
  ];
  const words = {
    ru: { subtitle: 'Проверка обрезки и безопасной зоны на телевизоре', choose: 'Выбрать изображение',
      sample: 'Пример', export: 'Скачать рамки SVG', cropNote: 'Рамки показывают обрезку при заполнении экрана по центру. Если изображение вписывается целиком, вместо обрезки могут появиться поля.',
      formats: 'Форматы экрана', margin: 'Запас от края экрана', boundary: 'Область без обрезки',
      safe: 'Общая безопасная зона с запасом', preview: 'Предпросмотр', previewSelect: 'Формат предпросмотра',
      privacy: 'Изображение остаётся на вашем устройстве. Инструмент не отправляет его на сервер.',
      chooseRatio: 'Выберите хотя бы один формат', safeLabel: 'Безопасная зона', error: 'Не удалось открыть изображение' },
    en: { subtitle: 'Check image cropping and safe areas for TV screens', choose: 'Choose image',
      sample: 'Example', export: 'Download SVG guides', cropNote: 'Frames show a centered crop when the image fills the screen. Fitting the whole image may leave empty bars instead.',
      formats: 'Screen aspect ratios', margin: 'Screen edge margin', boundary: 'Common visible area',
      safe: 'Shared safe area with margin', preview: 'Preview', previewSelect: 'Preview aspect ratio',
      privacy: 'Images stay on your device. This tool does not upload them to a server.',
      chooseRatio: 'Select at least one ratio', safeLabel: 'Safe area', error: 'Could not open the image' },
  };
  const byId = id => document.getElementById(id);
  const svgNs = 'http://www.w3.org/2000/svg';
  const diagram = byId('diagram'), image = byId('art-image'), frames = byId('frames');
  const ratios = byId('ratios'), margin = byId('margin'), previewRatio = byId('preview-ratio');
  const preview = byId('preview'), previewImage = byId('preview-image'), dimensions = byId('safe-size');
  let width = 0, height = 0, language = 'ru', objectUrl = null, imageName = 'sample.png', loadGeneration = 0;

  function rectangle(group, box, color, dashed, strokeWidth) {
    for (const [stroke, size] of [['#111111', strokeWidth + 2], [color, strokeWidth]]) {
      const element = document.createElementNS(svgNs, 'rect');
      for (const [key, value] of Object.entries(box)) element.setAttribute(key, String(value));
      element.setAttribute('fill', 'none');
      element.setAttribute('stroke', stroke);
      element.setAttribute('stroke-width', String(size));
      element.setAttribute('vector-effect', 'non-scaling-stroke');
      if (dashed) element.setAttribute('stroke-dasharray', '9 6');
      group.appendChild(element);
    }
  }

  function draw() {
    frames.replaceChildren();
    if (!width || !height) return;
    const selected = presets.filter(item => item.checked);
    const activeRatios = selected.map(item => item.ratio);
    const boundary = TVSafeGeometry.intersection(width, height, activeRatios);
    const safe = TVSafeGeometry.intersection(width, height, activeRatios, Number(margin.value) / 100);
    for (const preset of selected)
      rectangle(frames, TVSafeGeometry.crop(width, height, preset.ratio), preset.color, false, 3);
    if (boundary) rectangle(frames, boundary, '#ffffff', true, 2);
    if (safe) rectangle(frames, safe, '#ff67ee', true, 3);
    dimensions.textContent = safe
      ? `${words[language].safeLabel}: ${Math.floor(safe.width)} × ${Math.floor(safe.height)} px`
      : words[language].chooseRatio;
    byId('export').disabled = !safe;
    byId('margin-value').textContent = `${margin.value}%`;
  }

  function updatePreview() {
    const ratio = Number(previewRatio.value);
    preview.style.aspectRatio = String(ratio);
    preview.classList.toggle('tall', ratio < preview.parentElement.clientWidth / preview.parentElement.clientHeight);
  }

  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-i18n]').forEach(node => {
      node.textContent = words[next][node.dataset.i18n];
    });
    byId('lang-ru').setAttribute('aria-pressed', String(next === 'ru'));
    byId('lang-en').setAttribute('aria-pressed', String(next === 'en'));
    draw();
  }

  function loadImage(url, name, newObjectUrl = null) {
    const generation = ++loadGeneration;
    const probe = new Image();
    probe.onload = () => {
      if (generation !== loadGeneration) {
        if (newObjectUrl) URL.revokeObjectURL(newObjectUrl);
        return;
      }
      const previousObjectUrl = objectUrl;
      objectUrl = newObjectUrl;
      width = probe.naturalWidth;
      height = probe.naturalHeight;
      imageName = name;
      image.setAttribute('href', url);
      image.setAttribute('width', String(width));
      image.setAttribute('height', String(height));
      diagram.setAttribute('viewBox', `0 0 ${width} ${height}`);
      previewImage.src = url;
      byId('image-info').textContent = `${imageName} · ${width} × ${height} px`;
      draw();
      updatePreview();
      if (previousObjectUrl && previousObjectUrl !== objectUrl) URL.revokeObjectURL(previousObjectUrl);
    };
    probe.onerror = () => {
      if (newObjectUrl) URL.revokeObjectURL(newObjectUrl);
      if (generation === loadGeneration) byId('image-info').textContent = words[language].error;
    };
    probe.src = url;
  }

  for (const preset of presets) {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox'; checkbox.checked = preset.checked;
    checkbox.addEventListener('change', () => { preset.checked = checkbox.checked; draw(); });
    const swatch = document.createElement('span');
    swatch.className = 'swatch'; swatch.style.setProperty('--colour', preset.color);
    const name = document.createElement('span'); name.textContent = preset.name;
    label.append(checkbox, swatch, name); ratios.appendChild(label);
    previewRatio.add(new Option(preset.name, String(preset.ratio), preset.name === '16:9', preset.name === '16:9'));
  }
  byId('image-file').addEventListener('change', event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const nextUrl = URL.createObjectURL(file);
    loadImage(nextUrl, file.name, nextUrl);
  });
  byId('sample').addEventListener('click', () => {
    byId('image-file').value = ''; loadImage('sample.png', 'sample.png');
  });
  byId('export').addEventListener('click', () => {
    const clone = document.createElementNS(svgNs, 'svg');
    clone.setAttribute('xmlns', svgNs);
    clone.setAttribute('width', String(width)); clone.setAttribute('height', String(height));
    clone.setAttribute('viewBox', `0 0 ${width} ${height}`);
    clone.appendChild(frames.cloneNode(true));
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'tv-safe-area-guides.svg'; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  byId('lang-ru').addEventListener('click', () => setLanguage('ru'));
  byId('lang-en').addEventListener('click', () => setLanguage('en'));
  margin.addEventListener('input', draw);
  previewRatio.addEventListener('change', updatePreview);
  window.addEventListener('resize', updatePreview);
  loadImage('sample.png', 'sample.png');
})();
