# Dan Woto Photo archive

This directory is a public-file mirror of `http://danwoj.com/photo/`, captured on
December 19, 2026 for migration and version control.

## What was recovered

- `index.html` — the original static entry point
- `css/style.css` — gallery and modal styling
- `js/slideshow.js` — modal, slideshow, keyboard, and click behavior
- `img/1.jpg` through `img/15.jpg` — full-resolution photos
- `img/square/1-square.jpg` through `img/square/15-square.jpg` — gallery thumbnails
- `img/logos/instagram.jpg` — an unused/commented-out logo asset still present on the server

The original server exposes `index.html` and returns 404 for `index.php`. No PHP
is required for this project. The HTML still references the same external jQuery
3.5.1 CDN URL as the original site so that the archived source remains a 1:1
copy of the publicly served project.

## Deploy

There is no build step. Publish the contents of this directory as a static site,
with `index.html` at the web root. It is suitable for any static host or ordinary
web server.

## Recovery boundary

This archive contains every file exposed by the site's public HTML and its
directory listings. Server-only files that HTTP does not expose—such as Apache
configuration, credentials, logs, or backups—cannot be recovered this way.
