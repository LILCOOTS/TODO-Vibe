"use client";

import { useLocalStorage } from "./useLocalStorage";
import type { Task } from "@/types/task";

const STORAGE_KEY = "todo-vibe-tasks";

export function useTaskManager() {
    const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEY, []);

    /**
     * Add a new task — appears at the top of the incomplete list.
     */
    const addTask = (text: string) => {
        const trimmed = text.trim();
        if (!trimmed) return;

        const newTask: Task = {
            id: crypto.randomUUID(),
            text: trimmed,
            completed: false,
            createdAt: Date.now(),
        };

        setTasks((prev) => [newTask, ...prev]);
    };

    /**
     * Toggle a task's completed state.
     */
    const toggleComplete = (id: string) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    /**
     * Delete a task by id.
     */
    const deleteTask = (id: string) => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    };

    /**
     * Sort: incomplete tasks first (newest on top), then completed tasks (newest on top).
     */
    const sortedTasks = [...tasks].sort((a, b) => {
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }
        return b.createdAt - a.createdAt;
    });

    const completedCount = tasks.filter((t) => t.completed).length;
    const totalCount = tasks.length;

    return {
        tasks: sortedTasks,
        addTask,
        toggleComplete,
        deleteTask,
        completedCount,
        totalCount,
    };
}
