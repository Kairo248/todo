import type { TodoResponse } from "@/types/todo";

type TodoItemProps = {
  todo: TodoResponse;
  busy?: boolean;
  onToggle: (todo: TodoResponse) => Promise<void>;
  onEdit: (todo: TodoResponse) => void;
  onDelete: (todo: TodoResponse) => Promise<void>;
};

export default function TodoItem({
  todo,
  busy = false,
  onToggle,
  onEdit,
  onDelete,
}: TodoItemProps) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
          disabled={busy}
          className="h-4 w-4 rounded border-zinc-300"
        />
        <div>
          <p
            className={`text-sm font-medium ${
              todo.completed ? "line-through text-zinc-400" : "text-zinc-900"
            }`}
          >
            {todo.title}
          </p>
          <p className="text-xs text-zinc-500">
            Created {new Date(todo.createdAt).toLocaleString()}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onEdit(todo)}
          disabled={busy}
          className="rounded-md border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:cursor-not-allowed"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(todo)}
          disabled={busy}
          className="rounded-md bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-red-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
