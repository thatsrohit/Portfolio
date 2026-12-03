# Client-facing work portfolio

Live: https://thatsrohit.vercel.app

This preserves the second portfolio's Kanit typography, dark palette, mascot and gradient button. The original overlapping live-project cards follow the mascot, with The Mussoorie House, ThatsEGO and Fitbin in slots 1–3; slot 4 is Your Brand Hotel; slot 5 remains a demo. The screenshot gallery comes after the introduction and services, just before contact. No career history, education, resume, personal social accounts or precise home location are shipped here. Contact uses thatsrohitwork@gmail.com.

## Update projects
Edit ../src/data/projects.ts and add screenshots under ../public/projects/. This is the same source catalogue used by the CV. From the repository root run `pnpm --dir work-showcase install --frozen-lockfile`, then `pnpm --dir work-showcase build`. The build syncs the catalogue and project assets. Run `node work-showcase/deploy.mjs` with VERCEL_TOKEN supplied in your environment to publish the existing work project. Credentials must never be committed. Work deployment is explicit; CV uses the existing Git deployment.

Only websites/browser experiences and Android apps with screenshots appear in the work gallery. /projects opens that gallery. The CV keeps its full independent archive. Gallery projects open click-only dialogs. Edit src/data/live-projects.ts and components/ProjectsSection.tsx to replace the five demo layers with supplied project implementations. Live external projects open in a new tab. Fitbin has no verified public download link.

The former rohit-singh-portfolio-indol.vercel.app domain was removed. The independent CV uses https://thatsrohit-cv.vercel.app; rohit-omega.vercel.app redirects there with HTTP 308.

Cards use responsive generated presentation mockups (portrait on phone, landscape on desktop) with actual screenshots alongside. Live website links are separate from click-only galleries. Fitbin opens its gallery because there is no verified public release URL. Both hotel sites are demonstrations; no real booking claims. Built-in image generation prompts and source PNGs are preserved in design/. Assets ship from public/showcase/.

Correction 4 December: hoteldemos.vercel.app is the user-owned first hotel project; premium-hotel.vercel.app belonged to someone else and is removed from the showcase along with its current assets. Slot 4 uses yourbrandhotel.vercel.app. Hotel cards use actual live website captures. The visible mockup badge is removed. Fitbin left previews fill landscape frames with detail crops while full screenshots remain in the modal.

Top-card composition is now fixed at two square previews on the left and a portrait panel on the right on every screen size. There are no landscape source switches. New generated square mockups and hotel portrait mockups are stored under public/showcase. Actual screenshot galleries stay separate. Slot 5 remains a demo with the same geometry.

Latest correction: square-left/portrait-right panels and generated square assets apply ONLY below 768px. Tablet/desktop (768px+) restore the full-width 5:7 landscape composition and previous wide screenshot/mockup sources via desktopImages. Do not apply the phone composition globally.

Desktop left panels now use dedicated wide generated visuals (top around 2.8:1, bottom around 2.2:1) and fill their frames. Fitbin has a new two-screen main presentation; phone assets remain unchanged. Card 5 is a client CTA, not a fake project. Its discovery-call form prepares an email to thatsrohitwork@gmail.com with name, project idea and preferred time/timezone. It does not claim to reserve a calendar slot; confirmation happens by email. No backend or appointment provider was configured.
