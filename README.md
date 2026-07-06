# Bunbun AI Brand Website Template

Premium reusable brand website template built with Next.js, React, TypeScript and Tailwind CSS.

## Local preview

```powershell
pnpm install
pnpm dev
```

Open `http://127.0.0.1:3000`.

Admin demo:

- Email: `demo@bunbun.studio`
- Password: `bunbun-demo`

## Public deployment

### Recommended: Vercel

Import this folder as a GitHub repository in Vercel. Vercel will detect Next.js and publish a public URL automatically.

### GitHub Pages

This project includes `.github/workflows/deploy-pages.yml`.

1. Push this folder to a GitHub repository.
2. In GitHub, open `Settings -> Pages`.
3. Set `Build and deployment` source to `GitHub Actions`.
4. Push to the `main` branch.
5. The workflow publishes the static site from `out/`.

For a normal project repository, the public URL will look like:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
```

For a user site repository named `YOUR-USERNAME.github.io`, the public URL will be:

```text
https://YOUR-USERNAME.github.io/
```
