import { Footprints, Package, Shirt } from 'lucide-react';

import type { IShift } from '@/api/crm/dto/shifts-dto';

type ShiftRequirementsSectionProps = {
  shiftDetails: IShift;
};

export function ShiftRequirementsSection({
  shiftDetails,
}: ShiftRequirementsSectionProps) {
  const hasPositionInstructions = !!shiftDetails.position.instructions;
  const hasRequisites = !!shiftDetails.position.requisites;

  return (
    <div className="bg-card border rounded-sm shadow-xs">
      <div className="px-4 sm:px-6 py-4 border-b">
        <h2 className="font-lexend text-foreground">
          Instructions and Equipment
        </h2>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        <>
          <p className="text-sm font-medium text-foreground mb-3">
            What to wear
          </p>
          {shiftDetails.position.apparel_description ? (
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
              <p className="text-sm font-medium text-foreground">
                {shiftDetails.position.apparel_description}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {shiftDetails.position.apparel_upper_name && (
                <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
                  <div className="shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <Shirt className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Top</p>
                    <p className="text-sm font-medium text-foreground">
                      {shiftDetails.position.apparel_upper_name}
                    </p>
                  </div>
                </div>
              )}

              {shiftDetails.position.apparel_lower_name && (
                <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
                  <div className="shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <Package className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Bottom</p>
                    <p className="text-sm font-medium text-foreground">
                      {shiftDetails.position.apparel_lower_name}
                    </p>
                  </div>
                </div>
              )}

              {shiftDetails.position.apparel_footwear_name && (
                <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
                  <div className="shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <Footprints className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Footwear</p>
                    <p className="text-sm font-medium text-foreground">
                      {shiftDetails.position.apparel_footwear_name}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </>

        {hasPositionInstructions && (
          <>
            <p className="text-sm font-medium text-foreground mb-2">
              What is expected from employee
            </p>
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
              <p className="text-sm font-medium text-foreground">
                {shiftDetails.position.instructions}
              </p>
            </div>
          </>
        )}

        {hasRequisites && (
          <>
            <p className="text-sm font-medium text-foreground mb-2">
              What to bring
            </p>
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
              <p className="text-sm font-medium text-foreground">
                {shiftDetails.position.requisites}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
