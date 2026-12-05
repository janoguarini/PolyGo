import type { PartyLobby } from '@shared/protocol';

import { battleReducer, initialBattleState, type BattleState } from '../state';

const lobby = (over: Partial<PartyLobby> = {}): PartyLobby => ({
  code: 'FST234',
  languageCode: 'it',
  difficulty: 'auto',
  isHost: false,
  hostName: 'ana',
  maxPlayers: 50,
  playing: false,
  members: [
    { username: 'ana', avatarId: 'bolt', isHost: true, isYou: false },
    { username: 'beto', avatarId: 'flame', isHost: false, isYou: true },
  ],
  ...over,
});

describe('salas (party) en el estado de batalla', () => {
  it('al entrar a la sala queda esperando en ella, con el idioma de la sala', () => {
    const connecting = battleReducer(initialBattleState, { type: 'connecting', mode: 'party' });
    const s = battleReducer(connecting, { type: 'party_lobby', lobby: lobby() });
    expect(s.phase).toBe('searching');
    expect(s.mode).toBe('party');
    expect(s.party?.members).toHaveLength(2);
    expect(s.languageCode).toBe('it');
  });

  it('una lista nueva en plena partida no saca de la partida', () => {
    const playing: BattleState = { ...initialBattleState, phase: 'playing', mode: 'party' };
    const s = battleReducer(playing, { type: 'party_lobby', lobby: lobby({ playing: true }) });
    expect(s.phase).toBe('playing');
    expect(s.party?.playing).toBe(true);
  });

  it('del resultado se vuelve a la sala sin perderla', () => {
    const inRoom = battleReducer(initialBattleState, { type: 'party_lobby', lobby: lobby() });
    const finished: BattleState = { ...inRoom, phase: 'finished', battleId: 'b1' };
    const s = battleReducer(finished, { type: 'party_back' });
    expect(s.phase).toBe('searching');
    expect(s.battleId).toBeNull();
    expect(s.result).toBeNull();
    expect(s.party?.code).toBe('FST234');
  });

  it('la sala cerrada se recuerda (para avisar) y ya no hay lista', () => {
    const inRoom = battleReducer(initialBattleState, { type: 'party_lobby', lobby: lobby() });
    const s = battleReducer(inRoom, { type: 'party_closed', reason: 'host_left' });
    expect(s.party).toBeNull();
    expect(s.partyClosed).toBe('host_left');
  });
});
