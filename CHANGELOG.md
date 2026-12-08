## [Unreleased]

### Infrastructure

- Documented the authenticated Render GitHub App integration required for automatic deployments.

# Changelog

All notable changes to Fikabaren are documented in this file.

The project follows Semantic Versioning.

## [0.2.0] - 2026-12-08

### Added

- Production deployment using Render Static Site.
- Automated production build and deployment workflow.
- Lighthouse CI for automated production measurements.
- Lighthouse reports in HTML and JSON formats.

### Performance

- Optimized JavaScript dependencies and bundle size.
- Implemented code splitting and lazy loading.
- Optimized images and frontend asset delivery.
- Configured HTTP caching policies.
- Verified Brotli and Gzip compression.
- Verified CDN delivery and asset caching.

### Accessibility

- Improved semantic HTML and keyboard accessibility.
- Improved contrast and focus visibility.
- Accessibility testing and verification.

### Infrastructure

- Added GitHub Actions workflows.
- Added production deployment verification.
- Added deployment information containing the deployed Git commit.

### Measurement

- Preserved Baseline Lighthouse reports.
- Added Production Lighthouse measurements for Home, About and Contact.
- Used five Lighthouse runs per page and documented representative results.

## [0.1.0-baseline]

- Original Fikabaren application before production optimization.
- Preserved as the Baseline version for performance comparison.
