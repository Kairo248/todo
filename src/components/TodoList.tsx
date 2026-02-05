import type { TodoResponse } from "@/types/todo";
import TodoItem from "@/components/TodoItem";

type TodoListProps = {
  todos: TodoResponse[];
  busyId?: number | null;
  onToggle: (todo: TodoResponse) => Promise<void>;
  onEdit: (todo: TodoResponse) => void;
  onDelete: (todo: TodoResponse) => Promise<void>;
};

export default function TodoList({
  todos,
  busyId,
  onToggle,
  onEdit,
  onDelete,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-200 bg-white p-6 text-center text-sm text-zinc-500">
        No todos yet. Add your first task above.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          busy={busyId === todo.id}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
