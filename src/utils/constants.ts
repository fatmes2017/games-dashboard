export const APP_NAME = 'گیم‌دش';

export const PLATFORMS = [
  { id: 4, name: 'PC', icon: '🖥️' },
  { id: 187, name: 'PlayStation 5', icon: '🎮' },
  { id: 1, name: 'Xbox Series X/S', icon: '🎮' },
  { id: 7, name: 'Nintendo Switch', icon: '🎮' },
  { id: 18, name: 'PlayStation 4', icon: '🎮' },
  { id: 14, name: 'Xbox 360', icon: '🎮' },
  { id: 16, name: 'PlayStation 3', icon: '🎮' },
  { id: 19, name: 'PS Vita', icon: '📱' },
  { id: 21, name: 'Android', icon: '📱' },
  { id: 49, name: 'iOS', icon: '📱' },
];

export const GAME_ORDERING_OPTIONS = [
  { value: '-metacritic', label: 'بالاترین امتیاز متاکریتیک' },
  { value: 'metacritic', label: 'پایین‌ترین امتیاز متاکریتیک' },
  { value: '-rating', label: 'بالاترین ریتینگ کاربران' },
  { value: 'rating', label: 'پایین‌ترین ریتینگ کاربران' },
  { value: '-released', label: 'جدیدترین' },
  { value: 'released', label: 'قدیمی‌ترین' },
  { value: '-added', label: 'محبوب‌ترین' },
  { value: 'name', label: 'نام (صعودی)' },
  { value: '-name', label: 'نام (نزولی)' },
];

export const MOCK_USER = {
  username: 'emilys',
  password: 'emilyspass',
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PRODUCTS: '/products',
  USERS: '/users',
  GAMES: '/games',
  SETTINGS: '/settings',
};