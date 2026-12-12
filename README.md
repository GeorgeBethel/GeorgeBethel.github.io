# George Okoroafor, portfolio site

Static site for GitHub Pages: `index.html`, `style.css`, `main.js`. No build step, no external libraries.

## Page structure
1. Header: name, tabs (Bio / Industry / Education), contact box and photo.
2. Research: short summary, a demo carousel with topic buttons, and the ICMLA paper.
3. Projects: list of all projects. Image or title opens a video where one is set.
4. News: dated entries with type tags, plus an "Older news" fold.
5. Reports: PDFs.
6. Light/dark toggle in the top bar.

## Publish
1. Create a repo named `georgebethel.github.io` and upload these files (keep the folders).
2. Settings > Pages > deploy from the `main` branch.

## Add pictures
Put each image in `images/` under the file name shown on its placeholder, for example `images/autonomous-vehicle.jpg`.
Add your photo as `images/george.jpg`.

## Make something play a video
Use MP4 (H.264) in `videos/`, kept well under 100 MB (GitHub rejects larger files). For long videos use YouTube.

- Project list (opens a pop-up player): on the `<article class="item">`, add `has-video` to the class and a data attribute.
  `<article class="item has-video" data-video="videos/autonomous-vehicle.mp4">`
  `<article class="item has-video" data-youtube="-25BSNrPZ1w">`
- Research carousel (plays in place): on the `<figure class="slide">`, add the same data attribute and put this button inside the `<div class="media">`, after the `<img>`:
  `<button type="button" class="bigplay" aria-label="Play video: Title"><span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13l11-6.5z"/></svg>Play video</span></button>`
  The YOLOv4 slide is a working example.

## Edit the text
- Availability line and bio: the three `pane-` blocks near the top of `index.html`.
- News: the `news-group` blocks. Add a new `<li class="news-item">` with a tag (Project, Paper, Milestone, Software).
- Reports: copy the commented example in the Reports section and put the PDF in `reports/`.
