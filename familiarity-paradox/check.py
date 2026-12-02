"""Check edited collection data and its internal links before publication."""
from pathlib import Path
import json
import re
from collections import Counter

ROOT = Path(__file__).resolve().parent
data = json.loads((ROOT / 'content.json').read_text())
music = json.loads((ROOT / 'music.json').read_text())
cards = data['cards']
vocabulary = {f['id']: f['terms'] for f in data['facets']}
ids = {c['id'] for c in cards}
track_ids = {t['id'] for t in music}
assert len(ids) == len(cards), 'Duplicate passage IDs'
featured = data.get('featured', [])
assert isinstance(featured, list) and all(isinstance(ident, str) for ident in featured), 'Featured must be an array of entry IDs'
assert len(featured) == len(set(featured)), 'Duplicate featured IDs'
assert all(ident in ids for ident in featured), 'Unknown featured entry'
assert len(track_ids) == len(music), 'Duplicate recording IDs'
for card in cards:
    for key in ('id', 'author', 'quote', 'context', 'work', 'citation', 'url', 'date', 'country', 'short_background'):
        assert card.get(key), f'{card["id"]}: missing {key}'
    assert re.fullmatch(r'[a-z0-9-]+', card['id']), card['id']
    assert card['collection'] in ('passages', 'research'), card['id']
    assert card['url'].startswith('https://'), card['id']
    assert card.get('background_sources'), f'{card["id"]}: missing author source'
    for facet, terms in card['tags'].items():
        assert facet in vocabulary, f'Unknown facet {facet}'
        assert all(t in vocabulary[facet] for t in terms), f'{card["id"]}: unknown tag'
    assert all(card['tags'].get(f) for f in ('era', 'domain', 'geography')), f'{card["id"]}: unpopulated facet'
    if card.get('track'): assert card['track'] in track_ids, card['id']
    assert card.get('portrait'), f'{card["id"]}: every entry needs an image'
    if portrait := card.get('portrait'):
        assert (ROOT / portrait['src']).is_file(), f'{card["id"]}: missing portrait file'
        assert all(portrait.get(key) for key in ('alt', 'credit', 'source_url', 'license', 'license_url')), f'{card["id"]}: incomplete portrait attribution'
        assert portrait['source_url'].startswith('https://') and portrait['license_url'].startswith('https://'), card['id']
    assert card.get('background_url', '').startswith('https://'), f'{card["id"]}: missing exploration link'
for track in music:
    assert track['passage'] in ids, track['id']
    assert track.get('artist') and track.get('credit'), track['id']
    assert track.get('context'), f'{track["id"]}: missing listening context'
    if track['type'] == 'youtube': assert re.fullmatch(r'[\w-]{11}', track['video']), track['id']
    elif track['type'] == 'audio':
        assert (ROOT / track['src']).is_file(), track['id']
        assert track.get('license_url'), track['id']
    else: raise AssertionError(f'Unknown player type {track["type"]}')
print(f'Checked {len(cards)} entries and {len(music)} recordings')
for collection in ('passages', 'research'):
    subset = [c for c in cards if c['collection'] == collection]
    disciplines = Counter(t for c in subset for t in c['tags']['domain'])
    # Lindsey chose Science & technology for Mori on 2026-12-02 while foundational companions are found; remove once it holds two.
    allowed = {('passages', 'science-technology')}
    assert all(n > 1 or (collection, term) in allowed for term, n in disciplines.items()), f'{collection}: broaden singleton disciplines {disciplines}'
    print(collection, len(subset))
    for facet in ('era', 'domain', 'method', 'geography', 'gender'):
        print(' ', facet, dict(Counter(t for c in subset for t in c['tags'].get(facet, []))))
