'use client'
import {useEffect,useRef,useState} from 'react'
import {Bell,Pause,Play,ArrowRight} from 'lucide-react'
import {remaining,REWARD_MS} from './rules'

function chime(audio:AudioContext){
 for(const [i,hz] of [523,659,784].entries()){
  const start=audio.currentTime+i*0.23
  const note=audio.createOscillator()
  const volume=audio.createGain()
  note.frequency.value=hz
  volume.gain.setValueAtTime(0,start)
  volume.gain.linearRampToValueAtTime(.18,start+.025)
  volume.gain.exponentialRampToValueAtTime(.0001,start+.9)
  note.connect(volume).connect(audio.destination)
  note.start(start)
  note.stop(start+.95)
 }
}

export default function RewardTimer({next,exit,swap,changeLevel,level}:{next:()=>void,exit:()=>void,swap?:()=>void,changeLevel:()=>void,level:string}){
 const [left,setLeft]=useState<number>(REWARD_MS)
 const [running,run]=useState(false)
 const [silent,warn]=useState(false)
 const deadline=useRef(0)
 const sound=useRef<AudioContext|null>(null)
 const seconds=Math.ceil(left/1000)
 const time=[Math.floor(seconds/60),seconds%60].map(x=>String(x).padStart(2,'0')).join(':')

 function enableSound(test=false){
  try{
   const audio=sound.current??=new AudioContext()
   audio.resume().then(()=>{
    warn(audio.state!=='running')
    if(test && audio.state==='running') chime(audio)
   }).catch(()=>warn(true))
  }catch{warn(true)}
 }
 useEffect(()=>()=>{void sound.current?.close()},[])
 useEffect(()=>{
  if(!running)return
  function tick(){
   if(!deadline.current)return
   const ms=remaining(deadline.current,Date.now())
   setLeft(ms)
   if(!ms){
    deadline.current=0
    run(false)
    if(sound.current)chime(sound.current)
   }
  }
  const interval=setInterval(tick,200)
  document.addEventListener('visibilitychange',tick)
  return ()=>{clearInterval(interval);document.removeEventListener('visibilitychange',tick)}
 },[running])

 function toggle(){
  if(running){
   const ms=remaining(deadline.current,Date.now())
   deadline.current=0
   setLeft(ms)
   if(!ms && sound.current)chime(sound.current)
  }else{
   enableSound()
   deadline.current=Date.now()+left
  }
  run(!running)
 }
 return <div className="timer">
  <div role="timer">{time}</div>
  <progress aria-label="Tempo restante" value={left} max={REWARD_MS}/>
  {left>0?<>
   {!running&&<><p>Comecem quando os dois quiserem. Deixem a tela ativa e o volume ligado.</p>
    <button onClick={()=>enableSound(true)}><Bell/> Testar som</button></>}
   {silent&&<p role="alert">Som indisponível. Acompanhem o relógio na tela.</p>}
   <button className="cta" onClick={toggle}>{running?<><Pause/> Pausar</>:<><Play/> {left===REWARD_MS?'Iniciar':'Retomar'}</>}</button>
   {!running&&swap&&<button onClick={swap}>Trocar recompensa</button>}
   <button onClick={()=>{deadline.current=0;run(false);setLeft(0)}}>{left===REWARD_MS&&!running?'Recusar sem penalidade':'Parar agora'}</button>
  </>:<>
   <p role="status">Que tal contar ao outro o que mais gostou?</p>
   <button className="cta" onClick={next}>Mais uma rodada · {level} <ArrowRight/></button>
   <button className="option" onClick={changeLevel}>Mudar nível</button>
  </>}
  <button onClick={exit}>Encerrar partida</button>
 </div>
}
