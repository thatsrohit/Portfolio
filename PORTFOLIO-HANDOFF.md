# Original portfolio repair — 3 December 2026

User explicitly requires the ORIGINAL portfolio design, not the replacement redesign from the first pass. Original hero, 3D character, purple styling, social rail, career layout, horizontal project presentation and animated tech spheres are restored. Preserve these on future edits.

Working checkout: D:\CodexWork\rohit-portfolio. Repository: thatsrohit/Portfolio. Vercel project prj_Zub5GDqAUcQHovRlIN3xCkdn1vFM; main URL https://rohit-omega.vercel.app/ .

Email throughout the site and the resume copy is thatsrohitwork@gmail.com. User-supplied updated resume is the source for Data Team Lead (June 2026–present, 60–70 members), Data Associate (July 2025–May 2026), internship (April–June 2025), completed BCA (October 2022–August 2025), phone +91 74949 59140 and linkedin.com/in/thatsrohit. Original input PDF was preserved. Public resume is public/resume/Rohit-Singh-Resume.pdf; PDF text and rendered page were verified after changing email.

Original loading flow repaired: intro is bounded to 1.4 seconds independent of the 3D asset. Removed awaited shader compilation before exposing the model. Character loading errors have a nonblocking fallback. Fixed recursive SplitText refresh listeners and resize code that previously killed unrelated scroll triggers. Scene resources and animations clean up when the responsive layout remounts the model.

Project records: src/data/projects.ts. Showcase/archive UI: src/components/ProjectBrowser.tsx. Portal dialogs: src/ProjectDetails.tsx. LATEST user correction: details open ONLY on click/tap. No hover preview, hover timers or pointer-leave closing. Pinned dialogs support manual close/Escape, focus trapping, scroll locking and image galleries. /projects preserves all six old entries and the three supplied featured products, plus Android Utility Applications from the updated resume: ten entries, exactly five categories. Earlier projects without screenshots remain text-first archive rows.

Featured projects: Fitbin, Kart Rush/Rushroom, PackersMoversHub. Four NEW Fitbin screenshots captured 3 December 2026 by the Fitbin chat through on-device Android tests on the physical RMX2170/Android 10 installed app (version 1.0/code 1, updated 27 November). They use isolated demo fixtures; no private photos or health records. Fresh-capture source handoff: C:\Users\iamxh\Documents\Codex\PERSONAL\portfolio-assets\fitbin-fresh\portfolio-handoff.md. Public gallery uses workout planner, training progress, meal logging and hydration reminder. No public APK/Play release was verified. Rushroom images are historical development captures and website/backend health were checked; a new multiplayer match was not run. Packers screenshots are from the live public website.

Python, HTML, JavaScript, CSS, Java, C and C++ added to original tech spheres and readable labels. Mobile uses static labels to avoid downloading the physics bundle. Added SVG label textures rather than missing image paths.

Build: pnpm install --frozen-lockfile; pnpm build. Development: pnpm dev --port 5174. vercel.json declares Vite build/output and /projects rewrites. Credentials are kept only in session memory; never add them to files.

Browser QA completed on restored original design: actual character rendering, working navigation to original horizontal project section, project open/pin, gallery selection, mobile stacked cards/tap dialog, archive category/search and updated contact links. Additional final production verification is recorded in the task response.

Latest social profiles: Instagram thatsrohit_, Twitter/X thatsrohit_, LinkedIn thatsrohit, GitHub thatsrohit. Old Telegram and iamx_yt profile links removed. Fitbin now uses an ImageGen promotional mockup as its thumbnail; see design/IMAGEGEN.md for the exact prompt and asset provenance. Actual device screenshots remain in its gallery.

Latest QA: desktop hover produced zero dialogs; clicking opened one modal; moving away kept it open; gallery switched to the actual workout capture; phone tap opened the modal. Manual close verified. Original character centered and rendered. Updated resume PDF email verified in extracted text and full-page render.

## Follow-up: ThatsEGO, scroll recovery and resume access

ThatsEGO is now the fourth featured project and appears in the Websites archive category: eleven total projects, still exactly five categories. Nine user-provided screenshots are preserved in design/thatsego and optimized under public/projects. Verified site content and Firebase script references support the stack description. Public source links: https://thatsego.com/ and https://thatsego.com/about .

Reproduced the user's actual scroll lock: opening/closing a project dialog cleared the inline overflow-y:auto via an empty overflow shorthand, exposing the old body overflow:hidden rule. After close the computed body overflow was hidden and wheel scrolling could not leave the project section. Fixed by saving/restoring overflowX and overflowY separately and making the default body vertically scrollable. Focus restoration uses preventScroll.

Replaced the project section's document pin with a native horizontal track and Previous/Next controls. It keeps the original alternating card presentation, stacks on mobile, and never consumes vertical wheel input. Removed 50000vw decorative pseudo-elements from the native track to avoid excessive horizontal scroll extents. Smooth scrolling uses normal speed with a shorter easing delay.

Regression verified in Chrome: open fourth project → select gallery image → close → computed overflow-y is auto; wheel scroll reaches the contact footer. The track reaches its exact end and disables Next. Mobile at 390px: Escape closes, scrolling remains enabled, no horizontal page overflow, archive search finds ThatsEGO. Updated resume text was checked for the new email and Team Lead role; both the original resume rail and an explicit Download updated resume action in Contact point to the updated PDF with a version query.

Final scroll hardening: removed ScrollSmoother initialization and transformed-wrapper scrolling after observing native focus/scrollIntoView position jumps during production QA. Vertical navigation now uses native browser scrolling, while the original character and section ScrollTrigger animations remain. Local regression repeated with the fourth card: modal opens, closes, body overflow-y returns to auto, vertical wheel reaches the contact footer exactly, wrapper transform is none, and browser console has no errors.


## 3 December 2026: separate client showcase and CV domains
CV canonical domain: https://thatsrohit-cv.vercel.app. Omega uses Vercel domain HTTP 308 redirect, preserving path/query. Work project prj_oGAzAgbJXfKB5p9mzPMJREuDYfKH uses https://thatsrohit-work.vercel.app. Removed former work domain rohit-singh-portfolio-indol.vercel.app. Source in work-showcase/, preserving its existing mascot and Kanit direction. Shared catalogue/assets sync on work build; see work-showcase/README.md. Work shows all eleven projects, four featured, five categories; omits CV/personal socials/history and uses work email only. Work deployments explicit via environment-token script; existing CV Git deployment remains.

User correction: work showcase restores ORIGINAL overlapping sticky ProjectsSection from the second source immediately after mascot. Five explicit demo layers await user-supplied live-project code (work-showcase/src/data/live-projects.ts). Grid moved to last content section before contact. Work gallery now only screenshot-backed websites/browser experiences and Android apps (4 items); no bots, CLI tools or screenshot-free entries. CV unchanged.

Work top cards now: 01 Premium Hotel (https://premium-hotel.vercel.app/), 02 ThatsEGO, 03 Fitbin. 04/05 demo unchanged. Work-only premium-hotel metadata in work-showcase/src/data/showcase-projects.ts; main CV catalogue unchanged. Real hotel homepage/rooms captured from public live site. Generated product mockups in public/showcase use portrait phone/landscape desktop variants; actual screenshot galleries are separate. Fitbin has gallery button only, no invented download URL.

4 December user correction: premium-hotel.vercel.app was NOT theirs. Removed current incorrect hotel record/public imagery. Work card 1 is The Mussoorie House at https://hoteldemos.vercel.app/, with actual homepage/rooms/dining captures. Card 4 Your Brand Hotel at https://yourbrandhotel.vercel.app/, actual homepage/listing/details. Card 5 demo unchanged. Removed visible AI presentation mockup badge at explicit user request; image alt text retains provenance. Fitbin left landscape previews use top-aligned cover crops for readability; modal originals unchanged.

4 December shape correction: top cards must keep square left images and portrait right main image on BOTH desktop and mobile. Removed desktop landscape picture source switches. Generated square UI presentation mockups for four populated projects, plus portrait mockups for both corrected hotels. Real screenshot modal galleries unchanged. Slot 5 demo uses matching square/portrait layout.

4 December domain update: user requested https://thatsrohit.vercel.app as the work portfolio domain. Retired thatsrohit-work.vercel.app; CV domain remains thatsrohit-cv.vercel.app. Work project ID unchanged. Updated canonical/Open Graph metadata.

Latest user correction: square-left/portrait-right top-card layout was intended ONLY for phones. Scoped to max-width:767px. Tablet/desktop min-width:768px restore original full-width 5fr/7fr, 160px/200px row landscape layout, using previous desktop screenshot/wide mockup assets from desktopImages. Mobile assets/layout unchanged.

Desktop polish: generated dedicated ultrawide left images for all four top project cards and a new Fitbin desktop main with workout/progress on separate Android phones. Wide images fill desktop/tablet slots, mobile sources and shapes unchanged. Main website previews have a slight cover crop; Fitbin main contains full devices. Card 5 now Your project could be next, with Book a discovery call CTA opening a focus-trapped, validated call-request dialog. It opens a prefilled email for sending; call confirmation by reply, no fake booking success. Gallery six-project grid unchanged.
