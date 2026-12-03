# Portfolio showcase update — 3 December 2026

Working checkout: `D:\CodexWork\rohit-portfolio`. C: was full during the task; build dependencies and temporary tooling were placed on D:.

Main entry: `src/Portfolio.tsx`, styles: `src/portfolio.css`, project records: `src/data/projects.ts`. The old visual components remain in source for reference, but the production entry no longer imports the model-dependent loading flow. A public browser visit reproduced the old page stalled on its loading overlay. Cloning also exposed a missing Git LFS character model. Content now renders without WebGL or model loading.

The homepage showcases Fitbin, Kart Rush/Rushroom and PackersMoversHub. `/projects` lists all nine supplied projects, preserving the six previous entries, with exactly five project categories and search. Desktop mouse hover opens an unpinned detail preview; moving outside closes it. Clicking opens a pinned dialog. Phone taps open the pinned dialog. Galleries switch the main image, and pinned dialogs support close, Escape, focus trapping and scroll locking.

Real screenshot assets were supplied by the Fitbin and RushRoom chats and captured from the public PackersMoversHub site. Fitbin's phone was unavailable over ADB, so its gallery uses earlier native QA captures with demo data. Rushroom images are historical development captures. Both are labelled accurately in project details. No public Fitbin download was verified, so no install button is published.

Validation: TypeScript + Vite production build passed. Chrome browser checks covered desktop hover opening/leaving, click pinning, mouse leaving while pinned, Escape, phone tap, gallery selection, all nine archive rows, category filter + C++ search and no horizontal overflow at 390px and 430px. No console errors were observed. Existing contact email and social links are preserved; the previous nonfunctional resume placeholder is omitted.

Vercel project: `prj_Zub5GDqAUcQHovRlIN3xCkdn1vFM` (`rohit`). Main URL: https://rohit-omega.vercel.app/ . Production deployment: `dpl_EXuCq5Lo7KYwsH6Xdz4UiZTQSXSC`. Prebuilt static assets were sent using the Vercel API; credentials are held only in session memory. Previous deployment: `dpl_CpMobvCZHUokxpMWpfTUrEgNwTWw`.

Run `pnpm install --frozen-lockfile`, `pnpm build`, or `pnpm dev --port 5174`. `vercel.json` explicitly declares the Vite build for future source deployments and rewrites `/projects` to the app entry.
