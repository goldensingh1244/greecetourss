import { useEffect, useRef, useState, type ReactNode } from 'react'
import TravelIcon, { type TravelIconName } from './TravelIcon'
import TourHighlights from './TourHighlights'
import { address, email, maps, mobile, money, office, site, tours, whatsapp } from './greece'

const frame = 'mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8'
const asset = `${import.meta.env.BASE_URL}europe/`
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-[#103e80]'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand/45 bg-white px-4 text-sm font-medium text-brand transition-colors hover:bg-mist hover:border-brand'
const eyebrow = 'text-sm leading-5 font-semibold tracking-wide text-brand'
const heading = 'font-heading text-[clamp(1.75rem,3.5vw,2.65rem)] leading-tight font-semibold text-[#172138]'
const field = 'min-h-11 w-full min-w-0 rounded-lg border border-line bg-white px-3 text-base text-ink transition-colors hover:border-brand/50 sm:text-sm'
const yellow = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#fee900] px-6 text-sm font-semibold text-[#142037] shadow-[0_5px_18px_#0c224433] transition-[background,box-shadow,transform] hover:bg-[#fff279] hover:shadow-[0_8px_26px_#0c224455] motion-safe:hover:-translate-y-0.5'
const lift = 'transition-[box-shadow,transform,border-color] duration-300 hover:shadow-[0_12px_30px_-18px_#103b7970] motion-safe:hover:-translate-y-1'
const photoZoom = 'motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.05] motion-safe:group-focus-visible:scale-[1.05]'
const navLink = 'relative inline-flex min-h-11 items-center whitespace-nowrap font-medium text-[#27374b] transition-colors hover:text-brand after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-brand after:transition-transform hover:after:scale-x-100'
const movingArrow = 'shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5'

const places = [
  ['Santorini', 'The Caldera Island', 'santorini'],
  ['Athens', 'The Historic Capital', 'athens'],
  ['Mykonos', 'The Island of Winds', 'mykonos'],
  ['Crete', 'Greece’s Largest Island', 'crete'],
  ['Meteora', 'Monasteries in the Sky', 'meteora'],
  ['Milos', 'The Volcanic Island', 'milos'],
  ['Delphi', 'At the Foot of Parnassus', 'delphi'],
  ['Paros', 'The Heart of the Cyclades', 'paros'],
] as const

type FeaturedEntry = readonly [id: number, name: string, category: string, description: string, photo: string, alt: string, source?: 'catalog']
const featured: readonly FeaturedEntry[] = [
  [1, 'Athens–Mykonos–Santorini', 'Multi-day journeys', 'Three Greek icons in one journey: the historic capital, Cycladic Mykonos and the caldera of Santorini.', 'journey-cyclades', 'Whitewashed Santorini buildings above the Aegean'],
  [5, 'Athens–Mykonos–Santorini–Crete', 'Multi-day journeys', 'Pair the Greek capital with three distinct island landscapes.', 'journey-crete', 'Turquoise water and sun loungers on the Mykonos coastline'],
  [3, 'Athens–Delphi–Meteora–Mykonos–Santorini', 'Multi-day journeys', 'Combine mainland heritage with the whitewashed villages of the Cyclades.', 'journey-mainland', 'The Monastery of Saint Stephen overlooking the Meteora valley'],
  [6, 'Mykonos Day Trip', 'Day trips', 'Make a day of discovering the island of Mykonos.', 'journey-mykonos', 'Colourful waterfront houses in Little Venice, Mykonos'],
  [7, 'Milos Cooking Class', 'Local experiences', 'Explore Greek food through a cooking experience on Milos.', 'journey-milos', 'A table set with Greek dishes'],
  [8, 'Athens to Santorini', 'Multi-day journeys', 'Bring together the Greek capital and Santorini in one trip.', 'journey-santorini', 'A panoramic view of the Santorini caldera'],
  [0, 'Athens–Delphi–Meteora–Santorini', 'Multi-day journeys', 'Journey from ancient Athens through Delphi and Meteora to the edge of the Santorini caldera.', 'greece-feature-0.webp', 'Greece tour scenery', 'catalog'],
  [2, 'Athens–Santorini–Crete', 'Island hopping', 'Pair historic Athens with a Santorini sunset and time to explore Crete.', 'greece-feature-2.webp', 'Coastal scenery in Crete', 'catalog'],
  [4, 'Athens Acropolis & Museum Tour', 'Day trips', 'Explore the Acropolis and its museum on an expert-guided half-day tour.', 'greece-feature-4.webp', 'The Acropolis in Athens', 'catalog'],
]
const initialFeaturedCount = 6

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
  return <TravelIcon name={up ? 'arrow-up' : 'arrow-right'} size={17} />
}

function FieldLabel({ icon, children }: { icon: TravelIconName; children: ReactNode }) {
  return <span className="flex items-center gap-2"><TravelIcon name={icon} size={16} className="text-brand" />{children}</span>
}

function Picture({ file, alt = '', className = '', eager = false, mobileFile, editorial }: { file: string; alt?: string; className?: string; eager?: boolean; mobileFile?: string; editorial?: 'destination' | 'tour' }) {
  const [error, setError] = useState(false)
  const [retryWithoutSource, setRetryWithoutSource] = useState(false)
  if (error) return <span className={`${className} grid place-items-center bg-linear-to-br from-[#20486d] to-[#142c48] text-white`}><span className="flex flex-col items-center gap-1 text-center"><TravelIcon name="mountain" size={23} />Image unavailable</span></span>
  const widths = editorial === 'destination' ? [384, 768] : [480, 896]
  const sizes = editorial === 'destination'
    ? '(min-width: 1360px) 310px, (min-width: 1024px) calc((100vw - 124px) / 4), (min-width: 640px) calc((100vw - 64px) / 2), calc((100vw - 44px) / 2)'
    : '(min-width: 1360px) 416px, (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 640px) calc((100vw - 64px) / 2), calc(100vw - 32px)'
  const src = editorial ? `${asset}editorial/${file}-${widths[0]}.webp` : `${asset}${file}`
  const image = <img key={retryWithoutSource ? 'fallback' : 'primary'} src={src} srcSet={editorial && !retryWithoutSource ? widths.map((width) => `${asset}editorial/${file}-${width}.webp ${width}w`).join(', ') : undefined} sizes={editorial ? sizes : undefined} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding={eager ? 'auto' : 'async'} onError={(event) => {
    if (!retryWithoutSource && (mobileFile || editorial) && event.currentTarget.currentSrc !== event.currentTarget.src) setRetryWithoutSource(true)
    else setError(true)
  }} />
  return mobileFile && !retryWithoutSource ? <picture><source media="(max-width: 639px)" srcSet={`${asset}${mobileFile}`} />{image}</picture> : image
}

function CollectionHeading({ id, eyebrow: label, title, description, href, action }: { id: string; eyebrow: string; title: string; description: string; href: string; action: string }) {
  return <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-8">
    <div>
      <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[.09em] text-brand"><span aria-hidden="true" className="h-0.5 w-5 shrink-0 rounded-full bg-[#e1bd00]" />{label}</p>
      <h2 id={id} className="mt-2 font-heading text-[clamp(2rem,4.15vw,3.5rem)] leading-[1.12] font-semibold tracking-tight text-[#142440]">{title}</h2>
      <p className="mt-3 max-w-[590px] leading-7 text-[#46556d] sm:text-base">{description}</p>
    </div>
    <a className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-[#bed2ec] bg-white py-1 pr-1 pl-4 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-mist" href={href}>
      {action}<span aria-hidden="true" className={`grid size-8 place-items-center rounded-full bg-[#eaf2fd] text-brand ${movingArrow}`}><Arrow /></span>
    </a>
  </div>
}

function DestinationCard({ place: [name, tagline, photo] }: { place: typeof places[number] }) {
  const href = name === 'Paros' ? site + '/discover-the-magic-of-the-cyclades-explore-greeces-most-beautiful-islands/' : `/tours?destination=${encodeURIComponent(name)}`
  return <article data-reveal className="min-w-0">
    <a href={href} className={`${lift} group relative isolate flex aspect-[.84] min-h-[168px] flex-col justify-end overflow-hidden rounded-[18px] border border-[#b4c9e3] bg-[#153858] p-2.5 shadow-[0_6px_18px_-14px_#15385890] hover:border-brand/70 sm:aspect-[1.23] sm:rounded-[22px] sm:p-4 lg:aspect-[1.15] xl:p-5`}>
      <Picture file={photo} editorial="destination" className={`absolute inset-0 -z-20 size-full object-cover ${photoZoom}`} />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#06172d] via-[#081e36]/64 via-31% to-transparent to-78%" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#05152e]/55 to-transparent to-66% opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <div className="flex min-w-0 items-end justify-between gap-1.5 text-white sm:gap-3">
        <div className="min-w-0">
          <p className="max-w-[18ch] text-xs leading-[1.3] font-semibold text-[#f0f5ff] sm:tracking-wide">{tagline}</p>
          <h3 className="mt-1 font-heading text-[19px] leading-tight font-semibold min-[375px]:text-[21px] sm:text-[28px] xl:text-[32px]">{name}</h3>
        </div>
        <span aria-hidden="true" className={`grid size-7 place-items-center rounded-full bg-white text-brand shadow-sm sm:size-10 ${movingArrow}`}><Arrow /></span>
      </div>
    </a>
  </article>
}

function FeaturedTourCard({ entry: [id, name, category, description, photo, alt, source] }: { entry: FeaturedEntry }) {
  const tour = tours[id]
  const href = tourUrl(id)
  const [image, setImage] = useState(0)
  const photos = [photo, ...tour.pictures.filter((picture) => picture !== photo)]
  const move = (step: number) => setImage((index) => (index + step + photos.length) % photos.length)
  return <div data-reveal data-tour-slide className="min-w-0 max-sm:w-[calc(100%-26px)] max-sm:shrink-0 max-sm:snap-start">
    <article className={`${lift} flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#d6e2f0] bg-white shadow-[0_6px_22px_-17px_#163d7780] hover:border-[#adc7ea]`}>
      <div className="relative">
      <a href={href} className="group relative isolate block aspect-[1.6] overflow-hidden bg-[#153858] focus-visible:-outline-offset-4" aria-label={`${name} tour details`}>
        <Picture key={photos[image]} file={photos[image]} editorial={image === 0 && !source ? 'tour' : undefined} alt={image === 0 ? alt : `Destination scenery for ${name}`} className={`size-full object-cover ${photoZoom}`} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#0a244a]/24 to-transparent to-60%" />
        <span className={`absolute top-3 left-3 inline-flex max-w-[calc(100%-24px)] items-center gap-2 rounded-full px-3 py-2 text-xs leading-4 font-semibold shadow-sm sm:top-4 sm:left-4 ${id === 1 ? 'bg-[#fee900] text-[#172138]' : 'bg-white text-[#173558]'}`}>
          <TravelIcon name="clock" size={15} />{tour.duration}
        </span>
      </a>
      {photos.length > 1 && <>
        <button type="button" onClick={() => move(-1)} aria-label={`Previous photo for ${name}`} className="absolute top-1/2 left-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-md hover:bg-mist"><TravelIcon name="chevron-left" size={19} /></button>
        <button type="button" onClick={() => move(1)} aria-label={`Next photo for ${name}`} className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-md hover:bg-mist"><TravelIcon name="chevron-right" size={19} /></button>
        <span aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-[#112e55] px-2.5 py-1 text-xs font-semibold text-white">{image + 1} / {photos.length}</span>
        <span className="sr-only" role="status">{name}: photo {image + 1} of {photos.length}</span>
      </>}
      </div>
      <div className="flex flex-1 flex-col px-4 pt-4 pb-4 sm:px-5 sm:pt-5">
        <p className="w-fit rounded-full bg-[#eaf2fd] px-3 py-1.5 text-xs leading-4 font-semibold tracking-wide text-brand">{category}</p>
        <h3 className="mt-3 font-heading text-[23px] leading-[1.2] font-semibold text-[#142440] [overflow-wrap:anywhere] xl:text-[26px]">{name}</h3>
        <p className="mt-2 mb-5 flex-1 leading-6 text-[#46556d]">{description}</p>
        <TourHighlights tour={tour} />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-dashed border-[#d6e2f0] pt-3">
          {id === 1 ? <p className="leading-tight text-[#46556d]"><span className="block text-sm">From</span><strong className="text-[25px] font-semibold tracking-tight text-[#142440]">{money(tour.price)}</strong></p> : <p className="text-sm font-semibold text-[#1e3657]">Price on inquiry</p>}
          <a className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-[#103e80]" href={href} aria-label={`View tour: ${name}`}>View Tour <span className={movingArrow}><Arrow /></span></a>
        </div>
      </div>
    </article>
  </div>
}

function Wordmark() {
  return <span className="inline-grid shrink-0 text-center"><span className="text-[18px] leading-tight font-bold tracking-tight text-brand sm:text-[22px]">GreeceTours.com</span><span className="text-xs leading-tight font-semibold tracking-[.2em] text-[#263b59]">SERETIS TRAVEL</span></span>
}

function GreeceSkyline() {
  return <svg aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden h-[95%] w-[45%] text-[#24446f] md:block" viewBox="0 0 560 240" preserveAspectRatio="xMaxYMax meet" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M8 228c48-19 108-19 164 0s132 16 178-3 126-19 210 1M0 237c50-13 96-11 144 3m224-2c62-12 128-13 192 0" />
    <path d="M24 216v-61h110v74M19 155l60-30 60 30H19Zm14 5h91M66 216v-33a13 13 0 0 1 26 0v37M42 173v14m73-14v14M109 132V97h66v135m-62-135 28-22 39 22m-38-8v-9m1 32v18m17-18v18" />
    <path d="M202 232V105h120v129m-128-129h136L262 61l-68 44Zm15 7h107M223 105V90m77 15V90M260 83h5m-31 149v-61a28 28 0 0 1 56 0v61m-75-106v43m94-43v43M323 232h58V132h-59m24 20v36m15-36v36" />
    <path d="M224 67a38 38 0 0 1 38-38 38 38 0 0 1 38 38M262 29V10m-8 8h16" />
    <path d="M390 219v-74h157v80m-162-80h168l-84-36-84 36Zm14 8h140m-133 9v49m23-49v49m23-49v49m23-49v49m23-49v49m23-49v49m14 1H395m-7 7h159m-167 8h174" />
  </svg>
}

function HomeFooter({ openCookies, openPlan }: { openCookies: () => void; openPlan: () => void }) {
  const [subscribed, setSubscribed] = useState(false)
  const links = [
    { title: 'Explore Greece', links: [['Destinations', '#destinations'], ['Tours', '/tours'], ['Travel journal', '#journal'], ['Signature tour', tourUrl(1)]] },
    { title: 'Seretis Travel', links: [['About Us', '#about'], ['Services', '#services'], ['Terms & Conditions', site + '/terms-conditions/']] },
  ]
  return <footer className="bg-mist text-ink">
    <div className="bg-linear-to-b from-white from-50% to-mist to-50%">
      <div className={frame}>
        <section aria-labelledby="newsletter-home-title" className="relative isolate overflow-hidden rounded-2xl bg-[#0b2348] p-5 text-white shadow-lg sm:p-8 lg:px-10 lg:py-9">
          <GreeceSkyline />
          <h2 id="newsletter-home-title" className="text-2xl font-semibold sm:text-3xl">Stay in the Loop!</h2>
          <p className="mt-2 max-w-[540px] leading-6 text-[#e0eafa]">Get Greece travel ideas, destination guides, and special offers from our local team.</p>
          <form className="mt-5 grid max-w-[530px] gap-2 rounded-xl bg-[#184995] p-1.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:rounded-full" onSubmit={(e) => { e.preventDefault(); setSubscribed(true) }}>
            <div className="relative min-w-0">
              <TravelIcon name="mail" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#e0eafa]" />
              <input name="email" type="email" required autoComplete="email" aria-label="Email address for newsletter" placeholder="Enter your email" className="min-h-11 w-full min-w-0 rounded-lg bg-transparent pr-4 pl-11 text-white placeholder:text-[#e0eafa] sm:rounded-full" onChange={() => setSubscribed(false)} />
            </div>
            <button className="min-h-11 rounded-lg bg-[#fee900] px-6 font-semibold text-ink hover:bg-white sm:rounded-full">Subscribe</button>
          </form>
          <p className="mt-3 text-[#e0eafa]" role="status">{subscribed ? 'Preview only — no subscription was created.' : 'Preview only. Your email isn’t sent or stored.'}</p>
        </section>
      </div>
    </div>
    <div className={`${frame} pt-8 pb-4 md:pt-10`}>
      <div className="grid grid-cols-2 gap-x-4 gap-y-7 pb-7 sm:gap-x-8 lg:grid-cols-[minmax(0,1.35fr)_1fr_1fr_minmax(0,1.45fr)]">
        <div className="col-span-full lg:col-span-1">
          <a className="inline-flex min-h-11 items-center" href="#home"><Wordmark /></a>
          <p className="mt-3 max-w-xs leading-6 text-[#464c5e]">Personalised journeys from local Greek travel specialists, based in Athens since 1989.</p>
          <button className={`${outline} mt-3`} onClick={openPlan}>Plan Your Trip <Arrow /></button>
        </div>
        {links.map(({ title, links }) => <nav key={title} aria-label={title}>
          <h2 className="mb-1 font-semibold">{title}</h2>
          {links.map(([label, href]) => <a className="flex min-h-11 items-center text-[#464c5e] hover:text-brand hover:underline" key={label} href={href}>{label}</a>)}
        </nav>)}
        <div className="col-span-full min-w-0 rounded-xl border border-[#d6e4f3] bg-white p-4 lg:col-span-1">
          <h2 className="font-semibold">Contact our Athens team</h2>
          <address className="not-italic">
            <div className="mt-1 flex flex-wrap gap-x-3"><a className="inline-flex min-h-11 items-center gap-2 font-medium text-brand hover:underline" href="tel:+302103251295"><TravelIcon name="phone" size={16} />{office}</a><a className="inline-flex min-h-11 min-w-0 items-center gap-2 font-medium text-brand hover:underline" href={`mailto:${email}`}><TravelIcon name="mail" size={16} /><span className="[overflow-wrap:anywhere]">{email}</span></a></div>
            <a className="flex min-h-11 gap-2 py-2 leading-6 text-[#464c5e] hover:text-brand hover:underline" href={maps}><TravelIcon name="pin" size={16} className="mt-1 text-brand" /><span>{address}</span></a>
          </address>
          <a className="mt-1 inline-flex min-h-11 items-center gap-2 font-medium text-brand hover:underline" href={whatsapp}><TravelIcon name="message" size={16} /><span>WhatsApp {mobile}</span></a>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-5 border-t border-line pt-3 text-[#464c5e]">
        <p>© {new Date().getFullYear()} GreeceTours.com · Seretis Travel</p>
        <div className="flex flex-wrap items-center gap-x-5"><button className="min-h-11 text-brand hover:underline" onClick={openCookies}>Cookie preferences</button><a className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline" href="#home">Back to top <Arrow up /></a></div>
      </div>
    </div>
  </footer>
}

function SecTitle({ kicker, title, children, action }: { kicker: string; title: string; children?: ReactNode; action?: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 md:mb-7"><div><p className={eyebrow}>{kicker}</p><h2 className={`${heading} mt-1.5`}>{title}</h2>{children && <p className="mt-2 max-w-2xl leading-6 text-[#464c5e]">{children}</p>}</div>{action}</div>
}

function Popup({ title, children, close, sheet = false }: { title: string; children: ReactNode; close: () => void; sheet?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const element = ref.current; element?.showModal(); return () => element?.close() }, [])
  return <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); close() }} className={`fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-24px)] max-w-xl overflow-auto overscroll-contain rounded-2xl border border-line bg-white p-4 text-ink shadow-xl backdrop:bg-black/50 sm:p-6 ${sheet ? 'max-md:top-auto max-md:m-0 max-md:w-full max-md:max-w-none max-md:rounded-b-none max-md:pb-[calc(16px+env(safe-area-inset-bottom))]' : ''}`}>
    <div className="mb-4 flex items-center justify-between gap-2 border-b border-line bg-white pb-2 max-sm:sticky max-sm:-top-4 max-sm:z-10 max-sm:pt-1"><h2 className="text-lg font-semibold">{title}</h2><button type="button" className="grid min-h-11 min-w-11 place-items-center rounded-full text-brand hover:bg-mist" aria-label="Close dialog" onClick={close}><TravelIcon name="x" size={20} /></button></div>
    {children}
  </dialog>
}

const localDate = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}
const navLinks = [
  ['Home', '#home', 'home'], ['Destinations', '#destinations', 'pin'], ['Tours', '#packages', 'compass'],
  ['Services', '#services', 'suitcase'], ['About Us', '#about', 'info'], ['Blog', '#journal', 'journal'],
] as const satisfies readonly (readonly [string, string, TravelIconName])[]
const trustItems = [
  ['Since 1989', 'calendar'], ['Local Greek Experts', 'shield'],
  ['Tailor-made Itineraries', 'route'], ['Personal Service', 'message'],
] as const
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
  const [showMoreTours, setShowMoreTours] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const mainRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDetailsElement>(null)
  const extraToursRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const showTourCount = showMoreTours ? featured.length : initialFeaturedCount
  const readSlides = () => Array.from(railRef.current?.querySelectorAll<HTMLElement>('[data-tour-slide]') ?? [])
  const slideTo = (index: number) => {
    const slides = readSlides()
    const target = slides[index]
    if (target) railRef.current?.scrollTo({ left: target.offsetLeft - slides[0].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  const updateSlide = () => {
    const slides = readSlides()
    const stride = slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : 0
    if (stride > 0 && railRef.current) setActiveSlide(Math.min(slides.length - 1, Math.max(0, Math.round(railRef.current.scrollLeft / stride))))
  }
  useEffect(() => {
    if (showMoreTours) extraToursRef.current?.querySelector('a')?.focus()
  }, [showMoreTours])
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return
      target.classList.add('motion-safe:animate-travel-enter')
      observer.unobserve(target)
    }), { threshold: 0.12 })
    mainRef.current?.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  const openPlan = () => { setPlan(true); setReview(false) }
  const closeMenu = (returnFocus = false) => {
    const menu = menuRef.current
    if (menu?.open) {
      menu.open = false
      if (returnFocus) menu.querySelector('summary')?.focus()
    }
  }
  const planButton = (label: string, className = button) => <button className={className} onClick={openPlan}>{label}<Arrow /></button>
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
    <label htmlFor={`${prefix}-destination`} className="grid min-w-0 gap-1.5 font-semibold"><FieldLabel icon="pin">Destination</FieldLabel>
      <select className={field} id={`${prefix}-destination`} value={destination} onChange={(e) => { setDestination(e.target.value); setReview(false) }}><option value="">Where to?</option>{places.map(([name]) => <option key={name}>{name}</option>)}</select>
    </label>
    <label htmlFor={`${prefix}-date`} className="grid min-w-0 gap-1.5 font-semibold"><FieldLabel icon="calendar">Travel date</FieldLabel>
      <input className={`${field} block max-sm:px-2 [&::-webkit-date-and-time-value]:text-left`} id={`${prefix}-date`} type="date" min={localDate()} value={date} onChange={(e) => { setDate(e.target.value); setReview(false) }} />
    </label>
    <label htmlFor={`${prefix}-travellers`} className="grid min-w-0 gap-1.5 font-semibold"><FieldLabel icon="users">Travellers</FieldLabel>
      <select className={field} id={`${prefix}-travellers`} value={travellers} onChange={(e) => { setTravellers(e.target.value); setReview(false) }}>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1} {i === 0 ? 'traveller' : 'travellers'}</option>)}</select>
    </label>
    <label htmlFor={`${prefix}-type`} className="grid min-w-0 gap-1.5 font-semibold"><FieldLabel icon="compass">Tour type</FieldLabel>
      <select className={field} id={`${prefix}-type`} value={experience} onChange={(e) => { setExperience(e.target.value); setReview(false) }}><option value="">All experiences</option>{Object.entries(experienceLabels).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select>
    </label>
  </>
  return <div id="home" data-travel-home className="bg-white text-ink [overflow:clip]">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-30 -mb-[72px] h-[72px] px-3 pt-2 sm:px-4">
      <div className="mx-auto max-w-[1504px] rounded-2xl border border-white/90 bg-white/95 px-3 shadow-[0_5px_24px_#15385819] supports-backdrop-filter:backdrop-blur-sm sm:px-5">
      <div className="flex min-h-14 items-center justify-between gap-2.5 min-[1100px]:hidden">
        <a href="#home" className="inline-flex min-h-11 items-center" aria-label="GreeceTours.com home"><Wordmark /></a>
        <details ref={menuRef} className="group relative" onKeyDown={(e) => { if (e.key === 'Escape') closeMenu(true) }}>
          <summary className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#cbdcf1] bg-mist px-3 font-semibold text-brand transition-colors hover:border-brand hover:bg-[#eaf2fd]"><TravelIcon name="menu" size={17} className="group-open:hidden" /><TravelIcon name="x" size={17} className="hidden group-open:block" />Menu</summary>
          <nav aria-label="Main navigation" className="absolute top-full right-0 mt-3 max-h-[calc(100dvh-84px)] w-56 overflow-y-auto rounded-xl border border-line bg-white p-2 shadow-xl">{navLinks.map(([name, href, icon]) => <a key={href} href={href} className="flex min-h-11 items-center gap-3 rounded px-3 hover:bg-mist hover:text-brand" onClick={() => closeMenu(true)}><TravelIcon name={icon} size={17} className="text-brand" />{name}</a>)}<button className={`${button} mt-1 w-full`} onClick={() => { closeMenu(true); openPlan() }}>Plan Your Trip <Arrow /></button></nav>
        </details>
      </div>
      <nav aria-label="Main navigation" className="hidden min-h-14 grid-cols-[1fr_auto_1fr] items-center gap-5 min-[1100px]:grid">
        <div className="flex items-center gap-5 xl:gap-8">{navLinks.slice(0, 3).map(([name, href]) => <a className={navLink} key={href} href={href}>{name}</a>)}</div>
        <a href="#home" className="inline-flex min-h-11 items-center"><Wordmark /></a>
        <div className="flex items-center justify-end gap-4 whitespace-nowrap xl:gap-6">{navLinks.slice(3).map(([name, href]) => <a className={navLink} key={href} href={href}>{name}</a>)}{planButton('Plan Your Trip')}</div>
      </nav>
      </div>
    </header>
    <main id="main" ref={mainRef} tabIndex={-1} className="scroll-mt-20 [&_section[id]]:scroll-mt-20">
      <section className="relative isolate flex min-h-[380px] items-center overflow-hidden bg-[#1b3756] text-white sm:min-h-[490px] lg:min-h-[530px]">
        <Picture file="seretis-santorini-wide.webp" mobileFile="seretis-santorini-mobile.webp" alt="Sunset over Santorini’s blue-domed churches and the Aegean caldera" eager className="absolute inset-0 -z-20 size-full object-cover object-[center_52%] motion-safe:animate-travel-drift" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#071a33e8_0%,#0b264bc7_56%,#11335645_100%),linear-gradient(0deg,#0c2b53c2_0%,#0c2b531a_58%)] sm:bg-[linear-gradient(90deg,#071a33b0_0%,#091d3aab_34%,#0d2c5340_57%,transparent_77%),linear-gradient(0deg,#0b2d55a6_0%,transparent_34%)]" />
        <div className={`${frame} pt-20 pb-11 sm:pt-28 sm:pb-25 lg:py-28`}>
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[.09em] text-white motion-safe:animate-travel-enter sm:text-sm sm:tracking-wide"><span aria-hidden="true" className="h-px w-5 bg-[#fee900]" />GREEK TRAVEL SPECIALISTS SINCE 1989</p>
          <h1 className="mt-2.5 max-w-[790px] text-balance font-heading text-[clamp(2rem,8vw,2.65rem)] leading-[1.04] font-semibold tracking-tight motion-safe:animate-travel-enter [animation-delay:90ms] [text-shadow:0_2px_16px_#102a4980] sm:mt-3 sm:text-[clamp(2.45rem,5.1vw,4.5rem)]">Discover Greece, Your Way.</h1>
          <p className="mt-3 max-w-[460px] text-[15px] leading-6 text-white motion-safe:animate-travel-enter [animation-delay:170ms] sm:mt-4 sm:text-base sm:leading-7">Explore extraordinary islands, ancient wonders and unforgettable journeys with Greece travel experts since 1989.</p>
          <div className="mt-4 flex flex-wrap gap-2 motion-safe:animate-travel-enter [animation-delay:250ms] sm:mt-6 sm:gap-3"><a href="#destinations" className={`${yellow} min-h-11 max-sm:px-4`}>Explore Greece <Arrow /></a><a href="/tours" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/80 bg-[#112e55]/60 px-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand sm:min-h-12 sm:px-5">Browse Tours</a></div>
          <span className="mt-3 flex w-fit items-center gap-2 rounded-full border border-white/45 bg-[#103361]/85 px-3 py-1.5 text-sm font-medium text-white shadow-sm motion-safe:animate-travel-enter [animation-delay:340ms] sm:absolute sm:right-8 sm:bottom-[62px] sm:mt-0"><TravelIcon name="pin" size={16} className="text-[#fee900]" />Oia, Santorini</span>
        </div>
      </section>
      <div className="relative z-10 -mt-8 bg-linear-to-b from-transparent from-8% to-mist to-64% sm:-mt-11">
      <div className={frame}>
        <section aria-labelledby="finder-title" className="rounded-2xl border border-white bg-white p-3.5 shadow-[0_12px_35px_-9px_#13366738] sm:px-6 sm:py-5">
          <h2 id="finder-title" className="mb-2.5 text-lg font-semibold text-[#172138] sm:mb-3 sm:text-[22px]">Find your Greek escape</h2>
          <form className="grid items-end gap-2.5 min-[375px]:grid-cols-2 sm:gap-3 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:gap-4" onSubmit={(e) => { e.preventDefault(); findTours() }}>
            {choiceFields('finder')}<button className={`${button} min-[375px]:col-span-2 lg:col-span-1 lg:min-w-[145px]`}><TravelIcon name="search" size={17} />Find Tours</button>
          </form>
        </section>
        <ul className="mt-3 grid grid-cols-2 gap-3 border-b border-[#d9e5f4] py-4 text-sm font-medium sm:grid-cols-4 sm:divide-x sm:divide-[#d9e5f4]">{trustItems.map(([label, icon]) => <li className="flex min-w-0 items-center justify-center gap-2 text-center" key={label}><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e5effc] text-brand sm:size-8"><TravelIcon name={icon} size={16} /></span><span>{label}</span></li>)}</ul>
      </div>
      </div>
      <section id="destinations" aria-labelledby="destinations-title" className="bg-linear-to-b from-mist via-white to-white"><div className={`${frame} pt-8 pb-10 md:pt-12 md:pb-14`}>
        <CollectionHeading id="destinations-title" eyebrow="FIND YOUR GREECE" title="Popular Destinations" description="From ancient cities to sun-drenched islands, discover the places that make Greece unforgettable." href={site + '/popular-destinations/'} action="View All Destinations" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 xl:gap-5">{places.map((place) => <DestinationCard place={place} key={place[0]} />)}</div>
      </div></section>
      <section id="packages" aria-labelledby="featured-title" className="border-y border-[#dce7f4] bg-linear-to-b from-[#edf4fd] to-[#f7faff] py-9 md:py-13"><div className={frame}>
        <CollectionHeading id="featured-title" eyebrow="CURATED JOURNEYS" title="Featured Tours" description="Find your favourite way to experience Greece, from island journeys to local encounters." href="/tours" action="Explore All Tours" />
        <div className="-mt-2 mb-2 flex items-center justify-between gap-2 sm:hidden">
          <p className="text-sm font-medium text-[#405473]">Swipe to browse <span className="ml-1 font-semibold text-brand">{activeSlide + 1} / {showTourCount}</span></p>
          <div className="flex gap-1"><button aria-label="Previous featured tour" disabled={activeSlide === 0} onClick={() => slideTo(activeSlide - 1)} className="grid size-11 place-items-center rounded-full border border-line bg-white text-brand disabled:text-[#677892]"><TravelIcon name="chevron-left" size={17} /></button><button aria-label="Next featured tour" disabled={activeSlide >= showTourCount - 1} onClick={() => slideTo(activeSlide + 1)} className="grid size-11 place-items-center rounded-full border border-line bg-white text-brand disabled:text-[#677892]"><TravelIcon name="chevron-right" size={17} /></button></div>
        </div>
        <div ref={railRef} onScroll={updateSlide} className="relative gap-4 max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-4 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:px-4 max-sm:pb-3 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {featured.slice(0, initialFeaturedCount).map((entry) => <FeaturedTourCard entry={entry} key={entry[0]} />)}
          <div id="more-featured-tours" ref={extraToursRef} hidden={!showMoreTours} className={showMoreTours ? 'contents' : undefined}>{showMoreTours && featured.slice(initialFeaturedCount).map((entry) => <FeaturedTourCard entry={entry} key={entry[0]} />)}</div>
        </div>
        <div className="mt-4 flex justify-center sm:mt-6"><button type="button" className={outline} aria-expanded={showMoreTours} aria-controls="more-featured-tours" onClick={() => {
          if (showMoreTours) {
            setActiveSlide(Math.min(activeSlide, initialFeaturedCount - 1))
            if (activeSlide >= initialFeaturedCount) slideTo(initialFeaturedCount - 1)
          }
          setShowMoreTours((value) => !value)
        }}>{showMoreTours ? 'Show fewer tours' : `Show ${featured.length - initialFeaturedCount} more tours`}<TravelIcon name="chevron-right" size={17} className={showMoreTours ? '-rotate-90' : 'rotate-90'} /></button></div>
      </div></section>
      <section id="about" className={`${frame} grid gap-4 py-8 md:grid-cols-[1.08fr_1fr] md:py-11 lg:gap-5`}>
        <div data-reveal className="group relative min-h-62.5 overflow-hidden rounded-2xl bg-mist md:min-h-88"><Picture file="seretis-delphi.webp" alt="Ancient stone columns in the mountain landscape of Delphi" className={`absolute inset-0 size-full object-cover ${photoZoom}`} /><div className="absolute right-4 bottom-4 rounded-xl border border-[#fff4a1] bg-[#fee900] px-5 py-3 text-center text-[#172138] shadow-lg sm:right-5 sm:bottom-5"><strong className="block font-heading text-4xl leading-none">1989</strong><span className="mt-1 block text-sm font-medium">The year it began</span></div></div>
        <div data-reveal className="rounded-2xl border border-[#dce8f7] bg-linear-to-br from-[#eaf3ff] via-[#f7faff] to-white p-5 sm:p-7"><p className={eyebrow}>TRAVEL WITH PEOPLE WHO KNOW GREECE</p><h2 className={`${heading} mt-2`}>Why choose Seretis Travel?</h2>
          <ol id="services" className="mt-3 scroll-mt-20 divide-y divide-[#dce8f7]">{reasons.map(([title, text], i) => <li key={title} className="flex items-start gap-3 py-3"><span className="grid size-8 shrink-0 place-items-center rounded-full border border-brand/55 bg-white text-xs font-semibold text-brand">0{i + 1}</span><div><h3 className="font-semibold text-[#172138]">{title}</h3><p className="mt-0.5 leading-6 text-[#464c5e]">{text}</p></div></li>)}</ol>
          <a href={site + '/about-us/'} className={`${outline} mt-4`}>More about us <Arrow /></a>
        </div>
      </section>
      <section id="plan" className="border-y border-[#dce8f7] bg-mist py-8 md:py-11"><div className={frame}>
        <SecTitle kicker="FROM IDEA TO ITINERARY" title="Plan Greece in four steps" action={planButton('Start planning')}>This preview lets you explore the planning experience without placing a booking.</SecTitle>
        <ol className="relative isolate grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {steps.map(([title, body], i) => <li key={title} data-reveal className="relative">
            {i < steps.length - 1 && <span aria-hidden="true" className="absolute top-[40px] left-full hidden w-4 border-t border-dashed border-brand/45 lg:block" />}
            <div className={`${lift} h-full rounded-xl border border-[#d9e5f4] bg-white p-4 shadow-sm hover:border-brand/50 sm:p-5`}>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-brand"><span className={`grid size-10 shrink-0 place-items-center rounded-full border border-[#cadef7] ${i === 0 ? 'border-[#f3db00] bg-[#fee900] text-[#142037]' : 'bg-mist'}`}>0{i + 1}</span><span>STEP {i + 1}</span></p>
              <h3 className="mt-3 text-base font-semibold text-[#172138]">{title}</h3><p className="mt-2 leading-6 text-[#464c5e]">{body}</p>
            </div>
          </li>)}
        </ol>
      </div></section>
      <section id="journal" className={`${frame} py-8 md:py-11`}>
        <SecTitle kicker="THE TRAVEL JOURNAL" title="A little Greek inspiration" action={<a href={site + '/blog/'} className={outline}>Read the journal <Arrow /></a>}>Local insights for your next trip to Greece.</SecTitle>
        <div className="grid gap-4 md:grid-cols-3 lg:gap-5">{stories.map(([category, title, photo], i) => <div data-reveal key={title} className="min-w-0"><article className={`${lift} group flex h-full flex-col overflow-hidden rounded-xl border border-[#d9e5f4] bg-white shadow-sm`}><div className="relative aspect-[1.85] overflow-hidden bg-mist"><Picture file={photo} className={`size-full object-cover ${photoZoom}`} /><span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand shadow-sm">{category}</span></div><div className="flex flex-1 flex-col items-start px-4 pt-4 pb-2"><h3 className="flex-1 font-heading text-xl leading-snug font-semibold text-[#172138]">{title}</h3><button className="mt-1 inline-flex min-h-11 items-center gap-2 font-medium text-brand hover:underline" onClick={() => setStory(i)} aria-label={`Read story: ${title}`}>Read story <Arrow /></button></div></article></div>)}</div>
      </section>
      <div className={`${frame} pb-8 md:pb-11`}><section data-reveal className="group relative isolate grid overflow-hidden rounded-2xl border border-[#d6e4f3] bg-[#0b3870] text-white md:grid-cols-[1fr_1.12fr]">
        <div className="relative z-10 flex flex-col items-start justify-center p-5 sm:p-8 lg:px-10 lg:py-10"><p className="text-sm font-semibold tracking-wide text-[#fff48b]">YOUR NEXT CHAPTER</p><h2 className="mt-2 font-heading text-[clamp(1.85rem,3.8vw,3.1rem)] leading-tight font-semibold">Let’s plan your Greece.</h2><p className="mt-2 mb-5 max-w-md leading-6 text-white">A favourite island, a special occasion, or simply a place you’ve always wanted to see.</p>{planButton('Plan Your Trip', yellow)}</div>
        <div className="relative min-h-40 overflow-hidden md:static"><Picture file="seretis-coast.webp" alt="Clear blue water and white volcanic rock in Milos" className={`aspect-[2.3] w-full object-cover object-right md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[68%] md:object-center ${photoZoom}`} /><span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#0b3870]/45 to-transparent to-55% md:bg-linear-to-r md:from-[#0b3870] md:from-33% md:via-[#0b3870]/75 md:via-48% md:to-transparent md:to-72%" /></div>
      </section></div>
    </main>
    <HomeFooter openCookies={openCookies} openPlan={openPlan} />
    {plan && <Popup title="Plan Your Trip" close={() => setPlan(false)} sheet>
      <p className="mb-4 leading-6">Build a trip outline. Nothing is sent or booked in this preview.</p>
      <form className="grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setReview(true) }}>
        {choiceFields('plan')}<label className="grid gap-1.5 font-semibold sm:col-span-2">Special requests<textarea className={`${field} min-h-24 py-2`} value={requests} onChange={(e) => { setRequests(e.target.value); setReview(false) }} /></label><button className={`${button} sm:col-span-2`}>Review trip preferences <Arrow /></button>
      </form>
      {review && <div className="mt-4 rounded-lg border border-line bg-mist p-4" role="status"><p className="font-semibold">Your trip outline</p><p className="mt-1">{destination || 'Any destination'} · {date || 'Flexible date'} · {travellers} traveller(s) · {experienceLabels[experience] || 'All experiences'}</p>{requests.trim() && <p className="mt-2 break-words">{requests}</p>}<a className="inline-flex min-h-11 items-center font-semibold text-brand underline" href={whatsapp}>Discuss your plans on WhatsApp</a></div>}
    </Popup>}
    {storyData && <Popup title={storyData[1]} close={() => setStory(null)}><Picture file={storyData[2]} className="mb-4 aspect-[2/1] w-full rounded object-cover" /><p className="leading-7">{storyData[3]}</p><a className={`${button} mt-4`} href={site + storyData[4]}>Explore more <Arrow /></a></Popup>}
  </div>
}
