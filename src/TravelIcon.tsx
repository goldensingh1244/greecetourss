const glyphs = {
  'arrow-right': 'M4 12h15m-6-6 6 6-6 6',
  'arrow-up': 'M12 20V4m-6 6 6-6 6 6',
  calendar: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM16 3v4M8 3v4M4 10h16m-11 5h1m4 0h1',
  'chevron-left': 'm15 5-7 7 7 7',
  'chevron-right': 'm9 5 7 7-7 7',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
  compass: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-5-4-2.5 5.5L8 16l2.5-5.5Z',
  food: 'M5 3v5a3 3 0 0 0 6 0V3M8 3v18M18 21V3c-2 1-3 4-3 7v3h3',
  home: 'm3 10 9-7 9 7m-2-1v11H5V9m5 11v-6h4v6',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-1v5m0-8h.01',
  landmark: 'm3 9 9-6 9 6v2H3V9Zm2 2v7m5-7v7m4-7v7m5-7v7M3 18h18v3H3Z',
  journal: 'M5 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m-2 15a2 2 0 0 1 2-2h13M8 7h7m-7 4h5',
  mail: 'M3 6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 7l9 6 9-6',
  menu: 'M4 7h16M4 12h16M4 17h12',
  message: 'M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.8-.9L4 20l.9-4.2a9 9 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 7.5 8.5ZM8.5 11.5h7m-7 3h4.5',
  mountain: 'm2 20 7-12 4 6 3-5 6 11H2Zm5-9 2 2 2-2',
  phone: 'M7 3H4.8A1.8 1.8 0 0 0 3 4.9 18 18 0 0 0 19.1 21 1.8 1.8 0 0 0 21 19.2V17a1.4 1.4 0 0 0-1.1-1.4l-3.2-.6a1.5 1.5 0 0 0-1.5.5l-1.1 1.1a14 14 0 0 1-6.7-6.7l1.1-1.1A1.5 1.5 0 0 0 9 7.3l-.6-3.2A1.4 1.4 0 0 0 7 3Z',
  pin: 'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  route: 'M6 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 5h7a3.5 3.5 0 0 1 0 7h-5a3.5 3.5 0 0 0 0 7h6',
  search: 'M16.5 10a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15 15l5 5',
  shield: 'M12 22s7-3 7-10V6l-7-3-7 3v6c0 7 7 10 7 10Zm-3-10 2 2 4-4',
  ship: 'M5 13V7h14v6M9 7V3h6v4M12 10v8m-7-5-2 1 2 4m14-5 2 1-2 4M5 13l7-3 7 3M2 20c1.5 0 2.5-1 3.5-1s2 1 3.5 1 2.5-1 3-1 1.5 1 3 1 2.5-1 3.5-1 2 1 3.5 1',
  sunset: 'M3 17h18M5 21h14M7 17a5 5 0 0 1 10 0M12 3v3M4 8l2 2m14-2-2 2',
  suitcase: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-11 0h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm-2 6h18m-11-1v3m4-3v3',
  users: 'M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM5 20v-2a7 7 0 0 1 14 0v2m0-14a3 3 0 0 1 0 6',
  wine: 'M8 3h8l1 6a5 5 0 0 1-10 0l1-6Zm-1 5h10m-5 6v7m-4 0h8',
  x: 'm6 6 12 12M18 6 6 18',
} as const

export type TravelIconName = keyof typeof glyphs

export default function TravelIcon({ name, size = 18, className = '' }: { name: TravelIconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}><path d={glyphs[name]} /></svg>
}
