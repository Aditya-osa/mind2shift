import img1 from '../assets/image.png'
import img2 from '../assets/image copy.png'
import img3 from '../assets/image copy 2.png'
import img4 from '../assets/image copy 3.png'
import img5 from '../assets/image copy 4.png'
import wheel1 from '../assets/wheel/wheel-1.jpg'
import wheel2 from '../assets/wheel/wheel-2.jpg'
import wheel3 from '../assets/wheel/wheel-3.jpg'
import wheel4 from '../assets/wheel/wheel-4.jpg'
import logoTajMahalPalace from '../assets/image copy 5.png'
import logoLeelaMumbai from '../assets/image copy 6.png'
import logoItcGrandGoa from '../assets/image copy 7.png'
import logoTajPalaceDelhi from '../assets/image copy 8.png'
import logoJwMarriottMumbai from '../assets/image copy 9.png'

export const FEATURED_PROJECTS = [
  {
    id: '01',
    title: 'THE LEELA COORG',
    scope: 'Brand Architecture & Destination Film',
    summary:
      'Shaped a misty highland sanctuary narrative uniting architectural calm with deeply personal guest rituals.',
    image: wheel1,
    href: '#contact',
  },
  {
    id: '02',
    title: 'JW MARRIOTT GOLFSHIRE',
    scope: 'Integrated Positioning & Launch',
    summary:
      'Repositioned an expansive championship retreat into a modern benchmark for leisure, culinary craft, and celebrations.',
    image: wheel2,
    href: '#contact',
  },
  {
    id: '03',
    title: 'THE TAJ MAHAL PALACE, MUMBAI',
    scope: 'Editorial Storytelling & Digital Presence',
    summary:
      'Translated over a century of iconic heritage into contemporary cultural moments across global touchpoints.',
    image: wheel3,
    href: '#contact',
  },
]

export const BRIEF_OPTIONS = [
  {
    num: '01',
    title: 'LAUNCH YOUR BRAND',
    description: 'Build a distinctive identity from the very beginning.',
    image: wheel4,
    href: '#services',
  },
  {
    num: '02',
    title: 'REPOSITION YOUR OFFERINGS',
    description: 'Change perceptions and create renewed relevance.',
    image: wheel2,
    href: '#work',
  },
  {
    num: '03',
    title: 'ELEVATE YOUR PRESENCE',
    description: 'Build a stronger, more recognisable brand presence.',
    image: wheel3,
    href: '#services',
  },
  {
    num: '04',
    title: 'BUILD DEMAND FOR YOUR OFFERINGS',
    description: 'Connect with the right audience and inspire action.',
    image: img1,
    href: '#contact',
  },
  {
    num: '05',
    title: 'COMMISSION A FILM',
    description: 'Bring your brand story to life through moving images.',
    image: wheel1,
    href: '#studios',
  },
]

export const SERVICES_LIST = [
  {
    num: '01',
    title: 'BRAND & CAMPAIGN STRATEGY',
    description: 'Define your positioning, purpose and communication direction.',
    image: wheel4,
  },
  {
    num: '02',
    title: 'DIGITAL & SOCIAL MARKETING',
    description: 'Build meaningful digital experiences and audience connections.',
    image: wheel3,
  },
  {
    num: '03',
    title: 'CREATIVE DESIGN & IDENTITY',
    description:
      'Create distinctive visual identities and compelling brand communication.',
    image: img2,
  },
  {
    num: '04',
    title: 'MEDIA PLANNING & BUYING',
    description: 'Put your brand in front of the right audience.',
    image: img3,
  },
  {
    num: '05',
    title: 'CONTENT PRODUCTION',
    description:
      'Create photography, films and content that bring your brand to life.',
    image: wheel1,
  },
]

export const MARQUEE_CLIENTS = [
  {
    name: 'TAJ PALACE, NEW DELHI',
    logo: logoTajPalaceDelhi,
    note: 'Heritage & Flagship Hospitality',
  },
  {
    name: 'THE LEELA MUMBAI',
    logo: logoLeelaMumbai,
    note: 'Palace & Destination Retreats',
  },
  {
    name: 'JW MARRIOTT MUMBAI',
    logo: logoJwMarriottMumbai,
    note: 'Global Luxury & Lifestyle',
  },
  {
    name: 'ITC GRAND GOA',
    logo: logoItcGrandGoa,
    darkBg: true,
    note: 'Responsible Luxury Experiences',
  },
  {
    name: 'THE TAJ MAHAL PALACE, MUMBAI',
    logo: logoTajMahalPalace,
    note: 'Iconic Luxury & Landmark Stays',
  },
]

export const SOCIAL_REELS = [
  { id: '01', image: wheel1, href: 'https://instagram.com', label: 'Behind the lens' },
  { id: '02', image: wheel2, href: 'https://instagram.com', label: 'Hospitality craft' },
  { id: '03', image: img4, href: 'https://instagram.com', label: 'On location' },
  { id: '04', image: img5, href: 'https://instagram.com', label: 'Studio moments' },
]

export const STUDIO_PILLARS = [
  'Brand Films',
  'Hospitality Photography',
  'Destination Films',
  'Digital Content Production',
]
