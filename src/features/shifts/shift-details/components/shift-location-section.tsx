import type { IShift } from '@/api/crm/dto/shifts-dto';
import { Avatar } from '@/components/ui/avatar';
import { AddressMap } from '@/shared/components/address-map';
import { convertUppercaseToCapitalize } from '@/utils/common';

type ShiftLocationSectionProps = {
  shiftDetails: IShift;
  geocodingResult: google.maps.GeocoderResult | undefined;
};

export function ShiftLocationSection({
  shiftDetails,
  geocodingResult,
}: ShiftLocationSectionProps) {
  return (
    <div className="bg-card border rounded-sm shadow-xs overflow-hidden">
      <div className="px-4 sm:px-6 py-4 border-b">
        <h2 className="font-lexend text-foreground">Location</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="p-4 sm:p-6 space-y-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Avatar
                photo={shiftDetails.outlet.company_logo_url}
                placeholderFallback="company"
                className="w-10 h-10 shrink-0"
              />
              <div className="min-w-0">
                <p className="font-medium text-foreground truncate">
                  {shiftDetails.outlet.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  Outlet {`#${shiftDetails.outlet.id}`}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Shift location:{' '}
              <span className="text-foreground">
                {geocodingResult?.formatted_address}
              </span>
            </p>
          </div>

          <div className="flex gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Type:</span>
              <span className="ml-1 text-foreground">
                {convertUppercaseToCapitalize(
                  shiftDetails.location.location_type,
                )}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Parking:</span>
              <span className="ml-1 text-foreground">
                {convertUppercaseToCapitalize(
                  shiftDetails.location.parking_type,
                )}
              </span>
            </div>
          </div>

          {shiftDetails.location.location_instructions && (
            <div className="pt-4 border-t">
              <p className="text-sm font-medium text-foreground mb-2">
                Location Instructions
              </p>
              <p className="text-sm text-muted-foreground">
                {shiftDetails.location.location_instructions}
              </p>
            </div>
          )}

          <div className="pt-4 border-t">
            <div className="text-sm">
              <span className="text-muted-foreground">Geofence:</span>
              <span className="ml-1 text-foreground">
                {shiftDetails.geofence_radius_in_meters
                  ? `${shiftDetails.geofence_radius_in_meters}m`
                  : 'Not set'}
              </span>
            </div>
          </div>
        </div>

        <AddressMap
          mapId="shift-location-details"
          selectedLocation={geocodingResult as google.maps.GeocoderResult}
          className="rounded-none lg:h-full"
        />
      </div>
    </div>
  );
}
