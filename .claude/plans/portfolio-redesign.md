# Plan: ship the portfolio redesign

**Status:** complete. The site has been live since 20 December 2026.
**Site:** https://sahilotari.github.io/sahil-portfolio/
**Pull request:** [#1](https://github.com/sahilotari/sahil-portfolio/pull/1), merged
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

- [x] Open all four coding profile links. Checked by Sahil.
- [x] Read the tagline and About text, which were written from the resume and your current role.
- [x] Confirm the city for the current role: Mumbai.

## Step 4: Commit and push

Done. The work was committed to the `redesign` branch and merged into `main` through pull request #1.

1. Resume content and redesign
2. Tablet fix, tab icon, link preview and keyboard access
3. Deploy workflow
4. Design reference and this plan

The repo is public, so all of this is visible to anyone, including the email address.

## Step 5: Publish on GitHub Pages

Done. The first deploy failed because the pull request was merged before Pages was turned on. Re-running it after changing the setting worked. Every push to `main` now publishes automatically.

- [x] Add `.github/workflows/deploy.yml`. On each push to `main` it installs with `npm ci`, builds, and publishes `dist/`.
- [x] In the GitHub repo, set **Settings → Pages → Source** to **GitHub Actions**.
- [x] Merge the pull request.

`vite.config.js` already has the right base path.

## Step 6: Check the live site

At https://sahilotari.github.io/sahil-portfolio/

- [x] The page, font and illustrations load with no console errors.
- [x] Menu links, project links and the GitHub button work.
- [x] The LinkedIn and email buttons open the right place.
- [x] The Huffman tree redraws when a name is typed.
- [x] It looks right on a real phone.
- [x] The link preview appears when the address is shared. The image itself is online.

## Not included

Dark mode, a blog, separate project pages, a contact form, analytics and a custom domain. Any of these can come later.

## Ideas for later

- A code or demo link for EduTitans, the only project without one.
- A resume download button. The PDF should leave out the phone number.
- Real app screenshots in place of the project drawings.

## Decided

- The current Morgan Stanley role (August 2024 to present) is added, and the intro now leads with it.
- Experience entries have no descriptions, only company, role, dates, place and technologies.
- Email and LinkedIn are shown. The phone number is not.
