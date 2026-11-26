# Ohad Goldman — personal website

A responsive, offline-ready personal site made with plain HTML, CSS, and JavaScript. No Node, npm, dependencies, server, or build step. All text is in `index.html`; images and styles are local. Fonts are built into your computer, so you do not need any font files.

## 1. Open the website on your computer

1. Open this project folder in Finder (Mac) or File Explorer (Windows).
2. Double-click `index.html`. It opens in your default browser. If it opens in an editor, right-click it and choose **Open With** → your browser.
3. Keep `styles.css`, `script.js`, and the `images` folder beside `index.html`. Moving only the HTML file will break its styles and pictures.
4. Disconnect from the internet and refresh to try it offline. The page needs no network access. Sending an email and visiting GitHub or Netlify require an internet connection and, for email links, a configured email app.

After editing a file, save it and refresh the browser to see the result.

## 2. Push the project to a new GitHub repository

### Beginner-friendly method: GitHub in your browser

1. Sign in at [GitHub](https://github.com).
2. Use the **+** menu → **New repository**. Choose a name such as `ohad-personal-site`.
3. Choose public or private. Your deployed Netlify website will be publicly accessible even if you use a private repository.
4. Leave the options to add a README, license, and `.gitignore` unchecked: this project already has its own README. Click **Create repository**.
5. On the empty repository page, click **uploading an existing file**. In some views, use **Add file** → **Upload files**.
6. Drag `index.html`, `styles.css`, `script.js`, `README.md`, and the entire `images` folder from your computer into the upload area. Drag the contents of the project folder, not the enclosing `AI Lecture` folder. Keep the `images/` folder structure intact.
7. Enter a commit message such as `Add personal website`, then click **Commit changes**.
8. Confirm `index.html` is visible at the top level of your repository and the SVG files are inside `images/`.

For later changes, upload the changed files to the same paths and commit again. For images, open the repository's `images` folder before uploading replacements there.

### Optional: push from Terminal with Git

If Git is installed, create the empty GitHub repository as above, then open Terminal in this project folder and run these commands one at a time. Replace `YOUR_USERNAME` and the repository name with your actual values:

```sh
git init
git add index.html styles.css script.js README.md images
git commit -m "Add personal website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ohad-personal-site.git
git push -u origin main
```

GitHub may ask you to authenticate through your browser or credential manager. Do not put passwords or tokens in these files. If `origin` already exists, inspect it with `git remote -v` before changing anything.

For subsequent updates:

```sh
git add index.html styles.css script.js README.md images
git commit -m "Update personal website"
git push
```

## 3. Deploy on Netlify with automatic updates

1. Create or sign in to your [Netlify account](https://app.netlify.com).
2. From your team's Projects page, select **Add new project** → **Import an existing project** (some screens call this **Import a Git repository**).
3. Choose **GitHub**, authorize access, and select your new repository. If prompted, grant access only to the repository you want to deploy.
4. Use these settings:

   | Setting | Value |
   | --- | --- |
   | Production branch | `main` (or the branch that holds your files) |
   | Base directory | Leave empty — repository root |
   | Framework preset, if shown | None / Other |
   | Build command | **Leave empty** |
   | Publish directory | **`.`** — a single dot means the repository root |

5. Leave environment variables and any dependency settings empty. This site needs none. No `netlify.toml` or other configuration file is required.
6. Select **Deploy project** (the button wording may vary).
7. Once deployment finishes, open the assigned `https://…netlify.app` address and test it on your phone.
8. Every future commit/push to your production branch will trigger an automatic deployment. Browser uploads committed to that branch also trigger deployment. Check the **Deploys** page for progress.

If you see a missing-page error, check that `index.html` is in the repository root and the publish directory is `.`. Do not use `dist`, `build`, or `/images`.

These settings follow Netlify's [repository import guide](https://docs.netlify.com/manage/projects/add-new-project/) and [build configuration reference](https://docs.netlify.com/build/configure-builds/overview/).

## 4. Edit your text and images

Use a plain-text editor, such as Visual Studio Code. On Mac, use TextEdit's plain-text mode if you use TextEdit. Do not edit HTML in Word or save it as rich text.

### Text: `index.html`

Search for the visible text and replace it. Comments beginning with `EDIT` or `IMAGE SWAP` mark the main customization points.

- **Hero:** name, tagline, short introduction, and button text.
- **About:** the biography now reflects your CV. Edit it as your background evolves.
- **Skills:** edit the Financial modeling and Due diligence tags.
- **Project:** add your actual role, a short description, and approved details. The illustration is explicitly a placeholder. No role, client, location, or project outcome has been invented.
- **Project link:** because no project URL was supplied, “Ask about this project” opens an email. Once you have a URL, replace that link's `href`, visible text, and `aria-label`. A local case study can use a relative path such as `project.html`; an external case study needs its full HTTPS address and will require internet access.
- **Experience & education:** the CV-based entries include INSEAD (MBA candidate, July 2027), OPC Energy, Beta Finance, your production business, and Reichman University. Copy a `career-entry` block to add a role.
- **Contact:** update the visible email and both `mailto:` links (contact and project). The copy button reads its address from the contact link automatically. The footer year updates when JavaScript runs.
- **SEO:** edit the `<title>`, description, Open Graph title/description, and author near the top of the file.

### Images: `images/`

Included images are original, local SVG illustrations; no external photo service is used.

- `Profile Picture.jpeg`: your current hero portrait. Update its image source, dimensions, and alt text when replacing it.
- `perspective.svg`: unused original abstract illustration, kept as an optional alternative. Replace it with your portrait or another image, then update the hero `<img src="images/your-photo.jpg">`, `alt`, `width`, and `height` in `index.html`. Update the caption too. The layout crops the image to fit.
- `power-plant-placeholder.svg`: illustrated project placeholder. Add your photo as `images/power-plant.jpg`, change the project's `src` to `images/power-plant.jpg`, write accurate `alt` text, and update or remove the placeholder caption. The project frame crops the photo; adjust `object-position` in CSS if needed.
- `favicon.svg`: small browser-tab icon. Replace with your own SVG or update the favicon link to a local PNG.

Use short lowercase filenames with hyphens, match capitalization exactly, and keep file sizes small. For decorative images, use `alt=""`; for meaningful photos, describe what is actually shown. Keep images you have permission to publish. There are no missing image files to fill before the site works.

### Social sharing after deployment

Basic Open Graph title, description, and type are already included. There is intentionally no invented site URL or externally hosted image. Once you know your public address, add these inside `<head>` for a richer preview:

```html
<meta property="og:url" content="https://YOUR-SITE.netlify.app/">
<meta property="og:image" content="https://YOUR-SITE.netlify.app/images/social-preview.jpg">
<meta property="og:image:alt" content="Ohad Goldman — Enthusiast Finance Guy">
<meta name="twitter:card" content="summary_large_image">
```

Replace the existing `twitter:card` tag rather than adding a second one. Supply your own 1200 × 630 JPEG or PNG at `images/social-preview.jpg`. A PNG/JPEG is more widely supported by social platforms than SVG. Social crawlers require absolute public HTTPS URLs for these two metadata values, so adding them is the only exception to the site's relative file paths. You can leave them out to keep all asset paths relative; the site and its basic text metadata still work. Social previews cannot be fetched from a local, offline file.

### Appearance: `styles.css`

The color variables at the top control paper, text, borders, green accents, and the contact panel. Dark-mode overrides are directly below. Keep text contrast readable when changing them. Typography uses system sans-serif and Georgia/Times serif fonts.

### Behavior: `script.js`

Includes a System → Light → Dark theme switch, optional saved theme preference, subtle scroll reveals, email copying, and the current footer year. Theme preference saving and clipboard access depend on browser permissions; failure is handled gracefully on local files. The theme follows your system until you select an override. Select **Auto** again to return to the system preference.

The navigation and all content work without JavaScript. Reduced-motion preferences disable smooth scrolling and animations. Copying falls back to a local-file-compatible method, and gives manual-copy instructions if the browser blocks both methods. Email uses your email app; there is no form or backend storing messages.

## Files

```text
index.html
styles.css
script.js
README.md
images/
  Profile Picture.jpeg
  favicon.svg
  perspective.svg
  power-plant-placeholder.svg
```

Before publishing, replace the marked placeholders, verify the email address, and check the page with keyboard Tab navigation, a narrow mobile window, and both light/dark themes. Your email address will be visible on the public site.

## CV update

The biography, experience, education, and interests are based on the CV supplied in November 2026. Your original CV stays local and is excluded from Git by `.gitignore`; there is no download link. Do not drag it into a GitHub browser upload or include it in a manual Netlify folder upload. A root publish directory serves any uploaded files, even unlinked PDFs. The portrait is part of the public website.

The 850 MW project remains identified separately: the CV does not identify which financing corresponds to that exact project, so its description does not attribute a specific deal value to it. The LinkedIn link requires internet access; the site itself continues to work offline.

## Portfolio article links

“Projects in the news” in `index.html` contains linked Calcalist coverage of the OPC Hadera expansion (3 June 2026) and Globes coverage of Kesem’s financial close (11 December 2025). Summaries describe the projects as reported; they do not attribute specific responsibilities to Ohad beyond the experience already supplied in his CV. Edit each `press-card` to update its summary, publication date, or URL. External articles are in Hebrew and need an internet connection; the summaries remain available offline. No publisher images or embedded content are loaded.

A third portfolio card links to TheMarker’s 1 December 2024 report, republished by Generation Capital, on Discount Bank’s NIS 450 million credit facilities for the Dekel Daya organic-waste treatment and electricity-generation project. The summary reports project facts without assigning a specific personal role.

## Midnight / ember redesign

The design uses charcoal gradient panels, rounded corners, orange highlights, a connecting chapter line, and a monochrome portrait rendered through CSS. Dark is the initial theme; the theme button cycles Dark → Auto (system) → Light. The OS light/dark preference applies in Auto mode. Theme preferences use a new local-storage key, `ohad-ember-theme`.

Sections reveal on scroll, with staggered portfolio cards and active navigation. Reduced-motion settings disable motion. No animation library, remote font, or network dependency is used. Edit the color variables at the start of `styles.css` to customize this design.

## Persistent contact header

The sticky header keeps WhatsApp and email actions visible while scrolling, including on mobile. WhatsApp uses the Israeli mobile number supplied in the CV (`+972 52 515 7979`); edit `https://wa.me/972525157979` in `index.html` if you prefer another number. Email uses `mailto:Ohador98@gmail.com`. WhatsApp requires internet access. Section order is About → Experience & education → Selected portfolio → Contact.
