import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, ArrowUp, ChevronLeft, ChevronRight, Clock3, MapPin, Phone, Quote, Ruler, MessageCircle, Scissors } from 'lucide-react'
import { siteConfig } from './config/siteConfig'
import { navItems, services, rates, reviews, measurementSteps } from './data/siteData'

const reveal = { initial:{opacity:0,y:24}, whileInView:{opacity:1,y:0}, viewport:{once:true,amount:.15}, transition:{duration:.55} }

function Navbar(){
  const [open,setOpen]=useState(false); const [scrolled,setScrolled]=useState(false)
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>40); fn(); window.addEventListener('scroll',fn); return()=>window.removeEventListener('scroll',fn)},[])
  useEffect(()=>{
    if(!open) return
    const previous=document.body.style.overflow
    document.body.style.overflow='hidden'
    const closeOnEscape=(event)=>{if(event.key==='Escape') setOpen(false)}
    window.addEventListener('keydown',closeOnEscape)
    return()=>{
      document.body.style.overflow=previous
      window.removeEventListener('keydown',closeOnEscape)
    }
  },[open])
  return <header className={`fixed inset-x-0 top-0 z-40 border-b border-white/70 transition-all backdrop-saturate-200 ${scrolled?'bg-white/45 shadow-[0_14px_45px_rgba(101,13,50,.16),inset_0_-1px_0_rgba(255,255,255,.85)] backdrop-blur-2xl':'bg-white/25 shadow-[0_8px_30px_rgba(101,13,50,.10),inset_0_-1px_0_rgba(255,255,255,.65)] backdrop-blur-[24px]'}`}>
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 lg:px-8">
      <a href="#top" className="flex items-center gap-3" aria-label="Virti Silai Centre home">
        <img src="/virti-silai-logo.webp" alt="Virti Silai Centre logo" width="1440" height="721" className="site-logo h-[44px] w-auto max-w-[150px] object-contain object-left sm:h-[52px]"/>
      </a>
      <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
        {navItems.map(item=><a key={item.href} href={item.href} className="text-sm font-semibold text-ink/75 transition hover:text-wine">{item.label}</a>)}
      </nav>
      <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g,'')}`} className="hidden items-center gap-2 rounded-full bg-wine px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-ink md:flex"><Phone size={16}/> Call now</a>
      <button onClick={()=>setOpen(v=>!v)} className="mobile-menu-toggle relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#650D32]/15 bg-white/55 shadow-[0_8px_24px_rgba(101,13,50,.10)] backdrop-blur-md md:hidden" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?'Close menu':'Open menu'}>
        <span className="absolute h-[2px] w-5 rounded-full bg-[#650D32] transition-all duration-300" style={{transform:open?'translateY(0) rotate(45deg)':'translateY(-5px) rotate(0deg)'}}/>
        <span className={`absolute h-[2px] w-5 rounded-full bg-[#650D32] transition-all duration-300 ${open?'scale-x-0 opacity-0':'scale-x-100 opacity-100'}`}/>
        <span className="absolute h-[2px] w-5 rounded-full bg-[#650D32] transition-all duration-300" style={{transform:open?'translateY(0) rotate(-45deg)':'translateY(5px) rotate(0deg)'}}/>
      </button>
    </div>
    <AnimatePresence>{open&&<motion.nav id="mobile-navigation" initial={{height:0,opacity:0,y:-8}} animate={{height:'auto',opacity:1,y:0}} exit={{height:0,opacity:0,y:-8}} transition={{duration:.28,ease:[0.22,1,0.36,1]}} className="overflow-hidden border-t border-[#650D32]/8 bg-[#FFF9F6]/96 shadow-[0_16px_35px_rgba(101,13,50,.08)] backdrop-blur-xl md:hidden">
      <div className="flex flex-col items-center px-5 py-3">{navItems.map((item,i)=><motion.a key={item.href} initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} transition={{delay:i*.045,duration:.22}} onClick={(event)=>{event.preventDefault();setOpen(false);document.body.style.overflow='';window.setTimeout(()=>{const target=document.querySelector(item.href);if(target){target.scrollIntoView({behavior:'smooth',block:'start'});window.history.replaceState(null,'',item.href)}},280)}} href={item.href} className="w-full border-b border-[#650D32]/8 py-3.5 text-center text-sm font-bold text-ink transition hover:text-wine">{item.label}</motion.a>)}</div>
    </motion.nav>}</AnimatePresence>
  </header>
}

function Hero(){
 const [tilt,setTilt]=useState({x:0,y:0})
 const handlePointerMove=(event)=>{
   if(event.pointerType==='touch') return
   const bounds=event.currentTarget.getBoundingClientRect()
   setTilt({x:((event.clientY-bounds.top)/bounds.height-.5)*-5,y:((event.clientX-bounds.left)/bounds.width-.5)*5})
 }
 return <section id="top" onPointerMove={handlePointerMove} onPointerLeave={()=>setTilt({x:0,y:0})} className="hero-section relative min-h-0 overflow-hidden pt-16 md:min-h-[720px] md:pt-20">
   <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,#f4e8e2_0,transparent_32%),linear-gradient(135deg,#fbf8f3_0%,#fff_100%)]"/> 
   <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-10 sm:px-5 md:gap-10 md:py-16 lg:grid-cols-[.95fr_1.05fr] lg:px-8 lg:py-20">
    <motion.div initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} transition={{duration:.7}}>
      <div className="mb-6 flex items-center justify-center md:justify-start text-xs font-bold uppercase tracking-[.22em] text-wine">Home tailoring studio</div>
      <h1 className="max-w-xl font-serif text-[clamp(3.1rem,14vw,4.5rem)] leading-[.92] text-ink sm:text-7xl lg:text-[88px]">Made for you.<br/><em className="font-normal text-wine">Made to fit.</em></h1>
      <p className="mt-5 max-w-lg text-base leading-7 text-ink/65 sm:mt-7 sm:text-lg sm:leading-8">Elegant ladies' tailoring, thoughtful alterations and custom finishing—crafted with care at Virti Silai Centre.</p>
      <div className="mt-7 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap"><a href={`https://wa.me/${siteConfig.whatsapp}?text=Hello%2C%20I%20found%20your%20Silai%20Center%20website%20and%20would%20like%20to%20enquire%20about%20stitching%20services.`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-wine px-6 py-3.5 font-bold text-white shadow-soft transition hover:-translate-y-1">Enquire on WhatsApp <MessageCircle size={18}/></a><a href={`tel:${siteConfig.phone.replace(/[^+\d]/g,'')}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/15 px-6 py-3.5 font-bold text-ink transition hover:border-wine hover:text-wine">Call now</a></div>
      <div className="mt-7 flex flex-wrap justify-start gap-x-4 gap-y-2 text-xs text-ink/60 sm:mt-10 sm:text-sm"><span>✓ Personal fitting</span><span>✓ Neat finishing</span><span>✓ Affordable rates</span></div>
    </motion.div>
    <motion.div initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.1}} style={{transform:`perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`}} className="hero-3d relative mx-auto w-full max-w-[420px] md:max-w-[590px]">
      <div className="hero-decoration-left absolute -left-5 top-12 h-64 w-64 rounded-full border border-gold/40 sm:-left-10"/><div className="hero-decoration-right absolute -right-4 bottom-8 h-32 w-32 rounded-full bg-blush"/>
      <div className="hero-image relative z-10 mx-auto aspect-[840/768] w-full max-w-[420px] overflow-hidden rounded-t-[220px] rounded-b-[24px] shadow-soft md:w-[88%] md:max-w-[590px]">
        <picture><source media="(max-width: 640px)" srcSet="/sample-lifestyle-420.webp" type="image/webp"/><source srcSet="/sample-lifestyle.webp" type="image/webp"/><img src="/sample-lifestyle.png" alt="Indian outfit on a mannequin beside a sewing machine" width="840" height="768" fetchPriority="high" loading="eager" decoding="async" className="h-full w-full object-cover object-center"/></picture>
      </div>
    </motion.div>
   </div>
 </section>
}

function SectionHeading({eyebrow,title,text,center=false}){return <motion.div {...reveal} className={center?'mx-auto max-w-2xl text-center':'max-w-2xl'}><p className="mb-3 text-xs font-bold uppercase tracking-[.24em] text-wine">{eyebrow}</p><h2 className="font-serif text-5xl leading-tight text-ink sm:text-6xl">{title}</h2>{text&&<p className="mt-5 text-lg leading-8 text-ink/60">{text}</p>}</motion.div>}

function Services(){return <section id="services" className="bg-white py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionHeading eyebrow="What we make" title="Tailoring with a personal touch"/><div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map((s,i)=>{const Icon=s.icon;return <motion.article key={s.title} {...reveal} transition={{duration:.5,delay:i*.05}} className="premium-card group overflow-hidden rounded-3xl border border-ink/8 bg-white transition"><div className="relative aspect-[16/9] overflow-hidden bg-blush"><img src={s.image} alt={s.title} width="640" height="360" loading="lazy" decoding="async" srcSet={`${s.image.replace('.webp','-420.webp')} 420w, ${s.image} 640w`} sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1023px) 50vw, 25vw" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="icon-orb absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/95 text-wine shadow-soft"><Icon size={21}/></div></div><div className="p-6"><h3 className="font-serif text-2xl text-ink">{s.title}</h3><p className="mt-3 leading-7 text-ink/60">{s.text}</p><p className="mt-5 text-xs font-bold uppercase tracking-wider text-gold">{s.note}</p></div></motion.article>})}</div></div></section>}

function Rates(){return <section id="rates" className="bg-cream py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><SectionHeading eyebrow="Stitching rates" title="Know what to expect" text="All confirmed prices are shown below. Unspecified options are marked as available on enquiry."/><a href="#contact" className="hidden items-center gap-2 font-bold text-wine md:flex">Ask for a quote <ArrowRight size={18}/></a></div><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{rates.map((r,i)=><motion.article key={r.name} {...reveal} transition={{duration:.45,delay:i*.04}} className={`relative rounded-2xl border p-6 ${r.popular?'border-wine bg-wine text-white':'border-ink/8 bg-white text-ink'}`}>{r.popular&&<span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">Popular</span>}<h3 className="font-serif text-2xl">{r.name}</h3>{r.addon&&<span className={`mt-3 inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${r.popular?'bg-white/15 text-white':'bg-blush text-wine'}`}>Add-on</span>}<div className={`mt-5 font-serif ${r.price==='Contact for Price'?'text-2xl':'text-4xl'} ${r.popular?'text-white':'text-wine'}`}>{r.price}</div><p className={`mt-2 text-sm ${r.popular?'text-white/65':'text-ink/50'}`}>{r.detail}</p></motion.article>)}</div></div></section>}

function Guide(){return <section id="guide" className="overflow-hidden bg-[#EDE1DA] py-24"><div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8"><motion.div {...reveal} className="relative"><div className="absolute -left-8 -top-8 h-40 w-40 rounded-full border border-wine/20"/><img src="/measurement-guide.webp" alt="Tailoring mannequin showing bust, waist, hip and sleeve measurements" width="1024" height="768" loading="lazy" decoding="async" srcSet="/measurement-guide-420.webp 420w, /measurement-guide.webp 1024w" sizes="(max-width: 1023px) calc(100vw - 40px), 50vw" className="relative aspect-[4/3] w-full rounded-[24px] object-cover object-center shadow-soft"/></motion.div><div><SectionHeading eyebrow="Before your fitting" title="A simple measurement guide" text="Have a friend help with measurements and keep the tape level, snug but never tight."/><div className="mt-8 grid gap-3 sm:grid-cols-2">{measurementSteps.map((step,i)=><div key={step.title} className="rounded-xl border border-white/70 bg-white/60 p-4"><div className="flex gap-3"><span className="font-serif text-xl text-wine">0{i+1}</span><div><h3 className="font-bold text-ink">{step.title}</h3><p className="mt-1 text-sm leading-6 text-ink/55">{step.text}</p></div></div></div>)}</div></div></div></section>}

function MeetYourTailor(){
 return <section id="tailor" className="relative overflow-hidden bg-[#FFF9F6] py-20 sm:py-24"><div className="pointer-events-none absolute left-[-70px] top-10 h-44 w-44 rounded-full border border-[#650D32]/10"/><div className="pointer-events-none absolute bottom-8 right-[-55px] h-32 w-32 rounded-full border border-[#C9A66B]/20"/><motion.div {...reveal} className="relative mx-auto max-w-4xl px-5 text-center lg:px-8"><p className="text-xs font-bold uppercase tracking-[.26em] text-[#650D32]">The person behind the stitches</p><h2 className="mt-4 font-serif text-5xl leading-tight text-ink sm:text-6xl">Meet Your Tailor</h2><div className="mx-auto mt-7 flex max-w-md items-center gap-4"><span className="h-px flex-1 bg-[#C9A66B]/70"/><span className="h-2 w-2 rotate-45 border border-[#650D32]/40"/><span className="h-px flex-1 bg-[#C9A66B]/70"/></div><p className="mt-7 font-serif text-4xl text-[#650D32] sm:text-5xl">{siteConfig.ownerName}</p><p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#756568] sm:text-lg">Welcome to Virti Silai Centre, where every outfit is stitched with personal attention, care, and a focus on comfortable fitting. From blouse stitching and salwar suits to kurtis and alterations, we aim to make every outfit feel just right for you.</p><p className="mt-8 font-serif text-2xl italic text-ink/75">Made with care, just for you.</p></motion.div></section>
}

function Reviews(){const [index,setIndex]=useState(0); useEffect(()=>{const t=setInterval(()=>setIndex(i=>(i+1)%reviews.length),6000);return()=>clearInterval(t)},[]); const review=reviews[index]; const move=n=>setIndex(i=>(i+n+reviews.length)%reviews.length); return <section id="reviews" className="bg-wine py-24 text-white"><div className="mx-auto max-w-5xl px-5 text-center lg:px-8"><motion.div {...reveal}><Quote className="mx-auto text-gold" size={36}/><AnimatePresence mode="wait"><motion.div key={index} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}><blockquote className="mx-auto mt-7 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">“{review.text}”</blockquote><p className="mt-8 font-bold">{review.name}</p><p className="mt-1 text-sm text-white/55">{review.occasion}</p></motion.div></AnimatePresence><div className="mt-10 flex justify-center gap-2"><button onClick={()=>move(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20" aria-label="Previous review"><ChevronLeft/></button><button onClick={()=>move(1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20" aria-label="Next review"><ChevronRight/></button></div></motion.div></div></section>}

function Contact(){
 const message='Hello, I found your Silai Center website and would like to enquire about stitching services.'
 const whatsappUrl=`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`
 return <section id="contact" className="contact-section py-24"><div className="mx-auto max-w-7xl px-5 lg:px-8"><motion.div {...reveal} className="overflow-hidden rounded-[32px] border border-white/70 bg-white/75 shadow-soft backdrop-blur-md"><div className="grid lg:grid-cols-[1.15fr_.85fr]"><div className="p-7 sm:p-10 lg:p-14"><img src="/virti-silai-logo.webp" alt="Virti Silai Centre" width="1440" height="721" loading="lazy" decoding="async" className="mx-auto mb-6 h-14 w-auto object-contain"/><p className="mb-3 text-xs font-bold uppercase tracking-[.24em] text-wine">Visit & enquire</p><h2 className="max-w-xl font-serif text-5xl leading-tight text-ink sm:text-6xl">Let’s make something that fits beautifully.</h2><p className="mt-5 max-w-lg leading-8 text-ink/60">Call or WhatsApp Virti Silai Centre directly for stitching, fitting and alteration enquiries.</p><div className="mt-9 grid gap-3 sm:grid-cols-2"><a href={`tel:${siteConfig.phone.replace(/[^+\d]/g,'')}`} className="group flex items-center gap-4 rounded-2xl border border-ink/8 bg-white p-4 transition hover:-translate-y-1 hover:border-wine/30"><span className="grid h-12 w-12 place-items-center rounded-full bg-wine text-white"><Phone size={20}/></span><span><span className="block text-xs text-ink/45">Call directly</span><span className="mt-1 block font-bold text-ink">{siteConfig.phone}</span></span></a><a href={whatsappUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-ink/8 bg-white p-4 transition hover:-translate-y-1 hover:border-wine/30"><span className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white"><MessageCircle size={20}/></span><span><span className="block text-xs text-ink/45">Chat on WhatsApp</span><span className="mt-1 block font-bold text-ink">Send an enquiry</span></span></a></div></div><div className="bg-wine p-7 text-white sm:p-10 lg:p-14"><div className="flex h-full flex-col justify-between"><div><Clock3 className="text-gold" size={28}/><p className="mt-5 text-xs font-bold uppercase tracking-[.22em] text-white/60">Opening hours</p><p className="mt-2 font-serif text-3xl">{siteConfig.hours}</p></div><div className="mt-10 border-t border-white/15 pt-8"><MapPin className="text-gold" size={24}/><p className="mt-4 text-xs uppercase tracking-[.18em] text-white/55">Studio location</p><p className="mt-2 max-w-sm leading-7">{siteConfig.address}</p><a href={siteConfig.mapUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold transition hover:bg-white hover:text-wine">Get directions <ArrowRight size={16}/></a></div></div></div></div></motion.div></div></section>
}

function Footer(){
 const phoneHref=`tel:${siteConfig.phone.replace(/[^+\d]/g,'')}`
 const footerMessage='Hello, I found your Silai Centre website and would like to enquire about stitching services.'
 const whatsappHref=`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(footerMessage)}`
 return <footer className="relative overflow-hidden border-t border-[#650D32]/10 bg-[#FFF9F6]">
  <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-[#650D32]/8"/><div className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full border border-[#C9A66B]/15"/>
  <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
   <div className="footer-grid grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_.65fr_1fr]">
    <div className="footer-brand"><img src="/virti-silai-logo.webp" alt="Virti Silai Centre logo" width="1440" height="721" className="h-20 w-auto object-contain object-left"/><p className="mt-4 font-serif text-xl text-[#650D32]">Beautifully stitched, thoughtfully made.</p><p className="mt-3 max-w-sm text-sm leading-7 text-[#756568]">Ladies' tailoring, custom fitting and careful alterations crafted with a personal touch.</p></div>
    <div className="footer-links"><h3 className="text-xs font-bold uppercase tracking-[.22em] text-[#650D32]">Quick Links</h3><nav aria-label="Footer navigation" className="mt-5 flex flex-col items-start gap-3 text-sm font-semibold text-[#756568]">{[['Our Services','#services'],['Stitching Rates','#rates'],['Measurement Guide','#guide'],['Contact Us','#contact']].map(([label,href])=><a key={href} href={href} className="transition hover:translate-x-1 hover:text-[#650D32]">{label}</a>)}</nav></div>
    <div className="footer-contact"><h3 className="text-xs font-bold uppercase tracking-[.22em] text-[#650D32]">Contact</h3><div className="mt-5 space-y-4 text-sm text-[#756568]"><a href={phoneHref} className="flex items-center gap-3 transition hover:text-[#650D32]"><span className="grid h-9 w-9 place-items-center rounded-full border border-[#650D32]/15 bg-white text-[#650D32]"><Phone size={16}/></span><span className="font-bold text-[#650D32]">{siteConfig.phone}</span></a><a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#650D32] px-5 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-[#4F0A27]"><MessageCircle size={17}/>WhatsApp enquiry</a><p className="flex gap-3"><MapPin className="mt-0.5 shrink-0 text-[#650D32]" size={17}/><span>{siteConfig.address}</span></p><p className="flex gap-3"><Clock3 className="mt-0.5 shrink-0 text-[#650D32]" size={17}/><span>{siteConfig.hours}</span></p></div></div>
   </div>
   <div className="mt-12 border-t border-[#650D32]/10 pt-6"><div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-[#756568] sm:flex-row sm:text-left"><p>© {new Date().getFullYear()} Virti Silai Centre. All rights reserved.</p><p className="flex items-center gap-2 text-[#650D32]"><Scissors size={14}/>Made with care</p><p>Developed by Aryaman Mishra</p></div></div>
  </div>
 </footer>
}

export default function App(){
  const [showTop,setShowTop]=useState(false)
  useEffect(()=>{
    const handleScroll=()=>setShowTop(window.scrollY>600)
    const handleAnchorClick=(event)=>{
      const link=event.target.closest('a[href^="#"]')
      if(!link || link.closest('#mobile-navigation')) return
      const target=document.querySelector(link.getAttribute('href'))
      if(!target) return
      event.preventDefault()
      target.scrollIntoView({behavior:'smooth',block:'start'})
      window.history.replaceState(null,'',link.getAttribute('href'))
    }
    window.addEventListener('scroll',handleScroll)
    document.addEventListener('click',handleAnchorClick)
    return()=>{
      window.removeEventListener('scroll',handleScroll)
      document.removeEventListener('click',handleAnchorClick)
    }
  },[])
  return <><Navbar/><main><Hero/><Services/><Rates/><Guide/><MeetYourTailor/><Reviews/><Contact/></main><Footer/><a href={`https://wa.me/${siteConfig.whatsapp}?text=Hello%2C%20I%20found%20your%20Silai%20Center%20website%20and%20would%20like%20to%20enquire%20about%20stitching%20services.`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-soft transition hover:-translate-y-1 sm:right-5"><MessageCircle size={27}/></a><AnimatePresence>{showTop&&<motion.button initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.8}} onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top" className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-soft sm:right-5"><ArrowUp size={18}/></motion.button>}</AnimatePresence></>
}
