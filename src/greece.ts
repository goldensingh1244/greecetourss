export const site = 'https://www.greecetours.com'
export const mobile = '+30 697 482 3355'
export const office = '+30 210 3251295'
export const email = 'info@greecetours.com'
export const whatsapp = 'https://wa.me/306974823355'
export const address = '61 Eleftheriou Venizelou (Panepistimiou Ave.), Omonoia SQ, Athens 105 64, Greece'
export const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`GreeceTours.com ${address}`)}`
export const feedback = 'https://g.page/r/CfXicEQaAzpOEB0/review'
export const bank = site + '/bank-transfer-to-greecetours/'
export const livepay = 'https://livepay.gr/en/payments/seretis-travel/'

export const destinations = [
  ['Athens', 'greece-feature-4.webp', 'Walk through 3,000 years of history, from the Acropolis to modern Athens.'],
  ['Santorini', 'greece-card-5.webp', 'Discover a volcanic island of whitewashed villages, caldera views and unforgettable sunsets.'],
  ['Mykonos', 'greece-card-0.webp', 'Explore Little Venice, quiet beaches and vibrant nightlife at your own pace.'],
  ['Meteora', 'greece-meteora.webp', 'Visit centuries-old monasteries perched above the Thessalian plain.'],
  ['Crete', 'greece-feature-2.webp', 'Discover Minoan history, Cretan food and hidden beaches on Greece’s largest island.'],
] as const

const rows = [
  ['7-Day Greece Tour: Athens, Delphi, Meteora & Santorini', 'athens-meteora-santorini-7-days-6-nights', 1170, 168, '7 Days / 6 Nights', 'Athens|Delphi|Meteora|Santorini', 'Tours|Multi Day Tours', 'Explore Greece for seven days, taking in the stunning scenery of Athens, Delphi, Meteora, and Santorini.', 'greece-feature-0.webp|greece-meteora.webp|greece-feature-4.webp'],
  ['7-Day Greece Tour 2027 & 2028 – Athens, Mykonos & Santorini', 'athens-mykonos-santorini-7-days-6-nights', 1200, 168, '7 Days / 6 Nights', 'Athens|Mykonos|Santorini', 'Multi Day Tours|City Tour', 'Experience Athens, Mykonos, and Santorini through ancient landmarks, vibrant island life, and crystal-clear seas.', 'greece-card-0.webp|greece-card-5.webp|greece-feature-4.webp'],
  ['Athens, Santorini, Crete | 7 days / 6 nights', 'athens-santorini-crete-7-days-6-nights', 1225, 168, '7 Days / 6 Nights', 'Athens|Santorini|Crete|Heraklion', 'Tours|Island Hopping|Multi Day Tours|Tailor-Made Greece Holiday', 'Enjoy the famous sunset of Santorini and discover the greatness of Crete and the history of Athens in this 7 days tour.', 'greece-feature-2.webp|greece-card-5.webp|greece-feature-4.webp'],
  ['Best of Greece Tour: Athens, Delphi, Meteora, Mykonos & Santorini | 9 Days / 8 Nights', 'best-of-greece-tour-9-days-athens-delphi-meteora-mykonos-santorini', 1610, 216, '9 Days / 8 Nights', 'Athens|Delphi|Meteora|Mykonos|Santorini', 'Tours|Island Hopping|Multi Day Tours|City Tour', 'Discover the enchanting delights of Athens, Delphi, Meteora, Mykonos and Santorini in this unforgettable 9-day tour.', 'greece-card-2.webp|greece-meteora.webp|greece-card-5.webp'],
  ['Athens City Tour with Acropolis & New Acropolis Museum – 5 Hours', 'athens-city-tour-acropolis-museum', 110, 5, '5 Hours / Half Day', 'Athens', 'Tours|Sightseeing|City Tour', 'Explore the highlights of Athens in one expertly guided half-day tour, including skip-the-line access to the Acropolis and Acropolis Museum.', 'greece-feature-4.webp'],
  ['9-Day Greece Tour 2027 – Athens, Mykonos, Santorini & Crete', 'greece-tours-athens-mykonos-santorini-crete-9-days', 1620, 216, '9 Days / 8 Nights', 'Athens|Mykonos|Santorini|Crete|Heraklion', 'Tours|Island Hopping|City Tour|Multi Day Tours', 'Take a journey through the history of Athens and discover the most visited Greek islands of Mykonos, Santorini and Crete.', 'greece-card-1.webp|greece-feature-2.webp|greece-card-5.webp'],
  ['Mykonos Day Trip from Athens by High Speed Ferry', 'day-cruise-mykonos-full-day', 400, 24, 'Full Day', 'Athens|Mykonos', 'Cruise and Tour', 'Explore Mykonos on a guided tour, discovering traditions, history, and the modern life of the island.', 'greece-card-3.webp|greece-card-0.webp'],
  ['Milos Cooking Class & Lessons | Greek Food Experience & Wine Tasting 3.5 Hours', 'milos-cooking-lessons', 130, 3.5, '3.5 Hours / Half Day', 'Milos', 'Activities & Sports|Local Food & Cuisine', 'Join a 3.5-hour cooking class in Milos and enjoy 13 local dishes, fresh ingredients, wine tasting, and a traditional Greek lunch.', 'greece-card-4.webp'],
  ['Athens to Santorini | 2 Days / 1 Night', 'santorini-island-escape-2-day-tour-athens', 300, 48, '2 Days / 1 Night', 'Athens|Santorini', 'Cruise|Cruise and Tour', 'Explore the stunning volcanic island of Santorini, with this 2-day and one night tour from Athens.', 'greece-card-5.webp|greece-feature-0.webp'],
] as const

export const tours = rows.map(([name, slug, price, hours, duration, route, types, description, pictures], id) => ({
  id, name, slug, price, hours, duration, route: route.split('|'), places: route.split('|'), types: types.split('|'), description,
  pictures: pictures.split('|'), url: `${site}/package/${slug}/`,
}))
export type Tour = typeof tours[number]
export const money = (n: number) => new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)

export const reviews = [
  ['Kristi Evans', 'Everything went smoothly, from the transfers to the tours. A sincere thanks for your assistance in making this a magical vacation.'],
  ['Joseph Feiman', 'The entire tour was meticulously organized, and every detail was perfectly arranged. Thank you so much for doing it all.'],
  ['Stan Kirkpatrick', 'I found the accommodation and transfer service to be excellent. I have no complaints, only compliments on your service.'],
  ['Santo', 'Everything was well planned and managed, and we really thank you for making our trip wonderful.'],
]

export const guide = [
  ['A Journey Designed Around You', 'Watch the sunset over Santorini’s caldera, explore ancient temples with a private guide, or make time for small villages and seaside hotels. Tell us what matters to you and our Athens team will shape the itinerary around it.'],
  ['Island Hopping in Greece', 'Connect Athens and the islands by high-speed ferry, with domestic flight upgrades where available. We arrange selected hotels, private transfers and flexible itineraries, with local support before and during your trip.'],
  ['Seamless Travel Experience', 'From hotel reservations and ferry or flight arrangements to private transfers and licensed guides, our team coordinates the details so you can focus on the trip.'],
  ['Travel with Confidence', 'No deposit or payment is required until hotel availability and final pricing are confirmed by email. You’ll see the price before you commit, and you can speak directly with our travel specialists throughout your trip.'],
]

export const steps = [
  'Send your dates, destinations and preferences by WhatsApp or through the official contact form.',
  'Receive a personalized itinerary. Review the hotels and prices, and ask for any changes.',
  'Once hotel availability and the final price are confirmed, review the payment and cancellation terms.',
  'Confirm your booking, make payment and receive your travel vouchers. We’ll be here to help when you arrive.',
]
