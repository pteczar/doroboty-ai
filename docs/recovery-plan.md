# Recovery plan

The app is a static frontend with no server data. Users' data lives only in their own browser, so recovery means restoring a working build.

**Owner:** Przemysław Teczar (to be confirmed in the readiness report).

1. **Roll back at the host.** In the Netlify or Vercel dashboard open Deploys, pick the last deployment that passed the [smoke plan](smoke-plan.md) and publish it again. Nothing is migrated, so stored browser data stays readable (the saved state version is unchanged and new fields are optional).
2. **Rebuild from Git** when the host has no good deployment: `git checkout <last good commit>`, use Node 24 (`.nvmrc`), then `npm ci && npm run build`, and deploy the `dist/` folder.
3. **Verify** with the smoke plan before telling anyone the link works.
4. **Take the page down** if the cause is unclear: disable the site or deploy a static "back soon" page, then investigate.
5. **Record** what happened and the fix in `3-Projects/doroboty-ai/log.md`.

A user whose browser data is damaged can clear the site data for the address; the app reseeds the synthetic examples.
