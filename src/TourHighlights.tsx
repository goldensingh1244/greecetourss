import TravelIcon, { type TravelIconName } from './TravelIcon'
import type { Tour } from './greece'

const highlights = [
  [['landmark', 'Ancient Sites'], ['mountain', 'Meteora'], ['sunset', 'Caldera Views']],
  [['landmark', 'Athens'], ['ship', 'Island Hopping'], ['sunset', 'Caldera Views']],
  [['landmark', 'Athens'], ['ship', 'Island Hopping'], ['pin', 'Crete']],
  [['landmark', 'Delphi'], ['mountain', 'Meteora'], ['ship', 'Island Hopping']],
  [['landmark', 'Acropolis'], ['journal', 'Museum'], ['users', 'Guided Tour']],
  [['landmark', 'Athens'], ['ship', 'Island Hopping'], ['pin', 'Crete']],
  [['ship', 'Fast Ferry'], ['pin', 'Mykonos'], ['users', 'Guided Tour']],
  [['food', 'Cooking Class'], ['wine', 'Wine Tasting'], ['food', 'Greek Lunch']],
  [['landmark', 'Athens'], ['pin', 'Santorini'], ['sunset', 'Caldera Views']],
] as const satisfies ReadonlyArray<ReadonlyArray<readonly [TravelIconName, string]>>

export default function TourHighlights({ tour }: { tour: Tour }) {
  const items = highlights[tour.id]
  if (!items) return null

  return <ul aria-label="Trip highlights" className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#e1eaf6] bg-[#f7faff] px-1.5 py-3" role="list">
    {items.map(([icon, label], index) => <li key={label} className="flex min-w-0 flex-col items-center gap-1.5 text-center text-sm leading-tight font-semibold text-[#263b59]">
      <span className={`grid size-8 place-items-center rounded-lg ${index === 1 ? 'bg-[#fff1ae] text-[#55400a]' : 'bg-[#e5effc] text-brand'}`}><TravelIcon name={icon} size={20} /></span>
      <span className="[overflow-wrap:anywhere]">{label}</span>
    </li>)}
  </ul>
}
