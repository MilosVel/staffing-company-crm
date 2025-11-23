import type { IShiftPendingRequestWithOutlet } from '@/api/crm/dto/client-dto';

import { NotificationEmpty } from './notification-empty';
import { NotificationItem } from './notification-item';
import { NotificationsLoader } from './notifications-loader';

type NotificationsListProps = {
  data: IShiftPendingRequestWithOutlet[];
  notificationsCount: number;
  isLoading: boolean;
  onNotificationClick: (
    notification: IShiftPendingRequestWithOutlet,
  ) => () => void;
};

export function NotificationsList({
  data,
  notificationsCount,
  isLoading,
  onNotificationClick,
}: NotificationsListProps) {
  if (isLoading) {
    return (
      <div className="divide-y">
        {Array.from({ length: 3 }).map((_, index) => (
          <NotificationsLoader key={index} />
        ))}
      </div>
    );
  }

  if (!notificationsCount) {
    return <NotificationEmpty />;
  }

  return (
    <div className="divide-y">
      {data.map((notification, index) => (
        <NotificationItem
          key={index}
          notification={notification}
          onClick={onNotificationClick(notification)}
        />
      ))}
    </div>
  );
}
