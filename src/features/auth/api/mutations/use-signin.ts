import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';

import { agentApi } from '@/api/agent/agent-api';
import type { ISigninPayload, ISigninResponse } from '@/api/agent/dto/auth-dto';
import { handleError } from '@/utils/handle-error';

export const signinSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .check(z.trim(), z.email(), z.toLowerCase()),
  password: z.string().min(5, 'Password is required'),
});

function handleSignin(data: ISigninPayload) {
  return agentApi.signin(data);
}

export function useSignin({
  onSuccess,
}: {
  onSuccess: (data: ISigninResponse) => void;
}) {
  return useMutation({
    onSuccess(data) {
      onSuccess(data);
    },
    onError(error) {
      toast.error(handleError(error));
    },
    mutationFn: handleSignin,
  });
}
