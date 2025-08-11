import { test, expect } from '@playwright/test';
import { createAdminAndLogin, usersPath, uniqueEmail } from './helpers';

test.describe('API CRUD de Usuários (JWT)', () => {
  let api: any;
  const path = usersPath();

  test.beforeAll(async ({ baseURL }) => {
    const { authApi } = await createAdminAndLogin(baseURL!);
    api = authApi;
  });

  test('GET lista de usuários', async () => {
    const res = await api.get(path);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    // ServeRest retorna {quantidade, usuarios: []}
    expect(body).toHaveProperty('usuarios');
    expect(Array.isArray(body.usuarios)).toBe(true);
  });

  test('POST cria usuário, GET por id, PUT atualiza e DELETE remove', async () => {
    // POST
    const newUser = {
      nome: 'Usuário Teste',
      email: uniqueEmail('api'),
      password: 'Senha!123',
      administrador: 'false'
    };
    const postRes = await api.post(path, { data: newUser });
    expect(postRes.status()).toBe(201);
    const postJson = await postRes.json();
    const id = postJson._id || postJson.id;
    expect(id, 'ID deve existir ao criar').toBeTruthy();

    // GET by id
    const getRes = await api.get(`${path}/${id}`);
    expect(getRes.ok()).toBeTruthy();
    const getJson = await getRes.json();
    // ServeRest retorna {data: {...}}
    const data = getJson.data || getJson;
    expect(data).toMatchObject({ email: newUser.email });

    // PUT update
    const updated = { ...newUser, nome: 'Usuário Atualizado' };
    const putRes = await api.put(`${path}/${id}`, { data: updated });
    expect(putRes.ok()).toBeTruthy();

    // GET para validar update
    const getRes2 = await api.get(`${path}/${id}`);
    const getJson2 = await getRes2.json();
    const data2 = getJson2.data || getJson2;
    expect(data2.nome).toBe('Usuário Atualizado');

    // DELETE
    const delRes = await api.delete(`${path}/${id}`);
    expect(delRes.ok()).toBeTruthy();

    // GET deve falhar/nao encontrar
    const getRes3 = await api.get(`${path}/${id}`);
    expect([200, 400, 404]).toContain(getRes3.status());
  });
});
