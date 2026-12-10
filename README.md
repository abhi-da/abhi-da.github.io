# abhi-da.github.io

Personal academic website of Abhijeet Mishra, built with [Jekyll](https://jekyllrb.com) and a customised [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/) theme. Live at <https://abhi-da.github.io>.

## Layout

| Path | What it holds |
|---|---|
| `_pages/` | About, CV, Thesis, Contact, Blog, Notes and other top-level pages |
| `_posts/` | Blog posts |
| `_notes/` | Course notes (Mathematics for Economists, Econometrics I, Macroeconomics I, ...) |
| `_publications/`, `_talks/`, `_teaching/` | Collection entries listed on their respective pages |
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
- Maths uses MathJax 3, configured in `_includes/head/custom.html` (`$...$` inline, `$$...$$` display).

## Themes

The site is dark by default and has a light theme (button at the bottom right). The light theme is not a second
stylesheet: `assets/css/main.scss` re-runs the theme partials listed in `_sass/light-theme.scss` with light colours,
scoped to `html[data-theme="light"]`. Site-specific colours use the CSS variables defined near the top of `main.scss`.
