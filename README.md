# Grandsilya Philippines

A responsive React storefront built with Vite, Tailwind CSS, Material UI icons, and locally maintained shadcn-style UI primitives.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build` and review it locally with `npm run preview`.

### Windows PowerShell

If PowerShell says `npm` is not recognized after Node.js is installed, restart VS Code and open a new integrated terminal so it inherits the updated PATH. To refresh PATH in the current terminal instead, run:

```powershell
$env:Path = "C:\Program Files\nodejs;$env:Path"
node --version
npm --version
```

The Node.js installer may use a different installation directory; if so, use that directory in the PATH command.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys pushes to the `main` or `master` branch. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. Vite automatically applies the repository subpath for project sites and the root path for `*.github.io` sites.

Product and showroom photography belongs in `public/images/` using the filenames referenced by `src/data/siteData.js`. Until those files are added, the app displays the included furniture placeholder.

The testimonials, ratings, showroom details, warranty, stock status, and contact details are sample content. Verify and replace them before launch. The booking and inquiry forms are front-end demonstrations and do not send or store submissions; connect them to a form provider or backend before accepting customer requests.
