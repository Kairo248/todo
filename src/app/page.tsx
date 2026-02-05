"use client";

import { useEffect, useState } from "react";
import {
  createTodo,
  deleteTodo,
  getTodos,
  updateTodo,
} from "@/lib/api";
import type { TodoResponse } from "@/types/todo";
import TodoForm from "@/components/TodoForm";
import TodoList from "@/components/TodoList";
import Pagination from "@/components/Pagination";

const PAGE_SIZE_OPTIONS = [5, 10, 20];

export default function Home() {
  const [todos, setTodos] = useState<TodoResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [sort, setSort] = useState("createdAt,desc");
  const [editingTodo, setEditingTodo] = useState<TodoResponse | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  const loadTodos = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getTodos(page, pageSize, sort);
      if (data.totalPages > 0 && page >= data.totalPages) {
        setPage(data.totalPages - 1);
        return;
      }
      setTodos(data.content);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load todos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, [page, pageSize, sort]);

  const handleCreate = async (payload: {
    title: string;
    completed: boolean;
  }) => {
    setFormLoading(true);
    setError("");
    try {
      await createTodo(payload);
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create todo.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (payload: {
    title: string;
    completed: boolean;
  }) => {
    if (!editingTodo) return;
    setFormLoading(true);
    setError("");
    try {
      await updateTodo(editingTodo.id, payload);
      setEditingTodo(null);
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update todo.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleToggle = async (todo: TodoResponse) => {
    setBusyId(todo.id);
    setError("");
    try {
      await updateTodo(todo.id, {
        title: todo.title,
        completed: !todo.completed,
      });
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update todo.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (todo: TodoResponse) => {
    if (!confirm(`Delete "${todo.title}"?`)) return;
    setBusyId(todo.id);
    setError("");
    try {
      await deleteTodo(todo.id);
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete todo.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-12 text-zinc-900">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold">Todo Dashboard</h1>
          <p className="text-sm text-zinc-600">
            Create, track, and manage tasks from a single place.
          </p>
        </header>

        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">
            {editingTodo ? "Edit todo" : "Create a todo"}
          </h2>
          <p className="text-sm text-zinc-500">
            {editingTodo
              ? "Update the task details below."
              : "Add a new task with a title and completion state."}
          </p>
          <div className="mt-4">
            <TodoForm
              title={editingTodo?.title}
              completed={editingTodo?.completed}
              submitLabel={editingTodo ? "Save changes" : "Add todo"}
              onSubmit={editingTodo ? handleUpdate : handleCreate}
              onCancel={
                editingTodo ? () => setEditingTodo(null) : undefined
              }
              disabled={formLoading}
            />
          </div>
        </section>

        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold">Your todos</h2>
            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600">
              <label className="flex items-center gap-2">
                Sort
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="rounded-md border border-zinc-200 px-2 py-1"
                >
                  <option value="createdAt,desc">Newest first</option>
                  <option value="createdAt,asc">Oldest first</option>
                </select>
              </label>
              <label className="flex items-center gap-2">
                Page size
                <select
                  value={pageSize}
                  onChange={(event) => {
                    setPage(0);
                    setPageSize(Number(event.target.value));
                  }}
                  className="rounded-md border border-zinc-200 px-2 py-1"
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="mt-6">
            {loading ? (
              <p className="text-sm text-zinc-500">Loading todos...</p>
            ) : (
              <TodoList
                todos={todos}
                busyId={busyId}
                onToggle={handleToggle}
                onEdit={setEditingTodo}
                onDelete={handleDelete}
              />
            )}
          </div>

          <div className="mt-6">
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
