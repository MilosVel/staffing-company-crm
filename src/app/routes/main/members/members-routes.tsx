import { Route, Routes } from 'react-router';

import { MemberDetailsRoutes } from '@/app/routes/main/members/details/member-details-routes';
import { MembersRoute } from '@/app/routes/main/members/members';

export function MembersRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MembersRoute />} />
      <Route path="details/:memberId/*" element={<MemberDetailsRoutes />} />
    </Routes>
  );
}
