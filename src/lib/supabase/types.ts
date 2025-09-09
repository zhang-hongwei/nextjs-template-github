export interface Instrument {
  id: number;
  name: string;
  created_at?: string;
}

export interface Database {
  public: {
    Tables: {
      instruments: {
        Row: Instrument;
        Insert: Omit<Instrument, 'id' | 'created_at'>;
        Update: Partial<Omit<Instrument, 'id' | 'created_at'>>;
      };
    };
  };
}