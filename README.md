# Point Clustering Encoders project page

This standalone repository contains the static project page: editable HTML, CSS and
JavaScript, figures, interactive galleries, both videos, and paper/poster downloads.
It has its own Git history and contains no model implementation or training code.
No build step or external runtime dependency is required to serve the page.

## Preview locally

From the repository root:

```sh
python -m http.server 3000 --bind 127.0.0.1
```

Open <http://127.0.0.1:3000/>. Use an HTTP server rather than opening `index.html`
directly, because the galleries and paper download use `fetch`.

## Editing

- `index.html`: page content and result tables.
- `style.css`: layout and NVIDIA green / Penn blue styling.
- `app.js` and `paper.js`: RAP stages, galleries, metric switches and downloads.
- `assets/`: figures, videos and gallery manifests.
- `data/paper_results.json`: paper table data and provenance for checking edits.
  The page renders the tables already present in `index.html`.
- `files/`: complete poster PDF, editable poster, and two paper PDF chunks.
  The Paper button joins both chunks into the original PDF in the browser.

The active page was copied into this independent repository on 2026-11-30, with
the latest poster wording included. Unused assets, review screenshots, internal
code-file references and host-specific configuration were excluded. The original
research asset-generation scripts are not needed to serve or edit this static page.

## Hosting status

The website repository is intended to remain private until the project page is
ready for release. The separate model-code repository can stay private when this
website repository becomes public. No deployment workflow is included, and adding
these files does not enable GitHub Pages or change either repository's visibility.

When publication is authorized, GitHub Pages can serve `main` at `/ (root)` from
this repository. All local asset URLs are relative, so the page works under its
repository path as well as a custom domain.

The poster QR code targets the planned GitHub Pages address:
<https://vaghato.github.io/pceprojectpage/>. It will work once Pages is enabled at
that address; it does not point to the private review preview.

The Code button remains disabled. The talk and slides links open the
[official NeurIPS presentation page](https://neurips.cc/virtual/2026/loc/sydney/poster/154909).
No slide deck is copied here.

## License

The website's HTML, CSS and JavaScript are available under the [MIT license](LICENSE).
The paper, poster, scientific figures, videos and logos are not covered by this
software license; their applicable copyright, license and trademark terms remain
in effect.
