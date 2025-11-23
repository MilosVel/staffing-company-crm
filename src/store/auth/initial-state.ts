type AuthStoreData = {
  agentId: number | null;
};

type AuthStoreActions = {
  actions: {
    setAgentId: (agentId: number) => void;
    clearAuthStore: VoidFunction;
  };
};

export type AuthStore = AuthStoreActions & AuthStoreData;

export const AUTH_STORE_INITIAL_STATE: AuthStoreData = {
  agentId: null,
};
