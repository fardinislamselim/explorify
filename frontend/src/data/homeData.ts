export interface INavLink {
  label: string;
  href: string;
}

export interface IFeaturedStay {
  id: string;
  name: string;
  location: string;
  rating: string;
  pricePerNight: number;
  image: string;
  href: string;
}

export interface IAmenityItem {
  id: string;
  title: string;
  description: string;
}

export interface IDestinationItem {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  href: string;
}

export interface IBenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface IGuestReview {
  id: string;
  rating: string;
  quote: string;
  author: string;
}

export interface IFooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const NAV_LINKS: INavLink[] = [
  { label: "Home", href: "/" },
  { label: "Hotels", href: "/hotels" },
  { label: "Destinations", href: "/destinations" },
  { label: "About us", href: "/about" },
];

export const FEATURED_STAYS: IFeaturedStay[] = [
  {
    id: "azure-house",
    name: "The Azure House",
    location: "Bali, Indonesia",
    rating: "4.9",
    pricePerNight: 189,
    image: "/images/stay-azure-house.png",
    href: "/hotels/azure-house",
  },
  {
    id: "haven-retreat",
    name: "The Haven Retreat",
    location: "Lake Como, Italy",
    rating: "4.8",
    pricePerNight: 245,
    image: "/images/stay-haven-retreat.png",
    href: "/hotels/haven-retreat",
  },
  {
    id: "coastal-view-suites",
    name: "Coastal View Suites",
    location: "Lisbon, Portugal",
    rating: "4.9",
    pricePerNight: 215,
    image: "/images/stay-coastal-view.png",
    href: "/hotels/coastal-view-suites",
  },
];

export const HOTEL_AMENITIES: IAmenityItem[] = [
  {
    id: "outdoor-pool",
    title: "Outdoor pool",
    description: "Unwind poolside from morning to sunset.",
  },
  {
    id: "dining-drinks",
    title: "Dining & drinks",
    description: "Enjoy fresh, local flavours throughout the day.",
  },
  {
    id: "wellness-spa",
    title: "Wellness & spa",
    description: "Recharge with thoughtful treatments and rituals.",
  },
  {
    id: "complimentary-wifi",
    title: "Complimentary Wi-Fi",
    description: "Stay connected across rooms and shared spaces.",
  },
];

export const DESTINATIONS: IDestinationItem[] = [
  {
    id: "the-alps",
    name: "The Alps",
    subtitle: "Mountain escapes",
    image: "/images/dest-alps.png",
    href: "/destinations/the-alps",
  },
  {
    id: "madeira",
    name: "Madeira",
    subtitle: "Island adventures",
    image: "/images/dest-madeira.png",
    href: "/destinations/madeira",
  },
  {
    id: "copenhagen",
    name: "Copenhagen",
    subtitle: "City discoveries",
    image: "/images/dest-copenhagen.png",
    href: "/destinations/copenhagen",
  },
  {
    id: "toronto",
    name: "Toronto",
    subtitle: "Urban favourites",
    image: "/images/dest-toronto.png",
    href: "/destinations/toronto",
  },
];

export const WHY_EXPLORIFY_BENEFITS: IBenefitItem[] = [
  {
    number: "01",
    title: "Stays for every trip",
    description: "From boutique hideaways to family-friendly favourites, find a stay that fits.",
  },
  {
    number: "02",
    title: "Booking made simple",
    description: "Compare your options and reserve the right room in just a few steps.",
  },
  {
    number: "03",
    title: "Here when you need us",
    description: "Travel with confidence knowing support is never far away.",
  },
];

export const GUEST_REVIEWS: IGuestReview[] = [
  {
    id: "maya-l",
    rating: "★★★★★",
    quote: "“The whole experience was seamless, and our stay was even better than the photos.”",
    author: "Maya L.  ·  Stayed in Bali",
  },
  {
    id: "daniel-r",
    rating: "★★★★★",
    quote: "“We found exactly the kind of place we were looking for. Booking was so easy.”",
    author: "Daniel R.  ·  Stayed in Lisbon",
  },
  {
    id: "sophie-t",
    rating: "★★★★★",
    quote: "“A beautiful hotel and a truly memorable trip. We’ll be back for the next one.”",
    author: "Sophie T.  ·  Stayed in Lake Como",
  },
];

export const FOOTER_COLUMNS: IFooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "Hotels", href: "/hotels" },
      { label: "Destinations", href: "/destinations" },
      { label: "Special offers", href: "/offers" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help centre", href: "/help" },
      { label: "Terms of service", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
];
