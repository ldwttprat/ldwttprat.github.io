# The Familiarity Paradox

Live at https://lindseydewittprat.com/familiarity-paradox/

The public collection is edited here. No build or package installation is needed. GitHub Pages serves the files from the repository’s `main` branch.

## Edit passages

Open [content.json in the GitHub editor](https://github.com/ldwttprat/ldwttprat.github.io/edit/main/familiarity-paradox/content.json). Find the author or passage ID, edit, and commit. The website reads this file directly; after GitHub Pages finishes publishing, refresh the page to see the change.

- `cards` contains the entries in reading order. Copy an existing entry to add one, and give it a unique `id`.
- `collection` is `passages` or `research`. For research, `research_kind` is `ai` or `related`.
- `quote` is the exact short excerpt; `context` is the curator’s commentary. Keep bibliographical qualifications in `citation` and `note`.
- `tags` holds `era`, `domain`, `geography`, and `gender`. Use the vocabulary at the top of the file. Empty arrays are allowed for collective authorship or unconfirmed identities; no unknown category appears on the page.
- `background_sources` supplies the evidence for author metadata. Geography records a documented connection, not a claim to represent a region. Study cards identify the lead author.
- `related` links literature and studies by passage ID, with a short explanation of the comparison.
- `track` links a card to a recording ID in `music.json`.

Keep a research record for new selections and read the relevant source body before composing commentary. Lyrics use very short excerpts, with links to the complete work. The displayed collection is separate from the private candidate pool and reading notes.

## Edit listening

Open [music.json in the GitHub editor](https://github.com/ldwttprat/ldwttprat.github.io/edit/main/familiarity-paradox/music.json). Each recording identifies its writer and performer. YouTube entries use an official artist/label video ID, not a downloaded commercial recording. Availability depends on YouTube and the listener’s region; the player also offers a direct listening link. Nothing plays automatically, and closing the listening panel stops the player.

The Lully recording is the unmodified Advent Chamber Orchestra performance from November 2007, from the Al Goldstein collection at ibiblio, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lully_Le_Bourgeois_Gentilhomme_-_10._Chaconne_des_Scaramouche,_Trivelins.ogg). It is licensed [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Attribution and the license link appear in the player. The audio license applies to this recording; no endorsement is implied.

IBM Plex Mono is by IBM, used under the SIL Open Font License. See `assets/OFL.txt`.

## Preview and check

From the repository root run `python3 -m http.server 8775`, then open `http://127.0.0.1:8775/familiarity-paradox/`.

Run `python3 familiarity-paradox/check.py` to catch invalid tags, broken internal references, duplicate IDs, missing attribution, and incomplete records before committing. `node --check familiarity-paradox/app.js` checks JavaScript syntax. The two HTML pages share the same script and styles; keep shared structural changes in both files.

## Reader suggestions

The “Suggest an entry” link opens the repository’s public GitHub issue form. Readers need a GitHub account. The form asks for work/author, a source, and the connection to familiarity. It does not automatically add an entry. Review suggestions in the repository’s Issues tab and vet the original before adding a card. The form is defined in `.github/ISSUE_TEMPLATE/suggest-familiarity-entry.yml`.
