import { onlineManager } from '@tanstack/react-query';

import { isOnlineState, setupOnlineManager } from '../onlineStatus';

describe('isOnlineState', () => {
  it('sólo isConnected === false es sin red (ante la duda, en línea)', () => {
    expect(isOnlineState({ isConnected: false })).toBe(false);
    expect(isOnlineState({ isConnected: true })).toBe(true);
    expect(isOnlineState({})).toBe(true);
    expect(isOnlineState(null)).toBe(true);
    // isInternetReachable no se usa: da falsos negativos.
    expect(isOnlineState({ isConnected: true, isInternetReachable: false } as never)).toBe(true);
  });
});

describe('setupOnlineManager', () => {
  afterEach(() => onlineManager.setOnline(true));

  it('React Query sigue los cambios de red y suelta el listener', async () => {
    let emit: (s: { isConnected?: boolean }) => void = () => {};
    const remove = jest.fn();
    const network = {
      getNetworkStateAsync: jest.fn(async () => ({ isConnected: true })),
      addNetworkStateListener: jest.fn((l: typeof emit) => {
        emit = l;
        return { remove };
      }),
    };
    setupOnlineManager(() => network as never);
    await Promise.resolve();
    expect(onlineManager.isOnline()).toBe(true);
    emit({ isConnected: false });
    expect(onlineManager.isOnline()).toBe(false);
    emit({ isConnected: true });
    expect(onlineManager.isOnline()).toBe(true);
    onlineManager.setEventListener(() => () => {});
    expect(remove).toHaveBeenCalled();
  });

  it('sin el módulo nativo (build vieja) no hace nada', () => {
    expect(() => setupOnlineManager(() => null)).not.toThrow();
  });
});
