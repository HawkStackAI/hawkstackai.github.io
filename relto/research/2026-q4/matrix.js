import {planExport} from '../../export.js'
const buttons=[...document.querySelectorAll('#choices button')]
const rows=[...document.querySelectorAll('#matrix tr')]
const labels={review:'Review',fix:'Fix',check_listing:'Check listing'}
try {
 const inputs=await (await fetch('./inputs.json')).json()
 buttons.forEach((button,i)=>button.onclick=()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
   document.querySelector('#preset').textContent=button.textContent
   inputs.forEach(({record},j)=>{
     const result=planExport(record,record.board.id,{onImage:i<2,original:i%2===0})
     rows[j].cells[2].textContent=[labels[result.route],...result.reasons].join(' · ')
   })
 })
 buttons[0].click()
} catch {document.querySelector('#choices').textContent='Offline preview. Use the CSV for the other presets.'}
