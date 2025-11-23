import { useParams } from 'react-router';

import { useGetMemberSpecialPricesHistory } from '@/features/members/api/queries/use-get-member-special-prices-history';
import { MemberSpecialHistoryPricesTable } from '@/features/members/components/member-details/rates-and-instant/member-special-history-prices-table';
import { useFilters } from '@/hooks';

export function MemberChargesHistoryRoute() {
  const { memberId } = useParams<{ memberId: string }>();

  const { activeFilters, pagination, onPaginationChange } = useFilters({
    initialFilters: {
      page: 1,
      page_size: 20,
    },
  });

  const { data: memberSpecialPricesHistoryList, isLoading } =
    useGetMemberSpecialPricesHistory({
      memberId: Number(memberId),
      filters: activeFilters,
    });

  return (
    <div>
      <MemberSpecialHistoryPricesTable
        isLoading={isLoading}
        data={memberSpecialPricesHistoryList}
        pagination={pagination}
        onPaginationChange={onPaginationChange}
      />
    </div>
  );
}
