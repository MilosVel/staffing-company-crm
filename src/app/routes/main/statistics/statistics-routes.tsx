import { Navigate, Route, Routes } from 'react-router';

import { DailyStatisticsRoute } from '@/app/routes/main/statistics/daily-statistics';
import { WeeklyStatisticsRoute } from '@/app/routes/main/statistics/weekly-statistics';
import { ContentLayout } from '@/components/layouts/content-layout';
import { StatisticsNavigation } from '@/features/statistics/navigation/statistics-navigation';

export function StatisticsRoutes() {
  return (
    <ContentLayout routeTitle="Statistics">
      <StatisticsNavigation />
      <Routes>
        <Route path="daily" element={<DailyStatisticsRoute />} />
        <Route path="weekly" element={<WeeklyStatisticsRoute />} />

        <Route path="/*" element={<Navigate replace to={`../daily`} />} />
      </Routes>
    </ContentLayout>
  );
}
