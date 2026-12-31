import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import Home from './Home'
import TourHighlights from './TourHighlights'
import TravelIcon, { type TravelIconName } from './TravelIcon'
import { site, mobile, office, email, whatsapp, address, maps, feedback, bank, livepay, destinations, tours, money, reviews, guide, steps, type Tour } from './greece'

const asset = `${import.meta.env.BASE_URL}europe/`
const shell = 'mx-auto w-full max-w-[1320px] px-4 md:px-3 min-[1200px]:max-[1438px]:max-w-[1140px]'
const blue = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-4 font-medium text-white transition-colors hover:bg-[#fee900] hover:text-ink'
const input = 'min-h-11 w-full min-w-0 rounded-lg border border-line bg-white px-3 text-base text-ink placeholder:text-[#565e73] md:text-sm'
const nav = [
  { label: 'Home', icon: 'holidays-01', href: '/#home' },
  { label: 'Popular Destinations', icon: 'hotel-01', href: '/#destinations' },
  { label: 'Popular Tours', icon: 'cruise-01', href: '/tours#packages' },
  { label: 'Other services', icon: 'flight-01', href: '/#services', menu: true },
  { label: 'Blog', icon: 'more-01', href: site + '/blog/' },
  { label: 'Payment Methods', icon: 'forex-01', href: '/tours#payments', menu: true },
  { label: 'About Us', icon: '', href: '/#about' },
]
const menus: Record<string, [string, string][]> = {
  'Other services': [['Travel services', '/#services'], ['Private transfers', 'https://holidaycab.com/el/p/seretis-travel']],
  'Payment Methods': [['Before you pay', '/tours#payments'], ['Bank transfer', bank], ['Secure LivePay', livepay]],
}
const sortOptions = ['Select an option', 'Price Low to High', 'Price High to Low', 'Duration Low to High', 'Duration High to Low']
const durations = ['Half Day', 'Full Day', '2–6 Days', '7+ Days']
const budgets = ['Under €500', '€500–€1,499', '€1,500 and up']
const tabs = ['All Packages', 'Multi Day Tours', 'Island Hopping', 'Sightseeing', 'Cruise and Tour', 'Local Food & Cuisine']
const byDuration = (t: Tour) => durations[t.hours < 24 ? 0 : t.hours === 24 ? 1 : t.hours < 168 ? 2 : 3]
const byBudget = (t: Tour) => budgets[t.price < 500 ? 0 : t.price < 1500 ? 1 : 2]
const tourDetailsHref = (t: Tour) => `/tours/${t.slug}`
type Selections = Record<string, string[]>

function Icon({ name, size = 20, sprite = 'ui' }: { name: string; size?: number; sprite?: string }) {
  return <svg aria-hidden="true" width={size} height={size} className="shrink-0"><use href={`${asset}${sprite}.svg#${name}`} /></svg>
}

function Chevron({ direction, size = 18 }: { direction: 'left' | 'right' | 'down'; size?: number }) {
  const path = direction === 'left' ? 'm14.5 4-8 8 8 8' : direction === 'right' ? 'm9.5 4 8 8-8 8' : 'm5 9 7 7 7-7'
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0"><path d={path} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function Photo({ name, alt, className = '', eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState('')
  if (failed === name) return <span className={`${className} grid place-items-center bg-mist px-2 text-center text-ink`}>{name === 'greece-logo.webp' ? 'GreeceTours.com' : 'Image unavailable'}</span>
  return <img key={name} src={asset + name} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(name)} />
}

function Header() {
  const [menu, setMenu] = useState('')
  const navRef = useRef<HTMLElement>(null)
  const open = (name: string) => { if (name !== menu) setMenu(name) }
  useEffect(() => {
    const closeOutside = (e: PointerEvent) => { if (e.target instanceof Node && !navRef.current?.contains(e.target)) setMenu('') }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])
  return <>
    <header className="hidden bg-white min-[1025px]:block">
      <div className={`${shell} flex min-h-11 flex-wrap items-center justify-end gap-x-4 text-[#464c5e]`}>
        <a href="tel:+302103251295" className="flex min-h-11 items-center gap-1 hover:text-brand"><Icon name="phone" size={15} /> {office}</a><a className="flex min-h-11 items-center" href={whatsapp}>WhatsApp {mobile}</a><a className="flex min-h-11 items-center" href={`mailto:${email}`}>{email}</a>

      </div>
      <div className="border-y border-[#edeef1]">
        <div className={`${shell} flex min-h-[54px] items-center justify-between gap-4`}>
          <a href="/#home" aria-label="GreeceTours.com home" className="flex min-h-11 shrink-0 items-center"><Photo name="greece-logo.webp" alt="GreeceTours.com" className="w-[150px] min-[1440px]:w-[202px]" /></a>
          <nav ref={navRef} aria-label="Main navigation" className="flex items-center gap-3 min-[1440px]:gap-5" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu('') }} onKeyDown={(e) => { if (e.key === 'Escape' && menu) { navRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus(); setMenu('') } }}>
            {nav.map((item) => {
              const cls = `relative flex min-h-[52px] items-center gap-1.5 whitespace-nowrap text-sm font-medium hover:text-brand ${item.label === 'Popular Tours' || menu === item.label ? 'text-brand' : 'text-[#565e73]'}`
              const content = <>{item.icon && <span className="hidden min-[1280px]:inline-flex"><Icon name={item.icon} sprite="icons" size={25} /></span>} {item.label}{item.menu && <Icon name="chevron-down" size={14} />}</>
              const expanded = menu === item.label
              const sections = menus[item.label]
              return <div key={item.label} className="relative">
                {item.menu ? <button className={cls} aria-expanded={expanded} aria-controls={`nav-${item.label.replaceAll(" ", "-")}`} onClick={() => expanded ? setMenu('') : open(item.label)}>{content}</button> : <a className={cls} href={item.href}>{content}</a>}
                {sections && <div hidden={!expanded} id={`nav-${item.label.replaceAll(' ', '-')}`} className="absolute top-full right-0 z-30 w-56 rounded-xl border border-line bg-white p-2 shadow-lg">
                  {sections.map(([label, href]) => <a key={label} href={href} onClick={() => setMenu('')} className="flex min-h-11 items-center rounded px-3 hover:bg-mist hover:text-brand">{label}</a>)}
                </div>}
              </div>
            })}
          </nav>
        </div>
      </div>
    </header>
    <header className="flex items-center justify-between gap-2 border-b border-[#edeef1] bg-white px-4 py-1 min-[1025px]:hidden"><a href="/#home" className="flex min-h-12 items-center"><Photo name="greece-logo.webp" alt="GreeceTours.com" className="w-36" /></a><details className="group relative z-30" onKeyDown={(e) => { if (e.key === 'Escape' && e.currentTarget.open) { e.currentTarget.open = false; e.currentTarget.querySelector('summary')?.focus() } }}><summary className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-mist px-3 font-semibold text-brand">Menu <span className="group-open:rotate-180"><Chevron direction="down" size={16} /></span></summary><nav aria-label="Mobile navigation" className="absolute top-full right-0 mt-2 max-h-[calc(100dvh-76px)] w-56 overflow-y-auto overscroll-contain rounded-xl border border-line bg-white p-2 shadow-lg">{nav.map(({ label, href }) => <a className="flex min-h-11 items-center rounded px-3 hover:bg-mist" key={label} href={href} onClick={(e) => { const menu = e.currentTarget.closest('details'); if (menu) { menu.open = false; menu.querySelector('summary')?.focus({ preventScroll: true }) } }}>{label}</a>)}</nav></details></header>
  </>
}

function Hero({ onSearch }: { onSearch: (value: string) => void }) {
  const [value, setValue] = useState('')
  const [open, setOpen] = useState(false)
  const options = [...new Set(tours.flatMap((t) => t.places))].filter((x) => !value || x.toLowerCase().includes(value.toLowerCase()))
  return <section className={`relative isolate bg-[#35475b] px-4 py-8 md:mt-2 md:h-[270px] md:p-0 min-[1440px]:h-[350px] ${open ? 'z-20' : ''}`}>
    <Photo name="greece-feature-0.webp" alt="" eager className="absolute inset-0 -z-20 size-full object-cover object-center" />
    <div className="absolute inset-0 -z-10 bg-black/60" />
    <h1 className="w-full text-center font-heading text-[clamp(1.65rem,6vw,2.35rem)] leading-tight font-semibold text-balance text-white md:absolute md:top-[40%] md:-translate-y-1/2 md:px-3 md:text-[38px] min-[1440px]:text-[56px]">Greece Tours &amp; Island Hopping Packages</h1>
    <div className="relative z-10 mx-auto mt-5 w-full max-w-[440px] md:absolute md:top-[69%] md:left-1/2 md:mt-0 md:w-[499px] md:max-w-none md:-translate-x-1/2 md:-translate-y-1/2 min-[1440px]:w-[599px]" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }} onKeyDown={(e) => { if (e.key === 'Escape') { e.currentTarget.querySelector('input')?.focus(); setOpen(false) } }}>
      <form role="search" onSubmit={(e) => { e.preventDefault(); onSearch(value); setOpen(false) }} className="relative">
        <input type="search" enterKeyHint="search" aria-label="Search destinations or packages" value={value} onChange={(e) => { setValue(e.target.value); setOpen(true) }} onFocus={() => setOpen(true)} placeholder="Search “Santorini”" className="h-[52px] w-full rounded-full bg-white pr-14 pl-5 text-base text-ink shadow md:text-sm min-[1440px]:h-[66px] min-[1440px]:text-lg" />
        <button aria-label="Search" className="absolute inset-y-0 right-1 my-auto flex size-11 items-center justify-center rounded-full bg-brand text-white min-[1440px]:size-14"><Icon name="search" size={21} /></button>
      </form>
      {open && <div className="absolute top-full mt-2 max-h-[300px] w-full overflow-y-auto rounded-xl border border-line bg-white p-3 shadow-lg">
        <div className="flex items-center justify-between"><strong>{value ? 'Destinations' : 'Popular Destinations in Greece'}</strong><button aria-label="Close suggestions" onClick={() => setOpen(false)} className="grid size-11 place-items-center"><Icon name="x" /></button></div>
        {options.length ? options.map((x) => <button key={x} type="button" onClick={() => { setValue(x); onSearch(x); setOpen(false) }} className="flex min-h-11 w-full items-center justify-between rounded px-2 hover:bg-mist">{x}<Icon name="chevron-right" size={16} /></button>) : <p>No matching destinations. Search to filter the listed packages.</p>}
      </div>}
    </div>
  </section>
}

function Modal({ title, children, close, sheet = false }: { title: string; children: ReactNode; close: () => void; sheet?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => dialog?.close() }, [])
  return <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); close() }} onClick={(e) => { if (e.target === e.currentTarget) close() }} className={`fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-24px)] max-w-[960px] overflow-auto overscroll-contain rounded-2xl border border-line bg-white p-0 text-ink shadow-xl backdrop:bg-black/50 ${sheet ? 'max-md:top-auto max-md:m-0 max-md:w-full max-md:max-w-none max-md:rounded-b-none max-md:border-b-0 max-md:pb-[env(safe-area-inset-bottom)]' : ''}`}>
    <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-white px-4 py-2"><h2 className="text-lg font-semibold">{title}</h2><button className="grid size-11 place-items-center rounded-full hover:bg-mist" aria-label="Close dialog" onClick={close}><Icon name="x" size={22} /></button></div>
    <div className="p-4">{children}</div>
  </dialog>
}

type FilterGroup = { title: string; options: string[]; get: (t: Tour) => string[]; search?: boolean }
const groups: FilterGroup[] = [
  { title: 'Duration', options: durations, get: (t) => [byDuration(t)] },
  { title: 'Budget per person', options: budgets, get: (t) => [byBudget(t)] },
  { title: 'Tour Type', options: [...new Set(tours.flatMap((t) => t.types))], get: (t) => t.types },
  { title: 'Must Include Places', options: [...new Set(tours.flatMap((t) => t.places))], get: (t) => t.places, search: true },
]

function FilterOptions({ group, selected, onToggle, candidates }: { group: FilterGroup; selected: string[]; onToggle: (title: string, value: string) => void; candidates: Tour[] }) {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(true)
  return <details open={expanded} onToggle={(e) => setExpanded(e.currentTarget.open)} className="group border-b border-line px-4 py-1">
    <summary className="flex min-h-11 cursor-pointer items-center justify-between font-semibold">{group.title}<span className="group-open:rotate-180"><Icon name="chevron-down-black" /></span></summary>
    {group.search && <input aria-label={`Search ${group.title.toLowerCase()}`} value={query} onChange={(e) => setQuery(e.target.value)} className={input} placeholder="Search" />}
    <div className="max-h-48 overflow-y-auto">{group.options.filter((opt) => opt.toLowerCase().includes(query.toLowerCase())).map((opt) => <label key={opt} className="flex min-h-11 cursor-pointer items-center gap-2">
      <input type="checkbox" checked={selected.includes(opt)} onChange={() => onToggle(group.title, opt)} /><span>{opt} <span className="text-[#565e73]">({candidates.filter((t) => group.get(t).includes(opt)).length})</span></span>
    </label>)}</div>
  </details>
}

function TourCard({ tour, compare, selected, toggle, list }: { tour: Tour; compare: boolean; selected: boolean; toggle: () => void; list: boolean }) {
  const [image, setImage] = useState(0)
  const [wish, setWish] = useState(false)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const move = (step: number) => setImage((i) => (i + step + tour.pictures.length) % tour.pictures.length)
  const badge = 'rounded border border-[#edeef1] bg-[#f6f7f9] px-2 py-1 font-semibold text-brand'
  return <article className={`group flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-line bg-white p-4 ${list ? 'lg:flex-row' : ''}`}>
    <div className={`relative h-48 shrink-0 touch-pan-y overflow-hidden rounded-lg bg-[#dce9f5] ${list ? 'lg:h-[230px] lg:w-[33%] lg:max-w-[360px]' : 'w-full'}`} onTouchStart={(e) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }} onTouchEnd={(e) => { if (!touchStart.current) return; const dx = e.changedTouches[0].clientX - touchStart.current.x; const dy = e.changedTouches[0].clientY - touchStart.current.y; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1); touchStart.current = null }}>
      <Photo name={tour.pictures[image]} alt={`Destination scenery for ${tour.name}`} className="size-full object-cover" eager={tour.id < 3} />
      <span className="absolute top-3 left-0 flex min-h-8 items-center gap-1.5 rounded-r-full bg-[#fee900] px-2.5 text-xs font-semibold text-ink"><TravelIcon name="compass" size={15} />{tour.id < 5 ? 'Featured Tour' : 'Explore Greece'}</span>
      <button type="button" aria-label={wish ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={wish} onClick={() => setWish(!wish)} className={`absolute top-1 right-1 grid size-11 place-items-center rounded-full bg-black/60 text-white ${wish ? '' : '[@media(hover:hover)_and_(pointer:fine)]:opacity-0 focus:opacity-100 group-hover:opacity-100'}`}><span className="text-[22px]" aria-hidden="true">{wish ? '♥' : '♡'}</span></button>
      {tour.pictures.length > 1 && <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className="absolute top-1/2 left-0 grid size-12 -translate-y-1/2 place-items-center rounded-full"><span className={`grid size-7 place-items-center rounded-full bg-white shadow ${image === 0 ? 'text-[#858585]' : 'text-black'}`}><Chevron direction="left" size={18} /></span></button>}
      {tour.pictures.length > 1 && <button type="button" aria-label="Next photo" onClick={() => move(1)} className="absolute top-1/2 right-0 grid size-12 -translate-y-1/2 place-items-center rounded-full"><span className="grid size-7 place-items-center rounded-full bg-white text-black shadow"><Chevron direction="right" size={18} /></span></button>}
      <label className={`absolute right-2 bottom-2 flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-3 text-sm transition-opacity ${compare || selected ? 'opacity-100' : 'md:opacity-0 md:focus-within:opacity-100 md:group-hover:opacity-100'}`}><input type="checkbox" aria-label={`Add ${tour.name} to Compare`} checked={selected} onChange={toggle} /> Add to Compare</label>
    </div>
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex min-h-[30px] flex-wrap items-center gap-2 text-xs">
        <span className={`${badge} inline-flex items-center gap-1.5`}><TravelIcon name="clock" size={14} />{tour.duration}</span>{tour.types.slice(0, 2).map((type) => <span key={type} className={badge}>{type}</span>)}

      </div>
      <h3 className="mt-2 text-base leading-snug font-semibold md:mt-4 md:min-h-10 md:text-sm md:leading-5"><a href={tourDetailsHref(tour)} className="hover:text-brand hover:underline">{tour.name.replace(' - ', ' – ')}</a></h3>
      <p className="mt-2 text-sm leading-[26px] font-medium text-[#565e73] md:min-h-14" title={tour.route.join(' • ')}>{tour.route.slice(0, 7).map((stop, i) => <span className="inline-block" key={stop}>{stop}{i < Math.min(tour.route.length, 7) - 1 && <span className="mx-1.5 text-[#aab1c2]" aria-hidden="true">•</span>}</span>)}{tour.route.length > 7 && <span className="ml-1.5 font-semibold text-brand">+{tour.route.length - 7}</span>}</p>
      <p className="mb-4 text-sm leading-6 text-[#464c5e]">{tour.description}</p>
      <div className="mt-auto"><TourHighlights tour={tour} /></div>
      <div className="mt-3 flex min-w-0 flex-wrap items-end justify-between gap-x-1 gap-y-1 border-t border-dashed border-line pt-[6px] pb-1">
        <div className="mt-1 flex items-baseline gap-1"><span className="text-[#565e73]">From</span><strong className="text-lg">{money(tour.price)}</strong></div>
        <a className="ml-auto inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-[#fee900] hover:text-ink min-[380px]:w-auto" href={tourDetailsHref(tour)}>View Tour Details <TravelIcon name="arrow-right" size={16} /></a>
      </div>
    </div>
  </article>
}

function TripCard() {
  return <a className="group relative isolate flex min-h-[420px] flex-col overflow-hidden rounded-xl bg-linear-to-t from-[#fcebd0] to-[#f1bb37] text-ink" href="/#plan">
    <div className="relative z-10 px-5 pt-5 pb-2">
      <h2 className="max-w-58 text-xl leading-snug font-semibold">A Greece journey designed around you</h2>
      <span className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-3 font-medium transition-colors group-hover:text-brand">Plan Your Trip <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M8 6h10v10" /></svg></span>
    </div>
    <div className="pointer-events-none relative min-h-[270px] flex-1">
      <svg aria-hidden="true" viewBox="0 0 330 320" preserveAspectRatio="none" className="absolute inset-y-0 left-0 h-full w-full max-w-[500px] text-brand">
        <path d="M-12 111Q32 77 95 37M-12 269Q75 309 239 245" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="7 6" />
        <path d="M2 15v2l7-2v5l-2 1.5V23l5-1 5 1v-1.5L15 20v-5l7 2v-2l-7-5V4c0-1.7-1.3-3-3-3s-3 1.3-3 3v6z" fill="currentColor" transform="translate(83 20) rotate(48 18 18) scale(1.55)" />
      </svg>
      <Photo name="trip-traveler.webp" alt="" className="absolute right-[max(-13%,-56px)] bottom-0 h-full w-[135%] max-w-[540px] object-contain object-right-bottom" />
    </div>
  </a>
}

const mobileTabs = [
  ['Explore', '/#home', 'home'],
  ['Places', '/#destinations', 'pin'],
  ['Tours', '/tours#packages', 'compass'],
  ['Plan', '/#plan', 'calendar'],
] as const satisfies readonly (readonly [string, string, TravelIconName])[]

function MobileNavigation({ isCatalog }: { isCatalog: boolean }) {
  const [hash, setHash] = useState(() => location.hash)
  useEffect(() => {
    const syncHash = () => setHash(location.hash)
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])
  const active = isCatalog ? 'Tours' : hash === '#destinations' ? 'Places' : hash === '#packages' ? 'Tours' : hash === '#plan' ? 'Plan' : 'Explore'

  return <nav aria-label="App navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#dce7f5] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_26px_#173b6b16] md:hidden">
    <div className="mx-auto grid h-[63px] max-w-lg grid-cols-4 items-center gap-1 px-3">
      {mobileTabs.map(([label, href, icon]) => <a key={label} href={href} aria-current={active === label ? (isCatalog ? 'page' : 'location') : undefined} className="group flex min-h-12 min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl text-sm leading-tight font-semibold text-[#405473] focus-visible:-outline-offset-2 aria-[current]:text-brand">
        <span className="grid h-7 w-12 place-items-center rounded-full group-aria-[current]:bg-[#e5effc]"><TravelIcon name={icon} size={21} /></span>{label}
      </a>)}
    </div>
  </nav>
}

export default function App() {
  const path = location.pathname.replace(/\/$/, '')
  const tour = tours.find((t) => path === tourDetailsHref(t))
  const [preferences, setPreferences] = useState(false)
  return <>
    <div className={tour ? 'max-md:pb-[calc(var(--mobile-nav-height)+60px)]' : 'max-md:pb-[var(--mobile-nav-height)]'}>
      {path ? <><div id="home"><Header />{tour ? <TourDetail tour={tour} /> : <GreeceListing />}</div><Footer openCookies={() => setPreferences(true)} /></> : <Home openCookies={() => setPreferences(true)} />}
    </div>
    <MobileNavigation isCatalog={!!path} />
    <CookieConsent preferences={preferences} setPreferences={setPreferences} />
  </>
}

function ContactLinks() {
  return <div className="flex flex-wrap gap-2">
    <a className={blue} href={whatsapp}>WhatsApp</a>
    <a className="inline-flex min-h-11 items-center rounded-lg border border-line bg-white px-3 font-medium text-brand" href={`mailto:${email}`}>Email us</a>
    <a className="inline-flex min-h-11 items-center rounded-lg border border-line bg-white px-3 font-medium text-brand" href="tel:+302103251295">Call {office}</a>
  </div>
}

const footerGroups = [
  { title: 'Quick Links', links: [['About Us', site + '/about-us/'], ['Contact', site + '/contact/'], ['Blog', site + '/blog/'], ['Terms & Conditions', site + '/terms-conditions/']] },
  { title: 'Explore Greece', links: [['Popular Destinations', '/#destinations'], ['Popular Tours', '/#packages'], ['Ferry Tickets', 'https://greeceferries.com/'], ['Car Rental', 'https://www.rentalcaringreece.com/']] },
  { title: 'Organization', links: [['Seretis Travel', 'https://seretistravel.gr/'], ['Our location', maps], ['Leave feedback on Google', feedback]] },
]

function Footer({ openCookies }: { openCookies: () => void }) {
  const [subscribed, setSubscribed] = useState(false)
  return <footer className="bg-[#f6f7f9] py-8"><div className={shell}>
    <div className="grid gap-6 border-b border-line pb-6 sm:grid-cols-2 lg:grid-cols-5">
      <div><a className="inline-flex min-h-11 items-center" href="/#home"><Photo name="greece-logo.webp" alt="GreeceTours.com" className="w-[170px]" /></a><address className="mt-2 leading-6 not-italic text-[#464c5e]">{address}</address><a className="flex min-h-11 items-center break-all text-brand" href={`mailto:${email}`}>{email}</a></div>
      {footerGroups.map(({ title, links }) => <div key={title}><h2 className="font-semibold">{title}</h2>{links.map(([label, href]) => <a className="flex min-h-11 items-center text-[#464c5e] hover:text-brand hover:underline" key={label} href={href}>{label}</a>)}</div>)}
      <div><h2 className="font-semibold">Subscribe to our Newsletter</h2><p className="my-2 text-[#464c5e]">Get Greece travel ideas and news. This preview does not send or save your email.</p>
        <form className="grid gap-2" onSubmit={(e) => { e.preventDefault(); setSubscribed(true) }}><input className={input} type="email" aria-label="Newsletter email address" placeholder="Enter your email" required onChange={() => setSubscribed(false)} /><button className={blue}>Subscribe</button></form>
        {subscribed && <p className="mt-2 text-brand" role="status">Preview only. No subscription was created.</p>}
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-x-4 pt-4"><p>© {new Date().getFullYear()} GreeceTours.com · Seretis Travel</p><button className="min-h-11 text-brand hover:underline" onClick={openCookies}>Cookie preferences</button></div>
  </div></footer>
}

function CookieConsent({ preferences, setPreferences }: { preferences: boolean; setPreferences: (value: boolean) => void }) {
  const [choice, setChoice] = useState(() => {
    try { return sessionStorage.getItem('greecetours-cookie-choice') ?? '' } catch { return '' }
  })
  const [analytics, setAnalytics] = useState(choice === 'accept')
  const choose = (value: string) => {
    try { sessionStorage.setItem('greecetours-cookie-choice', value) } catch { /* The choice remains in memory. */ }
    setChoice(value)
    setAnalytics(value === 'accept')
    setPreferences(false)
  }
  return <>
    {!choice && <section aria-label="Cookie consent" className="fixed inset-x-3 bottom-[calc(var(--mobile-nav-height)+8px)] z-50 max-h-[60dvh] max-w-[560px] overflow-y-auto rounded-xl border border-line bg-white p-4 shadow-lg sm:right-auto sm:left-4 md:bottom-[max(12px,env(safe-area-inset-bottom))] md:max-h-[75dvh]">
      <h2 className="font-semibold">Cookie preferences</h2><p className="mt-1 text-[#464c5e]">Choose whether to allow optional analytics. This preview does not load analytics and remembers your choice for this tab.</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button className={blue} onClick={() => choose('accept')}>Accept</button>
        <button className="min-h-11 rounded-lg border border-line px-4 font-medium text-brand" onClick={() => choose('deny')}>Deny</button>
        <button className="min-h-11 px-2 font-medium text-brand underline" onClick={() => setPreferences(true)}>View preferences</button>
      </div>
    </section>}
    {preferences && <Modal title="Cookie preferences" close={() => { setAnalytics(choice === 'accept'); setPreferences(false) }}>
      <p>Essential settings keep this preview working. Optional analytics are not active in this preview.</p>
      <label className="mt-2 flex min-h-11 items-center gap-2"><input type="checkbox" checked disabled /> Essential settings (always on)</label>
      <label className="flex min-h-11 cursor-pointer items-center gap-2"><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> Allow optional analytics</label>
      <button className={`${blue} mt-3`} onClick={() => choose(analytics ? 'accept' : 'deny')}>Save preferences</button>
    </Modal>}
  </>
}

function BelowListing({ onDestination }: { onDestination: (name: string) => void }) {
  const [topic, setTopic] = useState(0)
  const [sent, setSent] = useState(false)
  return <>
    <section id="about" className={`${shell} py-8`}>
      <h2 className="text-2xl font-semibold">Why Book With GreeceTours.com</h2>
      <p className="mt-2 leading-6 text-[#464c5e]">We’re a local Athens travel agency serving international travelers since 1989. Our specialists choose hotels, arrange private transfers and licensed guides, and support you before and during your trip.</p>
      <p className="mt-2 font-semibold text-brand">No payment until hotel availability and final pricing are confirmed.</p>
      <h3 className="mt-7 mb-3 text-xl font-semibold">What Our Travelers Say</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{reviews.map(([name, quote]) => <figure key={name} className="rounded-xl border border-line bg-mist p-4">
        <span className="text-brand" aria-label="5 out of 5 stars">★★★★★</span><blockquote className="mt-2 leading-6 text-[#464c5e]">“{quote}”</blockquote><figcaption className="mt-3 font-semibold">{name}</figcaption>
      </figure>)}</div>
    </section>
    <section id="destinations" className={`${shell} py-6`}>
      <h2 className="mb-4 text-2xl font-semibold">Popular Destinations in Greece</h2>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">{destinations.map(([name, photo, description]) => <article key={name} className="flex flex-col overflow-hidden rounded-xl border border-line">
        <Photo name={photo} alt={name} className="aspect-[2/1] w-full object-cover" />
        <div className="flex flex-1 flex-col p-4"><h3 className="font-semibold">{name}</h3><p className="mt-1 mb-2 flex-1 leading-6 text-[#464c5e]">{description}</p><button className="min-h-11 text-left font-medium text-brand hover:underline" onClick={() => onDestination(name)}>See {name} tours</button></div>
      </article>)}</div>
    </section>
    <section className={`${shell} py-6`}>
      <h2 className="mb-4 text-2xl font-semibold">Popular Greece Tour Packages</h2>
      <div className="grid gap-2 sm:grid-cols-2">{[1, 2, 5, 0].map((id) => <a key={id} className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-line px-4 py-2 font-medium text-brand hover:bg-mist" href={tourDetailsHref(tours[id])}>{tours[id].name}<Chevron direction="right" size={15} /></a>)}</div>
      <a href="#packages" className={`${blue} mt-4`}>Browse Tour Packages</a>
    </section>
    <section id="services" className={`${shell} py-6`} aria-label="Travel services">
      <div className="grid rounded-lg border border-line md:grid-cols-[320px_1fr]">
        <div className="bg-[#f8f9fa]">{guide.map(([label], i) => <button key={label} onClick={() => setTopic(i)} aria-pressed={topic === i} aria-controls="travel-guide" className={`block min-h-11 w-full border-b border-line px-4 text-left ${topic === i ? 'bg-brand font-medium text-white' : 'hover:bg-mist'}`}>{label}</button>)}</div>
        <div id="travel-guide" className="p-4 leading-6"><h2 className="mb-2 text-lg font-semibold">{guide[topic][0]}</h2><p>{guide[topic][1]}</p></div>
      </div>
      <div id="payments" className="mt-4 rounded-xl border border-line bg-mist p-4"><h2 className="text-lg font-semibold">Payment Methods</h2><p className="mt-1">Pay only after we confirm your hotels and final price by email and you accept the booking terms.</p><div className="mt-2 flex flex-wrap gap-x-4"><a className="flex min-h-11 items-center font-medium text-brand underline" href={bank}>Bank Transfer</a><a className="flex min-h-11 items-center font-medium text-brand underline" href={livepay}>Secure LivePay</a></div></div>
    </section>
    <section className={`${shell} py-6`}><div className="mx-auto max-w-[1080px]">
      <h2 className="mb-4 text-center text-2xl font-semibold">How It Works</h2>
      <ol className="grid gap-2">{steps.map((step, i) => <li key={step} className="flex items-center gap-3 rounded-lg border border-line p-3 shadow-sm"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-mist font-semibold text-brand">{i + 1}</span>{step}</li>)}</ol>
    </div></section>
    <section id="plan" className={`${shell} py-8`}><div className="rounded-xl border border-[#d1e9ff] bg-linear-[225deg,#286ecc,#1755c3] p-4 text-white md:p-6">
      <h2 className="text-xl font-semibold">Start Planning Your Greece Trip Today</h2>
      <p className="mt-2 mb-3">Speak with our Athens team for a personalized proposal. No payment is required until confirmation.</p>
      <div className="mb-3 flex flex-wrap gap-2"><a className="inline-flex min-h-11 items-center rounded-lg bg-white px-3 font-medium text-brand" href={whatsapp}>WhatsApp {mobile}</a><a className="inline-flex min-h-11 items-center rounded-lg bg-white px-3 font-medium text-brand" href={`viber://chat?number=${encodeURIComponent('+306974823355')}`}>Viber</a><a className="inline-flex min-h-11 items-center rounded-lg bg-white px-3 font-medium text-brand" href="tel:+306974823355">Call Mobile</a></div>
      <p>This enquiry form is a preview. It does not send or store your details.</p>
      <form className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_auto]" onSubmit={(e) => { e.preventDefault(); setSent(true) }} onChange={() => setSent(false)}>
        <input className={input} aria-label="Your name" placeholder="Your name" required /><input className={input} aria-label="Your email" placeholder="Your email" type="email" required /><button className="min-h-11 rounded-lg bg-[#fee900] px-5 font-medium text-ink">Submit preview</button>
      </form>
      {sent && <p className="mt-3" role="status">Preview only — no enquiry was sent. <a className="underline" href={site + '/contact/'}>Contact GreeceTours.com directly</a>.</p>}
    </div></section>
  </>
}

function TourDetail({ tour }: { tour: Tour }) {
  const [tab, setTab] = useState('Summary')
  const [gallery, setGallery] = useState<number | null>(null)
  const [title] = useState(() => document.title)
  useEffect(() => { document.title = `${tour.name} | GreeceTours.com`; return () => { document.title = title } }, [tour.name, title])
  return <main className={`${shell} pb-10`}>
    <nav aria-label="Breadcrumb" className="flex min-h-12 flex-wrap items-center gap-x-2 font-medium text-brand"><a className="flex min-h-11 items-center" href="/tours#packages">Greece Tour Packages</a><Chevron direction="right" size={12} /><span className="text-[#565e73]" aria-current="page">{tour.name}</span></nav>
    <div className={`grid gap-2 ${tour.pictures.length > 1 ? 'grid-cols-2 md:h-[380px] md:grid-cols-[2fr_1fr] md:grid-rows-2 md:gap-4' : ''}`}>
      {tour.pictures.map((photo, index) => <button key={photo} aria-label={`Open photo ${index + 1} of ${tour.pictures.length}`} onClick={() => setGallery(index)} className={`overflow-hidden rounded-lg bg-mist ${index === 0 ? 'col-span-full h-[225px] md:col-span-1 md:row-span-2 md:h-[380px]' : 'h-24 md:h-full'}`}><Photo name={photo} alt="" className="size-full object-cover" eager /></button>)}
    </div>
    <section className="my-6 rounded-xl border border-line bg-white p-4 md:p-6">
      <div className="flex flex-wrap gap-2">{[tour.duration, ...tour.types].map((type) => <span key={type} className="rounded border border-line bg-mist px-2 py-1 text-xs font-semibold text-brand">{type}</span>)}</div>
      <h1 className="mt-3 text-2xl font-semibold md:text-3xl">{tour.name}</h1><p className="mt-2 text-[#565e73]">{tour.route.join(' • ')}</p>
    </section>
    <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_300px]">
      <section className="rounded-xl border border-line">
        <nav aria-label="Package information" className="flex gap-4 border-b border-line px-4">{['Summary', 'Destinations'].map((name) => <button key={name} className={`min-h-12 border-b-[3px] px-1 font-medium ${tab === name ? 'border-brand text-brand' : 'border-transparent'}`} onClick={() => setTab(name)} aria-pressed={tab === name} aria-controls="package-panel">{name}</button>)}</nav>
        <div id="package-panel" className="p-4 md:p-6"><h2 className="mb-3 text-xl font-semibold">{tab}</h2>{tab === 'Summary' ? <p className="leading-6">{tour.description}</p> : <ul className="grid gap-2">{tour.route.map((place) => <li key={place} className="rounded-lg border border-line px-3 py-2">{place}</li>)}</ul>}
          <a className="mt-3 inline-flex min-h-11 items-center font-medium text-brand hover:underline" href={tour.url}>Full itinerary and inclusions on GreeceTours.com <Chevron direction="right" size={15} /></a>
        </div>
      </section>
      <aside aria-label="Booking information" className="rounded-xl border border-line p-4 shadow-sm"><div className="fixed inset-x-0 bottom-[var(--mobile-nav-height)] z-30 flex items-center justify-between gap-2 border-t border-line bg-mist px-4 py-2 shadow-[0_-4px_20px_#0001] md:static md:block md:border-0 md:bg-transparent md:p-0 md:shadow-none"><p className="text-sm leading-tight md:text-base">From <strong className="block whitespace-nowrap text-lg md:inline md:text-2xl">{money(tour.price)}</strong></p><a className={`${blue} px-3 md:hidden`} href={tour.url}>Check Availability</a></div><p className="mb-3 leading-6 md:my-3">No payment is required until hotel availability and final pricing are confirmed.</p><a className={`${blue} hidden w-full md:inline-flex`} href={tour.url}>Check Availability</a><a className="mt-2 flex min-h-11 items-center justify-center font-medium text-brand hover:underline" href={whatsapp}>Ask on WhatsApp</a></aside>
    </div>
    {gallery !== null && <Modal title="Tour Gallery" close={() => setGallery(null)}><Photo name={tour.pictures[gallery]} alt={`Tour photo ${gallery + 1}`} className="max-h-[62vh] w-full rounded-lg bg-mist object-contain" eager />{tour.pictures.length > 1 && <div className="mt-2 flex items-center justify-between"><button className="grid size-11 place-items-center" aria-label="Previous photo" onClick={() => setGallery((gallery - 1 + tour.pictures.length) % tour.pictures.length)}><Chevron direction="left" /></button><p role="status">{gallery + 1} / {tour.pictures.length}</p><button className="grid size-11 place-items-center" aria-label="Next photo" onClick={() => setGallery((gallery + 1) % tour.pictures.length)}><Chevron direction="right" /></button></div>}</Modal>}
  </main>
}

function GreeceListing() {
  const [trip] = useState(() => new URLSearchParams(location.search))
  const [panel, setPanel] = useState(false)
  const [mobilePanel, setMobilePanel] = useState(false)
  const [sortModal, setSortModal] = useState(false)
  const [sort, setSort] = useState(0)
  const [tab, setTab] = useState('All Packages')
  const [list, setList] = useState(false)
  const [query, setQuery] = useState(trip.get('destination') ?? '')
  const [selection, setSelection] = useState<Selections>((): Selections => {
    switch (trip.get('experience')) {
      case 'journeys': return { Duration: ['2–6 Days', '7+ Days'] }
      case 'day': return { Duration: ['Half Day', 'Full Day'], 'Tour Type': ['Sightseeing', 'Cruise and Tour'] }
      case 'local': return { 'Tour Type': ['Local Food & Cuisine'] }
      default: return {}
    }
  })


  const [compare, setCompare] = useState(false)
  const [selected, setSelected] = useState<number[]>([])
  const [comparison, setComparison] = useState(false)

  const [support, setSupport] = useState('')
  const [notice, setNotice] = useState('')
  const listingRef = useRef<HTMLElement>(null)
  const categoriesRef = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!matchMedia('(min-width: 1025px)').matches || location.hash || window.scrollY > 0) return
    const frame = requestAnimationFrame(() => listingRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])
  const active = Object.entries(selection).flatMap(([key, options]) => options.map((label) => ({ key, label })))


  const searchTerm = query.trim()
  const count = active.length
  const setOption = (key: string, label: string) => setSelection((s) => {
    const a = s[key] ?? []
    return { ...s, [key]: a.includes(label) ? a.filter((x) => x !== label) : [...a, label] }
  })
  const reset = () => { setSelection({}); setQuery('') }
  const matches = (t: Tour, exclude?: string) => {
    const search = searchTerm.toLowerCase()
    return (!search || [t.name, t.description, ...t.places, ...t.types].some((x) => x.toLowerCase().includes(search))) &&
      groups.every((g) => { const values = selection[g.title] ?? []; return g.title === exclude || !values.length || (g.title === 'Must Include Places' ? values.every((v) => g.get(t).includes(v)) : values.some((v) => g.get(t).includes(v))) })
  }
  const baseResults = tours.filter((t) => matches(t))
  const inTab = (t: Tour, key: string) => key === 'All Packages' || t.types.includes(key)
  const visible = baseResults.filter((t) => inTab(t, tab)).sort((a, b) => sort === 1 ? a.price - b.price : sort === 2 ? b.price - a.price : sort === 3 ? a.hours - b.hours : sort === 4 ? b.hours - a.hours : a.id - b.id)

  const scrollCategories = (direction: number) => categoriesRef.current?.scrollBy({ left: direction * 250, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  const compareTours = selected.map((i) => tours[i])
  const toggleCompare = (id: number) => {
    if (selected.includes(id)) { setSelected(selected.filter((i) => i !== id)); setNotice('') }
    else if (selected.length < 3) { setSelected([...selected, id]); setNotice('') }
    else setNotice('You can compare up to 3 packages.')
  }
  const filters = (onApply: () => void) => <div className="rounded-b-lg border border-line bg-mist">
    <div className="flex items-center justify-between gap-2 border-b border-line px-4"><h3 className="font-semibold">Filters</h3><button className="min-h-11 font-medium text-brand hover:underline" onClick={reset}>Clear All</button></div>
    <div className="p-4"><input className={input} aria-label="Search packages" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
    {groups.map((group) => <FilterOptions key={group.title} group={group} selected={selection[group.title] ?? []} onToggle={setOption} candidates={tours.filter((t) => inTab(t, tab) && matches(t, group.title))} />)}
    <div className="p-4 max-md:sticky max-md:bottom-0 max-md:border-t max-md:border-line max-md:bg-white"><button className={`${blue} w-full`} onClick={onApply}>{mobilePanel ? `Show ${visible.length} ${visible.length === 1 ? 'tour' : 'tours'}` : 'Apply'}</button></div>
  </div>
  return <>
    <main>
      <Hero onSearch={(q) => { setQuery(q); setTab('All Packages'); listingRef.current?.scrollIntoView({ block: 'start' }) }} />
      <section id="packages" ref={listingRef} className={`${shell} pb-6`} aria-label="Greece tour packages">
        {(trip.get('date') || trip.get('travellers')) && <p className="mb-2 rounded-lg bg-mist p-3 text-[#464c5e]">Trip preferences: {[trip.get('date'), trip.get('travellers') && `${trip.get('travellers')} traveller(s)`].filter(Boolean).join(' · ')}. Dates and party size are not checked against live availability.</p>}
        <nav aria-label="Breadcrumb" className="flex min-h-[54px] items-center gap-2 text-sm font-medium text-brand"><a className="flex min-h-11 items-center" href="/#home">Home</a><Chevron direction="right" size={12} /><span aria-current="page" className="text-[#565e73]">Greece Tour Packages</span></nav>
        <div className="mt-[5px] mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 md:mb-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:gap-4"><h2 className="text-base font-bold md:text-[15px]" aria-live="polite">{visible.length} Greece {visible.length === 1 ? 'Tour' : 'Tours'}</h2><span className="text-sm font-medium text-[#565e73] md:flex md:h-11 md:items-center md:rounded-lg md:border md:border-[#edeef1] md:px-2.5">Local experts since 1989</span></div>
          <div className="hidden items-center gap-3 md:flex"><label className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold"><input className="size-5" type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} /> Compare</label><span className="h-6 border-l border-line" /><span className="grid size-9 place-items-center rounded-md bg-brand brightness-100 [&_svg]:brightness-0 [&_svg]:invert"><Icon name="switch-vertical" size={16} /></span><label className="flex items-center gap-1 whitespace-nowrap font-semibold">Sort by: <span className="relative flex items-center"><select aria-label="Sort by" className="min-h-11 max-w-[175px] appearance-none bg-white pr-6 font-medium" value={sort} onChange={(e) => setSort(+e.target.value)}>{sortOptions.map((label, i) => <option key={label} value={i}>{label}</option>)}</select><span className="pointer-events-none absolute right-0"><Chevron direction="down" size={15} /></span></span></label><span className="h-6 border-l border-line" />
            <div className="flex gap-1">{[['grid', 'Grid view', false], ['list', 'List view', true]].map(([icon, label, mode]) => <button key={String(icon)} aria-label={String(label)} aria-pressed={list === mode} onClick={() => setList(Boolean(mode))} className="grid size-9 place-items-center rounded-md text-[#565e73] hover:bg-mist aria-pressed:bg-brand aria-pressed:[&_svg]:brightness-0 aria-pressed:[&_svg]:invert"><Icon name={String(icon)} size={16} /></button>)}</div>
          </div>
        </div>
        <div className="sticky top-0 z-10 mb-6 grid min-w-0 gap-2 bg-white md:flex md:gap-4">
          <button onClick={() => setPanel(!panel)} aria-expanded={panel} aria-controls={panel ? 'desktop-filters' : undefined} className={`${blue} hidden min-h-[52px] shrink-0 justify-between text-lg font-semibold min-[768px]:inline-flex ${panel ? 'min-[768px]:w-[272px] min-[1440px]:w-[306px]' : 'w-[107px]'}`}>Filter {count > 0 && <span className="rounded-full bg-white px-1.5 text-xs text-brand">{count}</span>}<span className={panel ? 'rotate-180' : ''}><Icon name="srpchevron-right-double" /></span></button>
          <div className="grid grid-cols-2 gap-2 pt-2 md:hidden"><button aria-haspopup="dialog" className={`${blue} gap-1.5`} onClick={() => setMobilePanel(true)}><Icon name="filter-funnel" />Filters {count > 0 && <span className="rounded-full bg-white px-1.5 text-xs text-brand">{count}</span>}</button><button aria-haspopup="dialog" className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-3 font-semibold text-brand" onClick={() => setSortModal(true)}><Icon name="switch-vertical" size={16} />Sort by</button></div>
          <div className="flex min-w-0 flex-1 items-stretch rounded-lg border-b border-line bg-[#f6f7f9]">
            <button aria-label="Scroll categories left" className="hidden w-11 shrink-0 place-items-center text-[#aab1c2] hover:text-brand md:grid" onClick={() => scrollCategories(-1)}><Chevron direction="left" size={15} /></button>
            <div ref={categoriesRef} className="flex min-w-0 flex-1 items-stretch gap-3.5 overflow-x-auto overscroll-x-contain px-2 whitespace-nowrap md:px-0 md:[scrollbar-width:none]" aria-label="Package categories">
              {tabs.map((label) => <button key={label} type="button" aria-pressed={tab === label} onClick={() => setTab(label)} className={`min-h-11 shrink-0 border-b-[3px] px-0.5 text-sm font-semibold ${tab === label ? 'border-brand text-brand' : 'border-transparent hover:text-brand'}`}>{label} ({baseResults.filter((t) => inTab(t, label)).length})</button>)}
            </div>
            <button aria-label="Scroll categories right" className="hidden w-11 shrink-0 place-items-center text-[#aab1c2] hover:text-brand md:grid" onClick={() => scrollCategories(1)}><Chevron direction="right" size={15} /></button>
          </div>
        </div>
        {(!!count || searchTerm) && <div className="mb-3 flex flex-wrap items-center gap-2">{searchTerm && <button aria-label="Clear package search" className="flex min-h-11 max-w-full items-center gap-2 rounded-full bg-mist px-3 text-brand" onClick={() => setQuery('')}><span className="truncate">Search: {searchTerm}</span><Icon name="x" size={14} /></button>}{active.map(({ key, label }) => <button key={key + label} onClick={() => setOption(key, label)} className="flex min-h-11 items-center gap-2 rounded-full bg-mist px-3 text-brand" aria-label={`Remove ${label} filter`}>{label}<Icon name="x" size={14} /></button>)}<button className="min-h-11 px-2 text-brand underline" onClick={reset}>Clear All</button></div>}
        <div className={`grid min-w-0 gap-4 ${panel ? 'min-[1025px]:grid-cols-[272px_minmax(0,1fr)] min-[1440px]:grid-cols-[306px_minmax(0,1fr)]' : ''}`}>
          {panel && <aside id="desktop-filters" className="hidden min-w-0 md:block" aria-label="Filter sidebar"><div className="sticky top-16 max-h-[calc(100dvh-80px)] overflow-y-auto">{filters(() => listingRef.current?.scrollIntoView({ block: 'start' }))}</div></aside>}
          <div className={`grid min-w-0 gap-4 min-[1025px]:gap-6 ${list ? 'grid-cols-1' : panel ? 'grid-cols-1 min-[1025px]:grid-cols-2' : 'grid-cols-1 min-[768px]:grid-cols-2 min-[1025px]:grid-cols-3'}`}>
            {visible.map((t, i) => <Fragment key={t.id}>
              <TourCard tour={t} compare={compare} selected={selected.includes(t.id)} toggle={() => toggleCompare(t.id)} list={list} />
              {i === 4 && !count && !query && tab === 'All Packages' && <TripCard />}
            </Fragment>)}
            {!visible.length && <div className="col-span-full grid min-h-[300px] content-center justify-items-center gap-3 rounded-xl border border-line text-center"><h3 className="text-lg font-semibold">No packages found</h3><p>Try changing your filters to see more packages.</p><button className={blue} onClick={() => { reset(); setTab('All Packages') }}>Clear All</button></div>}
          </div>
        </div>
        <p className="mt-4 text-[#565e73]">Prices are starting rates in euros. No payment is required until hotel availability and final pricing are confirmed.</p>
      </section>
      <BelowListing onDestination={(name) => { reset(); setQuery(name); setTab("All Packages"); listingRef.current?.scrollIntoView({ block: "start" }) }} />
    </main>
    {!selected.length && <div className="fixed right-[2.4%] bottom-[3.5%] z-30 hidden flex-col gap-3 lg:flex">
      <a aria-label="Chat on WhatsApp" href={whatsapp} className="grid size-[58px] place-items-center rounded-full border border-[#b3b9c6] bg-white text-brand shadow"><Icon name="phone" size={25} /></a>
      <button aria-label="Travel help" onClick={() => setSupport('Travel help')} className="mt-2 grid size-[58px] place-items-center rounded-full border border-[#b3b9c6] bg-[#f4f9fc] shadow"><Photo name="assistant.webp" alt="" className="w-8 object-contain" /></button>
    </div>}
    {!!selected.length && <div className="fixed inset-x-0 bottom-[var(--mobile-nav-height)] z-30 max-h-[40dvh] overflow-y-auto border-t border-line bg-white shadow-[0_-4px_20px_#0002] md:bottom-0 md:pb-[env(safe-area-inset-bottom)]"><div className={`${shell} flex flex-wrap items-center gap-2 py-2`}>
      {compareTours.map((t) => <div key={t.id} className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-line p-1"><Photo name={t.pictures[0]} alt="" className="hidden h-10 w-16 rounded object-cover sm:block" /><span className="min-w-0 flex-1 truncate">{t.name}</span><button aria-label={`Remove ${t.name} from comparison`} onClick={() => toggleCompare(t.id)} className="grid size-11 shrink-0 place-items-center"><Icon name="x" size={16} /></button></div>)}
      <button className="min-h-11 px-2 text-brand" onClick={() => { setSelected([]); setNotice('') }}>Clear All</button>
      <button className={blue} onClick={() => selected.length >= 2 ? setComparison(true) : setNotice('Select at least 2 packages to compare.')}>Compare</button>
      {notice && <p role="status" className="w-full text-brand">{notice}</p>}
    </div></div>}
    {mobilePanel && <Modal title="Filter tours" close={() => setMobilePanel(false)} sheet>{filters(() => { setMobilePanel(false); listingRef.current?.scrollIntoView({ block: 'start' }) })}</Modal>}
    {support && <Modal title={support} close={() => setSupport('')}><p className="mb-4">Speak directly with our Athens-based travel team.</p><ContactLinks /></Modal>}
    {sortModal && <Modal title="Sort by" close={() => setSortModal(false)} sheet>{sortOptions.map((label, i) => <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2"><input type="radio" name="sort" checked={sort === i} onChange={() => { setSort(i); setSortModal(false) }} />{label}</label>)}</Modal>}
    {comparison && <Modal title="Compare Packages" close={() => setComparison(false)}><div className={`grid gap-4 ${compareTours.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>{compareTours.map((t) => <div key={t.id} className="min-w-0 space-y-2 break-words"><Photo name={t.pictures[0]} alt="" className="aspect-video w-full rounded object-cover" /><h3 className="font-semibold">{t.name}</h3><p>{t.duration}</p><p>From {money(t.price)}</p><p>{t.places.join(', ')}</p><a className={blue} href={tourDetailsHref(t)}>View Tour Details</a></div>)}</div></Modal>}

  </>
}
