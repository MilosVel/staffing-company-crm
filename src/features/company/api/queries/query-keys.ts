export const companyKeys = {
  base: ['company'] as const,
  outletList: (filters: string) =>
    [...companyKeys.base, 'outletList', filters] as const,
  outletStatus: ['outletStatus'] as const,
  businessTypes: ['businessTypes'] as const,
};

export const managerKeys = {
  base: ['manager'] as const,
  contactTypes: ['managerContactTypes'] as const,
  roles: ['managerRoles'] as const,
  statuses: ['managerStatuses'] as const,
  managersList: (managerName: string) =>
    [...managerKeys.base, 'managersList', managerName] as const,
  managerOutlets: (managerId: number) => ['managerOutlets', managerId] as const,
};

export const outletKeys = {
  base: ['outlet'] as const,
  outletSpecialDates: (outletId: string) =>
    [...outletKeys.base, 'outletSpecialDates', outletId] as const,
  outletDetails: (outletId: string) =>
    [...outletKeys.base, 'outletDetails', outletId] as const,
  outletManagers: (outletId: string) =>
    [...outletKeys.base, 'outletManagers', outletId] as const,
  outletAvailableManagers: (outletId: number) =>
    [...outletKeys.base, 'outletAvailableManagers', outletId] as const,
  outletPositions: (outletId: string, filters: string) =>
    [...outletKeys.base, 'outletPositions', outletId, filters] as const,
  outletMemberPositionGroupBase: ['outletMemberPositionGroups'] as const,
  outletMemberPositionGroups: (outletId: string) =>
    [
      ...outletKeys.outletMemberPositionGroupBase,
      'outletMemberPositionGroups',
      outletId,
    ] as const,
  outletAssignedMembers: (filters: string) =>
    [
      ...outletKeys.outletMemberPositionGroupBase,
      'outletAssignedMembers',
      filters,
    ] as const,
  outletCandidatedMembers: (filters: string) =>
    [
      ...outletKeys.outletMemberPositionGroupBase,
      'outletCandidatedMembers',
      filters,
    ] as const,
};

export const externalApiKeys = {
  timezone: (params: string) => ['timezone', params] as const,
};
