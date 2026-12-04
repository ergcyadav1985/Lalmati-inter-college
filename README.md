# Lalmati Inter College website

A responsive, traditional educational-style static website for Lalmati Inter College.

## Included
- `index.html` – single-page institutional website
- `styles.css` – responsive styling
- `script.js` – mobile navigation and admission enquiry email draft
- `assets/lalmati-logo.png` – generated crest logo (if included)

## Before publishing: important checklist
1. Confirm the exact postal PIN code. The supplied certificate text appears as `22322`; verify whether this is complete.
2. Add the official college phone number and email address in `index.html`.
3. Add the verified email address to `COLLEGE_EMAIL` in `script.js`.
4. Replace the gallery placeholders with actual approved campus photographs.
5. Confirm the school’s exact class range, current UP Board affiliation/recognition details, subjects, facilities, fee information and admission process.
6. Add official documents and mandatory disclosures only after verifying that each document is current and approved for public display.
7. Check the website on mobile and desktop before sharing it publicly.

## Preview locally
Open `index.html` in a browser. Internet access is needed for the Google Fonts and remote hero/about photographs.

## Deploy with GitHub + Netlify
1. Create a GitHub repository, for example `lalmati-inter-college`.
2. Upload the contents of this folder (not the ZIP file) to the repository root.
3. In Netlify, choose **Add new site → Import an existing project**.
4. Connect GitHub and select the repository.
5. For this plain HTML/CSS/JS website, leave Build command blank and set Publish directory to `.` (repository root).
6. Deploy. Netlify will provide a temporary `*.netlify.app` address.
7. Add your purchased custom domain in **Domain management** and follow Netlify's DNS instructions.

## Technical note
The enquiry form uses a `mailto:` draft and does not store or transmit submissions to a database. For a proper online enquiry inbox, connect a form service or implement a backend before launch.
