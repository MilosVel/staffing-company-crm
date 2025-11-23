import { Users } from 'lucide-react';
import { useCallback } from 'react';

import type { IMember } from '@/api/crm/dto/base-dto';
import { WithInfinitiveScroll } from '@/components/hoc/with-infinitive-scroll';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useGetMembersInifinitiveList } from '@/features/members/api/queries/use-get-members-infinitive-query';
import { useFilters } from '@/hooks';
import { SearchInput } from '@/shared/components/search-input';
import { MEMBER_STATUS } from '@/shared/constants';
import { cn } from '@/utils/theme';

import { MemberListLoader } from './member-list-loader';

type AddMemberToGroupProps = {
  selectedPositionId: number;
  selectedPositionMemberIds: number[];
  onAddMember: (memberId: number) => void;
  isAddingMemberToGroup: boolean;
};

export function AddMemberToGroup({
  selectedPositionId,
  selectedPositionMemberIds,
  onAddMember,
  isAddingMemberToGroup,
}: AddMemberToGroupProps) {
  const { activeFilters, filterForm, onSearchSubmit, onSearchClear } =
    useFilters({
      initialFilters: {
        page_size: 10,
        page: 1,
        name: '',
        position_id: String(selectedPositionId),
        sort: 'order_by=Name&sort=ASC',
        status: MEMBER_STATUS.VERIFIED,
      },
    });

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useGetMembersInifinitiveList({ filters: activeFilters });

  const allMembers = data?.pages.flatMap((page) => page.members) ?? [];

  const handleClearSearch = useCallback(() => {
    onSearchClear('name');
  }, [onSearchClear]);

  const handleSearchSubmit = useCallback(() => {
    onSearchSubmit('name');
  }, [onSearchSubmit]);

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const isSearchDirty = filterForm.getFieldState('name').isDirty;

  let content: React.JSX.Element;

  if (isLoading) {
    content = <MemberListLoader />;
  } else if (!allMembers?.length) {
    content = (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
        <Users className="size-10 mb-4" />
        <p className="text-lg font-medium">No members found</p>
        <p className="text-sm">
          {isSearchDirty
            ? 'No members found matching your search criteria'
            : 'No members are available for this position'}
        </p>
      </div>
    );
  } else {
    content = (
      <WithInfinitiveScroll
        onBottomReached={handleLoadMore}
        className="space-y-3 h-full overflow-y-auto mt-4"
      >
        {allMembers.map((member: IMember) => {
          const isMemberInPositionGroup = selectedPositionMemberIds.includes(
            member.id,
          );

          return (
            <div
              key={member.id}
              className="flex items-center justify-between p-2 border rounded bg-card"
            >
              <div className="flex items-center gap-x-4">
                <Avatar photo={member.photo_url} />
                <div>
                  <p className="font-medium">
                    {member.first_name} {member.middle_name} {member.last_name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {member.email}
                  </p>
                </div>
              </div>
              <Button
                variant={isMemberInPositionGroup ? 'ghost' : 'default'}
                onClick={() => onAddMember(member.id)}
                disabled={isMemberInPositionGroup}
                className={cn({
                  'pr-1': isMemberInPositionGroup,
                })}
              >
                {isMemberInPositionGroup ? 'In group' : 'Add'}
              </Button>
            </div>
          );
        })}
        {isFetchingNextPage && (
          <div className="flex justify-center py-2">
            <Spinner size={25} />
          </div>
        )}
      </WithInfinitiveScroll>
    );
  }

  return (
    <>
      {isAddingMemberToGroup && <Spinner fullScreen />}
      <div className="flex flex-col h-[50vh]">
        <div className="bg-card rounded-lg p-4 shadow-sm">
          <SearchInput
            registration={filterForm.register('name')}
            handleClearSearch={handleClearSearch}
            onInputSubmit={handleSearchSubmit}
            isFieldDirty={isSearchDirty}
            className="h-auto py-[10px]"
            placeholder="Enter member name"
          />
        </div>

        {content}
      </div>
    </>
  );
}
