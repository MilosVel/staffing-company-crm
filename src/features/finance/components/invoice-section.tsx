import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { SingleDatePicker } from '@/components/ui/date-picker';
import { Spinner } from '@/components/ui/spinner';
import { useGenerateInvoiceZip } from '@/features/finance/api/queries';
import { formatDateToString } from '@/utils/format-date';

export function InvoiceSection() {
  const [date, setDate] = useState(new Date());

  const { generateInvoiceZip, isLoading } = useGenerateInvoiceZip();

  const handleDownloadInvoice = async () => {
    await generateInvoiceZip(
      formatDateToString({
        date,
        formatOption: 'yyyy-MM-dd',
      }),
    );
  };

  return (
    <>
      {isLoading && (
        <Spinner fullScreen loadingText="Generating Invoice Report" />
      )}
      <div>
        <h3 className="font-lexend">Invoice</h3>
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
            Generate Invoice Report
          </Button>
        </div>
      </div>
    </>
  );
}
