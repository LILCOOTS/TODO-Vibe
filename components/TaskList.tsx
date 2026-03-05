"use client";

import { AnimatePresence, motion } from "framer-motion";
import { TaskItem } from "./TaskItem";
import type { Task } from "@/types/task";

interface TaskListProps {
    tasks: Task[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

function EmptyState() {
    return (
        <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.3 }}
            className="glass-card py-12 px-6 text-center"
        >
            <div className="text-5xl mb-4 select-none">✨</div>
            <p
                className="text-base font-semibold mb-1"
                style={{ color: "var(--text-primary)" }}
            >
                All clear!
            </p>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                Add a task above to get started.
            </p>
        </motion.div>
    );
}

export function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
    return (
        <div className="task-list-scroll pr-0.5">
            <AnimatePresence mode="popLayout" initial={false}>
                {tasks.length === 0 ? (
                    <EmptyState />
                ) : (
                    <motion.div className="flex flex-col gap-3">
                        {tasks.map((task) => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggle={onToggle}
                                onDelete={onDelete}
                            />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
