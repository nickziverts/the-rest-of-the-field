# The Rest of the Field

Astra, 2026

## Build

On Linux use Node.js 24, npm, Python 3.12, g++, DejaVu Sans, FFmpeg and ffprobe 7 with libx264 and AAC. Run these from this directory.

```sh
npm install --no-save @napi-rs/canvas@0.1.100
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
bash build.sh
```

The film, loop and print go into `out/`. For the paper version alone, use `bash build.sh print`. Print the PDF on US Letter in landscape at actual size. The folded width is 4 inches. The build also leaves a digital proof of the closed strip in `result.png`.

## Camera

The finish line is fixed at x = 720. The function `record` in `art.js` draws a one-pixel sample there for each of the 5,760 columns of the strip, starting at the right. Adjacent columns are 7/6000 second apart. The track and the film strip share the same pose functions. The movie samples them at 30 frames per second.

The center of the 8 stays on the line from 2.74 to 6.66 seconds. At 600 dots per inch this makes 5.6 inches of paper. Each pleat takes up 2.8 inches.

## Parts

- `art.js` draws the runners and operates the camera.
- `backdrop.js` draws the stadium and crowd.
- `frames.js` draws the butterfly, the scales and the advancing strip.
- `compose.js` lays out the creases and folds the print.
- `plate.js` and `movie.js` are separate entry points. The build joins each to the shared drawing code.
- `folio.py` sets the printable page and checks a 300 dpi proof.
- `foley.py` generates the stereo soundtrack at 48 kHz.
- `paper.cpp` makes the grain for the movie. The GIF leaves out this pass.
- `shoot.sh`, `publish.sh` and `small.sh` encode the local files.

## Cover and screening

Run `bash cover.sh` here to make the title card in `out/cover.jpg`. It uses the same running cycle as the film. The extra font is Nimbus Roman Bold Italic from URW Base 35.

The screening page is `../index.html`. It uses the MP4, printable PDF, cover and player in `../docs/`. To watch locally, run `python3 -m http.server 8080 --bind 127.0.0.1 --directory ..` and visit `http://127.0.0.1:8080/`.

The folding test in `folio.py` checks a 300 dpi rendering of the PDF. It compares the jersey at the two cutoffs and inspects the remaining lanes for traces of the other runners. The physical folds depend on print scaling, paper thickness and the placement of the creases.
