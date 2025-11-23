export const ROLE = {
  SUPER_ADMIN: 'Super Admin',
  INTERN: 'Intern',
  AGENT: 'Agent',
  SUPERVISOR: 'Supervisor',
} as const;

export type Role = (typeof ROLE)[keyof typeof ROLE];
