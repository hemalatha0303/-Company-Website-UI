# Covenant Infra Projects LLP

This project is the company website for Covenant Infra Projects LLP, a construction and structural steel business in Hyderabad. Visitors can explore services, meet the designated partners, read testimonials and request a quote.

The site uses Next.js 15, React 19, TypeScript and Tailwind CSS 4. The quote form prepares a message for WhatsApp or email. The visitor sends it from their own app. No database, API keys or environment file are required.

## Run the website on Windows

1. Install [Node.js 24 LTS](https://nodejs.org/en/download) with npm. Reopen PowerShell after installation.
2. Open the project folder containing `package.json`. On this computer, run the following commands in PowerShell.

```powershell
cd "$HOME\project-new"
npm ci
npm run dev
```

3. Open [localhost:3000](http://localhost:3000). If that port is busy, use the Local address printed in the terminal.
4. Keep PowerShell open while using the site. Press Ctrl+C to stop it.

For later sessions, run `npm run dev` from the same folder. Repeat `npm ci` after downloading a fresh copy or changing the lockfile. If PowerShell blocks npm scripts, use `npm.cmd` and `npx.cmd` in place of `npm` and `npx`.

### Check the production version locally

Stop the development server, then run each command in order. Fix any errors before continuing. The build needs internet access to fetch Google Fonts.

```powershell
npm run lint
npm run build
npm start
```

Open the local address again to check the production build. Press Ctrl+C when finished.

## What to edit before publishing

| Content | File |
| --- | --- |
| Home page | `app/page.tsx` |
| Services | `lib/services.ts` |
| Company details, website address and partner photos | `lib/company.ts` |
| Designated partner cards | `app/about/page.tsx` |
| Four sample testimonials | `app/testimonials/page.tsx` |
| Navigation | `components/Header.tsx` |
| Quote request | `components/QuoteForm.tsx` |

- Replace the fictional testimonials with approved client feedback before removing the example notice.
- Save each portrait in `public/images/`. For example, set the matching partner's `photo` field to `"/images/david.jpg"` for `public/images/david.jpg`. An empty field displays initials.
- Verify the phone, WhatsApp number, email and website domain. The website address in the code does not connect a custom domain to Vercel.

## Publish on Vercel

Choose one method. Run the commands from the same project folder used above.

### 1. Upload to GitHub, then deploy through Vercel

Use this method for automatic deployments when you push changes.

1. Install [Git for Windows](https://git-scm.com/downloads/win) and sign in to [GitHub](https://github.com).
2. [Create an empty GitHub repository](https://github.com/new) called `project-new`. You can make it private. Leave the README, license and .gitignore options unchecked.
3. This folder already has Git initialized. Stage the website files and review the list before committing. Keep passwords and private files out of Git.

```powershell
git add README.md app components lib public package.json package-lock.json
git status
git commit -m "Prepare Covenant Infra website for deployment"
```

4. Replace `YOUR-USERNAME` with your GitHub username. This checkout uses the `master` branch and has no remote configured yet. Run the remote command only once.

```powershell
git remote add origin https://github.com/YOUR-USERNAME/project-new.git
git push -u origin master
```

5. Sign in to [Vercel](https://vercel.com/new), connect GitHub and allow access to the repository. Select **Import** beside `project-new`.
6. Confirm the **Next.js** preset and leave the root directory at the repository root. Keep the default build and output settings. Click **Deploy**.
7. Open the generated URL and check the pages and quote form. Confirm that Vercel uses `master` as the production branch.

For future updates, stage the files you changed, commit and push. For example, after editing testimonials, run the following commands.

```powershell
git add app/testimonials/page.tsx
git commit -m "Update client testimonials"
git push
```

See [GitHub's local project guide](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) and [Vercel's Git deployment guide](https://vercel.com/docs/deployments/git).

### 2. Deploy directly from your computer without GitHub

Use this method for manual deployments. You need a Vercel account and Node.js. The first deployment of a new project goes to production, so finish your local checks first.

1. Sign in through the browser when prompted. Accept the npm prompt to install the Vercel CLI if it appears.

```powershell
npx vercel@latest login
```

2. Start the production deployment.

```powershell
npx vercel@latest --prod
```

3. Choose your account or team. For a new site, create a project named `project-new`. If you already created it on Vercel, link to that existing project.
4. Use `./` as the code directory and accept the detected Next.js settings. Open the production URL printed when deployment finishes.

For future changes, run `npx vercel@latest --prod` again from this folder. Vercel saves the project link in the ignored `.vercel` folder. After the first production deployment, use `npx vercel@latest` without `--prod` for a preview.

See the [Vercel CLI deployment guide](https://vercel.com/docs/cli/deploy).
