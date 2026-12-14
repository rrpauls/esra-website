# ESRA Website

Public landing page for [ESRA](https://github.com/rrpauls/esra) and
[ESRA Agents](https://github.com/rrpauls/esra-agents).

## Hosting

GitHub Pages target: https://rrpauls.github.io/esra-website/ (requires Pages
publishing source to be set to **GitHub Actions** in repository settings).
The deploy workflow validates and publishes `dist/` on pushes to `main`
and manual dispatch. No separate deployment branch or build framework.

Previous hosting: https://esra-agents.rrpauls.chatgpt.site
The OpenAI hosting configuration is retained for compatibility; no hosting
service or custom domain is removed by this migration.

## Local preview

The site uses static HTML, CSS and browser JavaScript without a build step.

```sh
ruby -run -e httpd dist -p 4173
node scripts/validate-site.mjs
```

- `dist/index.html` — responsive landing page and eight-stage inspector.
- `dist/broadsheet.css` — shared Broadsheet design system adapted from Stitch.
- `dist/assessment.html` — illustrative, non-normative readiness self-assessment.
  Its scores are not conformance evidence or authorization for autonomous operation.
- `.openai/hosting.json` — retained legacy hosting configuration.

The website distinguishes the ESRA 1.2 specification from its implementation
and links to canonical release notes and host-gate evidence. Font loading
uses Google Fonts with system fallbacks; no runtime JavaScript CDN is needed.

## Previous version / rollback

The pre-redesign snapshot is permanently addressable in Git history:
[6bc506d](https://github.com/rrpauls/esra-website/tree/6bc506d1d2b22935e6e330ee825aa3c2ec640e8d).
Restore the relevant site files from that revision if a rollback is needed.
Do not reset or force-push `main`.

## GitHub checks

The existing **Validate website** workflow checks page titles, local file
references, page anchors, manifest icons, and inline JavaScript syntax with
Node.js 24. It saves `dist/` as an artifact for seven days. The Pages workflow
runs the same validation before deployment. These checks are not visual or
external-link tests.
