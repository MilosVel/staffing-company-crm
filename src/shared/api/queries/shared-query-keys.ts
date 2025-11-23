export const shiftsKeys = {
  base: ['shifts'],
  shiftsList: (filters: string) =>
    [...shiftsKeys.base, 'shiftsList', filters] as const,
  shiftDetails: (shiftId: string) =>
    [...shiftsKeys.base, 'shiftDetails', shiftId] as const,
  statuses: ['shiftStatuses'] as const,
};

export const generalPositionKeys = {
  base: ['generalPositions'],
  list: (filters: string) => [...generalPositionKeys.base, filters] as const,
};
