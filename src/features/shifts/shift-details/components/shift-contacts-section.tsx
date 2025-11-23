import { Phone } from 'lucide-react';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { Avatar } from '@/components/ui/avatar';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

type ShiftContactsSectionProps = {
  shiftDetails: IShift;
};

export function ShiftContactsSection({
  shiftDetails,
}: ShiftContactsSectionProps) {
  return (
    <div className="bg-card border rounded-sm shadow-xs">
      <div className="px-4 sm:px-6 py-3 border-b">
        <h2 className="font-lexend text-foreground">Onsite Contacts</h2>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar
                photo={shiftDetails.primary_contact.photo_url}
                className="w-8 h-8"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground truncate">
                    {shiftDetails.primary_contact.full_name}
                  </p>
                  <span className="text-xs font-medium text-success bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
                    PRIMARY
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <Phone className="w-3 h-3 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    {removeLeadingOneFromPhone(
                      shiftDetails.primary_contact.phone_number,
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {shiftDetails.secondary_contact && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar
                  photo={shiftDetails.secondary_contact.photo_url}
                  className="w-8 h-8"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground truncate">
                      {shiftDetails.secondary_contact.full_name}
                    </p>
                    <span className="text-xs font-medium text-primary bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-full">
                      SECONDARY
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Phone className="w-3 h-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">
                      {removeLeadingOneFromPhone(
                        shiftDetails.secondary_contact.phone_number,
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
