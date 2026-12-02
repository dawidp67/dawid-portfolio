# Portfolio

A home-screen style portfolio. Plain HTML, CSS and JavaScript: no build step.
Fonts: Funnel Display and Funnel Sans (SIL Open Font License), self-hosted in `assets/fonts`.
Icon and card corners are squircles: icons use `assets/squircle.svg` as a mask everywhere; cards use CSS `corner-shape: squircle` in Chrome and Edge and fall back to normal rounded corners in Safari and Firefox.

## Run it locally
Open `index.html` in a browser, or for the real thing run `npx serve .` in this folder.

## Edit content
Everything (projects, stats, release notes, about, dock links) lives at the top of `app.js` in `APPS` and `DOCK`.
The home screen, app pages and list view all render from it.

## TODO before going live
- [ ] Add `resume.pdf` to this folder and set `RESUME_URL = "resume.pdf"`
- [ ] Double-check every date and fact in the Changelog
- [ ] Studio: swap the share-card image for real App Store screenshots
- [ ] StopBy: fill in the TODOs in `app.js` (pitch, platform, stack, sections) and the "Now building" line in `index.html`, then give it a real icon
- [ ] PickyUp: add screenshots (the icon in `assets/icons/pickyup.svg` was made for the site; `pickyup.png` is the old placeholder and can be deleted)
- [ ] Optional: official Apple bezels on project pages. Use them unmodified (no tilt, shadow, animation or text over them), per Apple's marketing guidelines.

## Deploy
Push to a GitHub repo and import it on Vercel (framework preset: Other). No build command.
Deep links work: `/#/studio`, `/#/grader`, `/#/changelog`.
