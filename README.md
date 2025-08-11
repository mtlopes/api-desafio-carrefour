# Desafio de Automação de Testes de API – Banco Carrefour

Projeto em **Playwright (TypeScript)** testando CRUD de usuários com **JWT**. Compatível com a API **ServeRest** (sugerida no enunciado) e ajustável para `/users`.

## Requisitos
- Node.js 18+
- (Opcional) GitHub Actions para CI

## Configuração
1. Clone o repositório.
2. Copie `.env.example` para `.env` e ajuste se necessário:
   - `API_BASE` (ex.: `https://serverest.dev`)
   - `USERS_PATH` (`/usuarios` para ServeRest ou `/users` se seu endpoint usar inglês)
   - `ADMIN_EMAIL` e `ADMIN_PASSWORD` (serão usados para criar/logar um admin)

3. Instale as dependências:
```bash
npm ci
