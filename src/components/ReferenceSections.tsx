import { useEffect, useState, type FormEvent } from 'react';
import { invitationConfig as config } from '../config';
import { downloadCalendarICS } from '../utils/calendar';
import './ReferenceSections.css';

const A = '/assets/';
const live = config.guestSubmissionsEnabled === true && window.location.hostname === 'shafaf-loves-ayisha.vercel.app';
const examples = [
  { id: 'example-1', name: 'Sample guest', message: 'May Allah bless your new journey together.' },
  { id: 'example-2', name: 'Sample guest', message: 'Wishing you both a life filled with love, barakah and happiness.' },
  { id: 'example-3', name: 'Sample guest', message: 'May Allah keep you united in goodness.' },
];
type Wish = {id:string; name:string; message:string};
async function requestGuest(payload?: object) {
  const result = await fetch('/api/guest', payload ? { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) } : {});
  const data = await result.json();
  if (!result.ok || (payload && !data.saved)) throw new Error(data.error || 'Unable to confirm. Please try again.');
  return data;
}
function Flower() {return <img className="reference-flower" src={A+'gypsophila-corner-800.webp'} loading="lazy" alt="" aria-hidden="true"/>}
function Icon({kind}:{kind:'calendar'|'pin'|'send'}) {
 return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{kind==='calendar'?<><rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M8 3v4m8-4v4M4 10h16M8 14h2m4 0h2M8 17h2m4 0h2"/></>:kind==='pin'?<><path d="M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13z"/><circle cx="12" cy="9" r="2"/></>:<path d="M22 2 9.5 14.5M22 2l-6.8 20L9.5 14.5 2 8.8 22 2z"/>}</svg>;
}
export function Blessings() {
 return <section id="parents" data-theme="ivory" className="reference-section ivory-surface reference-parents">
   <div className="reference-center"><h2 className="reference-heading italic">With the blessings of<br/>our parents</h2>
   <div className="parents-group"><span className="parent-label">Groom’s Parents</span><p>With love &amp; blessings<br/>from Shafaf’s family</p></div>
   <span className="reference-rule"/>
   <div className="parents-group"><span className="parent-label">Bride’s Parents</span><p>With love &amp; blessings<br/>from Ayisha’s family</p></div></div><Flower/>
 </section>;
}
export function Nikah() {
 const date = new Date(config.eventDateISO);
 const weekday = new Intl.DateTimeFormat('en-IN',{weekday:'short',timeZone:'Asia/Kolkata'}).format(date).toUpperCase();
 return <section id="nikah" data-theme="ivory" className="reference-section ivory-surface reference-nikah">
   <div className="reference-top"><Icon kind="calendar"/><h2 className="reference-heading italic">Nikah</h2>
   <div className="date-lock"><span>{weekday}</span><strong>{config.dateDisplay.day}</strong><span>{config.dateDisplay.month}<br/>{config.dateDisplay.year}</span></div>
   <span className="reference-rule"/><Icon kind="pin"/><h3>{config.venueName}</h3><p className="italic">Malappuram, Kerala</p><p className="event-time">10:00 AM – 4:00 PM IST</p>
   <a className="reference-outline" href={config.mapsUrl} target="_blank" rel="noreferrer">View on Map ↗</a>
   <button className="reference-text" onClick={()=>downloadCalendarICS(config)}>Add to Calendar</button>
   <details className="reference-timeline"><summary>Order of the day</summary><ul>{config.timeline.map(item=><li key={item.title}><span>{item.time}</span>{item.title}</li>)}</ul></details>
   </div>
 </section>;
}
function getRemaining() { const ms = Math.max(0, new Date(config.eventDateISO).getTime()-Date.now()); let sec=Math.floor(ms/1000);const days=Math.floor(sec/86400);sec%=86400;const hours=Math.floor(sec/3600);sec%=3600;return [days,hours,Math.floor(sec/60),sec%60]; }
export function CountdownReference() {const [remaining,setRemaining]=useState(getRemaining);useEffect(()=>{const interval=setInterval(()=>setRemaining(getRemaining()),1000);return ()=>clearInterval(interval)},[]);
 return <section id="countdown" data-theme="ivory" className="reference-section ivory-surface reference-countdown"><div className="countdown-reference-top"><h2 className="reference-heading">The Countdown</h2><div className="countdown-tiles">{remaining.map((n,i)=><div className="countdown-tile" key={i}><strong>{String(n).padStart(2,'0')}</strong><span>{['Days','Hours','Minutes','Seconds'][i]}</span></div>)}</div></div></section>;
}
export function WishesReference() {
 const [wishes,setWishes]=useState<Wish[]>(live?[]:examples);
 const [name,setName]=useState(''); const [message,setMessage]=useState(''); const [all,setAll]=useState(false); const [status,setStatus]=useState('');const [busy,setBusy]=useState(false);const [liked,setLiked]=useState<string[]>([]);
 useEffect(()=>{if(live)requestGuest().then(d=>setWishes(Array.isArray(d.wishes)?d.wishes:[])).catch(()=>setStatus('Wishes are temporarily unavailable.'));},[]);
 async function send(e:FormEvent){e.preventDefault();if(!message.trim()||busy)return;setBusy(true);setStatus('');try{const wish={id:crypto.randomUUID(),name:name.trim()||'Guest',message:message.trim()};if(live){await requestGuest({kind:'wish',...wish});setStatus('Your wish was received and will appear after approval.');}else{setWishes(x=>[wish,...x]);setStatus('Preview only · wish added on this page.');}setMessage('');setName('');}catch(err){setStatus(err instanceof Error?err.message:'Unable to send.');}finally{setBusy(false)}}
 return <section id="wishes" data-theme="ivory" className="reference-section ivory-surface reference-wishes"><div className="reference-center reference-wishes-center">
 <h2 className="reference-heading">Send Your Wishes</h2><form className="wish-form" onSubmit={send}><input aria-label="Your name (optional)" placeholder="Your name (optional)" value={name} maxLength={80} onChange={e=>setName(e.target.value)}/><textarea required placeholder="Write your wishes..." aria-label="Write your wishes" rows={2} maxLength={500} value={message} onChange={e=>setMessage(e.target.value)}/><button className="reference-primary" disabled={busy||!message.trim()}>{busy?'Sending…':'Send'} <Icon kind="send"/></button></form>
 {status&&<p role="status" className="reference-small">{status}</p>}
 {!live&&<p className="reference-small">Sample wishes for layout preview</p>}
 <div className="reference-wish-list">{(all?wishes:wishes.slice(0,3)).map(wish=><article key={wish.id} className="reference-wish"><strong>{wish.name}</strong><p>{wish.message}</p><button type="button" aria-label={liked.includes(wish.id)?'Unlike wish':'Like wish'} aria-pressed={liked.includes(wish.id)} onClick={()=>setLiked(x=>x.includes(wish.id)?x.filter(id=>id!==wish.id):[...x,wish.id])}>{liked.includes(wish.id)?'♥':'♡'}</button></article>)}</div>
 {wishes.length===0&&<p className="reference-small">Be the first to send a wish.</p>}
 {wishes.length>0&&<button className="reference-text" onClick={()=>setAll(x=>!x)}>{all?'Show fewer':'View All Wishes'} →</button>}
 </div></section>;
}
export function RSVPReference() {
 const [choice,setChoice]=useState<'yes'|'no'|null>(null);const [name,setName]=useState('');const [status,setStatus]=useState('');const [busy,setBusy]=useState(false); const [id]=useState(()=>crypto.randomUUID());
 async function confirm(e:FormEvent){e.preventDefault();if(!choice||!name.trim()||busy)return;setBusy(true);try{ if(live)await requestGuest({kind:'rsvp',id,name:name.trim(),status:choice});setStatus(live?(choice==='yes'?'Thank you! We look forward to celebrating with you.':'Thank you for letting us know.'): 'Preview only · response not sent to the couple.');}catch(err){setStatus(err instanceof Error?err.message:'Unable to confirm.');}finally{setBusy(false)}}
 return <section id="rsvp" data-theme="ivory" className="reference-section ivory-surface reference-rsvp"><div className="reference-center"><h2 className="reference-heading rsvp-title">RSVP</h2><p className="italic rsvp-question">Will you be joining us<br/>for the Nikah?</p><div className="rsvp-buttons"><button className="reference-primary" aria-pressed={choice==='yes'} onClick={()=>{setChoice('yes');setStatus('')}}>✓ &nbsp; Yes, I will be there</button><button className="reference-outline" aria-pressed={choice==='no'} onClick={()=>{setChoice('no');setStatus('')}}>Sorry, I can’t attend</button></div>{choice&&<form className="wish-form rsvp-confirm" onSubmit={confirm}><input required aria-label="Your name" placeholder="Your name" maxLength={80} value={name} onChange={e=>setName(e.target.value)}/><button className="reference-primary" disabled={busy}>{busy?'Confirming…':'Confirm response'}</button></form>}{status&&<p role="status" className="reference-small">{status}</p>}</div><Flower/></section>;
}
export function StoryReference(){const [open,setOpen]=useState(false);useEffect(()=>{if(!open)return;const handler=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[open]);
return <section id="story" data-theme="burgundy" className="reference-section reference-story"><div className="story-center"><button className="story-play" aria-label="Open our story" onClick={()=>setOpen(true)}>▷</button><h2 className="reference-heading italic">Our Story</h2></div>{open&&<div className="story-modal" role="dialog" aria-modal="true" aria-label="Our Story"><div><button autoFocus className="story-close" aria-label="Close story" onClick={()=>setOpen(false)}>×</button><h2 className="reference-heading italic">Our Story</h2><p>Shafaf &amp; Ayisha</p><p>The couple’s personal story film will be added here.</p></div></div>}</section>;
}
