import { useCallback, useState } from 'react';
import { toast } from 'sonner';

import { accountingApi } from '@/api/crm/accounting-api';
import { downloadFile } from '@/utils/download-file';
import { handleError } from '@/utils/handle-error';

export const useGenerateInstantZip = () => {
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  const generateInstantZip = useCallback(async (date: string) => {
    setStatus('loading');
    try {
      const response = await accountingApi.generateInstantZip(date);
      setStatus('success');
      downloadFile(response, 'instant.zip');
    } catch (error) {
      setStatus('error');
      toast.error(handleError(error as Error));
    }
  }, []);

  return {
    generateInstantZip,
    isLoading: status === 'loading',
    isSuccess: status === 'success',
    isError: status === 'error',
    isIdle: status === 'idle',
  };
};
