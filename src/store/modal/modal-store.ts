import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { useShallow } from 'zustand/shallow';

import { STORE_KEYS } from '@/shared/constants';
import type { ModalStore } from '@/store/modal/initial-state';
import { MODAL_STORE_INITIAL_STATE } from '@/store/modal/initial-state';

const useModalStore = create(
  devtools<ModalStore>(
    (set) => ({
      ...MODAL_STORE_INITIAL_STATE,
      actions: {
        handleToggleModal: (modalVariant) => {
          set((state) => ({
            isModalOpen: !state.isModalOpen,
            modalVariant,
          }));
        },
        handleSetOutletPositionData: (data) => {
          set((state) => ({
            outletPositionData: {
              ...state.outletPositionData,
              ...data,
              isCreatingNewPosition: data.isCreatingNewPosition ?? false,
            },
          }));
        },
        clearModalStore: () => {
          set(MODAL_STORE_INITIAL_STATE);
        },
      },
    }),
    {
      name: STORE_KEYS.MODAL,
    },
  ),
);

export function useModalData() {
  return useModalStore(
    useShallow(({ actions, ...rest }) => ({
      ...rest,
    })),
  );
}

export const clearModalStore = () =>
  useModalStore.getState().actions.clearModalStore();

export function useModalActions() {
  return useModalStore((state) => state.actions);
}
