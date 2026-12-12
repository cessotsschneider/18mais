'use server'
import {cookies,headers} from 'next/headers'
import {redirect} from 'next/navigation'
import {configuration,cookieName} from './auth'
import {permitted,secureCookie} from './access'

export async function login(form:FormData){
 const config=configuration()
 const email=String(form.get('email')??'').trim().toLowerCase()
 const password=form.get('password')
 if(!config || !config.users.includes(email) || typeof password!=='string' || !password) redirect('/?erro=1')
 if(form.get('mode')==='register'){
  if(password.length<10) redirect('/?erro=curta')
  const result=await config.client.auth.signUp({email,password}).catch(()=>null)
  if(result?.error?.code==='over_email_send_rate_limit') redirect('/?erro=email')
  if(result?.error?.status===429) redirect('/?erro=limite')
  if(result?.error?.code==='weak_password') redirect('/?erro=senha')
  if(!result || (result.error && (!result.error.status || result.error.status>=500))) redirect('/?erro=rede')
  if(!result || result.error) redirect('/?erro=1')
  redirect('/?enviado=1')
 }
 const result=await config.client.auth.signInWithPassword({email,password}).catch(()=>null)
 if(!result || (result.error && (!result.error.status || result.error.status>=500))) redirect('/?erro=rede')
 const {data,error}=result
 if(error?.code==='email_not_confirmed') redirect('/?erro=confirmar')
 if(error?.code==='invalid_credentials') redirect('/?erro=credenciais')
 if(error?.status===429) redirect('/?erro=limite')
  if(!error && data?.session && permitted(config.users,data.user)){
   const jar=await cookies()
   const request=await headers()
   jar.set(cookieName,data.session.access_token,{
    httpOnly:true,secure:secureCookie(request.get('host'),request.get('x-forwarded-proto')),sameSite:'lax',
    path:'/',maxAge:Math.min(data.session.expires_in,3600)
   })
   redirect('/?sessao=1')
  }

 redirect('/?erro=1')
}

export async function logout(){
 (await cookies()).delete(cookieName)
 redirect('/')
}
