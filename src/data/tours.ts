import desertTour from '../assets/desert-tour.jpg';
import culturalTour from '../assets/cultural-tour.jpg';
import beachTour from '../assets/beach-tour.jpg';
import foodTour from '../assets/food-tour.jpg';
import { Tour } from '../types/tour';

export const hotels: Tour[] = [
  {
    id: 'hotel-1',
    image: desertTour,
    title: 'hotel1Title',
    location: 'hotel1Location',
    price: 199,
    rating: 4.8,
    reviews: 156,
    category: 'Hotel',
    duration: 'perNight',
    description: 'hotel1Description',
    highlights: [
      'Panoramic desert views',
      'Spa and wellness center',
      'Swimming pool with desert views',
      'Traditional Tunisian restaurant',
      'Camel riding excursions',
      '24/7 concierge service'
    ],
    included: [
      'Breakfast buffet',
      'WiFi access',
      'Fitness center access',
      'Airport transfer',
      'Welcome drink',
      'Daily housekeeping'
    ],
    notIncluded: [
      'International flights',
      'Personal expenses',
      'Additional meals',
      'Excursions'
    ],
    itinerary: [],
    meetingPoint: 'Douz Airport or Bus Station',
    cancellationPolicy: 'Free cancellation up to 48 hours before check-in. 50% refund for cancellations 24-48 hours before. No refund for cancellations less than 24 hours.'
  },
  {
    id: 'hotel-2',
    image: culturalTour,
    title: 'hotel2Title',
    location: 'hotel2Location',
    price: 149,
    rating: 4.7,
    reviews: 203,
    category: 'Hotel',
    duration: 'perNight',
    description: 'hotel2Description',
    highlights: [
      'Historic palace architecture',
      'Rooftop terrace with Medina views',
      'Traditional hammam spa',
      'Authentic Tunisian cuisine',
      'Guided Medina tours',
      'Cultural performances'
    ],
    included: [
      'Continental breakfast',
      'WiFi access',
      'Daily maid service',
      'Welcome tea ceremony',
      'City map and recommendations',
      '24/7 security'
    ],
    notIncluded: [
      'Airport transfer',
      'Additional meals',
      'Excursions',
      'Personal expenses'
    ],
    itinerary: [],
    meetingPoint: 'Tunis-Carthage Airport (transfer available for additional cost)',
    cancellationPolicy: 'Free cancellation up to 72 hours before check-in. 50% refund for cancellations 24-72 hours before. No refund for cancellations less than 24 hours.'
  },
  {
    id: 'hotel-3',
    image: beachTour,
    title: 'hotel3Title',
    location: 'hotel3Location',
    price: 179,
    rating: 4.6,
    reviews: 312,
    category: 'Hotel',
    duration: 'perNight',
    description: 'hotel3Description',
    highlights: [
      'Private beach access',
      'Multiple swimming pools',
      'Water sports center',
      'Kids club and activities',
      'Mediterranean and Tunisian cuisine',
      'Evening entertainment'
    ],
    included: [
      'All-inclusive meals',
      'Beach towels and umbrellas',
      'Fitness center access',
      'Kids club (ages 4-12)',
      'Daily activities',
      'Airport shuttle'
    ],
    notIncluded: [
      'International flights',
      'Premium drinks',
      'Spa treatments',
      'Excursions'
    ],
    itinerary: [],
    meetingPoint: 'Djerba-Zarzis International Airport',
    cancellationPolicy: 'Free cancellation up to 7 days before check-in. 50% refund for cancellations 3-7 days before. No refund for cancellations less than 3 days.'
  },
  {
    id: 'hotel-4',
    image: foodTour,
    title: 'hotel4Title',
    location: 'hotel4Location',
    price: 299,
    rating: 4.9,
    reviews: 89,
    category: 'Hotel',
    duration: 'perNight',
    description: 'hotel4Description',
    highlights: [
      'Mediterranean Sea views',
      'Private infinity pool',
      'Personal chef service',
      'Butler service',
      'Private beach access',
      'Helicopter tours available'
    ],
    included: [
      'Personalized concierge',
      'Private chef meals',
      'Daily housekeeping',
      'Luxury car transfers',
      'Welcome champagne',
      'Spa treatments'
    ],
    notIncluded: [
      'International flights',
      'Helicopter tours',
      'Additional excursions',
      'Premium beverages'
    ],
    itinerary: [],
    meetingPoint: 'Tunis-Carthage Airport (private transfer included)',
    cancellationPolicy: 'Free cancellation up to 14 days before check-in. 50% refund for cancellations 7-14 days before. No refund for cancellations less than 7 days.'
  }
];

export const tours: Tour[] = [
  {
    id: 'sahara-desert-adventure',
    image: desertTour,
    title: 'Sahara Desert 3-Day Adventure',
    location: 'Douz, Tunisia',
    price: 299,
    rating: 4.9,
    reviews: 342,
    category: 'Desert',
    duration: '3 Days',
    description: 'Embark on an unforgettable journey through the majestic Sahara Desert. Experience breathtaking sunsets over golden dunes, sleep under a blanket of stars, and immerse yourself in traditional Berber culture.',
    highlights: [
      'Camel trekking through golden sand dunes',
      'Overnight camping in traditional Berber tents',
      'Spectacular sunrise and sunset views',
      'Visit to a desert oasis',
      'Traditional Berber music and cuisine',
      '4x4 desert safari experience'
    ],
    included: [
      'Professional English-speaking guide',
      'All meals (breakfast, lunch, dinner)',
      'Accommodation in desert camp',
      'Camel riding experience',
      '4x4 transportation',
      'Travel insurance'
    ],
    notIncluded: [
      'International flights',
      'Personal expenses',
      'Tips and gratuities',
      'Alcoholic beverages'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Journey to the Desert',
        description: 'Depart from Douz and head deep into the Sahara. Enjoy camel trekking to reach the camp. Watch the sunset over the dunes and enjoy a traditional dinner.'
      },
      {
        day: 2,
        title: 'Desert Exploration',
        description: 'Wake up early for sunrise. Explore the desert on a 4x4 safari. Visit a desert oasis and learn about local flora and fauna. Evening entertainment with Berber music.'
      },
      {
        day: 3,
        title: 'Return Journey',
        description: 'Final morning in the desert. Enjoy breakfast before the camel trek back. Return to Douz with unforgettable memories.'
      }
    ],
    meetingPoint: 'Douz Tourist Office, Avenue des Martyrs, Douz',
    cancellationPolicy: 'Free cancellation up to 48 hours before the tour starts. 50% refund for cancellations made 24-48 hours before. No refund for cancellations less than 24 hours before departure.'
  },
  {
    id: 'carthage-sidi-bou-said',
    image: culturalTour,
    title: 'Ancient Carthage & Sidi Bou Said Tour',
    location: 'Tunis, Tunisia',
    price: 89,
    rating: 4.8,
    reviews: 521,
    category: 'Cultural',
    duration: '8 Hours',
    description: 'Step back in time and explore the ancient ruins of Carthage, once the heart of a mighty empire. Then wander through the enchanting blue and white streets of Sidi Bou Said.',
    highlights: [
      'Roman ruins of Carthage',
      'Antonine Baths',
      'Byrsa Hill panoramic views',
      'Charming village of Sidi Bou Said',
      'Traditional Tunisian lunch',
      'Photo opportunities in blue alleys'
    ],
    included: [
      'Expert archaeological guide',
      'All entrance fees',
      'Traditional lunch',
      'Air-conditioned transportation',
      'Hotel pickup and drop-off',
      'Bottled water'
    ],
    notIncluded: [
      'Personal purchases',
      'Tips for guide',
      'Additional meals'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Morning: Ancient Carthage',
        description: 'Visit the archaeological site of Carthage including the Antonine Baths, Roman villas, and Byrsa Hill. Learn about Carthaginian and Roman history.'
      },
      {
        day: 1,
        title: 'Lunch Break',
        description: 'Enjoy authentic Tunisian cuisine at a local restaurant with views of the Mediterranean.'
      },
      {
        day: 1,
        title: 'Afternoon: Sidi Bou Said',
        description: 'Explore the picturesque village with its blue doors and white walls. Visit cafés, art galleries, and enjoy panoramic sea views.'
      }
    ],
    meetingPoint: 'Your hotel in Tunis (pickup service included)',
    cancellationPolicy: 'Free cancellation up to 24 hours before the tour. No refund for cancellations less than 24 hours before departure.'
  },
  {
    id: 'djerba-beach-diving',
    image: beachTour,
    title: 'Djerba Island Beach & Diving Experience',
    location: 'Djerba, Tunisia',
    price: 149,
    rating: 4.7,
    reviews: 234,
    category: 'Coastal',
    duration: '1 Day',
    description: 'Discover the pristine beaches and underwater wonders of Djerba Island. Perfect for beach lovers and diving enthusiasts seeking Mediterranean paradise.',
    highlights: [
      'Two scuba diving sessions',
      'Beach relaxation time',
      'Water sports activities',
      'Fresh seafood lunch',
      'Snorkeling equipment included',
      'Professional diving instructors'
    ],
    included: [
      'Certified diving instructor',
      'All diving equipment',
      'Snorkeling gear',
      'Beach lunch',
      'Beach umbrella and lounger',
      'Transportation from hotel'
    ],
    notIncluded: [
      'Underwater camera rental',
      'Additional water sports',
      'Personal items',
      'Tips'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Morning: First Dive',
        description: 'Safety briefing and first diving session exploring coral reefs. Encounter Mediterranean marine life including colorful fish and sea turtles.'
      },
      {
        day: 1,
        title: 'Midday: Beach Time',
        description: 'Relax on pristine white sand beaches. Enjoy lunch with fresh seafood and local specialties.'
      },
      {
        day: 1,
        title: 'Afternoon: Second Dive & Water Sports',
        description: 'Second diving session at a different site. Optional water sports including jet skiing and parasailing (additional cost).'
      }
    ],
    meetingPoint: 'Djerba Marina, Zone Touristique, Djerba',
    cancellationPolicy: 'Free cancellation up to 48 hours before. 50% refund for cancellations 24-48 hours before. No refund less than 24 hours.'
  },
  {
    id: 'tunisian-food-tour',
    image: foodTour,
    title: 'Tunisian Culinary Journey & Market Tour',
    location: 'Tunis Medina, Tunisia',
    price: 79,
    rating: 4.9,
    reviews: 456,
    category: 'Food',
    duration: '5 Hours',
    description: 'Immerse yourself in the flavors of Tunisia with this comprehensive food tour through the historic medina. Taste authentic dishes and learn about local culinary traditions.',
    highlights: [
      'Visit traditional souks and markets',
      'Taste 10+ local delicacies',
      'Learn to make Tunisian tea',
      'Meet local vendors and artisans',
      'Explore spice markets',
      'Traditional cooking demonstration'
    ],
    included: [
      'Food expert guide',
      'All food tastings',
      'Traditional tea ceremony',
      'Cooking demonstration',
      'Recipe booklet',
      'Market shopping tips'
    ],
    notIncluded: [
      'Hotel pickup (meet at location)',
      'Personal purchases at markets',
      'Additional meals',
      'Gratuities'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Morning: Market Exploration',
        description: 'Begin at the central market. Taste fresh pastries, olives, dates, and local cheeses. Learn about spices and their uses in Tunisian cuisine.'
      },
      {
        day: 1,
        title: 'Midday: Street Food',
        description: 'Sample famous street foods including brik, fricassé, and makroud. Visit a traditional bakery and taste fresh bread.'
      },
      {
        day: 1,
        title: 'Afternoon: Cooking Demo',
        description: 'Join a local family for a couscous cooking demonstration. Learn to prepare traditional mint tea. Finish with delicious homemade pastries.'
      }
    ],
    meetingPoint: 'Porte de France (French Gate), Medina of Tunis',
    cancellationPolicy: 'Free cancellation up to 24 hours before the tour starts. No refund for late cancellations.'
  }
];
