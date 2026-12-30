import apiClient from "../../../services/api/apiClient";
import { HomeCategory, HomeOverview, HomeStats, HomeTask } from "../types/public.types";

interface ApiCategory {
  id: number | string;
  name?: string;
  title?: string;
}

interface ApiTask {
  id: number | string;
  title?: string;
  name?: string;
  category_id?: number | string | null;
  categoryId?: number | string | null;
  category?: { id?: number | string; name?: string } | null;
  category_name?: string | null;
  categoryName?: string | null;
  due_date?: string | null;
  dueDate?: string | null;
  is_completed?: boolean;
  completed?: boolean;
  is_done?: boolean;
  done?: boolean;
}

interface ApiUser {
  name?: string;
  full_name?: string;
  fullName?: string;
  username?: string;
  email?: string;
}

function unwrap(payload: unknown): unknown {
  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as { data: unknown }).data;
  }
  return payload;
}

function toList(payload: unknown): unknown[] {
  const p = unwrap(payload);
  if (Array.isArray(p)) return p;
  if (p && typeof p === "object") {
    const obj = p as Record<string, unknown>;
    for (const key of ["tasks", "categories", "items", "results", "data"]) {
      const v = obj[key];
      if (Array.isArray(v)) return v;
    }
  }
  return [];
}

function toHomeTask(raw: unknown): HomeTask {
  const t = (raw ?? {}) as ApiTask;
  return {
    id: String(t.id),
    title: t.title ?? t.name ?? "",
    category_id: t.category_id ?? t.categoryId ?? t.category?.id ?? null,
    category_name: t.category_name ?? t.categoryName ?? t.category?.name ?? null,
    due_date: t.due_date ?? t.dueDate ?? null,
    is_completed: Boolean(t.is_completed ?? t.completed ?? t.is_done ?? t.done),
  };
}

function toHomeCategory(raw: unknown): HomeCategory {
  const c = (raw ?? {}) as ApiCategory;
  return {
    id: String(c.id),
    name: c.name ?? c.title ?? "Category",
  };
}

export const homeService = {
  async getOverview(): Promise<HomeOverview> {
    const [todayRes, activeRes, categoriesRes, tasksRes, meRes] = await Promise.allSettled([
      apiClient.get("/tasks/today/"),
      apiClient.get("/tasks/active/"),
      apiClient.get("/categories/"),
      apiClient.get("/tasks/"),
      apiClient.get("/auth/me"),
    ]);

    const todayTasks: HomeTask[] =
      todayRes.status === "fulfilled" ? toList(todayRes.value.data).map(toHomeTask) : [];
    const completedToday = todayTasks.filter(t => t.is_completed).length;
    const stats: HomeStats = {
      totalTasks: todayTasks.length,
      completedTasks: completedToday,
      pendingTasks: todayTasks.length - completedToday,
      percent: todayTasks.length ? Math.round((completedToday / todayTasks.length) * 100) : 0,
    };

    const activeTasks: HomeTask[] =
      activeRes.status === "fulfilled" ? toList(activeRes.value.data).map(toHomeTask) : [];

    const categories: HomeCategory[] =
      categoriesRes.status === "fulfilled" ? toList(categoriesRes.value.data).map(toHomeCategory) : [];

    const tasks: HomeTask[] =
      tasksRes.status === "fulfilled" ? toList(tasksRes.value.data).map(toHomeTask) : [];

    let userName: string | null = null;
    if (meRes.status === "fulfilled") {
      const u = (unwrap(meRes.value.data) ?? {}) as ApiUser;
      userName = u.name ?? u.full_name ?? u.fullName ?? u.username ?? u.email ?? null;
    }

    return {
      stats,
      categories,
      tasks,
      activeTasks,
      activeCount: activeTasks.length,
      userName,
    };
  },
};
