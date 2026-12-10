# Test: VU

The VU needle ballistics (ANSI C16.5) and the VU faces.

## Automated

From the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a submodule):

```sh
node tools/module-test.mjs VU.WBSps.ca
```

It runs what [test/module-test.json](test/module-test.json) lists:

- links: every link in this repo's Markdown and HTML resolves, files tracked by git, `#anchors` on their headings
- browser: the XTM built and opened headless, ANALYZERS → LOUDNESS pressed: `#visualizerStage .xtm-meter-group`, `#visualizerStage .xt-face`, `#visualizerStage .xt-scale`; no part spilling out of a module, no script error

Exit 0: every part passed or was skipped. A failure says why under the summary table; the screenshot is in the scratch folder.

## By hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Play 1 kHz at −18 dBFS (TONES → REF TONES): the VUs read 0 VU.
2. Switch the tone on and off: the needle reaches 99 % in 300 ms with a little overshoot.
3. Settings: change the meter style (standard, Sifam, Pimson, McCurdy, M405) and the VU ballistics: the face and movement follow.
4. Change the theme: each theme's default face shows.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks every Markdown link on each push, pull request and weekly
(two at a time; a 429 counts as fine). Outside links from here: add `--external` to the command above.
