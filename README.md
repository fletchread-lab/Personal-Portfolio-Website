# Fletcher Read — personal portfolio

Responsive static portfolio for GitHub Pages, with a matching seven-page downloadable engineering portfolio. No website build step or runtime dependencies are required. Open `index.html` locally to inspect it. The website uses system fonts and does not require external font downloads.

## Publish

Commit `index.html`, `style.css`, `script.js`, `favicon.svg`, and the entire `assets/` directory to the publishing branch. In GitHub **Settings → Pages**, select that branch and the root directory. Asset links are relative and support the `/Personal-Portfolio-Website/` project path.

## Content sources

The content is based on Fletcher’s supplied graduate CV and engineering portfolio, with their accuracy confirmed by Fletcher. The portfolio’s more detailed research account is used for the completed CPU-only baseline evaluation. The CV supplies employment, academic results, leadership and Swindon location; the site distinguishes home location from study at Reading.

Ongoing research and group coursework are explicitly labelled. No new performance metrics, deployment claims, qualifications or project repositories have been invented. The app screenshots were extracted from the supplied portfolio PDF. Decorative website illustrations have been removed; only original app screenshots remain. The PDF retains explanatory workflow diagrams, labelled as conceptual. The 71% mark is a second-year result, not an awarded degree classification.

## Maintain

- Website content and native expandable project notes: `index.html`.
- Colours, layout and responsive styles: `style.css`.
- Optional accessible filtering: `script.js`. All seven projects remain readable without JavaScript.
- PDF source: `scripts/build_portfolio.py`.
- PDF output: `assets/Fletcher_Read_Engineering_Portfolio.pdf`.

To regenerate the PDF, install Python and run:

```sh
python -m pip install reportlab
python scripts/build_portfolio.py
```

Keep corresponding project descriptions in the website and PDF generator in sync. If adding projects, update the filter total. The PDF uses standard built-in fonts, selectable text, clickable contact links and original app screenshots; no external fonts are needed to generate it.

The attached CV is used as a source, not redistributed as a public download. The website and portfolio publish the professional email already supplied in the original portfolio; the CV’s phone number is not added.

## Technical correction

Fletcher clarified that CLIP is not a substantial part of the vehicle re-identification project. It has been removed from that project’s technology tags and description in both the website and PDF. CLIP ViT-B/32 remains specific to the separate multimodal coursework, as documented in the supplied portfolio. No replacement model or dataset is named without confirmation. The original CV attachment has not been edited.
