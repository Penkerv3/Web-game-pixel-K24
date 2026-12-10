# MILLSTEAD — Free Medieval Farm Mini Pack

A small, game-ready sample from Pixel Engine, designed to pair with [MARCHKEEP](https://mmorwynn.itch.io/marchkeep).

## Contents

Six models: windmill, watermill, barn, granary, wheat field and supply cart. Each has four rotations, summer/winter looks, day/night/off colour passes, separate ground shadow, normal and ID passes, two scales, and pivot metadata. Includes terrain tiles, matching JSON manifests, 8-frame mill animation strips and transparent looping GIFs. No engine-specific scene is required.

## Import

Use `manifest.json` for file paths, pixel bounds, pivots and grid footprints. Place each sprite with its pivot on the intended ground point; draw its matching shadow first. `large` uses a 64×32 px cell and `small` uses 32×16 px. Use nearest-neighbour filtering, no mipmaps, and straight-alpha RGBA. `animations.json` defines strip frame size, pivot, frame time and loop behavior.

Open `CATALOGUE.html` for the offline sprite browser. The included `scenes/farmstead.json` is engine-neutral placement data with a PNG composition.

## License

Free for personal and commercial projects, including games and video. Credit is appreciated but not required. You may distribute the assets embedded in a completed project; do not resell, sublicense or redistribute the standalone files or modified versions as an asset pack or stock library. Provided as-is, without warranty. No affiliation with Stronghold or its publisher is implied.

## Store theme

BG `#f1f0ec` · BG 2 `#f7f6f3` · Text `#151515` · Link `#151515`

## Paste-ready itch.io description

```html
<p><strong>Give a quiet corner of your strategy map a working harvest.</strong> MILLSTEAD is a free, compact medieval farm sample made with Pixel Engine and designed to pair with <a href="https://mmorwynn.itch.io/marchkeep">MARCHKEEP</a>.</p>
<h2>Build a little working valley</h2><p>Place a windmill and watermill beside the barn, granary, wheat and supply cart. Both mills include looping animation strips and transparent GIF previews.</p>
<h2>Ready for your renderer</h2><p>Every included model has four rotations, summer, winter and night looks, two pixel scales, separate shadow and normal passes, pivots and JSON metadata. Matching terrain tiles and masks are included so the sample uses the same grid and conventions as MARCHKEEP.</p>
<blockquote><p><strong>Want the full medieval strategy world?</strong> <a href="https://mmorwynn.itch.io/marchkeep">Get MARCHKEEP</a> for castles, modular walls, towns, industry, military assets, more agriculture and additional terrain.</p></blockquote>
<p><small>Free to use in personal and commercial projects. Do not redistribute the standalone files as an asset collection. AI disclosure: generator and packaging code were written with AI assistance; the sprites are procedurally modelled and rendered, with no AI-generated raster art.</small></p>
```

## Custom CSS

```css
.view_game_page .right_col{display:block!important}.formatted_description{color:#151515;font:15px/1.65 Lato,Arial,sans-serif}.formatted_description h2{font:13px Silkscreen,monospace;letter-spacing:.08em;text-transform:uppercase;margin:34px 0 10px;padding-bottom:8px;border-bottom:1px solid #dddbd4}.formatted_description a{color:#151515;text-underline-offset:3px}.formatted_description blockquote{margin:22px 0;padding:14px 18px;background:#f7f6f3;border-left:3px solid #8d4d4a}.formatted_description img{image-rendering:pixelated}
```
