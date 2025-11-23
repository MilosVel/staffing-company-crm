export const appRoutes = {
  auth: {
    signin: `/auth/sign-in`,
  },

  main: {
    welcome: '/',
    company: {
      list: '/company',
      details: (outletId: number) => `/company/details/${outletId}`,
    },
    members: {
      list: '/members',
      details: (memberId: number) => `/members/details/${memberId}`,
    },
    shifts: {
      list: '/shifts',
      details: (shiftId: number) => `/shifts/details/${shiftId}`,
    },
    statistic: '/statistic',
    finance: {
      accounting: '/finance/accounting',
    },
    generalSettings: '/general-settings',
  },

  unauthorised: '/unauthorised',

  notFound: '*',
} as const;
