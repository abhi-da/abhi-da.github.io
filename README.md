# abhi-da.github.io

Personal academic website of Abhijeet Mishra, built with [Jekyll](https://jekyllrb.com) and a small hand-written theme (no external theme). Live at <https://abhi-da.github.io>.

## Layout

| Path | What it holds |
|---|---|
| `_pages/` | About, CV, Thesis, Contact, Blog, Notes and other top-level pages |
| `_posts/` | Blog posts |
| `_notes/` | Course notes (Mathematics for Economists, Econometrics I, Macroeconomics I, ...) |
| `_publications/`, `_talks/`, `_teaching/` | Collection entries listed on their respective pages |
| `_layouts/`, `_includes/` | The page templates: `default` (page shell), `single` (every page, note and post), `cv-archive` |
| `assets/css/main.scss`, `assets/js/site.js` | All styling, and the small script for the theme switch, contents box and notes filter |
| `_data/navigation.yml` | Top navigation bar |
| `scripts/build_cv.py`, `templates/` | Builds `assets/cv.pdf` from `_pages/cv.md` |

## Local preview

```bash
bundle install
./run.sh           # rebuilds the CV PDF, then serves at http://localhost:4000
./run.sh --build   # rebuilds the CV PDF and does a one-off build into _site/
```

`_site/` and `build/` are generated and git-ignored.

## Notes

- A note only appears on the site if its file starts with a `---` front-matter block that includes `layout`, `title`, `subject` and `order`.
- Maths uses MathJax 3, configured in `_includes/head.html` (`$...$` inline, `$$...$$` display).

## Look and feel

One centred column, no sidebar. The theme follows the visitor's system setting (light or dark) and the Dark/Light
link in the header overrides it. Colours are CSS variables at the top of `assets/css/main.scss`; change them there.
Add a new top-level page by creating a file in `_pages/` and adding it to `_data/navigation.yml`.
