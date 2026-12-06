# brand750.github.io

Portfolio of Brandon Nathan Haliman, AR & game developer. Served by GitHub Pages at https://brand750.github.io/

Plain HTML, CSS and JavaScript. No build step.

| File | Used for |
| --- | --- |
| `index.html` | Home page |
| `project.html` | Project page, e.g. `project.html?p=ataraxia` |
| `assets/data.js` | **All project content**: text, links, team, which images to show. Add or edit projects here. |
| `assets/home.js`, `assets/project.js` | Typing line, filters, project grid, carousels and the photo gallery |
| `assets/img/<slug>/01.webp …` | Project photos, shown in number order. Set `imgs` in `data.js` to how many there are. |
| `assets/img/icons/` | App icons for the More projects cards |
| `assets/Brandon_Nathan_Haliman_CV.pdf` | CV, downloaded from the hero and opened from the nav |
| `404.html` | Shown by GitHub Pages for missing pages |
| `assets/site.css` | Colours (Moon Mist palette), type and layout |
| `assets/fonts/` | Space Grotesk and Figtree, self-hosted, SIL Open Font License (licence files included) |

Publish: repo Settings > Pages > Build and deployment > Deploy from a branch > `main`, folder `/ (root)`.

Preview locally: `python3 -m http.server 8765`, then open http://localhost:8765/
