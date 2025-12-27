export interface Table {
  name: string;
  capacity: number;
}

export interface Reservation {
  date: string;
  time: string;
  guests: number;
  table: string;
}
