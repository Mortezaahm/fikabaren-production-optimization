# Fikabaren – Optimizations

This document records the image optimization and accessibility improvements made as part of the **Produktionsoptimerad frontend** group assignment.

## 1. Image optimization

### Changes made

- Added an image optimization script at `scripts/optimize-images.js`.
- Used **Sharp** to resize source images and convert them to WebP.
- Generated optimized images in `public/images/optimized/`.
- Updated the application to use the optimized images:
  - Hero image
  - About page interior and team images
  - Product images
- Kept the original source images in place.
- Added or reviewed image `alt` text and intrinsic `width` and `height` attributes where appropriate.
- Used lazy loading for below-the-fold images and eager loading for important above-the-fold images.

### Optimization settings

The script processes 18 images:

| Image type     | Maximum width |
| :------------- | ------------: |
| Hero           |       1920 px |
| Interior       |       1200 px |
| Team portraits |        600 px |
| Product images |        800 px |

Images are converted to WebP using quality 80 and effort 6.

### Results

| Measurement           |                  Result |
| :-------------------- | ----------------------: |
| Original image total  |                27.42 MB |
| Optimized image total |                 0.21 MB |
| Space saved           |                27.21 MB |
| Reduction             | **Approximately 99.2%** |

## 2. Performance and delivery improvements

### Render-blocking resources

- Added `defer` to the jQuery script so it no longer blocks HTML parsing.
- Changed Google Fonts loading to use asynchronous stylesheet loading.
- Kept the local CSS stylesheet as a render-blocking resource because it is required to render the page correctly.

### Responsive hero image

- Generated a smaller mobile version of the hero image using Sharp (1200 px wide).
- Used a `<picture>` element and media query to select the appropriate image.
- Added matching responsive preload rules in `index.html` to avoid preloading the wrong image.
- Preserved the same visual appearance on mobile and desktop.

### Mobile Lighthouse results

The following results were recorded using Lighthouse in mobile mode with simulated throttling with cache disabled.

| Metric                   | Baseline | Optimized local build |
| :----------------------- | -------: | --------------------: |
| Performance              |       51 |                **93** |
| Accessibility            |       42 |               **100** |
| Best Practices           |      100 |               **100** |
| SEO                      |       73 |                    75 |
| First Contentful Paint   |    5.5 s |             **2.1 s** |
| Largest Contentful Paint |   16.6 s |             **2.9 s** |
| Total Blocking Time      |   350 ms |             **10 ms** |
| Cumulative Layout Shift  |    0.085 |                 **0** |
| Speed Index              |    5.5 s |             **2.1 s** |

The optimized local build improved the Performance score by 42 points compared with the baseline run. These are individual Lighthouse runs, so results may vary. The optimized result was measured locally using the production build and still needs final verification on the deployed version.

The baseline and optimized measurements were taken at different stages of the work. They demonstrate the observed improvement but should not be treated as a controlled benchmark.

## 3. Accessibility improvements

### Document and viewport

- Set the document language to Swedish with `<html lang="sv">`.
- Kept the viewport configuration zoom-friendly:
  - `width=device-width`
  - `initial-scale=1.0`
- Removed any viewport setting that would prevent users from zooming.

### Color contrast

Updated shared colors and component styles to improve text contrast while retaining the site's warm color palette.

Changes included:

- Updated `--muted` from `#b4a594` to `#75604f`.
- Changed global link text to use `var(--brown)` instead of `var(--brown-light)`.
- Changed primary button text to `var(--text)` on the accent background.
- Changed promo banner text to `var(--text)` on the accent background.
- Changed product price text to `var(--brown)`.
- Lightened the footer's open and closed status colors.
- Changed footer copyright text to `var(--white)`.
- Changed the small cookie button background to `var(--brown)` to improve contrast with white text.
- Changed cart count text to `var(--text)` on the accent background.
- Changed active category filter background to `var(--brown)` while retaining white text.
- Improved success message text contrast using a darker green.
- Changed input placeholder text to use `var(--muted)`.

The intended WCAG AA contrast targets are at least **4.5:1 for normal text** and **3:1 for large text**. Lighthouse no longer reported contrast failures after these changes.

### Keyboard navigation and controls

- Added a visible `:focus-visible` outline for keyboard navigation.
- Added a contrasting white focus outline for footer links.
- Verified that links and buttons can be reached and operated using the keyboard.
- Added Escape-key support to close the mobile navigation menu.
- Kept the mobile menu button's `aria-expanded` and `aria-controls` attributes.
- Verified that the menu closes after a navigation link is selected.

### Accessible names and icons

- Added or reviewed accessible labels for icon-only controls, including the cart, mobile menu and promo close button.
- Updated the shared `Icon` component so decorative Lucide icons use `aria-hidden="true"` and `focusable="false"`.
- Added descriptive accessible names to product detail links using each product's name.
- Improved visible link descriptions on the Home page so links communicate their destinations.
- Removed the incompatible `role="status"` from the promotional banner while retaining its semantic `aside` element and accessible label.
- Checked the Chrome accessibility tree and confirmed that the cart link exposes the name "Varukorg" and the mobile menu button exposes its label and expanded state.

### Forms, images and page structure

- Reviewed the Contact form's labels, required fields and email validation.
- Tested empty, invalid-email and valid form submissions.
- Reviewed image alternative text on product and gallery images.
- Used eager loading for important above-the-fold images, including the main About page image.
- Used lazy loading for images further down the page.
- Implemented the decorative hero image as an HTML `<img>` with
  empty alt text and `aria-hidden="true"`.
- Prioritized the hero image with eager loading and high fetch priority.
- Added responsive hero image delivery: mobile devices receive a
  smaller WebP image, while desktop devices use the larger version.
- Kept the same visual crop across mobile and desktop layouts.
- Reviewed semantic elements including `header`, `nav`, `main`, `section`, `article` and `footer`.
- Reviewed the Home page heading hierarchy: one main `h1`, section `h2` headings and product `h3` headings.

## 4. Testing and results

### Lighthouse Accessibility

The initial Home page accessibility score was **85**.

After the changes, all three pages achieved a Lighthouse Accessibility score of **100 in three consecutive runs each**. Additional Lighthouse runs after the final review fixes also returned 100 on all three pages.

| Page    | Route      | Final score |
| :------ | :--------- | ----------: |
| Home    | `/`        |     **100** |
| About   | `/om-oss`  |     **100** |
| Contact | `/kontakt` |     **100** |

The final Lighthouse reports showed no remaining Best Practices warnings for the reviewed ARIA role and identical-link checks.

### Manual checks

The following checks were performed:

- Keyboard-only navigation using Tab, Shift + Tab and Enter.
- Mobile menu operation, including closing with Escape.
- Contact form validation and successful submission.
- Chrome DevTools accessibility-tree inspection of accessible names and roles.
- Review of image alternatives and decorative icons.
- Review of heading hierarchy and semantic HTML on the Home page.
- Browser zoom at 200% on Home, Menu and Contact; no unexpected overflow or horizontal scrolling was observed.
- Visual verification of the updated contrast-sensitive components.

### axe DevTools Accessibility Testing

Performed automated accessibility scans using **axe DevTools**, with WCAG 2.1 AA selected.

The following pages and states were tested:

| Page / State             | Automatic issues |
| :----------------------- | ---------------: |
| Home                     |            **0** |
| Home – Mobile navigation |            **0** |
| About                    |            **0** |
| Contact                  |            **0** |

No automatic accessibility issues were detected across the tested pages and states.

Axe DevTools was used alongside Lighthouse and manual accessibility testing to provide additional accessibility verification.

## 5. Bundle Analysis and Dependency Optimization

### Problem

The initial production build contained a large JavaScript bundle with unnecessary dependency overhead. Several libraries included more code than the application actually needed.

Without bundle analysis, it was difficult to identify which dependencies contributed most to the final bundle size and where optimization would have the greatest impact.

The initial Vite build transformed 2,168 modules and generated a JavaScript entry bundle of approximately 4.73 MiB before compression.

### Changes made

**Bundle analysis with Sonda**

- Installed and configured **Sonda v0.14.0** for production bundle analysis.
- Added an `npm run analyze` script to `package.json`.
- Created a separate Vite analysis mode that outputs files to `dist-analysis/`.
- Enabled source maps in analysis mode to identify the origin and size of bundled dependencies.
- Generated and reviewed Sonda reports and bundle treemaps.
- Updated `.gitignore` to exclude generated analysis files and reports.

**Dependency optimization**

- Replaced broad Lucide React icon usage with selective imports of only the icons used by the application.
- Reduced Moment.js bundle overhead by removing unnecessary locale data.
- Migrated from `lodash` to `lodash-es` to improve tree-shaking.
- Replaced `chart.js/auto` with selective registration of the required Chart.js components.
- Removed Animate.css and replaced the required animations with lightweight custom CSS.
- Added support for `prefers-reduced-motion` to respect users who prefer reduced animation.

### Technical motivation

Sonda provided visibility into the production bundle, making it possible to identify large dependencies and understand how much code each package contributed.

Selective imports reduce unnecessary code included in the application bundle. Migrating to `lodash-es` improves compatibility with tree-shaking, allowing unused exports to be excluded during production builds.

Moment.js can include locale data that the application does not need. Removing unnecessary locale data reduces the amount of JavaScript that must be downloaded.

Using `chart.js/auto` registers all Chart.js components automatically. Registering only the components required by the application avoids including unused chart functionality.

Removing Animate.css reduced unnecessary CSS overhead. Small custom animations were sufficient for the application's needs and allowed more control over the delivered styles.

### Pull Requests

- [PR #2 – chore: add Sonda bundle analysis](https://github.com/Mortezaahm/fikabaren-production-optimization/pull/2)
- [PR #3 – Perf/dependency optimization](https://github.com/Mortezaahm/fikabaren-production-optimization/pull/3)

### Before / After results

**Initial bundle analysis**

| Measurement                    | Before optimization |
| :----------------------------- | ------------------: |
| JavaScript bundle (`index.js`) |         4,959.20 KB |
| JavaScript bundle (Gzip)       |           887.47 KB |
| CSS bundle                     |           105.64 KB |
| CSS bundle (Gzip)              |             8.55 KB |
| Transformed modules            |               2,168 |

**After dependency optimization**

| Measurement                        |    Before |    After | Reduction |
| :--------------------------------- | --------: | -------: | --------: |
| Sonda-reported total bundle/assets |  4.73 MiB | 2.42 MiB | **48.8%** |
| CSS bundle                         | 105.64 KB | 10.91 KB | **89.7%** |

The initial and optimized values are taken from the Sonda analysis results documented in the corresponding Pull Requests. The total bundle/assets figures and individual CSS figures are separate measurements and should not be interpreted as compressed transfer sizes.

### Conclusion

Bundle analysis provided a measurable baseline and helped identify unnecessary JavaScript and CSS overhead.

The dependency optimizations reduced the reported total bundle/assets size from 4.73 MiB to 2.42 MiB, approximately 48.8%. The CSS bundle was also reduced by approximately 89.7%.

Selective imports, improved tree-shaking, selective Chart.js registration and removal of unnecessary animation dependencies resulted in a leaner production build.

The analysis process also established a repeatable way to inspect future bundle changes and identify potential performance regressions.

Route-level code splitting and lazy loading are documented separately in the next section.

## 6. Code Splitting and Lazy Loading

### Problem

Before the route-based code splitting implementation, most page components were statically imported in `src/App.jsx`.

This meant that JavaScript code for multiple routes was included in the initial application bundle, even when users only needed one page.

Loading unnecessary page-specific JavaScript during the initial page load increased the amount of code the browser had to download, parse and execute before the application was ready.

### Changes made

**Initial implementation**

- Started by implementing lazy loading for the About page as part of the dependency optimization work.
- Moved the About page into a separate JavaScript chunk.

**Route-based code splitting**

- Implemented route-based code splitting in `src/App.jsx` using React `lazy()` and `Suspense`.
- Converted all route-specific page components to dynamically imported components:
  - Home
  - Menu
  - Product
  - About
  - Contact
  - Cart
  - NotFound
- Added a shared Suspense fallback for route loading.
- Implemented a loading indicator displaying "Laddar sidan..." while a route component is being loaded.
- Kept shared layout components eagerly loaded:
  - Header
  - Footer
  - PromoBanner
  - CookieBanner
- Verified the production build and inspected the generated JavaScript chunks using Sonda.

### Technical motivation

React `lazy()` allows components to be loaded through dynamic imports rather than being included in the initial application entry bundle.

Vite uses these dynamic imports as code-splitting points and generates separate JavaScript chunks during the production build.

This approach provides several benefits:

- Reduces the amount of route-specific JavaScript required during the initial page load.
- Allows the browser to download page-specific code when that route is needed.
- Avoids loading JavaScript for routes that the user has not visited.
- Separates application code into smaller, independently loadable chunks.
- Allows previously downloaded chunks to benefit from browser and CDN caching.

React `Suspense` provides a fallback UI while a lazy-loaded component is waiting for its JavaScript module to load.

Shared layout components remain eagerly loaded because they are part of the common application structure and are displayed across multiple routes.

Code splitting does not necessarily reduce the total amount of JavaScript across the entire application. Its main benefit here is reducing the JavaScript required for the initial route and deferring other route-specific code until it is needed.

### Pull Requests

- [PR #3 – Dependency Optimization: initial About page lazy loading](https://github.com/Mortezaahm/fikabaren-production-optimization/pull/3)
- [PR #4 – Route-based Code Splitting and Lazy Loading](https://github.com/Mortezaahm/fikabaren-production-optimization/pull/4)

### Before / After results

| Measurement              | Before                                                     | After                                                      |
| :----------------------- | :--------------------------------------------------------- | :--------------------------------------------------------- |
| Route component loading  | Most page components statically imported                   | All seven route components dynamically imported            |
| JavaScript organization  | Most route code included in the initial application bundle | Separate JavaScript chunks generated for individual routes |
| About page               | Included in the initial bundle                             | Loaded as a separate chunk                                 |
| Loading fallback         | No shared route-loading fallback                           | Shared Suspense fallback implemented                       |
| Shared layout components | Eagerly loaded                                             | Remain eagerly loaded                                      |

The production build generated separate JavaScript chunks for Home, Menu, Product, About, Contact, Cart and NotFound.

The generated assets were inspected using Sonda to verify the code-splitting implementation.

A separate percentage reduction is not reported for route-based code splitting alone because the available bundle-size measurements also include dependency optimizations and other changes.

### Conclusion

Route-based code splitting successfully separated the seven page components into individual JavaScript chunks.

Instead of requiring the JavaScript for every route during the initial application load, the application can load route-specific code when users navigate to the corresponding pages.

Together with the earlier dependency optimizations, this improved the application's JavaScript delivery strategy and reduced unnecessary work during initial page loading.

The implementation was verified through a successful production build and Sonda bundle analysis.

## 7. Rendering Optimization and Initial Resource Loading

### Problem

The initial rendering path contained several opportunities for improvement.

The Hero image was implemented as a CSS background image, which provided limited control over image-specific loading and decoding behavior.

The FikaTracker script was loaded without the `defer` attribute. It also used a custom visitor fingerprinting function containing a nested loop with 60,000 iterations. This introduced unnecessary synchronous JavaScript work when generating a new visitor ID.

The tracker also relied on jQuery's document-ready handler for page-view tracking.

External Google Fonts connections could also benefit from earlier connection establishment.

### Changes made

**Hero image rendering**

- Replaced the Hero's CSS `backgroundImage` with a dedicated HTML `<img>` element.
- Added `fetchPriority="high"` to communicate the importance of the main Hero image.
- Used `loading="eager"` to ensure the important above-the-fold image is not deferred.
- Added `decoding="async"` to allow image decoding without unnecessarily delaying other rendering work.
- Kept the decorative image accessible by using an empty `alt` attribute and `aria-hidden="true"`.
- Updated the Hero CSS to position the image absolutely behind the content while keeping the text and call-to-action visible in the foreground.

**FikaTracker optimization**

- Replaced the computationally expensive visitor fingerprinting algorithm with a lightweight visitor ID generator.
- Used `crypto.randomUUID()` when available.
- Added a fallback based on `Date.now()` and `Math.random()` for browsers without `crypto.randomUUID()`.
- Removed the nested 60,000-iteration fingerprinting loop.
- Replaced the jQuery document-ready handler with the native `DOMContentLoaded` event.
- Added a `document.readyState` check so page-view tracking also works when the DOM has already been parsed.
- Stored the generated visitor ID in a cookie with a one-year lifetime and `SameSite=Lax`.

**Initial resource loading**

- Added `preconnect` hints for `fonts.googleapis.com` and `fonts.gstatic.com` to allow the browser to establish connections to the external font origins earlier.
- Added the `defer` attribute to the FikaTracker script so its execution does not block HTML parsing.
- Retained the existing Hero image preload with high fetch priority.

### Technical motivation

The Hero image is one of the most visually important elements on the Home page and contributes to the initial user experience.

Using an HTML image element allows the browser to process image-specific loading hints such as `fetchPriority`, `loading` and `decoding`. This provides more explicit control over how the important image is requested and decoded.

The previous visitor fingerprinting implementation performed many unnecessary synchronous calculations. Replacing it with `crypto.randomUUID()` reduces the amount of JavaScript work required to generate a visitor identifier.

The fallback implementation preserves functionality in environments where the Web Crypto UUID API is unavailable.

Using the native `DOMContentLoaded` event removes the tracker's dependency on jQuery for detecting when the document is ready.

The `defer` attribute allows the browser to continue parsing HTML while the external tracking script is downloaded. The script executes after HTML parsing has completed.

Using `preconnect` hints can reduce connection setup overhead when the browser later requests external font resources.

These changes target the initial rendering path and resource loading rather than React component re-rendering. No React `memo`, `useMemo` or `useCallback` optimization was introduced in this Pull Request.

### Pull Request

- [PR #12 – Optimize initial rendering and resource loading](https://github.com/Mortezaahm/fikabaren-production-optimization/pull/12)

### Before / After results

| Area                     | Before                                             | After                                                      |
| :----------------------- | :------------------------------------------------- | :--------------------------------------------------------- |
| Hero image               | CSS background image                               | HTML image with explicit priority and decoding hints       |
| Hero image priority      | Existing preload hint                              | Preload retained and image marked with high fetch priority |
| Hero image loading       | Background-image behavior                          | Explicit eager loading                                     |
| Hero layout              | Background image applied directly to the container | Absolutely positioned image behind the content             |
| Visitor ID generation    | Custom fingerprinting with 60,000 loop iterations  | `crypto.randomUUID()` with a lightweight fallback          |
| Page-view initialization | jQuery document-ready handler                      | Native `DOMContentLoaded` with ready-state fallback        |
| FikaTracker script       | Parser-blocking script                             | Deferred script execution                                  |
| Google Fonts connections | No explicit preconnect hints                       | Preconnect hints for both font origins                     |

The changes were verified through code review and the production build.

No isolated numerical LCP or TBT improvement is attributed solely to this Pull Request. The Lighthouse measurements were performed on the combined optimized application, so attributing an overall score change to this individual PR would not be technically accurate.

### Conclusion

The rendering and resource-loading changes reduced unnecessary work in the initial loading path.

The Hero image now has explicit loading and decoding behavior, while the FikaTracker no longer performs expensive fingerprint calculations when creating a visitor ID.

Deferring the tracking script, using native DOM readiness handling and establishing earlier connections to the font origins also improve the resource-loading strategy.

Together, these changes make the initial rendering path more deliberate and reduce avoidable work before the page becomes ready for users.

## 8. HTTP Caching and Asset Delivery

### Problem

The original deployment did not have a clearly differentiated HTTP caching strategy for HTML documents and static assets.

Applying the same caching behavior to all resources is inefficient:

- HTML documents must be able to reflect new deployments without serving stale application entry points.
- Hashed JavaScript and CSS assets can be cached for a long time because their URLs change when their content changes.
- Public images and other non-hashed static files need a shorter cache lifetime.
- Deployment verification data must not be served from a stale cache.

The initial deployment responses also included `no-store` / `no-cache` behavior, which did not provide an optimized caching policy for versioned static assets.

### Changes made

**HTTP caching policies through Render Blueprint**

- Configured custom `Cache-Control` response headers in `render.yaml`.
- Applied `no-cache` to the main HTML entry point and application routes:
  - `/`
  - `/index.html`
  - `/meny`
  - `/meny/*`
  - `/om-oss`
  - `/kontakt`
  - `/varukorg`
- Applied `no-cache` to `/deployment-info.json` to ensure deployment verification always checks the current commit information.

**Long-term caching for versioned assets**

- Configured `/assets/*` with:
  `Cache-Control: public, max-age=31536000, immutable`
- Used the content-hashed filenames generated by Vite for production JavaScript and CSS assets.
- Enabled long-term caching for assets whose URLs change when their content changes.

**Shorter caching for public static files**

- Configured `/images/*` with a one-day cache lifetime.
- Configured `/favicon.png` with a one-day cache lifetime.
- Configured `/js/*` with a one-day cache lifetime.

**Production cache validation**

- Inspected HTTP response headers for JavaScript, CSS, image and HTML resources.
- Used HTTP requests to verify the configured `Cache-Control` policies.
- Checked Cloudflare response headers to verify edge-cache behavior.
- Repeated requests to distinguish initial cache behavior from subsequent cached responses.

### Technical motivation

Different resource types have different update requirements and therefore need different caching strategies.

HTML documents act as the entry point to the application. Using `no-cache` allows browsers to store the response but requires revalidation before reuse. This helps users receive the latest application entry point after a deployment.

Vite generates content-hashed filenames for production assets. When an asset's content changes, its filename also changes. Therefore, a long cache lifetime with the `immutable` directive is appropriate for these versioned assets.

The `public` directive allows shared caches, such as CDN caches, to store the response. The one-year `max-age` provides a long freshness lifetime, while `immutable` indicates that the resource will not change at the same URL during that period.

Images, the favicon and the tracker script use a shorter one-day cache lifetime because they do not follow the same content-hashed asset strategy.

The deployment information endpoint uses `no-cache` because it is used to verify which Git commit is currently running in Production. A stale response could incorrectly indicate that the application is running an older deployment.

Cloudflare's cache status headers provide additional evidence of whether a response was served from the CDN edge cache or required a fresh fetch.

### Pull Requests

- [PR #8 – Configure HTTP caching policies](https://github.com/Mortezaahm/fikabaren-production-optimization/pull/8) — original HTTP caching implementation, included in the optimization PR stack merged through PR #2.
- [PR #2 – Add Sonda bundle analysis and merge optimization stack](https://github.com/Mortezaahm/fikabaren-production-optimization/pull/2) — integration of the optimization stack into `main`.

### Before / After results

| Resource                      | Before                                            | After                                        |
| :---------------------------- | :------------------------------------------------ | :------------------------------------------- |
| HTML documents and SPA routes | Initial `no-store` / `no-cache` behavior          | Explicit `no-cache` policy                   |
| Hashed JavaScript and CSS     | No differentiated long-term caching policy        | One year with `immutable`                    |
| Public images                 | No differentiated image cache policy              | One day                                      |
| Favicon                       | No dedicated cache policy                         | One day                                      |
| Tracker script                | No dedicated cache policy                         | One day                                      |
| Deployment information        | No dedicated freshness policy                     | `no-cache`                                   |
| CDN cache behavior            | Not verified as part of the initial configuration | Verified through Cloudflare response headers |

**Production verification results**

| Resource type          | Verified Cache-Control                | Observed CDN behavior                |
| :--------------------- | :------------------------------------ | :----------------------------------- |
| JavaScript and CSS     | `public, max-age=31536000, immutable` | `HIT` after cache population         |
| Images                 | `public, max-age=86400`               | Initial `EXPIRED`, followed by `HIT` |
| HTML routes            | `no-cache`                            | Revalidation required                |
| Deployment information | `no-cache`                            | Revalidation required                |

No percentage reduction in transfer size is attributed solely to HTTP caching, because the benefit depends on repeat visits and cache state rather than a reduction in the original asset size.

### Conclusion

The application now uses resource-specific HTTP caching policies instead of treating all resources equally.

HTML documents and deployment verification data can be revalidated, while content-hashed JavaScript and CSS assets can be cached for one year. Images and other non-hashed static resources use a shorter one-day cache lifetime.

Production response headers and Cloudflare cache status were inspected to verify that the configured policies were being applied and that repeated requests could be served from the CDN cache.

This improves repeat-visit resource delivery, reduces unnecessary requests to the origin and provides a more efficient caching strategy for the optimized production application.

## 9. Compression and CDN

### Problem

Static frontend assets such as HTML, JavaScript and CSS need to be delivered efficiently to users.

Even after minification and dependency optimization, transferring uncompressed text-based resources would unnecessarily increase network payload sizes.

The deployment also needed a reliable content delivery layer to serve the application efficiently to users from different geographical locations.

### Changes made

**Render Global CDN**

- Deployed the optimized frontend as a Render Static Site.
- Used Render's managed global CDN for static asset delivery.
- Verified that production responses passed through the Cloudflare infrastructure by inspecting response headers.
- Used the platform's automatic edge delivery without introducing a separate CDN configuration or custom proxy.

**Automatic response compression**

- Used Render's built-in Brotli compression for static-site responses.
- Verified Gzip compression support through separate HTTP requests.
- Used the `Accept-Encoding` request header to test supported compression algorithms.
- Inspected the `Content-Encoding` response header to verify which encoding was selected.
- Verified that the browser receives the appropriate encoded representation based on the compression algorithms accepted by the client.

**Production verification**

- Inspected production HTTP response headers using `curl`.
- Verified Brotli using an `Accept-Encoding: br` request.
- Verified Gzip using an `Accept-Encoding: gzip` request.
- Checked the `Server` response header and observed Cloudflare.
- Checked Cloudflare cache status headers as additional evidence of edge delivery.

No additional compression library, build plugin or manual Brotli/Gzip configuration was required because compression is managed by the hosting platform.

### Technical motivation

HTTP compression reduces the number of bytes transferred between the server and the browser.

The browser advertises supported compression algorithms through the `Accept-Encoding` request header.

The server selects a supported representation and identifies it using the `Content-Encoding` response header.

For example:

- `Content-Encoding: br` indicates Brotli compression.
- `Content-Encoding: gzip` indicates Gzip compression.

Brotli generally provides better compression ratios than Gzip for supported text-based resources. Gzip provides an additional widely supported compression option.

The browser automatically decodes the response, so application code does not need to handle decompression.

Using Render's managed global CDN also allows static content to be delivered through edge infrastructure rather than relying on a single origin location. This can reduce network distance and improve delivery times for geographically distributed users.

Already-compressed image formats such as WebP and JPEG are not the primary target of HTTP text compression. Their file sizes were optimized separately through image optimization.

### Pull Requests

No dedicated application-code Pull Request was required for Brotli/Gzip compression or global CDN delivery. These capabilities are provided and managed by Render Static Sites.

The related production deployment configuration is maintained in `render.yaml`. Compression itself was not manually configured through a separate application-code change.

Relevant platform documentation:

- [Render Static Sites – Global CDN and Brotli compression](https://render.com/docs/static-sites)
- [Render Static Sites – Deployment and delivery](https://render.com/tutorials/web-service-vs-static-site/static-sites)

### Before / After results

| Measurement            | Before                                | After verification                 |
| :--------------------- | :------------------------------------ | :--------------------------------- |
| Response compression   | Not separately documented or verified | Brotli and Gzip responses verified |
| Brotli response header | Not recorded                          | `Content-Encoding: br`             |
| Gzip response header   | Not recorded                          | `Content-Encoding: gzip`           |
| CDN delivery           | Not separately verified               | Render Global CDN in use           |
| Server response header | Not recorded                          | `Server: cloudflare`               |
| CDN cache status       | Not recorded                          | `CF-Cache-Status: HIT` observed    |

The response headers confirmed that compressed representations were delivered successfully.

No independent percentage reduction in transfer size is reported for this section because the compression savings were not measured separately from the other optimizations.

The Render CDN and its automatic compression are platform-level features. Since both the baseline and optimized versions were deployed as Render Static Sites, these capabilities should not be presented as newly introduced improvements exclusive to the optimized version.

### Conclusion

The production application successfully uses Render's managed CDN and automatic response compression.

Brotli and Gzip support were verified through HTTP requests and response headers. Cloudflare-related headers also confirmed that requests were handled through the edge delivery infrastructure.

Using managed compression and CDN delivery avoided the need for additional application dependencies or custom server-side compression configuration.

These platform capabilities provide an efficient delivery foundation for the optimized frontend, while the actual performance improvements are evaluated separately through the Baseline and Production Lighthouse measurements.

## 10. GitHub Actions and Production Deployment

### Problem

The project needed a reliable deployment workflow with automated build verification and a consistent way to identify which Git commit was running in Production.

Manual deployments also made it harder to ensure that the latest changes on `main` were actually deployed.

### Changes made

- Created a GitHub Actions CI workflow to run on pushes and Pull Requests targeting `main`.
- Configured automated dependency installation using `npm ci` and production builds using `npm run build`.
- Configured a Render Static Site connected to the `main` branch.
- Added `render.yaml` with the production build command, `dist` publishing directory, SPA rewrite rules and HTTP headers.
- Enabled automatic deployment after commits to `main`.
- Created `scripts/write-deployment-info.mjs` to generate `dist/deployment-info.json` containing the deployed Git commit and branch.
- Configured Render's GitHub App repository access to allow automatic deployment.

### Technical motivation

GitHub Actions provides automated build verification before changes are merged into the main branch.

Render handles production hosting and deployment, while Blueprint configuration keeps the deployment settings version-controlled in the repository.

The deployment information endpoint provides a reliable way to compare the expected Git commit with the commit actually deployed in Production. This prevents a successful build or deployment workflow from being mistaken for proof that the latest commit is live.

### Pull Requests

- [PR #13 – Production deployment workflow](https://github.com/Mortezaahm/fikabaren-production-optimization/pull/13)
- [PR #17 – Fix Render deployment trigger](https://github.com/Mortezaahm/fikabaren-production-optimization/pull/17)

### Before / After results

| Area                     | Before                             | After                            |
| :----------------------- | :--------------------------------- | :------------------------------- |
| Build verification       | No dedicated automated CI workflow | GitHub Actions build workflow    |
| Production deployment    | Manual deployment and verification | Automatic deployment from `main` |
| Deployment configuration | Dashboard-based configuration      | Version-controlled `render.yaml` |
| Commit verification      | No deployment commit marker        | `/deployment-info.json`          |
| SPA routing              | Required hosting configuration     | Render rewrite to `index.html`   |

Production deployment was verified by comparing the Git commit returned by `/deployment-info.json` with the latest commit on `origin/main`.

An initial GitHub App permission issue prevented automatic deployments. After granting Render access to the repository, automatic deployment worked as expected.

### Conclusion

GitHub Actions and Render provide an automated build and production deployment workflow.

Version-controlled deployment configuration, automatic builds and deployment commit verification make the process more reliable and easier to troubleshoot.

## 11. Lighthouse CI and Automated Performance Measurement

### Problem

Performance testing needed to be repeatable and provide reports that could be reviewed after each deployment.

### Changes made

- Configured Lighthouse CI to test Home, About (`/om-oss`) and Contact (`/kontakt`).
- Set up five Lighthouse runs per page using a mobile profile.
- Added a GitHub Actions workflow that can run manually or on a schedule.
- Added a deployment check using `/deployment-info.json` to ensure the correct commit is live before testing.
- Configured HTML and JSON reports to be uploaded as GitHub Actions artifacts and retained for 30 days.

### Technical motivation

Automated Lighthouse tests make performance measurements more consistent and easier to compare. Verifying the deployed commit prevents testing an outdated production version.

### Pull Request

- PR #15 – Lighthouse CI

### Results

- **Before:** Lighthouse tests and report collection were mainly manual.
- **After:** Automated testing covers three production pages, with five runs per page (15 runs in total).
- The workflow completed successfully, and HTML and JSON reports were available as GitHub Actions artifacts.
- Accessibility reached 100 in the verified reports for all three pages.

### Conclusion

Lighthouse CI provides repeatable performance measurements and stored reports, making it easier to track and review the production site's quality.
