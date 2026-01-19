
export enum AppView {
  TASKS = 'tasks',
  WORKOUT = 'workout',
  CHAT = 'chat',
  IMAGE_STUDIO = 'image_studio',
  GUN_GAME = 'gun_game'
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: 'Work' | 'Personal' | 'Urgent' | 'Health';
  createdAt: number;
}

export interface WorkoutLog {
  id: string;
  exercise: string;
  sets: number;
  reps: number;
  weight: number;
  date: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}
