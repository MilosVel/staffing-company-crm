export const membersKeys = {
  base: ['members'] as const,
  membersList: (filters: string) =>
    [...membersKeys.base, 'membersList', filters] as const,
  memberDetails: (memberId: string) =>
    [...membersKeys.base, 'memberDetails', memberId] as const,
  memberAvailablePositions: (memberId: string) =>
    [...membersKeys.base, 'memberAvailablePositions', memberId] as const,
  memberOutletPositionsPricesList: (memberId: string) =>
    [...membersKeys.base, 'memberOutletPositionsPricesList', memberId] as const,
  memberOutletPositionsList: (memberOutletPositionsListPayload: string) =>
    [
      ...membersKeys.base,
      'memberOutletPositionsList',
      memberOutletPositionsListPayload,
    ] as const,
  memberOutletsList: (memberId: string) =>
    [...membersKeys.base, 'memberOutletsList', memberId] as const,
  memberSpecialPricesHistory: (filters: string) =>
    [...membersKeys.base, 'memberSpecialPricesHistory', filters] as const,
  statuses: ['memberStatuses'] as const,
  reasonsForBlocking: ['reasonsForBlocking'] as const,
};
