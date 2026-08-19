export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface TransitCardProps {
  title: string;
  description: string;
  travelNote: string;
  iconType: 'train' | 'bus';
}
