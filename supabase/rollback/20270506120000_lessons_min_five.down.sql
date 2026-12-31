-- =====================================================================
-- DESHACER 20270506120000_lessons_min_five: cada lección rearmada vuelve a las partes que tenía.
-- 720 lecciones, con los ejercicios de cada parte tal como estaban en producción el 2026-12-31.
-- El progreso no se toca: el de las partes nunca se borró.
-- =====================================================================

do $lessons_min_five_down$
declare
  v_n int;
begin
  create temp table _m5r_bases on commit drop as
  select b.id, s.sizes::int[] as sizes, l.unit_id
  from (values
    ('{3,3,3}', '
      b2-u01-l01 b2-u01-l02 b2-u02-l01 b2-u02-l05 b2-u03-l01 b2-u03-l05 b2-u04-l01 b2-u04-l03 b2-u04-l05
      b2-u05-l01 b2-u05-l03 b2-u06-l01 b2-u07-l01 b2-u07-l02 b2-u09-l01 b2-u10-l03 b2-u10-l05 b2-u11-l01
      b2-u11-l02 b2-u11-l05 b2-u12-l03 b2-u12-l04 efr-b2-u01-l01 efr-b2-u01-l02 efr-b2-u02-l01 efr-b2-u02-l05
      efr-b2-u03-l01 efr-b2-u03-l05 efr-b2-u04-l01 efr-b2-u04-l03 efr-b2-u04-l05 efr-b2-u05-l01 efr-b2-u05-l03
      efr-b2-u06-l01 efr-b2-u07-l01 efr-b2-u07-l02 efr-b2-u09-l01 efr-b2-u10-l03 efr-b2-u10-l05 efr-b2-u11-l01
      efr-b2-u11-l02 efr-b2-u11-l05 efr-b2-u12-l03 efr-b2-u12-l04 eit-b2-u01-l01 eit-b2-u01-l02 eit-b2-u02-l01
      eit-b2-u02-l05 eit-b2-u03-l01 eit-b2-u03-l05 eit-b2-u04-l01 eit-b2-u04-l03 eit-b2-u04-l05 eit-b2-u05-l01
      eit-b2-u05-l03 eit-b2-u06-l01 eit-b2-u07-l01 eit-b2-u07-l02 eit-b2-u09-l01 eit-b2-u10-l03 eit-b2-u10-l05
      eit-b2-u11-l01 eit-b2-u11-l02 eit-b2-u11-l05 eit-b2-u12-l03 eit-b2-u12-l04 ept-b2-u01-l01 ept-b2-u01-l02
      ept-b2-u02-l01 ept-b2-u02-l05 ept-b2-u03-l01 ept-b2-u03-l05 ept-b2-u04-l01 ept-b2-u04-l03 ept-b2-u04-l05
      ept-b2-u05-l01 ept-b2-u05-l03 ept-b2-u06-l01 ept-b2-u07-l01 ept-b2-u07-l02 ept-b2-u09-l01 ept-b2-u10-l03
      ept-b2-u10-l05 ept-b2-u11-l01 ept-b2-u11-l02 ept-b2-u11-l05 ept-b2-u12-l03 ept-b2-u12-l04'),
    ('{3,3,4}', '
      b2-u01-l03 b2-u01-l05 b2-u02-l03 b2-u02-l04 b2-u03-l02 b2-u03-l03 b2-u03-l04 b2-u04-l02 b2-u04-l04
      b2-u05-l02 b2-u05-l04 b2-u05-l05 b2-u06-l02 b2-u06-l03 b2-u06-l05 b2-u07-l03 b2-u07-l05 b2-u08-l01
      b2-u08-l02 b2-u08-l04 b2-u08-l05 b2-u09-l02 b2-u09-l03 b2-u09-l04 b2-u09-l05 b2-u10-l01 b2-u10-l02
      b2-u11-l03 b2-u12-l02 b2-u12-l05 efr-b2-u01-l03 efr-b2-u01-l05 efr-b2-u02-l03 efr-b2-u02-l04
      efr-b2-u03-l02 efr-b2-u03-l03 efr-b2-u03-l04 efr-b2-u04-l02 efr-b2-u04-l04 efr-b2-u05-l02 efr-b2-u05-l04
      efr-b2-u05-l05 efr-b2-u06-l02 efr-b2-u06-l03 efr-b2-u06-l05 efr-b2-u07-l03 efr-b2-u07-l05 efr-b2-u08-l01
      efr-b2-u08-l02 efr-b2-u08-l04 efr-b2-u08-l05 efr-b2-u09-l02 efr-b2-u09-l03 efr-b2-u09-l04 efr-b2-u09-l05
      efr-b2-u10-l01 efr-b2-u10-l02 efr-b2-u11-l03 efr-b2-u12-l02 efr-b2-u12-l05 eit-b2-u01-l03 eit-b2-u01-l05
      eit-b2-u02-l03 eit-b2-u02-l04 eit-b2-u03-l02 eit-b2-u03-l03 eit-b2-u03-l04 eit-b2-u04-l02 eit-b2-u04-l04
      eit-b2-u05-l02 eit-b2-u05-l04 eit-b2-u05-l05 eit-b2-u06-l02 eit-b2-u06-l03 eit-b2-u06-l05 eit-b2-u07-l03
      eit-b2-u07-l05 eit-b2-u08-l01 eit-b2-u08-l02 eit-b2-u08-l04 eit-b2-u08-l05 eit-b2-u09-l02 eit-b2-u09-l03
      eit-b2-u09-l04 eit-b2-u09-l05 eit-b2-u10-l01 eit-b2-u10-l02 eit-b2-u11-l03 eit-b2-u12-l02 eit-b2-u12-l05
      ept-b2-u01-l03 ept-b2-u01-l05 ept-b2-u02-l03 ept-b2-u02-l04 ept-b2-u03-l02 ept-b2-u03-l03 ept-b2-u03-l04
      ept-b2-u04-l02 ept-b2-u04-l04 ept-b2-u05-l02 ept-b2-u05-l04 ept-b2-u05-l05 ept-b2-u06-l02 ept-b2-u06-l03
      ept-b2-u06-l05 ept-b2-u07-l03 ept-b2-u07-l05 ept-b2-u08-l01 ept-b2-u08-l02 ept-b2-u08-l04 ept-b2-u08-l05
      ept-b2-u09-l02 ept-b2-u09-l03 ept-b2-u09-l04 ept-b2-u09-l05 ept-b2-u10-l01 ept-b2-u10-l02 ept-b2-u11-l03
      ept-b2-u12-l02 ept-b2-u12-l05'),
    ('{4,3,3}', '
      b2-u01-l04 b2-u06-l04 b2-u07-l04 b2-u08-l03 b2-u10-l04 b2-u11-l04 b2-u12-l01 efr-b2-u01-l04
      efr-b2-u06-l04 efr-b2-u07-l04 efr-b2-u08-l03 efr-b2-u10-l04 efr-b2-u11-l04 efr-b2-u12-l01 eit-b2-u01-l04
      eit-b2-u06-l04 eit-b2-u07-l04 eit-b2-u08-l03 eit-b2-u10-l04 eit-b2-u11-l04 eit-b2-u12-l01 ept-b2-u01-l04
      ept-b2-u06-l04 ept-b2-u07-l04 ept-b2-u08-l03 ept-b2-u10-l04 ept-b2-u11-l04 ept-b2-u12-l01'),
    ('{4,4}', '
      b1-u01-l01 b1-u02-l01 b1-u03-l01 b1-u04-l03 b1-u05-l01 b1-u06-l01 b1-u09-l01 b1-u10-l03 b2-u02-l02
      efr-b1-u01-l01 efr-b1-u02-l01 efr-b1-u03-l01 efr-b1-u04-l03 efr-b1-u05-l01 efr-b1-u06-l01 efr-b1-u09-l01
      efr-b1-u10-l03 efr-b2-u02-l02 eit-b1-u01-l01 eit-b1-u02-l01 eit-b1-u03-l01 eit-b1-u04-l03 eit-b1-u05-l01
      eit-b1-u06-l01 eit-b1-u09-l01 eit-b1-u10-l03 eit-b2-u02-l02 ept-b1-u01-l01 ept-b1-u02-l01 ept-b1-u03-l01
      ept-b1-u04-l03 ept-b1-u05-l01 ept-b1-u06-l01 ept-b1-u09-l01 ept-b1-u10-l03 ept-b2-u02-l02'),
    ('{4,5}', '
      b1-u01-l02 b1-u01-l04 b1-u01-l05 b1-u02-l03 b1-u02-l04 b1-u02-l05 b1-u03-l03 b1-u03-l05 b1-u05-l04
      b1-u05-l05 b1-u06-l05 b1-u07-l01 b1-u07-l02 b1-u07-l04 b1-u07-l05 b1-u08-l05 b1-u09-l02 b1-u09-l05
      b1-u10-l05 b1-u11-l02 b1-u11-l03 b1-u12-l02 b1-u12-l04 dee-b1-u02-l05 def-b1-u02-l05 dei-b1-u02-l05
      dep-b1-u02-l05 efr-b1-u01-l02 efr-b1-u01-l04 efr-b1-u01-l05 efr-b1-u02-l03 efr-b1-u02-l04 efr-b1-u02-l05
      efr-b1-u03-l03 efr-b1-u03-l05 efr-b1-u05-l04 efr-b1-u05-l05 efr-b1-u06-l05 efr-b1-u07-l01 efr-b1-u07-l02
      efr-b1-u07-l04 efr-b1-u07-l05 efr-b1-u08-l05 efr-b1-u09-l02 efr-b1-u09-l05 efr-b1-u10-l05 efr-b1-u11-l02
      efr-b1-u11-l03 efr-b1-u12-l02 efr-b1-u12-l04 eit-b1-u01-l02 eit-b1-u01-l04 eit-b1-u01-l05 eit-b1-u02-l03
      eit-b1-u02-l04 eit-b1-u02-l05 eit-b1-u03-l03 eit-b1-u03-l05 eit-b1-u05-l04 eit-b1-u05-l05 eit-b1-u06-l05
      eit-b1-u07-l01 eit-b1-u07-l02 eit-b1-u07-l04 eit-b1-u07-l05 eit-b1-u08-l05 eit-b1-u09-l02 eit-b1-u09-l05
      eit-b1-u10-l05 eit-b1-u11-l02 eit-b1-u11-l03 eit-b1-u12-l02 eit-b1-u12-l04 ept-b1-u01-l02 ept-b1-u01-l04
      ept-b1-u01-l05 ept-b1-u02-l03 ept-b1-u02-l04 ept-b1-u02-l05 ept-b1-u03-l03 ept-b1-u03-l05 ept-b1-u05-l04
      ept-b1-u05-l05 ept-b1-u06-l05 ept-b1-u07-l01 ept-b1-u07-l02 ept-b1-u07-l04 ept-b1-u07-l05 ept-b1-u08-l05
      ept-b1-u09-l02 ept-b1-u09-l05 ept-b1-u10-l05 ept-b1-u11-l02 ept-b1-u11-l03 ept-b1-u12-l02 ept-b1-u12-l04
      it-b1-u08-l05 ite-b1-u08-l05 itf-b1-u08-l05 itp-b1-u08-l05 jae-b1-u07-l05 jae-b1-u09-l05 jaf-b1-u07-l05
      jaf-b1-u09-l05 jai-b1-u07-l05 jai-b1-u09-l05 jpt-b1-u07-l05 jpt-b1-u09-l05'),
    ('{4,6}', '
      es-b1-u05-l04 es-b1-u08-l03 esf-b1-u05-l04 esf-b1-u08-l03 esi-b1-u05-l04 esi-b1-u08-l03 esp-b1-u05-l04
      esp-b1-u08-l03 fr-b1-u05-l04 fr-b1-u08-l02 fre-b1-u05-l04 fre-b1-u08-l02 fri-b1-u05-l04 fri-b1-u08-l02
      frp-b1-u05-l04 frp-b1-u08-l02 pt-b1-u02-l02 pt-b1-u05-l04 pt-b1-u10-l01 pte-b1-u02-l02 pte-b1-u05-l04
      pte-b1-u10-l01 ptf-b1-u02-l02 ptf-b1-u05-l04 ptf-b1-u10-l01 pti-b1-u02-l02 pti-b1-u05-l04 pti-b1-u10-l01'),
    ('{5,4}', '
      b1-u01-l03 b1-u02-l02 b1-u03-l02 b1-u03-l04 b1-u04-l01 b1-u04-l02 b1-u04-l05 b1-u05-l02 b1-u05-l03
      b1-u06-l02 b1-u06-l03 b1-u06-l04 b1-u07-l03 b1-u08-l01 b1-u08-l02 b1-u08-l03 b1-u08-l04 b1-u09-l04
      b1-u10-l01 b1-u10-l02 b1-u10-l04 b1-u11-l01 b1-u11-l05 b1-u12-l01 b1-u12-l03 b1-u12-l05 efr-b1-u01-l03
      efr-b1-u02-l02 efr-b1-u03-l02 efr-b1-u03-l04 efr-b1-u04-l01 efr-b1-u04-l02 efr-b1-u04-l05 efr-b1-u05-l02
      efr-b1-u05-l03 efr-b1-u06-l02 efr-b1-u06-l03 efr-b1-u06-l04 efr-b1-u07-l03 efr-b1-u08-l01 efr-b1-u08-l02
      efr-b1-u08-l03 efr-b1-u08-l04 efr-b1-u09-l04 efr-b1-u10-l01 efr-b1-u10-l02 efr-b1-u10-l04 efr-b1-u11-l01
      efr-b1-u11-l05 efr-b1-u12-l01 efr-b1-u12-l03 efr-b1-u12-l05 eit-b1-u01-l03 eit-b1-u02-l02 eit-b1-u03-l02
      eit-b1-u03-l04 eit-b1-u04-l01 eit-b1-u04-l02 eit-b1-u04-l05 eit-b1-u05-l02 eit-b1-u05-l03 eit-b1-u06-l02
      eit-b1-u06-l03 eit-b1-u06-l04 eit-b1-u07-l03 eit-b1-u08-l01 eit-b1-u08-l02 eit-b1-u08-l03 eit-b1-u08-l04
      eit-b1-u09-l04 eit-b1-u10-l01 eit-b1-u10-l02 eit-b1-u10-l04 eit-b1-u11-l01 eit-b1-u11-l05 eit-b1-u12-l01
      eit-b1-u12-l03 eit-b1-u12-l05 ept-b1-u01-l03 ept-b1-u02-l02 ept-b1-u03-l02 ept-b1-u03-l04 ept-b1-u04-l01
      ept-b1-u04-l02 ept-b1-u04-l05 ept-b1-u05-l02 ept-b1-u05-l03 ept-b1-u06-l02 ept-b1-u06-l03 ept-b1-u06-l04
      ept-b1-u07-l03 ept-b1-u08-l01 ept-b1-u08-l02 ept-b1-u08-l03 ept-b1-u08-l04 ept-b1-u09-l04 ept-b1-u10-l01
      ept-b1-u10-l02 ept-b1-u10-l04 ept-b1-u11-l01 ept-b1-u11-l05 ept-b1-u12-l01 ept-b1-u12-l03 ept-b1-u12-l05
      it-b1-u02-l03 it-b1-u07-l05 ite-b1-u02-l03 ite-b1-u07-l05 itf-b1-u02-l03 itf-b1-u07-l05 itp-b1-u02-l03
      itp-b1-u07-l05 jae-b1-u09-l01 jaf-b1-u09-l01 jai-b1-u09-l01 jpt-b1-u09-l01 zh-b1-u01-l01 zh-b1-u02-l01
      zh-b1-u02-l02 zh-b1-u02-l03 zh-b1-u03-l01 zh-b1-u04-l01 zh-b1-u05-l01 zh-b1-u06-l01 zh-b1-u07-l01
      zh-b1-u09-l01 zh-b1-u10-l01 zh-b1-u11-l01 zhe-b1-u01-l01 zhe-b1-u02-l01 zhe-b1-u02-l02 zhe-b1-u02-l03
      zhe-b1-u03-l01 zhe-b1-u04-l01 zhe-b1-u05-l01 zhe-b1-u06-l01 zhe-b1-u07-l01 zhe-b1-u09-l01 zhe-b1-u10-l01
      zhe-b1-u11-l01 zhf-b1-u01-l01 zhf-b1-u02-l01 zhf-b1-u02-l02 zhf-b1-u02-l03 zhf-b1-u03-l01 zhf-b1-u04-l01
      zhf-b1-u05-l01 zhf-b1-u06-l01 zhf-b1-u07-l01 zhf-b1-u09-l01 zhf-b1-u10-l01 zhf-b1-u11-l01 zhi-b1-u01-l01
      zhi-b1-u02-l01 zhi-b1-u02-l02 zhi-b1-u02-l03 zhi-b1-u03-l01 zhi-b1-u04-l01 zhi-b1-u05-l01 zhi-b1-u06-l01
      zhi-b1-u07-l01 zhi-b1-u09-l01 zhi-b1-u10-l01 zhi-b1-u11-l01 zhp-b1-u01-l01 zhp-b1-u02-l01 zhp-b1-u02-l02
      zhp-b1-u02-l03 zhp-b1-u03-l01 zhp-b1-u04-l01 zhp-b1-u05-l01 zhp-b1-u06-l01 zhp-b1-u07-l01 zhp-b1-u09-l01
      zhp-b1-u10-l01 zhp-b1-u11-l01'),
    ('{6,4}', '
      b1-u09-l03 dee-b1-u01-l05 dee-b1-u02-l04 dee-b1-u03-l05 def-b1-u01-l05 def-b1-u02-l04 def-b1-u03-l05
      dei-b1-u01-l05 dei-b1-u02-l04 dei-b1-u03-l05 dep-b1-u01-l05 dep-b1-u02-l04 dep-b1-u03-l05 efr-b1-u09-l03
      eit-b1-u09-l03 ept-b1-u09-l03 es-b1-u05-l03 es-b1-u06-l02 es-b1-u06-l03 es-b1-u06-l04 es-b1-u07-l02
      es-b1-u07-l03 es-b1-u07-l04 es-b1-u08-l04 esf-b1-u05-l03 esf-b1-u06-l02 esf-b1-u06-l03 esf-b1-u06-l04
      esf-b1-u07-l02 esf-b1-u07-l03 esf-b1-u07-l04 esf-b1-u08-l04 esi-b1-u05-l03 esi-b1-u06-l02 esi-b1-u06-l03
      esi-b1-u06-l04 esi-b1-u07-l02 esi-b1-u07-l03 esi-b1-u07-l04 esi-b1-u08-l04 esp-b1-u05-l03 esp-b1-u06-l02
      esp-b1-u06-l03 esp-b1-u06-l04 esp-b1-u07-l02 esp-b1-u07-l03 esp-b1-u07-l04 esp-b1-u08-l04 fr-b1-u05-l03
      fr-b1-u06-l05 fr-b1-u07-l02 fr-b1-u07-l03 fr-b1-u07-l04 fr-b1-u08-l04 fr-b1-u08-l05 fre-b1-u05-l03
      fre-b1-u06-l05 fre-b1-u07-l02 fre-b1-u07-l03 fre-b1-u07-l04 fre-b1-u08-l04 fre-b1-u08-l05 fri-b1-u05-l03
      fri-b1-u06-l05 fri-b1-u07-l02 fri-b1-u07-l03 fri-b1-u07-l04 fri-b1-u08-l04 fri-b1-u08-l05 frp-b1-u05-l03
      frp-b1-u06-l05 frp-b1-u07-l02 frp-b1-u07-l03 frp-b1-u07-l04 frp-b1-u08-l04 frp-b1-u08-l05 jae-b1-u03-l05
      jaf-b1-u03-l05 jai-b1-u03-l05 jpt-b1-u03-l05 pt-b1-u01-l02 pt-b1-u01-l03 pt-b1-u01-l04 pt-b1-u02-l03
      pt-b1-u02-l04 pt-b1-u05-l03 pt-b1-u07-l02 pt-b1-u07-l05 pt-b1-u08-l03 pte-b1-u01-l02 pte-b1-u01-l03
      pte-b1-u01-l04 pte-b1-u02-l03 pte-b1-u02-l04 pte-b1-u05-l03 pte-b1-u07-l02 pte-b1-u07-l05 pte-b1-u08-l03
      ptf-b1-u01-l02 ptf-b1-u01-l03 ptf-b1-u01-l04 ptf-b1-u02-l03 ptf-b1-u02-l04 ptf-b1-u05-l03 ptf-b1-u07-l02
      ptf-b1-u07-l05 ptf-b1-u08-l03 pti-b1-u01-l02 pti-b1-u01-l03 pti-b1-u01-l04 pti-b1-u02-l03 pti-b1-u02-l04
      pti-b1-u05-l03 pti-b1-u07-l02 pti-b1-u07-l05 pti-b1-u08-l03 zh-b1-u05-l05 zh-b1-u08-l05 zh-b1-u09-l05
      zh-b1-u12-l05 zhe-b1-u05-l05 zhe-b1-u08-l05 zhe-b1-u09-l05 zhe-b1-u12-l05 zhf-b1-u05-l05 zhf-b1-u08-l05
      zhf-b1-u09-l05 zhf-b1-u12-l05 zhi-b1-u05-l05 zhi-b1-u08-l05 zhi-b1-u09-l05 zhi-b1-u12-l05 zhp-b1-u05-l05
      zhp-b1-u08-l05 zhp-b1-u09-l05 zhp-b1-u12-l05')
  ) as s (sizes, ids),
  lateral regexp_split_to_table(btrim(s.ids, E' \n\r'), '\s+') as b (id)
  join public.lessons l on l.id = b.id;

  create temp table _m5r_parts on commit drop as
  select b.id as base, b.unit_id, k, cardinality(b.sizes) as total, b.sizes[k] as n,
         b.id || case when k > 1 then '-p' || k else '' end as id,
         coalesce((select sum(x)::int from unnest(b.sizes[1:k - 1]) x), 0) as skip
  from _m5r_bases b, generate_series(1, cardinality(b.sizes)) k;
  alter table _m5r_parts add primary key (id);
  analyze _m5r_parts;

  create temp table _m5r_ex on commit drop as
  select e.id, b.id as base, (row_number() over (partition by b.id order by e.position, e.id))::int as i
  from _m5r_bases b join public.exercises e on e.lesson_id in (b.id, b.id || '-p2');
  analyze _m5r_ex;

  update public.exercises e set lesson_id = p.id
  from _m5r_ex x join _m5r_parts p on p.base = x.base and x.i > p.skip and x.i <= p.skip + p.n
  where e.id = x.id and e.lesson_id <> p.id;

  update public.lessons l
  set is_published = b.is_published,
      title_es = regexp_replace(l.title_es, ' · [0-9]+/[0-9]+$', '') || ' · ' || p.k || '/' || p.total
  from _m5r_parts p join public.lessons b on b.id = p.base where l.id = p.id;

  -- Cada parte, detrás de su lección.
  create temp table _m5r_pos on commit drop as
  select l.id, row_number() over (partition by l.unit_id
                 order by coalesce(b.position, l.position), coalesce(p.k, 1)) as position
  from public.lessons l
  left join _m5r_parts p on p.id = l.id left join public.lessons b on b.id = p.base
  where l.unit_id in (select unit_id from _m5r_bases);
  alter table _m5r_pos add primary key (id);
  analyze _m5r_pos;
  update public.lessons l set position = l.position + 10000 from _m5r_pos p where p.id = l.id;
  update public.lessons l set position = p.position from _m5r_pos p where p.id = l.id;

  select count(*) into v_n from _m5r_parts p
  where p.n <> (select count(*) from public.exercises e where e.lesson_id = p.id);
  if v_n > 0 then
    raise exception 'lessons_min_five_down: % partes con otra cantidad de ejercicios', v_n;
  end if;
end
$lessons_min_five_down$;
