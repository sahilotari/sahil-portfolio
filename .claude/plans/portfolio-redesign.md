# Plan: ship the portfolio redesign

**Status:** approved on 20 December 2026. Steps 1, 2 and 4 are done. Steps 3, 5 and 6 are still open.
**Design:** [design/README.md](../../design/README.md)

## Background

The design was made as working code in `src/` rather than as a mock-up, so this plan covers what was left after that: fix, polish, commit and publish.

## Step 1: Fix known issues

- [x] **FarmBot picture on tablets.** Its edges are cropped between 561 and 900px. Adjust how the picture fits in `src/index.css` and `src/components/ProjectArt.jsx`.
- [x] **README.** It tells people to search for `TODO`, but none are left. Remove that line, and mention `design/` and the `art` field for project cards.

## Step 2: Prepare for sharing

- [x] **Browser tab icon.** There isn't one. Add `public/favicon.svg`: a blue tile with a white "S", matching the tree's letters.
- [x] **Link preview.** Add title, description and image tags to `index.html`, plus `public/preview.png` (1200 × 630, made from the hero), so links look good on LinkedIn and WhatsApp.
- [x] **Accessibility.** Add a "Skip to content" link and test the whole page using only the keyboard.

## Step 3: Review the content (Sahil)

- [ ] Open all four coding profile links. They were built from usernames and have not been tested.
- [ ] Read the tagline and About text, which were written from the resume and your current role.
- [ ] Answer the questions at the end of this plan.

## Step 4: Commit and push

The work is on the `redesign` branch, so the full change can be reviewed in a pull request before it reaches `main`.

1. Resume content and redesign
2. Tablet fix, tab icon, link preview and keyboard access
3. Deploy workflow
4. Design reference and this plan

The repo is public, so all of this becomes visible to anyone, including the email address.

## Step 5: Publish on GitHub Pages

The deploy workflow is in place, but Pages is not turned on yet.

- [x] Add `.github/workflows/deploy.yml`. On each push to `main` it installs with `npm ci`, builds, and publishes `dist/`.
- [ ] In the GitHub repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**. This must happen before the first deploy.
- [ ] Merge the pull request, which starts the first deploy.

`vite.config.js` already has the right base path.

## Step 6: Check the live site

At https://sahilotari.github.io/sahil-portfolio/

- [ ] The page, font and illustrations load with no console errors.
- [ ] Menu links, project links and all three contact buttons work.
- [ ] The Huffman tree redraws when a name is typed.
- [ ] It looks right on a real phone.
- [ ] The link preview appears when the address is shared.

## Not included

Dark mode, a blog, separate project pages, a contact form, analytics and a custom domain. Any of these can come later.

## Questions for Sahil

1. **Current role:** which city are you based in? The other two roles show a location.
2. **EduTitans:** is there a code or demo link? It is the only project without one.
3. **Resume download:** do you want a button for it? If so, send a PDF without your phone number.
4. **Screenshots:** do you have any of the apps? They could replace the drawings.

None of these block publishing.

## Decided

- The current Morgan Stanley role (August 2024 to present) is added, and the intro now leads with it.
- Experience entries have no descriptions, only company, role, dates, place and technologies.
- Email and LinkedIn are shown. The phone number is not.
