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

## 2. Accessibility improvements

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
- Kept the hero image as a CSS background because it is decorative and the page's welcome message is provided as text.
- Reviewed semantic elements including `header`, `nav`, `main`, `section`, `article` and `footer`.
- Reviewed the Home page heading hierarchy: one main `h1`, section `h2` headings and product `h3` headings.

## 3. Testing and results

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
