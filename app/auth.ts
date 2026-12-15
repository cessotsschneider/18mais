import {createClient} from '@supabase/supabase-js'
import {cookies} from 'next/headers'
import {permitted} from './access'

export const cookieName='entre-nos-session'
export function configuration(){
 const key=process.env.SUPABASE_PUBLISHABLE_KEY?.trim()
 if(!key?.startsWith('sb_publishable_')) return null
 const client=createClient('https://baryvtxbnzmpfwsygmmg.supabase.co',key,{
  auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}
 })
 return {client}
}

export async function access(){
 const config=configuration()
 if(!config) return 'setup'
 const token=(await cookies()).get(cookieName)?.value
 if(!token) return 'login'
 try {
  const {data,error}=await config.client.auth.getUser(token)
  if(!error && permitted(data.user)) return 'game'
  if(error && (!error.status || error.status>=500)) return 'offline'
 } catch { return 'offline' }
 return 'expired'
}
