# Slashbeam

A LaTeX editor for people who write together on their own computers: [slashbeam.com](https://slashbeam.com)

- **Get it** on the website, or under [Releases](https://github.com/slashbeam/slashbeam/releases).
- **Problems and ideas** are welcome under [Issues](https://github.com/slashbeam/slashbeam/issues). If you'd rather not write in public, write to support@slashbeam.com.

## The website

It is what's in this repository. `node build.js` puts the pages in three languages into `docs`, which is the folder that GitHub Pages shows. What they say is in `texts.js`. The logo, the licences, and what the help calls the app's buttons come from the app itself, which has to be next to this folder, as `slashbeam`.

`node build.js 1.2.3` also makes `docs/version.json` say that this is the newest version, and then everyone who has the app gets to know. So do that after the release is there, not before. If the app's `sign.js` has signed the installer, that goes along, and the app can install it with one click. The script makes sure that the release has exactly this installer.

`node pictures/take.js en dark` takes the picture of the app again, for when its window has changed. There are six of them: in `en`, `fr` and `ar`, with and without `dark`. After that, `node build.js` puts them into `docs`.
