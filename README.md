# Calculadora

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com)

## Ejecucion

### Desarrollo local

```bash
pnpm install
pnpm dev
```

### Docker Compose

```bash
docker compose up --build
```

**Ejecución:** `http://localhost:8080` 

## Stack

- React 19
- TypeScript
- Vite
- Vitest
- ESLint
- Docker + Nginx

## Estructura del proyecto

```text
src/
	App.tsx
	main.tsx
	index.css
	components/
		Button.tsx
		Calculator.tsx
		Display.tsx
		Keypad.tsx
	hooks/
		useCalculator.ts
	__tests__/
		setup.ts
		useCalculator.test.ts
public/
Dockerfile
docker-compose.yml
nginx.conf
```

