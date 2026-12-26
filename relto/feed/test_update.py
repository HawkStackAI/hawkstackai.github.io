"""Run python -m unittest discover -s relto/feed from the repository root."""
import copy
import unittest
import xml.etree.ElementTree as ET

from update import render_index, NAMES, advance, atom, validate_history


class FeedTest(unittest.TestCase):
    def setUp(self):
        stamp = '2025-01-01T00:00:00Z'
        ids = {b: f'mls-policy/{b}/1111111111111111' for b in NAMES}
        events = [dict(board=b, observed=stamp, kind='baseline', previous=None, current=v)
                  for b, v in ids.items()]
        self.old = dict(version=1, checkedAt=stamp, snapshots=ids, events=events)
        self.new = dict(checkedAt='2025-01-08T00:00:00Z', snapshots=ids.copy())

    def test_no_reset(self):
        for bad in (None, {}, dict(self.old, events=[]), dict(self.old, events=self.old['events'][1:])):
            with self.assertRaises(ValueError):
                advance(bad, self.new)

    def test_incomplete_and_stale(self):
        with self.assertRaises(ValueError):
            advance(self.old, self.old)
        self.new['snapshots']['har'] = None
        with self.assertRaises(ValueError):
            advance(self.old, self.new)
        del self.new['snapshots']['har']
        with self.assertRaises(ValueError):
            advance(self.old, self.new)

    def test_revision_and_recheck(self):
        self.new['snapshots']['har'] = 'mls-policy/har/2222222222222222'
        state = advance(self.old, self.new)
        validate_history(state)
        self.assertEqual(state['events'][1:], self.old['events'])
        self.assertEqual(state['events'][0]['previous'], self.old['snapshots']['har'])
        root = ET.fromstring(atom(state))
        self.assertEqual(root.findtext('{*}updated'), state['checkedAt'])
        entries = root.findall('{*}entry')
        self.assertEqual(len(entries), 6)
        for entry, event in zip(entries, state['events']):
            self.assertIn(event['current'], entry.findtext('{*}summary'))
            self.assertEqual(event['observed'], entry.findtext('{*}updated'))
        later = dict(self.new, checkedAt='2025-01-15T00:00:00Z')
        self.assertEqual(advance(state, later), dict(state, checkedAt=later['checkedAt']))
        broken = copy.deepcopy(state)
        broken['events'][0]['previous'] = None
        with self.assertRaises(ValueError):
            advance(broken, later)

    def test_static_feed(self):
        template = 'a<!-- monitor:start -->old<!-- monitor:end -->b'
        html = render_index(template, self.old)
        self.assertIn('0 revisions', html)
        self.new['snapshots']['har'] = 'mls-policy/har/2222222222222222'
        revision = advance(self.old, self.new)
        html = render_index(html, revision)
        self.assertIn('1 revision since', html)
        self.assertIn('HAR · 1111111111111111 → 2222222222222222', html)
        self.assertEqual(render_index(html, revision), html)
        later = advance(revision, dict(self.new, checkedAt='2025-01-15T00:00:00Z'))
        refreshed = render_index(html, later)
        self.assertIn('2025-01-15 UTC', refreshed)
        self.assertEqual(refreshed.count('<li>'), 1)
        for invalid in ('', template + template, '<!-- monitor:end --><!-- monitor:start -->'):
            with self.assertRaises(ValueError):
                render_index(invalid, revision)
