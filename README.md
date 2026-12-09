# TV Screen Safe Area

A small, static tool for checking centered image cropping and shared safe
areas across landscape TV and wide-screen aspect ratios.

[Open the tool](https://airshipster.github.io/tv-screen-safe-area/)

[View the adaptive SciTopus TV startup](https://airshipster.github.io/tv-screen-safe-area/splash-preview.html)

Select a local image, choose target screen ratios, and adjust the edge margin.
The white dashed frame is the common visible area; the magenta dashed frame
adds the selected margin inside every chosen screen. SVG guides can be
downloaded separately as a transparent overlay.

The preview assumes centered **cover** scaling. A layout that contains the
whole image, aligns it differently, or reflows text can behave differently.
The default 5% margin is a practical overscan allowance, not a guarantee for
every device. Images are processed locally in the browser and are not uploaded.

Open `index.html` locally or host the directory as static files. The supplied
`sample.png` and `splash-assets/` are project-specific demonstration artwork;
permission to use them in this example does not grant reuse rights. Tool source
is licensed under MIT. The adaptive startup preview uses the same geometry and
original artwork layers as the native application, with optional safe guides.

Tests: `node --test tests/*.test.cjs`.

## Русский

Выберите изображение и горизонтальные форматы. Белая пунктирная рамка
показывает общую видимую область при обрезке по центру; розовая добавляет
выбранный запас для каждого экрана. Рамки можно скачать в SVG без изображения.
Все выбранные файлы остаются на устройстве.
Отдельная страница `splash-preview.html` показывает адаптивную заставку SciTopus
TV на разных горизонтальных экранах; при желании можно указать свой формат.
