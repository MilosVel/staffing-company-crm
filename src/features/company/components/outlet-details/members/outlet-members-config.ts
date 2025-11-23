type TableColumn = {
  id: string;
  label: string;
};

export const OUTLET_MEMBERS_TABLE_COLUMNS: TableColumn[] = [
  { id: 'name', label: 'Name' },
  { id: 'positions', label: 'Positions in outlet' },
];

export type CandidateMembers = {
  memberId: number;
  positionId: number;
};
