# Original portfolio repair — 3 December 2026

User explicitly requires the ORIGINAL portfolio design, not the replacement redesign from the first pass. Original hero, 3D character, purple styling, social rail, career layout, horizontal project presentation and animated tech spheres are restored. Preserve these on future edits.

Working checkout: D:\CodexWork\rohit-portfolio. Repository: IAMX-YT/Portfolio. Vercel project prj_Zub5GDqAUcQHovRlIN3xCkdn1vFM; main URL https://rohit-omega.vercel.app/ .

Email throughout the site and the resume copy is thatsrohitwork@gmail.com. User-supplied updated resume is the source for Data Team Lead (June 2026–present, 60–70 members), Data Associate (July 2025–May 2026), internship (April–June 2025), completed BCA (October 2022–August 2025), phone +91 74949 59140 and linkedin.com/in/thatsrohit. Original input PDF was preserved. Public resume is public/resume/Rohit-Singh-Resume.pdf; PDF text and rendered page were verified after changing email.

Original loading flow repaired: intro is bounded to 1.4 seconds independent of the 3D asset. Removed awaited shader compilation before exposing the model. Character loading errors have a nonblocking fallback. Fixed recursive SplitText refresh listeners and resize code that previously killed unrelated scroll triggers. Scene resources and animations clean up when the responsive layout remounts the model.

Project records: src/data/projects.ts. Showcase/archive UI: src/components/ProjectBrowser.tsx. Portal dialogs: src/ProjectDetails.tsx. User requested desktop hover preview that closes outside the frame, click pinning, and mobile tap-to-open. Pinned dialogs support manual close/Escape, focus trapping, scroll locking and image galleries. /projects preserves all six old entries and the three supplied featured products, plus Android Utility Applications from the updated resume: ten entries, exactly five categories. Earlier projects without screenshots remain text-first archive rows.

Featured projects: Fitbin, Kart Rush/Rushroom, PackersMoversHub. Four NEW Fitbin screenshots captured 3 December 2026 by the Fitbin chat through on-device Android tests on the physical RMX2170/Android 10 installed app (version 1.0/code 1, updated 27 November). They use isolated demo fixtures; no private photos or health records. Fresh-capture source handoff: C:\Users\iamxh\Documents\Codex\PERSONAL\portfolio-assets\fitbin-fresh\portfolio-handoff.md. Public gallery uses workout planner, training progress, meal logging and hydration reminder. No public APK/Play release was verified. Rushroom images are historical development captures and website/backend health were checked; a new multiplayer match was not run. Packers screenshots are from the live public website.

Python, HTML, JavaScript, CSS, Java, C and C++ added to original tech spheres and readable labels. Mobile uses static labels to avoid downloading the physics bundle. Added SVG label textures rather than missing image paths.

Build: pnpm install --frozen-lockfile; pnpm build. Development: pnpm dev --port 5174. vercel.json declares Vite build/output and /projects rewrites. Credentials are kept only in session memory; never add them to files.

Browser QA completed on restored original design: actual character rendering, working navigation to original horizontal project section, project open/pin, gallery selection, mobile stacked cards/tap dialog, archive category/search and updated contact links. Additional final production verification is recorded in the task response.
