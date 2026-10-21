# SignalTrestle

A responsive public-health surveillance concept website, with a synthetic investigation demo, brand assets, interactive charts, Remotion intro, and Lenis/GSAP scroll effects.

## Local development

Use Node.js 22.

```sh
npm ci
npm run dev
```

## Production checks

```sh
npm run build
npm run test:sites
```

The static website is generated in **dist/client**. The separate dist/server worker and dist/.openai manifest support the optional Sites platform; they are not a Node server for Hostinger.

## Hostinger: GitHub-connected deployment

1. Use a Hostinger hosting plan that includes Web Apps / Node.js Web App deployment. A domain registration alone is not hosting.
2. In hPanel, open Websites → Create/Add website → Web App (sometimes labelled Node.js Web App).
3. Choose Import Git Repository / Continue with GitHub. Connect the account and grant access to PrajaktaAdlytica/signaltrestles-site. Select the existing repository rather than creating a copy from its public URL.
4. Select your purchased domain, or test with a temporary domain first.
5. Review these exact build settings:

| Setting | Value |
| --- | --- |
| Repository | PrajaktaAdlytica/signaltrestles-site |
| Branch | main |
| Framework | Vite / React frontend |
| Node version | 22 |
| Root directory | ./ |
| Install command, if requested | npm ci |
| Build command | npm run build |
| Output directory | dist/client |
| Environment variables | None required |
| Start command / server entry | Not required for frontend deployment |

6. Deploy and inspect the build logs. Confirm GitHub automatic deployments are enabled for main.
7. In the app's domain settings, attach your purchased domain. Follow the DNS records shown by Hostinger for that specific app; do not guess IP addresses. If the domain is already managed in the same Hostinger account, use its guided connection. Preserve existing email records. Verify HTTPS is active.
8. Test the homepage, intro, /platform, /request-pilot and /demo. Refresh each nested URL directly: it must serve the React application. Hostinger's managed frontend deployment handles routing; if a nested URL returns a server 404, check the deployment routing configuration with Hostinger support.
9. Future commits pushed to main should trigger a new Hostinger build. Check the deployment panel's commit ID and success status.

If Web App deployment is absent, check hosting-plan eligibility. The ordinary Git checkout tool is not sufficient by itself to install dependencies and compile this Vite project.

Official references (checked 21 October 2026):
- https://www.hostinger.com/tutorials/how-to-deploy-from-github/
- https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/

## Project contents

- src/: website, demo, motion, and editable video compositions
- public/: images, logos, favicons, fonts/assets and downloadable brand kit
- qa/ and design-qa.md: local QA evidence
- .github/workflows/ci.yml: build and hosting tests for pushes and pull requests

Dependencies and generated dist files are intentionally excluded from Git; install/build them using the commands above. No credentials are required for this concept. Forms validate locally and do not send email. Sign-in is a visual demonstration; there is no production authentication backend. All investigation data is synthetic.
