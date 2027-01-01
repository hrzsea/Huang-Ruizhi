# Ruizhi Huang (黄瑞芝) — Personal Homepage

Personal academic & life homepage for **Ruizhi Huang (黄瑞芝)**, Tenured Associate Professor at the Institute of Mathematics, Academy of Mathematics and Systems Science (AMSS), Chinese Academy of Sciences.

- **GitHub Pages**: [https://hrzsea.github.io/Huang-Ruizhi/](https://hrzsea.github.io/Huang-Ruizhi/)
- **Companion Google Site**: [https://sites.google.com/site/hrzsea/](https://sites.google.com/site/hrzsea/)
- **Google Scholar**: [Ruizhi Huang](https://scholar.google.com/citations?user=V0LxlsYAAAAJ&hl=zh-CN)

## Site Structure

- `index.html` — Home: biography, monographs (*Comparison Techniques on Inert Top Cell Attachments*, Springer LNM Vol. 2415; *Unstable Homotopy Decompositions*, World Scientific 2025), recent 2026 preprints & publications, appointments/education, and overview of Academia · Education · Life.
- `research.html` — Research themes, monographs, multi-tag filterable & searchable list of 42 papers/preprints with coauthor links, expository notes, and collaborators.
- `teaching.html` — Undergraduate & graduate courses (*Basic Topology*, *Advanced Algebraic Topology*, *Topological K-Theory*, *Homology Theory*) with expandable syllabi and mentorship.
- `life.html` — Wu Bai motto, curated Beijing hiking & cycling gallery (with lightbox), full 14-album trail log, Fred Cohen tribute, and links to all 14 essays on Google Sites.
- `activities.html` — Organized seminars & conferences (`AMSS Topology Seminar`, `Unstable Homotopy Forum I–III`, Tianyuan workshops), conference & seminar talks archive, and useful links.
- `assets/` — Custom stylesheet (`css/style.css`), progressive-enhancement script (`js/main.js`), minimalist SVG favicon (`favicon.svg`), and locally hosted images (`images/`).
- `.nojekyll` — Ensures GitHub Pages serves the static files directly without Jekyll processing.

## Publishing to `hrzsea/Huang-Ruizhi`

Because this site uses pure static HTML/CSS/JS with relative paths, it works out of the box on `https://hrzsea.github.io/Huang-Ruizhi/`.

### Option A: Upload directly via GitHub Web UI (no Git CLI required)
1. Open [https://github.com/hrzsea/Huang-Ruizhi](https://github.com/hrzsea/Huang-Ruizhi).
2. Remove the legacy `index.md` and `_config.yml` files (so `index.html` takes precedence cleanly).
3. Click **Add file → Upload files**, drag all files and folders from this directory (`index.html`, `research.html`, `teaching.html`, `life.html`, `activities.html`, `.nojekyll`, `README.md`, and the `assets/` folder) into the upload box, and commit to `master`.
4. Wait ~1–2 minutes and open `https://hrzsea.github.io/Huang-Ruizhi/`.

### Option B: Push via Git CLI (if Git is installed)
```bash
git clone https://github.com/hrzsea/Huang-Ruizhi.git
cd Huang-Ruizhi
git rm -f index.md _config.yml
# Copy all files from this folder into the cloned repo
git add .
git commit -m "Launch redesigned academic, teaching, and life homepage"
git push origin master
```

## Linking Back from Google Site (双向互链)

This GitHub homepage already links to your Google Site in the top navigation bar, hero quick links, companion banner, Life/Photos/Essays pages, and footer.

To complete the mutual link on [https://sites.google.com/site/hrzsea/](https://sites.google.com/site/hrzsea/), add one line near the top of your Google Site homepage (right beside your quick links):

> **GitHub Homepage (Mirror & Latest Updates / 中国大陆直连):** [https://hrzsea.github.io/Huang-Ruizhi/](https://hrzsea.github.io/Huang-Ruizhi/)
