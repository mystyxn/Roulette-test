
export interface Prize {
  id: number;
  name: string;
  color: string;
  weight: number; // Probability weight
  icon: string;
}

export interface SpinResult {
  timestamp: number;
  prize: Prize;
}

export interface UserState {
  tickets: number;
  history: SpinResult[];
}
