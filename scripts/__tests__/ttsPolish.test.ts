import { PEAK_CEILING_DB, gainSteps, parseFrames, polishMp3 } from '../tts-polish';

/** Cuadro MPEG-2 capa III mono 24 kHz 32 kbps (96 bytes) con main_data_begin y global_gain dados. */
function frame(mainDataBegin: number, globalGain: number): Buffer {
  const f = Buffer.alloc(96);
  f.writeUInt32BE(0xfff344c4, 0);
  const bits = (bit: number, size: number, value: number) => {
    for (let k = 0; k < size; k++) {
      const pos = 32 + bit + k;
      if ((value >> (size - 1 - k)) & 1) f[pos >> 3]! |= 1 << (7 - (pos & 7));
    }
  };
  bits(0, 8, mainDataBegin);
  bits(9, 12, 300); // part2_3_length
  bits(21, 9, 40); // big_values
  bits(30, 8, globalGain);
  bits(38, 9, 5); // scalefac_compress
  return f;
}

const readBits = (buf: Buffer, byte: number, bit: number, size: number) => {
  let v = 0;
  for (let k = 0; k < size; k++) {
    const pos = (byte + 4) * 8 + bit + k;
    v = (v << 1) | ((buf[pos >> 3]! >> (7 - (pos & 7))) & 1);
  }
  return v;
};

// 24 ms por cuadro: 20 cuadros de silencio (0,48 s) y después voz.
const FRAME_S = 576 / 24000;
const mp3 = Buffer.concat(
  Array.from({ length: 40 }, (_, i) => frame(i === 18 ? 150 : i === 19 ? 60 : 0, 140)),
);

describe('pulido de MP3 (tanda 4 de voces)', () => {
  it('lee los cuadros MPEG-2 capa III mono y rechaza otros formatos', () => {
    expect(parseFrames(mp3)?.frames).toHaveLength(40);
    expect(parseFrames(Buffer.from('ID3\u0004\u0000\u0000\u0000\u0000\u0000\u0000'))).toBeNull();
    expect(parseFrames(Buffer.alloc(200))).toBeNull();
  });

  it('saca el silencio inicial, deja 3 cuadros de margen y, delante, los que hagan falta para el reservorio en silencio', () => {
    const r = polishMp3(mp3, {
      duration: 40 * FRAME_S,
      lead: 20 * FRAME_S + 0.001,
      tail: 0,
      voiced: 20 * FRAME_S,
      mean: -17,
      peak: -3,
    })!;
    // El margen empieza en el cuadro 17, pero el 18 pide 150 bytes de antes y el 17 trae sólo 83:
    // hace falta el 16 delante, en silencio.
    expect(r.cutStart).toBe(16);
    expect(r.quiet).toBe(1);
    expect(r.data.length).toBe(24 * 96);
    expect(readBits(r.data, 0, 30, 8)).toBe(0);
    // Ningún cuadro se vacía: el reservorio sigue entero y los datos de la voz, intactos.
    for (let k = 0; k < 24; k++) expect(readBits(r.data, 96 * k, 9, 12)).toBe(300);
    // Los demás, con el ajuste de volumen (voz a −14 dB → objetivo −20 dB: 4 pasos abajo).
    expect(readBits(r.data, 96, 30, 8)).toBe(136);
    expect(readBits(r.data, 96 * 2, 0, 8)).toBe(150);
  });

  it('nivela el volumen en pasos de 1,5 dB sin pasar el techo', () => {
    const quiet = { duration: 1, voiced: 0.5, mean: -29, peak: -10 };
    // Voz a −26 dB → quiere +6 dB (4 pasos); el pico a −10 deja hasta +7 dB: 4 pasos.
    expect(gainSteps(quiet)).toBe(4);
    // Con el pico a −7 el techo (−3 dB) deja sólo +4 dB: 2 pasos aunque quiera 4.
    expect(gainSteps({ ...quiet, peak: -7 })).toBe(2);
    expect(gainSteps({ ...quiet, peak: -4 })).toBe(Math.floor((PEAK_CEILING_DB + 4) / 1.5));
    expect(gainSteps({ duration: 1, voiced: 0, mean: -90, peak: -90 })).toBe(0);
    const r = polishMp3(mp3, { duration: 40 * FRAME_S, lead: 0, tail: 0, ...quiet })!;
    expect(r.cutStart).toBe(0);
    expect(readBits(r.data, 0, 30, 8)).toBe(144);
    // Muy fuerte: se baja (voz a −13 dB → −20 dB: 5 pasos abajo).
    expect(gainSteps({ duration: 1, voiced: 1, mean: -13, peak: -1 })).toBe(-5);
  });
});
