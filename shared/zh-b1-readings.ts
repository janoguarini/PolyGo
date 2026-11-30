/**
 * Pinyin de lo que el chino B1 (docs/ZH_B1.md) usa sin ser vocabulario practicado: nombres de
 * personajes y lugares y vocabulario de apoyo (`support` de cada unidad, content/zh/b1/*.ts). Se suma a
 * EXTRA_READINGS (shared/readings.ts) para que la app muestre el pinyin encima.
 *
 * Reglas (content/zh-checks.ts y content/__tests__/zhB1.test.ts):
 * - Cada entrada es usada por alguna unidad (como apoyo o nombre) y no repite una de
 *   shared/zh-course-readings.ts.
 * - Ni estas lecturas ni las palabras del B1 cambian el pinyin que la app muestra en el A1 y el A2
 *   (zhB1SegmentationChanges).
 * - El pinyin tiene una sílaba por carácter y es coherente con el resto del curso.
 */
export const ZH_B1_READINGS: Readonly<Record<string, string>> = {
  // B1 U1.
  刘洋: 'Liú Yáng',
  林小雨: 'Lín Xiǎoyǔ',
  小雨: 'Xiǎoyǔ',
  马克: 'Mǎkè',
  赵静: 'Zhào Jìng',
  西安: "Xī'ān",
  成都: 'Chéngdū',
  云南: 'Yúnnán',
  日本: 'Rìběn',
  兵马俑: 'Bīngmǎyǒng',
  火锅: 'huǒguō',
  有名: 'yǒumíng',
  一定: 'yídìng',
  历史: 'lìshǐ',
  // B1 U2.
  杭州: 'Hángzhōu',
  跳: 'tiào',
  弹: 'tán',
  您: 'nín',
  每: 'měi',
  // B1 U3.
  事: 'shì',
  带: 'dài',
  发现: 'fāxiàn',
  天: 'tiān',
  下面: 'xiàmiàn',
  // B1 U4.
  深圳: 'Shēnzhèn',
  搬: 'bān',
  // B1 U5.
  广州: 'Guǎngzhōu',
  放: 'fàng',
  上午: 'shàngwǔ',
  // B1 U6.
  桂林: 'Guìlín',
  来得及: 'láidejí',
  // B1 U7.
  睡: 'shuì',
  的话: 'de huà',
  // B1 U8.
  见: 'jiàn',
  进去: 'jìnqu',
  过来: 'guòlai',
  过去: 'guòqu',
  // B1 U9.
  扔: 'rēng',
  种: 'zhòng',
  减少: 'jiǎnshǎo',
  共享: 'gòngxiǎng',
  骑: 'qí',
  // B1 U10.
  撞: 'zhuàng',
  // B1 U11.
  住: 'zhù',
  来说: 'láishuō',
  // B1 U12.
  洗衣机: 'xǐyījī',
  收到: 'shōudào',
};
