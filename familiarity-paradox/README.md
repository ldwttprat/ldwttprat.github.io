# The Familiarity Paradox

Live at https://lindseydewittprat.com/familiarity-paradox/

The public collection is edited here. The full-width introduction connects the collection to the blog. Entries appear six at a time, with previous/next controls and an alphabetical writer/work index. Filters, page selection, and entry links have shareable URLs; Surprise me chooses across the filtered collection. No build or package installation is needed. GitHub Pages serves the files from the repository’s `main` branch.

## Edit passages

Open [content.json in the GitHub editor](https://github.com/ldwttprat/ldwttprat.github.io/edit/main/familiarity-paradox/content.json). Find the author or passage ID, edit, and commit. The website reads this file directly; after GitHub Pages finishes publishing, refresh the page to see the change.

- `cards` contains the entries in reading order. Copy an existing entry to add one, and give it a unique `id`.
- `collection` is `passages` or `research`. For research, `research_kind` is `ai` or `related`.
- `country` supplies the compact country line beneath the bold name, followed by `date`. It records documented connections, not citizenship. Keep institutions, regions, and study settings in the commentary where relevant. `short_background` and `setting` retain the fuller metadata.
- `quote` is the exact short excerpt; `context` is the curator’s commentary. Keep bibliographical qualifications in `citation` and `note`.
- `tags` holds `era`, `domain`, `geography`, and `gender`. Use the vocabulary at the top of the file. Empty arrays are allowed for collective authorship or unconfirmed identities; no unknown category appears on the page.
- `background_sources` supplies the evidence for author metadata. Geography records a documented connection, not a claim to represent a region. Study cards identify the lead author.
- `background_url` selects one reputable author or background link for further exploration. The Sources disclosure shows only the citation and this link. Study citations contain publication details, without excerpt locations, extraction notes, or verification logs; `note` and the complete `background_sources` list are retained as reference data. Comparative cross-links are removed.
- `track` links a card to a recording ID in `music.json`.

Keep a research record for new selections and read the relevant source body before composing commentary. Lyrics use very short excerpts, with links to the complete work. The displayed collection is separate from the private candidate pool and reading notes.

## Edit listening

Open [music.json in the GitHub editor](https://github.com/ldwttprat/ldwttprat.github.io/edit/main/familiarity-paradox/music.json). Each recording identifies its writer and performer. YouTube entries embed the recordings Lindsey selected, with performer and uploader credits stored here and shown in each linked entry’s Sources section. Availability depends on YouTube and the listener’s region; the player also offers a direct listening link. Nothing plays automatically. The fixed Listen button opens one cover image with a play button, a recording selector, a brief thematic note, Read the entry, and Video. Pressing play loads the selected YouTube embed; there is no separate Open player step. No separate Open player button or attribution paragraph appears in the panel. Minimize keeps the loaded player in place; the × control stops and closes it. Entry links, collection tabs, pagination, filters, and browser Back/Forward update the collection without reloading the player. Choosing another recording changes playback; opening the same recording again preserves its position. Playback continuity applies within the collection, not a full refresh or leaving the site.

The unused local Lully audio asset is the unmodified Advent Chamber Orchestra performance from November 2007, from the Al Goldstein collection at ibiblio, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lully_Le_Bourgeois_Gentilhomme_-_10._Chaconne_des_Scaramouche,_Trivelins.ogg). It is licensed [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Its attribution and license are recorded here. The selected Lully recording now uses Lindsey’s Air Musica YouTube link. The audio license applies to this recording; no endorsement is implied.

IBM Plex Mono is by IBM, used under the SIL Open Font License. See `assets/OFL.txt`.

## Preview and check

From the repository root run `python3 -m http.server 8775`, then open `http://127.0.0.1:8775/familiarity-paradox/`.

Run `python3 familiarity-paradox/check.py` to catch invalid tags, broken internal references, duplicate IDs, missing attribution, and incomplete records before committing. `node --check familiarity-paradox/app.js` checks JavaScript syntax. The two HTML pages share the same script and styles; keep shared structural changes in both files.

## Reader suggestions

The “Suggest an entry” link opens the repository’s public GitHub issue form. Readers need a GitHub account. The form asks for work/author, a source, and the connection to familiarity. It does not automatically add an entry. Review suggestions in the repository’s Issues tab and vet the original before adding a card. The form is defined in `.github/ISSUE_TEMPLATE/suggest-familiarity-entry.yml`.

## Presentation notes

The persistent header links Lindsey’s name and The Familiarity Paradox. Collection tabs sit below the introduction and stay visible while reading. The bottom has only the tag explanation; the GitHub editing shortcut is kept in this README for the maintainer. The left-hand suggestion CTA opens the public GitHub issue form.

Every card starts with the bold author name, then country and work date, then the quotation and any translation. Editorial teaser headings and separate work-title lines are removed. Play and song titles can enter the commentary naturally; complete bibliographical titles stay under Sources.

The broad public discipline groups avoid categories with a single entry in either collection; combined filters can still yield a single match. Film joins Literature & arts. Sociology, anthropology, and business/economics join Society & culture. Psychology, animal behavior, and AI/HCI join Mind, behavior & technology. James’s discussion of familiarity and explanation is also included in the latter. The validator checks this curation constraint.

The opening image, `assets/arlequin-huquier-gillot.jpg`, is the unmodified public-domain Huquier-after-Gillot engraving already selected for the blog, copied from the approved local figure. Credit: Gabriel Huquier after Claude Gillot · Bibliothèque nationale de France · Public domain. It depicts another scene in the play, not the refrain itself. The image links to Fatouville’s entry. The Lab is named once in the introductory companion line, with the 2026–27 fellowship date.

Small Arlequin cutouts appear beside the bottom pagination on selected pages. Clicking one opens a surprise entry from the current selection. The three existing assets come from the SMA talk’s asset bank: the front and profile porcelain Harlequin cutouts (Metropolitan Museum of Art, CC0) and the existing cutout of Maurice Sand’s 1860 Arlequin illustration (public-domain source). They are reused without further image edits.

December 1 recording selections: Tagore/Charulata `EA9x7-XDMzI`; Mitchell at the Isle of Wight `YgtLZCe-GSM`; Grateful Dead, December 31, 1978 `5cZC-1r4kVk`; Mercedes Sosa and guests performing Parra `krEMw8E5ZAg`; Lully via Air Musica `jcYLc_mx6p0`. The existing Sangaré selection is retained. Playback uses each video ID without YouTube’s radio-playlist parameters.
