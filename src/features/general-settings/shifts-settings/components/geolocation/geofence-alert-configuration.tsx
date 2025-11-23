import { toast } from 'sonner';

import type { IManageShiftSettings } from '@/api/crm/dto/shifts-dto';
import { Label } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch/switch';
import { useManageShiftConfiguration } from '@/features/general-settings/shifts-settings/api/mutation/use-manage-shift-configuration';

type GeofenceAlertConfigurationProps = {
  shiftsSettingsData: IManageShiftSettings;
  writePermission: boolean;
};

export function GeofenceAlertConfiguration({
  shiftsSettingsData,
  writePermission,
}: GeofenceAlertConfigurationProps) {
  const { mutate, isPending } = useManageShiftConfiguration({
    onSuccess: () => {
      toast.success('Geofence Alert updated');
    },
  });

  const handleToggleGeofenceAlert = (isChecked: boolean) => {
    mutate({
      ...shiftsSettingsData,
      geofence: isChecked,
    });
  };

  return (
    <div className="flex gap-x-2 items-center">
      <Label htmlFor="geofence-alert" className="font-semibold">
        Geofence Alert
      </Label>
      <Switch
        id="geofence-alert"
        checked={shiftsSettingsData.geofence}
        onCheckedChange={handleToggleGeofenceAlert}
        disabled={isPending || !writePermission}
      />
    </div>
  );
}
