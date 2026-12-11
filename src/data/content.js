// All website copy lives here so it can be edited without touching components.
//
// Home page photos: drop originals into /images-src, run `npm run images` (runs automatically
// on dev/build) and reference the optimized copy as /img/home/<file-name-in-kebab-case>.webp.
// An image set to null shows a navy placeholder instead.

// Set to true to show photos in black & white (as in the original design mock-up).
export const grayscalePhotos = false;

const home = (slug) => `/img/home/${slug}.webp`;
const photos = {
  bannerBuilding: home('bamboo-sheathed-city-building-and-shops'),
  sinkVanity: home('modern-blue-vessel-sink-vanity'),
  coveCeiling: home('modern-layered-ceiling-with-blue-cove-lighting'),
  livingRoom: home('modern-luxury-living-room-with-marble-accents'),
  pipeTrench: home('pvc-sewer-pipe-trench-installation'),
  courtyard: home('renovated-residential-building-courtyard'),
  scaffoldCrew: home('scaffolded-building-renovation-crew'),
  creamFacade: home('symmetrical-cream-facade-with-pipes'),
};

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact Us' },
];

export const heroImages = {
  main: photos.bannerBuilding, // signature project photo
  secondary: photos.scaffoldCrew, // site / team photo
};

export const quickServices = [
  { label: 'Plumbing', icon: 'wrench', id: 'plumbing' },
  { label: 'Civil Construction', icon: 'bricks', id: 'civil-construction' },
  { label: 'Painting', icon: 'roller', id: 'painting' },
  { label: 'Waterproofing', icon: 'drop', id: 'waterproofing' },
];

export const services = [
  {
    title: 'Plumbing Services',
    id: 'plumbing',
    icon: 'wrench',
    points: ['Water pipeline installation', 'Bathroom fittings', 'Drainage systems', 'Leakage repairs', 'Plumbing maintenance'],
    image: photos.pipeTrench,
    body: 'Complete plumbing solutions, including water pipeline installation, bathroom fittings, drainage systems, leakage repairs and plumbing maintenance for residential and commercial properties.',
  },
  {
    title: 'Civil Construction',
    id: 'civil-construction',
    icon: 'bricks',
    points: ['Building construction', 'Brickwork', 'Plastering', 'Structural repairs', 'Renovation work'],
    image: photos.scaffoldCrew,
    body: 'Professional civil work including building construction, brickwork, plastering, structural repairs, renovation and other civil engineering-related works.',
  },
  {
    title: 'Painting Services',
    id: 'painting',
    icon: 'roller',
    points: ['Interior painting', 'Exterior painting', 'Surface preparation', 'Quality finishing'],
    image: photos.courtyard,
    body: 'Interior and exterior painting solutions for homes, bungalows, buildings and commercial spaces, with proper surface preparation and quality finishing.',
  },
  {
    title: 'Waterproofing Solutions',
    id: 'waterproofing',
    icon: 'drop',
    points: ['Terraces & roofs', 'Bathrooms', 'Basements', 'Building structures'],
    image: photos.creamFacade,
    body: 'Reliable waterproofing treatments for terraces, roofs, bathrooms, basements and building structures to help prevent water seepage and moisture damage.',
  },
  {
    title: 'Building Construction & Renovation',
    id: 'construction-renovation',
    icon: 'building',
    points: ['Residential buildings', 'Independent houses', 'Bungalows', 'Commercial properties'],
    image: photos.livingRoom,
    body: 'Construction and renovation services for residential buildings, independent houses, bungalows and commercial properties.',
  },
  {
    title: 'Society & Building Maintenance',
    id: 'society-maintenance',
    icon: 'building',
    points: ['Property maintenance', 'Plumbing repairs', 'Painting & waterproofing', 'Civil work'],
    image: photos.bannerBuilding,
    body: 'Property maintenance, plumbing repairs, painting, waterproofing and civil work for housing societies, residential complexes and commercial buildings.',
  },
];

export const propertyTypes = [
  {
    title: 'Residential Houses',
    text: 'Complete home plumbing, construction and renovation.',
    placeholder: 'Residential house project',
    image: photos.livingRoom,
    featured: true,
  },
  {
    title: 'Bungalows & Villas',
    text: 'Construction, painting, waterproofing and maintenance.',
    placeholder: 'Bungalow / villa project',
    image: photos.coveCeiling,
  },
  {
    title: 'Buildings & Apartments',
    text: 'Civil, plumbing and building maintenance services.',
    placeholder: 'Building / apartment project',
    image: photos.creamFacade,
  },
  {
    title: 'Housing Societies',
    text: 'Society plumbing, painting and waterproofing work.',
    placeholder: 'Housing society project',
    image: photos.courtyard,
  },
  {
    title: 'Commercial Properties',
    text: 'Construction and maintenance solutions for commercial spaces.',
    placeholder: 'Commercial property project',
    image: photos.bannerBuilding,
  },
];

export const reasons = [
  {
    title: '23+ Years of Experience',
    text: 'Serving customers with experience in plumbing and construction since 2003.',
  },
  {
    title: 'Skilled Workmanship',
    text: 'Experienced professionals focused on quality and reliable execution.',
  },
  {
    title: 'Multiple Services Under One Roof',
    text: 'Plumbing, civil work, painting, waterproofing and renovation.',
  },
  {
    title: 'All Property Types',
    text: 'Solutions for homes, bungalows, buildings and housing societies.',
  },
  {
    title: 'Quality-Focused Approach',
    text: 'Careful planning and attention to detail in every project.',
  },
  {
    title: 'Customer Satisfaction',
    text: 'Committed to understanding customer needs and delivering dependable service.',
  },
];

export const milestones = [
  {
    year: '2003',
    title: 'The Beginning',
    text: 'Started our journey with professional plumbing services, focusing on reliable solutions and quality workmanship.',
  },
  {
    year: '2008',
    title: 'Expansion into Civil Work',
    text: 'Expanded our services into civil construction, building work, painting and waterproofing solutions.',
  },
  {
    year: 'Today',
    title: 'Complete Construction Solutions',
    text: 'Providing a wider range of services for residential properties, bungalows, commercial buildings and housing societies.',
    current: true,
  },
];

export const processSteps = [
  {
    title: 'Understand Your Requirements',
    text: 'We discuss your project needs, expectations and scope of work.',
  },
  {
    title: 'Site Inspection & Planning',
    text: 'We assess the site and plan the required work.',
  },
  {
    title: 'Quotation & Discussion',
    text: 'We provide project details and an estimate based on requirements.',
  },
  {
    title: 'Project Execution',
    text: 'Our team carries out the work with a focus on quality and proper execution.',
  },
  {
    title: 'Final Inspection',
    text: 'We review the completed work to ensure it meets the agreed requirements.',
  },
];

export const faqs = [
  {
    q: 'What services does 5 Star Constructions provide?',
    a: 'We provide plumbing, civil construction, painting, waterproofing, building construction, renovation and property maintenance services.',
  },
  {
    q: 'How many years of experience does 5 Star Constructions have?',
    a: 'Our journey started in 2003 with plumbing services. We expanded into civil construction in 2008, bringing over 23 years of industry experience.',
  },
  {
    q: 'Do you undertake housing society and apartment projects?',
    a: 'Yes, we undertake plumbing, painting, waterproofing, civil work and maintenance projects for housing societies, residential buildings and apartment complexes.',
  },
  {
    q: 'Do you provide services for individual homes and bungalows?',
    a: 'Yes, we provide construction, renovation, plumbing, painting and waterproofing services for individual houses and bungalows.',
  },
  {
    q: 'Do you provide site inspection and project estimates?',
    a: 'You can contact us to discuss your requirements and arrange a site inspection and project estimate.',
  },
  {
    q: 'Can I hire you for only plumbing or waterproofing work?',
    a: 'Yes, you can contact us for individual services as well as complete construction and renovation projects.',
  },
];


// ---------------------------------------------------------------------------
// Contact details — used on the Contact page, FAQ page, footer, map and WhatsApp button.
// ---------------------------------------------------------------------------
export const contactInfo = {
  phone: '+91 77180 33232',
  phoneHref: 'tel:+917718033232',
  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  whatsapp: '917718033232',
  whatsappMessage: 'Hello 5 Star Constructions, I would like to enquire about your services.',
  email: 'info@5starconstruction.co.in',
  address: ['Malvani, Malad (West)', 'Mumbai – 400095'],
  hours: 'Mon – Sat: 11:00 AM – 6:00 PM',
  // Google Maps link used by "Get directions".
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Malvani+Malad+West+Mumbai+400095',
};

export const clientTypes = [
  'Individual homeowners',
  'Builders & contractors',
  'Commercial establishments',
  'Housing societies',
];
