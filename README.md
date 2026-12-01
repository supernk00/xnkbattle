# XNK Battle: host it and play with friends

## Put it online (free, about 10 minutes)
1. Make a free account at https://github.com . Click New repository (name: xnk-battle, Public). Click "uploading an existing file", drag in ALL files from this folder (index.html, server.js, package.json, sw.js, manifest.webmanifest, both icons), then Commit.
2. Make a free account at https://render.com (sign in with GitHub). Click New > Web Service > pick your xnk-battle repo.
3. Settings: Runtime = Node, Build Command = `npm install`, Start Command = `npm start`, Instance type = Free. Click Create.
4. After a minute Render shows your link, like https://xnk-battle.onrender.com . That is your game.

## Play with friends
Everyone opens the link on phone or PC. One person taps Create room and shares the room code (for example xnk-ab12). Friends enter it and tap Join. Pick teams, then Start.

Free Render sleeps when nobody plays; the first open can take about a minute. Open the link yourself a minute before your friends.

## Test on your own Wi-Fi first (optional)
Install Node.js, open a terminal in this folder, run `npm install` then `npm start`, then open http://YOUR-PC-IP:8080 on phones on the same Wi-Fi.
