import { baseURL } from '../configs/environment.js';

export async function login(request, credentials) {
  const response = await request.post('/api/v1/auth/login', { data: credentials });
  if (!response.ok()) {
    throw new Error(`Вход через API завершился с HTTP ${response.status()}`);
  }
  const { user, token } = await response.json();
  if (!user || !token) {
    throw new Error('В ответе API отсутствует пользователь или токен');
  }
  return { user, token };
}

export async function applyAuthToLocalStorage(page, auth) {
  await page.addInitScript(({ origin, auth }) => {
    if (location.origin === origin) {
      localStorage.setItem('auth-storage', JSON.stringify({ state: auth, version: 0 }));
      localStorage.setItem('auth_user', JSON.stringify(auth.user));
      localStorage.setItem('auth_token', auth.token);
    }
  }, { origin: new URL(baseURL).origin, auth });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
}
