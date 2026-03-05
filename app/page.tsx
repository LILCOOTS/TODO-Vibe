"use client";

import { useTaskManager } from "@/hooks/useTaskManager";
import { TaskInput } from "@/components/TaskInput";
import { TaskList } from "@/components/TaskList";
import { motion } from "framer-motion";

export default function Home() {
  const { tasks, addTask, toggleComplete, deleteTask, completedCount, totalCount } =
    useTaskManager();

  return (
    <>
      {/* Animated background layers */}
      <div className="bg-gradient-animated" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Main layout */}
      <main className="min-h-dvh flex flex-col items-center justify-start px-4 py-10 sm:py-16">
        <div className="w-full max-w-[520px] flex flex-col gap-6">

          {/* Header */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h1
              className="text-4xl sm:text-5xl font-bold tracking-tight mb-2"
              style={{
                background: "linear-gradient(135deg, #e0c3fc, #8ec5fc, #a1c4fd)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              TODO Vibe ✦
            </h1>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {totalCount === 0
                ? "Your slate is clean. What's on your mind?"
                : `${completedCount} of ${totalCount} task${totalCount === 1 ? "" : "s"} completed`}
            </p>
          </motion.div>

          {/* Progress bar */}
          {totalCount > 0 && (
            <motion.div
              className="w-full h-1.5 rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.1)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, var(--accent-purple), var(--accent-teal))",
                }}
                initial={{ width: "0%" }}
                animate={{
                  width: totalCount > 0 ? `${(completedCount / totalCount) * 100}%` : "0%",
                }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </motion.div>
          )}

          {/* Input */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <TaskInput onAdd={addTask} />
          </motion.div>

          {/* Task list */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <TaskList
              tasks={tasks}
              onToggle={toggleComplete}
              onDelete={deleteTask}
            />
          </motion.div>

          {/* Footer */}
          <p
            className="text-center text-xs mt-2"
            style={{ color: "var(--text-muted)" }}
          >
            Saved to your browser · Data never leaves your device
          </p>
        </div>
      </main>
    </>
  );
}
