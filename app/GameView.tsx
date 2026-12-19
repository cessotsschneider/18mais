'use client'
import {useEffect,useRef,useState} from 'react'
import {Heart,ArrowRight,LockKeyhole,Gift,Stars,UsersRound} from 'lucide-react'
import RewardTimer from './RewardTimer'
import {deal,eligible,mistakes,score,selectLevel,rewardOrder} from './rules'
import {logout} from './session'

export default function Game({levels,prizes,bank,extra}:{levels:string[],prizes:string[][],bank:string[][],extra:string[][][]}){
 const STORAGE_KEY='entre-nos:prefs'
 const [screen,show]=useState('home')
 const [names,setNames]=useState(['',''])
 const [level,L]=useState(0),[n,N]=useState(3)
 const [savedCustom,saveCustom]=useState('')
 const [savedExcluded,saveExcluded]=useState<string[]>([])
 const [draftCustom,editCustom]=useState('')
 const [draftExcluded,editExcluded]=useState<string[]>([])
 const hydrated=useRef(false)
 useEffect(()=>{
  try{
   const raw=localStorage.getItem(STORAGE_KEY)
   if(raw){
    const data=JSON.parse(raw)
    if(Array.isArray(data.names)&&data.names.length===2&&data.names.every((x:unknown)=>typeof x==='string'))setNames(data.names)
    if(typeof data.savedCustom==='string')saveCustom(data.savedCustom)
    if(Array.isArray(data.savedExcluded)&&data.savedExcluded.every((x:unknown)=>typeof x==='string'))saveExcluded(data.savedExcluded)
   }
  }catch{}
  hydrated.current=true
 },[])
 useEffect(()=>{
  if(!hydrated.current)return
  try{
   localStorage.setItem(STORAGE_KEY,JSON.stringify({names,savedCustom,savedExcluded}))
  }catch{}
 },[names,savedCustom,savedExcluded])
 function reset(){setReview([]);clear();setPrevious([]);R([]);show('home')}
 const [previous,setPrevious]=useState<string[][]>([])
 const [returnTo,setReturnTo]=useState<'end'|'finished'>('end')
 const [draftLevel,setDraftLevel]=useState(0)
 const changing=screen==='change'
 const selected=changing?draftLevel:level
 const [custom,C]=changing?[draftCustom,editCustom] as const:[savedCustom,saveCustom] as const
 const [excluded,exclude]=changing?[draftExcluded,editExcluded] as const:[savedExcluded,saveExcluded] as const
 const options=eligible(prizes,selected,excluded,custom)
 const [recent,remember]=useState<string[]>([])
 function reveal(list:string[]){
  const item=list[0]
  if(prizes[level].includes(item))remember(history=>[...history.filter(x=>x!==item),item])
  setReview([])
  R(list)
  show('gift')
 }
 function changeLevel(from:'end'|'finished'){
  setReturnTo(from)
  setDraftLevel(level)
  editCustom(savedCustom)
  editExcluded(savedExcluded)
  show('change')
 }
 function startRound(){
  const rest=changing?[]:rewards.slice(1)
  saveCustom(custom)
  saveExcluded(excluded)
  if(rest.length) R(rest)
  else R(rewardOrder(options,recent))
  L(selected)
  D(deal(bank,extra,selected,n,previous))
  setReview([])
  A([[],[],[],[]])
  show('pass')
 }
 const [deck,D]=useState<string[][][]>([])
 const [answers,A]=useState<number[][]>([])
 const [turn,T]=useState(0)
 const [review,setReview]=useState<ReturnType<typeof mistakes>>([])
 const [points,P]=useState([0,0])
 const [rewards,R]=useState<string[]>([])
 const player=turn%2, target=turn<2?player:1-player
 const k=answers[turn]?.length??0
 const q=deck[target]?.[k]
 const draw=points[0]===points[1]
 const winnerIndex=Number(points[1]>points[0])
 const winner=draw?'Empate!':names[winnerIndex]+' venceu!'
 function clear(){A([]);D([]);T(0)}
 function answer(v:number){
  const next=answers.map((row,i)=>i===turn?[...row,v]:row)
  if(k+1===n&&turn===3){
   setPrevious(deck.flat());P(score(next));setReview(mistakes(deck,next));clear();show('end');return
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
 {(screen==='setup'||changing)&&<form onSubmit={e=>{
 e.preventDefault()
 startRound()
 }}>
 {changing?<><h2>Mudar nível</h2><p>{names.join(' e ')} · {n} perguntas por pessoa</p></>:<>
 <h2>Quem vai jogar?</h2>
 <div className="row">{names.map((name,i)=><input key={i} required maxLength={20} placeholder={'Apelido '+(i+1)} aria-label={'Apelido '+(i+1)} value={name} onChange={e=>setNames(names.map((x,j)=>i===j?e.target.value:x))}/>)}</div>
 </>}
 <label>Intensidade<select value={selected} onChange={e=>{
  const value=Number(e.target.value)
  if(changing){
   setDraftLevel(value)
   editCustom(value===level?savedCustom:'')
  }else{L(value);exclude([]);C('')}
 }}>{levels.map((l,i)=><option key={l} value={i}>{i+1} · {l}</option>)}</select></label>
 <p>Recompensas · {options.length} no sorteio</p>
 <details key={selected} open={changing}><summary>Escolher o que vale hoje</summary>
 <p>Desmarquem tudo que um de vocês não quiser. Para usar só as suas ideias, desmarquem todas e escrevam abaixo.</p>
 <div className="row">
  <button type="button" onClick={()=>exclude(selectLevel(prizes[selected],excluded,true))}>Marcar todas</button>
  <button type="button" onClick={()=>exclude(selectLevel(prizes[selected],excluded,false))}>Desmarcar todas</button>
 </div>
 <div className="catalog">
 {prizes[selected].map(item=><label className="check" key={item}><input type="checkbox" checked={!excluded.includes(item)} onChange={()=>exclude(excluded.includes(item)?excluded.filter(x=>x!==item):[...excluded,item])}/>{item}</label>)}
 </div>
 <label>Ideias de vocês (opcional)<textarea autoComplete="off" spellCheck={false} placeholder="Uma por linha" value={custom} onChange={e=>C(e.target.value)}/></label>
 </details>
 {!options.length&&<p>Escolham pelo menos uma recompensa.</p>}
 {!changing&&<>
 <p>Perguntas por pessoa</p>
 <div className="row">{[3,5,10].map(x=><button key={x} type="button" aria-pressed={x===n} onClick={()=>N(x)}>{x}</button>)}</div>
 </>}
 <div key={JSON.stringify([selected,options,names])}>{names.map((name,i)=><label className="check" key={i}><input type="checkbox" required/> {name.trim()||'Pessoa '+(i+1)} · Tenho 18 anos ou mais e concordo com o nível e as opções do sorteio.</label>)}</div>

 <button className="cta" disabled={names.some(x=>!x.trim())||names[0].trim()===names[1].trim()||!options.length}>{changing?'Começar nova rodada':'Começar'} <ArrowRight/></button>
 <button type="button" onClick={changing?()=>show(returnTo):reset}>Voltar</button></form>}
 {screen==='pass'&&<><LockKeyhole/><h2>Vez de {names[player]}</h2><p>Deixe só {names[player]} ver a tela. {turn<2?'Responda sobre você.':'Adivinhe as escolhas de '+names[target]+'.'}</p>{turn===0&&<p>No final, vocês verão os palpites errados e as respostas certas. Perguntas puladas ficam de fora.</p>}<button className="cta" onClick={()=>show('play')}>Estou a sós <ArrowRight/></button></>}
 {screen==='play'&&q&&<div key={k}><small>Rodada {turn+1}/4 · Pergunta {k+1}/{n}</small><progress value={turn*n+k+1} max={4*n}/>
 <p>{names[player]}, {turn<2?'escolha sua resposta':'como '+names[target]+' respondeu?'}</p>
 <h2>{q[0]}</h2>{q.slice(1).map((x,i)=><button className="option" key={i} onClick={()=>answer(i)}>{x}</button>)}
 <button onClick={()=>answer(-1)}>Pular pergunta</button></div>}
 {screen==='end'&&<><Stars/><h2>{winner}</h2>{names.map((x,i)=><p key={i}>{x} · {points[i]} de {n} acertos</p>)}
 {review.length>0&&<div className="review">
  <small>Palpites que não bateram</small>
  {review.map(({player,target,question,guess,actual},i)=><div key={i}>
   <strong>{question}</strong>
   <p>Palpite de {names[player]} · {guess}</p>
   <p>Resposta de {names[target]} · <b>{actual}</b></p>
  </div>)}
 </div>}
 <button className="cta" onClick={()=>reveal(rewards)}><Gift/> Sortear recompensa</button><button onClick={()=>changeLevel('end')}>Pular prêmio e mudar nível</button><button onClick={reset}>Encerrar sem prêmio</button></>}
 {screen==='finished'&&<><h2>Mais uma rodada?</h2><button className="cta" onClick={startRound}>Continuar · {levels[level]}</button><button onClick={()=>changeLevel('finished')}>Mudar nível</button><button onClick={reset}>Encerrar partida</button></>}
 {screen==='gift'&&<><Gift/><small>{draw?'Prêmio compartilhado':'Prêmio de '+names[winnerIndex]}</small><p key={rewards[0]} style={{fontSize:24,color:"white"}}>{rewards[0]}</p><p>{draw?'Compartilhem a recompensa alternando os papéis.':names[1-winnerIndex]+' capricha na recompensa para '+names[winnerIndex]+'.'}</p><p>Só vale se os dois quiserem agora.</p>
 <RewardTimer key={rewards[0]} level={levels[level]} changeLevel={()=>changeLevel('finished')} next={startRound} exit={reset} swap={rewards.length>1?()=>reveal(rewards.slice(1)):undefined}/></>}
 </section>}
 <footer><UsersRound size={17}/> Um aparelho · Dois jogadores · 18+</footer>
 </main>
}
