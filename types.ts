export interface Activity {
  time: string;
  title: string;
  description: string;
  location: string;
  category: 'sightseeing' | 'dining' | 'relaxation' | 'culture' | 'shopping';
}

export interface ItineraryDay {
  dayNumber: number;
  theme: string;
  activities: Activity[];
}

export interface Itinerary {
  cityName: string;
  description: string;
  days: ItineraryDay[];
}

export interface TravelState {
  itinerary: Itinerary | null;
  heroImage: string | null;
  loading: boolean;
  error: string | null;
}
