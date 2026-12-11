# Azeem Ahmed Khan | Portfolio

Personal portfolio website of **Azeem Ahmed Khan**, MSc Data Science (University of East London) and PhD aspirant in Machine Learning, AI, Cybersecurity, Explainable AI and Anomaly Detection.

**Live site:** https://azkhan980.github.io/

## What is in this repo

| File | Purpose |
|---|---|
| `index.html` | The single-page site |
| `tailwind.css` | Compiled Tailwind CSS 3.4 build |
| `extras.css` | Self-hosted fonts, icons, focus and skip-link styles |
| `script.js` | Mobile menu, certificate marquee, footer year, frame protection |
| `fonts/` | Inter, JetBrains Mono and a subset of Font Awesome icons |
| `Azeem_Ahmed_Khan_CV.pdf` | Current CV (linked from the Download CV buttons) |
| `404.html`, `robots.txt`, `sitemap.xml` | Error page and search-engine files |
| `tools/check_site.py` | Pre-upload checker (Python, standard library only) |

## Security notes

- Strict Content Security Policy (everything loads from this site only, no inline scripts or styles)
- No third-party scripts, fonts or trackers
- External links use `rel="noopener noreferrer"`
- Security reports: see [SECURITY.md](SECURITY.md)

## Checking the site before uploading

```
python3 tools/check_site.py            # report problems
python3 tools/check_site.py --sitemap  # also refresh the sitemap date
```

It looks for missing files, dead `#anchors`, duplicate ids, images without alt text, third-party resources that the CSP would block, broken structured data and missing SEO tags. It exits with code 1 if anything is wrong.

## Updating the CV

Replace `Azeem_Ahmed_Khan_CV.pdf` with the new file and keep the same name. Both Download CV buttons will pick it up.

## Licence

The website source code is released under the MIT Licence (see [LICENSE](LICENSE)). The personal content (text, CV, photos, logo and publication details) is not covered by that licence and stays all rights reserved.

## Contact

See the [Contact section](https://azkhan980.github.io/#contact) of the site, or find me on [LinkedIn](https://www.linkedin.com/in/azeemahmedkhan/).
