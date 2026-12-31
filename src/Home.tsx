import { useEffect, useRef, useState, type ReactNode } from 'react'
import { email, site, tours, whatsapp } from './greece'

const frame = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12'
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#123451] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#214c6a]'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#c4cdd2] px-5 py-2.5 text-sm font-semibold text-[#123451] hover:bg-white'
const eyebrow = 'text-xs leading-5 font-semibold tracking-[.19em] text-[#995031]'
const heading = 'font-heading text-3xl leading-tight font-semibold text-[#123451] sm:text-4xl lg:text-5xl'
const field = 'min-h-11 w-full min-w-0 rounded-sm border border-[#d9dfe1] bg-white px-3 text-sm text-[#123451]'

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

function Picture({ file, alt = '', className = '', eager = false }: { file: string; alt?: string; className?: string; eager?: boolean }) {
  const [error, setError] = useState(false)
  return error ? <span className={`${className} grid place-items-center bg-[#e6edf0] text-[#123451]`}>Image unavailable</span> : <img src={`/europe/${file}`} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setError(true)} />
}

function Wordmark() {
  return <span className="inline-grid shrink-0 text-center"><span className="font-heading text-[25px] leading-tight font-semibold">GreeceTours.com</span><span className="mt-0.5 text-xs font-semibold tracking-[.24em]">SERETIS TRAVEL</span></span>
}

function SecTitle({ kicker, title, children, action }: { kicker: string; title: string; children?: ReactNode; action?: ReactNode }) {
  return <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-9"><div><p className={eyebrow}>{kicker}</p><h2 className={`${heading} mt-2`}>{title}</h2>{children && <p className="mt-3 max-w-2xl leading-7 text-[#435767]">{children}</p>}</div>{action}</div>
}

function Popup({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const element = ref.current; element?.showModal(); return () => element?.close() }, [])
  return <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); close() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-lg bg-[#fbfaf7] p-5 text-[#123451] shadow-2xl backdrop:bg-[#0b2539]/70 sm:p-7">
    <div className="mb-4 flex items-start justify-between gap-2"><h2 className="font-heading text-2xl font-semibold">{title}</h2><button type="button" className="grid min-h-11 min-w-11 place-items-center rounded border border-[#c4cdd2] text-lg" aria-label="Close dialog" onClick={close}>×</button></div>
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
    <label htmlFor={`${prefix}-destination`} className="grid min-w-0 gap-1.5 font-semibold">Destination
      <select className={field} id={`${prefix}-destination`} value={destination} onChange={(e) => { setDestination(e.target.value); setReview(false) }}><option value="">Where to?</option>{places.map(([name]) => <option key={name}>{name}</option>)}</select>
    </label>
    <label htmlFor={`${prefix}-date`} className="grid min-w-0 gap-1.5 font-semibold">Travel date
      <input className={`${field} block`} id={`${prefix}-date`} type="date" min={localDate()} value={date} onChange={(e) => { setDate(e.target.value); setReview(false) }} />
    </label>
    <label htmlFor={`${prefix}-travellers`} className="grid min-w-0 gap-1.5 font-semibold">Travellers
      <select className={field} id={`${prefix}-travellers`} value={travellers} onChange={(e) => { setTravellers(e.target.value); setReview(false) }}>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i === 0 ? 'traveller' : 'travellers'}</option>)}</select>
    </label>
    <label htmlFor={`${prefix}-type`} className="grid min-w-0 gap-1.5 font-semibold">Tour type
      <select className={field} id={`${prefix}-type`} value={experience} onChange={(e) => { setExperience(e.target.value); setReview(false) }}><option value="">All experiences</option>{Object.entries(experienceLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select>
    </label>
  </>
  return <div id="home" className="bg-[#fbfaf7] text-[#123451]">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    <header className="relative z-20 border-b border-[#e4e6e3] bg-[#fbfaf7]">
      <div className={`${frame} flex min-h-[76px] items-center justify-between gap-4 lg:hidden`}>
        <a href="#home" className="inline-flex min-h-11 items-center"><Wordmark /></a>
        <details className="relative"><summary className="flex min-h-11 cursor-pointer items-center rounded-sm border border-[#c4cdd2] px-3 font-semibold">Menu</summary><nav aria-label="Main navigation" className="absolute top-full right-0 mt-2 w-56 rounded-sm border border-[#c4cdd2] bg-[#fbfaf7] p-2 shadow-lg">{navLinks.map(([name, href]) => <a key={href} href={href} className="flex min-h-11 items-center px-2 hover:bg-white" onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}>{name}</a>)}<div className="p-1">{planButton('Plan Your Trip')}</div></nav></details>
      </div>
      <nav aria-label="Main navigation" className={`${frame} hidden min-h-[84px] grid-cols-[1fr_auto_1fr] items-center gap-5 lg:grid`}>
        <div className="flex items-center gap-5 xl:gap-8">{navLinks.slice(0, 3).map(([name, href]) => <a className="inline-flex min-h-11 items-center font-medium hover:underline" key={href} href={href}>{name}</a>)}</div>
        <a href="#home" className="inline-flex min-h-11 items-center"><Wordmark /></a>
        <div className="flex items-center justify-end gap-4 whitespace-nowrap xl:gap-6">{navLinks.slice(3).map(([name, href]) => <a className="inline-flex min-h-11 items-center font-medium hover:underline" key={href} href={href}>{name}</a>)}{planButton('Plan Your Trip', `${button} px-3 xl:px-5`)}</div>
      </nav>
    </header>
    <main id="main" tabIndex={-1}>
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden bg-[#123451] text-white sm:min-h-[580px]">
        <Picture file="seretis-hero.webp" alt="Sunset over Santorini’s blue-domed churches and the Aegean caldera" eager className="absolute inset-0 -z-20 size-full object-cover object-[61%_50%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0a2238]/95 via-[#0a2238]/68 to-[#0a2238]/15" />
        <div className={`${frame} py-14 pb-24`}>
          <p className="text-xs leading-5 font-semibold tracking-[.22em] text-[#fff0dc]">GREEK TRAVEL SPECIALISTS SINCE 1989</p>
          <h1 className="mt-5 font-heading text-[clamp(3rem,8vw,6.2rem)] leading-[1.02] font-semibold">Discover Greece,<br /><span className="text-[#f2ddc4]">Your Way.</span></h1>
          <p className="mt-6 max-w-[440px] text-base leading-7 sm:text-lg">Explore extraordinary islands, ancient wonders and unforgettable journeys with Greece travel experts since 1989.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#destinations" className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#f2ddc4] px-5 py-2.5 font-semibold text-[#123451] hover:bg-white">Explore Greece <Arrow /></a><a href="/tours" className="inline-flex min-h-11 items-center rounded-sm border border-white bg-[#0a2238]/60 px-5 font-semibold text-white hover:bg-[#0a2238]">Browse Tours</a></div>
        </div>
        <span className="absolute right-5 bottom-4 flex items-center gap-2 rounded-sm bg-[#0a2238] px-3 py-1.5 text-sm sm:right-12 sm:bottom-7"><span aria-hidden="true" className="text-[#f2ddc4]">◈</span> Oia, Santorini</span>
      </section>
      <div className={`${frame} relative z-10 pt-5 md:-mt-10 md:pt-0`}>
        <section aria-labelledby="finder-title" className="rounded-md border border-[#d9dfe1] bg-white p-4 shadow-[0_12px_40px_#12345115] sm:p-6">
          <h2 id="finder-title" className="mb-4 font-heading text-2xl font-semibold">Find your Greek escape</h2>
          <form className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]" onSubmit={(e) => { e.preventDefault(); findTours() }}>
            {choiceFields('finder')}<button className={button}>Find Tours <Arrow /></button>
          </form>
        </section>
        <ul className="mt-7 grid grid-cols-2 gap-3 border-b border-[#d9dfe1] pb-7 text-sm font-semibold sm:grid-cols-4">{['Since 1989', 'Local Greek Experts', 'Tailor-made Itineraries', 'Personal Service'].map((item) => <li className="flex items-center justify-center gap-2 text-center" key={item}><span aria-hidden="true" className="text-[#995031]">✧</span>{item}</li>)}</ul>
      </div>
      <section id="destinations" className={`${frame} py-12 lg:py-17`}>
        <SecTitle kicker="FIND YOUR GREECE" title="Popular Destinations" action={<a className={outline} href={site + '/popular-destinations/'}>View all destinations <Arrow /></a>}>From ancient cities to sun-drenched islands, discover the places that make Greece unforgettable.</SecTitle>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{places.map(([name, tagline, photo]) => <a href={name === 'Paros' ? site + '/discover-the-magic-of-the-cyclades-explore-greeces-most-beautiful-islands/' : `/tours?destination=${encodeURIComponent(name)}`} key={name} className="group relative isolate flex aspect-[4/4.4] items-end overflow-hidden rounded-md bg-[#123451] p-3 text-white sm:aspect-[4/3.35] sm:p-5">
          <Picture file={photo} className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 -z-10 bg-linear-to-t from-[#071d30] via-[#071d30]/40 to-transparent" />
          <div className="flex w-full items-end justify-between gap-1"><div><p className="text-xs font-semibold tracking-wide text-[#fff0dc] uppercase">{tagline}</p><h3 className="mt-1 font-heading text-xl font-semibold sm:text-3xl">{name}</h3></div><span className="hidden sm:block"><Arrow /></span></div>
        </a>)}</div>
      </section>
      <section id="packages" className="border-y border-[#e1e6e8] bg-[#eff3f3] py-12 lg:py-17"><div className={frame}>
        <SecTitle kicker="CURATED JOURNEYS" title="Featured Tours" action={<a className={outline} href="/tours">Explore all tours <Arrow /></a>}>Find your favourite way to experience Greece, from island journeys to local encounters.</SecTitle>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{featured.map(([id, name, type, description]) => <article className="flex min-w-0 flex-col overflow-hidden rounded-md border border-[#d9dfe1] bg-white" key={id}>
          <a href={tourUrl(id)} aria-label={name} className="relative block"><Picture file={tours[id].pictures[0]} className="aspect-[1.85] w-full object-cover" />{id === 1 && <span className="absolute top-3 left-3 rounded-sm bg-[#fbfaf7] px-2.5 py-1 text-xs font-semibold">7 Days / 6 Nights</span>}</a>
          <div className="flex flex-1 flex-col p-4 sm:p-5"><p className={eyebrow}>{type}</p><h3 className="mt-2 font-heading text-xl font-semibold [overflow-wrap:anywhere]">{name}</h3><p className="mt-2 mb-4 flex-1 leading-6 text-[#435767]">{description}</p>
            <div className="flex flex-wrap items-center justify-between gap-x-2 border-t border-[#d9dfe1] pt-3"><p>{id === 1 ? <>From <strong className="text-lg">€1,200</strong></> : <strong>Price on inquiry</strong>}</p><a className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline" href={tourUrl(id)} aria-label={`View tour: ${name}`}>View tour <Arrow /></a></div>
          </div>
        </article>)}</div>
      </div></section>
      <section id="about" className={`${frame} grid items-center gap-9 py-12 md:grid-cols-2 lg:gap-16 lg:py-20`}>
        <div className="relative"><Picture file="seretis-delphi.webp" alt="Ancient stone columns in the mountain landscape of Delphi" className="aspect-[5/4] w-full rounded-md object-cover" /><div className="absolute right-3 bottom-3 rounded-sm bg-[#f2ddc4] px-4 py-3 text-center sm:right-5 sm:bottom-5"><strong className="block font-heading text-3xl">1989</strong><span className="text-sm">The year it began</span></div></div>
        <div><p className={eyebrow}>TRAVEL WITH PEOPLE WHO KNOW GREECE</p><h2 className={`${heading} mt-2`}>Why choose Seretis Travel?</h2>
          <ol id="services" className="mt-5 divide-y divide-[#d9dfe1]">{reasons.map(([title, text], i) => <li key={title} className="flex gap-4 py-3"><span className={`${eyebrow} pt-1`}>0{i + 1}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 leading-6 text-[#435767]">{text}</p></div></li>)}</ol>
          <a href={site + '/about-us/'} className={`${outline} mt-4`}>More about us <Arrow /></a>
        </div>
      </section>
      <section id="plan" className="border-y border-[#e0d9cf] bg-[#f4eee5] py-12 lg:py-16"><div className={frame}>
        <SecTitle kicker="FROM IDEA TO ITINERARY" title="Plan Greece in four steps" action={planButton('Start planning')}>This preview lets you explore the planning experience without placing a booking.</SecTitle>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([title, body], i) => <li key={title} className="rounded-md border border-[#ded7cb] bg-[#fbfaf7] p-5"><p className={eyebrow}>STEP 0{i + 1}</p><h3 className="mt-2 font-heading text-xl font-semibold">{title}</h3><p className="mt-2 leading-6 text-[#435767]">{body}</p></li>)}</ol>
      </div></section>
      <section id="journal" className={`${frame} py-12 lg:py-17`}>
        <SecTitle kicker="THE TRAVEL JOURNAL" title="A little Greek inspiration" action={<a href={site + '/blog/'} className={outline}>Read the journal <Arrow /></a>} />
        <div className="grid gap-5 md:grid-cols-3">{stories.map(([category, title, photo], i) => <article key={title} className="overflow-hidden rounded-md border border-[#d9dfe1] bg-white"><Picture file={photo} className="aspect-[2/1] w-full object-cover" /><div className="p-5"><p className={eyebrow}>{category}</p><h3 className="mt-2 font-heading text-xl font-semibold">{title}</h3><button className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold hover:underline" onClick={() => setStory(i)} aria-label={`Read story: ${title}`}>Read story <Arrow /></button></div></article>)}</div>
      </section>
      <section className="relative isolate overflow-hidden bg-[#123451] py-16 text-white sm:py-24">
        <Picture file="seretis-coast.webp" alt="Clear blue water and white volcanic rock in Milos" className="absolute inset-0 -z-20 size-full object-cover" /><div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0a2238]/95 via-[#0a2238]/76 to-[#0a2238]/25" />
        <div className={frame}><p className="text-xs font-semibold tracking-[.2em] text-[#fff0dc]">YOUR NEXT CHAPTER</p><h2 className="mt-3 font-heading text-4xl font-semibold sm:text-6xl">Let’s plan your Greece.</h2><p className="mt-3 mb-6 max-w-sm text-base leading-7">A favourite island, a special occasion, or simply a place you’ve always wanted to see.</p>{planButton('Plan Your Trip', 'inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#f2ddc4] px-5 font-semibold text-[#123451] hover:bg-white')}</div>
      </section>
    </main>
    <footer className="bg-[#102c43] text-white"><div className={`${frame} py-10`}>
      <div className="grid grid-cols-2 gap-6 pb-7 sm:grid-cols-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="col-span-2 sm:col-span-1"><a className="inline-flex min-h-11 items-center" href="#home"><Wordmark /></a><p className="mt-3 max-w-xs leading-6 text-[#e3edf3]">Expertly crafted journeys and personalised travel in Greece. Seretis Travel, since 1989.</p></div>
        {[
          ['Greece', [['Explore', '#main'], ['Destinations', '#destinations'], ['Tours', '/tours'], ['Travel journal', '#journal']]],
          ['Seretis Travel', [['About Us', '#about'], ['Services', '#services'], ['Contact', `mailto:${email}`]]],
          ['Your Greece', [['Signature tour', tourUrl(1)], ['WhatsApp', whatsapp]]],
        ].map(([title, links]) => <div key={String(title)}><h2 className="font-semibold text-[#f2ddc4]">{title}</h2>{title === 'Your Greece' && <button className="flex min-h-11 items-center hover:underline" onClick={() => { setPlan(true); setReview(false) }}>Plan Your Trip</button>}{(links as string[][]).map(([label, href]) => <a className="flex min-h-11 items-center hover:underline" key={label} href={href}>{label}</a>)}</div>)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-5 border-t border-white/25 pt-4"><p>© {new Date().getFullYear()} GreeceTours.com · Seretis Travel</p><button className="min-h-11 hover:underline" onClick={openCookies}>Cookie preferences</button><a className="inline-flex min-h-11 items-center gap-2 hover:underline" href="#home">Back to top <Arrow up /></a></div>
    </div></footer>
    {plan && <Popup title="Plan Your Trip" close={() => setPlan(false)}>
      <p className="mb-4 leading-6">Build a trip outline. Nothing is sent or booked in this preview.</p>
      <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setReview(true) }}>
        {choiceFields('plan')}<label className="grid gap-1.5 font-semibold sm:col-span-2">Special requests<textarea className={`${field} min-h-24 py-2`} value={requests} onChange={(e) => { setRequests(e.target.value); setReview(false) }} /></label><button className={`${button} sm:col-span-2`}>Review trip preferences <Arrow /></button>
      </form>
      {review && <div className="mt-4 rounded border border-[#d9dfe1] bg-white p-4" role="status"><p className="font-semibold">Your trip outline</p><p className="mt-1">{destination || 'Any destination'} · {date || 'Flexible date'} · {travellers} traveller(s) · {experienceLabels[experience] || 'All experiences'}</p>{requests.trim() && <p className="mt-2 break-words">{requests}</p>}<a className="inline-flex min-h-11 items-center font-semibold underline" href={whatsapp}>Discuss your plans on WhatsApp</a></div>}
    </Popup>}
    {storyData && <Popup title={storyData[1]} close={() => setStory(null)}><Picture file={storyData[2]} className="mb-4 aspect-[2/1] w-full rounded object-cover" /><p className="leading-7">{storyData[3]}</p><a className={`${button} mt-4`} href={site + storyData[4]}>Explore more <Arrow /></a></Popup>}
  </div>
}
