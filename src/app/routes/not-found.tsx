import { useNavigate } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { Button } from '@/components/ui/button';
import { RouteHeader } from '@/components/ui/route-header';

export function NotFoundRoute() {
  const navigate = useNavigate();

  const handleBackToHome = () => navigate(appRoutes.main.welcome);

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <RouteHeader title="Route not found" className="mb-4" />
      <Button variant="outline" onClick={handleBackToHome}>
        Back to home
      </Button>
    </div>
  );
}
