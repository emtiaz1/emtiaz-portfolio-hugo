# Portfolio of Montakir Emtiaz Ahmed Rafid

Live site: https://emtiaz1.github.io/emtiaz-portfolio-hugo/

A one-page portfolio built with [Hugo](https://gohugo.io) 0.167.0 (extended) on the
[LofiCode](https://github.com/madebydia/loficode-hugo-theme) theme, and published to GitHub Pages by GitHub Actions.

![Site preview](static/images/share.png)

## Run it

```bash
git clone --recurse-submodules https://github.com/emtiaz1/emtiaz-portfolio-hugo.git
cd emtiaz-portfolio-hugo
hugo server
```

Then open the address Hugo prints. If the theme folder is empty, run `git submodule update --init`.

## Edit it

| To change | Edit |
| --- | --- |
| About text | `content/_index.md` |
| Name, contact, highlights | `data/profile.yaml` |
| Experience, education, skills | `data/experience.yaml`, `data/education.yaml`, `data/skills.yaml` |
| Projects, publications | `data/projects.yaml`, `data/publications.yaml`, `data/awards.yaml` |
| Menu, site title | `hugo.yaml` |
| Colors and layout | `assets/css/main.css` |
| Logo | `layouts/partials/logo.html`, `static/favicon.svg` |

The "Download CV" button uses `static/cv.pdf`. It is a public copy without the street address and the referees' contact details.

## How it uses the theme

The theme is a Git submodule in `themes/loficode`. Hugo looks in this project's `layouts/` first, so the header,
head, base template, home page and 404 page here replace the theme's versions. The theme's meta tags and
light and dark mode setting are kept. Nothing inside the theme folder is changed.

## Deployment

Every push to `master` runs `.github/workflows/hugo.yml`, which builds the site and deploys it to GitHub Pages.

## Credits

LofiCode theme by madebydia (MIT). Lucide icons (ISC). IBM Plex fonts (SIL Open Font License).
