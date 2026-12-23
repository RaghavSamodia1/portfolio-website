# Raghav Samodia's portfolio

Address once published: https://raghavsamodia1.github.io/portfolio-website/

## Run it

```sh
npm install
npm run dev     # http://localhost:4321/portfolio-website/
npm run ci      # tests, type check and build, the same as on GitHub
```

## Where things are

| To change | Open |
| --- | --- |
| Email, phone, LinkedIn and other links, work history | `src/config.ts` |
| Résumé | `public/raghav-samodia-resume.pdf` (keep the name) |
| Case studies | `src/content/work/` |
| Smaller projects | `src/content/more/` |
| First screen | `src/components/Board.astro` |
| The four toys | `src/components/*Toy.astro`, with their rules in `src/lib/` |
| Colours and type | `src/styles/global.css` |
| Picture shown when the link is shared | `public/og.jpg` |

**Add LinkedIn:** paste the full address into `linkedin` in `src/config.ts`. It is hidden while empty.

**Add a smaller project:** add a file to `src/content/more/`.

```md
---
order: 10
name: Project name
line: One sentence about it.
year: '2025'
picture: ../../assets/more/picture.jpg
alt: What the picture shows
link: https://www.behance.net/gallery/…
---
```

Only `order`, `name` and `line` are needed. A project with a picture becomes a tile. One without becomes a line in the list.

**Add a case study:** copy a file in `src/content/work/` and change it. The file name becomes the address, and `order` sets its place.

## Publish

Every push to `main` is tested, built and published by `.github/workflows/site.yml`. The first time only, set Settings > Pages > Source to **GitHub Actions**.

## Fonts

Anek Latin, Barlow, Eczar and Figtree, all under the SIL Open Font License. The text is in `src/fonts/OFL.txt`.
