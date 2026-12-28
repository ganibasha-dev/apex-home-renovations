export interface Service {
  icon: 'chefHat' | 'bath' | 'home' | 'paintbrush';
  title: string;
  description: string;
  points: string[];
}

export interface Project {
  id: number;
  title: string;
  category: 'Kitchens' | 'Bathrooms' | 'Exterior';
  location: string;
  image: string;
  description: string;
  details: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  project: string;
  rating: number;
}

export const services: Service[] = [
  {
    icon: 'chefHat',
    title: 'Kitchen Remodeling',
    description:
      'From full gut renovations to custom cabinetry refreshes, we build kitchens that anchor the home.',
    points: ['Custom cabinetry & islands', 'Countertops & backsplashes', 'Lighting & layout redesign'],
  },
  {
    icon: 'bath',
    title: 'Bathroom Renovation',
    description:
      'Spa-grade finishes, walk-in showers, and smart layouts that make the most of every square foot.',
    points: ['Walk-in showers & tubs', 'Tile & stone work', 'Vanities & plumbing fixtures'],
  },
  {
    icon: 'home',
    title: 'Exterior & Siding',
    description:
      'Curb appeal that lasts — siding, porches, and exterior trim installed to weather any season.',
    points: ['Siding & trim replacement', 'Porches & decks', 'Windows & doors'],
  },
  {
    icon: 'paintbrush',
    title: 'Whole-Home Interiors',
    description:
      'Flooring, paint, and finishing work that ties every room together with one cohesive vision.',
    points: ['Flooring installation', 'Interior painting', 'Basements & additions'],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Maplewood Kitchen Transformation',
    category: 'Kitchens',
    location: 'Maplewood, OH',
    image:
      'https://images.pexels.com/photos/36511371/pexels-photo-36511371.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A dated, closed-off kitchen opened into a bright, modern hub with white shaker cabinetry, quartz counters, and a full-height backsplash.',
    details: ['6-week turnaround', 'White oak open shelving', 'Quartz waterfall island', 'Under-cabinet lighting'],
  },
  {
    id: 2,
    title: 'Craftsman Kitchen Refresh',
    category: 'Kitchens',
    location: 'Riverside, OH',
    image:
      'https://images.pexels.com/photos/12119352/pexels-photo-12119352.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'We preserved this home\'s craftsman character while upgrading to granite counters, soft-close cabinetry, and new stainless appliances.',
    details: ['Granite countertops', 'Custom hood vent', 'Recessed lighting plan', 'Ceramic tile floor'],
  },
  {
    id: 3,
    title: 'Garden Window Kitchen',
    category: 'Kitchens',
    location: 'Oak Hill, OH',
    image:
      'https://images.pexels.com/photos/36777912/pexels-photo-36777912.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A light-starved galley kitchen became an airy space with a garden window over the sink and an oversized seating island.',
    details: ['Garden window install', 'Seating island', 'Pantry built-ins', 'Matte black hardware'],
  },
  {
    id: 4,
    title: 'Spa Master Bath Retreat',
    category: 'Bathrooms',
    location: 'Maplewood, OH',
    image:
      'https://images.pexels.com/photos/35868666/pexels-photo-35868666.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'Marble-look tile, a frameless glass shower, and dual floating vanities turned a cramped bath into a true master retreat.',
    details: ['Frameless glass shower', 'Dual floating vanities', 'Heated tile floor', 'Marble-look porcelain'],
  },
  {
    id: 5,
    title: 'Mosaic Guest Bathroom',
    category: 'Bathrooms',
    location: 'Downtown, OH',
    image:
      'https://images.pexels.com/photos/19666087/pexels-photo-19666087.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A bold mosaic feature wall and minimalist fixtures give this small guest bath a big personality on a modest budget.',
    details: ['Mosaic feature wall', 'Vessel sink vanity', 'Backlit mirror', 'New supply & drain lines'],
  },
  {
    id: 6,
    title: 'Subway Tile Family Bath',
    category: 'Bathrooms',
    location: 'Riverside, OH',
    image:
      'https://images.pexels.com/photos/41511229/pexels-photo-41511229.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'Classic gray vanity, handmade-look subway tile, and a deep soaking tub built for busy family mornings and quiet evenings alike.',
    details: ['Deep soaking tub', 'Gray double vanity', 'Subway tile surround', 'Water-efficient fixtures'],
  },
  {
    id: 7,
    title: 'Brick & Porch Facelift',
    category: 'Exterior',
    location: 'Oak Hill, OH',
    image:
      'https://images.pexels.com/photos/41329528/pexels-photo-41329528.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'A craftsman porch rebuild with brick columns, new vinyl siding, and refreshed trim restored this home\'s street presence.',
    details: ['Brick column rebuild', 'New vinyl siding', 'Covered entryway', 'Painted trim package'],
  },
  {
    id: 8,
    title: 'Full Exterior Renovation',
    category: 'Exterior',
    location: 'Maplewood, OH',
    image:
      'https://images.pexels.com/photos/41329516/pexels-photo-41329516.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description:
      'Siding, windows, roofing, and landscaping came together in a top-to-bottom exterior renovation of this single-family home.',
    details: ['Full siding replacement', 'Energy-star windows', 'Roofline repairs', 'Entry door upgrade'],
  },
];

export const team: TeamMember[] = [
  {
    name: 'Marcus Hale',
    role: 'Founder & General Contractor',
    image:
      'https://images.pexels.com/photos/8487397/pexels-photo-8487397.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    bio: 'Twenty years on job sites and a fourth-generation builder, Marcus still walks every project before kickoff and at handoff.',
  },
  {
    name: 'Dana Whitfield',
    role: 'Lead Designer',
    image:
      'https://images.pexels.com/photos/8486910/pexels-photo-8486910.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    bio: 'Dana translates "I want it to feel bigger" into real floor plans. She leads selections, layouts, and finish schedules.',
  },
  {
    name: 'Luis Ortega',
    role: 'Project Manager',
    image:
      'https://images.pexels.com/photos/30640160/pexels-photo-30640160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    bio: 'Luis keeps crews, inspectors, and deliveries in lockstep — and keeps every client updated with weekly photos and timelines.',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      'Apex rebuilt our kitchen in six weeks — on budget, to the day. The weekly photo updates meant we never once wondered what was happening.',
    author: 'Sarah & Tom Bennett',
    project: 'Kitchen remodel',
    rating: 5,
  },
  {
    quote:
      'Our master bath feels like a hotel now. Dana nailed the design on the first round, and the crew left the house cleaner than they found it.',
    author: 'Priya Raman',
    project: 'Bathroom renovation',
    rating: 5,
  },
  {
    quote:
      'Three contractors ghosted us before Apex. Luis gave us a real schedule, kept it, and the new siding and porch get compliments every week.',
    author: 'Jim Kowalski',
    project: 'Exterior renovation',
    rating: 5,
  },
  {
    quote:
      'They treated our budget like it was their own money, flagging where we could save and where we shouldn\'t. Rare and refreshing.',
    author: 'Melissa Grant',
    project: 'Whole-home refresh',
    rating: 5,
  },
];
