'use client'
import {useState} from 'react'
import {Heart,ArrowRight,LockKeyhole,Gift,Stars,UsersRound} from 'lucide-react'
import RewardTimer from './RewardTimer'
import {deal,eligible,score,shuffle} from './rules'
import {logout} from './session'

export default function Game({levels,prizes,bank,extra}:{levels:string[],prizes:string[][],bank:string[][],extra:string[][][]}){
 const [screen,show]=useState('home')
 const [names,setNames]=useState(['',''])
 const [level,L]=useState(0),[n,N]=useState(3)
 const [custom,C]=useState('')
 const [excluded,exclude]=useState<string[]>([])
 const opts=eligible(prizes,level,excluded,custom)
 function reset(){clear();setPrevious([]);R([]);C('');exclude([]);show('home')}
 const [previous,setPrevious]=useState<string[][]>([])
 function startRound(){
  const rest=rewards.slice(1)
  if(rest.length) R(rest)
  else R(shuffle(opts).sort((a,b)=>Number(a===rewards[0])-Number(b===rewards[0])))
  D(deal(bank,extra,level,n,previous))
  A([[],[],[],[]])
  show('pass')
 }
 const [deck,D]=useState<string[][][]>([])
 const [answers,A]=useState<number[][]>([])
 const [turn,T]=useState(0)
 const [points,P]=useState([0,0])
 const [rewards,R]=useState<string[]>([])
 const player=turn%2, target=turn<2?player:1-player
 const k=answers[turn]?.length??0
 const q=deck[target]?.[k]
 const winner=points[0]===points[1]?'Empate!':names[Number(points[1]>points[0])]+' venceu!'
 function clear(){A([]);D([]);T(0)}
 function answer(v:number){
  const next=answers.map((row,i)=>i===turn?[...row,v]:row)
  if(k+1===n&&turn===3){
   setPrevious(deck.flat());P(score(next));clear();show('end');return
  }
  A(next)
  if(k+1===n){T(turn+1);show('pass')}
 }
 return <main>
 <header><strong><Heart fill="currentColor"/> Entre Nós</strong>
 {['pass','play'].includes(screen)?<button onClick={reset}>Encerrar</button>:<form action={logout}><button><LockKeyhole size={14}/> Sair</button></form>}</header>
 {screen==='home'?<section className="hero">
 <div className="art" aria-hidden><div>✦<Stars/>✦</div><div>♥<Heart fill="currentColor"/>♥</div></div>
 <article><small>✦ &nbsp; JOGO A DOIS</small>
 <h1>Você me<br/><em>conhece?</em></h1>
 <p>Respondam em segredo e tentem adivinhar as escolhas um do outro. Quem acertar mais ganha uma surpresa.</p>
 <button className="cta" onClick={()=>show('setup')}>Preparar partida <ArrowRight/></button></article>
 </section>:<section key={screen} className="box">
 {screen==='setup'&&<form onSubmit={e=>{
 e.preventDefault()
 startRound()
 }}>
 <h2>Quem vai jogar?</h2>
 <div className="row">{names.map((name,i)=><input key={i} required maxLength={20} placeholder={'Apelido '+(i+1)} aria-label={'Apelido '+(i+1)} value={name} onChange={e=>setNames(names.map((x,j)=>i===j?e.target.value:x))}/>)}</div>
 <label>Intensidade<select value={level} onChange={e=>{L(+e.target.value);exclude([]);C('')}}>{levels.map((l,i)=><option key={l} value={i}>{i+1} · {l}</option>)}</select></label>
 <p>Recompensas · {opts.length} no sorteio</p>
 <details key={level}><summary>Escolher o que vale hoje</summary>
 <p>Desmarquem tudo que um de vocês não quiser. Para usar só as suas ideias, desmarquem todas e escrevam abaixo.</p>
 {prizes[level].map(item=><label className="check" key={item}><input type="checkbox" checked={!excluded.includes(item)} onChange={()=>exclude(excluded.includes(item)?excluded.filter(x=>x!==item):[...excluded,item])}/>{item}</label>)}
 <label>Ideias de vocês (opcional)<textarea autoComplete="off" spellCheck={false} placeholder="Uma por linha" value={custom} onChange={e=>C(e.target.value)}/></label>
 </details>
 {!opts.length&&<p>Escolham pelo menos uma recompensa.</p>}
 <p>Perguntas por pessoa</p>
 <div className="row">{[3,5,10].map(x=><button key={x} type="button" aria-pressed={x===n} onClick={()=>N(x)}>{x}</button>)}</div>
 <div key={JSON.stringify([level,opts,names])}>{names.map((name,i)=><label className="check" key={i}><input type="checkbox" required/> {name.trim()||'Pessoa '+(i+1)} · Tenho 18 anos ou mais e concordo com o nível e as opções do sorteio.</label>)}</div>

 <button className="cta" disabled={names.some(x=>!x.trim())||names[0].trim()===names[1].trim()||!opts.length}>Começar <ArrowRight/></button>
 <button type="button" onClick={reset}>Voltar</button></form>}
 {screen==='pass'&&<><LockKeyhole/><h2>Vez de {names[player]}</h2><p>Deixe só {names[player]} ver a tela. {turn<2?'Responda sobre você.':'Adivinhe as escolhas de '+names[target]+'.'}</p><button className="cta" onClick={()=>show('play')}>Estou a sós <ArrowRight/></button></>}
 {screen==='play'&&q&&<div key={k}><small>Rodada {turn+1}/4 · Pergunta {k+1}/{n}</small><progress value={turn*n+k+1} max={4*n}/>
 <p>{names[player]}, {turn<2?'escolha sua resposta':'como '+names[target]+' respondeu?'}</p>
 <h2>{q[0]}</h2>{q.slice(1).map((x,i)=><button className="option" key={i} onClick={()=>answer(i)}>{x}</button>)}
 <button onClick={()=>answer(-1)}>Pular pergunta</button></div>}
 {screen==='end'&&<><Stars/><h2>{winner}</h2>{names.map((x,i)=><p key={i}>{x} · {points[i]} de {n} acertos</p>)}
 <button className="cta" onClick={()=>show('gift')}><Gift/> Sortear recompensa</button><button onClick={reset}>Encerrar sem prêmio</button></>}
 {screen==='gift'&&<><Gift/><small>{points[0]===points[1]?'Prêmio compartilhado':'Para quem venceu'}</small><p key={rewards[0]} style={{fontSize:24,color:"white"}}>{rewards[0]}</p>{points[0]===points[1]&&<p>Compartilhem a recompensa alternando os papéis.</p>}<p>Só vale se os dois quiserem agora.</p>
 <RewardTimer key={rewards[0]} next={startRound} exit={reset} swap={rewards.length>1?()=>R(rewards.slice(1)):undefined}/></>}
 </section>}
 <footer><UsersRound size={17}/> Um aparelho · Dois jogadores · 18+</footer>
 </main>
}
