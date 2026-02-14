"use client";
import { useRef, useState } from "react";
import { DatePicker, formatDisplayDate } from "./DatePicker";
import { PriorityPicker, type PriorityLevel } from "./PriorityPicker";
type TaskItem = {
    id: string;
    title: string;
    description: string;
    date: Date | null;
    priority: PriorityLevel | null;
};
export default function AddTask() {
    const [tasks, setTasks] = useState<TaskItem[]>([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const dateButtonRef = useRef<HTMLButtonElement>(null);
    const [datePickerOpen, setDatePickerOpen] = useState(false);
    const [taskDate, setTaskDate] = useState<Date | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);

    const priorityButtonRef = useRef<HTMLButtonElement>(null);
    const [priorityOpen, setPriorityOpen] = useState(false);
    const [taskPriority, setTaskPriority] = useState<PriorityLevel | null>(null);
    function handleAddTask() {
        const trimmed = title.trim();
        if (!trimmed) return;

        if (editingId) {
            setTasks((prev) =>
                prev.map((t) =>
                    t.id === editingId
                        ? {
                            ...t,
                            title: trimmed,
                            description: description.trim(),
                            date: taskDate,
                            priority: taskPriority,
                        }
                        : t
                )
            );
            setEditingId(null);
        } else {
            setTasks((prev) => [
                ...prev,
                {
                    id: crypto.randomUUID(),
                    title: trimmed,
                    description: description.trim(),
                    date: taskDate,
                    priority: taskPriority,
                },
            ]);
        }

        setTitle("");
        setDescription("");
        setTaskDate(null);
        setTaskPriority(null);
    }
    function handleEdit(task: TaskItem) {
        setEditingId(task.id);
        setTitle(task.title);
        setDescription(task.description);
        setTaskDate(task.date);
        setTaskPriority(task.priority);
    }
    function handleDelete(taskId: string) {
        setTasks((prev) => prev.filter((t) => t.id !== taskId));
        if (editingId === taskId) {
            setEditingId(null);
            setTitle("");
            setDescription("");
            setTaskDate(null);
            setTaskPriority(null);
        }
    }

    return (
        <main className="px-6 py-6 space-y-6">
            {/* Inline new task card (Todoist-style) */}
            <section className="rounded-xl border border-teal-100 bg-white shadow-sm max-w-3xl">
                <div className="px-5 pt-4 pb-3">
                    <input
                        type="text"
                        placeholder="Submit the MVP by Friday"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full text-lg font-medium placeholder:text-slate-400 focus:outline-none"
                    />
                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="mt-2 w-full resize-none text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                        rows={2}
                    />
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3">
                    <div className="flex flex-wrap gap-2 text-sm">
                        <button
                            ref={dateButtonRef}
                            type="button"
                            onClick={() => setDatePickerOpen((o) => !o)}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-slate-600 hover:bg-slate-50"
                        >
                            {taskDate ? formatDisplayDate(taskDate) : "Date"}
                        </button>
                        <DatePicker
                            anchorRef={dateButtonRef}
                            open={datePickerOpen}
                            onClose={() => setDatePickerOpen(false)}
                            value={taskDate}
                            onChange={setTaskDate}
                        />
                        <button
                            ref={priorityButtonRef}
                            type="button"
                            onClick={() => setPriorityOpen((o) => !o)}
                            className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-slate-600 hover:bg-slate-50"
                        >
                            {taskPriority ? (
                                <>
                                    <span
                                        className={`h-2 w-2 rounded-full ${taskPriority === 1 ? "bg-red-500" :
                                            taskPriority === 2 ? "bg-blue-500" :
                                                taskPriority === 3 ? "bg-amber-400" :
                                                    "bg-slate-200 border border-slate-300"
                                            }`}
                                    />
                                    Priority {taskPriority}
                                </>
                            ) : (
                                "Priority"
                            )}
                        </button>
                        <PriorityPicker
                            anchorRef={priorityButtonRef}
                            open={priorityOpen}
                            onClose={() => setPriorityOpen(false)}
                            value={taskPriority}
                            onChange={setTaskPriority}
                        />
                        <button className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-slate-600 hover:bg-slate-50">
                            Reminders
                        </button>
                        <button className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-slate-600 hover:bg-slate-50">
                            ...
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setTitle("");
                                setDescription("");
                                setTaskDate(null);
                                setTaskPriority(null);
                                setEditingId(null);
                            }}
                            className="rounded-md px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleAddTask}
                            className="rounded-md bg-teal-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-teal-700"
                        >
                            {editingId ? "Save" : "Add task"}
                        </button>
                    </div>
                </div>
            </section>
            <ul className="mt-6 max-w-3xl space-y-1">
                {tasks.map((task) => (
                    <li
                        key={task.id}
                        className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white px-4 py-3 shadow-sm"
                    >
                        <input
                            type="radio"
                            name="task-radio"
                            className="h-4 w-4 shrink-0 border-slate-300 text-teal-600 focus:ring-teal-500"
                            aria-label={`Select ${task.title}`}
                        />
                        <div className="min-w-0 flex-1">
                            <p className="font-medium text-slate-800">{task.title}</p>
                            {task.description ? (
                                <p className="mt-0.5 text-sm text-slate-500">{task.description}</p>
                            ) : null}
                            <div className="mt-1 flex flex-wrap gap-2 text-xs text-slate-400">
                                {task.date && <span>{formatDisplayDate(task.date)}</span>}
                                {task.priority != null && <span>Priority {task.priority}</span>}
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => handleEdit(task)}
                            className="shrink-0 rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                            aria-label={`Edit ${task.title}`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                                <path d="M2.695 14.763l-1.262 3.154a.5.5 0 00.65.65l3.155-1.262a4 4 0 001.343-.885L17.5 5.5a2.121 2.121 0 00-3-3L3.58 13.42a4 4 0 00-.885 1.343z" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            onClick={() => handleDelete(task.id)}
                            className="shrink-0 rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-600"
                            aria-label={`Delete ${task.title}`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                                <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.519.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </li>
                ))}
            </ul>
        </main>
    );
}