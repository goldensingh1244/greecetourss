import { useEffect, useRef, useState, type ReactNode } from 'react'
import { email, site, tours, whatsapp } from './greece'

const frame = 'mx-auto w-full max-w-[1392px] px-4 sm:px-8 lg:px-12'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-aegean px-5 text-sm font-medium text-white transition-colors hover:bg-[#234b69]'
const outline = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-aegean/25 px-5 text-sm font-medium text-aegean transition-colors hover:border-aegean hover:bg-aegean hover:text-white'
const eyebrow = 'text-xs leading-5 font-semibold tracking-[.2em] text-brass uppercase'
const heading = 'font-heading text-[clamp(2rem,4.4vw,4rem)] leading-[1.08] font-semibold tracking-tight text-aegean'
const field = 'min-h-12 w-full min-w-0 rounded-md border border-sandline bg-limestone px-3 text-sm text-aegean'
const goldButton = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md bg-champagne px-5 text-sm font-semibold text-aegean transition-colors hover:bg-white'
const badge = 'inline-flex w-fit rounded-full bg-limestone px-3 py-1 text-xs font-semibold text-brass'
const lightOutline = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-white/65 bg-aegean/35 px-5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-aegean'
const sectionSpace = 'py-12 md:py-18 lg:py-22'

const places = [
  ['Santorini', 'The Caldera Island', 'seretis-hero.webp'],
  ['Athens', 'The Historic Capital', 'greece-feature-4.webp'],
  ['Mykonos', 'The Island of Winds', 'greece-card-0.webp'],
  ['Crete', 'Greece’s Largest Island', 'greece-feature-2.webp'],
  ['Meteora', 'Monasteries in the Sky', 'greece-meteora.webp'],
  ['Milos', 'The Volcanic Island', 'seretis-milos.webp'],
  ['Delphi', 'At the Foot of Parnassus', 'seretis-delphi.webp'],
  ['Paros', 'The Heart of the Cyclades', 'seretis-paros.webp'],
] as const

const featured = [
  [1, 'Athens–Mykonos–Santorini', 'Multi-day journeys', 'Three Greek icons in one journey: the historic capital, Cycladic Mykonos and the caldera of Santorini.'],
  [5, 'Athens–Mykonos–Santorini–Crete', 'Multi-day journeys', 'Pair the Greek capital with three distinct island landscapes.'],
  [3, 'Athens–Delphi–Meteora–Mykonos–Santorini', 'Multi-day journeys', 'Combine mainland heritage with the whitewashed villages of the Cyclades.'],
  [6, 'Mykonos Day Trip', 'Day trips', 'Make a day of discovering the island of Mykonos.'],
  [7, 'Milos Cooking Class', 'Local experiences', 'Explore Greek food through a cooking experience on Milos.'],
  [8, 'Athens to Santorini', 'Multi-day journeys', 'Bring together the Greek capital and Santorini in one trip.'],
] as const

const reasons = [
  ['Greek expertise since 1989', 'Explore Greece with a travel agency rooted in the country it knows best.'],
  ['Personalised itineraries', 'Build your plans around the places you love and the pace that suits you.'],
  ['Private transfers', 'Discuss private transfer options as part of your custom travel plans.'],
]
const steps = [
  ['Find inspiration', 'Choose destinations and experiences that speak to you.'],
  ['Share your preferences', 'Add dates, travellers and any special requests.'],
  ['Review the possibilities', 'In a live booking, confirm your itinerary and current rates with the agency.'],
  ['Book when ready', 'Agree final arrangements directly before making any payment.'],
]
const stories = [
  ['Island Guide', 'A first trip to the Cyclades', 'seretis-paros.webp', 'Start with islands that are easy to connect by ferry. Santorini is known for caldera views, Mykonos pairs beaches with lively evenings, and Paros makes a quieter stop between the two. Leave some flexibility around sailing schedules.', '/discover-the-magic-of-the-cyclades-explore-greeces-most-beautiful-islands/'],
  ['City Guide', 'Make time for Athens', 'greece-feature-4.webp', 'Give Athens at least a full day. Visit the Acropolis early, spend time at the museum, then explore the lanes of Plaka on foot. An extra evening is worth it for dinner in the city before you head to the islands.', '/package/athens-tours-cruises-activities/'],
  ['Mainland Guide', 'Beyond the islands: mainland Greece', 'greece-meteora.webp', 'Head inland to Delphi for the Sanctuary of Apollo and to Meteora for monasteries above the Thessalian plain. These stops pair well together on a mainland itinerary before or after a stay in Athens.', '/7-day-greece-tour-athens-delphi-meteora-santorini/'],
] as const

function Arrow({ up = false }: { up?: boolean }) {
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{up ? <path d="M12 20V4m-6 6 6-6 6 6" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}</svg>
}

function Compass({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} width="32" height="32" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="1" /><path d="m20 1 3.5 15.5L39 20l-15.5 3.5L20 39l-3.5-15.5L1 20l15.5-3.5L20 1Z" fill="currentColor" /><circle cx="20" cy="20" r="2.6" fill="#f8f5ef" /></svg>
}

function FinderLabel({ glyph, children }: { glyph: string; children: ReactNode }) {
  const paths: Record<string, string> = { pin: 'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', date: 'M4 6h16v15H4zM8 3v6m8-6v6M4 11h16', people: 'M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 20v-2a7 7 0 0 1 14 0v2', type: 'M4 18 9 9l4 6 3-4 4 7H4ZM15 5h.01' }
  return <span className="flex items-center gap-2"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-brass"><path d={paths[glyph]} /></svg>{children}</span>
}

function Picture({ file, alt = '', className = '', eager = false }: { file: string; alt?: string; className?: string; eager?: boolean }) {
  const [error, setError] = useState(false)
  return error ? <span className={`${className} grid place-items-center bg-mist text-ink`}>Image unavailable</span> : <img src={`/europe/${file}`} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setError(true)} />
}

function Wordmark({ light = false }: { light?: boolean }) {
  return <span className="inline-flex shrink-0 items-center gap-2.5"><Compass className={light ? 'text-champagne' : 'text-brass'} /><span className="grid text-left"><span className="font-heading text-[20px] leading-tight font-semibold sm:text-[22px]">GreeceTours.com</span><span className={`mt-0.5 text-xs font-medium tracking-[.14em] ${light ? 'text-champagne' : 'text-brass'}`}>SERETIS TRAVEL</span></span></span>
}

function SecTitle({ kicker, title, children, action }: { kicker: string; title: string; children?: ReactNode; action?: ReactNode }) {
  return <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-10"><div><p className={`${eyebrow} flex items-center gap-3`}><span aria-hidden="true" className="h-px w-7 bg-brass/55" />{kicker}</p><h2 className={`${heading} mt-2`}>{title}</h2>{children && <p className="mt-3 max-w-[600px] leading-7 text-[#475767]">{children}</p>}</div>{action}</div>
}

function Popup({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const element = ref.current; element?.showModal(); return () => element?.close() }, [])
  return <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); close() }} className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-24px)] max-w-xl overflow-auto rounded-xl border border-sandline bg-white p-5 text-aegean shadow-2xl backdrop:bg-aegean/65 sm:p-7">
    <div className="mb-4 flex items-center justify-between gap-2 border-b border-sandline pb-2"><h2 className="font-heading text-2xl font-semibold">{title}</h2><button type="button" className="grid min-h-11 min-w-11 place-items-center rounded-full text-lg hover:bg-limestone" aria-label="Close dialog" onClick={close}>×</button></div>
    {children}
  </dialog>
}

const localDate = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}
const navLinks = [['Home', '#home'], ['Destinations', '#destinations'], ['Tours', '#packages'], ['Services', '#services'], ['About Us', '#about'], ['Blog', '#journal']]
const tourUrl = (id: number) => `/tours/${tours[id].slug}`
const experienceLabels: Record<string, string> = { journeys: 'Multi-day journeys', day: 'Day trips', local: 'Local experiences' }

export default function Home({ openCookies }: { openCookies: () => void }) {
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')
  const [travellers, setTravellers] = useState('2')
  const [experience, setExperience] = useState('')
  const [plan, setPlan] = useState(false)
  const [requests, setRequests] = useState('')
  const [review, setReview] = useState(false)
  const [story, setStory] = useState<number | null>(null)
  const planButton = (label: string, className = button) => <button className={className} onClick={() => { setPlan(true); setReview(false) }}>{label}<Arrow /></button>
  const storyData = story === null ? null : stories[story]
  const findTours = () => {
    const values = new URLSearchParams()
    if (destination) values.set('destination', destination)
    if (date) values.set('date', date)
    values.set('travellers', travellers)
    if (experience) values.set('experience', experience)
    location.assign(`/tours?${values}`)
  }
  const choiceFields = (prefix: string) => <>
    <label htmlFor={`${prefix}-destination`} className="grid min-w-0 gap-1.5 font-medium"><FinderLabel glyph="pin">Destination</FinderLabel>
      <select className={field} id={`${prefix}-destination`} value={destination} onChange={(e) => { setDestination(e.target.value); setReview(false) }}><option value="">Where to?</option>{places.map(([name]) => <option key={name}>{name}</option>)}</select>
    </label>
    <label htmlFor={`${prefix}-date`} className="grid min-w-0 gap-1.5 font-medium"><FinderLabel glyph="date">Travel date</FinderLabel>
      <input className={`${field} block`} id={`${prefix}-date`} type="date" min={localDate()} value={date} onChange={(e) => { setDate(e.target.value); setReview(false) }} />
    </label>
    <label htmlFor={`${prefix}-travellers`} className="grid min-w-0 gap-1.5 font-medium"><FinderLabel glyph="people">Travellers</FinderLabel>
      <select className={field} id={`${prefix}-travellers`} value={travellers} onChange={(e) => { setTravellers(e.target.value); setReview(false) }}>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i === 0 ? 'traveller' : 'travellers'}</option>)}</select>
    </label>
    <label htmlFor={`${prefix}-type`} className="grid min-w-0 gap-1.5 font-medium"><FinderLabel glyph="type">Tour type</FinderLabel>
      <select className={field} id={`${prefix}-type`} value={experience} onChange={(e) => { setExperience(e.target.value); setReview(false) }}><option value="">All experiences</option>{Object.entries(experienceLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select>
    </label>
  </>
  return <div id="home" className="bg-limestone text-aegean">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    <header className="relative z-20 border-b border-sandline bg-[#fffcf7]">
      <div className={`${frame} flex min-h-[70px] items-center justify-between gap-3 min-[1100px]:hidden`}>
        <a href="#home" className="inline-flex min-h-11 items-center"><Wordmark /></a>
        <details className="relative"><summary className="flex min-h-11 cursor-pointer items-center rounded-md border border-sandline px-3 font-medium">Menu</summary><nav aria-label="Main navigation" className="absolute top-full right-0 mt-2 w-56 rounded-xl border border-sandline bg-[#fffdf9] p-2 shadow-lg">{navLinks.map(([name, href]) => <a key={href} href={href} className="flex min-h-11 items-center rounded px-2 hover:bg-limestone hover:text-brass" onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}>{name}</a>)}<div className="p-1">{planButton('Plan Your Trip')}</div></nav></details>
      </div>
      <nav aria-label="Main navigation" className={`${frame} hidden min-h-[76px] grid-cols-[1fr_auto_1fr] items-center gap-5 min-[1100px]:grid`}>
        <div className="flex items-center gap-5 xl:gap-8">{navLinks.slice(0, 3).map(([name, href]) => <a className="inline-flex min-h-11 items-center font-medium text-aegean hover:text-brass" key={href} href={href}>{name}</a>)}</div>
        <a href="#home" className="inline-flex min-h-11 items-center"><Wordmark /></a>
        <div className="flex items-center justify-end gap-4 whitespace-nowrap xl:gap-6">{navLinks.slice(3).map(([name, href]) => <a className="inline-flex min-h-11 items-center font-medium text-aegean hover:text-brass" key={href} href={href}>{name}</a>)}{planButton('Plan Your Trip')}</div>
      </nav>
    </header>
    <main id="main" tabIndex={-1}>
      <section className="relative isolate flex min-h-[530px] items-center overflow-hidden bg-aegean text-white md:min-h-[580px] lg:min-h-[650px]">
        <Picture file="seretis-hero.webp" alt="Sunset over Santorini’s blue-domed churches and the Aegean caldera" eager className="absolute inset-0 -z-20 size-full object-cover object-[67%_54%] md:object-[center_54%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#091e30]/95 via-[#091e30]/73 to-[#091e30]/28 md:via-[#091e30]/48 md:to-transparent" />
        <div className={`${frame} pt-12 pb-24 md:pt-16 md:pb-32`}>
          <p className="flex max-w-[420px] items-center gap-3 text-xs leading-5 font-semibold tracking-[.2em] text-champagne"><span aria-hidden="true" className="h-px w-7 shrink-0 bg-champagne" />GREEK TRAVEL SPECIALISTS SINCE 1989</p>
          <h1 className="mt-5 font-heading text-[clamp(2.75rem,8.35vw,7.1rem)] leading-[.99] font-semibold tracking-[-.055em]">Discover Greece,<br /><em className="font-normal text-champagne">Your Way.</em></h1>
          <p className="mt-5 max-w-[430px] text-base leading-7">Explore extraordinary islands, ancient wonders and unforgettable journeys with Greece travel experts since 1989.</p>
          <div className="mt-6 flex flex-wrap gap-3"><a href="#destinations" className={goldButton}>Explore Greece <Arrow /></a><a href="/tours" className={lightOutline}>Browse Tours</a></div>
        </div>
        <span className="absolute right-4 bottom-5 flex items-center gap-2.5 rounded-full border border-white/45 bg-[#091e30]/85 px-4 py-2 text-sm md:right-12 md:bottom-18"><span aria-hidden="true" className="text-champagne">◈</span> Oia, Santorini</span>
      </section>
      <div className={`${frame} relative z-10 -mt-2 md:-mt-11`}>
        <section aria-labelledby="finder-title" className="rounded-xl border border-sandline bg-[#fffdf9] p-4 shadow-[0_18px_50px_-28px_#122b4070] sm:p-6 lg:p-7">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1"><h2 id="finder-title" className="font-heading text-[26px] leading-tight font-semibold md:text-3xl">Find your Greek escape</h2><span className="hidden h-px min-w-8 flex-1 bg-sandline sm:block" /><p className={eyebrow}>Make it yours</p></div>
          <form className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:gap-4" onSubmit={(e) => { e.preventDefault(); findTours() }}>
            {choiceFields('finder')}<button className={button}>Find Tours <Arrow /></button>
          </form>
        </section>
        <ul className="mt-5 grid grid-cols-2 gap-y-3 border-b border-sandline py-4 text-sm font-medium md:mt-6 md:grid-cols-4 md:divide-x md:divide-sandline md:pb-6">{['Since 1989', 'Local Greek Experts', 'Tailor-made Itineraries', 'Personal Service'].map((item) => <li className="flex items-center justify-center gap-2 px-2 text-center" key={item}><span aria-hidden="true" className="text-lg text-brass">✧</span>{item}</li>)}</ul>
      </div>
      <section id="destinations" className={`${frame} ${sectionSpace}`}>
        <SecTitle kicker="FIND YOUR GREECE" title="Popular Destinations" action={<a className={outline} href={site + '/popular-destinations/'}>View all destinations <Arrow /></a>}>From ancient cities to sun-drenched islands, discover the places that make Greece unforgettable.</SecTitle>
        <div className="grid auto-rows-[minmax(165px,auto)] grid-cols-2 gap-3 sm:auto-rows-[minmax(215px,auto)] sm:gap-4 lg:grid-cols-4">{places.map(([name, tagline, photo], i) => <a href={name === 'Paros' ? site + '/discover-the-magic-of-the-cyclades-explore-greeces-most-beautiful-islands/' : `/tours?destination=${encodeURIComponent(name)}`} key={name} className={`group relative isolate flex min-w-0 items-end overflow-hidden rounded-xl bg-aegean p-3 text-white sm:p-5 ${i === 0 ? 'col-span-2 min-h-65 lg:row-span-2 lg:min-h-0' : i === 7 ? 'col-span-2 min-h-50' : ''}`}>
          <Picture file={photo} className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 -z-10 bg-linear-to-t from-[#091e30]/95 via-[#091e30]/45 to-transparent" />
          <span aria-hidden="true" className="absolute top-3 left-3 rounded-full border border-white/45 bg-aegean/85 px-2.5 py-1 text-xs tabular-nums text-champagne sm:top-4 sm:left-4">0{i + 1}</span>
          <div className="flex w-full min-w-0 items-end justify-between gap-1"><div className="min-w-0"><p className="text-xs leading-5 font-semibold tracking-wide text-white uppercase">{tagline}</p><h3 className={`mt-0.5 font-heading font-semibold ${i === 0 ? 'text-4xl sm:text-5xl' : 'text-xl sm:text-3xl'}`}>{name}</h3></div><span className="hidden size-10 shrink-0 place-items-center rounded-full border border-white/70 bg-aegean/60 transition-colors group-hover:bg-white group-hover:text-aegean sm:grid"><Arrow /></span></div>
        </a>)}</div>
      </section>
      <section id="packages" className={`border-y border-sandline bg-[#eeece5] ${sectionSpace}`}><div className={frame}>
        <SecTitle kicker="CURATED JOURNEYS" title="Featured Tours" action={<a className={outline} href="/tours">Explore all tours <Arrow /></a>}>Find your favourite way to experience Greece, from island journeys to local encounters.</SecTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">{featured.map(([id, name, type, description]) => <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-sandline bg-[#fffdf9] transition-shadow hover:shadow-lg" key={id}>
          <a href={tourUrl(id)} aria-label={name} className="relative block overflow-hidden focus-visible:-outline-offset-4"><Picture file={tours[id].pictures[0]} className="aspect-[1.65] w-full object-cover transition-transform duration-500 group-hover:scale-105" />{id === 1 && <span className="absolute top-4 left-4 rounded-full bg-aegean px-3 py-2 text-xs font-semibold tracking-wide text-white">7 Days / 6 Nights</span>}</a>
          <div className="flex flex-1 flex-col p-5 xl:p-6"><p className={badge}>{type}</p><h3 className="mt-3 font-heading text-2xl leading-tight font-semibold [overflow-wrap:anywhere]">{name}</h3><p className="mt-2 mb-5 flex-1 leading-6 text-[#475767]">{description}</p>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sandline pt-2"><p>{id === 1 ? <>From <strong className="font-heading text-[22px]">€1,200</strong></> : <strong className="font-medium">Price on inquiry</strong>}</p><a className="inline-flex min-h-11 items-center gap-2 font-semibold text-brass hover:underline" href={tourUrl(id)} aria-label={`View tour: ${name}`}>View tour <Arrow /></a></div>
          </div>
        </article>)}</div>
      </div></section>
      <section id="about" className={`${frame} ${sectionSpace} grid items-center gap-7 md:grid-cols-2 lg:gap-16`}>
        <div className="relative"><Picture file="seretis-delphi.webp" alt="Ancient stone columns in the mountain landscape of Delphi" className="aspect-[5/4] w-full rounded-xl object-cover" /><div className="absolute right-4 bottom-4 rounded-lg border border-champagne/40 bg-aegean px-5 py-4 text-center text-white"><strong className="block font-heading text-4xl leading-tight text-champagne">1989</strong><span className="text-sm">The year it began</span></div></div>
        <div><p className={eyebrow}>TRAVEL WITH PEOPLE WHO KNOW GREECE</p><h2 className={`${heading} mt-2`}>Why choose Seretis Travel?</h2>
          <ol id="services" className="mt-5 divide-y divide-sandline border-y border-sandline">{reasons.map(([title, text], i) => <li key={title} className="flex gap-4 py-4"><span className={`${eyebrow} pt-1`}>0{i + 1}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 leading-6 text-[#475767]">{text}</p></div></li>)}</ol>
          <a href={site + '/about-us/'} className={`${outline} mt-4`}>More about us <Arrow /></a>
        </div>
      </section>
      <section id="plan" className={`border-y border-sandline bg-[#eeece5] ${sectionSpace}`}><div className={frame}>
        <SecTitle kicker="FROM IDEA TO ITINERARY" title="Plan Greece in four steps" action={planButton('Start planning')}>This preview lets you explore the planning experience without placing a booking.</SecTitle>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([title, body], i) => <li key={title} className="rounded-lg border border-sandline bg-[#fffdf9] p-5"><p className={eyebrow}>STEP 0{i + 1}</p><h3 className="mt-2 font-heading text-xl leading-tight font-semibold">{title}</h3><p className="mt-2 leading-6 text-[#475767]">{body}</p></li>)}</ol>
      </div></section>
      <section id="journal" className={`${frame} ${sectionSpace}`}>
        <SecTitle kicker="THE TRAVEL JOURNAL" title="A little Greek inspiration" action={<a href={site + '/blog/'} className={outline}>Read the journal <Arrow /></a>} />
        <div className="grid gap-5 md:grid-cols-3">{stories.map(([category, title, photo], i) => <article key={title} className="overflow-hidden rounded-xl border border-sandline bg-[#fffdf9]"><Picture file={photo} className="aspect-[1.9] w-full object-cover" /><div className="p-5"><p className={eyebrow}>{category}</p><h3 className="mt-2 font-heading text-2xl leading-tight font-semibold">{title}</h3><button className="mt-2 inline-flex min-h-11 items-center gap-2 font-medium text-brass hover:underline" onClick={() => setStory(i)} aria-label={`Read story: ${title}`}>Read story <Arrow /></button></div></article>)}</div>
      </section>
      <div className={`${frame} pb-12 md:pb-18`}><section className="relative isolate overflow-hidden rounded-xl bg-aegean px-6 py-12 text-white md:px-12 md:py-16">
        <Picture file="seretis-coast.webp" alt="Clear blue water and white volcanic rock in Milos" className="absolute inset-0 -z-20 size-full object-cover" /><div className="absolute inset-0 -z-10 bg-linear-to-r from-[#091e30]/95 via-[#091e30]/75 to-[#091e30]/20" />
        <p className={`${eyebrow} text-champagne`}>YOUR NEXT CHAPTER</p><h2 className="mt-2 font-heading text-[clamp(2rem,5vw,4rem)] leading-tight font-semibold">Let’s plan your Greece.</h2><p className="mt-3 mb-5 max-w-sm leading-7">A favourite island, a special occasion, or simply a place you’ve always wanted to see.</p>{planButton('Plan Your Trip', goldButton)}
      </section></div>
    </main>
    <footer className="bg-aegean text-white"><div className={`${frame} py-10`}>
      <div className="grid grid-cols-2 gap-6 pb-7 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="col-span-full lg:col-span-1"><a className="inline-flex min-h-11 items-center" href="#home"><Wordmark light /></a><p className="mt-3 max-w-xs leading-6 text-[#e3eaf0]">Expertly crafted journeys and personalised travel in Greece. Seretis Travel, since 1989.</p></div>
        {[
          ['Greece', [['Explore', '#main'], ['Destinations', '#destinations'], ['Tours', '/tours'], ['Travel journal', '#journal']]],
          ['Seretis Travel', [['About Us', '#about'], ['Services', '#services'], ['Contact', `mailto:${email}`]]],
          ['Your Greece', [['Signature tour', tourUrl(1)], ['WhatsApp', whatsapp]]],
        ].map(([title, links]) => <div key={String(title)}><h2 className="font-semibold text-champagne">{title}</h2>{title === 'Your Greece' && <button className="flex min-h-11 items-center hover:underline" onClick={() => { setPlan(true); setReview(false) }}>Plan Your Trip</button>}{(links as string[][]).map(([label, href]) => <a className="flex min-h-11 items-center text-[#e3eaf0] hover:text-white hover:underline" key={label} href={href}>{label}</a>)}</div>)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-5 border-t border-white/25 pt-4"><p>© {new Date().getFullYear()} GreeceTours.com · Seretis Travel</p><button className="min-h-11 text-champagne hover:underline" onClick={openCookies}>Cookie preferences</button><a className="inline-flex min-h-11 items-center gap-2 text-champagne hover:underline" href="#home">Back to top <Arrow up /></a></div>
    </div></footer>
    {plan && <Popup title="Plan Your Trip" close={() => setPlan(false)}>
      <p className="mb-4 leading-6">Build a trip outline. Nothing is sent or booked in this preview.</p>
      <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setReview(true) }}>
        {choiceFields('plan')}<label className="grid gap-1.5 font-semibold sm:col-span-2">Special requests<textarea className={`${field} min-h-24 py-2`} value={requests} onChange={(e) => { setRequests(e.target.value); setReview(false) }} /></label><button className={`${button} sm:col-span-2`}>Review trip preferences <Arrow /></button>
      </form>
      {review && <div className="mt-4 rounded-lg border border-sandline bg-limestone p-4" role="status"><p className="font-semibold">Your trip outline</p><p className="mt-1">{destination || 'Any destination'} · {date || 'Flexible date'} · {travellers} traveller(s) · {experienceLabels[experience] || 'All experiences'}</p>{requests.trim() && <p className="mt-2 break-words">{requests}</p>}<a className="inline-flex min-h-11 items-center font-semibold text-brass underline" href={whatsapp}>Discuss your plans on WhatsApp</a></div>}
    </Popup>}
    {storyData && <Popup title={storyData[1]} close={() => setStory(null)}><Picture file={storyData[2]} className="mb-4 aspect-[2/1] w-full rounded object-cover" /><p className="leading-7">{storyData[3]}</p><a className={`${button} mt-4`} href={site + storyData[4]}>Explore more <Arrow /></a></Popup>}
  </div>
}
