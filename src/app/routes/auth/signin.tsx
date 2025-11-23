import { useLocation, useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { AuthLayout } from '@/components/layouts/auth-layout';
import { SigninForm } from '@/features/auth/components/signin-form';

export function SigninRoute() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || appRoutes.main.welcome;

  const handleNavigate = () => {
    navigate(from, {
      replace: true,
    });
  };

  return (
    <AuthLayout title={`Staffing Agent\nSign in with your credentials`}>
      <SigninForm onSuccess={handleNavigate} />
    </AuthLayout>
  );
}
