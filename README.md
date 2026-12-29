# Ahmed Sameh Abdelnaby

[Portfolio](https://ahmedsameh909.github.io/) · [Data and AI projects](https://ahmedsameh909.github.io/#data) · [Lens Dashboard](https://ahmedsameh909.github.io/#project/lens) · [Smart Expiry Management](https://ahmedsameh909.github.io/#project/expiry) · [EnterprisePulse AI](https://ahmedsameh909.github.io/#project/pulse)

My portfolio covers Odoo development, automation, data analysis and AI. The site is in English and offers light and dark themes.

Download a one-page PDF for [Odoo development](https://ahmedsameh909.github.io/assets/Ahmed_Sameh_Odoo_Developer_CV.pdf?v=2) or [data analytics and machine learning](https://ahmedsameh909.github.io/assets/Ahmed_Sameh_AI_Data_CV.pdf).

## Odoo projects

- [Lens Pro on Odoo Apps](https://apps.odoo.com/apps/modules/lens_dashboard_pro) · [Watch the tutorial](https://www.youtube.com/watch?v=3j1Hk9PiqKQ) · [Free version on GitHub](https://github.com/ahmedsameh909/Lens-DashBoard)
- [Smart Expiry Management on Odoo Apps](https://apps.odoo.com/apps/modules/smart_expiry_management) · [Watch the walkthrough](https://www.youtube.com/watch?v=iMFY4QxFikE)
- [EnterprisePulse dashboard](https://ahmedsameh909.github.io/#tour/pulse) · [Order lines](https://ahmedsameh909.github.io/#tour/pulse/15) · [Source datasets](https://ahmedsameh909.github.io/#tour/pulse/31)

## Running locally

Run `python3 -m http.server 8000` from this folder, then open [localhost](http://localhost:8000). GitHub Pages serves the root of the main branch directly. No build step is needed.

## Editing the portfolio

- Edit the introduction and contact information in `index.html` and the skills, experience and certifications in `site.js`.
- Add projects to `projects.js`. Each stable project ID has a link at `#project/<id>`. Use `#tour/<id>/<number>` to open a specific screenshot. The first screenshot is number 1.
- Use a WebP preview of a gallery screenshot in `assets/covers/` with the same file stem. Each card opens the first image unless its `cover` field selects a different gallery image.
- Store public demo images in `assets/projects/`. Gallery entries use the PNG filename without its extension, followed by a title and an optional explanation. Section indexes start at zero.

## Credits

The recruitment, legal, rental and store dashboards were configured in Lens on Odoo 18 using demo records. The API console shows responses from a local test run. The additional finance and plant reports use illustrative data. The original Excel screenshots are included separately.

The site uses the Manrope font, Lucide and Tabler interface icons, and Python and PostgreSQL logos from Devicon. License notices are in [assets/licenses](assets/licenses). The Odoo and Power BI marks identify the tools used in my projects. All trademarks belong to their respective owners.
