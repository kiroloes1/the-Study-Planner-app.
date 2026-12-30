export interface HomeStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  percent: number;
}

export interface HomeCategory {
  id: string;
  name: string;
}

export interface HomeTask {
  id: string;
  title?: string;
  category_id?: string | number | null;
  category_name?: string | null;
  due_date?: string | null;
  is_completed: boolean;
}

export interface HomeOverview {
  stats: HomeStats;
  categories: HomeCategory[];
  tasks: HomeTask[];
  activeTasks: HomeTask[];
  activeCount: number;
  userName: string | null;
}
