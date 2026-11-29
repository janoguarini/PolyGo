/**
 * Android: que los widgets «Palabra» y «Racha» se redibujen solos, sin abrir la app.
 *
 * expo-widgets genera cada `res/xml/<widget>_info.xml` con `android:updatePeriodMillis="0"` (nunca) y
 * no tiene timeline en Android. Este plugin pone 30 min (el mínimo que acepta Android; puede agrupar
 * los redibujos, así que el cambio llega con hasta ~30 min de diferencia). En cada redibujo el layout
 * del widget elige, con la hora del teléfono, qué tarjeta de su agenda (`schedule` en sus props)
 * corresponde: la palabra de esta hora o de hoy, o la racha después de medianoche. Sin red ni
 * tareas en segundo plano: Android sólo vuelve a ejecutar el layout con las props guardadas.
 *
 * ORDEN: en app.json va ANTES de "expo-widgets". Los dangerous mods corren en orden inverso al de
 * registro, así que este corre DESPUÉS de que expo-widgets escriba los XML.
 */
const fs = require('node:fs');
const path = require('node:path');
const { withDangerousMod } = require('expo/config-plugins');

/** 30 min: el mínimo de Android para updatePeriodMillis. */
const UPDATE_PERIOD_MS = 30 * 60 * 1000;
/** Archivos de los widgets con agenda (nombre de expo-widgets: snake_case + _info). */
const WIDGET_INFO_FILES = ['polygo_word_info.xml', 'polygo_streak_info.xml'];

/** Reemplaza el período de actualización en el XML; falla si el formato cambió (no adivinar). */
function setUpdatePeriod(xml, periodMs = UPDATE_PERIOD_MS) {
  const pattern = /android:updatePeriodMillis="\d+"/;
  if (!pattern.test(xml)) {
    throw new Error('withWidgetUpdatePeriod: el XML no tiene android:updatePeriodMillis');
  }
  return xml.replace(pattern, `android:updatePeriodMillis="${periodMs}"`);
}

function withWidgetUpdatePeriod(config) {
  return withDangerousMod(config, [
    'android',
    (cfg) => {
      const xmlDirectory = path.join(cfg.modRequest.platformProjectRoot, 'app/src/main/res/xml');
      for (const file of WIDGET_INFO_FILES) {
        const target = path.join(xmlDirectory, file);
        if (!fs.existsSync(target)) {
          throw new Error(
            `withWidgetUpdatePeriod: falta ${file}. ¿Está este plugin antes de "expo-widgets" en app.json?`,
          );
        }
        fs.writeFileSync(target, setUpdatePeriod(fs.readFileSync(target, 'utf8')));
      }
      return cfg;
    },
  ]);
}

module.exports = withWidgetUpdatePeriod;
module.exports.setUpdatePeriod = setUpdatePeriod;
module.exports.UPDATE_PERIOD_MS = UPDATE_PERIOD_MS;
module.exports.WIDGET_INFO_FILES = WIDGET_INFO_FILES;
