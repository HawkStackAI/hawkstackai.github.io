import { records } from './examples.js'
import { planExport } from './export.js'

const el = id => document.getElementById(id)
const modes = document.querySelectorAll('[data-mode]')
const labels = {fix:'Fix draft',review:'Review',check_listing:'Check listing'}
const source = 'https://codeload.github.com/HawkStackAI/mls-imagery-policy-schema/'
const revision = 'ee12d17e7842f519a3900baf908d6b9ace4e10d8'
const names = ['Bright MLS','CRMLS','BeachesMLS','HAR','Canopy MLS','SABOR','Example Unverified MLS','CRMLS']
let mode = 'Node.js'
let snapshot
for (const r of records) {
  const label = r.board.name + (r.status === 'confirmed' ? '' : ' · '+r.status)
  el('board').add(new Option(label, r.board.id+(r.status === 'superseded' ? '-old' : '')))
}
function fill(id, items, tag = 'li') {
  el(id).replaceChildren(...items.map(item => {
    const node = document.createElement(tag)
    node.textContent = item
    return node
  }))
}
function render() {
  const index = el('board').selectedIndex
  const policy = records[index]
  const draft = {onImage:el('text').checked, original:el('original').checked}
  const result = planExport(policy,policy.board.id,draft)
  snapshot = {archivedExample:true,policy,draft,result}
  el('title').textContent = policy.board.name
  el('badge').dataset.state = result.route
  el('badge').textContent = labels[result.route]
  fill('issues', result.reasons)
  fill('steps', result.steps)
  fill('refs', ['Sample status · '+policy.status,'Effective date · '+(policy.effectiveDate?.date || 'unknown'),
    ...policy.sources.map(s => s.citation)],'p')
  const name = names[index]
  const request = JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'check_board_rule',arguments:{board_name:name}}})
  const examples = {
    'Node.js':`npm exec --yes --ignore-scripts --package=${source}tar.gz/${revision} -- relto-rules "${name}"`,
    Python:`python -m pip install ${source}zip/${revision}
python -c "from relto_rules import lookup; print(lookup('${name}'))"`,
    curl:`curl -fsS https://relto.app/api/mcp -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' --data '${request}'`,
    MCP:JSON.stringify({mcpServers:{relto:{url:'https://relto.app/api/mcp'}}},null,2)
  }
  for (const button of modes) button.setAttribute('aria-pressed',String(button.dataset.mode === mode))
  el('code').textContent = examples[mode]
  el('copy').textContent = 'Copy'
  el('note').textContent = (mode === 'MCP' ? 'Merge into a compatible MCP client config and call check_board_rule with board_name “'+name+'”. ' : 'Run in a terminal. ')+(policy.status === 'unknown' ? 'This fictional name tests missing coverage.' : 'The live lookup may differ from this archived example. Verify the returned board and sources.')
}
for (const button of modes) button.onclick = () => {mode = button.dataset.mode; render()}
el('board').onchange = () => { location.hash = el('board').value; render() }
el('text').onchange = el('original').onchange = render
el('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(el('code').textContent)
    el('copy').textContent = 'Copied'
  } catch {
    window.getSelection().selectAllChildren(el('code'))
    el('copy').textContent = 'Select and copy'
  }
}
el('download').onclick = () => {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}))
  link.download = 'relto-sample-'+el('board').value+'.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href),30000)
}
function openSample() {
  el('board').value = location.hash.slice(1)
  if (el('board').selectedIndex < 0) el('board').selectedIndex = 0
  render()
}
window.addEventListener('hashchange',openSample)
openSample()
