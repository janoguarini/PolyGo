# Entorno de desarrollo local (sin producción)

Todo corre en esta PC y el teléfono entra por el wifi. No usa ninguna clave ni dato de producción.

| Pieza              | Qué es                                                                  | Puerto                     |
| ------------------ | ----------------------------------------------------------------------- | -------------------------- |
| Base               | PostgreSQL 17 propio, con las migraciones y los cursos                  | 55432 (sólo esta PC)       |
| Reglas y consultas | PostgREST, el mismo de Supabase                                         | 54331 (sólo esta PC)       |
| Funciones          | `supabase/functions/*` en Deno                                          | 54341–54343 (sólo esta PC) |
| Entrada            | `gateway.mjs`: cuentas, base, funciones, audios y control de desarrollo | 54321 (wifi)               |
| Ranked             | `server/`                                                               | 3001 (wifi)                |
| App                | Expo                                                                    | 8081 (wifi)                |

El inicio de sesión (`/auth/v1`) es una versión mínima, sólo con email y contraseña: sin Google, Apple
ni correos. El resto es lo mismo que producción.

Los programas, la base y las claves locales viven fuera del repo (`POLYGO_DEV_HOME`, por defecto
`../Polygo-dev-local`).

Si un puerto está ocupado por otro programa, se cambia en `ports.json`, en esa misma carpeta: `{ "gateway": 54421 }`.

```bash
node tools/dev-local/start.mjs          # levanta todo y la app
node tools/dev-local/start.mjs --no-app # sólo el servidor
node tools/dev-local/accounts.mjs       # vuelve a crear las cuentas de prueba
```

Pasar al día siguiente: no cambia la hora de nada. Corre un día hacia atrás todo lo que hizo esa cuenta
(`dev.next_day`), que para la base es lo mismo.
