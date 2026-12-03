# Client-facing work portfolio

Live: https://thatsrohit-work.vercel.app

This preserves the second portfolio's Kanit typography, dark palette, mascot and gradient button. Work comes before the short introduction and service list. No career history, education, resume, personal social accounts or precise home location are shipped here. Contact uses thatsrohitwork@gmail.com.

## Update projects
Edit ../src/data/projects.ts and add screenshots under ../public/projects/. This is the same source catalogue used by the CV. From the repository root run `pnpm --dir work-showcase install --frozen-lockfile`, then `pnpm --dir work-showcase build`. The build syncs the catalogue and project assets. Run `node work-showcase/deploy.mjs` with VERCEL_TOKEN supplied in your environment to publish the existing work project. Credentials must never be committed. Work deployment is explicit; CV uses the existing Git deployment.

Featured work opens a click-only gallery dialog; /projects contains the full archive in five categories. Browser back/forward is supported. Live external projects open in a new tab. Fitbin has no verified public download link.

The former rohit-singh-portfolio-indol.vercel.app domain was removed. The independent CV uses https://thatsrohit-cv.vercel.app; rohit-omega.vercel.app redirects there with HTTP 308.
