import { Navigate, useLocation } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { AppLoader } from '@/components/ui/spinner/app-loader';
import { useGetCurrentAgent } from '@/features/auth/api/queries';
import { useAuthData } from '@/store';
import { checkIsUnauthorised } from '@/utils/handle-error';

type ProtectedRouteProps = {
  children: React.ReactElement;
};

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const location = useLocation();
  const { agentId } = useAuthData();

  const { isLoading, error, data } = useGetCurrentAgent();

  if (isLoading) {
    return <AppLoader />;
  }

  if (!data?.id && checkIsUnauthorised(error)) {
    return (
      <Navigate
        to={appRoutes.unauthorised}
        state={{
          path: location.pathname,
        }}
        replace
      />
    );
  }

  if (!agentId) {
    return (
      <Navigate
        to={appRoutes.auth.signin}
        state={{
          path: location.pathname,
        }}
        replace
      />
    );
  }

  return children;
}
