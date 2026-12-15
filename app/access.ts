export function secureCookie(host:string|null,protocol:string|null){
 return protocol!=='http' || !/^(127\.0\.0\.1|localhost)(:\d+)?$/i.test(host??'')
}
export function permitted(user?:{email?:string,email_confirmed_at?:string}|null){
 return !!user?.email_confirmed_at && !!user.email
}
