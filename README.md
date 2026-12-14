# Sagar Biradar — Cloud & DevOps Portfolio

A responsive, dark-themed personal portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide React. It is configured for GitHub Pages deployment through GitHub Actions.

## Before publishing — personalize these details

1. Open `src/data/portfolio.js`.
2. Replace `ADD-YOUR-LINKEDIN` with your real LinkedIn profile URL.
3. Replace `ADD-YOUR-PROFESSIONAL-EMAIL` with an email address you want recruiters to use.
4. Review all skill labels and project descriptions for accuracy.
5. Add your current resume as `public/resume.pdf` if you want to provide a downloadable CV. The current site intentionally does not link to a missing resume file.
6. Add further projects only after their repositories are public and ready to share.

The portfolio currently features the two known project repositories:
- https://github.com/BiradarSagar/linux-multi-tier-employee-management
- https://github.com/BiradarSagar/docker-nginx-mysql-webapp

No unverified Terraform or CI/CD project repository, certification, production deployment, performance metric or contribution statistic is claimed.

## Requirements

- Node.js 20+
- npm
- Git

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Publish to GitHub Pages

### 1. Create the repository

On GitHub, create a **public** repository named exactly:

`sagar-cloud-devops-portfolio`

Do not initialize it with a README, license or `.gitignore` because this project already contains those files.

### 2. Check the Vite base path

The supplied `vite.config.js` uses:

```js
base: '/sagar-cloud-devops-portfolio/',
```

If you choose a different repository name, update this path to `/<your-repository-name>/`.

### 3. Push the project

From the project directory:

```bash
git init
git add .
git commit -m "Build premium Cloud and DevOps portfolio"
git branch -M main
git remote add origin https://github.com/BiradarSagar/sagar-cloud-devops-portfolio.git
git push -u origin main
```

If Git says that `origin` already exists, use `git remote set-url origin https://github.com/BiradarSagar/sagar-cloud-devops-portfolio.git` instead.

### 4. Enable GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab and watch the `Deploy portfolio to GitHub Pages` workflow.
5. Wait for both the build and deploy jobs to complete successfully.

The workflow in `.github/workflows/deploy.yml` builds the Vite site and deploys the `dist/` directory.

### 5. Verify the live website

Expected project Pages URL:

https://biradarsagar.github.io/sagar-cloud-devops-portfolio/

The URL is a planned address, **not a claim that deployment has already happened**. It becomes live after the repository is pushed, Pages is enabled, the workflow succeeds, and the URL is checked in a browser.

After a deployment, verify:
- The homepage loads without a 404.
- Navigation anchors work.
- Project links open the correct GitHub repositories.
- The mobile layout is usable.
- Contact details point to your real profiles.
- Resume download works only after `public/resume.pdf` is added.

## Contact form behavior

The contact form uses a `mailto:` link to open the visitor's default email application. It does not pretend to submit to a server, and it does not collect or store visitor data. Add your real email in `src/data/portfolio.js` to enable it.

## Customization

- Profile links and skill/project content: `src/data/portfolio.js`
- Main page components: `src/App.jsx`
- Visual design and responsive styles: `src/index.css`
- GitHub Pages workflow: `.github/workflows/deploy.yml`

## Accessibility and performance

- Semantic sections and labels
- Keyboard-accessible links and form controls
- Responsive layouts
- Reduced-motion preference support
- No large stock-image dependencies; the infrastructure visuals are CSS-built
