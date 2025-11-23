import { Skeleton } from '@/components/ui/skeleton';

export function ShiftsLoader() {
  return (
    <div className="bg-card border rounded-md p-5 flex flex-col gap-y-4 mt-5">
      <div className="border-b pb-4 flex flex-col gap-y-4">
        <div className="mt-3 font-semibold">Shift Duration</div>
        <div className="mt-0">
          <Skeleton className="h-6 w-full mb-2" />
        </div>
      </div>

      <div className="border-b pb-4 flex flex-col gap-y-4">
        <div className="mt-3 font-semibold">Shift Settings</div>
        <div className="mt-0">
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-full" />
        </div>
      </div>

      <div className="pb-3 flex flex-col gap-y-4">
        <div className="mt-3 font-semibold">Geolocation</div>
        <div className="mt-0">
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-full" />
        </div>
      </div>
    </div>
  );
}
