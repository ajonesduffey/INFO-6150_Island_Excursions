import boatTourImg from '../assets/boat-tour.jpg';
import atvTourImg from '../assets/atv-tour.jpg';
import ziplineImg from '../assets/zipline.jpg';

/* Excursions at Adventure Island */
const excursions = [
  {
    id: 'boat-tour',
    img: boatTourImg,
    alt: 'A tour boat cruising across calm, turquoise water',
    name: 'Sunset Lagoon Boat Tour',
    tagline: 'Cruise the lagoon as the sky turns gold',
    description:
      'Glide across the calm lagoon on a covered boat while your guide points out sea turtles, mangrove channels, and hidden coves. Snacks and cold drinks are included, and the cruise ends with the sun dipping behind the island.',
    capacity: '24 guests per departure',
    duration: '2.5 hours',
    cost: '$65 per person',
  },
  {
    id: 'atv-tour',
    img: atvTourImg,
    alt: 'An ATV parked on a dirt trail surrounded by green jungle',
    name: 'Jungle Ridge ATV Tour',
    tagline: 'Mud, hills, and jungle views',
    description:
      'Ride a guided trail through the island interior, with muddy straightaways, river crossings, and a lookout stop over the whole coastline. No experience is needed, since a short safety lesson comes first and helmets are provided.',
    capacity: '8 riders per group',
    duration: '3 hours',
    cost: '$120 per rider',
  },
  {
    id: 'zip-line',
    img: ziplineImg,
    alt: 'A zip-liner crossing over the jungle canopy on a cable',
    name: 'Canopy Zip-Line Adventure',
    tagline: 'Fly through the treetops',
    description:
      'Clip in and cross seven zip lines strung high above the rainforest canopy, including one over a 60-meter waterfall gorge. Trained guides handle all the gear and walk you through every platform.',
    capacity: '12 guests per group',
    duration: '2 hours',
    cost: '$95 per person',
  },
];

export default excursions;
