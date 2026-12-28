import {analyze,explainKNN} from './analyze.ts'
export type Event = { time:string,account:string,result:string,ip:string,city:string }
export function summarize(events:Event[]){
  return analyze(events).map(row=>{
    const own=events.filter(e=>e.account===row.account)
    const ips=new Set(own.map(e=>e.ip))
    const cities=new Set(own.map(e=>e.city))
    const later=own.find(e=>row.firstAlert && e.time>row.firstAlert && e.result==='success')
    const points=[
      {name:"Failures in busiest 5 min", value:Math.min(40,10*row.peak)},
      {name:"Multiple IPs", value:ips.size>1?15:0},
      {name:"Multiple cities", value:cities.size>1?20:0},
      {name:"Success after first alert", value:later?25:0}
    ]
    const score=points.reduce((sum,p)=>sum+p.value,0)
    const {votes}=explainKNN(row.peak,row.successes)
    const action=later?'Login '+later.time+' UTC par successful hua. Owner se waqt aur device verify karein.':
      cities.size>1?'Shehar badla hai. VPN ya mobile network ka imkaan check karein.':
      row.firstAlert||row.prediction==='review'?'Failure times aur device history review karein.':'Routine monitoring jari rakhein.'
    const summary=row.account+' ke liye 5 minutes mein peak '+row.peak+' failures aur ab tak '+row.successes+' successful logins hain. KNN ke 3 mein se '+votes+' votes review ke liye hain. '+action
    return {...row,points,score,summary}
  })
}
