import { Users } from 'lucide-react';
import { memo } from 'react';

type EmptyMembersListProps = {
  isSearchDirty: boolean;
};

function EmptyMembersListComponent({ isSearchDirty }: EmptyMembersListProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
      <Users className="size-10 mb-4" />
      <p className="text-lg font-medium">No members found</p>
      <p className="text-sm">
        {isSearchDirty
          ? 'No members found matching your search criteria'
          : 'No members are available'}
      </p>
    </div>
  );
}

export const EmptyMembersList = memo(EmptyMembersListComponent);
