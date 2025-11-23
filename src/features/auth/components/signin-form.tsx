import { Button } from '@/components/ui/button';
import { Form, Input } from '@/components/ui/form';
import { signinSchema, useSignin } from '@/features/auth/api/mutations';
import {
  useAuthActions,
  usePermissionsActions,
  useTokenActions,
} from '@/store/';

type SigninFormProps = {
  onSuccess: VoidFunction;
};

export function SigninForm({ onSuccess }: SigninFormProps) {
  const { setAgentId } = useAuthActions();
  const { setToken } = useTokenActions();
  const { mapPermissionsToGroup } = usePermissionsActions();

  const { mutate, isPending } = useSignin({
    onSuccess: (data) => {
      setAgentId(data.agent.id);
      mapPermissionsToGroup(data.agent.permissions);
      setToken({
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
      });
      onSuccess();
    },
  });

  return (
    <Form
      onSubmit={(values) => {
        mutate(values);
      }}
      schema={signinSchema}
      className="space-y-4"
    >
      {({ register, formState: { errors } }) => (
        <>
          <Input
            type="email"
            label="Email Address"
            error={errors.email}
            registration={register('email')}
            placeholder="Enter your email"
          />
          <Input
            type="password"
            label="Password"
            error={errors.password}
            registration={register('password')}
            placeholder="Enter your password"
          />
          <Button
            isLoading={isPending}
            disabled={isPending}
            type="submit"
            className="w-full"
          >
            Sign in
          </Button>
        </>
      )}
    </Form>
  );
}
