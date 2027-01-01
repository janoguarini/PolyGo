import { defineStrings } from '..';

/** Pestaña Amigos (src/app/(tabs)/friends.tsx). */
export const friendsScreenStrings = defineStrings({
  es: {
    title: 'Amigos',
    subtitle: 'Compite y aprende con tus amigos.',
    add: 'Agregar',
    requestsA11y: (n: number) => `${n} solicitudes de amistad. Ver`,
    requests: 'Solicitudes',
    dailyMissions: 'MISIONES DIARIAS',
    myFriends: 'Mis amigos',
    seeAllA11y: (showingAll: boolean): string =>
      showingAll ? 'Ver menos amigos' : 'Ver todos tus amigos',
    seeAll: (showingAll: boolean): string => (showingAll ? 'Ver menos' : 'Ver todos'),
    addFriends: 'Agregar amigos',
    recentActivity: 'ACTIVIDAD RECIENTE',
    friendA11y: (username: string, presence: string, elo: string | null) =>
      `${username}, ${presence}${elo ? `, ${elo}` : ''}. Ver perfil`,
  },
  en: {
    title: 'Friends',
    subtitle: 'Compete and learn with your friends.',
    add: 'Add',
    requestsA11y: (n: number) => `${n} friend requests. View`,
    requests: 'Requests',
    dailyMissions: 'DAILY MISSIONS',
    myFriends: 'My friends',
    seeAllA11y: (showingAll: boolean): string =>
      showingAll ? 'Show fewer friends' : 'See all your friends',
    seeAll: (showingAll: boolean): string => (showingAll ? 'Show less' : 'See all'),
    addFriends: 'Add friends',
    recentActivity: 'RECENT ACTIVITY',
    friendA11y: (username: string, presence: string, elo: string | null) =>
      `${username}, ${presence}${elo ? `, ${elo}` : ''}. View profile`,
  },
  'pt-BR': {
    title: 'Amigos',
    subtitle: 'Compita e aprenda com seus amigos.',
    add: 'Adicionar',
    requestsA11y: (n: number) => `${n} solicitações de amizade. Ver`,
    requests: 'Solicitações',
    dailyMissions: 'MISSÕES DIÁRIAS',
    myFriends: 'Meus amigos',
    seeAllA11y: (showingAll: boolean): string =>
      showingAll ? 'Ver menos amigos' : 'Ver todos os seus amigos',
    seeAll: (showingAll: boolean): string => (showingAll ? 'Ver menos' : 'Ver todos'),
    addFriends: 'Adicionar amigos',
    recentActivity: 'ATIVIDADE RECENTE',
    friendA11y: (username: string, presence: string, elo: string | null) =>
      `${username}, ${presence}${elo ? `, ${elo}` : ''}. Ver perfil`,
  },
  it: {
    title: 'Amici',
    subtitle: 'Sfida e impara con i tuoi amici.',
    add: 'Aggiungi',
    requestsA11y: (n: number) => `${n} richieste di amicizia. Vedi`,
    requests: 'Richieste',
    dailyMissions: 'MISSIONI GIORNALIERE',
    myFriends: 'I miei amici',
    seeAllA11y: (showingAll: boolean): string =>
      showingAll ? 'Mostra meno amici' : 'Vedi tutti i tuoi amici',
    seeAll: (showingAll: boolean): string => (showingAll ? 'Mostra meno' : 'Vedi tutti'),
    addFriends: 'Aggiungi amici',
    recentActivity: 'ATTIVITÀ RECENTE',
    friendA11y: (username: string, presence: string, elo: string | null) =>
      `${username}, ${presence}${elo ? `, ${elo}` : ''}. Vedi profilo`,
  },
  fr: {
    title: 'Amis',
    subtitle: 'Affronte tes amis et apprends avec eux.',
    add: 'Ajouter',
    requestsA11y: (n: number) => `${n} demandes d’ami. Voir`,
    requests: 'Demandes',
    dailyMissions: 'MISSIONS DU JOUR',
    myFriends: 'Mes amis',
    seeAllA11y: (showingAll: boolean): string =>
      showingAll ? 'Voir moins d’amis' : 'Voir tous tes amis',
    seeAll: (showingAll: boolean): string => (showingAll ? 'Voir moins' : 'Tout voir'),
    addFriends: 'Ajouter des amis',
    recentActivity: 'ACTIVITÉ RÉCENTE',
    friendA11y: (username: string, presence: string, elo: string | null) =>
      `${username}, ${presence}${elo ? `, ${elo}` : ''}. Voir le profil`,
  },
});
