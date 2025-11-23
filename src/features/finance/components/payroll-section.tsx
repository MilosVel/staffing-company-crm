import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { SingleDatePicker } from '@/components/ui/date-picker';
import { Spinner } from '@/components/ui/spinner';
import { useGeneratePayrollZip } from '@/features/finance/api/queries';
import { formatDateToString } from '@/utils/format-date';

export function PayrollSection() {
  const [date, setDate] = useState(new Date());

  const { generatePayrollZip, isLoading } = useGeneratePayrollZip();

  const handleDownloadPayroll = async () => {
    await generatePayrollZip(
      formatDateToString({
        date,
        formatOption: 'yyyy-MM-dd',
      }),
    );
  };

  return (
    <>
      {isLoading && (
        <Spinner fullScreen loadingText="Generating Payroll Report" />
      )}
      <div>
        <h3 className="font-lexend">Payroll</h3>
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
            onClick={handleDownloadPayroll}
            variant="outline"
            className="mt-1"
          >
            Generate Payroll Report
          </Button>
        </div>
      </div>
    </>
  );
}
