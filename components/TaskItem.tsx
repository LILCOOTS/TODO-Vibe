"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import type { Task } from "@/types/task";

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95, transition: { duration: 0.22 } }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="glass-card px-5 py-4 flex items-center gap-4 cursor-default group"
        >
            {/* Toggle Button */}
            <motion.button
                onClick={() => onToggle(task.id)}
                aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                className="shrink-0 transition-colors duration-200"
                whileTap={{ scale: 0.85 }}
                style={{
                    color: task.completed
                        ? "var(--accent-teal)"
                        : "var(--text-muted)",
                }}
            >
                {task.completed ? (
                    <CheckCircle2 size={24} strokeWidth={2} />
                ) : (
                    <Circle size={24} strokeWidth={1.8} />
                )}
            </motion.button>

            {/* Task Text */}
            <span
                title={task.text}
                className="flex-1 text-sm leading-relaxed overflow-hidden text-ellipsis whitespace-nowrap transition-all duration-300"
                style={{
                    color: task.completed ? "var(--text-muted)" : "var(--text-primary)",
                    textDecoration: task.completed ? "line-through" : "none",
                    fontSize: "0.95rem",
                }}
            >
                {task.text}
            </span>

            {/* Delete Button */}
            <motion.button
                onClick={() => onDelete(task.id)}
                aria-label="Delete task"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7 }}
                transition={{ duration: 0.18 }}
                className="shrink-0 transition-colors duration-200"
                style={{ color: "rgba(244,114,182,0.7)" }}
                whileHover={{ color: "#f472b6", scale: 1.15 }}
                whileTap={{ scale: 0.85 }}
            >
                <Trash2 size={18} strokeWidth={2} />
            </motion.button>
        </motion.div>
    );
}
