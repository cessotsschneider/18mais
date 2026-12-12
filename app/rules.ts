export const REWARD_MS = 90_000
export function remaining(deadline:number,now:number){
 return Math.max(0,Math.min(REWARD_MS,deadline-now))
}
export function eligible(prizes:string[][],level:number,excluded:string[],custom:string){
 const extras=custom.split('\n').map(x=>x.trim()).filter(Boolean)
 return [...new Set([...prizes[level],...extras])].filter(x=>!excluded.includes(x))
}
export function shuffle<T>(items:T[]){
 const a=items.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export function deal(bank:string[][],extra:string[][][],level:number,n:number,previous:string[][]=[]){
 const pool=extra[level]
 const seen=new Set(previous)
 function draw(cards:string[][],count:number){
  const chosen=shuffle(cards).sort((a,b)=>Number(seen.has(a))-Number(seen.has(b))).slice(0,count)
  chosen.forEach(q=>seen.add(q))
  return chosen
 }
 function hand(){
  const themes=draw(pool,Math.floor(n/2))
  return shuffle([...themes,...draw(bank,n-themes.length)])
 }
 return [hand(),hand()]
}
export function score(answers:number[][]){
 return [0,1].map(i=>answers[i+2].filter((v,k)=>v>=0&&v===answers[1-i][k]).length)
}
