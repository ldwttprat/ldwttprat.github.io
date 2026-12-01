# The Familiarity Paradox

Live at https://lindseydewittprat.com/familiarity-paradox/

The public collection is edited here. The full-width introduction connects the collection to the blog. Entries appear six at a time, with previous/next controls and an alphabetical writer/work index. Filters, page selection, and entry links have shareable URLs; Surprise me chooses across the filtered collection. No build or package installation is needed. GitHub Pages serves the files from the repository’s `main` branch.

## Edit passages

Open [content.json in the GitHub editor](https://github.com/ldwttprat/ldwttprat.github.io/edit/main/familiarity-paradox/content.json). Find the author or passage ID, edit, and commit. The website reads this file directly; after GitHub Pages finishes publishing, refresh the page to see the change.

- `cards` contains the entries in reading order. Copy an existing entry to add one, and give it a unique `id`.
- `featured` is an ordered array of existing entry IDs selected by Lindsey for the homepage. With a selection, Featured opens first; readers can still browse all Passages and Studies. An empty array hides Featured. This is a maintainer setting, with no public editing controls. Lindsey’s December 1 selection, in order: Zhuangzi, Joni Mitchell, Sor Juana Inés de la Cruz, Akwaeke Emezi, Wangari Maathai, Mori Masahiro, Linda Tuhiwai Smith, and Gottfried Wilhelm Leibniz. Vivekananda’s Indian well-frog telling follows as the ninth featured entry, from Lindsey’s V2 Mask follow-up. Featured uses the same six-per-page navigation as the full collection.
- `collection` is `passages` or `research`. For research, `research_kind` is `ai` or `related`.
- `country` supplies the compact country line beneath the bold name, followed by `date`. Use the earliest verified date of the original work or quoted version; put edition and translation dates in `citation`. Preserve uncertainty where the original date cannot be established. The country line records documented connections, not citizenship. Keep institutions, regions, and study settings in the commentary where relevant. `short_background` and `setting` retain the fuller metadata.
- `quote` is the exact short excerpt; `context` is the curator’s commentary. Keep bibliographical qualifications in `citation` and `note`. Label translations supplied for this collection consistently with “— translation for this collection”; preserve named translators’ credits.
- `tags` holds `era`, `domain`, `geography`, and `gender`. Use the vocabulary at the top of the file. Empty arrays are allowed for collective authorship or unconfirmed identities; no unknown category appears on the page.
- `background_sources` supplies the evidence for author metadata. Geography records a documented connection, not a claim to represent a region. Study cards identify the lead author.
- `background_url` selects one reputable author or background link for further exploration. Each card has exactly one Sources disclosure containing the plain work/citation and one Explore further link. There is no separate Read the source or About the book link; card actions are Link to this entry and, where available, Listen. Study citations contain publication details, without excerpt locations, extraction notes, or verification logs; `note` and the complete `background_sources` list are retained as reference data. Comparative cross-links are removed.
- `track` links a card to a recording ID in `music.json`.
- `portrait`, when available, contains `src`, `alt`, `credit`, `source_url`, `license`, `license_url`, and `modified`. Use a local transparent cutout, preserve the author’s likeness, and record the source and applicable reuse terms. Names, creator/source links, licenses, and background-removal notes appear in the footer’s Media credits disclosure. Shared source images are credited once. Asset provenance is kept with the portraits; a portrait is optional.

Keep a research record for new selections and read the relevant source body before composing commentary. Lyrics use very short excerpts, with links to the complete work. The displayed collection is separate from the private candidate pool and reading notes.

## Edit listening

Open [music.json in the GitHub editor](https://github.com/ldwttprat/ldwttprat.github.io/edit/main/familiarity-paradox/music.json). Each recording identifies its writer and performer. YouTube entries embed the recordings Lindsey selected, with performer and uploader credits stored here and shown once in the footer’s Media credits disclosure, alongside portrait and artwork attribution. Availability depends on YouTube and the listener’s region; the embed itself links to YouTube. Nothing plays automatically. The fixed Listen button opens one cover image with a play button, a recording selector, a brief thematic note, Read the entry. Pressing play loads the selected YouTube embed; there is no separate Open player step. No separate Open player button, Video link, Listen on YouTube link, or attribution paragraph appears in the panel. The embedded player itself provides access to YouTube. Minimize keeps the loaded player in place; the × control stops and closes it. Entry links, collection tabs, pagination, filters, and browser Back/Forward update the collection without reloading the player. Choosing another recording changes playback; opening the same recording again preserves its position. Playback continuity applies within the collection, not a full refresh or leaving the site.

The unused local Lully audio asset is the unmodified Advent Chamber Orchestra performance from November 2007, from the Al Goldstein collection at ibiblio, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lully_Le_Bourgeois_Gentilhomme_-_10._Chaconne_des_Scaramouche,_Trivelins.ogg). It is licensed [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Its attribution and license are recorded here. The selected Lully recording now uses Lindsey’s Air Musica YouTube link. The audio license applies to this recording; no endorsement is implied.

IBM Plex Mono is by IBM, used under the SIL Open Font License. See `assets/OFL.txt`.

## Preview and check

From the repository root run `python3 -m http.server 8775`, then open `http://127.0.0.1:8775/familiarity-paradox/`.

Run `python3 familiarity-paradox/check.py` to catch invalid tags, broken internal references, duplicate IDs, missing attribution, and incomplete records before committing. `node --check familiarity-paradox/app.js` checks JavaScript syntax. The two HTML pages share the same script and styles; keep shared structural changes in both files.

## Reader suggestions

The “Suggest an entry” link opens the repository’s public GitHub issue form. Readers need a GitHub account. The form asks for work/author, a source, and the connection to familiarity. It does not automatically add an entry. Review suggestions in the repository’s Issues tab and vet the original before adding a card. The form is defined in `.github/ISSUE_TEMPLATE/suggest-familiarity-entry.yml`.

## Presentation notes

The persistent header links Lindsey’s name and The Familiarity Paradox. Collection tabs sit below the introduction and stay visible while reading. The footer has About the tags and one Media credits disclosure containing artwork, portrait, and recording attribution. The GitHub editing shortcut is kept in this README for the maintainer. The left-hand suggestion CTA opens the public GitHub issue form.

Every card starts with the bold author name, then country and work date, then the quotation and any translation. Editorial teaser headings and separate work-title lines are removed. Play and song titles can enter the commentary naturally; complete bibliographical titles stay under Sources.

The broad public discipline groups avoid categories with a single entry in either collection; combined filters can still yield a single match. Film joins Literature & arts. Sociology, anthropology, and business/economics join Society & culture. Psychology, animal behavior, and AI/HCI join Mind, behavior & technology. James’s discussion of familiarity and explanation is also included in the latter. The validator checks this curation constraint.

The opening image, `assets/arlequin-huquier-gillot.jpg`, is the unmodified public-domain Huquier-after-Gillot engraving already selected for the blog, copied from the approved local figure. Credit: Gabriel Huquier after Claude Gillot · Bibliothèque nationale de France · Public domain. It depicts another scene in the play, not the refrain itself. The image links to Fatouville’s entry. The Lab is named once in the combined introductory credit.

Nine existing SMA Arlequin cutouts parade across one full-width stage after the introduction, clear of the reading area. This stage stays mounted across Featured, Passages, Studies, pagination, and entry navigation; the smaller between-entry figures have been removed. The cutouts are decorative, with empty alt text and no image links or click actions. A second copy of the sequence makes the horizontal loop seamless. Desktop figures target 360–520 px tall, capped at 60% of the small viewport height; mobile figures target 220–300 px, capped at 48%. Each image is also capped at its original pixel height divided by the display’s pixel ratio. A single Pause/Play parade button controls movement. Reduced-motion preferences start with a still, horizontally scrollable strip; playback requires a deliberate click. Motion also pauses when the stage is offscreen or the browser tab is hidden. Pagination keeps its reading position behavior, and the parade does not change soundtrack playback. These existing cutouts are reused without further image edits; some were originally extracted with AI assistance. Their recorded provenance appears in Media credits, together with the opening engraving’s attribution.

December 1 recording selections: Tagore/Charulata `EA9x7-XDMzI`; Mitchell at the Isle of Wight `YgtLZCe-GSM`; Grateful Dead, December 31, 1978 `5cZC-1r4kVk`; Mercedes Sosa and guests performing Parra `krEMw8E5ZAg`; Lully via Air Musica `jcYLc_mx6p0`. The existing Sangaré selection is retained. Playback uses each video ID without YouTube’s radio-playlist parameters.

The introductory credit is one sentence: “Curated lovingly (and subjectively) by Lindsey DeWitt Prat, to accompany my Inclusive AI Lab blog.” Both navigation rows stay sticky; the top bar uses indigo, while the collection tabs sit on a pale background with a filled active tab. Both rows use slight translucency and backdrop blur, with opaque fallbacks and reduced-transparency support. Live Tagore playback was observed advancing from 39 to 89 seconds across minimizing and reopening the player.

Arlequin image provenance from the SMA asset bank: the Derby porcelain front/profile views and Meissen Frightened Harlequin (Metropolitan Museum of Art, CC0); Maurice Sand’s 1860 illustration, Tristano Martinelli’s seventeenth-century costume image, the late-sixteenth-century Fossard-type woodcut, and Michel Fokine photographed by Atelier Jaeger in 1914 (public domain); the eighteenth-century Harlequin puppet (Cooper Hewitt, public domain); Caylus after Watteau’s Head of Harlequin (Rijksmuseum RP-P-OB-42.545, CC0). The Carracci and Ceruti porters were excluded because they are not Arlequins.
