"""Python 3.10+. Run from any directory with a new connect/watch.mjs output path.
Review the generated diff. Changes flag record revisions only. Never infer a policy amendment.
"""
from pathlib import Path
from html import escape
from datetime import datetime,timezone
import json,re,sys,xml.etree.ElementTree as ET
HOME=Path(__file__).resolve().parent
URL='https://hawkstackai.github.io/relto/feed/'
NAMES={'bright-mls':'Bright MLS','canopy-mls':'Canopy MLS','beachesmls':'BeachesMLS','crmls':'CRMLS','har':'HAR'}
def dt(s):
    d=datetime.fromisoformat(s.replace('Z','+00:00'))
    if d.tzinfo is None:raise ValueError('UTC timestamp required')
    return d
def validate_history(old):
    """Replay the published log before extending it. Never bootstrap on read failure."""
    if not old or old.get('version') != 1 or set(old['snapshots']) != set(NAMES):
        raise ValueError('Missing or incompatible baseline')
    seen = {}
    last = {}
    checked = dt(old['checkedAt'])
    for event in reversed(old['events']):
        board = event['board']
        observed = dt(event['observed'])
        current = event['current']
        if board not in NAMES or not re.fullmatch('mls-policy/'+board+'/[0-9a-f]{16}', current):
            raise ValueError('Invalid historical snapshot')
        if observed > checked or (board in last and observed <= last[board]):
            raise ValueError('Invalid observation sequence')
        kind = 'record_revision' if board in seen else 'baseline'
        if event['kind'] != kind or event['previous'] != seen.get(board) or current == seen.get(board):
            raise ValueError('Broken record history')
        seen[board], last[board] = current, observed
    if seen != old['snapshots']:
        raise ValueError('Snapshot history does not match published records')

def advance(old,new):
    validate_history(old)
    stamp=new['checkedAt']
    if dt(stamp)>datetime.now(timezone.utc):raise ValueError('Future observation')
    if dt(stamp)<=dt(old['checkedAt']):raise ValueError('Stale observation')
    snapshots=new['snapshots']
    if set(snapshots)!=set(NAMES):raise ValueError('Unexpected board list')
    events=old['events'].copy()
    for board,snapshot in snapshots.items():
        if not isinstance(snapshot,str) or not re.fullmatch('mls-policy/'+board+'/[0-9a-f]{16}',snapshot):
            raise ValueError('Hold incomplete run')
        before=old['snapshots'][board]
        if before!=snapshot:
            events.insert(0,dict(board=board,observed=stamp,kind='record_revision',previous=before,current=snapshot))
    return dict(version=1,checkedAt=stamp,snapshots=snapshots,events=events)
def atom(state):
    root=ET.Element('feed',xmlns='http://www.w3.org/2005/Atom')
    def add(parent,key,value):ET.SubElement(parent,key).text=value
    add(root,'id',URL)
    add(root,'title','RELTO MLS policy record monitor')
    add(root,'updated',state['checkedAt'])
    add(ET.SubElement(root,'author'),'name','RELTO')
    ET.SubElement(root,'link',href=URL+'atom.xml',rel='self')
    ET.SubElement(root,'link',href=URL)
    for e in state['events']:
        item=ET.SubElement(root,'entry')
        add(item,'id',URL+'#'+e['board']+'-'+e['observed'])
        add(item,'updated',e['observed'])
        add(item,'title',NAMES[e['board']]+(' • tracking started' if not e['previous'] else ' • record changed'))
        ET.SubElement(item,'link',href=URL+'records.json')
        add(item,'summary',('Previous '+e['previous']+'. ' if e['previous'] else '')+'Observed '+e['current']+'. Check the source before inferring a rule change.')
    return ET.tostring(root,encoding='utf-8',xml_declaration=True)
def render_index(template, state):
    """Expose the same observation to browsers and clients without JavaScript."""
    validate_history(state)
    changes = [e for e in state['events'] if e['kind'] == 'record_revision']
    stamp = escape(state['checkedAt'], quote=True)
    count = len(changes)
    label = 'revision' if count == 1 else 'revisions'
    status = (f'<time datetime="{stamp}">{stamp[:10]} UTC</time> · '
              f'{count} {label} since the five initial baselines.')
    rows = []
    for event in changes[:20]:
        previous = event['previous'].split('/')[-1]
        current = event['current'].split('/')[-1]
        name = escape(NAMES[event['board']])
        date = escape(event['observed'][:10])
        rows.append(f'<li>{date} · {name} · {previous} → {current}</li>')
    start, end = '<!-- monitor:start -->', '<!-- monitor:end -->'
    if template.count(start) != 1 or template.count(end) != 1 or template.index(start) >= template.index(end):
        raise ValueError('Missing or ambiguous monitor section')
    block = (f'<p id="status">Last recorded check · {status}</p>'
             f'<ul id="changes">{"".join(rows)}</ul>')
    return template.split(start)[0] + start + block + end + template.split(end)[1]

if __name__=='__main__':
    f=HOME/'records.json'
    state=advance(json.loads(f.read_text()),json.loads(Path(sys.argv[1]).read_text()))
    page=HOME/'index.html'
    html=render_index(page.read_text(encoding='utf-8'),state)
    xml=atom(state)
    ET.fromstring(xml)
    f.write_text(json.dumps(state,indent=2)+'\n')
    (HOME/'atom.xml').write_bytes(xml)
    page.write_text(html,encoding='utf-8')
