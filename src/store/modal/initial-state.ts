export type ModalVariant =
  | 'outletPositionsManagement'
  | 'deleteOutletPosition'
  | null;

type OutletPositionData = {
  positionName: string;
  positionId: number | null;

  hourlyRate: number | null;
  hourlyCharge: number | null;
  specialHourlyRate: number | null;
  specialHourlyCharge: number | null;

  futureHourlyRate: number | null;
  futureHourlyCharge: number | null;
  futureSpecialHourlyRate: number | null;
  futureSpecialHourlyCharge: number | null;

  futureHourlyRateValidFrom: string;
  futureSpecialHourlyRateValidFrom: string;
  futureHourlyChargeValidFrom: string;
  futureSpecialHourlyChargeValidFrom: string;

  isCreatingNewPosition: boolean;
};

type ModalStoreData = {
  isModalOpen: boolean;
  modalVariant: ModalVariant;
  outletPositionData: OutletPositionData;
};

type ModalStoreActions = {
  actions: {
    handleToggleModal: (modalVariant: ModalVariant) => void;
    handleSetOutletPositionData: (data: Partial<OutletPositionData>) => void;
    clearModalStore: VoidFunction;
  };
};

export type ModalStore = ModalStoreData & ModalStoreActions;

export const OUTLET_POSITION_DATA_INITIAL_STATE: OutletPositionData = {
  positionName: '',
  positionId: null,
  hourlyRate: null,
  specialHourlyRate: null,
  hourlyCharge: null,
  specialHourlyCharge: null,
  isCreatingNewPosition: true,
  futureHourlyRate: null,
  futureHourlyCharge: null,
  futureSpecialHourlyRate: null,
  futureSpecialHourlyCharge: null,
  futureHourlyRateValidFrom: '',
  futureSpecialHourlyRateValidFrom: '',
  futureHourlyChargeValidFrom: '',
  futureSpecialHourlyChargeValidFrom: '',
};

export const MODAL_STORE_INITIAL_STATE: ModalStoreData = {
  isModalOpen: false,
  modalVariant: null,
  outletPositionData: OUTLET_POSITION_DATA_INITIAL_STATE,
};
