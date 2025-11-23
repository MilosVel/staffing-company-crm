import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { SingleDatePicker } from '@/components/ui/date-picker';
import { Spinner } from '@/components/ui/spinner';
import { useGenerateInstantZip } from '@/features/finance/api/queries';
import { formatDateToString } from '@/utils/format-date';

export function InstantSection() {
  const [date, setDate] = useState(new Date());

  const { generateInstantZip, isLoading } = useGenerateInstantZip();

  const handleDownloadInvoice = async () => {
    await generateInstantZip(
      formatDateToString({
        date,
        formatOption: 'yyyy-MM-dd',
      }),
    );
  };

  return (
    <>
      {isLoading && (
        <Spinner fullScreen loadingText="Generating Instant Report" />
      )}
      <div>
        <h3 className="font-lexend">Instant</h3>
        <div className="flex flex-col md:flex-row md:items-center gap-x-2">
          <SingleDatePicker
            className="py-[9px]"
            placeholder="Select date"
            initialDate={date}
            onSubmitDate={setDate}
            showArrows
          />
          <Button
            disabled={isLoading}
            onClick={handleDownloadInvoice}
            variant="outline"
            className="mt-1"
          >
            Generate Instant Report
          </Button>
        </div>
      </div>
    </>
  );
}
