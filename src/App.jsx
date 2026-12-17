import { useEffect, useMemo, useState } from 'react';
import { Search, Plus, Heart, MapPin, LogIn, LogOut, X, LoaderCircle, MessageCircle, Package, RefreshCw, Image as ImageIcon } from 'lucide-react';
import { supabase } from './supabase';

const demo = [
 {id:'d1',title:'Scientific calculator',price:12000,category:'Electronics',location:'Kigali',description:'Great condition, ready for class.',emoji:'🧮'},
 {id:'d2',title:'Student room near campus',price:85000,category:'Housing',location:'Huye',description:'Clean furnished room. Monthly rent.',emoji:'🏠'},
 {id:'d3',title:'Graphic design service',price:15000,category:'Services',location:'Kigali',description:'Posters, CVs and social media designs.',emoji:'🎨'},
 {id:'d4',title:'Second-hand laptop',price:280000,category:'Electronics',location:'Musanze',description:'Good for study and everyday work.',emoji:'💻'}
];
const categories=['All','Electronics','Housing','Services','Fashion','Books'];
const money=n=>new Intl.NumberFormat('en-RW',{style:'currency',currency:'RWF',maximumFractionDigits:0}).format(Number(n)||0);
const blank={title:'',price:'',category:'Electronics',location:'Kigali',description:'',image_url:'',seller_whatsapp:''};

export default function App(){
 const [items,setItems]=useState([]),[query,setQuery]=useState(''),[category,setCategory]=useState('All'),[loading,setLoading]=useState(true);
 const [user,setUser]=useState(null),[authOpen,setAuthOpen]=useState(false),[authMode,setAuthMode]=useState('signin'),[postOpen,setPostOpen]=useState(false),[detail,setDetail]=useState(null);
 const [notice,setNotice]=useState(''),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[busy,setBusy]=useState(false),[form,setForm]=useState(blank);
 const [saved,setSaved]=useState(()=>{try{return JSON.parse(localStorage.getItem('hafi:saved')||'[]')}catch{return[]}});
 useEffect(()=>{localStorage.setItem('hafi:saved',JSON.stringify(saved))},[saved]);
 useEffect(()=>{if(!supabase){setItems(demo);setLoading(false);return}
  let alive=true;
  supabase.auth.getSession().then(({data,error})=>{if(alive){if(error)setNotice(error.message);setUser(data.session?.user||null)}});
  const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>setUser(session?.user||null));
  loadListings();
  return()=>{alive=false;subscription.unsubscribe()};
 },[]);
 async function loadListings(){
  if(!supabase){setItems(demo);setLoading(false);return}
  setLoading(true);
  const {data,error}=await supabase.from('listings').select('*').eq('status','active').order('created_at',{ascending:false});
  if(error){setNotice('Database: '+error.message);setItems([])}else setItems(data||[]);
  setLoading(false);
 }
 const shown=useMemo(()=>items.filter(x=>(category==='All'||x.category===category)&&[x.title,x.description,x.location,x.category].join(' ').toLowerCase().includes(query.toLowerCase())),[items,category,query]);
 function openAuth(mode='signin'){setAuthMode(mode);setAuthOpen(true)}
 async function submitAuth(e){
  e.preventDefault();if(!supabase)return setNotice('Supabase is not configured. Add the Vite project URL and publishable/anon key to .env.');
  setBusy(true);
  const result=authMode==='signup'?await supabase.auth.signUp({email,password}):await supabase.auth.signInWithPassword({email,password});
  setBusy(false);
  if(result.error)setNotice(result.error.message);
  else if(authMode==='signup'){setNotice('Account created. Check your email if confirmation is enabled.');setAuthOpen(false)}
  else{setNotice('You are signed in.');setAuthOpen(false)}
 }
 async function signOut(){if(supabase)await supabase.auth.signOut();setUser(null);setNotice('Signed out.')}
 async function publish(e){
  e.preventDefault();if(!user)return openAuth();
  if(!supabase)return setNotice('Connect Supabase before publishing.');
  setBusy(true);
  const row={title:form.title.trim(),description:form.description.trim(),price:Number(form.price),category:form.category,location:form.location.trim(),image_url:form.image_url.trim()||null,seller_whatsapp:form.seller_whatsapp.replace(/[^0-9]/g,''),seller_id:user.id,status:'active'};
  const {error}=await supabase.from('listings').insert(row);
  setBusy(false);
  if(error){setNotice(error.message);return}
  setPostOpen(false);setForm(blank);setNotice('Your listing has been published!');await loadListings();
 }
 async function removeListing(item){
  if(!supabase||!user||item.seller_id!==user.id)return;
  if(!window.confirm('Delete this listing?'))return;
  const {error}=await supabase.from('listings').delete().eq('id',item.id).eq('seller_id',user.id);
  if(error)setNotice(error.message);else{setDetail(null);setNotice('Listing deleted.');loadListings()}
 }
 function contactSeller(item){
  const phone=(item.seller_whatsapp||'').replace(/[^0-9]/g,'');
  if(phone)window.open('https://wa.me/'+phone+'?text='+encodeURIComponent('Hello, I saw your listing "'+item.title+'" on Hafi. Is it still available?'),'_blank','noopener,noreferrer');
  else setNotice('The seller has not added a WhatsApp contact yet.');
 }
 return <><header><a className="brand" href="#"><span className="logo">h</span> hafi</a><nav><a href="#market">Marketplace</a><a href="#how">How it works</a></nav><div className="actions">{user?<><span className="welcome">{user.email}</span><button className="ghost" onClick={signOut}><LogOut size={16}/> Sign out</button></>:<button className="ghost" onClick={()=>openAuth()}><LogIn size={16}/> Sign in</button>}<button className="primary" onClick={()=>user?setPostOpen(true):openAuth()}><Plus size={17}/> Sell on Hafi</button></div></header>
 <main><section className="hero"><div className="heroText"><span className="eyebrow">RWANDA'S COMMUNITY MARKETPLACE</span><h1>Find what you need.<br/><em>Sell what you don't.</em></h1><p>Discover products, rooms and services from students and trusted local sellers across Rwanda.</p><div className="heroSearch"><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search laptops, rooms, services..."/><button onClick={()=>document.getElementById('market').scrollIntoView({behavior:'smooth'})}>Search</button></div><div className="trust"><span>✓ Local sellers</span><span>✓ Student friendly</span><span>✓ Made for Rwanda</span></div></div><div className="heroArt"><div className="artCircle">🛍️</div><div className="float f1">🇷🇼 Made in Rwanda</div><div className="float f2">✨ Your next great find</div></div></section>
 <section id="market" className="market"><div className="sectionHead"><div><span className="eyebrow">THE COMMUNITY MARKET</span><h2>Explore Hafi</h2><p>Good finds are closer than you think.</p></div><button className="outline" onClick={()=>user?setPostOpen(true):openAuth()}><Plus size={16}/> Post a listing</button></div><div className="marketTools"><div className="filters">{categories.map(c=><button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><button className="refresh" onClick={loadListings}><RefreshCw size={15}/> Refresh</button></div>
 {loading?<div className="loading"><LoaderCircle className="spin"/> Loading marketplace...</div>:<div className="grid">{shown.map(item=><article className="item" key={item.id}><button className="itemPic" onClick={()=>setDetail(item)}>{item.image_url?<img src={item.image_url} alt={item.title}/>:<span>{item.emoji||'📦'}</span>}<small>{item.category}</small></button><button className={'heart '+(saved.includes(item.id)?'on':'')} aria-label="Save listing" onClick={()=>setSaved(s=>s.includes(item.id)?s.filter(i=>i!==item.id):[...s,item.id])}><Heart size={18} fill={saved.includes(item.id)?'currentColor':'none'}/></button><div className="itemBody"><div className="location"><MapPin size={13}/>{item.location}</div><h3>{item.title}</h3><p>{item.description}</p><div className="itemFoot"><b>{money(item.price)}</b><button onClick={()=>setDetail(item)}>View details</button></div></div></article>)}</div>}
 {!loading&&shown.length===0&&<div className="empty">No listings match that search yet. Try another keyword or post the first one.</div>}</section>
 <section id="how" className="how"><span className="eyebrow">SIMPLE, LOCAL, CONNECTED</span><h2>Your community is closer.</h2><div className="howGrid"><div><strong>01</strong><h3>Discover</h3><p>Find affordable products, accommodation and services near you.</p></div><div><strong>02</strong><h3>Connect</h3><p>Sign in and contact sellers directly using WhatsApp when they provide a number.</p></div><div><strong>03</strong><h3>Trade</h3><p>Post your listing and grow your reach in your community.</p></div></div></section></main>
 <footer><a className="brand" href="#"><span className="logo">h</span> hafi</a><span>Built for Rwanda 🇷🇼</span><span>© {new Date().getFullYear()} Hafi</span></footer>
 {notice&&<div className="toast" role="status">{notice}<button onClick={()=>setNotice('')}><X size={16}/></button></div>}
 {authOpen&&<div className="overlay" onClick={()=>setAuthOpen(false)}><form className="modal" onSubmit={submitAuth} onClick={e=>e.stopPropagation()}><button type="button" className="close" onClick={()=>setAuthOpen(false)}><X/></button><span className="eyebrow">WELCOME TO HAFI</span><h2>{authMode==='signin'?'Sign in to continue':'Create your Hafi account'}</h2><label>Email<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" autoComplete={authMode==='signin'?'current-password':'new-password'} minLength="6" required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="primary full" disabled={busy}>{busy?'Please wait...':authMode==='signin'?'Sign in':'Create account'}</button><button type="button" className="textBtn" onClick={()=>setAuthMode(m=>m==='signin'?'signup':'signin')}>{authMode==='signin'?'New here? Create an account':'Already registered? Sign in'}</button></form></div>}
 {postOpen&&<div className="overlay" onClick={()=>setPostOpen(false)}><form className="modal wide" onSubmit={publish} onClick={e=>e.stopPropagation()}><button type="button" className="close" onClick={()=>setPostOpen(false)}><X/></button><span className="eyebrow">SELL ON HAFI</span><h2>Post a listing</h2><label>Title<input required minLength="3" maxLength="90" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label><div className="two"><label>Price (RWF)<input type="number" min="0" step="1" required value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.slice(1).map(x=><option key={x}>{x}</option>)}</select></label></div><label>Location<input required value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="e.g. Kigali, Huye, Musanze"/></label><label>Description<textarea required rows="3" maxLength="2000" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label><span><ImageIcon size={14}/> Image URL (optional)</span><input type="url" value={form.image_url} onChange={e=>setForm({...form,image_url:e.target.value})} placeholder="https://..."/></label><label><span><MessageCircle size={14}/> WhatsApp number with country code (optional)</span><input type="tel" value={form.seller_whatsapp} onChange={e=>setForm({...form,seller_whatsapp:e.target.value})} placeholder="2507XXXXXXXX"/></label><button className="primary full" disabled={busy}>{busy?'Publishing...':'Publish listing'}</button></form></div>}
 {detail&&<div className="overlay" onClick={()=>setDetail(null)}><section className="modal wide detail" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setDetail(null)}><X/></button>{detail.image_url?<img className="detailImage" src={detail.image_url} alt={detail.title}/>:<div className="detailEmoji">{detail.emoji||'📦'}</div>}<span className="eyebrow">{detail.category}</span><h2>{detail.title}</h2><b className="detailPrice">{money(detail.price)}</b><p>{detail.description}</p><div className="location"><MapPin size={14}/>{detail.location}</div><button className="primary full" onClick={()=>contactSeller(detail)}><MessageCircle size={17}/> Contact seller on WhatsApp</button>{user&&detail.seller_id===user.id&&<button className="danger full" onClick={()=>removeListing(detail)}>Delete my listing</button>}</section></div>}</>;
}
