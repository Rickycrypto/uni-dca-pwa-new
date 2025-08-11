
type PushSub = { endpoint: string } & any;
const subs: PushSub[] = [];
export function addSub(sub: PushSub){ if(sub?.endpoint && !subs.find(s=>s.endpoint===sub.endpoint)) subs.push(sub); }
export function getSubs(){ return subs; }
