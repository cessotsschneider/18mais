import {mkdirSync,writeFileSync} from 'node:fs'
import {levels,prizes,bank,extra} from '../app/game.ts'

mkdirSync('docs',{recursive:true})
function catalog(file,title,groups){
 const sections=groups.map(([name,items])=>{
  const rows=items.map((item,i)=>`${i+1}. ${item}`).join('\n')
  return `## ${name} (${items.length})\n\n${rows}`
 })
 const total=groups.reduce((sum,[,items])=>sum+items.length,0)
 const content=[`# Entre Nós · ${total} ${title}`,
  'Catálogo do jogo para consulta. Para atualizar, edite [app/game.ts](../app/game.ts) e execute `node scripts/catalog.mjs`.',
  ...sections].join('\n\n')
 writeFileSync('docs/'+file+'.md',content+'\n')
}
catalog('recompensas','recompensas',levels.map((name,i)=>[name,prizes[i]]))
const questions=[bank,...extra].map((pool,i)=>[
 i===0?'Gerais':levels[i-1],
 pool.map(([q,...choices])=>`**${q}** — ${choices.join(' · ')}`)
])
catalog('perguntas','perguntas',questions)
