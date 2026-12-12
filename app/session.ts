'use server'
import {cookies} from 'next/headers'
import {redirect} from 'next/navigation'
import {configuration,cookieName} from './auth'
import {permitted} from './access'

export async function login(form:FormData){
 const config=configuration()
 const email=String(form.get('email')??'').trim().toLowerCase()
 const password=form.get('password')
 if(!config || !config.users.includes(email) || typeof password!=='string' || !password) redirect('/?erro=1')
 if(form.get('mode')==='register'){
  if(password.length<12) redirect('/?erro=1')
  const result=await config.client.auth.signUp({email,password}).catch(()=>null)
  if(!result || result.error) redirect('/?erro=1')
  redirect('/?enviado=1')
 }
 const {data,error}=await config.client.auth.signInWithPassword({email,password}).catch(()=>({data:null,error:true}))
  if(!error && data?.session && permitted(config.users,data.user)){
   const jar=await cookies()
   jar.set(cookieName,data.session.access_token,{
    httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',
    path:'/',maxAge:Math.min(data.session.expires_in,3600)
   })
   redirect('/')
  }

 redirect('/?erro=1')
}

export async function logout(){
 (await cookies()).delete(cookieName)
 redirect('/')
}
