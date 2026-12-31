/**
 * Android: dibujos de los widgets como recursos nativos de la app (`res/drawable*`).
 *
 * Por qué no se copian desde la app, como en iOS: en la versión de tienda, Android entrega las imágenes
 * de React Native como recurso (un nombre, no un archivo), así que copiarlas a la carpeta de los
 * widgets fallaba y «Racha» salía sin zorro ni llama. Como recurso, el widget las pide por nombre
 * (`source={{ uri: 'polygo_widget_…' }}`), las dibuja el launcher sin gastar el tope de memoria de
 * RemoteViews y se ven bien aunque la app todavía no se haya abierto.
 *
 * Los fondos son formas con esquinas redondeadas propias: el modificador `cornerRadius` de Glance no
 * hace nada antes de Android 12 (tablets y teléfonos viejos, HarmonyOS), y ahí el widget quedaba con las
 * esquinas en punta. Una forma se estira a cualquier tamaño sin deformar las esquinas.
 */
const fs = require('node:fs');
const path = require('node:path');
const { withDangerousMod } = require('expo/config-plugins');

/** Radio de las esquinas (dp). */
const CORNER_RADIUS_DP = 22;

/** Recurso → imagen de la app (sin duplicar archivos en el repo). */
const IMAGES = {
  polygo_widget_fox_happy: 'assets/images/fox-victory.webp',
  polygo_widget_fox_sad: 'assets/images/fox-defeat.webp',
  // Una por día, junto con las dos de arriba (STREAK_FIGURES en src/features/widgets/streak.ts).
  polygo_widget_fox_campfire: 'assets/widgets/streak-android/sad-campfire.webp',
  polygo_widget_fox_blanket: 'assets/widgets/streak-android/sad-blanket.webp',
  polygo_widget_fox_flower: 'assets/widgets/streak-android/sad-flower.webp',
  polygo_widget_fox_trophy: 'assets/widgets/streak-android/happy-trophy.webp',
  polygo_widget_fox_surf: 'assets/widgets/streak-android/happy-surf.webp',
  polygo_widget_fox_rocket: 'assets/widgets/streak-android/happy-rocket.webp',
  polygo_widget_flame: 'assets/streak/flame-3d.webp',
  polygo_widget_flame_off: 'assets/streak/flame-3d-off.webp',
};

/** Recurso → colores del fondo, de arriba a abajo (uno solo = liso). */
const CARDS = {
  polygo_widget_streak_done: ['#3A1596', '#7C4DFF'],
  polygo_widget_streak_pending: ['#2B1C66', '#5A45B0'],
  polygo_widget_word: ['#6D28D9'],
  polygo_widget_quiz: ['#17142F'],
};

function cardXml([top, bottom]) {
  const fill = bottom
    ? `<gradient android:angle="270" android:startColor="${top}" android:endColor="${bottom}" />`
    : `<solid android:color="${top}" />`;
  return `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  ${fill}
  <corners android:radius="${CORNER_RADIUS_DP}dp" />
</shape>
`;
}

/** Los recursos se buscan por nombre en tiempo de ejecución: que ningún optimizador los saque. */
const KEEP_XML = `<?xml version="1.0" encoding="utf-8"?>
<resources xmlns:tools="http://schemas.android.com/tools" tools:keep="@drawable/polygo_widget_*" />
`;

function writeWidgetArt(projectRoot, androidRoot) {
  const res = path.join(androidRoot, 'app/src/main/res');
  // nodpi: tamaño tal cual; en `drawable` Android las agrandaría según la densidad de la pantalla.
  const bitmaps = path.join(res, 'drawable-nodpi');
  const shapes = path.join(res, 'drawable');
  const raw = path.join(res, 'raw');
  for (const dir of [bitmaps, shapes, raw]) fs.mkdirSync(dir, { recursive: true });
  for (const [name, file] of Object.entries(IMAGES)) {
    fs.copyFileSync(path.join(projectRoot, file), path.join(bitmaps, name + path.extname(file)));
  }
  for (const [name, colors] of Object.entries(CARDS)) {
    fs.writeFileSync(path.join(shapes, `${name}.xml`), cardXml(colors));
  }
  fs.writeFileSync(path.join(raw, 'polygo_widget_keep.xml'), KEEP_XML);
}

function withAndroidWidgetArt(config) {
  return withDangerousMod(config, [
    'android',
    (cfg) => {
      writeWidgetArt(cfg.modRequest.projectRoot, cfg.modRequest.platformProjectRoot);
      return cfg;
    },
  ]);
}

module.exports = withAndroidWidgetArt;
module.exports.writeWidgetArt = writeWidgetArt;
module.exports.DRAWABLES = [...Object.keys(IMAGES), ...Object.keys(CARDS)];
