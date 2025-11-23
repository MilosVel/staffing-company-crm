import { ContentLayout } from '@/components/layouts/content-layout';
import { useGetCurrentAgent } from '@/features/auth/api/queries';

export function DashboardRoute() {
  const { data: currentAgentData } = useGetCurrentAgent();

  return (
    <ContentLayout>
      <h1>Hello, {currentAgentData?.full_name}</h1>
      <p>This is your dashboard, let&apos;s start from here!</p>
    </ContentLayout>
  );
}
