// Node 20+, no dependencies. Usage: node replay.mjs > results.csv
import {planExport} from '../../export.js'
import {readFileSync} from 'node:fs'
const records=JSON.parse(readFileSync(new URL('./inputs.json',import.meta.url)))
console.log('board,snapshot,on_image_label,original_included,route,reason')
for(const {record,policy_snapshot_id} of records) {
  for (const onImage of [false,true]) for (const original of [false,true]) {
    const {route,reasons}=planExport(record,record.board.id,{onImage,original})
    console.log([record.board.id,policy_snapshot_id,onImage,original,route,JSON.stringify(reasons.join(' / '))].join(','))
  }
}
