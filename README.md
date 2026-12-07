# Eslam Ahmed Hamed — Software Engineer Portfolio

Personal portfolio for **Eslam Ahmed Hamed**, Backend & Full-Stack Software Engineer specializing in **ASP.NET Core (C#)**, **Java/Spring Boot**, **Clean Architecture**, and **Distributed Systems**.

## Features
- Built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**
- Structured CV content: Featured Systems (`BookCircle`, `Yarncraft`, `Distributed Search Engine`, `Invoice Ninja Clone`), Technical Skills Matrix, Education (Helwan University FCAI), and Training (DEPI & NTI)
- **Live GitHub Integration**: Automatically fetches public repositories from `github.com/Eslam-AhmedH`, matches featured projects to their repositories, and lets visitors filter open-source repos by language
- **GitHub Pages Ready**: Configured with relative asset paths (`base: './'`) and an automated GitHub Actions workflow (`.github/workflows/deploy.yml`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (e.g., `https://github.com/Eslam-AhmedH/portfolio` or `https://github.com/Eslam-AhmedH/Eslam-AhmedH.github.io`) on the `main` branch.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` (or trigger the **Deploy Portfolio to GitHub Pages** workflow manually in the **Actions** tab). Your site will automatically build and publish.
