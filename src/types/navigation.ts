export type SitePage =
  | 'home'
  | 'about'
  | 'journey'
  | 'handbook'
  | 'feedback'
  | 'register';

export type AppMode = 'site' | 'play' | 'end';

export interface RouteState {
  mode: AppMode;
  page: SitePage;
}

export const SITE_NAV_ITEMS: {
  id: SitePage;
  label: string;
  sectionId: string;
  hash: string;
}[] = [
  { id: 'home', label: 'Trang chủ', sectionId: 'trang-chu', hash: '#/trang-chu' },
  { id: 'about', label: 'Về dự án', sectionId: 've-du-an', hash: '#/ve-du-an' },
  {
    id: 'journey',
    label: 'Hành trình 7 ngày',
    sectionId: 'hanh-trinh-7-ngay',
    hash: '#/hanh-trinh-7-ngay',
  },
  { id: 'handbook', label: 'Cẩm nang', sectionId: 'cam-nang', hash: '#/cam-nang' },
  { id: 'feedback', label: 'Đánh giá', sectionId: 'danh-gia', hash: '#/danh-gia' },
  { id: 'register', label: 'Đăng ký', sectionId: 'dang-ky', hash: '#/dang-ky' },
];

export function parseHashRoute(hashStr: string): RouteState {
  const clean = hashStr.replace(/^#\/?/, '').trim().toLowerCase();

  if (clean === 'choi-game' || clean === 'play') {
    return { mode: 'play', page: 'journey' };
  }
  if (clean === 'tong-ket' || clean === 'end') {
    return { mode: 'end', page: 'journey' };
  }
  if (clean === 've-du-an' || clean === 'about') {
    return { mode: 'site', page: 'about' };
  }
  if (clean === 'hanh-trinh-7-ngay' || clean === 'journey') {
    return { mode: 'site', page: 'journey' };
  }
  if (clean === 'cam-nang' || clean === 'handbook') {
    return { mode: 'site', page: 'handbook' };
  }
  if (clean === 'danh-gia' || clean === 'feedback') {
    return { mode: 'site', page: 'feedback' };
  }
  if (clean === 'dang-ky' || clean === 'register') {
    return { mode: 'site', page: 'register' };
  }
  return { mode: 'site', page: 'home' };
}

export function routeToHash(route: RouteState): string {
  if (route.mode === 'play') return '#/choi-game';
  if (route.mode === 'end') return '#/tong-ket';
  const nav = SITE_NAV_ITEMS.find((item) => item.id === route.page);
  return nav?.hash ?? '#/trang-chu';
}
