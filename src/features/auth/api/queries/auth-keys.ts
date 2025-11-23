export const authKeys = {
  base: ['auth'] as const,
  currentAgent: (userId: number) =>
    [...authKeys.base, 'currentAgent', userId] as const,
};
