/** Desde dónde se abre Invitar amigos (para la medición). */
export const INVITE_SOURCES = [
  'friends',
  'friends_empty',
  'challenge',
  'shop',
  'party',
  'after_win',
] as const;
export type InviteSource = (typeof INVITE_SOURCES)[number];

/** `item`: un artículo de invitaciones; la pantalla abre con su premio elegido. */
export const inviteHref = (from: InviteSource, item?: string) => ({
  pathname: '/invite-friends' as const,
  params: { from, ...(item ? { item } : null) },
});

export const inviteSource = (from: string | undefined): InviteSource =>
  INVITE_SOURCES.find((s) => s === from) ?? 'friends';
