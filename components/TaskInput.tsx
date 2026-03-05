"use client";

import { useState, useRef } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

interface TaskInputProps {
    onAdd: (text: string) => void;
}

export function TaskInput({ onAdd }: TaskInputProps) {
    const [value, setValue] = useState("");
    const [shaking, setShaking] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = () => {
        if (!value.trim()) {
            setShaking(true);
            setTimeout(() => setShaking(false), 500);
            inputRef.current?.focus();
            return;
        }
        onAdd(value.trim());
        setValue("");
        inputRef.current?.focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") handleSubmit();
    };

    return (
        <div className={`flex gap-3 ${shaking ? "shake" : ""}`}>
            <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="What needs to be done?"
                aria-label="New task input"
                className="glass-input flex-1 px-5 py-4 text-base leading-none"
                style={{ fontSize: "1rem" }}
            />
            <motion.button
                onClick={handleSubmit}
                aria-label="Add task"
                className="glass-button px-5 py-4 flex items-center gap-2 shrink-0"
                whileTap={{ scale: 0.95 }}
            >
                <Plus size={20} strokeWidth={2.5} />
                <span className="hidden sm:inline font-semibold">Add</span>
            </motion.button>
        </div>
    );
}
