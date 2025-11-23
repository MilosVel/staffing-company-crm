export const shiftStatisticsKeys = {
  base: ['shiftStatistic'] as const,
  shiftFullfilment: (filters: string) => ['shiftFullfilment', filters] as const,
};
