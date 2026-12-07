# Shop Price App (CP / SP, Hindi + English)

React + Tailwind (client), Express (API), Turso/SQLite (database), hosted on Vercel.
Anyone with the link can search and see prices. Add / edit / delete needs the owner PIN.

## Run on your computer
```bash
npm i                       # in the main folder (server packages)
npm --prefix client i       # client packages
copy .env.example .env      # Windows. (Mac/Linux: cp)
```
Open `.env`, set `OWNER_PIN` and `JWT_SECRET`. Leave the two TURSO lines empty to use a local file.
```bash
npm run seed                # optional sample products
npm run dev:server          # terminal 1
npm run dev:client          # terminal 2
```
Open http://localhost:5173

## Put it online (free): Turso + Vercel
1. **Turso:** sign up at turso.tech, create a database, copy its URL (`libsql://...`) and create an auth token.
2. Put both in `.env` (`TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`) and run `npm run seed` once to fill the online database (or add products in the Admin page).
3. **GitHub:** upload this folder to a new GitHub repository (`.env` is ignored, so secrets stay private).
4. **Vercel:** New Project -> import the repo. Do not change build settings (`vercel.json` has them).
5. Add Environment Variables in Vercel: `OWNER_PIN`, `JWT_SECRET`, `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`.
6. Deploy. Open the link on the phone and use "Add to Home Screen".
