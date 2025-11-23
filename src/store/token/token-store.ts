import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { useShallow } from 'zustand/shallow';

import { ROLE, STORE_KEYS } from '@/shared/constants';
import type { SetTokenData, TokenStore } from '@/store/token/initial-state';
import { TOKEN_STORE_INITIAL_STATE } from '@/store/token/initial-state';
import { decodeToken } from '@/utils/token';

const useTokenStore = create(
  devtools(
    persist<TokenStore>(
      (set) => ({
        ...TOKEN_STORE_INITIAL_STATE,
        actions: {
          setToken: (data) => {
            const tokenData = decodeToken(data.accessToken);

            set({
              accessToken: data.accessToken,
              refreshToken: data.refreshToken,
              role: tokenData.role,
            });
          },
          clearTokenStore: () => {
            set(TOKEN_STORE_INITIAL_STATE);
          },
        },
      }),
      {
        name: STORE_KEYS.TOKEN,
        partialize: ({ actions, ...rest }) => rest as TokenStore,
      },
    ),
  ),
);

export const getAccessToken = () => useTokenStore.getState().accessToken;
export const getRefreshToken = () => useTokenStore.getState().refreshToken;

export const setToken = (data: SetTokenData) =>
  useTokenStore.getState().actions.setToken(data);

export const clearTokenStore = () =>
  useTokenStore.getState().actions.clearTokenStore();

export function useTokenData() {
  return useTokenStore(
    useShallow((state) => ({
      role: state.role,
      isSuperAdmin: state.role === ROLE.SUPER_ADMIN,
    })),
  );
}

export function useTokenActions() {
  return useTokenStore((state) => state.actions);
}
