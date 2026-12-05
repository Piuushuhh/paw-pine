import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, ArrowUpRight, Leaf, Trash2 } from 'lucide-react';
import { demoAssistant, type ChatMessage } from './service';
const welcome: ChatMessage = {role:'assistant',content:'Welcome to your care corner. I am a demo guide for Paw & Pine. Ask how to explore pets, browse the shop or get in touch. AI is not connected yet.'};
export function Assistant() {
  const [open,setOpen]=useState(false), [messages,setMessages]=useState<ChatMessage[]>([welcome]);
  const [input,setInput]=useState(''), [busy,setBusy]=useState(false), [error,setError]=useState('');
  const launcher=useRef<HTMLButtonElement>(null), field=useRef<HTMLInputElement>(null), log=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(open)field.current?.focus()},[open]);
  useEffect(()=>{log.current?.scrollTo({top:log.current.scrollHeight})},[messages,busy]);
  const close=()=>{setOpen(false);launcher.current?.focus()};
  return <><button ref={launcher} className="assistant-launcher" aria-label="Open demo pet assistant" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><MessageCircle size={21}/><span>Ask Paw & Pine</span></button>{open&&<section className="assistant-panel" role="region" aria-label="Demo pet assistant" onKeyDown={e=>{if(e.key==='Escape')close()}}>
    <header><Leaf size={25}/><div><h2>Your care corner</h2><small>DEMO GUIDE · AI NOT CONNECTED</small></div><button aria-label="Close assistant" onClick={close}><X size={19}/></button></header>
    <div ref={log} className="chat-log" role="log" aria-live="polite">{messages.map((m,i)=><p className={'chat-message '+m.role} key={i}><small>{m.role==='user'?'YOU':'PAW & PINE'}</small>{m.content}</p>)}{busy&&<p className="chat-loading" role="status">Preparing a demo reply…</p>}</div>
    {error&&<p role="alert" className="form-error">{error}</p>}<button className="clear-chat" disabled={busy} onClick={()=>{setMessages([welcome]);setError('')}}><Trash2 size={13}/>Clear conversation</button>
    <form onSubmit={async e=>{e.preventDefault();if(!input.trim()||busy)return;const next:ChatMessage[]=[...messages,{role:'user',content:input.trim()}];setMessages(next);setInput('');setBusy(true);setError('');try{const answer=await demoAssistant.reply(next);setMessages([...next,{role:'assistant',content:answer}])}catch(err){setError(err instanceof Error?err.message:'Reply unavailable. Please try again.')}finally{setBusy(false)}}}><label className="sr-only" htmlFor="assistant-message">Your message</label><input ref={field} id="assistant-message" value={input} onChange={e=>setInput(e.target.value)} maxLength={1200} required placeholder="How can we help?"/><button disabled={busy||!input.trim()} aria-label="Send message"><ArrowUpRight size={20}/></button></form><footer>No AI connection. No messages leave this browser.</footer>
  </section>}</>;
}
