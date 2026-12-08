# Songbook

A phone-friendly song catalog that works offline. Static files only.

## Put it online (GitHub Pages)
1. Create a free GitHub account, then a new public repository (e.g. `songbook`).
2. Upload every file in this folder (Add file > Upload files), then commit.
3. Repository Settings > Pages > Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`. Save.
4. After about a minute the site is at `https://YOUR-NAME.github.io/songbook/`.

## Install on a phone
Open the link once while online.
- Android (Chrome): menu > Install app / Add to Home screen.
- iPhone (Safari): Share > Add to Home Screen.
After one online visit it opens and searches with no internet.

## Update the song list for every device
1. Edit `songs.csv` (columns: number,title,artist,volume).
2. Run `python3 make_songs.py` to regenerate `songs.json`.
   (No Python? Ask Claude to convert your list, or edit songs.json directly.)
3. Upload the new `songs.json` to the repository (replace the old one).
Every device picks up the new list the next time it is opened online.

If you change index.html or sw.js, also bump `VERSION` in sw.js.
