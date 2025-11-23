export const rolesAndPermissionsKeys = {
  base: ['rolesAndPermissions'] as const,
  rolesList: ['rolesList'] as const,
  rolePermissions: (roleId: number) => ['roleId', roleId] as const,
  permissionsModes: ['permissionsModes'] as const,
};

export const agentsKeys = {
  base: ['agents'] as const,
  agentsList: (filters: string) =>
    [...agentsKeys.base, 'agentsList', filters] as const,
  agentProfileStatus: ['agentProfileStatus'] as const,
  agentPermissions: (agentId: number) => ['agentPermissions', agentId] as const,
  agentOutlets: ['agentOutlets'] as const,
  agentAssignedOutlets: (agentId: number) =>
    [...agentsKeys.agentOutlets, 'agentAssignedOutlets', agentId] as const,
  agentAvailableOutlets: (agentId: number) =>
    [...agentsKeys.agentOutlets, 'agentAvailableOutlets', agentId] as const,
};
