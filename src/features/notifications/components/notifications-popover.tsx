import { Bell } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import type { IShiftPendingRequestWithOutlet } from '@/api/crm/dto/client-dto';
import { Button } from '@/components/ui/button';
import { ConfirmationDialog } from '@/components/ui/dialog';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useRequestReview } from '@/features/notifications/api/mutations';
import { useGetPendingRequests } from '@/features/notifications/api/queries';
import { NotificationDetails } from '@/features/notifications/components/notification-details';
import { NotificationsList } from '@/features/notifications/components/notifications-list';
import { getNotificationStatusText } from '@/features/notifications/utils/get-notification-status-text';
import { getNotificationTitle } from '@/features/notifications/utils/get-notification-title';
import { useDisclosure } from '@/hooks';
import { useGetAgentAssignedOutletAccounts } from '@/shared/api/queries';
import { NOTIFICATIONS_BADGE_LIMIT, REQUEST_TYPE } from '@/shared/constants';
import { useAuthData, usePermissionsData } from '@/store';

export function NotificationsPopover() {
  const [selectedNotification, setSelectedNotification] =
    useState<IShiftPendingRequestWithOutlet | null>(null);

  const { agentId } = useAuthData();
  const { permissions } = usePermissionsData();

  const notificationPopoverActions = useDisclosure();
  const notificationDetailsModalActions = useDisclosure();

  const { isLoading: isLoadingAssignedAgentOutlets, data: assignedOutlets } =
    useGetAgentAssignedOutletAccounts({ agentId: agentId as number });

  const {
    data: cancelShiftPendingRequests = [],
    isFetching: isLoadingCancelShiftPendingRequests,
  } = useGetPendingRequests({
    requestType: REQUEST_TYPE.CANCEL_SHIFT,
  });

  const {
    data: deleteShiftPendingRequests = [],
    isFetching: isLoadingDeleteShiftPendingRequests,
  } = useGetPendingRequests({
    requestType: REQUEST_TYPE.DELETE_SHIFT,
  });

  const { mutate: handleRequestReview, isPending: isRequestingReview } =
    useRequestReview();

  const isLoading =
    isLoadingCancelShiftPendingRequests ||
    isLoadingDeleteShiftPendingRequests ||
    isLoadingAssignedAgentOutlets;

  const shouldManageShiftRequests =
    permissions?.client?.client_request?.read &&
    permissions?.shift?.cancel_shift?.write &&
    permissions?.shift?.delete_shift?.delete;

  const shiftPendingRequests = useMemo(() => {
    return [
      ...cancelShiftPendingRequests,
      ...deleteShiftPendingRequests,
    ].reduce<IShiftPendingRequestWithOutlet[]>((acc, request) => {
      const outlet = assignedOutlets?.find(
        (outlet) => outlet.id === request.outlet_id,
      );

      acc.push({
        ...request,
        outlet,
      });

      return acc;
    }, []);
  }, [cancelShiftPendingRequests, deleteShiftPendingRequests, assignedOutlets]);

  useEffect(() => {
    if (isLoading && notificationDetailsModalActions.isOpen) {
      const selectedNotificationStillExists =
        selectedNotification &&
        shiftPendingRequests.some(
          (notification) => notification.id === selectedNotification.id,
        );

      if (!selectedNotificationStillExists) {
        notificationDetailsModalActions.close();
        setSelectedNotification(null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notificationDetailsModalActions.isOpen, isLoading, shiftPendingRequests]);

  const handleSelectNotification =
    (notification: IShiftPendingRequestWithOutlet) => () => {
      if (!shouldManageShiftRequests) return;

      setSelectedNotification(notification);
      notificationDetailsModalActions.open();
    };

  const handleApproveRequest = () => {
    handleRequestReview(
      {
        approved: true,
        request_id: selectedNotification?.id as number,
      },
      {
        onSuccess: notificationDetailsModalActions.close,
      },
    );
  };

  const handleDenyRequest = () => {
    handleRequestReview(
      {
        approved: false,
        request_id: selectedNotification?.id as number,
      },
      {
        onSuccess: notificationDetailsModalActions.close,
      },
    );
  };

  const handleOpenChangeNotificationPopover = (_open: boolean) => {
    if (!notificationDetailsModalActions.isOpen) {
      notificationPopoverActions.toggle();
    }
  };

  const notificationsCount = shiftPendingRequests.length;
  const notificationBadgeText =
    notificationsCount > NOTIFICATIONS_BADGE_LIMIT
      ? `${NOTIFICATIONS_BADGE_LIMIT}+`
      : notificationsCount;

  return (
    <>
      <Popover
        open={notificationPopoverActions.isOpen}
        onOpenChange={handleOpenChangeNotificationPopover}
        modal
      >
        <PopoverTrigger asChild>
          <Button
            role="combobox"
            variant="ghost"
            size="icon"
            className="relative h-[34px] w-[34px] shadow backdrop-blur-md md:h-10 md:w-10 dark:bg-sidebar-background/15"
          >
            <Bell className="size-5" strokeWidth={1.2} />
            {!!notificationsCount && (
              <div className="absolute -top-0.5 -right-0.5">
                <div className="relative flex h-4 min-w-[16px] items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium text-white ring-1 ring-background">
                  {notificationBadgeText}
                </div>
              </div>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0 w-96" align="end">
          <div className="flex flex-col max-h-[60dvh]">
            <div className="flex items-center justify-between border-b px-4 py-3.5">
              <h3 className="font-lexend">Notifications</h3>
              <p className="text-sm text-muted-foreground">
                {getNotificationStatusText(notificationsCount)}
              </p>
            </div>

            <div className="overflow-y-auto">
              <NotificationsList
                data={shiftPendingRequests}
                notificationsCount={notificationsCount}
                isLoading={isLoading}
                onNotificationClick={handleSelectNotification}
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <ConfirmationDialog
        isOpen={notificationDetailsModalActions.isOpen}
        onOpenChange={notificationDetailsModalActions.toggle}
        icon="info"
        title={getNotificationTitle(
          selectedNotification?.type || 'Resolve pending requests',
        )}
        className="max-w-xl!"
        body={<NotificationDetails notification={selectedNotification} />}
        cancelButtonText="Deny"
        onCancelButtonClick={handleDenyRequest}
        isCancelButtonDisabled={isRequestingReview}
        confirmButton={
          <Button
            onClick={handleApproveRequest}
            variant="default"
            disabled={isRequestingReview}
          >
            Confirm
          </Button>
        }
      />
    </>
  );
}
