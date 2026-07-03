# Āpastamba Kalpa Sūtra — Study Edition

A free, static, multilingual reference site for the Āpastamba Gṛhya Sūtra
and Dharma Sūtra, with commentary in English, Sanskrit, Hindi, Telugu,
Kannada and Tamil. Built for teachers and students to browse, search, and
read side by side — no server, no database, no build step required.

## File structure

```
apastamba-site/
├── index.html          ← the whole site (one page, JS-driven routing)
├── css/style.css        ← all styling
├── js/app.js             ← rendering, search, language switching, routing
├── data/content.js       ← ALL YOUR CONTENT LIVES HERE
└── README.md
```

## Adding your content

Open `data/content.js`. Every sutra is one JavaScript object inside the
`entries` array. Copy an existing entry, change the `id` to something
unique, and fill in:

- `sanskrit_text` — the mūla (root) Sanskrit text
- `commentary.en`, `commentary.sa`, `commentary.hi`, `commentary.te`,
  `commentary.kn`, `commentary.ta` — your commentary in each language

Leave a language's commentary as an empty string `""` if you don't have
that translation yet — the site will show "Not yet translated" in that
language automatically, so nothing looks broken.

`prashna`, `patala`, `khanda` and `ref` are just for your own
organization/display — edit the `ref` string to match whatever numbering
convention (e.g. traditional Kāṇḍikā numbering) you're using.

You do **not** need to touch `index.html`, `app.js`, or `style.css` to add
content — only `content.js`.

## Running it locally

Because it's a static site, you can just double-click `index.html` to open
it in a browser. Some browsers restrict local file access for scripts, so
if content doesn't load, run a tiny local server instead:

```bash
# from inside the apastamba-site folder
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publishing to GitHub Pages (free hosting)

1. Create a new repository on GitHub (e.g. `apastamba-sutras`)
2. Upload all the files in this folder to the repo (keep the folder
   structure — `css/`, `js/`, `data/` must stay as subfolders)
3. In the repo: **Settings → Pages**
4. Under "Build and deployment", set **Source: Deploy from a branch**,
   branch: `main`, folder: `/ (root)` → **Save**
5. GitHub gives you a URL like `https://yourusername.github.io/apastamba-sutras/`
   within a minute or two

## Connecting your GoDaddy domain

1. In your GitHub repo: **Settings → Pages → Custom domain** → enter your
   domain (e.g. `apastambasutra.com`) → Save. This creates a `CNAME` file
   in your repo automatically.
2. In GoDaddy: **My Domains → DNS → Manage** for your domain, add:
   - Four **A records** pointing `@` to GitHub's IPs:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One **CNAME record**: `www` → `yourusername.github.io`
3. Back in GitHub Pages settings, tick **Enforce HTTPS** once it becomes
   available (can take a few hours after DNS updates)

## Notes on the sample content

The three entries currently in `content.js` are placeholders (marked
"Sample" / with bracketed instructions) so you can see the site working
end to end. Replace them with your real sutra text and commentary —
the layout, search, and language switching will work the same way no
matter how many entries you add.

## Ideas for extending it later

- Add an audio pronunciation clip per sutra (just add an `<audio>` tag
  in `app.js`'s `renderEntry` function, with a file path field in
  `content.js`)
- Add a "teacher notes" field, shown only via a toggle, for classroom use
- Split `content.js` into multiple files (one per Prashna) once it grows
  large, and combine them with an extra `<script>` tag each in `index.html`
