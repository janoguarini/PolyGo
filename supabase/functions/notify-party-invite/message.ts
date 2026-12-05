// Texto del aviso «te invitó a su sala» (sin dependencias: lo usa la Edge Function y lo prueba Jest).

export type PushLanguage = 'es' | 'en' | 'pt-BR' | 'it' | 'fr';

export interface PartyInviteContext {
  host: string;
  /** profiles.interface_language del invitado; null = no lo eligió. */
  interfaceLanguage?: string | null;
  /** Idioma de la sala: sólo para elegir el idioma del aviso si no hay interfaz elegida. */
  languageCode?: string | null;
}

/** Igual que notify-battle-invite: la interfaz del invitado; si no, inglés para el curso de español. */
export function pushLanguage(ctx: Pick<PartyInviteContext, 'interfaceLanguage' | 'languageCode'>) {
  const ui = ctx.interfaceLanguage;
  if (ui === 'es' || ui === 'en' || ui === 'pt-BR' || ui === 'it' || ui === 'fr') return ui;
  return ctx.languageCode === 'es' ? 'en' : 'es';
}

const TEXTS: Record<PushLanguage, (host: string) => [string, string]> = {
  es: (h) => [
    `🎉 ${h} te invitó a su sala`,
    'Están por jugar una partida en grupo. ¡Toca y entra!',
  ],
  en: (h) => [`🎉 ${h} invited you to their room`, 'A group match is about to start. Tap to join!'],
  'pt-BR': (h) => [
    `🎉 ${h} te convidou para a sala`,
    'Uma partida em grupo está para começar. Toque e entre!',
  ],
  it: (h) => [
    `🎉 ${h} ti ha invitato nella sua stanza`,
    'Sta per iniziare una partita di gruppo. Tocca ed entra!',
  ],
  fr: (h) => [
    `🎉 ${h} t’a invité dans son salon`,
    'Une partie en groupe va commencer. Touche pour entrer !',
  ],
};

export function partyInviteMessage(ctx: PartyInviteContext): { title: string; body: string } {
  const [title, body] = TEXTS[pushLanguage(ctx)](`@${ctx.host}`);
  return { title, body };
}
