import {Heart,LockKeyhole} from 'lucide-react'
import Game from './GameView'
import {levels,prizes,bank,extra} from './game'
import {access} from './auth'
import {login} from './session'

export const dynamic='force-dynamic'
export default async function Page({searchParams}:{searchParams:Promise<{erro?:string,enviado?:string}>}){
 const status=await access()
 if(status==='game') return <Game levels={levels} prizes={prizes} bank={bank} extra={extra}/>
 return <main>
  <header><strong><Heart fill="currentColor"/> Entre Nós</strong><small><LockKeyhole size={14}/> Privado</small></header>
  <section className="box">
   <h2>Só nós <em>dois.</em></h2>
   {status==='setup'?<p>Acesso fechado até concluir a configuração do Supabase.</p>:
    <form action={login}>
     <label>E-mail<input required type="email" name="email" autoComplete="username"/></label>
     <label>Senha<input required type="password" name="password" autoComplete="current-password"/></label>
     {(await searchParams).erro&&<p role="alert">Confira o e-mail, a senha e a confirmação da conta.</p>}
     {(await searchParams).enviado&&<p role="status">Se a conta for nova, confirme pelo link no e-mail. Depois volte aqui e entre.</p>}
     <button className="cta" style={{marginTop:24}}>Entrar</button>
     <details style={{marginTop:24}}><summary>Primeiro acesso</summary>
      <p>Preencha acima o e-mail autorizado e escolha uma senha de pelo menos 12 caracteres. Confirme o cadastro pelo e-mail.</p>
      <button name="mode" value="register">Criar minha conta</button>
     </details>
    </form>}
  </section>
  <footer>Acesso exclusivo · 18+</footer>
 </main>
}
