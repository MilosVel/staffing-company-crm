import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { useShallow } from 'zustand/shallow';

import { STORE_KEYS } from '@/shared/constants';
import type { AuthStore } from '@/store/auth/initial-state';
import { AUTH_STORE_INITIAL_STATE } from '@/store/auth/initial-state';

const useAuthStore = create(
  devtools(
    persist<AuthStore>(
      (set) => ({
        ...AUTH_STORE_INITIAL_STATE,
        actions: {
          setAgentId: (agentId) => {
            set(() => ({
              agentId,
            }));
          },
          clearAuthStore: () => {
            set(() => AUTH_STORE_INITIAL_STATE);
          },
        },
      }),
      {
        name: STORE_KEYS.AUTH,
        partialize: ({ actions, ...rest }) => rest as AuthStore,
      },
    ),
  ),
);

export const clearAuthStore = () =>
  useAuthStore.getState().actions.clearAuthStore();

export function useAuthData() {
  return useAuthStore(
    useShallow((state) => ({
      agentId: state.agentId,
    })),
  );
}

export function useAuthActions() {
  return useAuthStore((state) => state.actions);
}
