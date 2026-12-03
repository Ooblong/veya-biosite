# Veya · bio link site

A lightweight bio link page for Veya, styled to match sairahgonzalez.oplex.ai.
Plain HTML, CSS and JavaScript — no build step.

## Updating content

Edit **`config.js`** only. It holds:

- name, role line, intro and portrait
- social icons and the email address (tap-to-copy)
- link cards (title, description, link, photo)
- enquiry form services and where enquiries are sent

Anything starting with `PLACEHOLDER` shows as "Coming soon" and isn't clickable.

## Preview locally

```
npx serve -l 5190 .
```

Then open http://localhost:5190. While previewing locally, links to the live
portfolio open the local copy instead (see `localPreview` in `config.js`).

`_preview/phones.html` shows the page in iPhone frames (not deployed).

## Deploy

Import this repo into Vercel as a static site (Framework preset: "Other",
no build command, output directory: root). `vercel.json` adds image caching.
