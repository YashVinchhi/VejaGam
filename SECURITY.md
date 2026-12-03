# Security Policy

## Scope & Architecture Disclosure

**VejaGam** is currently a **frontend-only prototype** using browser `localStorage` for demonstration persistence (`vejagam_*` keys). There is no backend server, production database, or real authentication service in this repository.

As documented in [README.md](README.md) and [AUDIT.md](AUDIT.md):
* The `/admin` moderation console uses a local role switcher for demonstration purposes only and is **not** a production access-control boundary.
* User-submitted grievances, volunteer signups, CSR requests, and correction requests stay strictly within the user's own browser storage.

Because of this architecture, client-side demo state manipulation in `localStorage` is expected behavior and not treated as a vulnerability.

## Valid Security Issues in Scope

We welcome responsible reports for genuine security or privacy issues in the codebase, including:
* Cross-Site Scripting (XSS) or unsafe HTML/SVG/URL rendering (e.g., `javascript:` links, unsafe Leaflet popups, or unescaped user inputs)
* Sensitive data leakage or failure to mask citizen contact details in public views
* Service worker (`public/sw.js`) cache poisoning or unintended caching of sensitive/diagnostic responses
* Vulnerable third-party dependencies in `package.json` / `package-lock.json`
* GitHub/Gitea workflow configuration flaws (e.g., secret exposure or command injection in `.gitea/workflows/deploy.yaml`)

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead:
1. Use GitHub's **Private Vulnerability Reporting** ("Security" tab -> "Report a vulnerability") on [github.com/YashVinchhi/VejaGam](https://github.com/YashVinchhi/VejaGam/security), or
2. Contact the repository maintainer (`@YashVinchhi`) directly with:
   * A clear description of the vulnerability and affected file(s)
   * Step-by-step reproduction instructions
   * Potential impact and suggested remediation, if known

We aim to acknowledge reports within **72 hours** and coordinate a fix before public disclosure.
