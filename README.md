# Nadim's PhD Interview Lab

A public 300-problem Python and Java study workspace for CS / ML PhD interviews.

**Live site:** https://nadim-phd-interview-lab.abrar-hayat-8991.chatgpt.site

## Coverage

- 300 distinct LeetCode problems, with concise original problem summaries and interview preparation notes.
- 300 Python and 300 Java solutions.
- 300 captioned MP4 walkthroughs, interactive chapter playback and state tracing in the website.
- 300 per-problem PDF slide packs.
- 200 independent concept flashcards and multiple-choice questions in 20 decks; topic and priority filters, recall progress, quiz feedback and missed-question retry. Problem-level interview Q&A remains in the 300 lessons.
- Personal priority tiers are study recommendations, not an assertion that every interview will cover these problems.

## Bengali complexity classroom

Open **Complexity (বাংলা)** to study 23 lessons with original, beginner-friendly real-world Bengali stories, 102 visual animation frames (step, replay and autoplay), worked examples with exact counts, 23 directly related Python/Java code pairs, correctness proofs, a 15-pattern operation-count simulator, a growth comparison chart, and 20 Bengali practice questions. The independent course stores progress in this browser. Formal content is in `dist/assets/complexity-data.js`; animated stories and matching code are in `dist/assets/complexity-stories.js`, with the player in `dist/assets/complexity-story-ui.js`. UI and styles are in `dist/assets/complexity-bn.js` and `dist/assets/complexity-bn.css`. The two original Noto Sans Bengali font files are bundled under SIL OFL 1.1 with their distribution license in `dist/assets/fonts/NOTO-LICENSE.txt`.

## Attribution

The first 34 lessons use original code. Most additional code implementations are adapted from the MIT-licensed [walkccc/LeetCode](https://github.com/walkccc/LeetCode) by Peng-Yu Chen (copyright 2022). The exact source per language is recorded in `dist/assets/problems.json`; individual downloaded source code includes its attribution. See `WALKCCC-LICENSE.txt`. The study explanations, examples, interview questions, and media are independently authored. The official problem statement is linked by name rather than reproduced in full.

## Run locally

1. Download or clone the repository. Extract the media packs into the repository root if you want offline PDF and video playback; the packs contain `dist/pdfs/` and `dist/videos/`.
2. Run `python -m http.server 8000 --directory dist` and open http://localhost:8000.
3. In the problem library, open a lesson, select Python or Java, view the video, or download its PDF slides.

The 200 concept cards and quiz questions are in `dist/assets/concepts.json`, with editable source in `concepts.tsv`. The 300 lessons themselves are contained in the JSON catalog; code downloads are under `dist/solutions/`. The site doesn't need a backend. Progress stays in the browser.

## Regenerate media

Requires Python, reportlab, Pillow, PyMuPDF, DejaVu fonts, and ffmpeg.
```sh
python generate_media.py --missing
```
The existing problem catalog is authoritative. Use `build_expansion.py` only if you need to rebuild from the TSV and source code snapshot. The standalone `content.py` script contains the original 34 lessons.

## Verification

Python syntax, unique problem IDs, downloadable asset presence, PDF page extraction and bounds, and MP4 metadata have been checked. The solutions have not all been independently judge-tested or Java-compiled for this release.
