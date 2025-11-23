import type { IShiftPendingRequestWithOutlet } from '@/api/crm/dto/client-dto';
import { formatOutletAddress } from '@/features/company/utils';
import { formatISOString } from '@/utils/format-date';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

type NotificationDetailsProps = {
  notification: IShiftPendingRequestWithOutlet | null;
};

export function NotificationDetails({
  notification,
}: NotificationDetailsProps) {
  return (
    <div>
      {notification?.shift && (
        <div className="mt-4 p-3 bg-popover dark:bg-muted/70 rounded-md text-left">
          <h4 className="text-sm font-lexend mb-2">Shift Information:</h4>
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-lexend">Address:</span>{' '}
              {formatOutletAddress(notification.shift.address)}
            </p>
            <p>
              <span className="font-lexend">Time:</span>{' '}
              {formatISOString({
                date: notification.shift.start_time,
                formatOption: 'M/d/yyyy h:mm:ss a',
                timezone: notification.outlet?.timezone,
              })}{' '}
              -{' '}
              {formatISOString({
                date: notification.shift.end_time,
                formatOption: 'M/d/yyyy h:mm:ss a',
                timezone: notification.outlet?.timezone,
              })}
            </p>
            <p>
              <span className="font-lexend">Position:</span>{' '}
              <span>{notification.shift.position_name}</span>
            </p>
            <p>
              <span className="font-lexend">Member:</span>{' '}
              <span>
                {notification.shift.members?.[0]?.member_name ||
                  'No member assigned'}
              </span>
            </p>
          </div>
        </div>
      )}

      {notification?.outlet && (
        <div className="mt-4 p-3 bg-popover dark:bg-muted/70 rounded-md text-left">
          <h4 className="text-sm font-lexend mb-2">Outlet Information:</h4>
          <div className="space-y-1 text-sm">
            <p>
              <span className="font-lexend">Name:</span>{' '}
              {notification.outlet.name}
            </p>
            <p>
              <span className="font-lexend">Phone:</span>{' '}
              {removeLeadingOneFromPhone(notification.outlet.phone_number)}
            </p>
            <p>
              <span className="font-lexend">Email:</span>{' '}
              {notification.outlet.email}
            </p>
            <p>
              <span className="font-lexend">Business Type:</span>{' '}
              {notification.outlet.type}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
