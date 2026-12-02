# XNK Battle v2: GitHub Pages version (no server needed)

## Upload to GitHub
1. Open your repository on github.com and DELETE the old files.
2. Add file > Upload files: drag in EVERYTHING from this folder (index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png, .nojekyll). Commit.
3. Settings > Pages > Deploy from a branch > main > / (root). Save.
4. Open https://YOUR-NAME.github.io/YOUR-REPO/ (after updating, close the tab and open it again so the new version loads).

## Play with friends
One player taps CREATE ROOM, then "Copy invite link" (or Share) and sends it. Friends open the link, type their name, tap JOIN.
Multiplayer uses free public relay servers (HiveMQ, EMQX, Mosquitto) with automatic fallback, so you do not need your own server.

## If it says it cannot reach the servers
Try Wi-Fi or mobile data (some networks block the relays). The room code's first letter after "xnk-" tells which relay server is used.
