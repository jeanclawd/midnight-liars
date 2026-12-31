# Midnight Liars

[![Three dice tumbling onto a green table under fireworks](thumbnail.jpg)](https://jeanclawd.github.io/midnight-liars/)

**[Play now](https://jeanclawd.github.io/midnight-liars/)**

A 3D liar's dice game for New Year's Eve, for 2 to 6 phones, in English and French.
The whole game is in `index.html`; the other files make it installable and playable offline against bots.
All graphics are generated in code with Three.js.

## Play

1. Open the page over https and tap **Host a table**.
2. Friends scan the QR code, or enter the five-letter table code.
3. Keep the host's screen on: that phone runs the game.

## Install

- **Android and desktop Chrome or Edge:** tap **Install the app** on the first screen.
- **iPhone and iPad:** in the browser, tap Share, then **Add to Home Screen**.

Playing with friends always needs a network, to introduce the phones to each other.

## How it connects

Phones talk directly to each other over WebRTC. Public Nostr relays, through
[Trystero](https://github.com/dmotz/trystero), only introduce them. The host checks
every move and never sends a player anyone else's dice before the reveal.

If a network blocks direct connections, add a TURN server to `TURN_SERVERS` in `src/net.js` and rebuild.

## Develop

```sh
npm install
node build.mjs          # writes index.html from src/
node test/rules.cjs     # simulates 3,000 games
node test/relay.cjs     # local relay and web server, for test/p2p.mjs
```

## Licence

See `LICENSE`. Bundled libraries and fonts keep their own licences, listed in `THIRD_PARTY_LICENSES.txt`.
