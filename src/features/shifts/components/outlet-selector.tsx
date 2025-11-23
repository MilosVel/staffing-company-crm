import { useMemo } from 'react';

import type { IAgentOutletAccount } from '@/api/agent/dto/agent-dto';
import { Avatar } from '@/components/ui/avatar';
import { Select } from '@/components/ui/form/select';
import { useGetAgentAssignedOutletAccounts } from '@/shared/api/queries';
import { useAuthData } from '@/store';
import type { SelectOption } from '@/types';
import { createSelectOption } from '@/utils/common';

type OutletSelectorProps = {
  selectedOutletId: string;
  onOutletSelect: (outlet: IAgentOutletAccount | null) => void;
  onOutletClear: VoidFunction;
};

export function OutletSelector({
  selectedOutletId,
  onOutletSelect,
  onOutletClear,
}: OutletSelectorProps) {
  const { agentId } = useAuthData();

  const { data: outletsData, isLoading: isLoadingAssignedOutlets } =
    useGetAgentAssignedOutletAccounts({
      agentId: agentId as number,
    });

  const handleOutletSelect = (value: string | string[]) => {
    const selectedValue = value as string;

    const selectedOutlet = outletsData?.find(
      (outlet) => outlet.id.toString() === selectedValue,
    ) as IAgentOutletAccount;

    onOutletSelect(selectedOutlet);
  };

  const handleClearSelection = () => {
    onOutletSelect(null);
    onOutletClear();
  };

  const outletOptions = useMemo(() => {
    return createSelectOption(outletsData, (outlet) => ({
      label: `${outlet.name} - ${outlet?.main_manager?.title}`,
      value: String(outlet.id),
      data: { outlet, image: outlet?.company?.logo_url },
    }));
  }, [outletsData]);

  return (
    <Select
      label="Assigned outlet"
      placeholder={
        isLoadingAssignedOutlets ? 'Loading outlet...' : 'Select outlet'
      }
      className="py-[10px]"
      options={outletOptions}
      valueId={selectedOutletId}
      onChange={handleOutletSelect}
      onClear={handleClearSelection}
      isLoading={isLoadingAssignedOutlets}
      isClearable={true}
      formatOptionLabel={(option) => {
        const outletOption = option as SelectOption;
        const outlet = outletOption.data?.outlet as IAgentOutletAccount;

        return (
          <div className="flex items-center gap-x-3">
            <Avatar
              photo={outlet?.company?.logo_url}
              placeholderFallback="company"
              alt="company-logo"
              className="w-[40px]"
            />
            <div className="flex flex-col">
              <span className="font-medium">{outlet?.name}</span>
              <span className="text-sm text-gray-500">
                {outlet?.main_manager?.title}
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
