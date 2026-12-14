export interface ApproachPillar {
  numeral: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  numeral: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FleetVehicle {
  id: string;
  name: string;
  model: string;
  promise: string;
  capacity: string;
  image: string;
  useStudioBackdrop?: boolean;
  imageAlt: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  travelTime: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface EscapeStrip {
  id: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface ThoughtfulDetail {
  id: string;
  title: string;
  description: string;
}

export interface ClientReview {
  id: string;
  author: string;
  origin: string;
  date: string;
  rating: number;
  title: string;
  quote: string;
  service: string;
}

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Bond Escape', href: '#bond-escape' },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    numeral: '01',
    title: 'Considered from the outset',
    description:
      'Every transfer is planned around your flight schedule, alpine weather, and pace — with real-time tracking and quiet readiness before you land.',
  },
  {
    numeral: '02',
    title: 'Comfort, without compromise',
    description:
      'Late-model luxury vehicles prepared to an exacting standard, stocked with chilled New Zealand spring water, Wi-Fi, and calm cabin acoustics.',
  },
  {
    numeral: '03',
    title: 'Discreet by nature',
    description:
      'Experienced local chauffeurs who know every South Island pass and private estate, offering warm New Zealand hospitality with complete privacy.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'airport-transfers',
    numeral: '01',
    title: 'Airport Arrivals & Departures',
    description:
      'Seamless meet-and-greet at Queenstown, Auckland and private jet terminals, with live flight tracking and 60 minutes complimentary wait.',
    image: '/images/service-airport.jpg',
    imageAlt: 'Chauffeur assisting arriving travellers with luggage at the airport',
  },
  {
    id: 'chauffeur-disposal',
    numeral: '02',
    title: 'Chauffeur at Your Disposal',
    description:
      'One chauffeur, entirely at your disposal, for meetings, dinners and everything in between.',
    image: '/images/service-disposal.jpg',
    imageAlt: 'Chauffeur opening the door of a black luxury sedan for an executive',
  },
  {
    id: 'south-island-journeys',
    numeral: '03',
    title: 'South Island Journeys',
    description:
      'Christchurch to Tekapo, Queenstown and beyond, in the calm of a private vehicle.',
    image: '/images/dest-alpine-heli.jpg',
    imageAlt: 'Private alpine estate and helicopter arrival in the South Island',
  },
  {
    id: 'corporate-private',
    numeral: '04',
    title: 'Corporate & Private Clients',
    description:
      'Discreet, dependable transport for executives, families and occasions that matter.',
    image: '/images/service-corporate.jpg',
    imageAlt: 'Executive arriving in a black Mercedes-Benz S-Class at a luxury hotel',
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'executive-sedan',
    name: 'Executive Sedan',
    model: 'Mercedes-Benz S-Class',
    promise: 'Whisper-quiet cabin refinement for airport transfers and executive travel.',
    capacity: 'Up to 3 passengers · 3 luggage',
    image: '/images/fleet-sedan.png',
    useStudioBackdrop: true,
    imageAlt: 'Black Mercedes-Benz Executive Sedan side profile',
  },
  {
    id: 'luxury-suv',
    name: 'Luxury SUV',
    model: 'All-Wheel Drive Flagship',
    promise: 'Commanding alpine composure with generous space for ski and golf luggage.',
    capacity: 'Up to 4 passengers · 4 luggage',
    image: '/images/fleet-suv.jpg',
    useStudioBackdrop: false,
    imageAlt: 'Black Luxury SUV with uniformed chauffeur outside hotel entrance',
  },
  {
    id: 'executive-van',
    name: 'Executive Van',
    model: 'Mercedes-Benz V-Class',
    promise: 'Lounge-configured seating for families, small groups, and multi-day touring.',
    capacity: 'Up to 6 passengers · 6 luggage',
    image: '/images/fleet-van.png',
    useStudioBackdrop: true,
    imageAlt: 'Black Mercedes-Benz V-Class Executive Van side profile',
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'queenstown',
    name: 'Queenstown & Surroundings',
    travelTime: '15 – 45 MIN FROM ZQN',
    description:
      'Private transfers to Arrowtown, Gibbston Valley vineyards, and lakeside residences around Lake Wakatipu.',
    image: '/images/dest-queenstown.jpg',
    imageAlt: 'Luxury lakeside residence overlooking Lake Wakatipu and Southern Alps',
  },
  {
    id: 'wanaka',
    name: 'Wanaka & Southern Lakes',
    travelTime: '1 HR 15 MIN · CROWN RANGE',
    description:
      'Traverse New Zealand’s highest main road in unhurried comfort to Wanaka’s serene estates and mountain lodges.',
    image: '/images/escape-lodge-bg.jpg',
    imageAlt: 'Alpine lodge overlooking glacial lake and snow-capped peaks',
  },
  {
    id: 'milford-sound',
    name: 'Fiordland & Milford Sound',
    travelTime: '3 HR 45 MIN · SCENIC ROUTE',
    description:
      'Private full-day journeys into the glacial valleys of Fiordland, seamlessly paired with private cruises or heli-returns.',
    image: '/images/dest-milford.jpg',
    imageAlt: 'Dramatic New Zealand fiord waters with mountain peaks',
  },
  {
    id: 'mount-cook',
    name: 'Aoraki & Mackenzie Basin',
    travelTime: '3 HR 15 MIN · ALPINE PASS',
    description:
      'Cross the Lindis Pass to turquoise glacial lakes, dark-sky sanctuaries, and private alpine retreats.',
    image: '/images/dest-alpine-heli.jpg',
    imageAlt: 'Private alpine retreat with helicopter landing in New Zealand',
  },
];

export const ESCAPE_STRIPS: EscapeStrip[] = [
  {
    id: 'lodges',
    caption: 'PRIVATE LODGES',
    image: '/images/dest-queenstown.jpg',
    imageAlt: 'Private luxury alpine lodge overlooking the lake',
  },
  {
    id: 'wellness',
    caption: 'WELLNESS & SPA',
    image: '/images/escape-wellness.jpg',
    imageAlt: 'Serene alpine wellness spa overlooking mountain valley',
  },
  {
    id: 'alpine',
    caption: 'ALPINE SOAKS',
    image: '/images/escape-hottub.jpg',
    imageAlt: 'Private cedar hot tub overlooking alpine lake at sunset',
  },
  {
    id: 'golf',
    caption: 'COASTAL & ALPINE GOLF',
    image: '/images/escape-golf.jpg',
    imageAlt: 'Cliffside championship golf course overlooking New Zealand coast',
  },
];

export const THOUGHTFUL_DETAILS: ThoughtfulDetail[] = [
  {
    id: 'moments-by-bond',
    title: 'Moments by Bond',
    description:
      'Private cellar door tastings, secluded lakefront stops, and local recommendations arranged quietly along your route.',
  },
  {
    id: 'artisan-delivery',
    title: 'Local Artisan Delivery',
    description:
      'Central Otago Pinot Noir, bespoke floral arrangements, or curated welcome hampers awaiting you in the cabin or at your lodge.',
  },
];

export const REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    author: 'Charlotte M.',
    origin: 'Sydney, Australia',
    date: '2 weeks ago',
    rating: 5,
    title: 'Effortless from touchdown to lodge',
    quote:
      'Our chauffeur waited quietly through a delayed international arrival into Queenstown and had our ski luggage loaded in moments. The S-Class was immaculate.',
    service: 'Airport Arrival · Queenstown',
  },
  {
    id: 'rev-2',
    author: 'Jonathan R.',
    origin: 'London, United Kingdom',
    date: '1 month ago',
    rating: 5,
    title: 'Unmatched South Island knowledge',
    quote:
      'We booked Bond Chauffeur for four days across Gibbston, Wanaka, and Milford Sound. Discreet, deeply knowledgeable, and completely unhurried.',
    service: 'South Island Journey',
  },
  {
    id: 'rev-3',
    author: 'Claire & David T.',
    origin: 'Singapore',
    date: '1 month ago',
    rating: 5,
    title: 'The gold standard in New Zealand',
    quote:
      'Every detail was considered — from chilled water and local pinot waiting for us to seamless coordination with our private lodge concierge.',
    service: 'Chauffeur at Your Disposal',
  },
];
