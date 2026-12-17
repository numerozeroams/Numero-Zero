import React, { useEffect, useId, useState } from 'react';
import { Menu as MenuIcon, X, Instagram, ArrowUpRight, ArrowDownRight, MapPin } from 'lucide-react';
import { GENERAL_INFO } from './data';
import Admin from './Admin';
import './index.css';

type Lang = 'en' | 'nl' | 'it';
type Entry = { id:string; category:string; name:string; price?:number; priceGlass?:number; priceBottle?:number; description?: Record<string,string>; specs?: Record<string,string> };
type Content = { entries:Entry[] };
const labels:Record<Lang,Record<string,string>> = {
  en:{info:'about',food:'food',wine:'wine & drinks',events:'events & private hire',gallery:'gallery',contact:'find us',book:'book a table',explore:'explore the menu',about:'about us',eyebrow:'amsterdam oost · hogeweg 40h',claim:'unconventional italian bistro',story:"starting from zero.",storyBody:"Numero Zero is an independent Italian bistro in Amsterdam Oost. Rooted in Italian food culture, our kitchen takes a seasonal approach, mixing familiar flavours with ideas and influences from elsewhere. The space is just as unconventional: a collection of mismatched details, reused objects and things that don't necessarily belong together, but somehow work. Italian roots. Open-minded kitchen. No unnecessary rules.",menuIntro:'Our kitchen follows the seasons. A selection of small plates, pasta and more, made to share or enjoy at your own pace.',wineIntro:'A changing selection of wines, cocktails and good things to drink.',eventsTitle:'a place to get together.',eventsBody:'A birthday, a team dinner, a celebration or just an excuse to gather. We would love to hear what you have in mind.',enquire:'enquire on whatsapp',galleryTitle:'a glimpse of numero zero.',find:'come by.',directions:'get directions',jobs:'For jobs and collaborations, get in touch by email.',prices:'Prices in euros. Menu subject to change.'},
  nl:{info:'over ons',food:'eten',wine:'wijn & drankjes',events:'events & private dining',gallery:'galerij',contact:'contact',book:'reserveer een tafel',explore:'bekijk het menu',about:'over ons',eyebrow:'amsterdam oost · hogeweg 40h',claim:'onconventionele Italiaanse bistro',story:"beginnen bij nul.",storyBody:"Numero Zero is een onafhankelijke Italiaanse bistro in Amsterdam-Oost. Onze keuken is geworteld in de Italiaanse eetcultuur en werkt met seizoensgebonden producten, waarbij vertrouwde smaken worden gecombineerd met ideeën en invloeden van elders. Ook het interieur is onconventioneel: een verzameling uiteenlopende elementen, hergebruikte voorwerpen en zaken die misschien niet direct bij elkaar horen, maar die samen toch verrassend goed werken. Italiaanse wortels. Een open blik in de keuken. Geen onnodige regels.",menuIntro:'Onze keuken volgt de seizoenen. Kleine gerechten, pasta en meer, om te delen of op je eigen tempo te ontdekken.',wineIntro:'Een wisselende selectie wijnen, cocktails en andere lekkere drankjes.',eventsTitle:'een plek om samen te komen.',eventsBody:'Een verjaardag, teamdiner, feest of gewoon gezellig samenzijn. Vertel ons wat je in gedachten hebt.',enquire:'vraag het via whatsapp',galleryTitle:'een kijkje bij numero zero.',find:'kom langs.',directions:'routebeschrijving',jobs:'Voor vacatures en samenwerkingen kun je ons mailen.',prices:'Prijzen in euro. Het menu kan veranderen.'},
  it:{info:'chi siamo',food:'cucina',wine:'vini & bevande',events:'eventi & feste private',gallery:'galleria',contact:'contatti',book:'prenota un tavolo',explore:'scopri il menu',about:'chi siamo',eyebrow:'amsterdam oost · hogeweg 40h',claim:'bistrot italiano non convenzionale',story:"tutto comincia da zero.",storyBody:"Numero Zero è un bistrot italiano indipendente situato ad Amsterdam Oost. Con radici ben salde nella cultura gastronomica italiana, la nostra cucina adotta un approccio stagionale, fondendo sapori familiari con idee e influenze provenienti da altri contesti. Anche lo spazio è anticonvenzionale: un insieme di dettagli eterogenei, oggetti di recupero ed elementi che, pur non essendo nati per stare insieme, creano un insieme armonioso. Radici italiane. Una cucina aperta a nuove contaminazioni. Nessuna regola superflua.",menuIntro:'La nostra cucina segue le stagioni. Piccoli piatti, pasta e tanto altro, da condividere o gustare con calma.',wineIntro:'Una selezione in evoluzione di vini, cocktail e altre bevande.',eventsTitle:'un posto per stare insieme.',eventsBody:'Un compleanno, una cena aziendale, una festa o semplicemente un incontro. Raccontaci cosa hai in mente.',enquire:'scrivici su whatsapp',galleryTitle:'uno sguardo su numero zero.',find:'vieni a trovarci.',directions:'indicazioni',jobs:'Per lavoro e collaborazioni scrivici via email.',prices:'Prezzi in euro. Il menu può variare.'}
};

const categories:Record<string,Record<Lang,string>> = {
  snacks:{en:'to start',nl:'om te beginnen',it:'per cominciare'},starters:{en:'starters',nl:'starters',it:'starters'},
  primi:{en:'pasta & primi',nl:'pasta & primi',it:'pasta e primi'},secondi:{en:'mains',nl:'mains',it:'mains'},
  dessert:{en:'desserts',nl:'desserts',it:'desserts'},cocktails:{en:'cocktails',nl:'cocktails',it:'cocktail'},
  drinks:{en:'soft drinks',nl:'soft drinks',it:'soft drinks'},
  beers:{en:'beers',nl:'beers',it:'beers'},sparkling:{en:'sparkling',nl:'mousserend',it:'bollicine'},
  white:{en:'white',nl:'wit',it:'bianchi'},orange:{en:'orange',nl:'orange',it:'orange'},
  rose:{en:'rosé',nl:'rosé',it:'rosati'},red:{en:'red',nl:'rood',it:'rossi'}
};
const wines = new Set(['cocktails','drinks','beers','sparkling','white','orange','rose','red']);
const fmt=(n?:number)=>typeof n==='number'?n.toLocaleString('nl-NL',{minimumFractionDigits:0,maximumFractionDigits:2}):'';
const booking=import.meta.env.VITE_BOOKING_URL || 'https://bookings.zenchef.com/results?rid=374626';
const whats='https://wa.me/31621480017';
function Mark({ small = false }: { small?: boolean }) {
  const filterId = useId();

  return (
    <span className={small ? 'brand brand-small' : 'brand'}>
      <svg viewBox="181 234 760 760" aria-hidden="true">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            {/* Keep the red ink as opacity so the mark follows the surrounding logo color. */}
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0 0
                      2.2 -2.2 0 0 -.16"
              result="ink"
            />
            <feFlood floodColor="currentColor" />
            <feComposite in2="ink" operator="in" />
          </filter>
        </defs>
        <image href="/images/mark.jpg" width="1179" height="1219" filter={`url(#${filterId})`} />
      </svg>
      <span>numero<br />zero</span>
    </span>
  );
}
function MenuList({entries,language,categoryFilter}:{entries:Entry[],language:Lang,categoryFilter:string[]}) {
 const filtered=entries.filter(x=>categoryFilter.includes(x.category));
 const groups=categoryFilter.filter(category=>filtered.some(x=>x.category===category));
 return <div className="menu-columns">{groups.map(category=><div className="menu-category" key={category}><h3>{categories[category]?.[language]||category}</h3><div className="menu-lines">{filtered.filter(x=>x.category===category).map(x=><div className="menu-entry" key={x.id}><div className="entry-main"><span className="entry-title">{x.names?.[language] || x.names?.en || x.name}</span><span className="entry-price">{x.priceGlass!=null||x.priceBottle!=null? [x.priceGlass!=null?'gl '+fmt(x.priceGlass):'',x.priceBottle!=null?'btl '+fmt(x.priceBottle):''].filter(Boolean).join(' / '):fmt(x.price)}</span></div></div>)}</div></div>)}</div>;
}
const submenus:{id:string; categories:string[]; name:Record<Lang,string>}[]=[
 {id:'food',categories:['starters','secondi','dessert'],name:{en:'food',nl:'eten',it:'cucina'}},
 {id:'wine',categories:['sparkling','white','orange','rose','red'],name:{en:'wines',nl:'wijnen',it:'vini'}},
 {id:'drinks',categories:['drinks','beers','cocktails'],name:{en:'drinks',nl:'dranken',it:'bevande'}}
];
export default function App(){
 const [language,setLanguage]=useState<Lang>('en');
 const [mobile,setMobile]=useState(false);
 const [entries,setEntries]=useState<Entry[]>([]);
 const [scrolled,setScrolled]=useState(false);
 const [activeMenu,setActiveMenu]=useState('food');
 useEffect(()=>{const f=()=>setScrolled(window.scrollY>40);f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
 useEffect(()=>{let alive=true;fetch('/api/menu',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).catch(()=>fetch('/content/menu.json',{cache:'no-store'}).then(r=>r.json())).then((d:Content)=>{if(alive&&Array.isArray(d.entries))setEntries(d.entries)}).catch(()=>{});return()=>{alive=false}},[]);
 if(window.location.pathname.replace(/\/$/,'')==='/admin')return <Admin/>;
 const t=labels[language];
 const nav=[['#about',t.info],['#menu',language==='nl'?'menukaart':language==='it'?'menu':'menu'],['#events',t.events],['#gallery',t.gallery],['#contact',t.contact]];
 return <div className="site">
 <nav className={'site-nav '+(scrolled?'scrolled':'')} aria-label="Main navigation"><div className="nav-inner">
 <a href="#top" className="nav-logo" aria-label="Numero Zero home"><Mark small/></a>
 <div className="nav-links">{nav.map(([id,label])=><a href={id} key={id}>{label}</a>)}</div>
 <div className="nav-actions"><select aria-label="Language" value={language} onChange={e=>setLanguage(e.target.value as Lang)}><option value="en">EN</option><option value="nl">NL</option><option value="it">IT</option></select><a className="book-btn" href={booking} target="_blank" rel="noopener noreferrer">{t.book}<ArrowUpRight size={15}/></a><button className="mobile-toggle" type="button" aria-label={mobile?"Close navigation menu":"Open navigation menu"} aria-expanded={mobile} aria-controls="mobile-site-links" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<MenuIcon/>}</button></div></div>
 {mobile&&<div className="mobile-links" id="mobile-site-links">{nav.map(([id,label])=><a href={id} key={id} onClick={()=>setMobile(false)}>{label}</a>)}<a href={booking} target="_blank" rel="noopener noreferrer" onClick={()=>setMobile(false)}>{t.book}</a></div>}</nav>
 <header className="hero" id="top"><img className="hero-image" src="/images/exterior.jpg" onError={e=>{e.currentTarget.src='https://qul.imgix.net/e24146b8-0d73-4a60-9df2-5a254ecda648/745227_sld.jpg'}} alt="Numero Zero restaurant on Hogeweg in Amsterdam"/><div className="hero-overlay"/><div className="hero-content"><p className="eyebrow">{t.eyebrow}</p><h1 className="hero-title">{t.claim}</h1><div className="hero-buttons"><a className="cta-primary" href="#menu">{t.explore}<ArrowUpRight size={19}/></a><a className="cta-secondary" href="#about">{t.about}<ArrowDownRight size={19}/></a></div></div><div className="hero-bottom"><span>52°21′ · 4°56′</span><span>scroll to explore ↓</span></div></header>
 <main>
 <section id="about" className="section about-section"><div className="section-grid"><div><p className="kicker">01 — {t.info}</p><h2>{t.story}</h2></div><div className="about-copy"><p>{t.storyBody}</p><p className="small-note">Hogeweg 40h · Amsterdam Oost</p></div></div></section>
 <section className="image-break"><img src="/images/dish1.jpg" alt="A seasonal dish from Numero Zero" onError={e=>{e.currentTarget.src='https://qul.imgix.net/e24146b8-0d73-4a60-9df2-5a254ecda648/745227_sld.jpg'}} loading="lazy"/><div className="image-break-word">good food.<br/>good company.</div></section>
 <section id="menu" className="section menu-section"><div className="section-head"><p className="kicker">02 — {language==='nl'?'menukaart':language==='it'?'menu':'menu'}</p><h2>{language==='nl'?'menukaart':language==='it'?'il menu':'the menu'}<span className="period">.</span></h2><p>{activeMenu==='food'?t.menuIntro:t.wineIntro}</p></div>
 <div className="menu-tabs" role="tablist" aria-label="Choose menu">{submenus.map(menu=><button type="button" key={menu.id} id={'menu-tab-'+menu.id} role="tab" aria-controls="menu-panel" aria-selected={activeMenu===menu.id} className={activeMenu===menu.id?'active':''} onClick={()=>setActiveMenu(menu.id)}>{menu.name[language]}</button>)}</div>
 <div id="menu-panel" role="tabpanel" aria-labelledby={'menu-tab-'+activeMenu}><MenuList entries={entries} language={language} categoryFilter={submenus.find(x=>x.id===activeMenu)?.categories||submenus[0].categories}/></div><p className="small-note">{t.prices}</p></section>
 <section id="events" className="section event-section"><div className="event-image"><img src="/images/exterior_logo.jpg" alt="Numero Zero restaurant signage" loading="lazy"/></div><div className="event-content"><p className="kicker">04 — {t.events}</p><h2>{t.eventsTitle}</h2><p>{t.eventsBody}</p><a className="text-link" href={whats} target="_blank" rel="noopener noreferrer">{t.enquire}<ArrowUpRight size={19}/></a></div></section>
 <section id="gallery" className="section gallery-section"><p className="kicker">05 — {t.gallery}</p><div className="gallery-head"><h2>{t.galleryTitle}</h2><a href="https://instagram.com/numerozero_amsterdam" target="_blank" rel="noopener noreferrer">instagram <ArrowUpRight size={17}/></a></div><div className="gallery-grid"><img src="/images/dish2.jpg" alt="Numero Zero creative plated dish" loading="lazy"/><img src="/images/exterior.jpg" alt="Warm evening atmosphere outside Numero Zero" loading="lazy"/><img src="/images/dish3.jpg" alt="Seasonal plate at Numero Zero" loading="lazy"/></div></section>
 </main>
 <footer id="contact"><div className="footer-inner"><div><p className="kicker">06 — {t.contact}</p><h2>{t.find}</h2><p>Hogeweg 40h<br/>1098 CD Amsterdam</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Hogeweg%2040h%2C%201098%20CD%20Amsterdam" target="_blank" rel="noopener noreferrer">{t.directions}<MapPin size={17}/></a></div><div className="footer-contact"><h3>say ciao.</h3><a href={'mailto:'+GENERAL_INFO.email}>{GENERAL_INFO.email}</a><a href={whats} target="_blank" rel="noopener noreferrer">+31 6 21480017 · whatsapp</a><a href={GENERAL_INFO.instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={17}/> instagram</a><p>{t.jobs}</p></div></div><div className="footer-map"><iframe title="Numero Zero, Hogeweg 40h Amsterdam" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Hogeweg%2040h%2C%201098%20CD%20Amsterdam&t=&z=15&ie=UTF8&iwloc=&output=embed"/></div><div className="footer-bottom"><Mark small/><span>© {new Date().getFullYear()} numero zero · amsterdam</span><a href="/admin">admin</a></div></footer>
 <aside className="booking-widget" aria-label="Reservations"><span>{language==='nl'?'een avond bij ons?':language==='it'?'una serata da noi?':'join us tonight?'}</span><a href={booking} target="_blank" rel="noopener noreferrer">{t.book}<ArrowUpRight size={17}/></a></aside>
 </div>;
}
