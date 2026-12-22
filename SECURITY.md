# Security and release checks

## Reporting a problem

Use GitHub private vulnerability reporting if it is enabled. Otherwise contact the maintainer privately through the profile. Do not include production records, tokens, phone numbers or OTPs in public issues, logs or screenshots.

## Automated checks

GitHub's default CodeQL setup scans JavaScript and TypeScript, Python, C/C++ and GitHub Actions on standard hosted runners. GitHub also schedules a weekly scan. The Flutter Android and Apple targets did not build with automatic setup. Kotlin, Swift and Dart are outside the verified coverage. Run the mobile build and device tests separately before releasing.

Secret scanning and push protection are enabled. They cover supported patterns only. Never commit or push a credential to test the controls. If GitHub blocks a push, remove the secret from every affected commit and rotate any credential that may have been exposed. Keep the local staged scan active as an additional check.

## Dependency maintenance

Review both lockfiles and both Python requirement files. An alert in one portal may affect another portal independently. Preserve the lockfiles when upgrading. Review overrides for PostCSS and Sharp against the Next.js dependency tree each time Next.js changes.

1. In each web directory use Node 24 and npm 11. Run `npm ci`, `npm ls --all`, `npm audit`, `npm test`, `npm run lint`, `npx tsc --noEmit` and `npm run build`.
2. In separate clean environments for `server` and `ml`, install the service requirements. Run `python -m pip check` and scan the resolved environment with pip-audit. This covers transitive packages that direct pins can miss.
3. Follow the [test instructions](README.md) with isolated PostgreSQL, Redis and a live ML service. Run the [end-to-end test](tests/e2e/README.md) with the API and ARQ worker connected to those same test services.
4. After pushing, wait for GitHub to index the default branch. Compare open and automatically dismissed alerts with the actual dependency versions. Recheck overlapping Dependabot pull requests before merging them.

## Publication checklist

- Confirm permission to distribute the imported code, fonts, datasets, classifiers and other third-party artifacts. Preserve the upstream attribution and check the source terms separately from the Astifo notice.
- Scan Git history and the staged changes. Review example configuration, fixtures, screenshots and logs for sensitive records. Keep private journals, local configuration and model caches outside Git.
- Treat serialized model files as executable inputs. Verify provenance and restrict write access to model directories. Never load artifacts from an untrusted upload.
- Use production configuration and unique credentials for deployment. Disable demo access, development OTP helpers and debug logging. Confirm the production origin allowlist and test authentication using approved test accounts.
- Review remaining dependency alerts and GitHub security settings after changing visibility. Account features can change with visibility. Dependency scanning and automated tests do not prove the absence of vulnerabilities.
