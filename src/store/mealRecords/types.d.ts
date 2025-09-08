export interface MealRecord {
  id: string;
  userId: string;
  imageUrl: string;
  thumbnailUrl?: string | null;
  mealType: string;
  description?: string | null;
  location?: string | null;
  rating?: number | null;
  calories?: string | null;
  protein?: string | null;
  carbs?: string | null;
  fat?: string | null;
  tags?: string[];
  isPublic?: number;
  createdAt: Date;
  updatedAt: Date;
  recordDate: Date;
}

export interface HealthGoal {
  id: string;
  userId: string;
  goalType: string;
  dailyCalories: string;
  dailyProtein: string;
  dailyCarbs: string;
  dailyFat: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface NutritionStats {
  totalCalories: string;
  totalProtein: string;
  totalCarbs: string;
  totalFat: string;
  mealCount: number;
}

export interface MealRecordsState {
  records: MealRecord[];
  currentRecord: MealRecord | null;
  healthGoal: HealthGoal | null;
  dailyStats: NutritionStats | null;
  loading: boolean;
  error: string | null;
  filter: {
    startDate: Date | null;
    endDate: Date | null;
    mealType: string | null;
  };
}

export interface MealRecordsActions {
  setState: (newState: Partial<MealRecordsState>) => void;
  fetchRecords: (limit?: number, offset?: number) => Promise<void>;
  fetchRecordsByDateRange: (startDate: Date, endDate: Date) => Promise<void>;
  fetchRecordById: (id: string) => Promise<void>;
  createRecord: (data: Omit<MealRecord, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<MealRecord>;
  updateRecord: (id: string, data: Partial<MealRecord>) => Promise<void>;
  deleteRecord: (id: string) => Promise<void>;
  fetchDailyStats: (date: Date) => Promise<void>;
  fetchHealthGoal: () => Promise<void>;
  updateHealthGoal: (data: Omit<HealthGoal, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  setFilter: (filter: Partial<MealRecordsState['filter']>) => void;
  clearError: () => void;
}

export type MealRecordsStore = MealRecordsState & MealRecordsActions;