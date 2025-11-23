import logoSymbolWhite from '@/assets/logo-white.png';
import { useThemeData } from '@/store';

import logoSymbolDark from '@/assets/logo-dark.png';


export function AppLogoSymbol() {
  const { isDarkMode } = useThemeData();

  const logo = isDarkMode
    ? logoSymbolWhite
    : logoSymbolDark;

  return (
    <img
      loading="lazy"
      src={logo}
      alt="Staffing company logo"
      className="w-full"
    />
  );
}
