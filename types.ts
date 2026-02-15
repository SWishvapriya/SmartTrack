
export interface Bus {
  id: string;
  number: string;
  name: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  distance: string;
  price: number;
  type: BusType;
  availableSeats: number;
}

export enum BusType {
  SEMI_LUXURY = 'Semi Luxury',
  LUXURY = 'Luxury',
  SUPER_LUXURY = 'Super Luxury',
  ALL = 'All'
}

export interface Booking {
  id: string;
  busId: string;
  busNumber: string;
  from: string;
  to: string;
  date: string;
  time: string;
  seatNumber: string;
  amount: number;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface Notification {
  id: string;
  type: 'alert' | 'notification';
  title: string;
  message: string;
  time: string;
  date: string;
}
