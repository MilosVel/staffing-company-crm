import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { MemberProfileRoute } from '@/app/routes/main/members/details/member-profile';
import { RatesAndInstantRoute } from '@/app/routes/main/members/details/rates-and-instant/rates-and-instant-routes';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Button } from '@/components/ui/button';
import { AppLoader } from '@/components/ui/spinner/app-loader';
import { useGetMemberDetails } from '@/features/members/api/queries/profile/use-get-member-details';
import { MemberDetailsNavigation } from '@/features/members/components/member-details/navigation/member-details-navigation';
import { MemberGeneralInfo } from '@/features/members/components/member-details/shared/member-general-info';
import { useMemberDetailsNavigationLinks } from '@/features/members/hooks';

export function MemberDetailsRoutes() {
  const { memberDetailsNavigationLinks } = useMemberDetailsNavigationLinks();

  const availableRoute = memberDetailsNavigationLinks?.[0].link ?? '';

  const navigate = useNavigate();
  const { memberId } = useParams<{ memberId: string }>();

  const { data: memberDetails, isLoading } = useGetMemberDetails({
    memberId: memberId || '',
  });

  const handleGoToMembersList = () => navigate(appRoutes.main.members.list);

  if (isLoading) {
    return <AppLoader />;
  }

  if (!memberDetails?.id) {
    return (
      <ContentLayout>
        <Button
          className="w-fit"
          variant="outline"
          onClick={handleGoToMembersList}
        >
          Go back
        </Button>

        <p className="mt-4">Member details could not be loaded.</p>
      </ContentLayout>
    );
  }

  return (
    <div className="flex flex-col gap-y-4 m-5">
      <Button
        className="w-fit"
        variant="outline"
        onClick={handleGoToMembersList}
      >
        Go back
      </Button>
      <MemberGeneralInfo memberDetails={memberDetails} />
      <div className="bg-popover dark:bg-sidebar-background/15 rounded-md pb-5 flex flex-col gap-y-4">
        <MemberDetailsNavigation />
        <Routes>
          <Route path="member-profile" element={<MemberProfileRoute />} />
          <Route
            path="rates-and-instant/*"
            element={<RatesAndInstantRoute />}
          />
          <Route
            path="/*"
            element={<Navigate replace to={`../${availableRoute}`} />}
          />
        </Routes>
      </div>
    </div>
  );
}
