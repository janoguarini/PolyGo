import { defineStrings } from '..';

type Period = 'month' | 'year';

/** Oferta de retención antes de darse de baja (src/features/plus/components/RetentionOfferSheet.tsx). */
export const plusRetentionStrings = defineStrings({
  es: {
    checking: 'Un momento…',
    title: '¡Espera! No te vayas',
    subtitle: 'Antes de darte de baja, quédate con Plus a mitad de precio.',
    badge: '50 % OFF',
    price: (price: string, period: Period) => (period === 'year' ? `${price}/año` : `${price}/mes`),
    regular: (regular: string) => `en vez de ${regular}`,
    duration: (cycles: number, period: Period) =>
      period === 'year'
        ? cycles === 1
          ? 'Durante tu próximo año'
          : `Durante tus próximos ${cycles} años`
        : cycles === 1
          ? 'Durante tu próximo mes'
          : `Durante tus próximos ${cycles} meses`,
    keep: 'Sigues con el Coach ilimitado, energía infinita y sin anuncios.',
    accept: 'Quiero el 50 % off',
    accepting: 'Activando…',
    decline: 'No, gracias, quiero cancelar',
    note: 'Se aplica desde tu próxima renovación. Esta oferta es única.',
    done: '¡Listo! Tus próximas renovaciones cuestan la mitad.',
    failed: 'No pudimos aplicar el descuento. Si la tienda no lo confirmó, no se te cobró nada.',
    close: 'Cerrar',
  },
  en: {
    checking: 'One moment…',
    title: 'Wait! Don’t go',
    subtitle: 'Before you cancel, keep Plus at half price.',
    badge: '50% OFF',
    price: (price: string, period: Period) => (period === 'year' ? `${price}/year` : `${price}/mo`),
    regular: (regular: string) => `instead of ${regular}`,
    duration: (cycles: number, period: Period) =>
      period === 'year'
        ? cycles === 1
          ? 'For your next year'
          : `For your next ${cycles} years`
        : cycles === 1
          ? 'For your next month'
          : `For your next ${cycles} months`,
    keep: 'Keep unlimited Coach, infinite energy and no ads.',
    accept: 'Give me 50% off',
    accepting: 'Activating…',
    decline: 'No thanks, I want to cancel',
    note: 'Applies from your next renewal. One-time offer.',
    done: 'Done! Your next renewals are half price.',
    failed: 'We couldn’t apply the discount. If the store didn’t confirm it, you weren’t charged.',
    close: 'Close',
  },
  'pt-BR': {
    checking: 'Um momento…',
    title: 'Espera! Não vá embora',
    subtitle: 'Antes de cancelar, fique com o Plus pela metade do preço.',
    badge: '50% OFF',
    price: (price: string, period: Period) => (period === 'year' ? `${price}/ano` : `${price}/mês`),
    regular: (regular: string) => `em vez de ${regular}`,
    duration: (cycles: number, period: Period) =>
      period === 'year'
        ? cycles === 1
          ? 'No seu próximo ano'
          : `Nos seus próximos ${cycles} anos`
        : cycles === 1
          ? 'No seu próximo mês'
          : `Nos seus próximos ${cycles} meses`,
    keep: 'Continue com o Coach ilimitado, energia infinita e sem anúncios.',
    accept: 'Quero 50% off',
    accepting: 'Ativando…',
    decline: 'Não, obrigado, quero cancelar',
    note: 'Vale a partir da próxima renovação. Oferta única.',
    done: 'Pronto! Suas próximas renovações custam a metade.',
    failed: 'Não conseguimos aplicar o desconto. Se a loja não confirmou, você não foi cobrado.',
    close: 'Fechar',
  },
  it: {
    checking: 'Un attimo…',
    title: 'Aspetta! Non andare',
    subtitle: 'Prima di disdire, tieni Plus a metà prezzo.',
    badge: '50% OFF',
    price: (price: string, period: Period) =>
      period === 'year' ? `${price}/anno` : `${price}/mese`,
    regular: (regular: string) => `invece di ${regular}`,
    duration: (cycles: number, period: Period) =>
      period === 'year'
        ? cycles === 1
          ? 'Per il tuo prossimo anno'
          : `Per i tuoi prossimi ${cycles} anni`
        : cycles === 1
          ? 'Per il tuo prossimo mese'
          : `Per i tuoi prossimi ${cycles} mesi`,
    keep: 'Continui con il Coach illimitato, energia infinita e senza pubblicità.',
    accept: 'Voglio il 50% di sconto',
    accepting: 'Attivazione…',
    decline: 'No grazie, voglio disdire',
    note: 'Si applica dal prossimo rinnovo. Offerta unica.',
    done: 'Fatto! I tuoi prossimi rinnovi costano la metà.',
    failed:
      'Non siamo riusciti ad applicare lo sconto. Se lo store non l’ha confermato, non ti è stato addebitato nulla.',
    close: 'Chiudi',
  },
  fr: {
    checking: 'Un instant…',
    title: 'Attends ! Ne pars pas',
    subtitle: 'Avant de résilier, garde Plus à moitié prix.',
    badge: '-50 %',
    price: (price: string, period: Period) => (period === 'year' ? `${price}/an` : `${price}/mois`),
    regular: (regular: string) => `au lieu de ${regular}`,
    duration: (cycles: number, period: Period) =>
      period === 'year'
        ? cycles === 1
          ? 'Pour ta prochaine année'
          : `Pour tes ${cycles} prochaines années`
        : cycles === 1
          ? 'Pour ton prochain mois'
          : `Pour tes ${cycles} prochains mois`,
    keep: 'Tu gardes le Coach illimité, l’énergie infinie et zéro pub.',
    accept: 'Je veux -50 %',
    accepting: 'Activation…',
    decline: 'Non merci, je veux résilier',
    note: 'S’applique dès ton prochain renouvellement. Offre unique.',
    done: 'C’est fait ! Tes prochains renouvellements sont à moitié prix.',
    failed:
      'Impossible d’appliquer la réduction. Si le store ne l’a pas confirmée, tu n’as rien payé.',
    close: 'Fermer',
  },
});
