export interface Tour {
  id: string;
  image: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  duration: string;
  description: string;
  highlights: string[];
  included: string[];
  notIncluded: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
  }[];
  meetingPoint: string;
  cancellationPolicy: string;
}

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  guests: number;
  specialRequests?: string;
}
