import {
  partyInviteMessage,
  pushLanguage,
} from '../../supabase/functions/notify-party-invite/message';

describe('aviso de invitación a una sala', () => {
  it('nombra al anfitrión con @ en el idioma de la interfaz del invitado', () => {
    expect(partyInviteMessage({ host: 'juan', interfaceLanguage: 'es' }).title).toBe(
      '🎉 @juan te invitó a su sala',
    );
    expect(partyInviteMessage({ host: 'juan', interfaceLanguage: 'en' }).title).toContain(
      'invited you',
    );
    expect(partyInviteMessage({ host: 'juan', interfaceLanguage: 'fr' }).body).toContain('groupe');
  });

  it('sin interfaz elegida: inglés si la sala es de español, si no español', () => {
    expect(pushLanguage({ languageCode: 'es' })).toBe('en');
    expect(pushLanguage({ languageCode: 'it' })).toBe('es');
    expect(pushLanguage({ interfaceLanguage: 'pt-BR', languageCode: 'es' })).toBe('pt-BR');
  });
});
