import type {
  IGetMemberOutletPositionGroupsResponse,
  IMemberGroupItem,
  IOutletPosition,
} from '@/api/crm/dto/outlet-dto';

export interface IPositionGroup {
  id: number;
  name: string;
  members: IMemberGroupItem[];
}

interface IPositionMemberGroup {
  [positionName: string]: IPositionGroup;
}

export function transformPositionGroups(
  positionGroups: IGetMemberOutletPositionGroupsResponse,
  positions: IOutletPosition[],
): IPositionMemberGroup {
  const result: IPositionMemberGroup = {};

  const positionLookup: Record<number, IOutletPosition> = {};
  for (let i = 0; i < positions.length; i++) {
    const position = positions[i];
    positionLookup[position.position_id] = position;
  }

  const positionIds = Object.keys(positionGroups);
  for (let i = 0; i < positionIds.length; i++) {
    const positionId = Number(positionIds[i]);
    const position = positionLookup[positionId];
    if (position) {
      result[position.position.name] = {
        id: position.position_id,
        name: position.position.name,
        members: positionGroups[positionId],
      };
    }
  }

  return result;
}
