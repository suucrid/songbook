#!/usr/bin/env python3
"""Turn songs.csv into songs.json. Run: python3 make_songs.py
CSV columns: number,title,artist,volume (header row optional, artist and volume optional)."""
import csv, json, datetime, sys

src = sys.argv[1] if len(sys.argv) > 1 else 'songs.csv'
songs = []
with open(src, newline='', encoding='utf-8-sig') as f:
    for row in csv.reader(f):
        row = [c.strip() for c in row]
        if not row or not any(row):
            continue
        if row[0].lower() in ('number', 'no', 'no.', '#'):
            continue
        row += [''] * (4 - len(row))
        n, t, a, v = row[:4]
        if not t:
            continue
        songs.append({'n': n, 't': t, 'a': a, 'v': v or 'General'})

out = {'updated': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'songs': songs}
with open('songs.json', 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
print(f'Wrote songs.json with {len(songs)} songs')
