"""Python 3.10+. Run from any directory with a new connect/watch.mjs output path.
Review the generated diff. Changes flag record revisions only. Never infer a policy amendment.
"""
from pathlib import Path
from datetime import datetime,timezone
import json,re,sys,xml.etree.ElementTree as ET
HOME=Path(__file__).resolve().parent
URL='https://hawkstackai.github.io/relto/feed/'
NAMES={'bright-mls':'Bright MLS','canopy-mls':'Canopy MLS','beachesmls':'BeachesMLS','crmls':'CRMLS','har':'HAR'}
def dt(s):
    d=datetime.fromisoformat(s.replace('Z','+00:00'))
    if d.tzinfo is None:raise ValueError('UTC timestamp required')
    return d
def advance(old,new):
    stamp=new['checkedAt']
    if dt(stamp)>datetime.now(timezone.utc):raise ValueError('Future observation')
    if old and dt(stamp)<=dt(old['checkedAt']):raise ValueError('Stale observation')
    snapshots=new['snapshots']
    if set(snapshots)!=set(NAMES):raise ValueError('Unexpected board list')
    events=(old or {}).get('events',[]).copy()
    for board,snapshot in snapshots.items():
        if not isinstance(snapshot,str) or not re.fullmatch('mls-policy/'+board+'/[0-9a-f]{16}',snapshot):
            raise ValueError('Hold incomplete run')
        before=old['snapshots'][board] if old else None
        if before!=snapshot:
            events.insert(0,dict(board=board,observed=stamp,kind='record_revision' if old else 'baseline',previous=before,current=snapshot))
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
if __name__=='__main__':
    f=HOME/'records.json'
    state=advance(json.loads(f.read_text()) if f.exists() else None,json.loads(Path(sys.argv[1]).read_text()))
    xml=atom(state)
    ET.fromstring(xml)
    f.write_text(json.dumps(state,indent=2)+'\n')
    (HOME/'atom.xml').write_bytes(xml)
