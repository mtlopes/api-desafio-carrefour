import { request, APIRequestContext, expect } from '@playwright/test';

export function uniqueEmail(prefix = 'user') {
  const ts = new Date().toISOString().replace(/[:.TZ-]/g, '');
  return `${prefix}.${ts}@example.com`;
}

export function usersPath() {
  // permite alternar entre /usuarios e /users
  return process.env.USERS_PATH || '/usuarios';
}

export async function createAdminAndLogin(baseURL: string) {
  const api = await request.newContext({ baseURL });
  const email = process.env.ADMIN_EMAIL || uniqueEmail('admin');
  const password = process.env.ADMIN_PASSWORD || 'Senha!123';

  // ServeRest exige "administrador": "true" (string)
  const adminBody = {
    nome: 'Admin QA',
    email,
    password,
    administrador: 'true'
  };

  // Tenta criar admin (se já existir, segue adiante)
  const createRes = await api.post(usersPath(), { data: adminBody });
  if (![201, 400].includes(createRes.status())) {
    throw new Error(`Falha ao criar admin: HTTP ${createRes.status()} - ${await createRes.text()}`);
  }

  // Login para obter token JWT
  const loginRes = await api.post('/login', { data: { email, password } });
  expect(loginRes.status(), 'login deve retornar 200').toBe(200);
  const loginJson = await loginRes.json();

  // ServeRest devolve token em "authorization"
  const token: string = loginJson.authorization || loginJson.token || '';
  if (!token) throw new Error(`Token JWT não retornado: ${JSON.stringify(loginJson)}`);

  const authApi = await request.newContext({
    baseURL,
    extraHTTPHeaders: { Authorization: `Bearer ${token}` }
  });

  return { authApi, token };
}
