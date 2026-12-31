import { Fragment, useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import reference from './reference.json'

const site = 'https://www.thomascook.in'
const asset = '/europe/'
const shell = 'mx-auto w-full max-w-[1320px] px-3 min-[1200px]:max-[1438px]:max-w-[1140px]'
const blue = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-4 font-medium text-white transition-colors hover:bg-[#fee900] hover:text-ink'
const input = 'min-h-11 w-full min-w-0 rounded-lg border border-line bg-white px-3 text-sm text-ink placeholder:text-[#565e73]'
const nav = [
  { label: 'Holidays', icon: 'holidays-01', href: '/holidays', menu: true },
  { label: 'Forex', icon: 'forex-01', href: '/foreign-exchange', menu: true },
  { label: 'Flights', icon: 'flight-01', href: '/flights' },
  { label: 'Hotels', icon: 'hotel-01', href: '/hotels' },
  { label: 'Cruise', icon: 'cruise-01', href: 'https://cruise.thomascook.in/' },
  { label: 'Customize Trip', icon: '', href: 'https://customize.thomascook.in/' },
  { label: 'More', icon: 'more-01', href: '/product-offers', menu: true },
]
const menus: Record<string, { title: string; links: string[][] }[]> = {
  Holidays: [
    { title: 'International', links: ['Europe', 'Japan', 'Bali', 'Singapore', 'Malaysia', 'Vietnam', 'Australia', 'Mauritius', 'Maldives', 'Turkey', 'Dubai', 'Thailand'].map((label) => [label, `/holidays/international-tour-packages/${label.toLowerCase()}-tour-packages`]) },
    { title: 'India & Around', links: [['Himachal', '/holidays/india-tour-packages/himachal-pradesh-tour-packages'], ['Bhutan', '/holidays/india-tour-packages/bhutan-tour-packages'], ['Char Dham', '/holidays/india-tour-packages/char-dham-tour-packages'], ['Kerala', '/holidays/india-tour-packages/kerala-tour-packages'], ['Goa', '/holidays/india-tour-packages/goa-tour-packages'], ['Kashmir', '/holidays/india-tour-packages/kashmir-tour-packages']] },
    { title: 'Pathfndr', links: [['Customize Trip', 'https://customize.thomascook.in/']] },
  ],
  Forex: [
    { title: 'Forex Services', links: [['Buy Forex', '/foreign-exchange/buy-forex-online'], ['Sell Forex', '/foreign-exchange/sell-forex-online'], ['Reload Card', '/foreign-exchange/reload-forex-card'], ['Send Money Abroad', '/remit-from-india'], ['Currency Converter', '/foreign-exchange/currency-converter/usd-to-inr']] },
    { title: 'Card Services', links: [['Borderless Travel Card', '/foreign-exchange/borderless-prepaid-multicurrency-card'], ['Study Buddy Card', '/study-buddy-card'], ['One Currency Card', '/foreign-exchange/one-currency-card']] },
    { title: 'Rate Card', links: [['Rate Card', '/foreign-exchange/forex-rate-card']] },
  ],
  More: [{ title: 'More', links: [['Eurail', '/eurail'], ['Gift cards', '/gift-cards'], ['Offers', '/product-offers'], ['Forex Offers', '/product-offers/forex-offers'], ['Flights & Hotels Offers', '/flight-hotel-offers'], ['Loyalty Points', 'https://edgerewards.thomascook.in/Login'], ['MICE', '/mice-travel/mice'], ['Careers', '/mycareer/career'], ['Blogs', '/blog/']] }],
}
const sortOptions = ['Select an option', 'Price Low to High', 'Price High to Low', 'Duration Low to High', 'Duration High to Low']
const months = Array.from({ length: 12 }, (_, i) => {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth() + i, 1).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
})
const inclusions = [['Flights', 'flights'], ['Hotels', 'hotel'], ['Sightseeing', 'camera'], ['Visa', 'visa'], ['Meal', 'meal'], ['Tour Manager', 'tourist']]
const cardInfo = [
  { days: 8, pictures: ['listing-paris.webp', 'blog-4.webp', 'switzerland.avif'], route: ['1N Amsterdam', '1N Brussels', '2N Paris', '3N Zurich'], places: ['Netherlands', 'Belgium', 'France', 'Switzerland'], rating: 4.2, reviews: '1.4k', original: 254118, saving: 14, tier: 'Standard', kind: 'Group Tour', tags: ['Most Booked'] },
  { days: 11, pictures: ['listing-swiss.webp', 'switzerland.avif', 'italy.avif', 'france.avif'], route: ['3N Paris', '1N Geneva', '2N Zurich', '1N Seefeld', '1N Vicenza', '2N Chianciano Terme'], places: ['France', 'Switzerland', 'Austria', 'Italy'], rating: 4.1, reviews: '1.5k', original: 344372, saving: 10, tier: 'Value', kind: 'Group Tour', tags: ['Recommended'] },
  { days: 15, pictures: ['listing-london.webp', 'italy.avif', 'france.avif', 'switzerland.avif'], route: ['2N London', '1N Amsterdam', '1N Rotterdam', '2N Paris', '3N Basel', '2N Seefeld', '1N Vicenza', '2N Italy'], places: ['United Kingdom', 'France', 'Netherlands', 'Switzerland', 'Austria', 'Italy'], rating: 4.1, reviews: '1.3k', original: 435538, saving: 8, tier: 'Value', kind: 'Customized Tour', tags: ['Most Booked'] },
  { days: 7, pictures: ['banner.jpg', 'switzerland.avif'], route: ['1N Vienna', '2N Budapest', '1N Bratislava', '2N Prague'], places: ['Austria', 'Hungary', 'Slovakia', 'Czech Republic'], rating: 4.5, reviews: '174', original: 220561, saving: 16, tier: 'Standard', kind: 'Group Tour', tags: ['Recommended'] },
  { days: 13, pictures: ['cruise.avif', 'france.avif'], route: ['London', 'Southampton', '3N Queen Mary Cruise', 'Edinburgh'], places: ['United Kingdom'], rating: 4.6, reviews: '125', original: 401600, saving: 9, tier: 'Premium', kind: 'Group Tour', tags: ['Cruise Stay Free'] },
]
const tours = reference.tours.map((p, id) => ({
  ...p, ...cardInfo[id], id, flight: id === 3 ? ['With Flights', 'Without Flights'] : ['With Flights'],
  cities: id === 3 ? ['Mumbai', 'Delhi', 'Joining Direct'] : ['Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Hyderabad'],
  types: id === 4 ? ['Premium'] : id === 2 ? ['Value', 'Premium'] : ['Standard', 'Value'],
  themes: id === 4 ? ['Cruise', 'Family'] : ['Family', 'Culture', 'Sightseeing'],
  months: months.filter((m) => /Apr|May|Jun|Jul|Aug|Sep/.test(m)),
}))
type Tour = typeof tours[number]
const europeDetailPath = '/holidays/international-tour-packages/europe-tour-packages/europe-for-all-summer-2027'
const europeDetailHref = `${europeDetailPath}?pkgId=PKG015619&packageClassId=0&destination=PKG015619_europe__1&destTag=Belgium&isNewPdp=true`
const officialEuropeHref = site + europeDetailHref
const eastDetailPath = '/holidays/international-tour-packages/europe-tour-packages/east-european-dhamaka-summer-2027'
const eastDetailHref = `${eastDetailPath}?pkgId=PKG015735&packageClassId=0&isNewPdp=true`
const officialEastHref = site + eastDetailHref
const tourDetailsHref = (tour: Tour) => tour.id === 0 ? europeDetailHref : tour.id === 3 ? eastDetailHref : tour.url
type Selections = Record<string, string[]>
type Bounds = [number, number]
const limits: { nights: Bounds; price: Bounds } = { nights: [6, 14], price: [185600, 400500] }
const durations = ['Upto 7 Nights', '8 Nights to 12 Nights', 'More than 12 Nights']
const budgets = ['Less than 150k', '150K to 3 Lakh', 'More than 3 Lakh']
const tabs = [['All Packages', 205], ['Group Tours', 96], ['Customised Tours', 109], ['Deal Available', 54], ['Recommended', 28], ['Most Booked', 16], ['Cruise Stay Free', 8]] as const
const rupees = (n: number) => n.toLocaleString('en-IN')
const cardPrice = (n: number) => rupees(n).replaceAll(',', ' ')
const absolute = (href: string) => href.startsWith('https://') ? href : site + href
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const byDuration = (t: Tour) => durations[t.days <= 8 ? 0 : t.days <= 13 ? 1 : 2]
const byBudget = (t: Tour) => budgets[t.price < 150000 ? 0 : t.price <= 300000 ? 1 : 2]

function Icon({ name, size = 20, sprite = 'ui' }: { name: string; size?: number; sprite?: string }) {
  return <svg aria-hidden="true" width={size} height={size} className="shrink-0"><use href={`${asset}${sprite}.svg#${name}`} /></svg>
}

function Chevron({ direction, size = 18 }: { direction: 'left' | 'right' | 'down'; size?: number }) {
  const path = direction === 'left' ? 'm14.5 4-8 8 8 8' : direction === 'right' ? 'm9.5 4 8 8-8 8' : 'm5 9 7 7 7-7'
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0"><path d={path} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function Photo({ name, alt, className = '', eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  const src = asset + name + (name.startsWith('listing-') ? '?v=1' : '')
  return <img key={name} src={src} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={(e) => {
    if (!e.currentTarget.src.endsWith('/banner.jpg')) e.currentTarget.src = asset + 'banner.jpg'
    else e.currentTarget.style.visibility = 'hidden'
  }} />
}

function Header() {
  const [menu, setMenu] = useState('')
  const [menuTab, setMenuTab] = useState(0)
  const navRef = useRef<HTMLElement>(null)
  const open = (name: string) => { if (name !== menu) { setMenu(name); setMenuTab(0) } }
  useEffect(() => {
    const closeOutside = (e: PointerEvent) => { if (e.target instanceof Node && !navRef.current?.contains(e.target)) setMenu('') }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])
  return <>
    <header className="hidden bg-white min-[1025px]:block">
      <div className={`${shell} flex h-9 items-center justify-end gap-4 text-xs text-[#464c5e]`}>
        <a href="tel:18002099100" className="flex items-center gap-1 hover:text-brand"><Icon name="phone" size={15} /> 1800-2099-100</a><a href={site + '/contact-us'}>Contact Us</a><a href="https://stores.thomascook.in/">Stores</a>
        <details className="group relative z-30"><summary className="flex cursor-pointer items-center gap-1">EN <Icon name="chevron-down" size={15} /></summary><div className="absolute right-0 top-full min-w-28 rounded-lg border border-line bg-white shadow"><a className="block p-3 hover:bg-mist" href="?lang=en">English</a><a className="block p-3 hover:bg-mist" href={site + '/?lang=hi'} lang="hi">हिन्दी</a></div></details>
      </div>
      <div className="border-y border-[#edeef1]">
        <div className={`${shell} flex min-h-[54px] items-center justify-between gap-4`}>
          <a href={site} className="flex min-h-11 items-center"><img src={asset + 'logo.png'} alt="Thomas Cook" className="w-[170px] min-[1440px]:w-[202px]" /></a>
          <nav ref={navRef} aria-label="Main navigation" className="flex items-center gap-3 min-[1440px]:gap-5" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu('') }} onKeyDown={(e) => { if (e.key === 'Escape' && menu) { navRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus(); setMenu('') } }}>
            {nav.map((item) => {
              const cls = `relative flex min-h-[52px] items-center gap-1.5 whitespace-nowrap font-medium hover:text-brand ${item.label === 'Holidays' || menu === item.label ? 'text-brand' : 'text-[#565e73]'}`
              const content = <>{item.icon ? <Icon name={item.icon} sprite="icons" size={25} /> : <><img className="size-7" src={asset + 'custom.png'} alt="" /><span className="absolute top-0 right-0 rounded-sm bg-[#fee900] px-1 text-xs text-ink">NEW</span></>} {item.label}{item.menu && <Icon name="chevron-down" size={14} />}</>
              const expanded = menu === item.label
              const sections = menus[item.label]
              return <div key={item.label} className="relative" onPointerEnter={(e) => { if (e.pointerType === 'mouse') open(item.menu ? item.label : '') }} onPointerLeave={(e) => { if (e.pointerType === 'mouse' && !e.currentTarget.contains(document.activeElement)) setMenu((current) => current === item.label ? '' : current) }}>
                {item.menu ? <button className={cls} aria-expanded={expanded} aria-controls={`nav-${item.label}`} onClick={() => expanded ? setMenu('') : open(item.label)}>{content}</button> : <a className={cls} href={absolute(item.href)}>{content}</a>}
                {sections && <div hidden={!expanded} id={`nav-${item.label}`} className={`absolute top-full z-30 overflow-hidden rounded-xl border border-line bg-white shadow-lg ${sections.length > 1 ? 'left-0 w-[470px]' : 'right-0 w-56'}`}>
                  {sections.length > 1 && <div className="flex gap-3 border-b border-line bg-mist px-3">{sections.map((section, index) => <button key={section.title} aria-pressed={menuTab === index} onClick={() => setMenuTab(index)} className={`min-h-11 border-b-2 px-2 font-medium ${menuTab === index ? 'border-brand text-brand' : 'border-transparent'}`}>{section.title}</button>)}</div>}
                  <div className={`grid gap-1 p-2 ${sections.length > 1 ? 'grid-cols-2' : ''}`}>{(sections[expanded ? menuTab : 0]?.links ?? []).map(([label, href]) => <a key={label} href={absolute(href)} className="flex min-h-11 items-center rounded px-3 hover:bg-mist hover:text-brand">{label}</a>)}</div>
                </div>}
              </div>
            })}
          </nav>
          <a href={site + '/MyAccount/my-bookings.html'} className="flex min-h-10 items-center gap-1 rounded-full border border-brand px-4 font-medium text-brand hover:bg-mist">Login <Icon name="log-in" sprite="icons" /></a>
        </div>
      </div>
    </header>
    <div className="border-b border-[#edeef1] bg-white px-3 md:hidden"><a href={site + '/holidays'} className="flex min-h-12 items-center gap-2 font-medium"><Icon name="arrow-left" size={24} /> Holiday Search</a></div>
  </>
}

function Hero({ onSearch }: { onSearch: (value: string) => void }) {
  const [value, setValue] = useState('')
  const [open, setOpen] = useState(false)
  const options = ['Europe', 'Switzerland', 'France', 'Italy', 'Dubai', 'Japan', 'Bali'].filter((x) => !value || x.toLowerCase().includes(value.toLowerCase()))
  return <section className="relative isolate h-[178px] bg-[#35475b] min-[768px]:mt-2 min-[768px]:h-[270px] min-[1440px]:h-[350px]">
    <Photo name="banner.jpg" alt="" eager className="absolute inset-0 -z-20 size-full object-cover object-center" />
    <div className="absolute inset-0 -z-10 bg-black/60" />
    <h1 className="absolute top-[35%] w-full -translate-y-1/2 text-center font-heading text-[20px] font-semibold text-white min-[768px]:top-[45%] min-[768px]:text-[42px] min-[1440px]:text-[56px]">Europe Tour Packages</h1>
    <div className="absolute top-[75%] left-1/2 z-10 w-[270px] -translate-x-1/2 -translate-y-1/2 min-[768px]:top-[69%] min-[768px]:w-[499px] min-[1440px]:w-[599px]" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }} onKeyDown={(e) => { if (e.key === 'Escape') { e.currentTarget.querySelector('input')?.focus(); setOpen(false) } }}>
      <form role="search" onSubmit={(e) => { e.preventDefault(); onSearch(value.trim().toLowerCase() === 'europe' ? '' : value); setOpen(false) }} className="relative">
        <input aria-label="Search destinations or packages" value={value} onChange={(e) => { setValue(e.target.value); setOpen(true) }} onFocus={() => setOpen(true)} placeholder="Search “Dubai”" className="h-11 w-full rounded-full bg-white pr-14 pl-11 text-ink shadow min-[768px]:h-[52px] min-[768px]:pl-5 min-[1440px]:h-[66px] min-[1440px]:text-lg" />
        <button aria-label="Search" className="absolute inset-y-0 left-0 my-auto flex size-11 items-center justify-center rounded-full min-[768px]:right-1 min-[768px]:left-auto min-[768px]:bg-brand min-[768px]:text-white min-[1440px]:size-14"><Icon name="search" size={21} /></button>
      </form>
      {open && <div className="absolute top-full mt-2 w-full rounded-xl border border-line bg-white p-3 shadow-lg">
        <div className="flex items-center justify-between"><strong>{value ? 'Destinations' : 'Most Searched International Destinations'}</strong><button aria-label="Close suggestions" onClick={() => setOpen(false)} className="grid size-11 place-items-center"><Icon name="x" /></button></div>
        {options.length ? options.map((x) => <a key={x} onClick={x === 'Europe' ? (e) => { e.preventDefault(); onSearch(''); setOpen(false) } : undefined} href={`${site}/holidays/international-tour-packages/${slug(x)}-tour-packages`} className="flex min-h-11 items-center justify-between rounded px-2 hover:bg-mist">{x}<Icon name="chevron-right" size={16} /></a>) : <p>No matching destinations. Search to filter the listed packages.</p>}
      </div>}
    </div>
  </section>
}

function Modal({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => dialog?.close() }, [])
  return <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); close() }} onClick={(e) => { if (e.target === e.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-24px)] max-w-[960px] overflow-auto rounded-2xl border border-line bg-white p-0 text-ink shadow-xl backdrop:bg-black/50">
    <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-white px-4 py-2"><h2 className="text-lg font-semibold">{title}</h2><button className="grid size-11 place-items-center rounded-full hover:bg-mist" aria-label="Close dialog" onClick={close}><Icon name="x" size={22} /></button></div>
    <div className="p-4">{children}</div>
  </dialog>
}

type FilterGroup = { title: string; options: string[]; get: (t: Tour) => string[]; search?: boolean }
const groups: FilterGroup[] = [
  { title: 'Flight', options: ['With Flights', 'Without Flights'], get: (t) => t.flight },
  { title: 'Departure City', options: [...new Set(tours.flatMap((t) => t.cities))], get: (t) => t.cities, search: true },
  { title: 'Month of Travel', options: months, get: (t) => t.months },
  { title: 'Duration', options: durations, get: (t) => [byDuration(t)] },
  { title: 'Budget per person', options: budgets, get: (t) => [byBudget(t)] },
  { title: 'Tour Type', options: ['Standard', 'Value', 'Premium'], get: (t) => t.types },
  { title: 'Must Include Places', options: [...new Set(tours.flatMap((t) => t.places))], get: (t) => t.places, search: true },
  { title: 'Themes', options: [...new Set(tours.flatMap((t) => t.themes))], get: (t) => t.themes, search: true },
]

function Range({ name, value, minmax, change, format }: { name: string; value: Bounds; minmax: Bounds; change: (b: Bounds) => void; format: (n: number) => string }) {
  const [min, max] = minmax
  const pct = (v: number) => `${100 * (v - min) / (max - min)}%`
  return <div className="py-1">
    <div className="relative flex h-11 items-center">
      <div className="absolute h-1 w-full rounded-full" style={{ background: `linear-gradient(to right,#d7dae0 ${pct(value[0])},#0f4ca4 ${pct(value[0])},#0f4ca4 ${pct(value[1])},#d7dae0 ${pct(value[1])})` }} />
      <input className="range-thumb pointer-events-none absolute w-full appearance-none bg-transparent" aria-label={`Minimum ${name}`} type="range" min={min} max={max} value={value[0]} step={name === 'price' ? 100 : 1} onChange={(e) => change([Math.min(+e.target.value, value[1]), value[1]])} />
      <input className="range-thumb pointer-events-none absolute w-full appearance-none bg-transparent" aria-label={`Maximum ${name}`} type="range" min={min} max={max} value={value[1]} step={name === 'price' ? 100 : 1} onChange={(e) => change([value[0], Math.max(+e.target.value, value[0])])} />
    </div>
    <div className="flex justify-between gap-1"><span className="rounded border border-line bg-white px-2 py-1">{format(value[0])}</span><span className="rounded border border-line bg-white px-2 py-1">{format(value[1])}</span></div>
  </div>
}

function FilterOptions({ group, selected, onToggle, children }: { group: FilterGroup; selected: string[]; onToggle: (title: string, value: string) => void; children?: ReactNode }) {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(group.title !== 'Month of Travel')
  return <details open={expanded} onToggle={(e) => setExpanded(e.currentTarget.open)} className="group border-b border-line px-4 py-1">
    <summary className="flex min-h-11 cursor-pointer items-center justify-between font-semibold">{group.title}<span className="group-open:rotate-180"><Icon name="chevron-down-black" /></span></summary>
    {group.search && <input aria-label={`Search ${group.title.toLowerCase()}`} value={query} onChange={(e) => setQuery(e.target.value)} className={input} placeholder="Search" />}
    <div className="max-h-48 overflow-y-auto">{group.options.filter((opt) => opt.toLowerCase().includes(query.toLowerCase())).map((opt) => <label key={opt} className="flex min-h-11 cursor-pointer items-center gap-2">
      <input type="checkbox" checked={selected.includes(opt)} onChange={() => onToggle(group.title, opt)} /><span>{opt} <span className="text-[#565e73]">({tours.filter((t) => group.get(t).includes(opt)).length})</span></span>
    </label>)}</div>
    {children}
  </details>
}

function TourCard({ tour, compare, selected, toggle, show, list }: { tour: Tour; compare: boolean; selected: boolean; toggle: () => void; show: (name: string) => void; list: boolean }) {
  const [image, setImage] = useState(0)
  const [wish, setWish] = useState(false)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const move = (step: number) => setImage((i) => (i + step + tour.pictures.length) % tour.pictures.length)
  const badge = 'rounded border border-[#edeef1] bg-[#f6f7f9] px-2 py-1 font-semibold text-brand'
  return <article className={`group flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-line bg-white p-4 ${list ? 'lg:flex-row' : ''}`}>
    <div className={`relative h-48 shrink-0 touch-pan-y overflow-hidden rounded-lg bg-[#dce9f5] ${list ? 'lg:h-[230px] lg:w-[33%] lg:max-w-[360px]' : 'w-full'}`} onTouchStart={(e) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }} onTouchEnd={(e) => { if (!touchStart.current) return; const dx = e.changedTouches[0].clientX - touchStart.current.x; const dy = e.changedTouches[0].clientY - touchStart.current.y; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1); touchStart.current = null }}>
      <Photo name={tour.pictures[image]} alt={`Destination scenery for ${tour.name}`} className="size-full object-cover" eager={tour.id < 3} />
      <span className="absolute top-3 left-0 flex h-8 items-center gap-2 rounded-r-full bg-[#ff7900] px-2.5 font-semibold text-white"><Icon name="Deal-Available" sprite="tags" size={14} />Deal Available</span>
      <button type="button" aria-label={wish ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={wish} onClick={() => setWish(!wish)} className={`absolute top-1 right-1 grid size-11 place-items-center rounded-full bg-black/60 text-white ${wish ? '' : 'opacity-0 focus:opacity-100 group-hover:opacity-100'}`}><span className="text-[22px]" aria-hidden="true">{wish ? '♥' : '♡'}</span></button>
      <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className="absolute top-1/2 left-0 grid size-12 -translate-y-1/2 place-items-center rounded-full"><span className={`grid size-7 place-items-center rounded-full bg-white shadow ${image === 0 ? 'text-[#858585]' : 'text-black'}`}><Chevron direction="left" size={18} /></span></button>
      <button type="button" aria-label="Next photo" onClick={() => move(1)} className="absolute top-1/2 right-0 grid size-12 -translate-y-1/2 place-items-center rounded-full"><span className="grid size-7 place-items-center rounded-full bg-white text-black shadow"><Chevron direction="right" size={18} /></span></button>
      <label className={`absolute right-2 bottom-2 flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-3 text-sm transition-opacity ${compare || selected ? 'opacity-100' : 'md:opacity-0 md:focus-within:opacity-100 md:group-hover:opacity-100'}`}><input type="checkbox" aria-label={`Add ${tour.name} to Compare`} checked={selected} onChange={toggle} /> Add to Compare</label>
    </div>
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex min-h-[30px] flex-wrap items-center gap-2 text-xs">
        <span className={badge}>{tour.days - 1}N/{tour.days}D</span><span className={badge}>{tour.kind}</span><span className={badge}>{tour.tier}</span>
        <span className="ml-auto flex items-center gap-1 text-sm"><Icon name="star" sprite="tags" size={14} /><b>{tour.rating.toFixed(1)}</b><span className="text-[#565e73]">({tour.reviews})</span></span>
      </div>
      <h3 className="mt-4 min-h-10 text-sm leading-5 font-semibold"><a href={tourDetailsHref(tour)} className="hover:text-brand hover:underline">{tour.name.replace(' - ', ' – ')}</a></h3>
      <p className="mt-2 min-h-14 text-sm leading-[26px] font-medium text-[#565e73]" title={tour.route.join(' • ')}>{tour.route.slice(0, 7).map((stop, i) => <span className="inline-block" key={stop}>{stop}{i < Math.min(tour.route.length, 7) - 1 && <span className="mx-1.5 text-[#aab1c2]" aria-hidden="true">•</span>}</span>)}{tour.route.length > 7 && <span className="ml-1.5 font-semibold text-brand">+{tour.route.length - 7}</span>}</p>
      <div className="mt-2 grid grid-cols-6 items-start gap-y-2 pb-4 min-[1440px]:gap-x-2">{inclusions.map(([label, icon]) => <button type="button" key={label} aria-label={label} onClick={() => show(label)} className="flex min-h-[52px] min-w-0 flex-col items-center justify-start gap-0.5 rounded text-center text-[10px] leading-[11px] font-medium text-[#464c5e] hover:bg-mist hover:text-brand"><Icon name={icon} sprite="icons" size={27} /><span className={label === 'Tour Manager' ? 'max-w-11' : ''}>{label}</span></button>)}</div>
      <div className="mt-auto flex min-w-0 flex-wrap items-end justify-between gap-x-1 gap-y-1 border-t border-dashed border-line pt-[6px] pb-1">
        <div><div className="flex items-center gap-2 text-sm font-medium"><s>₹ {cardPrice(tour.original)}</s><span className="rounded bg-linear-to-r from-[#f24d0a] to-[#ff7928] px-2 py-1 text-[10px] font-semibold text-white">{tour.saving}% OFF</span></div><div className="mt-1 flex flex-wrap items-baseline gap-x-1"><strong className="text-lg">₹ {cardPrice(tour.price)}</strong><span className="text-[10px] font-medium text-[#363a44]">Starting price per adult</span></div></div>
        <a className="ml-auto inline-flex min-h-10 shrink-0 items-center justify-center rounded-full bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#fee900] hover:text-ink" href={tourDetailsHref(tour)}>View Details</a>
      </div>
    </div>
  </article>
}

function HelpForm() {
  const [sent, setSent] = useState(false)
  return <section className="col-span-full rounded-xl border border-[#d1e9ff] bg-linear-[225deg,#286ecc,#1755c3] p-4 text-white md:p-6">
    <h2 className="text-xl font-semibold">Let us Help you Decide</h2>
    <p className="mt-1">Plan your trip with travel experts for perfectly designed packages.</p>
    {sent ? <p role="status" className="mt-4">Preview only — your enquiry was not sent. Call <a className="underline" href="tel:18002099100">1800-2099-100</a> to speak to Thomas Cook.</p> : <form className="mt-4" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]"><input className={input} aria-label="Enter Name" placeholder="Enter Name" required /><input className={input} aria-label="Mobile No." placeholder="Mobile No." type="tel" pattern="[0-9+ ()-]{7,18}" required /><input className={input} aria-label="Enter Mail ID" placeholder="Enter Mail ID" type="email" required /><button className="min-h-11 rounded-lg bg-[#fee900] px-6 font-medium text-ink hover:bg-white">Submit</button></div>
      <label className="mt-2 flex min-h-11 items-center gap-2"><input type="checkbox" required defaultChecked /><span>I accept the <a className="underline" href={site + '/privacy-policy'}>Privacy Policy</a> and authorize Thomas Cook and Group of Companies to contact me with details.</span></label>
    </form>}
  </section>
}

function TripCard() {
  return <a className="group relative isolate flex min-h-[420px] flex-col overflow-hidden rounded-xl bg-linear-to-t from-[#fcebd0] to-[#f1bb37] text-ink" href="https://customize.thomascook.in/">
    <div className="relative z-10 px-5 pt-5 pb-2">
      <h2 className="max-w-58 text-xl leading-snug font-semibold">Build your own trip in just 10 minutes!</h2>
      <span className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-3 font-medium transition-colors group-hover:text-brand">Read More <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18 18 6M8 6h10v10" /></svg></span>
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

function BelowListing() {
  const [faq, setFaq] = useState<number | null>(0)
  const [all, setAll] = useState(false)
  const [guide, setGuide] = useState(false)
  const [topic, setTopic] = useState(1)
  const [footer, setFooter] = useState(0)
  const [subscribed, setSubscribed] = useState(false)
  const blogsRef = useRef<HTMLDivElement>(null)
  const scrollBlogs = (direction: number) => {
    const row = blogsRef.current
    if (row) row.scrollBy({ left: direction * ((row.firstElementChild?.getBoundingClientRect().width ?? 300) + 16), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const footerTabs = ['About Us', 'International Holidays', 'India Holidays', 'Foreign Exchange', 'Travel Blogs', 'Investor Relations']
  return <>
    <section className={`${shell} py-10`}><div className="mx-auto max-w-[1080px]">
      <h2 className="mb-6 text-center text-2xl font-semibold">Frequently Asked Questions</h2>
      <div className="grid gap-2">{reference.faq.slice(0, all ? undefined : 5).map(([question, answer], i) => <article key={question} className={`overflow-hidden rounded-lg border shadow-sm ${faq === i ? 'border-transparent bg-linear-[225deg,#286ecc,#1755c3] text-white shadow-lg' : 'border-[#edeef1] bg-white'}`}>
        <h3><button className={`flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left ${faq === i ? 'font-semibold' : 'font-medium hover:bg-mist'}`} onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i} aria-controls={`answer-${i}`}>{question}<span aria-hidden="true">{faq === i ? '−' : '+'}</span></button></h3>
        <p id={`answer-${i}`} hidden={faq !== i} className="px-4 pb-4">{answer}</p>
      </article>)}</div>
      <button className={`${blue} mx-auto mt-5 flex w-fit`} onClick={() => { if (all && faq !== null && faq >= 5) setFaq(0); setAll(!all) }}>{all ? 'Show Less' : 'Show More'}</button>
    </div></section>
    <section className={`${shell} mb-10`}>
      <div className="mb-3 flex items-center justify-between gap-2"><h2 className="text-2xl font-semibold">Our Travel Blogs</h2><div className="flex gap-2"><button aria-label="Previous travel blog" onClick={() => scrollBlogs(-1)} className="grid size-11 place-items-center rounded-full border border-line hover:bg-mist"><Icon name="chevron-left" /></button><button aria-label="Next travel blog" onClick={() => scrollBlogs(1)} className="grid size-11 place-items-center rounded-full border border-line hover:bg-mist"><Icon name="chevron-right" /></button></div></div>
      <div ref={blogsRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none]">{reference.blog.map((post) => <article key={post.url} className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-line md:w-[calc((100%-32px)/3)]"><a href={post.url} aria-label={post.title}><Photo name={post.image} alt="" className="aspect-[2/1] w-full bg-mist object-cover" /></a><div className="flex flex-1 flex-col justify-between gap-2 p-4"><a href={post.url} className="font-semibold hover:text-brand">{post.title}</a><div className="flex flex-wrap items-center justify-between gap-1 text-[#464c5e]"><span>{post.date}</span><a href={post.url} className="flex min-h-11 items-center gap-1 font-medium text-brand hover:underline">Read More <Icon name="arrow-narrow-up-right" sprite="icons" size={16} /></a></div></div></article>)}</div>
      <a className={`${blue} mx-auto mt-5 flex w-fit`} href={site + '/blog/international-holidays/europe/'}>View All <Icon name="arrow-narrow-up-right" sprite="icons" size={16} /></a>
    </section>
    <section className={`${shell} space-y-5 pb-10`} aria-label="Europe travel guide">
      <div className="space-y-2 leading-6 text-[#464c5e]">
        {reference.guide.slice(0, guide ? undefined : 1).map(([tag, text], i) => <Fragment key={i}>
          {tag === 'h2' ? <><h2 className="pt-4 text-xl font-semibold text-ink">{text}</h2>{i === 4 && <div className="overflow-x-auto"><table className="w-full border-collapse text-left"><thead className="bg-brand text-white"><tr>{['Tour Packages Name', 'Duration', 'Price'].map((label) => <th key={label} className="p-3">{label}</th>)}</tr></thead><tbody>{tours.map((t) => <tr key={t.id} className="border border-line"><td className="p-3"><a className="text-brand underline" href={t.url}>{t.name}</a></td><td className="p-3">{t.days - 1} Nights {t.days} Days</td><td className="p-3">₹ {rupees(t.price)}</td></tr>)}</tbody></table></div>}</> : tag === 'h3' || tag === 'h4' ? <h3 className="pt-2 font-semibold text-ink">{text}</h3> : Array.isArray(text) ? <ul className="list-disc pl-5">{text.map((line, n) => <li key={n}>{line}</li>)}</ul> : <p>{text}</p>}
        </Fragment>)}
        <button className="min-h-11 font-semibold text-brand hover:underline" onClick={() => setGuide(!guide)} aria-expanded={guide}>{guide ? 'Read Less' : 'Read More'}</button>
      </div>
      <div className="grid rounded-lg border border-line md:grid-cols-[320px_1fr]">
        <div className="max-h-[355px] overflow-y-auto bg-[#f8f9fa]">{reference.seo.map(([label], i) => <button key={String(label)} onClick={() => setTopic(i)} aria-pressed={topic === i} className={`block min-h-11 w-full border-b border-line px-4 text-left ${topic === i ? 'bg-brand font-medium text-white' : 'hover:bg-mist'}`}>{label}</button>)}</div>
        <div className="flex max-h-[355px] flex-wrap content-start gap-2 overflow-auto p-4">{(reference.seo[topic][1] as string[][]).map(([label, href]) => <a key={href + label} href={href} className="flex min-h-11 items-center rounded border border-line px-3 hover:bg-mist hover:text-brand">{label}</a>)}</div>
      </div>
    </section>
    <section className={`${shell} mb-8`}><div className="relative isolate overflow-hidden rounded-2xl bg-[#eff8ff] px-5 py-8 text-center">
      <Photo name="newsletter.avif" alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-40" /><h2 className="text-2xl font-semibold">Stay in the Loop!</h2>
      <p className="mt-1">Be the first to know about exclusive travel deals, exciting destinations, and special offers!</p>
      <form className="mx-auto mt-4 flex max-w-md gap-2" onSubmit={(e: FormEvent<HTMLFormElement>) => { e.preventDefault(); setSubscribed(true) }}><input className={input} type="email" aria-label="Email address for newsletter" placeholder="Enter your email" required /><button className={blue}>Subscribe</button></form>
      {subscribed && <p role="status" className="mt-2">Preview only — no subscription was created.</p>}
    </div></section>
    <footer className="bg-[#f6f7f9] py-8"><div className={shell}>
      <div aria-label="Footer categories" className="flex flex-wrap gap-x-4 border-b border-line">{footerTabs.map((label, i) => <button key={label} aria-pressed={footer === i} onClick={() => setFooter(i)} className={`min-h-11 border-b-2 px-2 font-medium ${footer === i ? 'border-brand text-brand' : 'border-transparent'}`}>{label}</button>)}</div>
      <div className="grid gap-4 py-6 sm:grid-cols-3 lg:grid-cols-6">{reference.footer[footer].map((group) => <div key={group.title}><h3 className="mb-2 font-semibold">{group.title}</h3>{group.links.map(([label, href]) => <a key={label + href} className="flex min-h-11 items-center leading-5 text-[#464c5e] hover:text-brand hover:underline" href={href}>{label}</a>)}</div>)}</div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><a href={site}><img src={asset + 'logo.png'} alt="Thomas Cook" width="170" /></a><span>© {new Date().getFullYear()} Thomas Cook (India) Ltd.</span><a href={site + '/privacy-policy'} className="text-brand hover:underline">Privacy Policy</a></div>
    </div></footer>
  </>
}

const detailTabs = ['Itinerary', 'Inclusions', 'Summary', 'Highlights'] as const

function EuropePackageDetail() {
  const tour = tours[0]
  const [activeTab, setActiveTab] = useState<typeof detailTabs[number]>('Itinerary')
  const [gallery, setGallery] = useState<number | null>(null)
  const [saved, setSaved] = useState(false)
  const images = [['listing-paris.webp', 'The Eiffel Tower at sunset'], ['listing-swiss.webp', 'Swiss lakeside scenery'], ['blog-4.webp', 'Paris cityscape']]
  const shift = (step: number) => setGallery((n) => n === null ? null : (n + step + images.length) % images.length)
  useEffect(() => { document.title = 'Europe for All – Summer 2027 | Thomas Cook' }, [])

  return <>
    <Header />
    <main className={`${shell} pb-12`}>
      <nav aria-label="Breadcrumb" className="flex min-h-12 items-center gap-2 overflow-x-auto whitespace-nowrap text-xs font-medium text-brand [scrollbar-width:none]">
        <a href="/" className="hover:underline">Europe Tour Packages</a><Chevron direction="right" size={12} /><span aria-current="page" className="text-[#565e73]">Europe for All – Summer 2027</span>
      </nav>
      <div className="grid grid-cols-2 gap-2 md:h-[380px] md:grid-cols-[2fr_1fr] md:grid-rows-2 md:gap-4" aria-label="Destination gallery">
        {images.map(([image, label], index) => <button key={image} type="button" aria-label={`View photo: ${label}`} onClick={() => setGallery(index)} className={`relative overflow-hidden rounded-lg bg-mist ${index === 0 ? 'col-span-2 h-[225px] md:col-span-1 md:row-span-2 md:h-full' : 'h-24 md:h-full'}`}>
          <Photo name={image} alt={label} className="size-full object-cover" eager />
          {index === 2 && <span className="absolute right-2 bottom-2 rounded-md border border-line bg-white px-3 py-2 text-xs font-medium md:text-sm">View Gallery</span>}
        </button>)}
      </div>
      <section className="my-6 rounded-xl border border-line bg-white p-4 md:p-6" aria-labelledby="package-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">{[`${tour.days - 1}N/${tour.days}D`, tour.kind, tour.tier].map((label) => <span key={label} className="rounded border border-[#edeef1] bg-[#f6f7f9] px-2 py-1 text-xs font-semibold text-brand">{label}</span>)}</div>
          <span className="flex items-center gap-1.5"><Icon name="star" sprite="tags" size={15} /><b>{tour.rating.toFixed(1)}</b> <span className="text-[#565e73]">{tour.reviews} Reviews</span></span>
        </div>
        <h1 id="package-title" className="mt-3 text-2xl font-semibold md:text-3xl">Europe for All – Summer 2027</h1>
        <p className="mt-2 font-medium text-[#565e73]">{tour.route.join(' • ')}</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#edeef1] pt-3">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">{inclusions.map(([label, icon]) => <li key={label} className="flex items-center gap-1.5"><Icon name={icon} sprite="icons" size={24} />{label}</li>)}</ul>
          <button type="button" aria-pressed={saved} className="min-h-11 rounded-full bg-[#f6f7f9] px-3 text-brand" onClick={() => setSaved(!saved)}><span aria-hidden="true">{saved ? '♥' : '♡'}</span> {saved ? 'Added to Wishlist' : 'Add to Wishlist'}</button>
        </div>
      </section>
      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_350px]">
        <section className="min-w-0 rounded-xl border border-line bg-white">
          <nav aria-label="Package information" className="flex flex-wrap gap-x-3 border-b border-line px-4 md:px-6">
            {detailTabs.map((label) => <button type="button" key={label} aria-pressed={activeTab === label} aria-controls="package-panel" className={`min-h-12 border-b-[3px] px-1 font-medium ${activeTab === label ? 'border-brand text-brand' : 'border-transparent hover:text-brand'}`} onClick={() => setActiveTab(label)}>{label}</button>)}
          </nav>
          <div id="package-panel" className="p-4 md:p-6">
            <h2 className="mb-4 text-xl font-semibold">{activeTab}</h2>
            {activeTab === 'Itinerary' && <><ol className="grid gap-2">{tour.route.map((stop, i) => <li key={stop} className="flex items-center gap-3 rounded-lg border border-line px-3 py-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-mist text-xs font-semibold text-brand">{i + 1}</span><span className="font-medium">{stop}</span></li>)}</ol><p className="mt-4 text-[#565e73]">See the official package for the full day-by-day itinerary and departure dates.</p></>}
            {activeTab === 'Inclusions' && <><ul className="grid gap-2 sm:grid-cols-2">{inclusions.map(([label, icon]) => <li key={label} className="flex items-center gap-2 rounded-lg border border-line px-3 py-3"><Icon name={icon} sprite="icons" size={24} />{label}</li>)}</ul><p className="mt-4 text-[#565e73]">Inclusions and exclusions may vary by departure. Confirm them on Thomas Cook before booking.</p></>}
            {activeTab === 'Summary' && <dl className="grid gap-3 text-[#565e73]"><div><dt className="font-semibold text-ink">Duration</dt><dd>7 nights / 8 days</dd></div><div><dt className="font-semibold text-ink">Tour type</dt><dd>{tour.kind} · {tour.tier}</dd></div><div><dt className="font-semibold text-ink">Destinations</dt><dd>{tour.places.join(', ')}</dd></div></dl>}
            {activeTab === 'Highlights' && <ul className="list-disc space-y-2 pl-5">{tour.route.map((stop) => <li key={stop}>{stop.slice(3)}</li>)}</ul>}
            <a className="mt-4 inline-flex min-h-11 items-center gap-1 font-medium text-brand hover:underline" href={officialEuropeHref}>See full package on Thomas Cook <Chevron direction="right" size={14} /></a>
          </div>
        </section>
        <aside className="rounded-xl border border-line bg-white p-4 shadow-sm md:sticky md:top-4 md:p-5" aria-label="Package price and booking">
          <div className="flex items-center gap-2"><s className="text-[#565e73]">₹ {cardPrice(tour.original)}</s><span className="rounded bg-[#e9520b] px-2 py-1 text-xs font-semibold text-white">{tour.saving}% OFF</span></div>
          <p className="mt-2 text-2xl font-bold">₹ {cardPrice(tour.price)}</p>
          <p className="text-[#565e73]">Starting price per adult</p>
          <a className={`${blue} mt-4 w-full`} href={officialEuropeHref}>Book Online</a>
          <p className="mt-3 text-[#565e73]">Reference price. Check current fares, dates and availability on Thomas Cook.</p>
        </aside>
      </div>
    </main>
    {gallery !== null && <Modal title="Destination Gallery" close={() => setGallery(null)}><Photo name={images[gallery][0]} alt={images[gallery][1]} className="max-h-[62vh] w-full rounded-lg bg-mist object-contain" eager /><div className="mt-2 flex items-center justify-between"><button aria-label="Previous photo" className="grid size-11 place-items-center rounded-full hover:bg-mist" onClick={() => shift(-1)}><Chevron direction="left" /></button><p role="status">{gallery + 1} / {images.length} · {images[gallery][1]}</p><button aria-label="Next photo" className="grid size-11 place-items-center rounded-full hover:bg-mist" onClick={() => shift(1)}><Chevron direction="right" /></button></div></Modal>}
  </>
}

type DayDetail = { title: string; hotel?: string; visits?: string[]; meals?: string; transfer?: string }
const eastDays: DayDetail[] = [
  { title: 'Day 1 details on Thomas Cook' },
  { title: 'Vienna to Budapest', meals: 'Breakfast, Dinner', transfer: 'Vienna to Budapest transfers by Coach' },
  { title: 'Guided City Tour Of Budapest – See The Basilica Esztergom – Visit Szentendre', hotel: 'Hotel Ibis Budapest Citysouth / Ibis Budapest Stadium / Ibis Styles Budapest Citywest or similar in Budapest', visits: ['Guided city tour of Budapest.', 'See the Basilica Esztergom.', 'Visit Szentendre.'], meals: 'Breakfast, Dinner' },
  { title: 'Onto Bratislava – Orientation Tour Of Bratislava', hotel: 'Hotel Bratislava / Vienna House or similar in Bratislava', visits: ['Orientation tour of Bratislava.'], meals: 'Breakfast, Dinner', transfer: 'Budapest to Bratislava transfers by Coach' },
  { title: 'Guided Tour Of Cesky Krumlov – Onto Prague', hotel: 'Zleep Hotel Prague / Abito Hotel or similar in Prague', visits: ['Guided tour of Cesky Krumlov.'], meals: 'Breakfast, Dinner', transfer: 'Bratislava to Prague transfers by Coach.' },
  { title: 'Guided City Tour Of Prague', hotel: 'Zleep Hotel Prague / Abito Hotel or similar in Prague', visits: ['Guided City Tour of Prague.'], meals: 'Breakfast, Dinner' },
  { title: 'Fly Back Home With Pleasant Memories', meals: 'Breakfast', transfer: 'Hotel to Airport transfers by Coach' },
]

function DayRows({ day }: { day: DayDetail }) {
  const row = (icon: string, text: ReactNode) => <div className="flex items-start gap-4"><Icon name={icon} sprite="icons" size={20} /><div>{text}</div></div>
  return <div className="grid gap-4 px-4 py-4 leading-[1.55] text-[#464c5e]">
    {day.hotel && row('hotel', day.hotel)}
    {day.visits && row('camera', <ul className="list-disc pl-5">{day.visits.map((visit) => <li key={visit}>{visit}</li>)}</ul>)}
    {day.meals && row('meal', day.meals)}
    {day.transfer && <div className="flex items-start gap-4"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className="shrink-0"><rect x="4" y="3" width="16" height="17" rx="3" fill="#ff7900" /><rect x="6" y="6" width="12" height="7" rx="1" fill="#0f4ca4" /><path d="M7 19v2m10-2v2" stroke="#0f4ca4" strokeWidth="2" strokeLinecap="round" /><path d="M7 16h2m6 0h2" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>{day.transfer}</div>}
    {!day.hotel && !day.visits && !day.meals && !day.transfer && <a className="text-brand underline" href={officialEastHref}>See the full itinerary on Thomas Cook</a>}
  </div>
}

function EastPackageDetail() {
  const tour = tours[3]
  const tabs = ['Itinerary', 'Inclusions', 'Summary'] as const
  const [tab, setTab] = useState<typeof tabs[number]>('Summary')
  const [openDay, setOpenDay] = useState(2)
  const [dialog, setDialog] = useState('')
  const [copied, setCopied] = useState(false)
  const [callback, setCallback] = useState(false)
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(true)
  const canRequest = phone.replace(/\D/g, '').length >= 7 && email.trim().length > 0 && consent
  useEffect(() => { document.title = 'East European Dhamaka – Summer 2027 | Thomas Cook' }, [])
  const download = () => {
    const content = [`East European Dhamaka – Summer 2027`, 'Itinerary summary from the supplied reference.', ...eastDays.map((day, index) => [`Day ${index + 1}: ${day.title}`, day.hotel, ...(day.visits ?? []), day.meals, day.transfer].filter(Boolean).join('\n')), `Full package: ${officialEastHref}`].join('\n\n')
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'east-european-dhamaka-summary.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return <main className="min-h-screen bg-[#f3f6f9]">
    <h1 className="sr-only">East European Dhamaka – Summer 2027</h1>
    <div className="sticky top-0 z-20 border-b-2 border-[#e8ecf0] bg-white">
      <div className={`${shell} flex flex-wrap items-center justify-between gap-x-3`}>
        <nav className="flex gap-2 md:gap-12" aria-label="Package details">
          {tabs.map((label) => <button key={label} aria-pressed={tab === label} aria-controls="east-panel" className={`min-h-14 border-b-[3px] px-2 font-semibold md:text-base ${tab === label ? 'border-brand text-brand' : 'border-transparent text-[#464c5e] hover:text-brand'}`} onClick={() => { setTab(label); window.scrollTo({ top: 0 }) }}>{label}</button>)}
        </nav>
        <div className="flex items-center gap-3 font-medium text-brand">
          <button type="button" className="flex min-h-11 items-center gap-2" onClick={() => { setCopied(false); setDialog('Share') }}><svg aria-hidden="true" className="shrink-0" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8 11 8-5m-8 7 8 5"/></svg>Share</button>
          <span className="h-6 border-l border-line" />
          <button type="button" className="flex min-h-11 items-center gap-2" onClick={download}><Icon name="download" size={17} />Download</button>
        </div>
      </div>
    </div>
    <div className={`${shell} grid items-start gap-6 pb-12 md:grid-cols-[minmax(0,1fr)_260px]`}>
      <section id="east-panel" aria-label={tab} className="min-w-0 overflow-hidden rounded-b-lg bg-white">
        {tab === 'Summary' && <div className="grid gap-px bg-line sm:grid-cols-2">
          {eastDays.map((day, index) => <article key={day.title} className="bg-white">
            <h2 className="flex items-center gap-4 bg-[#f2f8fc] px-4 py-2.5 font-semibold"><span className="shrink-0 rounded-full bg-[#d1e8fc] px-3.5 py-2 font-bold text-[#464c5e]">Day {index + 1}</span>{day.title}</h2>
            <DayRows day={day} />
          </article>)}
          <div aria-hidden="true" className="hidden bg-white sm:block" />
        </div>}
        {tab === 'Itinerary' && <div className="divide-y divide-line">{eastDays.map((day, index) => <article key={day.title}><h2><button aria-expanded={openDay === index} aria-controls={`east-day-${index}`} className="flex min-h-14 w-full items-center gap-3 bg-[#f2f8fc] px-4 py-3 text-left font-semibold" onClick={() => setOpenDay(openDay === index ? -1 : index)}><span className="shrink-0 rounded-full bg-[#d1e8fc] px-3 py-1.5">Day {index + 1}</span><span className="flex-1">{day.title}</span><span className={openDay === index ? 'rotate-180' : ''}><Chevron direction="down" /></span></button></h2><div id={`east-day-${index}`} hidden={openDay !== index}><DayRows day={day} /></div></article>)}</div>}
        {tab === 'Inclusions' && <div className="p-5"><h2 className="mb-3 text-xl font-semibold">Inclusions</h2><ul className="grid gap-3 sm:grid-cols-2">{[['Hotels', 'hotel'], ['Sightseeing', 'camera'], ['Meals', 'meal']].map(([label, icon]) => <li className="flex items-center gap-3 rounded-lg border border-line px-3 py-2" key={label}><Icon name={icon} sprite="icons" />{label}</li>)}<li className="rounded-lg border border-line px-3 py-2">Transfers by coach</li></ul><a href={officialEastHref} className="mt-3 inline-flex min-h-11 items-center font-medium text-brand hover:underline">See inclusions and exclusions on Thomas Cook</a></div>}
      </section>
      <aside aria-label="Pricing and contact" className="grid gap-3 pt-3 md:sticky md:top-[58px]">
        <fieldset className="min-w-0 rounded-lg border border-line bg-white px-4 pb-3"><legend className="text-xs text-[#565e73]">Tour Type</legend><p className="font-medium">{tour.tier}</p></fieldset>
        <div className="rounded-lg border-b border-line bg-white p-4"><p className="flex items-center gap-2 font-bold text-[#464c5e]"><s>₹ {cardPrice(tour.original)}</s><span className="rounded bg-[#f25a13] px-1.5 py-1 text-xs font-bold text-white">{tour.saving}% OFF</span></p><p className="mt-1 text-2xl font-bold">₹ {cardPrice(tour.price)}</p><p className="mt-1 font-medium text-[#464c5e]">Starting price per adult</p></div>
        <a href={officialEastHref} className="flex min-h-11 items-center justify-center rounded-full bg-brand px-3 font-medium text-white hover:bg-[#173f80]">Calculate Price</a>
        <button className="flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#cbe5fd] bg-[#eef8ff] font-semibold text-brand" onClick={() => setDialog('EDGE Rewards')}><span className="text-lg leading-none font-bold">EDGE</span> Earn 1856 Points <span aria-hidden="true" className="rounded-full border border-brand px-1.5 text-xs">i</span></button>
        <section className="rounded-lg border border-[#edeef1] bg-white">
          <h2 className="border-b border-[#edeef1] px-4 py-3 text-base font-semibold text-brand">Want us to call you?</h2>
          <form className="grid gap-3 p-3" onSubmit={(e) => { e.preventDefault(); setCallback(true) }}>
            <div className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-2"><select aria-label="Country code" defaultValue="+91" className="min-h-11 bg-white"><option>+91</option><option>+44</option><option>+1</option><option>+971</option></select><input aria-label="Mobile No." placeholder="Mobile No." required type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setCallback(false) }} className="min-h-11 min-w-0 flex-1" /></div>
            <div className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-2"><Icon name="email-icon" size={22} /><input type="email" required aria-label="Enter Mail ID" placeholder="Enter Mail ID" value={email} onChange={(e) => { setEmail(e.target.value); setCallback(false) }} className="min-h-11 min-w-0 flex-1" /></div>
            <label className="flex items-start gap-2 text-xs leading-4 text-[#464c5e]"><input className="mt-0.5 size-4 shrink-0" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> <span>I accept the <a href={site + '/privacy-policy'} className="text-brand hover:underline">Privacy Policy</a> and authorize Thomas Cook and Group of Companies to contact me with details.</span></label>
            <button disabled={!canRequest} className="min-h-11 rounded-full bg-brand px-3 font-medium text-white disabled:bg-[#d7dae0] disabled:text-[#565e73]">Get a Call Back</button>
            {callback && <p role="status" className="text-[#464c5e]">Preview only. No callback was requested. <a href={officialEastHref} className="text-brand underline">Contact Thomas Cook on the official package page.</a></p>}
          </form>
        </section>
      </aside>
    </div>
    <div className="px-4 pb-8 text-center"><a href="/" className="inline-flex min-h-11 items-center font-medium text-brand hover:underline">Back to Europe Tour Packages</a></div>
    <button className="fixed right-4 bottom-4 z-10 grid size-12 place-items-center rounded-full border border-line bg-[#edeff1] shadow-sm md:right-8" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><Icon name="chevron-up-double" size={21} /></button>
    <button className="fixed right-7 bottom-36 z-10 hidden min-h-11 items-center gap-2 rounded-full bg-linear-to-r from-[#1858c4] to-[#2279dc] px-4 font-medium text-white shadow lg:flex" onClick={() => setDialog('Live Assistance')}><Icon name="headphones" />Live Assistance</button>
    {dialog && <Modal title={dialog} close={() => setDialog('')}>
      {dialog === 'Share' ? <div className="flex flex-wrap gap-2"><input aria-label="Link to share" className={input} value={window.location.href} readOnly onFocus={(e) => e.target.select()} /><button className={blue} onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true) } catch { setCopied(false) } }}>{copied ? 'Link copied' : 'Copy link'}</button></div> : dialog === 'EDGE Rewards' ? <p>The reference shows 1856 EDGE points. Verify current rewards and eligibility on <a href={officialEastHref} className="text-brand underline">Thomas Cook</a>.</p> : <a className={blue} href="tel:18002099100">Call 1800-2099-100</a>}
    </Modal>}
  </main>
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (path === europeDetailPath) return <EuropePackageDetail />
  if (path === eastDetailPath) return <EastPackageDetail />
  return <EuropeListing />
}

function EuropeListing() {
  const [panel, setPanel] = useState(false)
  const [mobilePanel, setMobilePanel] = useState(false)
  const [sortModal, setSortModal] = useState(false)
  const [sort, setSort] = useState(0)
  const [tab, setTab] = useState('All Packages')
  const [list, setList] = useState(false)
  const [query, setQuery] = useState('')
  const [selection, setSelection] = useState<Selections>({})
  const [nightRange, setNightRange] = useState<Bounds>(limits.nights)
  const [priceRange, setPriceRange] = useState<Bounds>(limits.price)
  const [compare, setCompare] = useState(false)
  const [selected, setSelected] = useState<number[]>([])
  const [comparison, setComparison] = useState(false)
  const [info, setInfo] = useState<{ tour: Tour; name: string } | null>(null)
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
  const nightChanged = nightRange.some((n, i) => n !== limits.nights[i])
  const priceChanged = priceRange.some((n, i) => n !== limits.price[i])
  const searchTerm = query.trim()
  const count = active.length + Number(nightChanged) + Number(priceChanged)
  const setOption = (key: string, label: string) => setSelection((s) => {
    const a = s[key] ?? []
    return { ...s, [key]: a.includes(label) ? a.filter((x) => x !== label) : key === 'Tour Type' ? [label] : [...a, label] }
  })
  const reset = () => { setSelection({}); setQuery(''); setNightRange(limits.nights); setPriceRange(limits.price) }
  const baseResults = tours.filter((t) => {
    const search = searchTerm.toLowerCase()
    return (!search || [t.name, ...t.route, ...t.places].some((x) => x.toLowerCase().includes(search))) &&
      t.days - 1 >= nightRange[0] && t.days - 1 <= nightRange[1] && t.price >= priceRange[0] && t.price <= priceRange[1] &&
      groups.every((g) => { const values = selection[g.title] ?? []; return !values.length || (g.title === 'Must Include Places' ? values.every((v) => g.get(t).includes(v)) : values.some((v) => g.get(t).includes(v))) })
  })
  const inTab = (t: Tour, key: string) => key === 'All Packages' || key === 'Deal Available' || (key === 'Group Tours' && t.kind === 'Group Tour') || (key === 'Customised Tours' && t.kind === 'Customized Tour') || t.tags.includes(key)
  const visible = baseResults.filter((t) => inTab(t, tab)).sort((a, b) => sort === 1 ? a.price - b.price : sort === 2 ? b.price - a.price : sort === 3 ? a.days - b.days : sort === 4 ? b.days - a.days : a.id - b.id)
  const useSnapshotCounts = !count && !searchTerm && tab === 'All Packages'
  const scrollCategories = (direction: number) => categoriesRef.current?.scrollBy({ left: direction * 250, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  const compareTours = selected.map((i) => tours[i])
  const toggleCompare = (id: number) => {
    if (selected.includes(id)) { setSelected(selected.filter((i) => i !== id)); setNotice('') }
    else if (selected.length < 3) { setSelected([...selected, id]); setNotice('') }
    else setNotice('You can compare up to 3 packages.')
  }
  const filters = <div className="rounded-b-lg border border-line bg-mist">
    <div className="flex items-center justify-between gap-2 border-b border-line px-4"><h3 className="font-semibold">Filters</h3><button className="min-h-11 font-medium text-brand hover:underline" onClick={reset}>Clear All</button></div>
    <div className="p-4"><input className={input} aria-label="Search packages" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
    {groups.map((group) => <FilterOptions key={group.title} group={group} selected={selection[group.title] ?? []} onToggle={setOption}>
      {group.title === 'Duration' && <Range name="duration" value={nightRange} minmax={limits.nights} change={setNightRange} format={(n) => `${n}N`} />}
      {group.title === 'Budget per person' && <><h4 className="mt-3 font-medium">Price Range</h4><Range name="price" value={priceRange} minmax={limits.price} change={setPriceRange} format={(n) => `₹ ${rupees(n)}`} /></>}
    </FilterOptions>)}
    <div className="p-4"><button className={`${blue} w-full`} onClick={() => { setMobilePanel(false); listingRef.current?.scrollIntoView({ block: 'start' }) }}>Apply</button></div>
  </div>
  return <>
    <Header />
    <main>
      <Hero onSearch={(q) => { setQuery(q); setTab('All Packages'); listingRef.current?.scrollIntoView({ block: 'start' }) }} />
      <section ref={listingRef} className={`${shell} pb-6`} aria-label="Europe holiday packages">
        <nav aria-label="Breadcrumb" className="flex min-h-[54px] items-center gap-2 overflow-x-auto text-xs font-medium whitespace-nowrap text-brand [scrollbar-width:none]"><a href={site}>Home</a><span className="text-[#aab1c2]"><Chevron direction="right" size={12} /></span><a href={site + '/holidays'}>Holidays</a><span className="text-[#aab1c2]"><Chevron direction="right" size={12} /></span><a href={site + '/holidays/international-tour-packages'}>International Tour Packages</a><span className="text-[#aab1c2]"><Chevron direction="right" size={12} /></span><span aria-current="page" className="text-[#565e73]">Europe Tour Packages</span></nav>
        <div className="mt-[5px] mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap items-center gap-4"><h2 className="text-[15px] font-bold">{useSnapshotCounts ? 205 : visible.length} Europe Holiday Packages</h2><div className="flex h-11 items-center gap-4 rounded-lg border border-[#edeef1] bg-white px-2.5 text-xs"><span className="grid justify-items-center gap-0.5" aria-label="4.2 stars"><b className="text-sm">4.2</b><span className="flex">{Array.from({ length: 5 }, (_, i) => <Icon key={i} name={i === 4 ? 'Half-Star' : 'star'} size={12} />)}</span></span><span className="h-6 border-l border-line" /><span className="grid justify-items-center text-[10px] font-medium text-[#565e73]"><b className="text-sm text-ink">270.4k</b> Reviews</span></div></div>
          <div className="hidden items-center gap-3 md:flex"><label className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold"><input className="size-5" type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} /> Compare</label><span className="h-6 border-l border-line" /><span className="grid size-9 place-items-center rounded-md bg-brand brightness-100 [&_svg]:brightness-0 [&_svg]:invert"><Icon name="switch-vertical" size={16} /></span><label className="flex items-center gap-1 whitespace-nowrap font-semibold">Sort by: <span className="relative flex items-center"><select aria-label="Sort by" className="min-h-11 max-w-[175px] appearance-none bg-white pr-6 font-medium" value={sort} onChange={(e) => setSort(+e.target.value)}>{sortOptions.map((label, i) => <option key={label} value={i}>{label}</option>)}</select><span className="pointer-events-none absolute right-0"><Chevron direction="down" size={15} /></span></span></label><span className="h-6 border-l border-line" />
            <div className="flex gap-1">{[['grid', 'Grid view', false], ['list', 'List view', true]].map(([icon, label, mode]) => <button key={String(icon)} aria-label={String(label)} aria-pressed={list === mode} onClick={() => setList(Boolean(mode))} className="grid size-9 place-items-center rounded-md text-[#565e73] hover:bg-mist aria-pressed:bg-brand aria-pressed:[&_svg]:brightness-0 aria-pressed:[&_svg]:invert"><Icon name={String(icon)} size={16} /></button>)}</div>
          </div>
        </div>
        <div className="sticky top-0 z-20 mb-6 grid min-w-0 gap-2 bg-white md:flex md:gap-4">
          <button onClick={() => setPanel(!panel)} aria-expanded={panel} aria-controls={panel ? 'desktop-filters' : undefined} className={`${blue} hidden min-h-[52px] shrink-0 justify-between text-lg font-semibold min-[768px]:inline-flex ${panel ? 'min-[768px]:w-[272px] min-[1440px]:w-[306px]' : 'w-[107px]'}`}>Filter {count > 0 && <span className="rounded-full bg-white px-1.5 text-xs text-brand">{count}</span>}<span className={panel ? 'rotate-180' : ''}><Icon name="srpchevron-right-double" /></span></button>
          <div className="flex justify-end gap-2 md:hidden"><button className="flex min-h-11 items-center gap-1 rounded-lg border border-line px-3" onClick={() => setSortModal(true)}><Icon name="switch-vertical" size={16} />Sort by</button><button className="flex min-h-11 items-center gap-1 rounded-lg border border-line px-3" onClick={() => setMobilePanel(true)}><Icon name="filter-funnel" />Filter {count || ''}</button></div>
          <div className="flex min-w-0 flex-1 items-stretch rounded-lg border-b border-line bg-[#f6f7f9]">
            <button aria-label="Scroll categories left" className="hidden w-11 shrink-0 place-items-center text-[#aab1c2] hover:text-brand md:grid" onClick={() => scrollCategories(-1)}><Chevron direction="left" size={15} /></button>
            <div ref={categoriesRef} className="flex min-w-0 flex-1 items-stretch gap-3.5 overflow-x-auto px-2 whitespace-nowrap [scrollbar-width:none] md:px-0" aria-label="Package categories">
              {tabs.map(([label, snapshotCount]) => <button key={label} type="button" aria-pressed={tab === label} onClick={() => setTab(label)} className={`min-h-11 shrink-0 border-b-[3px] px-0.5 text-sm font-semibold ${tab === label ? 'border-brand text-brand' : 'border-transparent hover:text-brand'}`}>{label} ({useSnapshotCounts ? snapshotCount : baseResults.filter((t) => inTab(t, label)).length})</button>)}
            </div>
            <button aria-label="Scroll categories right" className="hidden w-11 shrink-0 place-items-center text-[#aab1c2] hover:text-brand md:grid" onClick={() => scrollCategories(1)}><Chevron direction="right" size={15} /></button>
          </div>
        </div>
        {(!!count || searchTerm) && <div className="mb-3 flex flex-wrap items-center gap-2">{searchTerm && <button aria-label="Clear package search" className="flex min-h-11 max-w-full items-center gap-2 rounded-full bg-mist px-3 text-brand" onClick={() => setQuery('')}><span className="truncate">Search: {searchTerm}</span><Icon name="x" size={14} /></button>}{active.map(({ key, label }) => <button key={key + label} onClick={() => setOption(key, label)} className="flex min-h-11 items-center gap-2 rounded-full bg-mist px-3 text-brand" aria-label={`Remove ${label} filter`}>{label}<Icon name="x" size={14} /></button>)}{nightChanged && <button className="min-h-11 rounded-full bg-mist px-3 text-brand" onClick={() => setNightRange(limits.nights)}>{nightRange.join('N – ')}N ×</button>}{priceChanged && <button className="min-h-11 rounded-full bg-mist px-3 text-brand" onClick={() => setPriceRange(limits.price)}>₹ {priceRange.map(rupees).join(' – ₹ ')} ×</button>}<button className="min-h-11 px-2 text-brand underline" onClick={reset}>Clear All</button></div>}
        <div className={`grid min-w-0 gap-4 ${panel ? 'min-[1025px]:grid-cols-[272px_minmax(0,1fr)] min-[1440px]:grid-cols-[306px_minmax(0,1fr)]' : ''}`}>
          {panel && <aside id="desktop-filters" className="hidden min-w-0 md:block" aria-label="Filter sidebar"><div className="sticky top-16 max-h-[calc(100dvh-80px)] overflow-y-auto">{filters}</div></aside>}
          <div className={`grid min-w-0 gap-4 min-[1025px]:gap-6 ${list ? 'grid-cols-1' : panel ? 'grid-cols-1 min-[1025px]:grid-cols-2' : 'grid-cols-1 min-[768px]:grid-cols-2 min-[1025px]:grid-cols-3'}`}>
            {visible.map((t, i) => <Fragment key={t.id}>
              <TourCard tour={t} compare={compare} selected={selected.includes(t.id)} toggle={() => toggleCompare(t.id)} show={(name) => setInfo({ tour: t, name })} list={list} />
              {i === 4 && !count && !query && tab === 'All Packages' && <><TripCard /><HelpForm /></>}
            </Fragment>)}
            {!visible.length && <div className="col-span-full grid min-h-[300px] content-center justify-items-center gap-3 rounded-xl border border-line text-center"><h3 className="text-lg font-semibold">No packages found</h3><p>Try changing your filters to see more packages.</p><button className={blue} onClick={() => { reset(); setTab('All Packages') }}>Clear All</button></div>}
          </div>
        </div>
        <p className="mt-4 text-[#565e73]">The initial totals are from the reference screenshot. Search, filters and comparison work on the five packages available in this preview. Visit Thomas Cook for current availability and prices.</p>
      </section>
      <BelowListing />
    </main>
    {!selected.length && <div className="fixed right-[2.4%] bottom-[3.5%] z-30 hidden flex-col gap-3 lg:flex">
      <button aria-label="Contact Tacy" onClick={() => setSupport('Tacy')} className="relative grid size-[58px] place-items-center rounded-full border border-[#b3b9c6] bg-white shadow"><Photo name="tacy.webp" alt="" className="h-11 w-11 rounded-t-full object-cover" /><span className="absolute -bottom-2 rounded border border-[#edeef1] bg-white px-1 text-xs font-semibold text-brand">Tacy</span></button>
      <button aria-label="Travel help" onClick={() => setSupport('Travel help')} className="mt-2 grid size-[58px] place-items-center rounded-full border border-[#b3b9c6] bg-[#f4f9fc] shadow"><Photo name="assistant.webp" alt="" className="w-8 object-contain" /></button>
    </div>}
    {!!selected.length && <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white shadow-[0_-4px_20px_#0002]"><div className={`${shell} flex flex-wrap items-center gap-2 py-2`}>
      {compareTours.map((t) => <div key={t.id} className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-line p-1"><Photo name={t.pictures[0]} alt="" className="hidden h-10 w-16 rounded object-cover sm:block" /><span className="min-w-0 flex-1 truncate">{t.name}</span><button aria-label={`Remove ${t.name} from comparison`} onClick={() => toggleCompare(t.id)} className="grid size-11 shrink-0 place-items-center"><Icon name="x" size={16} /></button></div>)}
      <button className="min-h-11 px-2 text-brand" onClick={() => { setSelected([]); setNotice('') }}>Clear All</button>
      <button className={blue} onClick={() => selected.length >= 2 ? setComparison(true) : setNotice('Select at least 2 packages to compare.')}>Compare</button>
      {notice && <p role="status" className="w-full text-brand">{notice}</p>}
    </div></div>}
    {mobilePanel && <Modal title="Filter" close={() => setMobilePanel(false)}>{filters}</Modal>}
    {support && <Modal title={support} close={() => setSupport('')}><p className="mb-4">For live help with a Europe tour, contact Thomas Cook directly.</p><div className="flex flex-wrap gap-2"><a className={blue} href="tel:18002099100">Call 1800-2099-100</a><a className={blue} href={site + '/contact-us'}>Contact Us</a></div></Modal>}
    {sortModal && <Modal title="Sort by" close={() => setSortModal(false)}>{sortOptions.map((label, i) => <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2"><input type="radio" name="sort" checked={sort === i} onChange={() => { setSort(i); setSortModal(false) }} />{label}</label>)}</Modal>}
    {comparison && <Modal title="Compare Packages" close={() => setComparison(false)}><div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${compareTours.length}, minmax(0, 1fr))` }}>{compareTours.map((t) => <div key={t.id} className="space-y-2 break-words"><Photo name={t.pictures[0]} alt="" className="aspect-video w-full rounded object-cover" /><h3 className="font-semibold">{t.name}</h3><p>{t.days - 1} Nights / {t.days} Days</p><p>₹ {rupees(t.price)} per adult</p><p>{t.places.join(', ')}</p><a className={blue} href={t.url}>View Details</a></div>)}</div></Modal>}
    {info && <Modal title={info.tour.name} close={() => setInfo(null)}><div className="flex flex-wrap gap-1 border-b border-line pb-2">{inclusions.map(([name, icon]) => <button key={name} className={`flex min-h-11 items-center gap-1 rounded px-2 ${info.name === name ? 'bg-mist text-brand' : 'hover:bg-mist'}`} aria-pressed={info.name === name} onClick={() => setInfo({ ...info, name })}><Icon name={icon} size={20} sprite="icons" />{name}</button>)}</div><h3 className="mt-4 font-semibold">{info.name}</h3><p className="mb-4 mt-2">Check the official package page for confirmed inclusions and availability.</p><a className={blue} href={info.tour.url}>View Details</a></Modal>}
  </>
}
