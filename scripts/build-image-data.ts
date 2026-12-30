/**
 * Incrusta las imágenes de la app (zorros, mascota, resultado de partida) en el bundle de JS como
 * data URIs. Así llegan junto con el código: no hay descarga aparte ni en desarrollo (donde cada
 * imagen venía de Metro por la red y tardaba en aparecer) ni en producción.
 *
 * Uso: npx tsx scripts/build-image-data.ts   (después de cambiar algo en assets/avatars,
 * assets/mascot, assets/images o assets/languages; las imágenes ya deben estar optimizadas: WebP, o JPEG/PNG chicos).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(__dirname, '..');
const OUT = join(ROOT, 'src/design-system/imageData.generated.ts');

const IMAGES: Record<string, string> = {
  avatarViolet: 'assets/avatars/fox-violet.webp',
  avatarYellow: 'assets/avatars/fox-yellow.webp',
  avatarRed: 'assets/avatars/fox-red.webp',
  avatarPandaViolet: 'assets/avatars/panda-violet.webp',
  avatarPandaYellow: 'assets/avatars/panda-yellow.webp',
  avatarPandaRed: 'assets/avatars/panda-red.webp',
  avatarDogViolet: 'assets/avatars/dog-violet.webp',
  avatarDogYellow: 'assets/avatars/dog-yellow.webp',
  avatarDogRed: 'assets/avatars/dog-red.webp',
  avatarCatViolet: 'assets/avatars/cat-violet.webp',
  avatarCatYellow: 'assets/avatars/cat-yellow.webp',
  avatarCatRed: 'assets/avatars/cat-red.webp',
  avatarLionViolet: 'assets/avatars/lion-violet.webp',
  avatarLionYellow: 'assets/avatars/lion-yellow.webp',
  avatarLionRed: 'assets/avatars/lion-red.webp',
  mascotWave: 'assets/mascot/wave.webp',
  mascotPointDown: 'assets/mascot/point-down.webp',
  mascotPointUp: 'assets/mascot/point-up.webp',
  mascotThinking: 'assets/mascot/thinking.webp',
  mascotLean: 'assets/mascot/coach-lean.webp',
  mascotRanked: 'assets/mascot/ranked.webp',
  mascotChallenge: 'assets/mascot/challenge.webp',
  mascotCelebrate: 'assets/mascot/celebrate.webp',
  brandLogo: 'assets/images/logo.webp',
  foxVictory: 'assets/images/fox-victory.webp',
  foxDefeat: 'assets/images/fox-defeat.webp',
  // Pantallas de conversión: tienen que verse siempre al instante (Plus y bienvenida).
  plusFox: 'assets/plus/plus-fox.webp',
  welcomeHero: 'assets/images/welcome-hero.webp',
  // Fondos de Aprender por idioma (720 px de ancho; ver src/design-system/languageImages.ts).
  languageEn: 'assets/languages/en.webp',
  languageEs: 'assets/languages/es.webp',
  languageIt: 'assets/languages/it.webp',
  languagePt: 'assets/languages/pt.webp',
  languageZh: 'assets/languages/zh.webp',
  languageFr: 'assets/languages/fr.webp',
  languageDe: 'assets/languages/de.webp',
  languageJa: 'assets/languages/ja.webp',
  // Vista previa de los widgets en Repaso (360 px; los originales del widget están en assets/widgets/streak).
  widgetStreakDone: 'assets/widgets/preview/streak-done.jpg',
  widgetStreakPending: 'assets/widgets/preview/streak-pending.jpg',
  widgetFlame: 'assets/widgets/preview/flame.png',
  widgetFlameOff: 'assets/widgets/preview/flame-off.png',
};

/** Tipo MIME por extensión (casi todo es WebP; las vistas previas de widgets, JPEG y PNG). */
const mime = (file: string) =>
  file.endsWith('.jpg') ? 'image/jpeg' : file.endsWith('.png') ? 'image/png' : 'image/webp';

let total = 0;
const lines = Object.entries(IMAGES).map(([name, file]) => {
  const data = readFileSync(join(ROOT, file));
  total += data.length;
  return `export const ${name} = { uri: 'data:${mime(file)};base64,${data.toString('base64')}' };`;
});

writeFileSync(
  OUT,
  `// Generado por scripts/build-image-data.ts — no editar a mano.\n\n${lines.join('\n')}\n`,
);
console.log(`${Object.keys(IMAGES).length} imágenes, ${Math.round(total / 1024)} KB → ${OUT}`);
