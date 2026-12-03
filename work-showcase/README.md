# Client-facing work portfolio

Live: https://thatsrohit-work.vercel.app

This preserves the second portfolio's Kanit typography, dark palette, mascot and gradient button. The original overlapping live-project cards follow the mascot, with Premium Hotel, ThatsEGO and Fitbin in slots 1–3; slots 4–5 remain demos. The screenshot gallery comes after the introduction and services, just before contact. No career history, education, resume, personal social accounts or precise home location are shipped here. Contact uses thatsrohitwork@gmail.com.

## Update projects
Edit ../src/data/projects.ts and add screenshots under ../public/projects/. This is the same source catalogue used by the CV. From the repository root run `pnpm --dir work-showcase install --frozen-lockfile`, then `pnpm --dir work-showcase build`. The build syncs the catalogue and project assets. Run `node work-showcase/deploy.mjs` with VERCEL_TOKEN supplied in your environment to publish the existing work project. Credentials must never be committed. Work deployment is explicit; CV uses the existing Git deployment.

Only websites/browser experiences and Android apps with screenshots appear in the work gallery. /projects opens that gallery. The CV keeps its full independent archive. Gallery projects open click-only dialogs. Edit src/data/live-projects.ts and components/ProjectsSection.tsx to replace the five demo layers with supplied project implementations. Live external projects open in a new tab. Fitbin has no verified public download link.

The former rohit-singh-portfolio-indol.vercel.app domain was removed. The independent CV uses https://thatsrohit-cv.vercel.app; rohit-omega.vercel.app redirects there with HTTP 308.

Cards use responsive generated presentation mockups (portrait on phone, landscape on desktop) with actual screenshots alongside. Live website links are separate from click-only galleries. Fitbin opens its gallery because there is no verified public release URL. Premium Hotel is a website demo; no real booking claims. Built-in image generation prompts and source PNGs are preserved in design/. Assets ship from public/showcase/.
