export const SIDEBAR_COOKIE = 'sidebar-collapsed';
export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const serializeSidebarCookie = (collapsed: boolean) =>
  `${SIDEBAR_COOKIE}=${collapsed ? '1' : '0'}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; SameSite=Lax`;
