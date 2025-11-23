import staffingCompanyLogoDark from '@/assets/company-dark.png';
import staffingCompanyLogoWhite from '@/assets/company.png';
import { useThemeData } from '@/store';
import { cn } from '@/utils/theme';

export function AppLogo({ className }: { className?: string }) {
  const { isDarkMode } = useThemeData();

  const logo = isDarkMode ? staffingCompanyLogoWhite : staffingCompanyLogoDark;

  return (
    <img
      src={logo}
      loading="lazy"
      alt="staffing company logo"
      className={cn('h-12', className)}
    />
  );
}
