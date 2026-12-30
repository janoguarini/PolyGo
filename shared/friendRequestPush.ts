/** Aviso de solicitud de amistad: textos y contenido. Lo manda push-worker; tocarlo abre Amigos. */
import { pushLanguage, type PushLanguage } from '../supabase/functions/notify-battle-invite/message';

import type { PushMessage } from './pushSend';

type Variant = 'a' | 'b';

const TEXTS: Record<PushLanguage, Record<Variant, { title: string; body: string }>> = {
  es: {
    a: { title: '👋 {nombre} te agregó en PolyGo', body: 'Acepta y resuélvanlo en un duelo de 60 segundos.' },
    b: { title: '🤝 Solicitud de {nombre}', body: '¿La aceptas o te da miedo perder?' },
  },
  en: {
    a: { title: '👋 {nombre} added you on PolyGo', body: 'Accept and settle it in a 60-second duel.' },
    b: { title: '🤝 Friend request from {nombre}', body: 'Accepting, or scared of losing?' },
  },
  'pt-BR': {
    a: { title: '👋 {nombre} te adicionou no PolyGo', body: 'Aceite e resolvam em um duelo de 60 segundos.' },
    b: { title: '🤝 Pedido de amizade de {nombre}', body: 'Vai aceitar ou está com medo de perder?' },
  },
  it: {
    a: { title: '👋 {nombre} ti ha aggiunto su PolyGo', body: 'Accetta e risolvetela in un duello da 60 secondi.' },
    b: { title: '🤝 Richiesta di {nombre}', body: 'Accetti o hai paura di perdere?' },
  },
  fr: {
    a: { title: '👋 {nombre} t’a ajouté sur PolyGo', body: 'Accepte et réglez ça en un duel de 60 secondes.' },
    b: { title: '🤝 Demande de {nombre}', body: 'Tu acceptes ou tu as peur de perdre ?' },
  },
};

export interface FriendRequestClaim {
  requester: string;
  addressee: string;
  name: string;
  interface_language?: string | null;
  language_code?: string | null;
  tokens: string[];
  /** Segundos que puede esperar a un teléfono apagado. */
  ttl: number;
}

export function friendRequestPushes(claim: FriendRequestClaim, variant: Variant): PushMessage[] {
  const text =
    TEXTS[
      pushLanguage({
        interfaceLanguage: claim.interface_language,
        languageCode: claim.language_code,
      })
    ][variant];
  return claim.tokens.map((to) => ({
    to,
    title: text.title.replace('{nombre}', () => claim.name),
    body: text.body,
    // kind 'smart' y route: así las apps 1.0.x, que no conocen este tipo, también abren Amigos.
    data: {
      type: 'friend_request',
      kind: 'smart',
      route: '/friends',
      variant: `friend_request_${variant}`,
    },
    sound: 'default',
    priority: 'high',
    channelId: 'friend-challenges',
    ttl: claim.ttl,
  }));
}
