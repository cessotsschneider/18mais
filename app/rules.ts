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
export function deal(bank:string[][],extra:string[][][],level:number,n:number){
 const pool=extra[level]
 function hand(){
  const themes=shuffle(pool).slice(0,n)
  return shuffle([...themes,...shuffle(bank).slice(0,n-themes.length)])
 }
 return [hand(),hand()]
}
export function score(answers:number[][]){
 return [0,1].map(i=>answers[i+2].filter((v,k)=>v>=0&&v===answers[1-i][k]).length)
}
