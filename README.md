# Invitae landing

Public landing page: what Invitae is, demos of the invitation designs with mock data, and account signup.

```bash
yarn install
yarn dev     # http://localhost:8096
yarn test
```

- **Demos** (`/demo/<id>`) embed the templates app in an iframe using its live-preview contract (`invitae:preview-ready` / `invitae:preview-draft`), sending the mock invitation from `src/mocks/`. No event in the database is needed. The templates app must be running.
- **Signup** calls `POST /auth/register`; the API emails the confirmation link and blocks login until it is opened. `POST /auth/resend-verification` resends it.
- Configuration: see `env.example`. `.env.production` holds the deployed URLs used by `next build`. In production the landing origin must be added to the API's `CORS_EXTRA_ORIGINS`.
