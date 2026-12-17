# OG DOPES personal + artist website

A responsive, dark premium one-page website built with plain HTML, CSS and JavaScript. No framework or paid tools required.

## Preview locally
1. Unzip the folder.
2. Open `index.html` in a browser.

## Personalise before publishing
- **Your portrait:** Your supplied photo is already installed in the hero and About sections at `images/og-dopes-portrait.jpeg`. Replace that image file if you want to use a different portrait later.
- **Hero artwork:** Replace the `.art-placeholder` block with your preferred photo or artwork.
- **Release artwork:** Replace the CSS gradient cover placeholders with your cover-art images.
- **Bio:** The About section identifies ADENIPEKUN STEPHEN TEMITOPE professionally as OG DOPES. Edit this copy any time to update your biography.
- **Email:** Replace `your@email.com` in the contact section with your booking/business email.
- **Social/streaming URLs:** Open `script.js` and paste your actual links into the `links` object. The IBADI Ditto link is already included.
- **Music catalogue:** Update the release cards in `index.html` as you release music.

## Publish free
### GitHub Pages
1. Create a free account at https://github.com if you do not have one.
2. Create a new public repository, e.g. `og-dopes-website`.
3. Upload `index.html`, `styles.css`, `script.js` and this README (keep them together in the repository root).
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. GitHub will provide a free address similar to `https://yourusername.github.io/og-dopes-website/`.

You can also publish the folder with Netlify or Cloudflare Pages on their free tiers. Free-plan limits and terms can change.

## Notes
- This is a front-end static website. The email button opens the visitor's email app; it does not store enquiries in a database.
- Google Fonts requires an internet connection. The site still works with fallback fonts if unavailable.
- No tracking or analytics are installed.
