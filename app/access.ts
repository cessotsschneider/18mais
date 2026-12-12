export function allowedUsers(value=''){
 const list=value.split(',').map(x=>x.trim().toLowerCase())
 if(list.length>2 || new Set(list).size!==list.length || !list.every(x=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x))) return []
 return list
}
export function permitted(list:string[],user?:{email?:string,email_confirmed_at?:string}|null){
 return !!user?.email_confirmed_at && !!user.email && list.includes(user.email.toLowerCase())
}
