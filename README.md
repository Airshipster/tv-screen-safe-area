# TV Screen Safe Area

A small, static tool for checking centered image cropping and shared safe
areas across landscape TV and wide-screen aspect ratios.

[Open the tool](https://airshipster.github.io/tv-screen-safe-area/)

Select a local image, choose target screen ratios, and adjust the edge margin.
The white dashed frame is the common visible area; the magenta dashed frame
adds the selected margin inside every chosen screen. SVG guides can be
downloaded separately as a transparent overlay.

The preview assumes centered **cover** scaling. A layout that contains the
whole image, aligns it differently, or reflows text can behave differently.
The default 5% margin is a practical overscan allowance, not a guarantee for
every device. Images are processed locally in the browser and are not uploaded.

Open `index.html` locally or host the directory as static files. The supplied
`sample.png` is a project-specific demonstration image; permission to use it
in this example does not grant reuse rights. Tool source is licensed under MIT.

Tests: `node --test tests/geometry.test.cjs`.

## Русский

Выберите изображение и горизонтальные форматы. Белая пунктирная рамка
показывает общую видимую область при обрезке по центру; розовая добавляет
выбранный запас для каждого экрана. Рамки можно скачать в SVG без изображения.
Все выбранные файлы остаются на устройстве.
