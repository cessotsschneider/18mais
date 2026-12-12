import {Heart,LockKeyhole} from 'lucide-react'
import Game from './GameView'
import {levels,prizes,bank,extra} from './game'
import {access} from './auth'
import {login} from './session'

export const dynamic='force-dynamic'
export default async function Page({searchParams}:{searchParams:Promise<{erro?:string,enviado?:string,sessao?:string}>}){
 const status=await access()
 if(status==='game') return <Game levels={levels} prizes={prizes} bank={bank} extra={extra}/>
 const {erro,enviado,sessao}=await searchParams
 const alert=erro==='rede'||(!erro && status==='offline')?'Não foi possível acessar o Supabase. Tente novamente em instantes.':
  erro==='confirmar'?'Confirme a conta pelo link enviado ao seu e-mail antes de entrar.':
  erro==='curta'?'Para criar uma conta, use pelo menos 10 caracteres.':
  erro==='senha'?'O Supabase recusou a senha. Escolha uma senha mais forte.':
  erro==='email'?'O Supabase atingiu o limite de e-mails. Confira se já recebeu uma confirmação antes de tentar novamente mais tarde.':
  erro==='credenciais'?'E-mail ou senha incorretos, ou conta ainda não cadastrada. Se for seu primeiro acesso, crie a conta abaixo.':
  erro==='limite'?'Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.':
  erro?'Confira o e-mail, a senha e a confirmação da conta.':
  status==='expired'?'A sessão expirou ou foi recusada. Entre novamente.':
  sessao?'O navegador não enviou o cookie de sessão. Permita cookies para este site e tente novamente.':''
 return <main>
  <header><strong><Heart fill="currentColor"/> Entre Nós</strong><small><LockKeyhole size={14}/> Privado</small></header>
  <section className="box">
   <h2>Só nós <em>dois.</em></h2>
   {status==='setup'?<p>Acesso fechado até concluir a configuração do Supabase.</p>:
    <form action={login}>
     <label>E-mail<input required type="email" name="email" autoComplete="username"/></label>
     <label>Senha<input required type="password" name="password" autoComplete="current-password"/></label>
     {!enviado&&alert&&<p role="alert">{alert}</p>}
     {(await searchParams).enviado&&<p role="status">Se a conta for nova, confirme pelo link no e-mail. Depois volte aqui e entre.</p>}
     <button className="cta" style={{marginTop:24}}>Entrar</button>
     <details style={{marginTop:24}}><summary>Primeiro acesso</summary>
      <p>Preencha acima o e-mail autorizado e escolha uma senha de pelo menos 10 caracteres. Confirme o cadastro pelo e-mail.</p>
      <button name="mode" value="register">Criar minha conta</button>
     </details>
    </form>}
  </section>
  <footer>Acesso exclusivo · 18+</footer>
 </main>
}
